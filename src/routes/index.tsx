import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, ArrowRight, Film, Clapperboard, Layers, Compass, GraduationCap, Lightbulb, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/ContactForm";
import portrait from "@/assets/siddy-portrait.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mindset & Leadership | Montage vidéo & formation — Amadou Siddy Diallo" },
      {
        name: "description",
        content:
          "Amadou Siddy Diallo : monteur vidéo, créateur de contenu, coach Mindset & Leadership et formateur à Conakry.",
      },
      { property: "og:title", content: "Mindset & Leadership | Amadou Siddy Diallo" },
      {
        property: "og:description",
        content: "Du potentiel à l’impact. Montage vidéo, Créateur 360 et coaching à Conakry.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  [
    "Montage vidéo professionnel",
    "Montage et valorisation de contenus pour personnalités publiques, entrepreneurs, créateurs et entreprises.",
  ],
  [
    "Spots publicitaires",
    "Contenus audiovisuels pour promouvoir produits, services, marques et activités commerciales.",
  ],
  [
    "Accompagnement contenu",
    "Prise en charge du montage pour développer votre présence sur les réseaux tout en gagnant du temps.",
  ],
  [
    "Coaching Mindset & Leadership",
    "Discipline, confiance en soi, développement du potentiel, vision et leadership personnel.",
  ],
  [
    "Formation montage vidéo",
    "Partir de zéro, maîtriser les fondamentaux, constituer ses réalisations et décrocher son premier client.",
  ],
  [
    "Conseil & formation contenu",
    "Avec CRÉATEUR 360, apprendre à concevoir, réaliser et diffuser ses propres contenus.",
  ],
];

const f1 = [
  "Identification du domaine et du positionnement",
  "Définition du public cible",
  "Choix des plateformes numériques",
  "Outils et équipements nécessaires",
  "Stratégie de contenu",
  "Bonnes pratiques de communication digitale",
];
const f2 = [
  "Préparation et organisation d’un contenu",
  "Tournage avec un smartphone",
  "Cadrage, lumière et prise de son",
  "Montage vidéo avec CapCut",
  "Textes, effets, transitions et sous-titres",
  "Préparation et diffusion des publications",
];
const formation = [
  "Découverte de l’univers du montage",
  "Fonctionnalités essentielles de CapCut",
  "Techniques de montage professionnel",
  "Projets pratiques",
  "Constitution d’un portfolio",
  "Prospection de clients",
  "Positionnement de ses services",
  "Monétisation de ses compétences",
];
const skills = [
  "Montage CapCut",
  "Spots publicitaires",
  "TikTok · Reels · YouTube",
  "Tournage smartphone",
  "Cadrage, lumière, son",
  "Structuration de contenus",
  "Conseil en création",
  "Coaching Mindset",
  "Leadership",
  "Prospection en ligne",
  "Formation numérique",
];
const contacts = [
  ["Email", "amadousiddyd0@gmail.com", "mailto:amadousiddyd0@gmail.com"],
  ["WhatsApp", "+224 613 474 418", "https://wa.me/224613474418"],
  ["TikTok", "@siddy.mindset", "https://www.tiktok.com/@siddy.mindset"],
  ["YouTube", "@siddy.mindset", "https://www.youtube.com/@siddy.mindset"],
  ["Facebook", "Siddy Mindset", "https://www.facebook.com/share/1CEnbzrUwm/"],
];

function Label({ n, t }: { n: string; t: string }) {
  return (
    <div className="mb-8 grid grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-3 text-sm font-semibold uppercase text-gold md:mb-10">
      <span>{n}</span>
      <span className="h-px w-8 bg-gold md:w-16" />
      <span className="min-w-0">{t}</span>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

const serviceIcons = [Film, Clapperboard, Layers, Compass, GraduationCap, Lightbulb];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["#apropos", "À propos"],
    ["#services", "Services"],
    ["#createur360", "Créateur 360"],
    ["#formation", "Formation"],
    ["#contact", "Contact"],
  ] as const;
  return (
    <main className="portfolio bg-ink font-sans text-pure">
      <a href="#contenu" className="portfolio-skip">Aller au contenu</a>
      <nav aria-label="Navigation principale" className="fixed inset-x-0 top-0 z-20 border-b border-pure/10 bg-ink/95 backdrop-blur">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-3 lg:flex lg:justify-between lg:py-5">
          <a href="#top" onClick={() => setMenuOpen(false)} className="min-w-0 font-display text-xs font-semibold uppercase leading-relaxed tracking-[0.12em] text-gold sm:text-sm">
            MINDSET &amp; LEADERSHIP
          </a>
          <Button variant="ghost" size="icon" className="h-11 w-11 shrink-0 rounded-none text-gold hover:bg-pure/5 hover:text-gold lg:hidden"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
          <div className="hidden items-center gap-7 text-xs lg:flex">
            {links.map(([h, l]) => <a key={h} href={h} className={h === "#contact" ? "border border-gold/60 px-4 py-3 text-gold transition-colors hover:bg-gold hover:text-ink" : "py-3 text-pure/70 transition-colors hover:text-gold"}>{l}</a>)}
          </div>
        </div>
        {menuOpen && <div id="mobile-menu" className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-pure/10 bg-ink px-6 pb-4 lg:hidden" onKeyDown={(e) => { if (e.key === "Escape") setMenuOpen(false); }}>
          {links.map(([h, l]) => <a key={h} href={h} onClick={() => setMenuOpen(false)} className="block border-b border-pure/10 py-4 text-base text-pure hover:text-gold">{l}</a>)}
        </div>}
      </nav>

      <section id="top" className="portfolio-cover relative border-b border-pure/10">
        <div id="contenu" className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-14 pt-28 md:grid-cols-[1.05fr_1fr] md:gap-12 md:pb-20 md:pt-36">
          <div className="min-w-0">
            <p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-gold"><span className="h-px w-8 bg-gold" />Montage · Création · Transmission</p>
            <h1 className="font-display text-4xl font-semibold leading-[1.13] sm:text-5xl lg:text-[3.5rem]">Votre vision.<br />Des contenus<br /><span className="text-gold">qui font la différence.</span></h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-pure/65">Je suis Amadou Siddy Diallo. J’accompagne vos projets de montage vidéo et vous aide à développer vos compétences en création de contenu.</p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Button asChild variant="ghost" className="h-auto min-h-12 whitespace-normal rounded-none border border-gold px-6 py-4 text-gold hover:bg-gold hover:text-ink"><a href="#contact">Parlons de votre projet <ArrowUpRight aria-hidden="true" /></a></Button>
              <a href="#services" className="inline-flex min-h-12 items-center gap-2 text-sm text-pure/80 hover:text-gold">Découvrir mes services <ArrowRight className="size-4" aria-hidden="true" /></a>
            </div>
            <div className="mt-10 border-t border-pure/10 pt-5 text-xs leading-relaxed text-pure/50">Montage vidéo professionnel · Formation CapCut<br />Coaching Mindset &amp; Leadership</div>
          </div>
          <div className="portfolio-portrait relative mx-auto w-full max-w-lg border border-gold/25 p-2">
            <img src={portrait} alt="Amadou Siddy Diallo, créateur et formateur Mindset & Leadership" width={768} height={768} fetchPriority="high" className="aspect-square h-auto w-full object-contain" />
            <div className="flex items-center justify-between gap-3 border-t border-gold/20 px-3 pb-2 pt-4"><p className="font-display text-sm font-medium">Amadou Siddy Diallo</p><span className="text-xs text-gold">Créateur &amp; formateur</span></div>
          </div>
        </div>
      </section>

      <section id="apropos" className="bg-cream py-24 text-ink">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[1fr_1.3fr]">
          <div><Label n="01" t="À propos" /><h2 className="font-display text-4xl font-semibold leading-tight">Le sens du contenu.<br />Le goût de <span className="text-ink/55">transmettre.</span></h2></div>
          <div className="space-y-5 leading-relaxed text-ink/75">
            <p className="text-lg">Monteur vidéo professionnel, créateur de contenu et coach en Mindset &amp; Leadership, je relie la créativité à un objectif : donner du sens à ce que vous partagez.</p>
            <p>J’accompagne les personnalités publiques, les entrepreneurs et les entreprises dans la valorisation de leur image. Je forme aussi les débutants aux compétences numériques, du premier montage à la recherche de leurs premiers clients.</p>
            <blockquote className="border-l-2 border-gold pl-5 font-display text-xl leading-relaxed text-ink">Transformer le potentiel en compétence, la compétence en opportunité et l’opportunité en impact.</blockquote>
          </div>
        </div>
      </section>

      <section id="services" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Label n="02" t="Les services" />
          <div className="mb-12 grid gap-5 md:grid-cols-2"><h2 className="font-display text-4xl font-semibold leading-tight">Le bon accompagnement,<br /><span className="text-gold">pour votre projet.</span></h2><p className="max-w-md self-end leading-relaxed text-pure/60">Créer pour votre marque, vous accompagner au quotidien ou vous transmettre un savoir-faire : choisissez ce dont vous avez besoin.</p></div>
          <div className="grid gap-px border border-pure/10 bg-pure/10 md:grid-cols-2 lg:grid-cols-3">
            {services.map(([t, d], i) => {
              const Icon = serviceIcons[i] ?? Film;
              return <article key={t} className="group flex flex-col bg-ink p-8 transition-colors hover:bg-pure/5">
                <div className="flex items-center justify-between"><Icon className="size-7 text-gold" strokeWidth={1.4} aria-hidden="true" /><span className="font-display text-xs text-pure/40">0{i + 1}</span></div>
                <h3 className="mb-3 mt-8 font-display text-xl font-semibold leading-snug">{t}</h3><p className="mb-7 flex-1 text-sm leading-relaxed text-pure/60">{d}</p>
                <a href="#contact" className="inline-flex min-h-11 items-center justify-between gap-3 border-t border-pure/10 pt-4 text-sm text-gold" aria-label={`Discuter de votre projet : ${t}`}>Discuter de mon projet <ArrowUpRight className="size-4" aria-hidden="true" /></a>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section id="createur360" className="bg-cream py-24 text-ink">
        <div className="mx-auto max-w-6xl px-6">
          <Label n="03" t="Programme Créateur 360" />
          <div className="grid gap-6 md:grid-cols-2"><h2 className="font-display text-5xl font-semibold leading-tight">De l’idée<br />à la création.</h2><div className="self-end"><p className="mb-3 font-display text-xl font-semibold">CRÉATEUR 360</p><p className="max-w-lg leading-relaxed text-ink/70">Un programme pour structurer votre projet, apprendre à réaliser vos contenus et les diffuser avec une intention claire.</p></div></div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[{ k: "Formule 01", t: "Conseil & orientation", d: "Structurer votre projet et définir votre stratégie.", items: f1 }, { k: "Formule 02", t: "Initiation pratique", d: "Concevoir, réaliser et publier vos propres contenus.", items: f2 }].map(({ k, t, d, items }) => <article key={k} className="border border-ink/10 bg-pure p-8"><p className="text-xs font-semibold uppercase tracking-[0.15em] text-ink/55">{k}</p><h3 className="mt-4 font-display text-2xl font-semibold">{t}</h3><p className="mb-7 mt-3 text-sm text-ink/65">{d}</p><div className="text-sm leading-relaxed text-ink/80"><List items={items} /></div></article>)}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-ink/15 pt-7"><p className="text-sm text-ink/65">Individuel ou petits groupes · Présentiel à Conakry ou à distance</p><a href="#contact" className="inline-flex min-h-11 items-center gap-3 text-sm font-medium text-ink">Parler de ma formation <ArrowUpRight className="size-4" aria-hidden="true" /></a></div>
        </div>
      </section>

      <section id="formation" className="py-24">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2">
          <div><Label n="04" t="Formation montage vidéo" /><h2 className="font-display text-4xl font-semibold leading-tight">Apprendre une compétence.<br /><span className="text-gold">Ouvrir des perspectives.</span></h2><p className="mt-6 leading-relaxed text-pure/65">Des fondamentaux de CapCut aux projets pratiques, construisez votre savoir-faire et préparez-vous à proposer vos services. Un parcours pensé pour les débutants.</p><a href="#contact" className="mt-7 inline-flex min-h-12 items-center gap-3 border-b border-gold/50 text-sm text-gold">Me renseigner sur la formation <ArrowUpRight className="size-4" aria-hidden="true" /></a></div>
          <div className="border-l border-gold/30 pl-7 text-sm leading-relaxed text-pure/80"><List items={formation} /></div>
        </div>
        <div className="mx-auto mt-16 max-w-6xl px-6"><p className="mb-5 text-xs uppercase tracking-[0.15em] text-pure/45">Mes domaines de compétence</p><div className="flex flex-wrap gap-2">{skills.map((s) => <span key={s} className="border border-pure/15 px-4 py-2 text-xs text-pure/70">{s}</span>)}</div></div>
      </section>

      <section id="approche" className="border-y border-pure/10 py-24">
        <div className="mx-auto max-w-6xl px-6"><Label n="05" t="Mon approche" /><h2 className="max-w-2xl font-display text-4xl font-semibold leading-tight">Un projet clair.<br />Une collaboration qui a du sens.</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">{[
            ["01", "Comprendre votre besoin", "Votre objectif, votre public, votre style : nous partons de ce qui compte pour vous."],
            ["02", "Définir la bonne direction", "Prestation, accompagnement ou formation : le format est adapté à votre projet."],
            ["03", "Créer et progresser", "Un travail guidé par votre vision, avec une attention portée au contenu et à sa présentation."],
          ].map(([n, t, d]) => <div key={n} className="border-t border-gold/40 pt-6"><span className="text-xs text-gold">{n}</span><h3 className="mb-3 mt-5 font-display text-lg font-medium">{t}</h3><p className="text-sm leading-relaxed text-pure/60">{d}</p></div>)}</div>
          <p className="mt-14 max-w-3xl border-l-2 border-gold pl-6 font-display text-xl leading-relaxed text-pure/80">Chaque personne possède un potentiel à développer. Une vision, des compétences et le courage de passer à l’action lui donnent une direction.</p>
        </div>
      </section>

      <section id="contact" className="py-24">
        <div className="mx-auto max-w-6xl px-6"><Label n="06" t="Contact" />
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="min-w-0"><h2 className="font-display text-4xl font-semibold leading-tight">Votre prochain projet<br /><span className="text-gold">commence ici.</span></h2><p className="mb-8 mt-6 max-w-md leading-relaxed text-pure/60">Décrivez votre besoin. Les tarifs et les modalités sont étudiés selon vos objectifs et la nature de votre projet.</p>
              <a href="https://wa.me/224613474418" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-3 border border-pure/25 px-5 py-3 text-sm hover:border-gold hover:text-gold">Échanger sur WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" /></a>
              <div className="mt-10 divide-y divide-pure/10">{contacts.map(([k, v, h]) => <a key={k} href={h} target="_blank" rel="noreferrer" className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 py-4 text-sm hover:text-gold"><span className="text-xs uppercase text-pure/50">{k}</span><span className="min-w-0 text-right">{v} <span aria-hidden="true">↗</span></span></a>)}</div>
            </div>
            <div className="min-w-0 border border-pure/15 bg-pure/[0.025] p-6 sm:p-8"><h3 className="mb-3 font-display text-2xl font-medium">Parlez-moi de votre besoin</h3><p className="mb-8 text-sm leading-relaxed text-pure/55">Une prestation, un accompagnement ou une formation : choisissez votre demande et laissez-moi un message.</p><ContactForm /></div>
          </div>
        </div>
      </section>
      <footer className="border-t border-pure/10 px-6 py-8"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5"><div><p className="font-display text-xs font-semibold tracking-[0.1em] text-gold">MINDSET &amp; LEADERSHIP</p><p className="mt-2 text-xs text-pure/45">Amadou Siddy Diallo · Création &amp; transmission</p></div><a href="#top" className="inline-flex min-h-11 items-center gap-3 text-xs text-pure/60 hover:text-gold">Retour en haut <ArrowUpRight className="size-4" aria-hidden="true" /></a></div></footer>
    </main>
  );
}
