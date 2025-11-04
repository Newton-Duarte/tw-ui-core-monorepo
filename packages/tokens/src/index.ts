import { colors } from "./colors";
import {
  fontFamilies,
  fontSizes,
  fontWeights,
  lineHeights,
} from "./typography";

export * from "./colors";
export * from "./typography";

export const tokens = {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  fontFamilies,
} as const;
