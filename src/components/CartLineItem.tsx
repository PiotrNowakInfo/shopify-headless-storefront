import {
  Box,
  Button,
  HStack,
  IconButton,
  Image,
  Input,
  Stack,
  Text
} from "@chakra-ui/react";
import { MinusIcon, AddIcon } from "@chakra-ui/icons";
import { useCart } from "../context/CartContext";
import type { CartLine } from "../types/shopify";
import { formatMoney } from "../utils/formatMoney";

type CartLineItemProps = {
  line: CartLine;
  compact?: boolean;
};

export default function CartLineItem({ line, compact = false }: CartLineItemProps) {
  const { isLoading, removeLine, updateLineQuantity } = useCart();

  const boxSize = compact ? "84px" : "120px";

  return (
    <Box p={4} rounded="2xl" bg="whiteAlpha.100">
      <HStack align="start" spacing={4}>
        <Image
          src={line.merchandise.product.featuredImage?.url}
          alt={line.merchandise.product.featuredImage?.altText ?? line.merchandise.product.title}
          boxSize={boxSize}
          objectFit="cover"
          rounded="xl"
          bg="whiteAlpha.100"
        />

        <Stack flex="1" spacing={3}>
          <Box>
            <Text fontWeight="bold" color="white">
              {line.merchandise.product.title}
            </Text>
            <Text fontSize="sm" color="whiteAlpha.700">
              Variant: {line.merchandise.title}
            </Text>
          </Box>

          <HStack justify="space-between" align={{ base: "start", md: "center" }} flexWrap="wrap">
            <HStack spacing={2}>
              <IconButton
                aria-label={`Decrease quantity for ${line.merchandise.product.title}`}
                icon={<MinusIcon boxSize={3} />}
                size="sm"
                variant="outline"
                onClick={() => void updateLineQuantity(line.id, line.quantity - 1)}
                isDisabled={isLoading}
              />
              <Input
                aria-label={`Quantity for ${line.merchandise.product.title}`}
                type="number"
                value={line.quantity}
                maxW="76px"
                min={1}
                textAlign="center"
                bg="white"
                color="gray.900"
                onChange={(event) => {
                  const nextValue = Number(event.target.value);
                  void updateLineQuantity(line.id, Number.isNaN(nextValue) ? line.quantity : nextValue);
                }}
              />
              <IconButton
                aria-label={`Increase quantity for ${line.merchandise.product.title}`}
                icon={<AddIcon boxSize={3} />}
                size="sm"
                variant="outline"
                onClick={() => void updateLineQuantity(line.id, line.quantity + 1)}
                isDisabled={isLoading}
              />
            </HStack>

            <Text color="brand.200" fontWeight="semibold" fontSize={compact ? "md" : "lg"}>
              {formatMoney(line.merchandise.price.amount, line.merchandise.price.currencyCode)}
            </Text>
          </HStack>

          <Button
            alignSelf="start"
            size="sm"
            variant="ghost"
            colorScheme="red"
            onClick={() => void removeLine(line.id)}
            isLoading={isLoading}
          >
            Remove
          </Button>
        </Stack>
      </HStack>
    </Box>
  );
}
