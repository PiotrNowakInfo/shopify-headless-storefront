import {
  Box,
  Button,
  Container,
  Heading,
  Image,
  Select,
  SimpleGrid,
  Spinner,
  Stack,
  Text
} from "@chakra-ui/react";
import { useMemo, useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useProduct } from "../hooks/useProduct";
import { formatMoney } from "../utils/formatMoney";

export default function ProductPage() {
  const { handle } = useParams();
  const { product, isLoading, error } = useProduct(handle);
  const { addToCart, isLoading: isCartLoading } = useCart();
  const [selectedVariantId, setSelectedVariantId] = useState<string>("");

  const selectedVariant = useMemo(() => {
    if (!product) {
      return null;
    }

    return (
      product.variants.find((variant) => variant.id === selectedVariantId) ??
      product.variants[0] ??
      null
    );
  }, [product, selectedVariantId]);

  if (isLoading) {
    return (
      <Container maxW="container.lg" py={20}>
        <Stack align="center" spacing={4}>
          <Spinner size="xl" color="brand.200" thickness="4px" />
          <Text color="whiteAlpha.700">Loading product...</Text>
        </Stack>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxW="container.lg" py={20}>
        <Box p={6} rounded="2xl" bg="rgba(255, 120, 120, 0.10)" border="1px solid rgba(255, 120, 120, 0.28)">
          <Text color="white">{error}</Text>
        </Box>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container maxW="container.lg" py={20}>
        <Stack spacing={5}>
          <Heading color="white">Product not found</Heading>
          <Text color="whiteAlpha.700">
            This covers one of the PRD edge cases: a handle exists in the route, but Shopify returned no product.
          </Text>
          <Button as={RouterLink} to="/" w="fit-content">
            Back to products
          </Button>
        </Stack>
      </Container>
    );
  }

  return (
    <Container maxW="container.xl" py={{ base: 10, md: 16 }}>
      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={12}>
        <Image
          src={product.featuredImage?.url}
          alt={product.featuredImage?.altText ?? product.title}
          rounded="32px"
          bg="whiteAlpha.100"
          minH="420px"
          objectFit="cover"
        />

        <Stack spacing={6}>
          <Text textTransform="uppercase" letterSpacing="0.24em" color="brand.200" fontSize="sm">
            Shopify Product View
          </Text>
          <Heading size="2xl" color="white">
            {product.title}
          </Heading>
          <Text color="whiteAlpha.800">{product.description || "No product description available."}</Text>

          {selectedVariant ? (
            <Text fontSize="2xl" fontWeight="bold" color="brand.200">
              {formatMoney(selectedVariant.price.amount, selectedVariant.price.currencyCode)}
            </Text>
          ) : null}

          <Stack spacing={3}>
            <Text color="whiteAlpha.800">Variant</Text>
            <Select
              value={selectedVariantId || selectedVariant?.id || ""}
              onChange={(event) => setSelectedVariantId(event.target.value)}
              bg="white"
              color="gray.900"
            >
              {product.variants.map((variant) => (
                <option key={variant.id} value={variant.id}>
                  {variant.title} {variant.availableForSale ? "" : "(Sold out)"}
                </option>
              ))}
            </Select>
          </Stack>

          <Button
            size="lg"
            colorScheme="orange"
            isDisabled={!selectedVariant?.availableForSale}
            isLoading={isCartLoading}
            onClick={() => {
              if (selectedVariant) {
                void addToCart(selectedVariant.id, 1);
              }
            }}
          >
            Add to Cart
          </Button>
        </Stack>
      </SimpleGrid>
    </Container>
  );
}
