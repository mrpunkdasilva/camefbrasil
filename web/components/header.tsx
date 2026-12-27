"use client";

import { useState } from "react";
import {
  Box,
  Button,
  ButtonLink,
  CloseIcon,
  Container,
  Img,
  LandmarkHeader,
  Link,
  MenuIcon,
  Nav,
  Span,
  Text,
  WhatsAppIcon,
} from "@opalacorp/ametista";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

const GENERAL_WHATSAPP_URL =
  buildWhatsAppUrl(
    "Olá, Camef Brasil! Vim pelo site e gostaria de uma orientação inicial."
  ) ?? SITE_CONFIG.phone.telHref;

const NAV_LINKS = [
  { href: "/#inicio", label: "Início" },
  { href: "/#qual-caminho", label: "Qual caminho" },
  { href: "/#clausula-arbitral", label: "Cláusula arbitral" },
  { href: "/parcerias", label: "Parcerias" },
  { href: "/verificar", label: "Verificar" },
  { href: "/regulamento", label: "Regulamento" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <LandmarkHeader className="sticky top-0 z-40 border-b border-[#3a2a1a] bg-[#140e08]/95 text-white backdrop-blur-sm">
      <Container className="flex items-center justify-between py-2.5">
        <Link href="/#inicio" variant="inherit" underline="none" className="flex items-center gap-3">
          <Img
            src="/logo.jpg"
            alt="Logo oficial da Camef Brasil — Resolução de conflitos"
            width={56}
            height={56}
            fit="cover"
            radius="lg"
            className="h-12 w-12 border border-[#c89b62]/40 sm:h-14 sm:w-14"
          />
          <Box className="leading-tight">
            <Text className="text-base font-bold tracking-tight text-[#f5e3c6] sm:text-lg">
              {SITE_CONFIG.brandName}
            </Text>
            <Span className="block text-[11px] font-medium text-[#d6c2a5]">
              Resolução de conflitos
            </Span>
          </Box>
        </Link>

        {/* Desktop navigation */}
        <Nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 text-sm font-medium text-[#e6d7c1] lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              variant="inherit"
              underline="none"
              className="transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </Nav>

        <Box className="hidden items-center gap-2.5 lg:flex">
          <ButtonLink
            href={GENERAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
            startIcon={<WhatsAppIcon className="h-4 w-4" aria-hidden="true" />}
          >
            WhatsApp
          </ButtonLink>
          <ButtonLink
            href="/#triagem"
            variant="tertiary"
            size="sm"
            className="border-[#5a4128]! bg-[#1c130b]! text-[#f5e3c6]! hover:bg-[#2d1f13]!"
          >
            Pré-triagem
          </ButtonLink>
        </Box>

        {/* Mobile menu trigger */}
        <Box className="lg:hidden">
          <Button
            type="button"
            variant="tertiary"
            size="sm"
            className="border-[#5a4128]! bg-[#1c130b]! text-[#f5e3c6]! hover:bg-[#2d1f13]!"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <MenuIcon className="h-5 w-5" aria-hidden="true" />
            )}
          </Button>
        </Box>
      </Container>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <Box className="border-t border-[#3a2a1a] bg-[#140e08] px-4 py-4 lg:hidden">
          <Nav aria-label="Menu móvel" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                variant="inherit"
                underline="none"
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#e6d7c1] hover:bg-[#1c130b] hover:text-white"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Box className="mt-2 flex flex-col gap-2 border-t border-[#3a2a1a] pt-3">
              <ButtonLink
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
                fullWidth
                startIcon={<WhatsAppIcon className="h-4 w-4" aria-hidden="true" />}
              >
                WhatsApp: {SITE_CONFIG.whatsapp.display}
              </ButtonLink>
              <ButtonLink
                href="/#triagem"
                variant="tertiary"
                size="sm"
                fullWidth
                className="border-[#5a4128]! bg-[#1c130b]! text-[#f5e3c6]!"
                onClick={() => setMenuOpen(false)}
              >
                Solicitar pré-triagem
              </ButtonLink>
            </Box>
          </Nav>
        </Box>
      )}
    </LandmarkHeader>
  );
}
