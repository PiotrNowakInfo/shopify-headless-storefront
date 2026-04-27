import {
  Box,
  Button,
  Card,
  CardBody,
  Heading,
  Image,
  Stack,
  Text
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import type { Product } from "../types/shopify";
import { formatMoney } from "../utils/formatMoney";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, isLoading } = useCart();
  const defaultVariant = product.variants[0];

  return (
    <Card
      bg="surface.panel"
      border="1px solid"
      borderColor="whiteAlpha.200"
      overflow="hidden"
      shadow="xl"
      rounded="28px"
    >
      <Box as={RouterLink} to={`/products/${product.handle}`}>
        <Image
          src={product.featuredImage?.url}
          alt={product.featuredImage?.altText ?? product.title}
          h="260px"
          w="full"
          objectFit="cover"
          objectPosition="top"
          bg="whiteAlpha.100"
        />
      </Box>

      <CardBody>
        <Stack spacing={4}>
          <Stack spacing={2}>
            <Heading size="md" color="white">
              {product.title}
            </Heading>
            <Text color="whiteAlpha.800" noOfLines={3}>
              {product.description || "No description from Shopify yet."}
            </Text>
          </Stack>

          <Text fontSize="lg" fontWeight="bold" color="brand.200">
            {formatMoney(
              product.priceRange.minVariantPrice.amount,
              product.priceRange.minVariantPrice.currencyCode
            )}
          </Text>

          <Stack direction={{ base: "column", md: "row" }} spacing={3}>
            <Button as={RouterLink} to={`/products/${product.handle}`} variant="outline" flex="1">
              View Product
            </Button>
            <Button
              colorScheme="orange"
              flex="1"
              isDisabled={!defaultVariant?.availableForSale || !defaultVariant}
              isLoading={isLoading}
              onClick={() => {
                if (defaultVariant) {
                  void addToCart(defaultVariant.id, 1);
                }
              }}
            >
              Add to Cart
            </Button>
          </Stack>
        </Stack>
      </CardBody>
    </Card>
  );
}
