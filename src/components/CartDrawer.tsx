import {
  Box,
  Button,
  Divider,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  HStack,
  Stack,
  Text
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartLineItem from "./CartLineItem";
import { formatMoney } from "../utils/formatMoney";

export default function CartDrawer() {
  const { cart, closeDrawer, error, isDrawerOpen, isLoading } = useCart();

  return (
    <Drawer isOpen={isDrawerOpen} placement="right" onClose={closeDrawer} size="md">
      <DrawerOverlay bg="blackAlpha.700" />
      <DrawerContent bg="surface.panel" color="white">
        <DrawerCloseButton />
        <DrawerHeader>Cart</DrawerHeader>

        <DrawerBody>
          <Stack spacing={5}>
            {error ? (
              <Box p={4} rounded="xl" bg="rgba(255, 120, 120, 0.12)" border="1px solid rgba(255, 120, 120, 0.32)">
                <Text>{error}</Text>
              </Box>
            ) : null}

            {!cart?.lines.length ? (
              <Box p={6} rounded="2xl" bg="whiteAlpha.100">
                <Text>Your cart is empty.</Text>
              </Box>
            ) : null}

            {cart?.lines.map((line) => (
              <CartLineItem key={line.id} line={line} compact />
            ))}
          </Stack>
        </DrawerBody>

        <DrawerFooter>
          <Stack w="full" spacing={4}>
            <Divider borderColor="whiteAlpha.300" />
            <HStack justify="space-between">
              <Text color="whiteAlpha.700">Subtotal</Text>
              <Text fontWeight="bold">
                {cart
                  ? formatMoney(cart.cost.subtotalAmount.amount, cart.cost.subtotalAmount.currencyCode)
                  : "-"}
              </Text>
            </HStack>
            <Button as={RouterLink} to="/cart" variant="outline" onClick={closeDrawer}>
              Open cart page
            </Button>
            <Button
              as="a"
              href={cart?.checkoutUrl}
              target="_blank"
              rel="noreferrer"
              colorScheme="orange"
              isDisabled={!cart?.lines.length || isLoading}
            >
              Checkout in Shopify
            </Button>
          </Stack>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
