import { useEffect, useRef, useState } from "react";
import { Mail, ArrowUpRight, Download, ArrowUp, X, ChevronLeft, ChevronRight } from "lucide-react";
import batailleNavaleImg from "./assets/projects/bataille-navale.webp";
import batailleNavaleThumb from "./assets/projects/bataille-navale-grille.webp";
import terrariaLikeImg from "./assets/projects/terraria-like.webp";
import batailleNavalePartieImg from "./assets/projects/bataille-navale-partie.webp";
import terrariaCraftingImg from "./assets/projects/terraria-crafting.webp";
import bumpleClientImg from "./assets/projects/bumple-client.webp";
import bumpleGestionnaireImg from "./assets/projects/bumple-gestionnaire.webp";
import bumpleBarmanImg from "./assets/projects/bumple-barman.webp";
import bumpleMenuImg from "./assets/projects/bumple-menu.webp";

function GithubIcon({ size = 16, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.77.12 3.06.74.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.42.36.78 1.06.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A10.99 10.99 0 0 0 23.5 12c0-6.27-5.23-11.5-11.5-11.5Z" />
    </svg>
  );
}

const GITHUB_URL = "https://github.com/fpinheiro05";
const EMAIL = "fpinheiro.pro@gmail.com";
// BASE_URL vaut "/Portfolio/" en production (voir vite.config.js).
const CV_URL = `${import.meta.env.BASE_URL}CV_Florian_PINHEIRO.pdf`;

const competencies = [
  {
    code: "C1",
    title: "Réaliser un développement d'application",
  },
  {
    code: "C2",
    title: "Optimiser des applications",
  },
  {
    code: "C4",
    title: "Système d'information",
  },
  {
    code: "C5",
    title: "Conduire un projet",
  },
  {
    code: "C6",
    title: "Collaborer au sein d'une équipe informatique",
  },
];

const competencyByCode = Object.fromEntries(competencies.map((c) => [c.code, c]));

// `description` : un ou plusieurs paragraphes.
// `evidence` : une phrase par compétence qui explique ce que le projet démontre concrètement.
const projects = [
  {
    name: "Bataille Navale",
    description: [
      "Projet de SAE du semestre 1. Il nous a été demandé de recréer un jeu de société en Java. Avec mon partenaire, nous avons choisi de recréer la « Bataille Navale », pour pouvoir y jouer depuis le terminal.",
    ],
    tags: ["Java"],
    url: `${GITHUB_URL}/BatailleNavale`,
    // Toutes les captures affichées en grand (pas de miniatures).
    largeImages: true,
    images: [
      {
        src: batailleNavaleImg,
        // Vignette recadrée sur le menu et la grille, plus lisible en petit.
        thumb: batailleNavaleThumb,
        alt: "Bataille Navale en console : règles du jeu, menu et grille de placement des navires",
      },
      {
        src: batailleNavalePartieImg,
        alt: "Bataille Navale, partie en cours contre l'ordinateur : plateau du joueur, plateau des tirs et victoire",
        position: "object-left-top",
      },
    ],
    competencies: ["C1", "C5", "C6"],
    evidence: {
      C1: "Développement d'un jeu en Java, jouable sur la console du terminal.",
      C5: "Suivi du projet avec Trello.",
      C6: "Travail en binôme.",
    },
  },
  {
    name: "Terraria-Like",
    description: [
      "Projet de SAE des semestres 2 et 3. Nous devions créer un jeu vidéo 2D de type Terraria, dans lequel on peut miner, construire et fabriquer des objets. Au cours de votre aventure, vous rencontrerez des PNJ et de nombreux ennemis, comme le boss de fin : William Fisk !",
    ],
    tags: ["Java"],
    url: `${GITHUB_URL}/Terraria-Like`,
    largeImages: true,
    images: [
      {
        src: terrariaLikeImg,
        alt: "Terraria-Like : monde 2D en pixel art avec une maison, des arbres, des personnages et un château",
      },
      {
        src: terrariaCraftingImg,
        alt: "Terraria-Like, fenêtre de crafting : fabrication d'une pioche, d'une épée ou d'un téléphone à partir des ressources",
      },
    ],
    competencies: ["C1", "C2", "C5", "C6"],
    evidence: {
      C1: "Développement d'un jeu vidéo en 2D en Java, du style Terraria.",
      C2: "Implémentation d'un algorithme BFS, pour le mouvement des PNJ.",
      C5: "Suivi du projet via Trello, Github, et une réunion sur l'avancée du projet chaque semaine.",
      C6: "Travail en équipe de 3.",
    },
  },
  {
    name: "Bumple",
    description: [
      "Projet de SAE du semestre 3. Dans le cadre d'une mise en situation professionnelle, nous avons travaillé pour un client fictif qui souhaitait moderniser la gestion de sa buvette. Le suivi manuel des commandes, des paiements en espèces et du stock pouvait entraîner des erreurs et compliquer le suivi de l'activité.",
      "Nous avons choisi de centraliser ces opérations dans une application web et de remplacer les règlements en espèces par un compte rechargeable. Chaque client peut payer sa commande à partir de son solde.",
    ],
    tags: ["PHP"],
    url: `${GITHUB_URL}/SiteWebBuvetteAssociative`,
    images: [
      {
        src: bumpleClientImg,
        alt: "Bumple, tableau de bord client : solde, statistiques et produits disponibles",
        position: "object-top",
      },
      {
        src: bumpleGestionnaireImg,
        alt: "Bumple, tableau de bord gestionnaire : membres, produits, chiffre d'affaires et demandes d'adhésion",
        position: "object-top",
      },
      {
        src: bumpleBarmanImg,
        alt: "Bumple, tableau de bord barman : commandes du jour et validation par code de paiement",
        position: "object-top",
      },
      {
        src: bumpleMenuImg,
        alt: "Bumple, menu latéral du gestionnaire : navigation, gestion, statistiques et paramètres",
        position: "object-left-top",
      },
    ],
    competencies: ["C1", "C2", "C4", "C5", "C6"],
    evidence: {
      C1: "Développement d'un site de gestion pour la buvette d'une association.",
      C2: "Refactoring des méthodes et fonctions dans le code.",
      C4: "Mise en place d'une base de données avec phpMyAdmin.",
      C5: "Suivi du projet avec Trello, Github, et une réunion chaque semaine.",
      C6: "Travail en équipe de 3.",
    },
  },
];

const education = [
  {
    period: "2024 — 2027",
    title: "BUT Informatique",
    institution: "IUT de Montreuil — Université Paris 8",
    details: [
      "Parcours C : administration, gestion et exploitation des données",
      "Développement, bases de données, conception, réseaux, systèmes Linux, visualisation de données",
    ],
  },
  {
    period: "2024",
    title: "Baccalauréat technologique STI2D",
    institution: "Lycée Chaptal, Paris — mention Assez Bien",
  },
];

const experience = [
  {
    period: "2026 · 2 mois",
    title: "Stage — Service IT Traitement",
    institution: "Veolia, Aubervilliers",
    details: [
      "Développement d'une application de visualisation de données pour le service IT Traitement",
    ],
  },
  {
    period: "2024 — 2025",
    title: "Aide aux devoirs",
    institution: "Particuliers",
    details: ["Accompagnement d'élèves de primaire en mathématiques"],
  },
];

/** Frise verticale (formation ou expérience). */
function Timeline({ items }) {
  return (
    <ol className="relative flex flex-col gap-10 border-l-2 border-line pl-6 sm:pl-9">
      {items.map((item) => (
        <li className="relative" key={item.title}>
          <span
            aria-hidden="true"
            className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-accent bg-paper sm:-left-[43px]"
          />
          <span className="font-mono text-sm font-semibold text-accent">{item.period}</span>
          <h4 className="mt-1 text-lg font-semibold sm:text-xl">{item.title}</h4>
          <p className="mt-1 text-sm text-muted">{item.institution}</p>
          {item.details && (
            <ul className="mt-3 flex flex-col gap-1.5 text-sm text-muted">
              {item.details.map((d) => (
                <li className="flex gap-2" key={d}>
                  <span className="text-accent" aria-hidden="true">
                    •
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

// Compétences techniques et professionnelles (source : CV et projets).
const skillGroups = [
  {
    id: "technical",
    title: "Compétences techniques",
    items: [
      {
        title: "Langages",
        skills: ["Java", "Python", "C", "PHP", "SQL", "JavaScript", "HTML", "CSS"],
      },
      {
        title: "Données",
        skills: ["PostgreSQL", "MongoDB", "phpMyAdmin", "Qlik", "Création et exploitation de BDD"],
      },
      { title: "Frameworks", skills: ["JavaFX", "JUnit", "Flask"] },
      { title: "Outils", skills: ["Git", "GitHub", "IntelliJ IDEA", "PyCharm"] },
      {
        title: "Conception",
        skills: ["UML", "MVC", "Design patterns", "Tests unitaires", "Algorithmique (BFS)"],
      },
      {
        title: "Systèmes et réseaux",
        skills: [
          "Linux (Ubuntu)",
          "VirtualBox",
          "Commandes Unix",
          "Adressage et routage IPv4/IPv6",
          "DNS",
          "DHCP",
        ],
      },
    ],
  },
  {
    id: "professional",
    title: "Compétences professionnelles",
    items: [
      {
        title: "Travail en équipe",
        description: "Projets réalisés en binôme et en équipe de 3, avec un dépôt GitHub partagé.",
      },
      {
        title: "Conduite de projet",
        description:
          "Suivi des tâches avec Trello et GitHub, et une réunion d'avancement chaque semaine pendant les SAE.",
      },
      {
        title: "Communication et pédagogie",
        description:
          "Aide aux devoirs en mathématiques pour des élèves de primaire (2024 — 2025) : savoir expliquer simplement.",
      },
      {
        title: "Langues",
        description:
          "Français : langue maternelle. Anglais : B2, bon niveau à l'oral et à l'écrit. Espagnol : A2, niveau scolaire.",
      },
    ],
  },
];

const navItems = [
  { label: "À propos", target: "about" },
  { label: "Parcours", target: "formation" },
  { label: "Compétences", target: "competences" },
  { label: "Projets", target: "portfolio" },
  { label: "Contact", target: "contact" },
];

const sectionIds = ["about", "formation", "competences", "portfolio", "contact"];

function scrollToId(id) {
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Renvoie l'id de la section actuellement visible, pour surligner le menu. */
function useActiveSection(ids) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      // Une section est « active » quand elle occupe la zone haute de l'écran.
      { rootMargin: "-30% 0px -60% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

/**
 * Affiche les captures d'un projet en grand dans une boîte de dialogue.
 * Flèches gauche/droite pour naviguer, Échap ou clic à côté pour fermer.
 */
function ImageLightbox({ gallery, onNavigate, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (gallery && dialog && !dialog.open) dialog.showModal();
  }, [gallery]);

  if (!gallery) return null;

  const { images, index } = gallery;
  const image = images[index];
  const hasMany = images.length > 1;
  const go = (step) => onNavigate((index + step + images.length) % images.length);
  const navButtonClass =
    "absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper/90 text-ink shadow transition-colors hover:bg-paper";

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) dialogRef.current.close();
      }}
      onKeyDown={(e) => {
        if (!hasMany) return;
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      aria-label={image.alt}
      className="m-auto max-w-[min(1400px,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-ink/85"
    >
      <figure className="relative">
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[82vh] w-auto rounded-[4px] border border-line bg-paper"
        />
        {hasMany && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className={`${navButtonClass} left-2 sm:left-3`}
              aria-label="Image précédente"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className={`${navButtonClass} right-2 sm:right-3`}
              aria-label="Image suivante"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
        <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm text-paper">
          <span>{image.alt}</span>
          {hasMany && (
            <span className="shrink-0 font-mono text-xs text-paper/70">
              {index + 1} / {images.length}
            </span>
          )}
        </figcaption>
        <button
          type="button"
          onClick={() => dialogRef.current.close()}
          className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper text-ink shadow transition-colors hover:bg-surface-hover sm:-right-4 sm:-top-4"
          aria-label="Fermer l'image"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </figure>
    </dialog>
  );
}

const sectionClass = "mx-auto max-w-[1040px] scroll-mt-20 px-5 py-12 sm:px-7 sm:py-16";
const sectionTitleClass = "mb-6 text-xl font-semibold tracking-tight sm:text-2xl";
const tagClass =
  "inline-flex items-center whitespace-nowrap rounded-full border border-line px-2.5 py-1 text-xs text-ink";
const tagAccentClass =
  "inline-flex items-center whitespace-nowrap rounded-full border border-accent px-2.5 py-1 font-mono text-xs font-medium text-accent";
const primaryButtonClass =
  "inline-flex items-center gap-2 rounded-[3px] border border-ink bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:border-accent hover:bg-accent";
const secondaryButtonClass =
  "inline-flex items-center gap-2 rounded-[3px] border border-ink px-4 py-2.5 text-sm font-medium transition-colors hover:bg-ink hover:text-paper";

export default function Portfolio() {
  // Galerie ouverte en grand : { images, index } ou null.
  const [openGallery, setOpenGallery] = useState(null);
  const activeSection = useActiveSection(sectionIds);

  const onNavClick = (item) => (e) => {
    e.preventDefault();
    scrollToId(item.target);
  };

  const isNavActive = (item) => activeSection === item.target;

  return (
    <div className="min-h-screen bg-paper font-display leading-relaxed text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[3px] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Aller au contenu
      </a>

      <nav
        aria-label="Navigation principale"
        className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur"
      >
        <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="hidden shrink-0 font-mono text-sm font-semibold sm:block"
            aria-label="Retour en haut de page"
          >
            FP
          </a>
          <div className="-mx-1 flex w-full justify-between overflow-x-auto text-xs text-muted sm:mx-0 sm:w-auto sm:justify-end sm:gap-3 sm:text-sm">
            {navItems.map((item) => {
              const active = isNavActive(item);
              return (
                <a
                  key={item.label}
                  href={`#${item.target}`}
                  onClick={onNavClick(item)}
                  aria-current={active ? "location" : undefined}
                  className={`whitespace-nowrap rounded-[3px] px-1 py-1 transition-colors sm:px-2 hover:text-ink ${
                    active ? "bg-surface-hover text-ink" : ""
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      <main id="main">
        <header id="top" className="mx-auto max-w-[1040px] px-5 sm:px-7">
          <div className="max-w-full animate-rise py-12 sm:py-16 md:max-w-2xl md:py-20">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Disponible pour un stage du 8 mars au 18 juin 2027
            </p>
            <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-[44px]">
              Florian PINHEIRO
            </h1>
            <p className="mb-5 text-base font-medium text-accent sm:text-lg">
              Étudiant en BUT Informatique — Parcours Administration, gestion et exploitation des
              données
            </p>
            <p className="mb-8 max-w-xl text-sm text-muted sm:text-base">
              Je recherche un stage de 15 semaines, du 8 mars au 18 juin 2027, en développement et
              administration de bases de données.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className={primaryButtonClass} href={CV_URL} download>
                <Download size={16} aria-hidden="true" /> Télécharger mon CV
              </a>
              <a
                className={secondaryButtonClass}
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={16} /> GitHub
              </a>
              <a
                className={secondaryButtonClass}
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("contact");
                }}
              >
                <Mail size={16} aria-hidden="true" /> Me contacter
              </a>
            </div>
          </div>
        </header>

        <hr className="border-line" />

        <section id="about" className={sectionClass}>
          <h2 className={sectionTitleClass}>À propos</h2>
          <div className="space-y-4 text-sm sm:text-base">
            <p className="max-w-2xl">
              Je suis étudiant en 3e année de BUT Informatique, parcours « Administration, gestion et
              exploitation des données ». Cette formation prépare en particulier aux métiers
              d'administrateur de bases de données et de gestionnaire de grandes masses de données,
              notamment au métier de Data Engineer.
            </p>
            <p className="max-w-2xl">
              Ce portfolio présente mes compétences de BUT à travers les projets et SAE réalisés
              durant les trois dernières années : pour chaque projet, les compétences mobilisées et
              ce qu'il m'a permis de mettre en pratique.
            </p>
          </div>
        </section>

        <hr className="border-line" />

        <section id="formation" className={sectionClass}>
          <h2 className={`${sectionTitleClass} mb-8`}>Parcours</h2>
          <div className="grid gap-12 md:grid-cols-2 md:gap-10">
            <div>
              <h3 className="mb-6 font-mono text-xs font-medium uppercase tracking-wider text-muted">
                Formation
              </h3>
              <Timeline items={education} />
            </div>
            <div>
              <h3 className="mb-6 font-mono text-xs font-medium uppercase tracking-wider text-muted">
                Expérience professionnelle
              </h3>
              <Timeline items={experience} />
            </div>
          </div>
        </section>

        <hr className="border-line" />

        <section id="competences" className={sectionClass}>
          <h2 className={`${sectionTitleClass} mb-2`}>Compétences</h2>
          <p className="mb-10 max-w-xl text-sm text-muted">
            Les langages, outils et savoir-être que j'ai mobilisés en formation et en projet.
          </p>
          <div className="flex flex-col gap-12">
            {skillGroups.map((group) => (
              <div key={group.id}>
                <h3 className="mb-5 text-lg font-semibold tracking-tight sm:text-xl">
                  {group.title}
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {group.items.map((item) => (
                    <article
                      key={item.title}
                      className="rounded-[4px] border border-line p-5 transition-colors hover:border-muted sm:p-6"
                    >
                      <h4 className="mb-3 text-base font-semibold">{item.title}</h4>
                      {item.skills && (
                        <ul className="flex flex-wrap gap-2">
                          {item.skills.map((skill) => (
                            <li className={tagClass} key={skill}>
                              {skill}
                            </li>
                          ))}
                        </ul>
                      )}
                      {item.description && (
                        <p className="text-[13px] text-muted sm:text-sm">{item.description}</p>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-line" />

        <section id="portfolio" className={sectionClass}>
          <h2 className={`${sectionTitleClass} mb-2`}>Projets</h2>
          <p className="mb-8 max-w-xl text-sm text-muted">
            Mes projets et SAE de BUT, avec les compétences qu'ils m'ont permis de mobiliser.
          </p>

          <div className="grid gap-5">
            {projects.map((p) => (
              <article
                className="grid gap-6 rounded-[4px] border border-line p-5 transition-colors hover:border-muted sm:p-6 md:grid-cols-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,4fr)] lg:gap-7"
                key={p.name}
              >
                {/* Image */}
                <div className="flex flex-col gap-2">
                  {(p.largeImages ? p.images : p.images.slice(0, 1)).map((img, i) => (
                    <button
                      type="button"
                      key={img.src}
                      onClick={() => setOpenGallery({ images: p.images, index: i })}
                      className="group block overflow-hidden rounded-[3px] border border-line bg-surface-hover"
                      aria-label={`Agrandir l'image : ${img.alt}`}
                    >
                      <img
                        src={img.thumb ?? img.src}
                        alt={img.alt}
                        loading="lazy"
                        className={`aspect-[2/1] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                          img.position ?? "object-center"
                        }`}
                      />
                    </button>
                  ))}
                  {!p.largeImages && p.images.length > 1 && (
                    <ul
                      className="grid gap-2"
                      style={{
                        gridTemplateColumns: `repeat(${Math.min(p.images.length - 1, 5)}, minmax(0, 1fr))`,
                      }}
                    >
                      {p.images.slice(1).map((img, i) => (
                        <li key={img.src}>
                          <button
                            type="button"
                            onClick={() => setOpenGallery({ images: p.images, index: i + 1 })}
                            className="group block w-full overflow-hidden rounded-[3px] border border-line bg-surface-hover transition-colors hover:border-muted"
                            aria-label={`Agrandir l'image : ${img.alt}`}
                          >
                            <img
                              src={img.thumb ?? img.src}
                              alt=""
                              loading="lazy"
                              className={`aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                                img.position ?? "object-center"
                              }`}
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {!p.largeImages && p.images.length > 1 && (
                    <p className="font-mono text-xs text-muted">
                      {p.images.length} captures — cliquez pour agrandir
                    </p>
                  )}
                </div>

                {/* Description */}
                <div className="flex flex-col md:border-l md:border-line md:pl-6 lg:pl-7">
                  <h3 className="mb-2 font-mono text-lg font-semibold">{p.name}</h3>
                  <div className="mb-4 space-y-3 text-sm text-muted">
                    {p.description.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center gap-2">
                    {p.tags.map((t) => (
                      <span className={tagClass} key={t}>
                        {t}
                      </span>
                    ))}
                    <a
                      className="ml-auto inline-flex items-center gap-1.5 rounded-[3px] border border-line px-3 py-1.5 text-xs font-medium transition-colors hover:border-accent hover:text-accent"
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Voir le code de ${p.name} sur GitHub`}
                    >
                      <GithubIcon size={14} /> Code
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Compétences */}
                <div className="border-t border-line pt-5 md:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                  <h4 className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-muted">
                    Compétences mobilisées
                  </h4>
                  <ul className="flex flex-col gap-2.5">
                    {p.competencies.map((code) => (
                      <li className="flex items-baseline gap-2.5 text-[13px]" key={code}>
                        <span className={tagAccentClass}>{code}</span>
                        <span>
                          {competencyByCode[code].title}
                          {p.evidence[code] && (
                            <span className="block italic text-accent-warm">
                              {p.evidence[code]}
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <hr className="border-line" />

        <section id="contact" className={sectionClass}>
          <h2 className={`${sectionTitleClass} mb-2`}>Contact</h2>
          <p className="mb-7 max-w-xl text-sm text-muted sm:text-base">
            Une proposition de stage, une question sur un projet ? Écrivez-moi, je réponds
            rapidement.
          </p>
          <div className="flex flex-wrap gap-3">
            <a className={primaryButtonClass} href={`mailto:${EMAIL}`}>
              <Mail size={16} aria-hidden="true" /> {EMAIL}
            </a>
            <a className={secondaryButtonClass} href={CV_URL} download>
              <Download size={16} aria-hidden="true" /> CV (PDF)
            </a>
            <a
              className={secondaryButtonClass}
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={16} /> GitHub
            </a>
          </div>
        </section>
      </main>

      <ImageLightbox
        gallery={openGallery}
        onNavigate={(index) => setOpenGallery((g) => ({ ...g, index }))}
        onClose={() => setOpenGallery(null)}
      />

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-4 px-5 py-6 text-xs text-muted sm:px-7">
          <span>© {new Date().getFullYear()} Florian PINHEIRO</span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-1 hover:text-ink"
          >
            Haut de page <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
