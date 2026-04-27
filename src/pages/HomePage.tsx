import {
  Badge,
  Box,
  Button,
  Container,
  Heading,
  Image,
  Link,
  SimpleGrid,
  Spinner,
  Stack,
  Text
} from "@chakra-ui/react";
import profileImage from "../assets/piotr-nowak-profile.jpg";
import surgeryCodeLogo from "../assets/surgerycode-logo.svg";
import { useProducts } from "../hooks/useProducts";
import { isShopifyConfigured } from "../lib/shopify";
import ProductGrid from "../components/ProductGrid";

export default function HomePage() {
  const { products, isLoading, error } = useProducts();

  return (
    <Container maxW="container.xl" py={{ base: 10, md: 16 }}>
      <Stack spacing={12}>
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={10} alignItems="center">
          <Stack spacing={6}>
            <Text textTransform="uppercase" letterSpacing="0.3em" color="brand.200" fontSize="sm">
              Piotr Nowak Portfolio Project
            </Text>
            <Heading size="2xl" color="white" maxW="12ch">
              SurgeryCode headless storefront built with React and Shopify.
            </Heading>
            <Text fontSize="lg" color="whiteAlpha.800" maxW="60ch">
              SurgeryCode presents a modern commerce frontend architecture with Shopify product
              data, React-driven cart state, and a clean handoff to Shopify checkout.
            </Text>
            <Button size="lg" w="fit-content" colorScheme="orange">
              Start Exploring
            </Button>
          </Stack>

          <Box
            rounded="32px"
            bg="linear-gradient(180deg, rgba(18, 24, 39, 0.96), rgba(10, 14, 24, 0.98))"
            border="1px solid rgba(255, 255, 255, 0.10)"
            boxShadow="0 24px 80px rgba(0, 0, 0, 0.36)"
            overflow="hidden"
          >
            <Stack spacing={0}>
              <Box
                px={{ base: 5, md: 7 }}
                py={{ base: 5, md: 6 }}
                bg="rgba(255, 255, 255, 0.03)"
                borderBottom="1px solid rgba(255, 255, 255, 0.08)"
              >
                <Stack spacing={4}>
                  <Badge
                    alignSelf="start"
                    px={3}
                    py={1}
                    rounded="full"
                    bg="rgba(255, 193, 113, 0.12)"
                    color="brand.200"
                    border="1px solid"
                    borderColor="rgba(255, 193, 113, 0.24)"
                  >
                    Featured Creator Build
                  </Badge>
                  <Box
                    rounded="24px"
                    bg="white"
                    px={{ base: 4, md: 5 }}
                    py={{ base: 4, md: 5 }}
                    boxShadow="inset 0 1px 0 rgba(255,255,255,0.7)"
                  >
                    <Image src={surgeryCodeLogo} alt="SurgeryCode logo" display="block" w="100%" h="auto" />
                  </Box>
                  <Text color="whiteAlpha.800" maxW="44ch">
                    Portfolio-ready storefront concept presented by Piotr Nowak with a custom
                    React frontend and Shopify-powered commerce flow.
                  </Text>
                </Stack>
              </Box>

              <Box position="relative">
                <Image
                  src={profileImage}
                  alt="Piotr Nowak"
                  minH="420px"
                  w="full"
                  objectFit="cover"
                  objectPosition="center top"
                />
                <Box
                  position="absolute"
                  insetX="0"
                  bottom="0"
                  p={{ base: 5, md: 6 }}
                  bg="linear-gradient(180deg, rgba(15, 23, 42, 0), rgba(15, 23, 42, 0.82))"
                >
                  <Stack spacing={3}>
                    <Text color="white" fontSize={{ base: "lg", md: "xl" }} fontWeight="bold">
                      Piotr Nowak
                    </Text>
                    <Link
                      href="https://piotrnowak.info/"
                      isExternal
                      color="white"
                      fontWeight="medium"
                      w="fit-content"
                      _hover={{ color: "orange.200", textDecoration: "none" }}
                    >
                      Visit portfolio: piotrnowak.info
                    </Link>
                  </Stack>
                </Box>
              </Box>

              <Box
                px={{ base: 5, md: 7 }}
                py={{ base: 5, md: 6 }}
                bg="rgba(255, 255, 255, 0.03)"
                borderTop="1px solid rgba(255, 255, 255, 0.08)"
              >
                <Button
                  as="a"
                  href="https://piotrnowak.info/"
                  target="_blank"
                  rel="noreferrer"
                  colorScheme="orange"
                  size="lg"
                  w={{ base: "full", sm: "fit-content" }}
                >
                  Explore PiotrNowak.info
                </Button>
              </Box>
            </Stack>
          </Box>
        </SimpleGrid>

        <Stack spacing={4}>
          <Heading size="lg" color="white">
            Featured products
          </Heading>
          <Text color="whiteAlpha.700">
            The product listing is our first proof that the headless storefront talks correctly to Shopify.
          </Text>
        </Stack>

        {!isShopifyConfigured ? (
          <Box
            p={6}
            rounded="2xl"
            bg="rgba(255, 209, 102, 0.12)"
            border="1px solid rgba(255, 209, 102, 0.28)"
          >
            <Stack spacing={2}>
              <Text fontWeight="bold" color="white">
                Demo mode is active
              </Text>
              <Text color="whiteAlpha.800">
                The app is using local mock products and a mock cart because Shopify environment
                variables are still missing. This lets us keep building the UI and app structure
                before connecting a real store.
              </Text>
            </Stack>
          </Box>
        ) : null}

        {isLoading ? (
          <Stack align="center" py={16}>
            <Spinner size="xl" color="brand.200" thickness="4px" />
            <Text color="whiteAlpha.700">Loading products from Shopify...</Text>
          </Stack>
        ) : null}

        {error ? (
          <Box p={6} rounded="2xl" bg="rgba(255, 120, 120, 0.10)" border="1px solid rgba(255, 120, 120, 0.28)">
            <Text color="white">{error}</Text>
          </Box>
        ) : null}

        {!isLoading && !error && !products.length ? (
          <Box p={6} rounded="2xl" bg="whiteAlpha.100">
            <Text color="white">Shopify returned no products yet.</Text>
          </Box>
        ) : null}

        {!isLoading && !error && products.length ? <ProductGrid products={products} /> : null}
      </Stack>
    </Container>
  );
}
