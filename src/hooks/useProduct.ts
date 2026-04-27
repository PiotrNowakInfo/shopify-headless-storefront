import { useEffect, useState } from "react";
import { getProductByHandle } from "../lib/shopify";
import type { Product } from "../types/shopify";

export function useProduct(handle: string | undefined) {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!handle) {
      setProduct(null);
      setIsLoading(false);
      return;
    }

    const currentHandle = handle;
    let isMounted = true;

    async function run() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getProductByHandle(currentHandle);

        if (isMounted) {
          setProduct(data);
        }
      } catch (caughtError) {
        if (isMounted) {
          setError(caughtError instanceof Error ? caughtError.message : "Could not fetch product.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void run();

    return () => {
      isMounted = false;
    };
  }, [handle]);

  return { product, isLoading, error };
}
