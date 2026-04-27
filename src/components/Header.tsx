import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Link,
  Heading,
  HStack,
  Text
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { isShopifyConfigured } from "../lib/shopify";

export default function Header() {
  const { cart, openDrawer } = useCart();

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="10"
      borderBottom="1px solid"
      borderColor="whiteAlpha.200"
      bg="rgba(10, 10, 15, 0.72)"
      backdropFilter="blur(18px)"
    >
      <Container maxW="container.xl" py={4}>
        <Flex align="center" justify="space-between" gap={6}>
          <Box as={RouterLink} to="/" _hover={{ textDecoration: "none" }}>
            <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.24em" color="brand.200">
              Piotr Nowak
            </Text>
            <Heading size="md" color="white">
              SurgeryCode
            </Heading>
          </Box>

          <HStack spacing={3}>
            <Link as={RouterLink} to="/" color="whiteAlpha.800" _hover={{ color: "white" }}>
              Home
            </Link>
            <Link as={RouterLink} to="/cart" color="whiteAlpha.800" _hover={{ color: "white" }}>
              Cart
            </Link>
            {!isShopifyConfigured ? (
              <Badge colorScheme="yellow" px={3} py={1} rounded="full">
                Demo Mode
              </Badge>
            ) : null}
            <Badge colorScheme="orange" px={3} py={1} rounded="full">
              SurgeryCode x Shopify
            </Badge>
            <Button onClick={openDrawer} colorScheme="orange" variant="solid">
              Cart ({cart?.totalQuantity ?? 0})
            </Button>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
}
