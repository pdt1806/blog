import { createTheme, type CSSVariablesResolver } from "@mantine/core";

export const theme = createTheme({
  colors: {},
});

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {},
  light: {},
  dark: {},
});
