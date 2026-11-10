import { colors } from "./colors";
import { typography, fontFamily } from "./typography";
import { fontAssets, fontNames } from "./fonts";

export * from "./colors";
export * from "./typography";
export * from "./fonts";

export const theme = {
  colors,
  typography,
  fontFamily,
  fontAssets,
  fontNames,
} as const;

export default theme;
