import React from "react";
import { Shield, Search, Database, Eye, Gavel, Phone, Mail, Lock, CheckCircle2, MessageSquare, ArrowRight, Scale, RefreshCw, Users } from "lucide-react";

// Observações:
// - Página one-page com seções: Navbar, Hero, Serviços, Como Funciona, Depoimentos, Contato, Footer.
// - Paleta: fundo escuro (#0b0f14) com acentos em verde (#21f39a) e cinzas.
// - Botões principais levam ao WhatsApp (placeholder). Substitua o href pelo seu link real.
// - Ícones via lucide-react. Tailwind para estilo.

const Accent = ({ children }: { children: React.ReactNode }) => (
  <span className="text-emerald-400">{children}</span>
);

const Section = ({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: React.ReactNode }) => (
  <section id={id} className="w-full py-20 px-4">
    <div className="mx-auto max-w-6xl">
      <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">{title}</h2>
      {subtitle && (
        <p className="mt-3 text-slate-300 max-w-3xl">{subtitle}</p>
      )}
      <div className="mt-10">{children}</div>
    </div>
  </section>
);

const Card = ({ icon: Icon, title, desc }: { icon: React.ComponentType<any>; title: string; desc: string }) => (
  <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-lg transition hover:-translate-y-1 hover:border-emerald-500/40">
    <div className="flex items-center gap-4">
      <div className="rounded-xl bg-emerald-500/10 p-3 ring-1 ring-emerald-500/30">
        <Icon className="h-6 w-6 text-emerald-400" />
      </div>
      <h3 className="text-lg font-medium text-white">{title}</h3>
    </div>
    <p className="mt-3 text-sm text-slate-300 leading-relaxed">{desc}</p>
  </div>
);

export default function DataSeekLanding() {
  return (
    <div className="min-h-screen w-full bg-[#0b0f14] text-slate-200">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-[#0b0f14]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="#inicio" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 ring-1 ring-emerald-500/30">
              <Shield className="h-5 w-5 text-emerald-400" />
            </div>
            <span className="text-xl font-semibold tracking-tight text-white">
              DATA<Accent>SEEK</Accent>
            </span>
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#servicos" className="text-sm text-slate-300 hover:text-white">Serviços</a>
            <a href="#como-funciona" className="text-sm text-slate-300 hover:text-white">Como funciona</a>
            <a href="#depoimentos" className="text-sm text-slate-300 hover:text-white">Depoimentos</a>
            <a href="#contato" className="text-sm text-slate-300 hover:text-white">Contato</a>
            <a href="https://wa.me/5547933846873" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/90 px-4 py-2 text-sm font-medium text-[#0b0f14] hover:bg-emerald-400">
              Falar no WhatsApp <ArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="w-full px-4 pt-16 pb-10">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl md:text-5xl font-semibold text-white tracking-tight leading-tight">
              Proteção, <Accent>consulta</Accent> e monitoramento de dados para pessoas e empresas.
            </h1>
            <p className="mt-4 text-slate-300">
              Blindagem de contas, remoção de conteúdo, investigação e verificação de informação com foco em defesa.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#servicos" className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300 hover:bg-emerald-500/20">Ver serviços</a>
              <a href="https://wa.me/5547933846873" target="_blank" rel="noreferrer" className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-[#0b0f14] hover:bg-slate-100">Solicitar consulta</a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-2xl font-semibold text-white">2k+</p>
                <p className="text-xs text-slate-400">Consultas realizadas</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">98%</p>
                <p className="text-xs text-slate-400">Clientes satisfeitos</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">24/7</p>
                <p className="text-xs text-slate-400">Monitoramento</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-emerald-500/10 blur-2xl" />
            <div className="relative rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/30 to-slate-900/10 p-6">
              <div className="grid grid-cols-2 gap-4">
                <Feature icon={Search} title="Consulta de Dados" />
                <Feature icon={Lock} title="Blindagem de Conta" />
                <Feature icon={Eye} title="Monitoramento" />
                <Feature icon={Gavel} title="Segurança para Advogados" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <Section
        id="servicos"
        title={<>
          Nossos <Accent>Serviços</Accent>
        </> as any}
        subtitle="Pacotes modulares para cada necessidade. Todos com relatório e evidências."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card icon={Database} title="Consulta de Dados" desc="Busca em bases públicas/privadas, CPF/CNPJ, vínculos, contatos e sinais de fraude." />
          <Card icon={Lock} title="Blindagem de Contas" desc="Endurecimento de segurança, 2FA, higiene digital e resposta a incidentes." />
          <Card icon={RefreshCw} title="Remoção de Dados" desc="Retirada de dados vazados/índices, DMCA e desindexação orientada." />
          <Card icon={Eye} title="Monitoramento" desc="Rastreamento contínuo de menções, exposições e credential leaks." />
          <Card icon={Scale} title="Suporte a Advogados" desc="Coleta preservada, cadeia de custódia e parecer técnico para peças." />
          <Card icon={Users} title="Verificação de Empresas" desc="Conexões societárias, endereço, sócios, passivos e cpfs." />
        </div>
      </Section>

      {/* COMO FUNCIONA */}
      <Section id="como-funciona" title={<>Como <Accent>Funciona</Accent></> as any} subtitle="Processo claro, com prazos e comunicação direta.">
        <ol className="grid gap-6 md:grid-cols-4">
          <Step n={1} title="Briefing" desc="Entendemos o caso e definimos o escopo." />
          <Step n={2} title="Acesso/Autorização" desc="Coletamos evidências com consentimento e logs." />
          <Step n={3} title="Execução" desc="Consulta, investigação, mitigação e monitoramento." />
          <Step n={4} title="Relatório" desc="Entregamos laudo e próximos passos." />
        </ol>
        <div className="mt-8">
          <a href="https://wa.me/5547933846873" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/90 px-5 py-3 font-medium text-[#0b0f14] hover:bg-emerald-400">
            Agendar avaliação <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </Section>

      {/* DEPOIMENTOS */}
      <Section id="depoimentos" title={<>O que dizem <Accent>nossos clientes</Accent></> as any}>
        <div className="grid gap-6 md:grid-cols-3">
          <Testimonial quote="Resolveram um golpe em 48h, com relatório completo para o BO." author="Daniel, RJ" />
          <Testimonial quote="Estruturaram toda a proteção de contas do escritório." author="Dra. Marina, SP" />
          <Testimonial quote="Monitoramento pegou vazamento antes de virar problema." author="Felipe, PR" />
        </div>
      </Section>

      {/* CONTATO */}
      <Section id="contato" title={<>Fale com a <Accent>DataSeek</Accent></> as any} subtitle="Resposta rápida via WhatsApp. Horário comercial (expediente estendido em incidentes).">
        <div className="grid gap-6 md:grid-cols-3">
          <ContactCard icon={Phone} title="WhatsApp" value="(55) 47 93384-6873" href="https://wa.me/5547933846873" />
          <ContactCard icon={Mail} title="E‑mail" value="contato.dataseek@gmail.com" href="mailto:contato.dataseek@gmail.com" />
          <ContactCard icon={Shield} title="Incidentes" value="Prioridade 24/7" href="#" />
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/60 bg-[#0b0f14] py-10">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-4">
          <div className="col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 ring-1 ring-emerald-500/30">
                <Shield className="h-5 w-5 text-emerald-400" />
              </div>
              <span className="text-lg font-semibold text-white">DATA<Accent>SEEK</Accent></span>
            </div>
            <p className="mt-3 max-w-md text-sm text-slate-400">
              Consultoria e investigação em segurança digital. Foco em defesa: blindagem, monitoramento e remoção de dados.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Links rápidos</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#servicos" className="hover:text-white">Serviços</a></li>
              <li><a href="#como-funciona" className="hover:text-white">Como funciona</a></li>
              <li><a href="#depoimentos" className="hover:text-white">Depoimentos</a></li>
              <li><a href="#contato" className="hover:text-white">Contato</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#" className="hover:text-white">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-white">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-white">LGPD</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-6xl px-4 text-xs text-slate-500">
          © {new Date().getFullYear()} DataSeek — Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}

function Feature({ icon: Icon, title }: { icon: React.ComponentType<any>; title: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
      <div className="rounded-lg bg-emerald-500/10 p-2 ring-1 ring-emerald-500/30">
        <Icon className="h-5 w-5 text-emerald-400" />
      </div>
      <span className="text-sm text-white">{title}</span>
    </div>
  );
}

function Step({ n, title, desc }: { n: number; title: string; desc: string }) {
  return (
    <li className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-sm font-semibold text-emerald-300 ring-1 ring-emerald-500/30">{n}</div>
        <h4 className="text-white">{title}</h4>
      </div>
      <p className="mt-2 text-sm text-slate-300">{desc}</p>
    </li>
  );
}

function Testimonial({ quote, author }: { quote: string; author: string }) {
  return (
    <blockquote className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <div className="mb-3 flex items-center gap-2 text-emerald-300"><CheckCircle2 className="h-4 w-4" /> Verificado</div>
      <p className="text-slate-200">“{quote}”</p>
      <footer className="mt-3 text-sm text-slate-400">— {author}</footer>
    </blockquote>
  );
}

function ContactCard({ icon: Icon, title, value, href }: { icon: React.ComponentType<any>; title: string; value: string; href: string }) {
  return (
    <a href={href} className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-5 hover:border-emerald-500/40">
      <div className="rounded-xl bg-emerald-500/10 p-3 ring-1 ring-emerald-500/30">
        <Icon className="h-6 w-6 text-emerald-400" />
      </div>
      <div>
        <div className="text-sm text-slate-400">{title}</div>
        <div className="text-white">{value}</div>
      </div>
    </a>
  );
}