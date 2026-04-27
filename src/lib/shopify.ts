import type { Cart, Product } from "../types/shopify";

const storeDomain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
const storefrontToken = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;
const apiVersion = import.meta.env.VITE_SHOPIFY_API_VERSION || "2025-01";
const MOCK_CART_STORAGE_KEY = "snh-headless-mock-cart";

const endpoint = `https://${storeDomain}/api/${apiVersion}/graphql.json`;

type ShopifyResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

export const isShopifyConfigured = Boolean(storeDomain && storefrontToken);

const MOCK_PRODUCTS: Product[] = [
  {
    id: "mock-product-1",
    handle: "aurora-performance-hoodie",
    title: "Aurora Performance Hoodie",
    description:
      "A mock Shopify product used for local development. It lets us build product cards, product pages and cart flows before connecting a real store.",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      altText: "Orange hoodie on a neutral background"
    },
    priceRange: {
      minVariantPrice: {
        amount: "79.00",
        currencyCode: "USD"
      }
    },
    variants: [
      {
        id: "mock-variant-1",
        title: "Small",
        availableForSale: true,
        price: {
          amount: "79.00",
          currencyCode: "USD"
        }
      },
      {
        id: "mock-variant-2",
        title: "Medium",
        availableForSale: true,
        price: {
          amount: "79.00",
          currencyCode: "USD"
        }
      }
    ]
  },
  {
    id: "mock-product-2",
    handle: "signal-trail-sneakers",
    title: "Signal Trail Sneakers",
    description:
      "Second mock product for testing listing layouts, variant selection and edge cases around availability.",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      altText: "Bright sneakers on a red background"
    },
    priceRange: {
      minVariantPrice: {
        amount: "124.00",
        currencyCode: "USD"
      }
    },
    variants: [
      {
        id: "mock-variant-3",
        title: "42 EU",
        availableForSale: true,
        price: {
          amount: "124.00",
          currencyCode: "USD"
        }
      },
      {
        id: "mock-variant-4",
        title: "43 EU",
        availableForSale: false,
        price: {
          amount: "124.00",
          currencyCode: "USD"
        }
      }
    ]
  },
  {
    id: "mock-product-3",
    handle: "atlas-carry-pack",
    title: "Atlas Carry Pack",
    description:
      "Third mock product to keep the homepage visually useful while we learn the data flow between React state and Shopify-like APIs.",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80",
      altText: "Minimal backpack hanging on a wall"
    },
    priceRange: {
      minVariantPrice: {
        amount: "96.00",
        currencyCode: "USD"
      }
    },
    variants: [
      {
        id: "mock-variant-5",
        title: "Standard",
        availableForSale: true,
        price: {
          amount: "96.00",
          currencyCode: "USD"
        }
      }
    ]
  }
];

function requireBrowser() {
  if (typeof window === "undefined") {
    throw new Error("This project expects a browser environment.");
  }
}

function getMockVariantById(variantId: string) {
  for (const product of MOCK_PRODUCTS) {
    const variant = product.variants.find((item) => item.id === variantId);

    if (variant) {
      return { product, variant };
    }
  }

  return null;
}

function buildMockCart(lines: Array<{ variantId: string; quantity: number }>): Cart {
  const cartLines = lines
    .map((line, index) => {
      const match = getMockVariantById(line.variantId);

      if (!match) {
        return null;
      }

      return {
        id: `mock-line-${index + 1}`,
        quantity: line.quantity,
        merchandise: {
          id: match.variant.id,
          title: match.variant.title,
          price: match.variant.price,
          product: {
            handle: match.product.handle,
            title: match.product.title,
            featuredImage: match.product.featuredImage
          }
        }
      };
    })
    .filter(Boolean) as Cart["lines"];

  const subtotal = cartLines.reduce((sum, line) => {
    return sum + Number(line.merchandise.price.amount) * line.quantity;
  }, 0);

  return {
    id: "mock-cart",
    checkoutUrl: "https://example.com/mock-checkout",
    totalQuantity: cartLines.reduce((sum, line) => sum + line.quantity, 0),
    lines: cartLines,
    cost: {
      subtotalAmount: {
        amount: subtotal.toFixed(2),
        currencyCode: "USD"
      },
      totalAmount: {
        amount: subtotal.toFixed(2),
        currencyCode: "USD"
      }
    }
  };
}

function readMockCartLines() {
  requireBrowser();
  const raw = window.localStorage.getItem(MOCK_CART_STORAGE_KEY);

  if (!raw) {
    return [] as Array<{ variantId: string; quantity: number }>;
  }

  try {
    return JSON.parse(raw) as Array<{ variantId: string; quantity: number }>;
  } catch {
    return [];
  }
}

function writeMockCartLines(lines: Array<{ variantId: string; quantity: number }>) {
  requireBrowser();
  window.localStorage.setItem(MOCK_CART_STORAGE_KEY, JSON.stringify(lines));
}

async function shopifyFetch<T>(query: string, variables?: Record<string, unknown>) {
  if (!isShopifyConfigured) {
    throw new Error(
      "Missing Shopify environment variables. Add VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_TOKEN."
    );
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": storefrontToken
    },
    body: JSON.stringify({ query, variables })
  });

  if (!response.ok) {
    throw new Error(`Shopify API error: ${response.status}`);
  }

  const payload = (await response.json()) as ShopifyResponse<T>;

  if (payload.errors?.length) {
    throw new Error(payload.errors.map((error) => error.message).join(", "));
  }

  if (!payload.data) {
    throw new Error("Shopify API returned no data.");
  }

  return payload.data;
}

function flattenConnection<T>(connection: { edges: Array<{ node: T }> }) {
  return connection.edges.map((edge) => edge.node);
}

function normalizeProduct(product: {
  id: string;
  handle: string;
  title: string;
  description: string;
  featuredImage: Product["featuredImage"];
  priceRange: Product["priceRange"];
  variants: { edges: Array<{ node: Product["variants"][number] }> };
}): Product {
  return {
    ...product,
    variants: flattenConnection(product.variants)
  };
}

function normalizeCart(cart: {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: Cart["cost"];
  lines: { edges: Array<{ node: Cart["lines"][number] }> };
}): Cart {
  return {
    ...cart,
    lines: flattenConnection(cart.lines)
  };
}

const PRODUCT_CARD_FRAGMENT = `
  id
  handle
  title
  description
  featuredImage {
    url
    altText
  }
  priceRange {
    minVariantPrice {
      amount
      currencyCode
    }
  }
  variants(first: 10) {
    edges {
      node {
        id
        title
        availableForSale
        price {
          amount
          currencyCode
        }
      }
    }
  }
`;

const CART_FRAGMENT = `
  id
  checkoutUrl
  totalQuantity
  cost {
    subtotalAmount {
      amount
      currencyCode
    }
    totalAmount {
      amount
      currencyCode
    }
  }
  lines(first: 20) {
    edges {
      node {
        id
        quantity
        merchandise {
          ... on ProductVariant {
            id
            title
            price {
              amount
              currencyCode
            }
            product {
              handle
              title
              featuredImage {
                url
                altText
              }
            }
          }
        }
      }
    }
  }
`;

export async function getProducts(): Promise<Product[]> {
  if (!isShopifyConfigured) {
    return MOCK_PRODUCTS;
  }

  const data = await shopifyFetch<{
    products: { edges: Array<{ node: Parameters<typeof normalizeProduct>[0] }> };
  }>(
    `
      query GetProducts {
        products(first: 12, sortKey: BEST_SELLING) {
          edges {
            node {
              ${PRODUCT_CARD_FRAGMENT}
            }
          }
        }
      }
    `
  );

  return flattenConnection(data.products).map(normalizeProduct);
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  if (!isShopifyConfigured) {
    return MOCK_PRODUCTS.find((product) => product.handle === handle) ?? null;
  }

  const data = await shopifyFetch<{
    productByHandle: Parameters<typeof normalizeProduct>[0] | null;
  }>(
    `
      query GetProductByHandle($handle: String!) {
        productByHandle(handle: $handle) {
          ${PRODUCT_CARD_FRAGMENT}
        }
      }
    `,
    { handle }
  );

  return data.productByHandle ? normalizeProduct(data.productByHandle) : null;
}

export async function createCart() {
  if (!isShopifyConfigured) {
    const cart = buildMockCart([]);
    writeMockCartLines([]);
    return cart;
  }

  const data = await shopifyFetch<{
    cartCreate: { cart: Parameters<typeof normalizeCart>[0] | null };
  }>(
    `
      mutation CreateCart {
        cartCreate {
          cart {
            ${CART_FRAGMENT}
          }
        }
      }
    `
  );

  if (!data.cartCreate.cart) {
    throw new Error("Could not create Shopify cart.");
  }

  return normalizeCart(data.cartCreate.cart);
}

export async function getCart(cartId: string) {
  if (!isShopifyConfigured) {
    return cartId === "mock-cart" ? buildMockCart(readMockCartLines()) : null;
  }

  const data = await shopifyFetch<{
    cart: Parameters<typeof normalizeCart>[0] | null;
  }>(
    `
      query GetCart($cartId: ID!) {
        cart(id: $cartId) {
          ${CART_FRAGMENT}
        }
      }
    `,
    { cartId }
  );

  return data.cart ? normalizeCart(data.cart) : null;
}

export async function addCartLine(cartId: string, merchandiseId: string, quantity = 1) {
  if (!isShopifyConfigured) {
    if (cartId !== "mock-cart") {
      return buildMockCart(readMockCartLines());
    }

    const lines = readMockCartLines();
    const existingLine = lines.find((line) => line.variantId === merchandiseId);

    if (existingLine) {
      existingLine.quantity += quantity;
    } else {
      lines.push({ variantId: merchandiseId, quantity });
    }

    writeMockCartLines(lines);
    return buildMockCart(lines);
  }

  const data = await shopifyFetch<{
    cartLinesAdd: { cart: Parameters<typeof normalizeCart>[0] | null };
  }>(
    `
      mutation AddCartLine($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) {
          cart {
            ${CART_FRAGMENT}
          }
        }
      }
    `,
    {
      cartId,
      lines: [{ merchandiseId, quantity }]
    }
  );

  if (!data.cartLinesAdd.cart) {
    throw new Error("Could not add line to cart.");
  }

  return normalizeCart(data.cartLinesAdd.cart);
}

export async function updateCartLine(cartId: string, lineId: string, quantity: number) {
  if (!isShopifyConfigured) {
    if (cartId !== "mock-cart") {
      return buildMockCart(readMockCartLines());
    }

    const lines = readMockCartLines();
    const lineIndex = Number(lineId.replace("mock-line-", "")) - 1;

    if (lines[lineIndex]) {
      lines[lineIndex].quantity = quantity;
    }

    writeMockCartLines(lines);
    return buildMockCart(lines);
  }

  const data = await shopifyFetch<{
    cartLinesUpdate: { cart: Parameters<typeof normalizeCart>[0] | null };
  }>(
    `
      mutation UpdateCartLine($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
        cartLinesUpdate(cartId: $cartId, lines: $lines) {
          cart {
            ${CART_FRAGMENT}
          }
        }
      }
    `,
    {
      cartId,
      lines: [{ id: lineId, quantity }]
    }
  );

  if (!data.cartLinesUpdate.cart) {
    throw new Error("Could not update cart line.");
  }

  return normalizeCart(data.cartLinesUpdate.cart);
}

export async function removeCartLine(cartId: string, lineId: string) {
  if (!isShopifyConfigured) {
    if (cartId !== "mock-cart") {
      return buildMockCart(readMockCartLines());
    }

    const lines = readMockCartLines();
    const lineIndex = Number(lineId.replace("mock-line-", "")) - 1;
    const nextLines = lines.filter((_, index) => index !== lineIndex);

    writeMockCartLines(nextLines);
    return buildMockCart(nextLines);
  }

  const data = await shopifyFetch<{
    cartLinesRemove: { cart: Parameters<typeof normalizeCart>[0] | null };
  }>(
    `
      mutation RemoveCartLine($cartId: ID!, $lineIds: [ID!]!) {
        cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
          cart {
            ${CART_FRAGMENT}
          }
        }
      }
    `,
    {
      cartId,
      lineIds: [lineId]
    }
  );

  if (!data.cartLinesRemove.cart) {
    throw new Error("Could not remove cart line.");
  }

  return normalizeCart(data.cartLinesRemove.cart);
}
