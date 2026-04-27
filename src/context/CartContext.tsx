import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";
import type { Cart } from "../types/shopify";
import { addCartLine, createCart, getCart, removeCartLine, updateCartLine } from "../lib/shopify";

type CartContextValue = {
  cart: Cart | null;
  isDrawerOpen: boolean;
  isLoading: boolean;
  error: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (merchandiseId: string, quantity?: number) => Promise<void>;
  updateLineQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeLine: (lineId: string) => Promise<void>;
};

const CART_STORAGE_KEY = "snh-headless-cart-id";
const CartContext = createContext<CartContextValue | undefined>(undefined);

function getErrorMessage(caughtError: unknown) {
  return caughtError instanceof Error ? caughtError.message : "Unknown cart error.";
}

function isRecoverableCartIdError(message: string) {
  const normalized = message.toLowerCase();

  return (
    normalized.includes("variable $cartid") ||
    normalized.includes("invalid value") ||
    normalized.includes("cart does not exist") ||
    normalized.includes("invalid global id")
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void initializeCart();
  }, []);

  async function initializeCart() {
    try {
      setIsLoading(true);
      setError(null);

      const storedCartId = window.localStorage.getItem(CART_STORAGE_KEY);
      let existingCart: Cart | null = null;

      if (storedCartId) {
        try {
          existingCart = await getCart(storedCartId);
        } catch (caughtError) {
          const message = getErrorMessage(caughtError);

          if (isRecoverableCartIdError(message)) {
            window.localStorage.removeItem(CART_STORAGE_KEY);
          } else {
            throw caughtError;
          }
        }
      }

      const nextCart = existingCart ?? (await createCart());

      window.localStorage.setItem(CART_STORAGE_KEY, nextCart.id);
      setCart(nextCart);
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  }

  async function withCartMutation(action: (cartId: string) => Promise<Cart>) {
    if (!cart) {
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      let nextCart: Cart;

      try {
        nextCart = await action(cart.id);
      } catch (caughtError) {
        const message = getErrorMessage(caughtError);

        if (!isRecoverableCartIdError(message)) {
          throw caughtError;
        }

        const freshCart = await createCart();
        window.localStorage.setItem(CART_STORAGE_KEY, freshCart.id);
        nextCart = await action(freshCart.id);
      }

      window.localStorage.setItem(CART_STORAGE_KEY, nextCart.id);
      setCart(nextCart);
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  }

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      isDrawerOpen,
      isLoading,
      error,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addToCart: async (merchandiseId, quantity = 1) => {
        await withCartMutation((cartId) => addCartLine(cartId, merchandiseId, quantity));
        setIsDrawerOpen(true);
      },
      updateLineQuantity: async (lineId, quantity) => {
        if (quantity <= 0) {
          await withCartMutation((cartId) => removeCartLine(cartId, lineId));
          return;
        }

        await withCartMutation((cartId) => updateCartLine(cartId, lineId, quantity));
      },
      removeLine: async (lineId) => {
        await withCartMutation((cartId) => removeCartLine(cartId, lineId));
      }
    }),
    [cart, error, isDrawerOpen, isLoading]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider.");
  }

  return context;
}
