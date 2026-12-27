"use client";

import {
  ArrowLeftIcon,
  Badge,
  BookOpenIcon,
  Box,
  ButtonLink,
  Card,
  Container,
  Heading,
  Region,
  Text,
} from "@opalacorp/ametista";
import { GUIDE_ARTICLES } from "@/lib/content";

export function GuidesView() {
  return (
    <>
      <Region className="bg-[#140e08] py-14 text-white lg:py-16">
        <Container className="max-w-4xl">
          <ButtonLink
            href="/"
            variant="tertiary"
            size="sm"
            className="border-[#5a4128]! bg-[#1c130b]! text-[#f5e3c6]! hover:bg-[#2d1f13]!"
            startIcon={<ArrowLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Voltar ao início
          </ButtonLink>

          <Heading
            level={1}
            className="mt-6 text-3xl font-extrabold tracking-tight text-[#fdf5e6] sm:text-4xl"
          >
            Guias educativos
          </Heading>
          <Text className="mt-3 max-w-2xl text-sm leading-relaxed text-[#e6d7c1] sm:text-base">
            Explicações diretas sobre mediação, conciliação, arbitragem, cláusulas contratuais
            e proteção de dados (LGPD).
          </Text>
        </Container>
      </Region>

      <Region className="bg-[#faf8f5] py-16">
        <Container className="max-w-4xl space-y-6">
          {GUIDE_ARTICLES.map((article) => (
            <Card
              key={article.slug}
              variant="outlined"
              className="border-[#e6dfd5] bg-white p-6 sm:p-8"
            >
              <Box className="flex flex-wrap items-center gap-2.5">
                <Badge tone="warning" appearance="soft">
                  {article.category}
                </Badge>
                <Box className="flex items-center gap-1.5 text-xs text-[#6b5d4f]">
                  <BookOpenIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <Text className="text-xs text-[#6b5d4f]">{article.readTime}</Text>
                </Box>
              </Box>

              <Heading level={2} className="mt-3 text-xl font-bold text-[#140e08]">
                {article.title}
              </Heading>
              <Text className="mt-2 text-sm font-medium text-[#5c5043]">{article.summary}</Text>

              <Box className="mt-4 space-y-3 border-t border-[#efe9df] pt-4">
                {article.paragraphs.map((paragraph) => (
                  <Text key={paragraph} className="text-sm leading-relaxed text-[#3e3226]">
                    {paragraph}
                  </Text>
                ))}
              </Box>
            </Card>
          ))}

          <Text className="text-center text-xs text-[#6b5d4f]">
            Conteúdo informativo sujeito à revisão jurídica da direção técnica da Camef Brasil.
            Não substitui aconselhamento de advogado(a).
          </Text>
        </Container>
      </Region>
    </>
  );
}
