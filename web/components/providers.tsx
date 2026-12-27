"use client";

import type { ReactNode } from "react";
import {
  AmetistaProvider,
  Box,
  Main,
  type ThemeTokens,
  ToastProvider,
} from "@opalacorp/ametista";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

/**
 * 60-30-10 color palette harmonized with the official Camef Brasil logo:
 * - 60% clean light surfaces (#ffffff / #faf8f5)
 * - 30% rich espresso-black (#140e08 / #1c130b)
 * - 10% warm bronze/gold accent from the emblem (#a6783d)
 */
const CAMEF_THEME_TOKENS: ThemeTokens = {
  colorScheme: "light",
  background: "#ffffff",
  surface: "#ffffff",
  surfaceMuted: "#faf8f5",
  foreground: "#140e08",
  muted: "#5c5043",
  border: "#e6dfd5",
  primary: "#a6783d",
  primaryHover: "#8c622e",
  primaryActive: "#734f24",
  primaryFg: "#ffffff",
  secondary: "#1c130b",
  secondaryHover: "#2d1f13",
  secondaryFg: "#ffffff",
  focus: "#a6783d",
};

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AmetistaProvider tokens={CAMEF_THEME_TOKENS} lang="pt-BR">
      <ToastProvider>
        <Box className="flex min-h-dvh flex-col bg-white text-[#140e08]">
          <Header />
          <Main className="flex flex-1 flex-col">{children}</Main>
          <Footer />
        </Box>
      </ToastProvider>
    </AmetistaProvider>
  );
}
