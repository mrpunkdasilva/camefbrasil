"use client";

import {
  Badge,
  Box,
  Card,
  Container,
  Heading,
  Region,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
} from "@opalacorp/ametista";
import { COMPARISON_ROWS } from "@/lib/site-config";

export function ComparisonSection() {
  return (
    <Region
      id="comparativo"
      aria-labelledby="comparativo-heading"
      className="border-t border-[#e6dfd5] bg-white py-16 lg:py-20"
    >
      <Container className="max-w-5xl">
        <Box className="mx-auto max-w-2xl text-center">
          <Badge tone="neutral" appearance="soft">
            Transparência na escolha
          </Badge>
          <Heading
            id="comparativo-heading"
            level={2}
            className="mt-3 text-2xl font-bold tracking-tight text-[#140e08] sm:text-3xl"
          >
            Câmara privada vs. via judicial
          </Heading>
          <Text className="mt-2 text-sm text-[#5c5043] sm:text-base">
            Entenda as diferenças estruturais entre buscar resolução extrajudicial na câmara e
            ajuizar uma ação no Judiciário.
          </Text>
        </Box>

        <Card variant="outlined" className="mt-10 overflow-hidden border-[#e6dfd5] bg-white">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#140e08]">
                <TableHead className="text-[#f5e3c6]">Critério</TableHead>
                <TableHead className="text-[#c89b62]">Camef Brasil (Câmara privada)</TableHead>
                <TableHead className="text-[#e6d7c1]">Via judicial</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {COMPARISON_ROWS.map((row) => (
                <TableRow key={row.criterion} className="border-b border-[#efe9df] last:border-0">
                  <TableCell className="font-semibold text-[#140e08]">{row.criterion}</TableCell>
                  <TableCell className="text-[#3e3226]">{row.chamber}</TableCell>
                  <TableCell className="text-[#5c5043]">{row.judicial}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Text className="mt-4 text-center text-xs text-[#5c5043]">
          As vias são complementares e previstas na legislação brasileira. A escolha depende da
          natureza do conflito e do interesse das partes — sem promessa de resultado ou prazo
          fixo.
        </Text>
      </Container>
    </Region>
  );
}
