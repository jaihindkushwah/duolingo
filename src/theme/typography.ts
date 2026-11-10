export const fontFamily = {
  regular: "Poppins-Regular",
  medium: "Poppins-Medium",
  semiBold: "Poppins-SemiBold",
  bold: "Poppins-Bold",
} as const;

export const typography = {
  h1: {
    fontFamily: fontFamily.bold,
    fontSize: 32,
    lineHeight: 32 * 1.2, // 38.4
    fontWeight: "700" as const,
    role: "Page / Screen Title",
  },
  h2: {
    fontFamily: fontFamily.semiBold,
    fontSize: 24,
    lineHeight: 24 * 1.3, // 31.2
    fontWeight: "600" as const,
    role: "Section Title",
  },
  h3: {
    fontFamily: fontFamily.semiBold,
    fontSize: 20,
    lineHeight: 20 * 1.3, // 26
    fontWeight: "600" as const,
    role: "Card / Module Title",
  },
  h4: {
    fontFamily: fontFamily.medium,
    fontSize: 16,
    lineHeight: 16 * 1.4, // 22.4
    fontWeight: "500" as const,
    role: "Subheading",
  },
  bodyLarge: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 16 * 1.6, // 25.6
    fontWeight: "400" as const,
    role: "Important content",
  },
  bodyMedium: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 14 * 1.6, // 22.4
    fontWeight: "400" as const,
    role: "Body text",
  },
  bodySmall: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 13 * 1.6, // 20.8
    fontWeight: "400" as const,
    role: "Supporting text",
  },
  caption: {
    fontFamily: fontFamily.regular,
    fontSize: 11,
    lineHeight: 11 * 1.4, // 15.4
    fontWeight: "400" as const,
    role: "Labels, meta text",
  },
} as const;

export type Typography = typeof typography;
export type TypographyVariant = keyof typeof typography;
