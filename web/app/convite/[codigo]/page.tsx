import type { Metadata } from "next";
import { InviteView } from "@/components/invite-view";
import { DEMO_INVITES } from "@/lib/verification";

interface ConvitePageProps {
  params: Promise<{ codigo: string }>;
}

export const metadata: Metadata = {
  title: "Convite Digital Oficial | Camef Brasil",
  description:
    "Consulta pública de convite voluntário de mediação ou conciliação da Camef Brasil, sem exposição de dados sensíveis (LGPD).",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return DEMO_INVITES.map((invite) => ({
    codigo: invite.code,
  }));
}

export default async function ConvitePage({ params }: ConvitePageProps) {
  const { codigo } = await params;
  return <InviteView code={decodeURIComponent(codigo)} />;
}
