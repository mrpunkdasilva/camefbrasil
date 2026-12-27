"use client";

import { useMemo, useState } from "react";
import {
  Alert,
  ArrowLeftIcon,
  Badge,
  Box,
  ButtonLink,
  Card,
  Container,
  Heading,
  Region,
  SegmentedControl,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
  useToast,
} from "@opalacorp/ametista";
import {
  DEMO_TRIAGE_STATUS_META,
  type DemoTriageRecord,
  INITIAL_DEMO_TRIAGES,
  type TriageStatus,
} from "@/lib/content";

type FilterValue = "todas" | TriageStatus;

const FILTER_OPTIONS: ReadonlyArray<{ label: string; value: FilterValue }> = [
  { label: "Todas", value: "todas" },
  { label: "Novas", value: "nova" },
  { label: "Agendadas", value: "agendada" },
  { label: "Em andamento", value: "em_andamento" },
  { label: "Encerradas", value: "encerrada" },
];

const STATUS_SELECT_OPTIONS = (
  Object.keys(DEMO_TRIAGE_STATUS_META) as TriageStatus[]
).map((key) => ({
  label: DEMO_TRIAGE_STATUS_META[key].label,
  value: key,
}));

export function DemoPanelView() {
  const { toast } = useToast();
  const [records, setRecords] = useState<DemoTriageRecord[]>([...INITIAL_DEMO_TRIAGES]);
  const [filter, setFilter] = useState<FilterValue>("todas");

  const counts = useMemo(() => {
    return {
      total: records.length,
      nova: records.filter((item) => item.status === "nova").length,
      agendada: records.filter((item) => item.status === "agendada").length,
      em_andamento: records.filter((item) => item.status === "em_andamento").length,
    };
  }, [records]);

  const filtered = useMemo(() => {
    if (filter === "todas") return records;
    return records.filter((item) => item.status === filter);
  }, [filter, records]);

  function handleStatusChange(id: string, nextStatus: TriageStatus) {
    setRecords((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );
    toast({
      message: `Solicitação ${id} atualizada para "${DEMO_TRIAGE_STATUS_META[nextStatus].label}" (modo demonstração).`,
      tone: "success",
    });
  }

  return (
    <>
      <Region className="bg-[#140e08] py-12 text-white">
        <Container className="max-w-6xl">
          <ButtonLink
            href="/"
            variant="tertiary"
            size="sm"
            className="border-[#5a4128]! bg-[#1c130b]! text-[#f5e3c6]! hover:bg-[#2d1f13]!"
            startIcon={<ArrowLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Voltar ao site
          </ButtonLink>

          <Box className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <Box>
              <Heading
                level={1}
                className="text-2xl font-extrabold tracking-tight text-[#fdf5e6] sm:text-3xl"
              >
                Painel de pré-triagens (demonstração)
              </Heading>
              <Text className="mt-1.5 text-sm text-[#e6d7c1]">
                Prévia da Fase 2 para acompanhar contatos por status sem armazenar relatos
                sigilosos ou documentos.
              </Text>
            </Box>
            <Badge tone="warning" appearance="soft">
              Dados fictícios · Sem backend
            </Badge>
          </Box>
        </Container>
      </Region>

      <Region className="bg-[#faf8f5] py-12">
        <Container className="max-w-6xl space-y-6">
          <Alert tone="info" title="Demonstração local orientada à LGPD">
            <Text className="text-xs leading-relaxed">
              Esta tela exibe registros fictícios apenas no navegador para ilustrar a operação
              interna da Fase 2 (com autenticação segura em produção). Nenhum CPF, RG ou texto
              confidencial da disputa é coletado.
            </Text>
          </Alert>

          <Box className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card variant="outlined" className="border-[#e6dfd5] bg-white p-5">
              <Text className="text-xs font-semibold uppercase tracking-wider text-[#6b5d4f]">
                Total
              </Text>
              <Text className="mt-1 text-3xl font-extrabold text-[#140e08]">{counts.total}</Text>
            </Card>
            <Card variant="outlined" className="border-[#e6dfd5] bg-white p-5">
              <Text className="text-xs font-semibold uppercase tracking-wider text-[#8c622e]">
                Novas
              </Text>
              <Text className="mt-1 text-3xl font-extrabold text-[#8c622e]">{counts.nova}</Text>
            </Card>
            <Card variant="outlined" className="border-[#e6dfd5] bg-white p-5">
              <Text className="text-xs font-semibold uppercase tracking-wider text-[#6b5d4f]">
                Agendadas
              </Text>
              <Text className="mt-1 text-3xl font-extrabold text-[#140e08]">
                {counts.agendada}
              </Text>
            </Card>
            <Card variant="outlined" className="border-[#e6dfd5] bg-white p-5">
              <Text className="text-xs font-semibold uppercase tracking-wider text-[#6b5d4f]">
                Em andamento
              </Text>
              <Text className="mt-1 text-3xl font-extrabold text-[#140e08]">
                {counts.em_andamento}
              </Text>
            </Card>
          </Box>

          <Card variant="outlined" className="border-[#e6dfd5] bg-white p-5 sm:p-6">
            <Box className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <Heading level={2} className="text-lg font-bold text-[#140e08]">
                Fila de contatos ({filtered.length})
              </Heading>
              <SegmentedControl
                label="Filtrar pré-triagens por status"
                options={FILTER_OPTIONS}
                value={filter}
                onValueChange={(value) => setFilter(value as FilterValue)}
              />
            </Box>

            <Box className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#faf8f5]">
                    <TableHead>ID</TableHead>
                    <TableHead>Contato / Perfil</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Cidade</TableHead>
                    <TableHead>Método</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Atualizar</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((item) => {
                    const meta = DEMO_TRIAGE_STATUS_META[item.status];
                    return (
                      <TableRow
                        key={item.id}
                        className="border-b border-[#efe9df] last:border-0"
                      >
                        <TableCell className="font-semibold text-[#140e08]">{item.id}</TableCell>
                        <TableCell>
                          <Text className="text-sm font-semibold text-[#140e08]">
                            {item.contactName}
                          </Text>
                          <Text className="text-xs text-[#6b5d4f]">{item.profile}</Text>
                        </TableCell>
                        <TableCell className="text-sm text-[#3e3226]">{item.category}</TableCell>
                        <TableCell className="text-sm text-[#5c5043]">{item.city}</TableCell>
                        <TableCell>
                          <Badge tone="neutral" appearance="soft">
                            {item.method}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge tone={meta.tone} appearance="soft">
                            {meta.label}
                          </Badge>
                        </TableCell>
                        <TableCell className="min-w-44">
                          <Select
                            label={`Status de ${item.id}`}
                            value={item.status}
                            onValueChange={(value) => {
                              if (value) handleStatusChange(item.id, value as TriageStatus);
                            }}
                            options={STATUS_SELECT_OPTIONS}
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </Box>
          </Card>
        </Container>
      </Region>
    </>
  );
}
