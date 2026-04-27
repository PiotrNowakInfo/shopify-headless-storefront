import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false
};

const theme = extendTheme({
  config,
  colors: {
    brand: {
      50: "#fff7ed",
      100: "#ffe3c1",
      200: "#ffc171",
      300: "#ff9c3d",
      400: "#ff7d13",
      500: "#e96500",
      600: "#b94b00"
    },
    surface: {
      canvas: "#080b14",
      panel: "#121827"
    }
  },
  fonts: {
    heading: "'Space Grotesk', sans-serif",
    body: "'DM Sans', sans-serif"
  },
  styles: {
    global: {
      body: {
        bg: "surface.canvas",
        color: "white"
      }
    }
  },
  components: {
    Button: {
      baseStyle: {
        rounded: "full"
      }
    }
  }
});

export default theme;
