import { BookOpenCheck, ShieldCheck, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const FOUNDATION_PILLARS = [
  {
    icon: Smartphone,
    title: "Mobile-first a partir de 360px",
    description:
      "Tipografia legível, contraste WCAG AA e alvos de toque confortáveis para estudar no celular.",
  },
  {
    icon: BookOpenCheck,
    title: "Arquitetura modular preparada",
    description:
      "Fronteiras isoladas de domínio prontas para catálogo, acervo editorial, estudo, simulados e revisão.",
  },
  {
    icon: ShieldCheck,
    title: "Base portável e observável",
    description:
      "Build independente de banco, Web App Manifest instalável e logs estruturados sem vazamento de segredos.",
  },
] as const;

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[720px] flex-col justify-between px-4 py-6 mobile:px-5 tablet:py-10">
      <div className="space-y-6">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-accent-fill font-display text-[17px] font-bold text-white"
              >
                A
              </span>
              <span className="font-display text-[17px] font-bold tracking-tight text-foreground">
                Aprova Concursos
              </span>
            </div>
            <Badge variant="default">Fundação INC-000</Badge>
          </div>

          <div className="space-y-2.5 pt-2">
            <h1 className="font-display text-[28px] leading-[34px] font-bold tracking-tight text-foreground tablet:text-[34px] tablet:leading-[41px]">
              Preparação direta ao ponto para concursos públicos.
            </h1>
            <p className="text-[16px] leading-[22px] text-label-2">
              Ambiente inicial do monólito modular configurado com o Design
              System oficial, tipografia institucional e manifest instalável.
            </p>
          </div>
        </header>

        <section
          aria-label="Pilares da fundação técnica"
          className="grid grid-cols-1 gap-3 tablet:grid-cols-3"
        >
          {FOUNDATION_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title} className="shadow-none">
                <CardHeader className="p-4">
                  <div className="mb-1 flex size-10 items-center justify-center rounded-sm bg-accent-soft text-accent-text">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-[16px] leading-[21px]">
                    {pillar.title}
                  </CardTitle>
                  <CardDescription className="text-[13px] leading-[18px]">
                    {pillar.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </section>

        <Card className="shadow-none">
          <CardHeader className="p-4 pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-[17px] leading-[22px]">
                Estado da fundação
              </CardTitle>
              <Badge variant="success">Pronto para evolução</Badge>
            </div>
            <CardDescription className="text-[13px] leading-[18px]">
              Tokens visuais, fontes e estrutura modular ativos sem dependência
              de banco em tempo de build.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-2.5 p-4 pt-0 mobile:grid-cols-2">
            <div className="rounded-sm bg-fill-2 px-3 py-2.5">
              <p className="text-[11px] leading-[13px] font-semibold tracking-wider text-label-2 uppercase">
                Design System
              </p>
              <p className="mt-1 font-mono text-[13px] leading-[18px] font-medium text-foreground">
                tokens: 91a95d2e
              </p>
            </div>
            <div className="rounded-sm bg-fill-2 px-3 py-2.5">
              <p className="text-[11px] leading-[13px] font-semibold tracking-wider text-label-2 uppercase">
                Viewport mínimo
              </p>
              <p className="mt-1 font-mono text-[13px] leading-[18px] font-medium text-foreground">
                360px · mobile-first
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <footer className="mt-8 border-t border-separator pt-4 text-[12px] leading-[16px] text-label-2">
        Aprova Concursos · Base executável do Incremento 0.
      </footer>
    </main>
  );
}
