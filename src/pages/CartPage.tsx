import {
  Box,
  Button,
  Container,
  Divider,
  Heading,
  SimpleGrid,
  Stack,
  Text
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import CartLineItem from "../components/CartLineItem";
import { useCart } from "../context/CartContext";
import { formatMoney } from "../utils/formatMoney";

export default function CartPage() {
  const { cart, isLoading, error } = useCart();

  return (
    <Container maxW="container.xl" py={{ base: 10, md: 16 }}>
      <Stack spacing={10}>
        <Stack spacing={4}>
          <Text textTransform="uppercase" letterSpacing="0.24em" color="brand.200" fontSize="sm">
            Cart State in Context API
          </Text>
          <Heading size="2xl" color="white">
            Your cart
          </Heading>
          <Text color="whiteAlpha.700" maxW="70ch">
            This page is useful for learning because it shows that the same global cart state can
            power multiple views. The drawer and this page read from one shared source of truth in
            `CartContext`.
          </Text>
        </Stack>

        {error ? (
          <Box p={6} rounded="2xl" bg="rgba(255, 120, 120, 0.10)" border="1px solid rgba(255, 120, 120, 0.28)">
            <Text color="white">{error}</Text>
          </Box>
        ) : null}

        {!cart?.lines.length ? (
          <Box p={8} rounded="3xl" bg="whiteAlpha.100" border="1px solid" borderColor="whiteAlpha.200">
            <Stack spacing={4} align="start">
              <Heading size="md" color="white">
                Your cart is empty
              </Heading>
              <Text color="whiteAlpha.700">
                This is another important edge case from the PRD. The UI still needs to feel complete
                even when Shopify returns an empty cart.
              </Text>
              <Button as={RouterLink} to="/" colorScheme="orange">
                Continue shopping
              </Button>
            </Stack>
          </Box>
        ) : (
          <SimpleGrid columns={{ base: 1, xl: 3 }} spacing={8} alignItems="start">
            <Stack spacing={4} gridColumn={{ base: "auto", xl: "span 2" }}>
              {cart.lines.map((line) => (
                <CartLineItem key={line.id} line={line} />
              ))}
            </Stack>

            <Box
              position={{ base: "static", xl: "sticky" }}
              top="100px"
              p={6}
              rounded="3xl"
              bg="surface.panel"
              border="1px solid"
              borderColor="whiteAlpha.200"
              shadow="xl"
            >
              <Stack spacing={5}>
                <Heading size="md" color="white">
                  Order summary
                </Heading>
                <Divider borderColor="whiteAlpha.200" />
                <Stack spacing={3}>
                  <SimpleGrid columns={2} spacing={4}>
                    <Text color="whiteAlpha.700">Items</Text>
                    <Text textAlign="right" color="white">
                      {cart.totalQuantity}
                    </Text>
                  </SimpleGrid>
                  <SimpleGrid columns={2} spacing={4}>
                    <Text color="whiteAlpha.700">Subtotal</Text>
                    <Text textAlign="right" color="white">
                      {formatMoney(cart.cost.subtotalAmount.amount, cart.cost.subtotalAmount.currencyCode)}
                    </Text>
                  </SimpleGrid>
                  <SimpleGrid columns={2} spacing={4}>
                    <Text color="whiteAlpha.700">Total</Text>
                    <Text textAlign="right" color="brand.200" fontWeight="bold">
                      {formatMoney(cart.cost.totalAmount.amount, cart.cost.totalAmount.currencyCode)}
                    </Text>
                  </SimpleGrid>
                </Stack>
                <Button
                  as="a"
                  href={cart.checkoutUrl}
                  target="_blank"
                  rel="noreferrer"
                  colorScheme="orange"
                  isLoading={isLoading}
                >
                  Proceed to Shopify checkout
                </Button>
                <Button as={RouterLink} to="/" variant="outline">
                  Continue shopping
                </Button>
              </Stack>
            </Box>
          </SimpleGrid>
        )}
      </Stack>
    </Container>
  );
}
