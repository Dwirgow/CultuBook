<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
  <meta name="theme-color" content="#fdfbf7" id="meta-theme-color" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <meta name="apple-mobile-web-app-title" content="CultuBook" />
  <link rel="manifest" href="./manifest.json" />
  <link id="favicon-link" rel="icon" type="image/png" href="./icon-512.png" />
  <link id="apple-touch-icon-link" rel="apple-touch-icon" href="./icon-512.png" />
  <title>CultuBook — Résumés de Livres, Débats, Culture &amp; Actualités</title>

  <!-- Google Fonts : Typographie éditoriale & Polar -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,700&family=Cinzel:wght@700&family=Cormorant+Garamond:ital,wght@0,700;1,600&family=Fraunces:opsz,wght@9..144,700&family=Inter:wght@400;500;600;700;800&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&display=swap" rel="stylesheet">

  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'system-ui', 'sans-serif'],
            serif: ['Lora', 'Georgia', 'serif'],
            display: ['Playfair Display', 'Georgia', 'serif'],
          },
          colors: {
            noir: {
              950: '#090b10',
              900: '#0f131c',
              800: '#181e2b',
              700: '#242c3e',
              600: '#354057'
            },
            papier: {
              50: '#fdfbf7',
              100: '#f7f2e8',
              200: '#ebe2d0',
              800: '#2b251e',
              900: '#1b1713'
            },
            ambre: {
              400: '#fbbf24',
              500: '#f59e0b',
              600: '#d97706'
            },
            scelle: {
              500: '#dc2626',
              600: '#b91c1c',
              700: '#991b1b'
            }
          }
        }
      }
    };
  </script>

  <style>
    html {
      scroll-behavior: smooth;
    }
    body {
      transition: background-color 0.25s ease, color 0.25s ease;
    }
    /* Mise en forme soignée du corps de lecture (Livres & Capsules) */
    .dossier-prose p {
      margin-bottom: 1.35em;
      line-height: 1.82;
    }
    .dossier-prose h3 {
      font-family: 'Playfair Display', Georgia, serif;
      font-weight: 700;
      font-size: 1.42em;
      margin-top: 2em;
      margin-bottom: 0.8em;
      line-height: 1.3;
    }
    .dark .dossier-prose h3 {
      color: #fbbf24;
    }
    html:not(.dark) .dossier-prose h3 {
      color: #92400e;
    }
    .dossier-prose blockquote {
      border-left: 3px solid #f59e0b;
      padding: 0.9rem 1.25rem;
      margin: 1.5rem 0;
      font-style: italic;
      border-radius: 0 0.75rem 0.75rem 0;
    }
    .dark .dossier-prose blockquote {
      background: rgba(245, 158, 11, 0.08);
      color: #fde68a;
    }
    html:not(.dark) .dossier-prose blockquote {
      background: rgba(217, 119, 6, 0.09);
      color: #78350f;
    }
    .dossier-prose strong {
      font-weight: 600;
    }
    .dark .dossier-prose strong {
      color: #f8fafc;
    }
    html:not(.dark) .dossier-prose strong {
      color: #111827;
    }
    /* Lettrine polar sur le premier paragraphe */
    .dropcap::first-letter {
      float: left;
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 3.35em;
      line-height: 0.85;
      padding-right: 0.12em;
      padding-top: 0.05em;
      font-weight: 700;
      color: #f59e0b;
    }
    /* Tampon Rouge Scellé */
    .seal-stamp {
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    ::-webkit-scrollbar-track {
      background: transparent;
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(148, 163, 184, 0.3);
      border-radius: 9999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(245, 158, 11, 0.55);
    }
	#book-read-view, #debate-read-view, #piece-reader-card, #actu-reader-card {
  padding-left: 1rem;
  padding-right: 1rem;
}
/* 1. Grain papier subtil (mode clair & sombre) */
    body::after {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 35;
      opacity: 0.03;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }
    .dark body::after {
      opacity: 0.018;
    }

    /* 2. Typographie presse : césure française douce & ornement de fin */
    .dossier-prose,
    #debate-read-view p {
      hyphens: auto;
      -webkit-hyphens: auto;
      text-rendering: optimizeLegibility;
    }
    .dossier-prose::after,
    #debate-cons-section::after {
      content: "✦   ✦   ✦";
      display: block;
      text-align: center;
      font-size: 0.7rem;
      letter-spacing: 0.35em;
      color: rgba(245, 158, 11, 0.55);
      margin-top: 2rem;
      margin-bottom: 0.25rem;
    }

    /* 3. Transitions douces à l'ouverture des pages & retour tactile */
    @keyframes fadeUpEditorial {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    main > section:not(.hidden),
    #book-detail-view:not(.hidden),
    #debate-detail-view:not(.hidden),
    #piece-reader-card:not(.hidden),
    #actu-reader-card:not(.hidden),
    #book-read-view:not(.hidden),
    #book-quiz-view:not(.hidden),
    #debate-read-view:not(.hidden),
    #debate-quiz-view:not(.hidden) {
      animation: fadeUpEditorial 0.22s cubic-bezier(0.16, 1, 0.3, 1);
    }

    #today-cards-list > [onclick],
    #books-cards-list > [onclick],
    #debates-cards-list > [onclick],
    #actus-cards-grid > [onclick],
    #pieces-cards-list > [onclick],
    #archives-summary-cards > [onclick] {
      transition: transform 0.15s ease, border-color 0.2s ease, background-color 0.2s ease;
    }
    #today-cards-list > [onclick]:active,
    #books-cards-list > [onclick]:active,
    #debates-cards-list > [onclick]:active,
    #actus-cards-grid > [onclick]:active,
    #pieces-cards-list > [onclick]:active,
    #archives-summary-cards > [onclick]:active {
      transform: scale(0.985);
    }

    /* 4. Filet latéral coloré par rubrique & aperçus réguliers (2 lignes) */
    #books-cards-list > [onclick],
    #today-cards-list > [onclick*="Book"],
    #archives-summary-cards > [onclick*="'livre'"] {
      border-left: 3.5px solid #f59e0b !important;
    }
    #debates-cards-list > [onclick],
    #today-cards-list > [onclick*="Debate"],
    #archives-summary-cards > [onclick*="'debats'"] {
      border-left: 3.5px solid #0ea5e9 !important;
    }
    #actus-cards-grid > [onclick],
    #today-cards-list > [onclick*="Actu"],
    #archives-summary-cards > [onclick*="'actus'"] {
      border-left: 3.5px solid #10b981 !important;
    }
    #pieces-cards-list > [onclick],
    #today-cards-list > [onclick*="Capsule"],
    #archives-summary-cards > [onclick*="'pieces'"] {
      border-left: 3.5px solid #f43f5e !important;
    }

    #today-cards-list > button p,
    #books-cards-list > [onclick] p:last-child,
    #debates-cards-list > [onclick] p,
    #actus-cards-grid > [onclick] p,
    #pieces-cards-list > [onclick] p {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    /* 5. Barre de navigation native avec icônes & zone iPhone */
    nav[aria-label="Navigation principale"] {
      padding-bottom: env(safe-area-inset-bottom, 0px);
    }
    nav[aria-label="Navigation principale"] button {
      flex-direction: column !important;
      gap: 3px !important;
      padding-top: 0.42rem !important;
      padding-bottom: 0.42rem !important;
      font-size: 0.66rem !important;
      line-height: 1.1 !important;
      overflow: visible !important;
    }
    @media (min-width: 640px) {
      nav[aria-label="Navigation principale"] button {
        font-size: 0.75rem !important;
      }
    }
    nav[aria-label="Navigation principale"] button svg {
      transition: transform 0.18s ease;
    }
    nav[aria-label="Navigation principale"] button.font-bold svg {
      transform: translateY(-1px) scale(1.08);
      stroke-width: 2.25;
    }
	
	/* Coupe tout débordement horizontal sans bloquer le défilement vertical */
    html, body {
      overflow-x: clip;
    }

    /* Verrouille la barre de navigation du bas sur son propre calque matériel */
    nav[aria-label="Navigation principale"] {
      transform: translate3d(0, 0, 0);
      -webkit-transform: translate3d(0, 0, 0);
      touch-action: manipulation;
    }
	nav[aria-label="Navigation principale"] button.font-bold > span:first-child {
      transform: translateY(-1px) scale(1.06);
      transition: transform 0.18s ease;
    }
	
	/* Mode Lecture tranquille : masquage fluide de la barre du bas au défilement */
    nav[aria-label="Navigation principale"] {
      transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
    }
    nav[aria-label="Navigation principale"].quiet-nav-hidden {
      transform: translate3d(0, 110%, 0) !important;
      -webkit-transform: translate3d(0, 110%, 0) !important;
      opacity: 0;
      pointer-events: none;
    }
	
	#header-brand-title {
      font-family: 'Cinzel', Georgia, serif !important;
    }
	
  </style>
</head>

<body class="bg-papier-50 text-papier-900 dark:bg-noir-950 dark:text-slate-200 font-sans min-h-screen flex flex-col selection:bg-ambre-500/30">

  <!-- Barre de progression visible uniquement pendant la lecture d'un article -->
  <div id="reading-progress-container" class="hidden fixed top-0 left-0 right-0 h-1.5 z-50 bg-papier-200/70 dark:bg-noir-800/80">
    <div id="reading-progress-bar" class="h-full bg-gradient-to-r from-scelle-600 via-ambre-500 to-amber-300 w-0 transition-all duration-150"></div>
  </div>

 <!-- En-tête : Logo/Retour à gauche | CultuBook centré | Série & Réglages à droite -->
  <header class="sticky top-0 z-40 backdrop-blur-md bg-papier-50/95 border-b border-papier-200">
    <div class="relative w-full px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">

      <!-- Gauche : Logo CultuBook (ou Flèche retour pendant la lecture) -->
      <div class="flex items-center z-10">
        <img id="header-logo-img" onclick="switchSpace('aujourd-hui')" src="./icon-512.png" alt="Logo CultuBook" class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover shadow-sm border border-papier-200 shrink-0 cursor-pointer active:scale-95 transition" />
        <button type="button" id="header-back-btn" onclick="triggerActiveBackNavigation()" aria-label="Retour" title="Retour" class="hidden w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-papier-100 hover:bg-papier-200 border border-papier-200 text-papier-900 transition active:scale-95 shrink-0 flex items-center justify-center">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
      </div>

      <!-- Centre : Titre CultuBook toujours visible et centré -->
      <h1 id="header-brand-title" onclick="switchSpace('aujourd-hui')" style="font-family: 'Cormorant Garamond', Georgia, serif;" class="absolute left-1/2 -translate-x-1/2 cursor-pointer font-bold text-2xl sm:text-3xl tracking-wide text-papier-900 select-none">
        Cultu<span class="text-ambre-600 italic font-semibold">Book</span>
      </h1>

      <!-- Droite : Jauge IA + Série + Réglages -->
      <div class="flex items-center gap-1.5 sm:gap-2 z-10">
        <div id="loading-overlay" class="hidden flex items-center gap-1.5 px-2 py-1.5 rounded-xl bg-ambre-500/15 border border-ambre-500/40 shrink-0">
          <svg class="w-3.5 h-3.5 text-ambre-500 animate-spin shrink-0" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3.5"></circle>
            <path class="opacity-85" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
          </svg>
          <div class="w-10 sm:w-20 space-y-1">
            <div id="loading-title" class="hidden sm:block text-[10px] font-bold text-amber-800 truncate leading-none">IA...</div>
            <div class="w-full bg-papier-200 h-1 rounded-full overflow-hidden">
              <div id="loading-bar" class="bg-gradient-to-r from-scelle-600 via-ambre-500 to-amber-300 h-full w-1/3 transition-all duration-500"></div>
            </div>
          </div>
          <span id="loading-step" class="hidden"></span>
        </div>

        <!-- Série de jours -->
        <div id="streak-badge" title="Jours de lecture consécutifs" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-papier-100 border border-papier-200 text-xs font-bold text-papier-900">
          <svg class="w-3.5 h-3.5 text-ambre-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.96 2.31a.75.75 0 00-1.28.37c-.46 2.45-1.92 4.13-3.32 5.74-1.56 1.8-3.11 3.59-3.11 6.33a6.75 6.75 0 0013.5 0c0-3.59-2.19-6.29-3.83-7.83a.75.75 0 00-1.26.44c-.09.95-.47 1.77-1.08 2.3a.75.75 0 01-1.24-.62c.13-2.55.97-4.88 1.62-6.73z" />
          </svg>
          <span id="streak-count">1</span>
        </div>

        <!-- Bouton Réglages -->
        <button onclick="openSettingsModal()" title="Réglages IA & Application" aria-label="Réglages" class="p-2 rounded-xl bg-papier-100 hover:bg-papier-200 border border-papier-200 text-slate-700 transition active:scale-95">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>
    </div>
  </header>

  <!-- Zone de notifications élégantes (Zéro alert()) -->
  <div id="toast-container" class="fixed bottom-20 right-5 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2.5rem)] pointer-events-none"></div>

  <!-- CONTENU PRINCIPAL -->
  <main class="flex-1 w-full px-3 sm:px-6 pt-5 pb-28">

    <!-- ===================================================================== -->
    <!-- ESPACE 0 : AUJOURD'HUI — SÉLECTION QUOTIDIENNE ÉPURÉE                 -->
    <!-- ===================================================================== -->
    <section id="space-aujourd-hui" class="space-y-5">
      <div class="flex items-center justify-between gap-3 pb-3 border-b border-papier-200 dark:border-noir-800">
        <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-papier-900 dark:text-white">Aujourd'hui</h2>
        <button type="button" onclick="rerollTodayUnreadCapsule()" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-700 hover:border-ambre-500 transition">
          ↻ Autre rubrique
        </button>
      </div>

      <div id="today-cards-list" class="space-y-4"></div>
    </section>

    <!-- ===================================================================== -->
    <!-- ESPACE 1 : LIVRE — LISTE D'APERÇUS PUIS LECTURE & QUIZ 3 QUESTIONS    -->
    <!-- ===================================================================== -->
    <section id="space-livre" class="hidden space-y-6">

      <!-- Vue 1 : Liste des livres avec résumé rapide -->
      <div id="books-list-view" class="space-y-5">
        <div class="flex items-center justify-between gap-3 pb-3 border-b border-papier-200 dark:border-noir-800">
          <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-papier-900 dark:text-white">Livres</h2>
          <button type="button" onclick="toggleBookGenPanel()" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-700 hover:border-ambre-500 transition">
            + Nouveau livre
          </button>
        </div>

        <!-- Tiroir discret de génération IA (masqué par défaut) -->
        <div id="book-gen-panel" class="hidden p-5 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-ambre-500/40 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">Thématique</label>
              <select id="book-theme-select" class="w-full px-3.5 py-2.5 rounded-xl bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-700 text-xs sm:text-sm">
                <option value="Psychologie & Habitudes">Psychologie &amp; Habitudes</option>
                <option value="Négociation & Communication">Négociation &amp; Communication</option>
                <option value="Productivité & Organisation">Productivité &amp; Organisation</option>
                <option value="Sciences & Histoire vulgarisées">Sciences &amp; Histoire vulgarisées</option>
                <option value="Finance personnelle & Business accessible">Finance &amp; Business accessible</option>
                <option value="Santé, Sommeil & Bien-être">Santé, Sommeil &amp; Bien-être</option>
                <option value="Surprise incontournable tous thèmes">Surprise (Incontournable)</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">Ou titre précis (optionnel)</label>
              <input id="custom-book-input" type="text" placeholder="Ex : Un rien peut tout changer, Sapiens..." class="w-full px-3.5 py-2.5 rounded-xl bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-700 text-xs sm:text-sm focus:outline-none focus:border-ambre-500" />
            </div>
          </div>
          <div class="flex justify-end gap-2">
            <button type="button" onclick="toggleBookGenPanel()" class="px-4 py-2 rounded-xl text-xs font-semibold bg-papier-200 dark:bg-noir-800">Annuler</button>
            <button type="button" onclick="handleGenerateBookClick()" class="px-4 py-2 rounded-xl text-xs font-bold bg-ambre-500 hover:bg-ambre-400 text-noir-950 transition">
              Générer le résumé (10-15 min) + Quiz (3 questions)
            </button>
          </div>
        </div>

        <!-- Cartes d'aperçu des livres -->
        <div id="books-cards-list" class="space-y-3.5"></div>
      </div>

      <!-- Vue 2 : Livre ouvert en grand (Lecture + Quiz) -->
      <div id="book-detail-view" class="hidden space-y-6">
        <div class="flex items-center justify-center">
          <!-- Bascule Lecture / Quiz -->
          <div class="inline-flex p-1 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800">
            <button type="button" id="btn-book-sub-read" onclick="switchBookSubView('read')" class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-ambre-500 text-noir-950 transition">
              Lecture (10-15 min)
            </button>
            <button type="button" id="btn-book-sub-quiz" onclick="switchBookSubView('quiz')" class="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 transition">
              Quiz (3 questions ouvertes)
            </button>
          </div>
        </div>

        <!-- Sous-vue 1 : Lecture complète du livre + Encart unique de synthèse finale -->
        <article id="book-read-view" class="rounded-3xl bg-papier-100/85 dark:bg-noir-900/95 border border-papier-200 dark:border-noir-800 p-6 sm:p-9 shadow-xl space-y-6">
         <!-- Barre supérieure : Pastille + Temps à gauche | A-/A+ & Favori à droite -->
          <!-- Ligne unique : Thème + X min | Favori, séparée du titre par un trait léger -->
          <!-- Ligne unique : Thème à gauche | Temps de lecture + Favori à droite -->
          <div class="flex items-center justify-between gap-2 flex-nowrap pb-3 border-b border-papier-200/80">
            <span id="book-category-badge" class="min-w-0 truncate px-2.5 py-1 rounded-full text-xs font-bold bg-ambre-500/15 text-amber-800 border border-ambre-500/30"></span>
            <div class="flex items-center gap-2 shrink-0">
              <span id="book-read-time" class="whitespace-nowrap text-xs font-medium text-slate-500"></span>
              <button type="button" onclick="toggleFavorite('book', appState.currentBookId)" id="fav-book-btn" title="Ajouter aux favoris" aria-label="Favoris" class="w-8 h-8 rounded-lg border border-papier-200 bg-papier-50 hover:border-ambre-500 transition flex items-center justify-center text-base">
                ☆
              </button>
            </div>
          </div>

          <header class="space-y-2.5 text-left">
            <h3 id="book-title" class="font-display text-2xl sm:text-4xl font-extrabold text-papier-900 dark:text-white leading-tight"></h3>
            <p id="book-author" class="text-sm sm:text-base font-semibold text-amber-800 dark:text-ambre-400"></p>
            <p id="book-hook" class="pt-1 text-base sm:text-lg font-serif text-slate-600 dark:text-slate-300 leading-relaxed"></p>
          </header>

          <div id="book-content" class="adjustable-prose dossier-prose font-serif text-lg text-papier-800 dark:text-slate-200"></div>

          <!-- Encart unique de synthèse finale (Idées principales & points clés à retenir) -->
          <div class="pt-4 border-t border-papier-200 dark:border-noir-800">
            <div class="p-5 sm:p-6 rounded-2xl bg-papier-50 dark:bg-noir-950 border border-ambre-500/40 space-y-3">
              <h4 class="text-xs seal-stamp font-bold text-amber-800 dark:text-ambre-400">Synthèse Finale — Idées Principales &amp; Clés à Retenir</h4>
              <ul id="book-final-summary" class="space-y-2.5 text-xs sm:text-sm text-papier-800 dark:text-slate-200"></ul>
            </div>
          </div>

          <div class="pt-4 flex justify-end">
            <button type="button" onclick="switchBookSubView('quiz')" class="px-6 py-3 rounded-2xl font-bold text-sm bg-ambre-500 hover:bg-ambre-400 text-noir-950 shadow-lg transition">
              Passer au Quiz de compréhension (3 questions ouvertes) →
            </button>
          </div>
        </article>

        <!-- Sous-vue 2 : Quiz de fin de lecture (3 Questions ouvertes uniquement) -->
        <div id="book-quiz-view" class="hidden rounded-3xl bg-papier-100/85 dark:bg-noir-900/95 border border-papier-200 dark:border-noir-800 p-6 sm:p-9 shadow-xl space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-papier-200 dark:border-noir-800">
            <div>
              <span class="text-[11px] seal-stamp font-bold text-amber-800 dark:text-ambre-400">Récit masqué • Rappel actif</span>
              <h3 class="font-display text-2xl font-extrabold text-papier-900 dark:text-white mt-0.5">Quiz de compréhension (3 questions)</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Répondez avec vos propres mots aux 3 questions ouvertes pour valider et retenir l'essentiel du livre.</p>
            </div>
            <button type="button" onclick="resetBookQuiz()" class="px-3.5 py-2 rounded-xl text-xs font-semibold bg-papier-200 dark:bg-noir-800 hover:border-ambre-500 border border-transparent transition">
              Réinitialiser
            </button>
          </div>

          <div id="book-quiz-result-banner" class="hidden p-5 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-sm"></div>

          <div id="book-open-container" class="space-y-5"></div>

          <div class="pt-4 flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="switchBookSubView('read')" class="px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-700">
                Revoir le résumé
              </button>
            </div>
            <button type="button" id="submit-book-quiz-btn" onclick="submitBookQuiz()" class="px-6 py-3 rounded-2xl font-bold text-sm bg-ambre-500 hover:bg-ambre-400 text-noir-950 shadow-lg transition">
              Valider mes réponses
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- ESPACE 1B : DÉBATS — 3 POUR / 3 CONTRE SOURCÉS & QUIZ 2 QUESTIONS      -->
    <!-- ===================================================================== -->
    <section id="space-debats" class="hidden space-y-6">

      <!-- Vue 1 : Liste des débats d'actualité -->
      <div id="debates-list-view" class="space-y-5">
        <div class="flex items-center justify-between gap-3 pb-3 border-b border-papier-200 dark:border-noir-800">
          <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-papier-900 dark:text-white">Débats</h2>
          <button type="button" onclick="toggleDebateGenPanel()" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-700 hover:border-ambre-500 transition">
            + Nouveau débat
          </button>
        </div>

        <!-- Tiroir de génération IA d'un nouveau débat (masqué par défaut) -->
        <div id="debate-gen-panel" class="hidden p-5 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-ambre-500/40 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">Domaine d'actualité</label>
              <select id="debate-theme-select" class="w-full px-3.5 py-2.5 rounded-xl bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-700 text-xs sm:text-sm">
                <option value="Surprise grand débat d'actualité">Surprise (Grand sujet d'actualité)</option>
                <option value="Intelligence Artificielle, Travail & Numérique">IA, Travail &amp; Numérique</option>
                <option value="Écologie, Énergie & Transports">Écologie, Énergie &amp; Transports</option>
                <option value="Société, Éducation & Santé">Société, Éducation &amp; Santé</option>
                <option value="Économie, Pouvoir d'achat & Fiscalité">Économie &amp; Modèle social</option>
                <option value="Géopolitique & Souveraineté">Géopolitique &amp; Souveraineté</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">Ou question précise (optionnel)</label>
              <input id="custom-debate-input" type="text" placeholder="Ex : L'IA va-t-elle remplacer l'humain ?, Semaine de 4 jours..." class="w-full px-3.5 py-2.5 rounded-xl bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-700 text-xs sm:text-sm focus:outline-none focus:border-ambre-500" />
            </div>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400">
            Recherche web activée : 3 arguments Pour et 3 arguments Contre basés sur de vraies prises de parole d'experts identifiés (média + mois et année), vulgarisés clairement.
          </p>
          <div class="flex justify-end gap-2">
            <button type="button" onclick="toggleDebateGenPanel()" class="px-4 py-2 rounded-xl text-xs font-semibold bg-papier-200 dark:bg-noir-800">Annuler</button>
            <button type="button" onclick="handleGenerateDebateClick()" class="px-4 py-2 rounded-xl text-xs font-bold bg-ambre-500 hover:bg-ambre-400 text-noir-950 transition">
              Générer le débat sourcé + Quiz
            </button>
          </div>
        </div>

        <!-- Cartes d'aperçu des débats -->
        <div id="debates-cards-list" class="space-y-3.5"></div>
      </div>

      <!-- Vue 2 : Débat ouvert en grand (Arguments + Quiz 2 questions) -->
      <div id="debate-detail-view" class="hidden space-y-6">
        <div class="flex items-center justify-center">
          <!-- Bascule Arguments / Quiz -->
          <div class="inline-flex p-1 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800">
            <button type="button" id="btn-debate-sub-read" onclick="switchDebateSubView('read')" class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-ambre-500 text-noir-950 transition">
              Arguments
            </button>
            <button type="button" id="btn-debate-sub-quiz" onclick="switchDebateSubView('quiz')" class="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 transition">
              Quiz (2 questions ouvertes)
            </button>
          </div>
        </div>

        <!-- Sous-vue 1 : Lecture du débat contradictoire -->
        <article id="debate-read-view" class="rounded-3xl bg-papier-100/85 dark:bg-noir-900/95 border border-papier-200 dark:border-noir-800 p-6 sm:p-9 shadow-xl space-y-6">
          <!-- Barre supérieure : Pastille + Temps à gauche | A-/A+ & Favori à droite -->
          <!-- Ligne unique : Thème + X min | Favori, séparée du titre par un trait léger -->
          <!-- Ligne unique : Thème à gauche | Temps de lecture + Favori à droite -->
          <div class="flex items-center justify-between gap-2 flex-nowrap pb-3 border-b border-papier-200/80">
            <span id="debate-category" class="min-w-0 truncate px-2.5 py-1 rounded-full text-xs font-bold bg-sky-500/15 text-sky-800 border border-sky-500/30"></span>
            <div class="flex items-center gap-2 shrink-0">
              <span id="debate-read-time" class="whitespace-nowrap text-xs font-medium text-slate-500"></span>
              <button type="button" onclick="toggleFavorite('debate', appState.currentDebateId)" id="fav-debate-btn" title="Ajouter aux favoris" aria-label="Favoris" class="w-8 h-8 rounded-lg border border-papier-200 bg-papier-50 hover:border-ambre-500 transition flex items-center justify-center text-base">
                ☆
              </button>
            </div>
          </div>

          <header class="space-y-2.5 text-left">
            <h3 id="debate-title" class="font-display text-2xl sm:text-4xl font-extrabold text-papier-900 dark:text-white leading-tight"></h3>
            <p id="debate-context" class="adjustable-prose font-serif text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"></p>
          </header>

          <!-- Filtre rapide Tous / Pour / Contre -->
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">6 interventions d'experts vulgarisées :</span>
            <div class="inline-flex p-1 rounded-xl bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-800">
              <button type="button" id="debate-filter-all" onclick="setDebateArgFilter('all')" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-ambre-500 text-noir-950 transition">Tous (6)</button>
              <button type="button" id="debate-filter-pro" onclick="setDebateArgFilter('pro')" class="px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-700 dark:text-emerald-400 transition">Pour (3)</button>
              <button type="button" id="debate-filter-con" onclick="setDebateArgFilter('con')" class="px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-700 dark:text-rose-400 transition">Contre (3)</button>
            </div>
          </div>

          <!-- Bloc des 3 arguments POUR -->
          <div id="debate-pros-section" class="space-y-4 pt-2">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <h4 class="text-xs seal-stamp font-bold text-emerald-700 dark:text-emerald-400">Camp du « Pour » — 3 arguments</h4>
            </div>
            <div id="debate-pros-list" class="space-y-4"></div>
          </div>

          <!-- Bloc des 3 arguments CONTRE -->
          <div id="debate-cons-section" class="space-y-4 pt-4 border-t border-papier-200 dark:border-noir-800">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              <h4 class="text-xs seal-stamp font-bold text-rose-700 dark:text-rose-400">Camp du « Contre » — 3 arguments</h4>
            </div>
            <div id="debate-cons-list" class="space-y-4"></div>
          </div>
		<!-- Synthèse finale du débat : Chiffres clés & Pistes de compromis -->
          <div id="debate-synthesis-section" class="pt-5 border-t border-papier-200 dark:border-noir-800 space-y-4">
            <div class="p-5 sm:p-6 rounded-2xl bg-papier-50 dark:bg-noir-950 border border-sky-500/35 space-y-4">
              <div class="text-xs seal-stamp font-bold text-sky-700 dark:text-sky-400">Synthèse — Chiffres Clés &amp; Pistes de Compromis</div>
              <div id="debate-figures-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>
              <div class="pt-3 border-t border-papier-200 dark:border-noir-800 space-y-2">
                <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-ambre-400">Au-delà du clivage (Pistes d'équilibre)</div>
                <ul id="debate-compromises-list" class="space-y-2 text-xs sm:text-sm text-papier-800 dark:text-slate-200"></ul>
              </div>
            </div>
          </div>
		  
          <div class="pt-5 border-t border-papier-200 dark:border-noir-800 flex justify-end">
            <button type="button" onclick="switchDebateSubView('quiz')" class="px-6 py-3 rounded-2xl font-bold text-sm bg-ambre-500 hover:bg-ambre-400 text-noir-950 shadow-lg transition">
              Passer au Quiz de compréhension (2 questions ouvertes) →
            </button>
          </div>
        </article>

        <!-- Sous-vue 2 : Quiz actif à 2 questions ouvertes (arguments masqués) -->
        <div id="debate-quiz-view" class="hidden rounded-3xl bg-papier-100/85 dark:bg-noir-900/95 border border-papier-200 dark:border-noir-800 p-6 sm:p-9 shadow-xl space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-papier-200 dark:border-noir-800">
            <div>
              <span class="text-[11px] seal-stamp font-bold text-sky-700 dark:text-sky-400">Arguments masqués • Ancrage mémoriel</span>
              <h3 class="font-display text-2xl font-extrabold text-papier-900 dark:text-white mt-0.5">Quiz de compréhension &amp; synthèse</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Restituez les arguments avec vos propres mots (inutile de retenir par cœur les noms exacts des experts).</p>
            </div>
            <button type="button" onclick="resetDebateQuiz()" class="px-3.5 py-2 rounded-xl text-xs font-semibold bg-papier-200 dark:bg-noir-800 hover:border-ambre-500 border border-transparent transition">
              Réinitialiser
            </button>
          </div>

          <div id="debate-quiz-result-banner" class="hidden p-5 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-sm"></div>

          <div id="debate-open-container" class="space-y-5"></div>

          <div class="pt-4 flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="switchDebateSubView('read')" class="px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-700">
                Revoir les arguments
              </button>
            </div>
            <button type="button" id="submit-debate-quiz-btn" onclick="submitDebateQuiz()" class="px-6 py-3 rounded-2xl font-bold text-sm bg-ambre-500 hover:bg-ambre-400 text-noir-950 shadow-lg transition">
              Valider et vérifier ma compréhension
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- ESPACE 2 : CULTURE — LISTE ÉPURÉE PUIS LECTURE AU CLIC                -->
    <!-- ===================================================================== -->
    <section id="space-pieces" class="hidden space-y-6">

      <!-- Vue 1 : Titre + Filtres courts + Liste des résumés uniquement -->
      <div id="pieces-list-view" class="space-y-5">
        <div class="flex items-center justify-between gap-3 pb-3 border-b border-papier-200 dark:border-noir-800">
          <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-papier-900 dark:text-white">Culture</h2>
          <button type="button" id="btn-gen-piece" onclick="handleGeneratePiece()" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-700 hover:border-ambre-500 transition">
            + Nouvel épisode
          </button>
        </div>

        <!-- Filtres sobres en une ligne fluide -->
        <div id="rubriques-pills" class="flex items-center gap-2 overflow-x-auto pb-1"></div>

        <!-- Liste calme des dossiers en résumés -->
        <div id="pieces-cards-list" class="space-y-3.5"></div>
      </div>

      <!-- Vue 2 : Dossier complet en grand (Option 3 alignée à gauche) -->
      <article id="piece-reader-card" class="hidden rounded-3xl bg-papier-100/85 dark:bg-noir-900/95 border border-papier-200 dark:border-noir-800 p-6 sm:p-9 shadow-xl space-y-6">
        <!-- Ligne unique : Thème à gauche | Temps de lecture + Favori à droite -->
        <div class="flex items-center justify-between gap-2 flex-nowrap pb-3 border-b border-papier-200/80">
          <span id="cap-rubrique-badge" class="min-w-0 truncate px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-800 border border-rose-500/30"></span>
          <div class="flex items-center gap-2 shrink-0">
            <span id="cap-read-time" class="whitespace-nowrap text-xs font-medium text-slate-500"></span>
            <button type="button" onclick="toggleFavorite('capsule', appState.currentCapsuleId)" id="fav-capsule-btn" title="Ajouter aux favoris" aria-label="Favoris" class="w-8 h-8 rounded-lg border border-papier-200 bg-papier-50 hover:border-ambre-500 transition flex items-center justify-center text-base">
              ☆
            </button>
          </div>
        </div>

        <header class="space-y-2.5 text-left">
          <h3 id="cap-title" class="font-display text-2xl sm:text-4xl font-extrabold text-papier-900 dark:text-white leading-tight"></h3>
          <p id="cap-subtitle" class="text-base sm:text-lg font-serif text-slate-600 dark:text-slate-300 leading-relaxed"></p>
        </header>

        <div id="cap-content" class="adjustable-prose dossier-prose font-serif text-lg text-papier-800 dark:text-slate-200"></div>

        <div class="pt-6 border-t border-papier-200 dark:border-noir-800 flex justify-end">
          <button type="button" id="mark-cap-read-btn" onclick="toggleCapsuleReadStatus()" class="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-ambre-500 hover:bg-ambre-400 text-noir-950 shadow-md transition">
            ✓ Classer cette pièce
          </button>
        </div>
      </article>
    </section>

    <!-- ===================================================================== -->
    <!-- ESPACE 3 : ACTUS — ACTUALITÉS DU JOUR (LISTE PUIS LECTURE AU CLIC)    -->
    <!-- ===================================================================== -->
    <section id="space-actus" class="hidden space-y-6">

      <!-- Vue 1 : Titre + Liste des résumés uniquement -->
      <div id="actus-list-view" class="space-y-5">
        <div class="flex items-center justify-between gap-3 pb-3 border-b border-papier-200 dark:border-noir-800">
          <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-papier-900 dark:text-white">Actualités du Jour</h2>
          <button type="button" onclick="generateLiveActu()" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-700 hover:border-ambre-500 transition">
            ↻ Actualiser
          </button>
        </div>

        <div id="actus-cards-grid" class="space-y-3.5"></div>
      </div>

      <!-- Vue 2 : Article complet en grand (Option 3 alignée à gauche) -->
      <article id="actu-reader-card" class="hidden rounded-3xl bg-papier-100/85 dark:bg-noir-900/95 border border-papier-200 dark:border-noir-800 p-6 sm:p-9 shadow-xl space-y-6">
        <!-- Ligne unique : Thème à gauche | Temps de lecture + Favori à droite -->
        <div class="flex items-center justify-between gap-2 flex-nowrap pb-3 border-b border-papier-200/80">
          <span id="actu-category-badge" class="min-w-0 truncate px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-800 border border-emerald-500/30"></span>
          <div class="flex items-center gap-2 shrink-0">
            <span id="actu-read-time" class="whitespace-nowrap text-xs font-medium text-slate-500"></span>
            <button type="button" onclick="toggleFavorite('actu', appState.currentActuId)" id="fav-actu-btn" title="Ajouter aux favoris" aria-label="Favoris" class="w-8 h-8 rounded-lg border border-papier-200 bg-papier-50 hover:border-ambre-500 transition flex items-center justify-center text-base">
              ☆
            </button>
          </div>
        </div>

        <header class="space-y-2.5 text-left">
          <h3 id="actu-title" class="font-display text-2xl sm:text-4xl font-extrabold text-papier-900 dark:text-white leading-tight"></h3>
          <p id="actu-subtitle" class="text-base sm:text-lg font-serif text-slate-600 dark:text-slate-300 leading-relaxed"></p>
        </header>

        <!-- Synthèse factuelle immédiate (Les 3 faits clés) -->
        <div class="p-5 rounded-2xl bg-papier-50 dark:bg-noir-950 border border-ambre-500/35 space-y-2.5">
          <div class="text-xs seal-stamp font-bold text-amber-800 dark:text-ambre-400">L'Essentiel des Faits</div>
          <ul id="actu-key-facts" class="space-y-2 text-xs sm:text-sm text-papier-800 dark:text-slate-200"></ul>
        </div>

        <!-- Récit complet du décryptage d'actualité -->
        <div id="actu-content" class="adjustable-prose dossier-prose font-serif text-lg text-papier-800 dark:text-slate-200"></div>

        <!-- Sources vérifiées issues du Web -->
        <div id="actu-sources-wrapper" class="hidden pt-4 border-t border-papier-200 dark:border-noir-800 space-y-2">
          <div class="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Sources &amp; Références vérifiées</div>
          <div id="actu-sources-list" class="flex flex-wrap gap-2"></div>
        </div>

        <!-- Pied de dépêche : classer comme lue -->
        <div class="pt-6 border-t border-papier-200 dark:border-noir-800 flex justify-end">
          <button type="button" id="mark-actu-read-btn" onclick="toggleActuReadStatus()" class="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-ambre-500 hover:bg-ambre-400 text-noir-950 shadow-md transition">
            ✓ Classer cette actualité
          </button>
        </div>
      </article>
    </section>

    <!-- ===================================================================== -->
    <!-- ESPACE 4 : ARCHIVES — BILAN ÉPURÉ & ENCARTS DE MOTIVATION CLIQUABLES  -->
    <!-- ===================================================================== -->
    <!-- ===================================================================== -->
    <!-- ESPACE 4 : ARCHIVES — BILAN ÉPURÉ & ENCARTS COMPACTS                  -->
    <!-- ===================================================================== -->
    <section id="space-archives" class="hidden space-y-6">
      <div class="flex items-center justify-between gap-3 pb-3 border-b border-papier-200 dark:border-noir-800">
        <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-papier-900 dark:text-white">Archives</h2>
        <span id="archives-global-pct" class="px-3 py-1 rounded-full text-xs font-bold bg-ambre-500/15 text-amber-800 dark:text-ambre-400">0 % lu</span>
      </div>

      <!-- Grand encart principal : Avancement (Chiffres mis en avant) -->
      <div id="archives-global-summary" class="p-6 sm:p-9 rounded-3xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 shadow-lg space-y-6"></div>

      <!-- Les 4 encarts synthétiques réduits (grille compacte 2x2 sur grand écran, empilée sur mobile) -->
      <div id="archives-summary-cards" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3"></div>

      <!-- Lectures déjà lues (rangées ici pour garder les autres onglets épurés, dépliables au clic) -->
      <div id="archives-completed-wrapper" class="rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h3 class="font-display text-base font-bold text-papier-900 dark:text-white">Déjà lu</h3>
          <span id="archives-completed-count-label" class="text-xs text-slate-500 dark:text-slate-400">0 élément</span>
        </div>
        <div id="archives-completed-list" class="space-y-2.5"></div>
      </div>

      <!-- Favoris épinglés (masqué automatiquement s'il n'y en a aucun) -->
      <div id="favorites-wrapper" class="hidden rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 p-5 space-y-3">
        <h3 class="font-display text-base font-bold text-papier-900 dark:text-white">Dossiers épinglés</h3>
        <div id="favorites-list" class="space-y-2.5"></div>
      </div>
    </section>

  </main>
<!-- Modale de confirmation de suppression d'un contenu -->
  <div id="delete-confirm-modal" class="hidden fixed inset-0 z-50 bg-noir-950/80 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="max-w-sm w-full rounded-3xl bg-papier-50 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 p-6 shadow-2xl space-y-4">
      <h3 class="font-display text-lg font-bold text-papier-900 dark:text-white">Supprimer ce dossier ?</h3>
      <p id="delete-confirm-text" class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"></p>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeDeleteModal()" class="px-4 py-2 rounded-xl text-xs font-semibold bg-papier-200 dark:bg-noir-800">Annuler</button>
        <button type="button" onclick="confirmDeleteItem()" class="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white transition">Supprimer</button>
      </div>
    </div>
  </div>
  
  <!-- Modale Paramètres IA & Installation PWA -->
  <div id="settings-modal" onclick="if (event.target === this) closeSettingsModal()" class="hidden fixed inset-0 z-50 bg-noir-950/80 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="max-w-lg w-full rounded-3xl bg-papier-50 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 p-6 sm:p-7 shadow-2xl space-y-5">
	<div class="flex items-center justify-between">
        <h3 class="font-display text-xl font-bold text-papier-900 dark:text-white">Paramètres IA &amp; Application</h3>
        <span id="modal-key-badge" class="text-[11px] px-2.5 py-0.5 rounded-full font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">Mode intégré actif</span>
      </div>

      <div class="p-4 rounded-2xl bg-papier-100 dark:bg-noir-950 border border-papier-200 dark:border-noir-800 space-y-3">
        <label class="block text-xs font-bold text-papier-900 dark:text-white">Clé API Gemini personnelle (optionnelle)</label>
        <div class="flex gap-2">
          <input id="gemini-key-input" type="password" placeholder="AIzaSy..." class="flex-1 px-3.5 py-2.5 rounded-xl bg-white dark:bg-noir-950 border border-papier-200 dark:border-noir-700 text-sm focus:outline-none focus:border-ambre-500" />
          <button onclick="saveApiKey()" class="px-4 py-2.5 rounded-xl font-bold text-xs bg-ambre-500 hover:bg-ambre-400 text-noir-950 transition">
            Sauvegarder
          </button>
        </div>
        <div class="flex items-center justify-between text-[11px] text-slate-500">
          <span>Connexion directe : <code>generativelanguage.googleapis.com</code></span>
          <button onclick="clearApiKey()" class="text-rose-500 hover:underline">Effacer la clé</button>
        </div>
      </div>
	  
	  <!-- Option Pilote Automatique (Auto-génération à 0 non lu) -->
      <div class="p-4 rounded-2xl bg-papier-100 dark:bg-noir-950 border border-papier-200 dark:border-noir-800 flex items-center justify-between gap-3">
        <div>
          <div class="text-xs font-bold text-papier-900 dark:text-white">⚡ Réapprovisionnement automatique (0 non lu)</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Génère automatiquement un nouveau livre, débat, épisode culture ou actu dès qu'une catégorie tombe à 0 non lu.
          </p>
        </div>
        <input id="auto-gen-checkbox" type="checkbox" onchange="toggleAutoGenSetting(this.checked)" class="w-5 h-5 accent-amber-500 rounded cursor-pointer shrink-0" />
      </div>

      <div class="flex justify-end">
        <button onclick="closeSettingsModal()" class="px-5 py-2 rounded-xl text-xs font-semibold bg-papier-200 dark:bg-noir-800">Fermer</button>
      </div>
    </div>
  </div>

  <!-- Bandeau de navigation fixe en bas de l'écran (6 onglets) -->
  <nav aria-label="Navigation principale" class="fixed bottom-0 left-0 right-0 z-40 backdrop-blur-md bg-papier-50/95 dark:bg-noir-950/95 border-t border-papier-200 dark:border-noir-800">
    <div class="w-full px-1.5 sm:px-4 py-1.5 grid grid-cols-6 gap-1">
      <button type="button" onclick="switchSpace('aujourd-hui')" id="nav-space-aujourd-hui" class="flex items-center justify-center rounded-xl font-medium text-slate-600 dark:text-slate-400 transition">
        <span class="h-5 flex flex-col items-center justify-center shrink-0 leading-none">
          <span class="w-4 h-[2px] rounded-full bg-current opacity-65 mb-[2px]"></span>
          <span id="nav-today-day" class="font-display font-extrabold text-[15px] tracking-tight leading-none">03</span>
        </span>
        <span class="truncate max-w-full">Aujourd'hui</span>
      </button>

      <button type="button" onclick="switchSpace('livre')" id="nav-space-livre" class="flex items-center justify-center rounded-xl font-medium text-slate-600 dark:text-slate-400 transition">
        <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
        <span class="truncate max-w-full">Livres</span>
      </button>

      <button type="button" onclick="switchSpace('debats')" id="nav-space-debats" class="flex items-center justify-center rounded-xl font-medium text-slate-600 dark:text-slate-400 transition">
        <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
        </svg>
        <span class="truncate max-w-full">Débats</span>
      </button>

      <button type="button" onclick="switchSpace('actus')" id="nav-space-actus" class="flex items-center justify-center rounded-xl font-medium text-slate-600 dark:text-slate-400 transition">
        <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
        </svg>
        <span class="truncate max-w-full">Actus</span>
      </button>

      <button type="button" onclick="switchSpace('pieces')" id="nav-space-pieces" class="flex items-center justify-center rounded-xl font-medium text-slate-600 dark:text-slate-400 transition">
        <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
        </svg>
        <span class="truncate max-w-full">Cultures</span>
      </button>

      <button type="button" onclick="switchSpace('archives')" id="nav-space-archives" class="flex items-center justify-center rounded-xl font-medium text-slate-600 dark:text-slate-400 relative transition">
        <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        </svg>
        <span class="truncate max-w-full">Archives</span>
        <span id="nav-archives-badge" class="hidden">0</span>
      </button>
    </div>
  </nav>

  <!-- ===================================================================== -->
  <!-- DONNÉES PRÉ-CHARGÉES & MOTEUR APPLICATIF COMPLET                      -->
  <!-- ===================================================================== -->
  <script>
    // =========================================================
    // 1. LES 6 RUBRIQUES DE CULTURE GÉNÉRALE
    // =========================================================
    const GITHUB_ICON_URL = "";

    function getAppIconUrl() {
      const savedUrl = getSavedIconUrl();
      if (savedUrl) return savedUrl;
      const customUrl = (typeof GITHUB_ICON_URL === 'string' ? GITHUB_ICON_URL.trim() : '');
      return customUrl || './icon-512.png';
    }

    function applyAppIcon() {
      const iconUrl = getAppIconUrl();
      const appleIcon = document.getElementById('apple-touch-icon-link');
      const favicon = document.getElementById('favicon-link');
      const headerLogo = document.getElementById('header-logo-img');
      if (appleIcon) appleIcon.setAttribute('href', iconUrl);
      if (favicon) favicon.setAttribute('href', iconUrl);
      if (headerLogo) headerLogo.setAttribute('src', iconUrl);
    }

    const RUBRIQUES_META = [
      {
        id: 'affaire-classee',
        num: 1,
        icon: '🏛️',
        shortTitle: 'Histoire',
        title: 'Histoire & Coulisses secrètes',
        subtitle: 'Opérations secrètes & faits historiques méconnus',
        promptHint: "Une affaire historique vraie, opération secrète, imposture, braquage ou coulisse diplomatique méconnue qui a changé l'Histoire."
      },
      {
        id: 'profilage-jour',
        num: 2,
        icon: '🧠',
        shortTitle: 'Psychologie',
        title: 'Psychologie & Biais humains',
        subtitle: 'Biais cognitifs & psychologie sociale',
        promptHint: "Un biais cognitif ou une expérience de psychologie sociale fascinante décryptée avec rigueur."
      },
      {
        id: 'indice-cache',
        num: 3,
        icon: '🖼️',
        shortTitle: "Œuvres d'art",
        title: "Décryptage d'Œuvres d'art",
        subtitle: "Symboles cachés & histoire d'un chef-d'œuvre",
        promptHint: "Une peinture mythique, fresque, sculpture ou photographie célèbre analysée à la loupe avec ses symboles cachés et son contexte historique."
      },
      {
        id: 'mot-enquete',
        num: 4,
        icon: '✒️',
        shortTitle: 'Origine des mots',
        title: 'Origine des Mots & Expressions',
        subtitle: 'Étymologie historique, politique ou mythique',
        promptHint: "L'origine historique surprenante, politique, militaire ou mythologique d'un mot ou d'une expression française courante."
      },
      {
        id: 'paradoxe-table',
        num: 5,
        icon: '⚖️',
        shortTitle: 'Paradoxes',
        title: 'Paradoxes & Philosophie',
        subtitle: 'Expériences de pensée & dilemmes logiques',
        promptHint: "Un grand paradoxe philosophique, scientifique ou logique exposé rigoureusement à partir de son histoire et de ses faits conceptuels."
      },
      {
        id: 'geopolitique-express',
        num: 6,
        icon: '🌍',
        shortTitle: 'Géopolitique',
        title: 'Géopolitique & Enjeux mondiaux',
        subtitle: 'Ressources critiques, cartes & rivalités mondiales',
        promptHint: "Un enjeu géopolitique, détroit maritime, ressource stratégique ou rivalité technologique mondiale expliqué clairement."
      }
    ];

    // =========================================================
    // 2. LIVRE #1 PRÉ-CHARGÉ COMPLET (SYNTHÈSE UNIQUE + 3 QUESTIONS OUVERTES)
    // =========================================================
    const INITIAL_BOOK_1 = {
      id: 'book-chris-voss-1',
      sealNumber: 1,
      title: 'Ne coupez jamais la poire en deux',
      author: 'Chris Voss — Ancien négociateur en chef des prises d’otages internationales au FBI',
      category: 'Psychologie & Négociation',
      readTime: '12 min de lecture',
      wordCount: 2380,
      hook: "Brooklyn, un matin d'automne 1993. Trois hommes armés retiennent des employés derrière les portes blindées de la Chase Manhattan Bank. Au bout du fil, le FBI n'a ni assaut prévu ni rançon à offrir — seulement une voix calme et une poignée de mots calibrés au millimètre.",
      contentHtml: `
        <p class="dropcap">Brooklyn, New York, 30 septembre 1993. Il est à peine huit heures trente lorsque l'alarme silencieuse d'une agence de la Chase Manhattan Bank retentit au quartier général du FBI. À l'intérieur du bâtiment encerclé par les tireurs d'élite du NYPD, deux braqueurs lourdement armés — bientôt soupçonnés d'être trois — retiennent en otage plusieurs employés terrorisés. Le chef du commando, un homme rusé et paranoïaque qui se fait appeler « Chris », refuse de donner son vrai nom. Au téléphone avec Chris Voss, alors négociateur du FBI, le braqueur utilise une vieille astuce pour diluer sa responsabilité : il affirme qu'il aimerait bien relâcher tout le monde, mais que ses complices « complètement fous », venus de l'extérieur, menacent de tout faire sauter s'il cède.</p>

        <p>Dans un manuel universitaire de négociation rationnelle — comme ceux enseignés à Harvard dans les années 1980 — on conseille de chercher un terrain d'entente logique, une solution « gagnant-gagnant », un compromis raisonnable à mi-chemin. Mais face à un preneur d'otages retranché, <strong>couper la poire en deux n'a aucun sens</strong> : si un ravisseur détient quatre otages et menace de les exécuter, personne ne va lui proposer d'en abattre seulement deux pour faire bonne mesure. Dans ce huis clos électrique, Chris Voss comprend la vérité centrale qui gouverne toutes nos interactions humaines — qu'il s'agisse de sauver une vie, de demander une augmentation de salaire, d'acheter un appartement ou d'apaiser un conflit familial : <strong>nous sommes des animaux profondément émotionnels qui s'inventent ensuite des excuses logiques</strong>.</p>

        <blockquote>« Celui qui a pris le contrôle d'une conversation n'est pas celui qui parle avec les meilleurs arguments, mais celui qui écoute avec une telle précision que son interlocuteur se sent désarmé. »</blockquote>

        <h3>I. L'illusion de la logique pure et la naissance de l'Empathie Tactique</h3>

        <p>Pendant des décennies, les économistes et les juristes ont bâti leurs théories sur un mythe rassurant : l'être humain négocierait comme un calculateur froid pesant le pour et le contre. Il a fallu les travaux des psychologues Daniel Kahneman et Amos Tversky — couronnés par le prix Nobel d'économie — pour prouver que notre cerveau fonctionne à deux vitesses. Le <em>Système 1</em>, instinctif, animal et ultra-rapide, réagit à la peur, à l'ego et au sentiment d'injustice ; le <em>Système 2</em>, lent et rationnel, ne fait souvent que justifier après coup ce que nos tripes ont déjà décidé.</p>

        <p>Le FBI en a tiré une leçon radicale après plusieurs sièges tragiques dans les années 1970 et 1990 : tant qu'une personne se sent menacée, incomprise ou acculée, son cerveau émotionnel verrouille littéralement ses oreilles. Lui asséner des faits (« La rue est bouclée, rends-toi » ou, au bureau, « Mes chiffres prouvent que je mérite 10 % de plus ») ne fait qu'ériger un mur défensif.</p>

        <p>Pour fissurer ce blindage sans jamais céder sur le fond, Voss introduit son arme maîtresse : <strong>l'empathie tactique</strong>. Attention au piège des mots : l'empathie n'est pas la sympathie. Avoir de la sympathie, c'est approuver l'autre ou partager sa cause. Faire preuve d'empathie tactique, c'est cartographier froidement ce que l'autre ressent à cet instant précis, puis le formuler à voix haute pour désamorcer sa peur. Reconnaître la colère d'un adversaire ne lui donne pas raison ; cela lui retire le besoin de crier pour être entendu.</p>

        <p>À cela s'ajoute un instrument vocal redoutable que les agents appellent <strong>la voix du DJ de radio nocturne</strong> : un ton lent, grave, posé, dont l'inflexion descend en fin de phrase. Cette fréquence vocale déclenche un réflexe neurochimique d'apaisement chez l'interlocuteur, là où une voix aiguë ou précipitée trahit l'anxiété et invite à l'escalade.</p>

        <h3>II. L'Effet Miroir et l'Étiquetage : faire parler le suspect sans l'interroger</h3>

        <p>Revenons devant la Chase Manhattan Bank. Comment obliger le braqueur à révéler qui commande vraiment à l'intérieur sans le braquer par un interrogatoire policier ? Voss déploie deux techniques d'une simplicité désarmante que n'importe quel débutant peut utiliser dès le lendemain matin.</p>

        <p>La première est <strong>l'effet miroir</strong> (<em>mirroring</em>). Basée sur le phénomène biologique des neurones miroirs, elle consiste tout simplement à répéter les <strong>un à trois derniers mots</strong> (ou les trois mots les plus importants) que votre interlocuteur vient de prononcer, avec une légère intonation interrogative et curieuse, puis à se taire pendant au moins quatre secondes. Lorsque le braqueur lâche nerveusement : <em>« Le chauffeur vient de prendre la fuite à cause de vos voitures de police »</em>, l'agent répond doucement : <em>« Le chauffeur a pris la fuite ? »</em>. Sans même s'en rendre compte, le malfaiteur se met à détailler le plan d'évasion avorté et le nombre exact d'hommes présents. Au quotidien, face à un client qui lance <em>« Votre devis est hors de prix pour notre trimestre »</em>, répondre calmement <em>« Hors de prix pour votre trimestre ? »</em> suivi d'un silence oblige l'autre à dévoiler ses vraies contraintes budgétaires au lieu de vous laisser baisser votre tarif dans la panique.</p>

        <p>La seconde technique est <strong>l'étiquetage émotionnel</strong> (<em>labeling</em>) couplé à <strong>l'audit d'accusation</strong>. Les neurosciences montrent que dès que l'on met un mot précis sur une émotion négative, l'activité de l'amygdale — le centre cérébral de la peur et de l'agressivité — chute immédiatement. L'étiquetage consiste à observer l'état de l'autre et à le nommer de façon neutre, sans jamais utiliser le pronom « Je » (qui sonne comme un reproche), mais avec des formules ouvertes :</p>

        <p><em>« On dirait que... »</em>, <em>« Il semble que... »</em>, <em>« Vous avez l'air de craindre que... »</em>.</p>

        <p>Plus fort encore : avant même d'annoncer une mauvaise nouvelle ou une demande délicate, pratiquez <strong>l'audit d'accusation</strong>, popularisé par les grands avocats d'assises américains qui désamorcent d'emblée toutes les critiques du jury dès leur plaidoirie d'ouverture. Dressez la liste de tout ce que votre interlocuteur pourrait penser de pire sur vous, et dites-le vous-même en premier : <em>« Vous allez sans doute trouver que j'arrive au pire moment et que ma demande est gonflée... »</em>. En énonçant vous-même l'accusation, vous coupez l'herbe sous le pied de la critique : neuf fois sur dix, l'autre vous rassurera en minimisant le problème !</p>

        <h3>III. Le piège du « Oui », le pouvoir du « Non » et le Graal du « C'est exact »</h3>

        <p>C'est ici que Chris Voss renverse tout ce que les vendeurs à domicile nous ont appris. Dans la vie courante, nous courons tous après le mot « Oui ». Pourtant, lorsqu'un démarcheur téléphonique vous demande : <em>« Aimez-vous économiser de l'argent ? »</em>, votre cerveau flaire immédiatement le piège. C'est un « Oui » contrefait : vous dites oui pour vous débarrasser de l'importun ou par politesse, tout en préparant votre fuite.</p>

        <p>À l'inverse, <strong>dire « Non » procure un sentiment immédiat de sécurité et de souveraineté</strong>. Quand quelqu'un prononce le mot « Non », il sent qu'il tient le volant, qu'il ne s'est engagé à rien de dangereux : ses défenses tombent et il commence enfin à écouter. Au lieu de demander par e-mail à un contact silencieux : <em>« Avez-vous eu le temps d'étudier ma proposition ? »</em> (question culpabilisante), les négociateurs du FBI envoient une seule ligne : <em>« Avez-vous renoncé à ce projet ? »</em>. Pour défendre son sérieux, le destinataire répond presque instantanément : <em>« Non, pas du tout ! Voici simplement ce qui nous bloque... »</em>.</p>

        <p>Mais si le « Non » ouvre la porte, quel mot scelle véritablement une percée ? Pas « Vous avez raison » (qui est l'expression polie qu'on utilise pour faire taire un bavard !), mais <strong>« C'est exact »</strong> (<em>That's right</em>). Vous obtenez ce sésame lorsque vous résumez la situation, les craintes et la logique de votre interlocuteur avec une justesse si fidèle qu'il lâche, soulagé : <em>« C'est exact ! »</em>. À la Chase Manhattan Bank, après six heures de dialogue patient où le FBI a reformulé la peur des braqueurs d'être abattus en sortant, les portes se sont entrouvertes et les ravisseurs se sont rendus un par un, sans qu'un seul coup de feu ne soit tiré.</p>

        <h3>IV. Questions calibrées, compromis boîteux et chasse au Cygne Noir</h3>

        <p>Une fois la confiance établie, comment faire plier une exigence irréaliste sans jamais prononcer le mot « Non » de façon brutale ? En remplaçant l'affrontement direct par des <strong>questions calibrées commençant par « Comment » ou « Qu'est-ce qui »</strong> (en bannissant le mot « Pourquoi », qui sonne universellement comme une accusation).</p>

        <p>Aux Philippines, lorsqu'un groupe rebelle exigeait 10 millions de dollars pour libérer l'otage Jeffrey Schilling, l'équipe de Voss n'a pas crié au scandale. L'intermédiaire formé par le FBI a posé d'une voix navrée une seule question répétée sous différents angles : <em>« Comment suis-je censé réunir une telle somme ? »</em>. Cette question force l'adversaire à dépenser sa propre énergie mentale pour résoudre <em>votre</em> problème ! En lui donnant l'illusion du contrôle, vous l'obligez à regarder la réalité en face et à négocier contre lui-même.</p>

        <p>C'est aussi pour cela que Voss condamne le réflexe du compromis paresseux. Son image favorite est limpide : une femme veut que son mari porte des chaussures noires avec son costume ; le mari veut absolument porter des chaussures marron. S'ils « coupent la poire en deux », il sortira avec une chaussure noire au pied gauche et une chaussure marron au pied droit ! C'est le pire des résultats possibles. Un mauvais accord accepté par peur du conflit coûte toujours plus cher que pas d'accord du tout.</p>

        <p>Pour conclure sur le terrain chiffré (salaire, achat immobilier, contrat), Voss propose la célèbre méthode d'Ackerman : fixer son objectif, démarrer à 65 % (ou 135 % côté vendeur), progresser par paliers décroissants (85 %, 95 %, 100 %) pour montrer que l'on touche sa limite absolue, et terminer par un <strong>chiffre précis non rond</strong> (par exemple 38 430 € plutôt que 38 000 €), qui donne l'impression psychologique d'un calcul mathématique incompressible.</p>

        <p>Enfin, gardez toujours l'œil ouvert sur ce que Voss nomme les <strong>Cygnes Noirs</strong> : dans chaque négociation existent deux ou trois informations cachées — une contrainte de calendrier secrète, une pression interne, un détail d'ego — dont votre interlocuteur lui-même ne mesure parfois pas la valeur, mais qui, une fois découvertes par l'écoute active, renversent instantanément toute l'affaire en votre faveur.</p>
      `,
      finalSummary: [
        "<strong>L'émotion pilote, l'empathie tactique désarme :</strong> Personne ne négocie de façon purement logique. Contrairement à la sympathie (être d'accord), l'empathie tactique consiste à identifier et nommer froidement les craintes de l'autre pour apaiser son cerveau défensif sans jamais céder sur le fond.",
        "<strong>Refuser le compromis paresseux (« couper la poire en deux ») :</strong> Transiger à mi-chemin par peur du conflit donne un accord médiocre qui ne satisfait personne (comme porter une chaussure noire et une chaussure marron). Un mauvais accord coûte plus cher que pas d'accord du tout.",
        "<strong>Effet miroir, étiquetage émotionnel & audit d'accusation :</strong> Répéter les 1 à 3 derniers mots clés suivi d'un silence (miroir) fait parler sans braquer ; formuler « On dirait que... » sans dire « Je » (étiquetage) calme l'amygdale ; énoncer soi-même d'emblée les reproches que l'autre pourrait nous faire (audit d'accusation) vide sa critique de sa force.",
        "<strong>Le pouvoir du « Non » et le sésame du « C'est exact » :</strong> Courir après un « Oui » rapide rend méfiant, alors que laisser l'autre dire « Non » lui donne un sentiment de sécurité qui ouvre l'écoute. La vraie percée survient quand vous résumez si fidèlement son point de vue qu'il répond « C'est exact » (et non le poli « Vous avez raison »).",
        "<strong>Questions calibrées en « Comment » et chasse aux Cygnes Noirs :</strong> Bannissez le « Pourquoi » accusateur au profit de « Comment suis-je censé faire cela ? » pour amener l'interlocuteur à résoudre lui-même votre contrainte, utilisez des chiffres précis non ronds, et écoutez pour débusquer les informations cachées décisives (Cygnes Noirs)."
      ],
      quiz: {
        openQuestions: [
          {
            question: "Pourquoi Chris Voss affirme-t-il qu'il ne faut jamais « couper la poire en deux » lors d'une négociation ?",
            sampleAnswer: "Parce qu'un compromis à mi-chemin choisi par peur du conflit donne un accord médiocre qui ne satisfait les vrais besoins de personne (comme porter une chaussure noire et une chaussure marron)."
          },
          {
            question: "En quoi consiste concrètement « l'empathie tactique » utilisée par le FBI ?",
            sampleAnswer: "Elle consiste à identifier les émotions et les craintes de son interlocuteur et à les formuler calmement à voix haute pour faire tomber ses défenses émotionnelles, sans être d'accord avec lui ni céder sur le fond."
          },
          {
            question: "Comment une question calibrée commençant par « Comment » permet-elle de refuser une demande irréaliste sans braquer l'autre ?",
            sampleAnswer: "Demander « Comment suis-je censé faire cela ? » évite un refus brutal et oblige l'interlocuteur à constater lui-même la contrainte pour chercher une solution réaliste à notre place."
          }
        ]
      }
    };

    // =========================================================
    // 2B. DÉBAT #1 PRÉ-CHARGÉ COMPLET (3 POUR / 3 CONTRE + QUIZ 2)
    // =========================================================
    const INITIAL_DEBATE_1 = {
      id: 'debat-reseaux-sociaux-15-ans',
      category: 'Société, Santé & Numérique',
      readTime: '6 min de lecture',
      title: 'Faut-il interdire les réseaux sociaux aux moins de 15 ans ?',
      context: "Face à la hausse documentée des troubles du sommeil, de l'anxiété et du cyberharcèlement chez les collégiens, plusieurs gouvernements (comme l'Australie ou la France à l'échelle européenne) poussent pour une interdiction stricte des réseaux sociaux avant 15 ou 16 ans. Mais entre protection du cerveau adolescent et crainte d'effets pervers liés à la prohibition, psychologues, neuroscientifiques et défenseurs des droits s'opposent sur la bonne méthode.",
      pros: [
        {
          title: "Briser le « piège collectif » qui enferme les adolescents sur leur smartphone",
          summary: "Jonathan Haidt explique qu'au début des années 2010, l'enfance fondée sur le jeu réel et les interactions en face-à-face a basculé vers une « enfance sur téléphone », coïncidant partout en Occident avec une flambée des dépressions et de l'anxiété chez les 11-15 ans. Selon lui, un parent seul est impuissant : s'il prive son enfant d'Instagram ou de Snapchat alors que toute sa classe y est, il l'isole socialement. Fixer par la loi un âge minimal strict libère toutes les familles en même temps de cette pression de groupe et redonne aux jeunes du sommeil et une vie sociale réelle.",
          expert: "Jonathan Haidt — Psychologue social, professeur à l'Université de New York (NYU Stern)",
          source: "Grand entretien dans Le Monde & parution française de « Génération anxieuse »",
          date: "Mai 2025"
        },
        {
          title: "Protéger un cerveau encore biologiquement immature face à l'économie de l'attention",
          summary: "Dans leurs conclusions remises aux pouvoirs publics, Serge Tisseron et Amine Benyamina rappellent qu'entre 11 et 14 ans, les zones du cerveau liées à la recherche de récompense et à la sensibilité au regard des autres sont en ébullition, tandis que le cortex préfrontal — qui permet de se freiner et de prendre du recul — est loin d'être arrivé à maturité. Les fonctions comme le défilement infini (« scroll »), les « likes » chiffrés et les notifications permanentes exploitent directement cette vulnérabilité biologique pour capter des heures de sommeil indispensables au développement des collégiens.",
          expert: "Serge Tisseron (psychiatre) & Pr Amine Benyamina (chef du service d'addictologie à l'hôpital Paul-Brousse)",
          source: "Rapport de la Commission Écrans « Enfants et écrans : à la recherche du temps perdu » & audition publique",
          date: "Avril 2024"
        },
        {
          title: "Pallier l'échec prouvé de l'autorégulation face aux bulles algorithmiques toxiques",
          summary: "En testant de faux comptes d'adolescents de 13 et 14 ans lors des travaux parlementaires, la commission d'enquête a constaté qu'il suffit de quelques minutes d'utilisation pour que les algorithmes de recommandation enferment un mineur fragile dans un tunnel de vidéos faisant la promotion de la scarification, des troubles alimentaires sévères ou de la violence. Puisque les grandes plateformes tirent leurs revenus publicitaires du temps passé en ligne et n'appliquent pas sérieusement leurs propres limites d'âge, seule une interdiction légale contraignante peut les forcer à bloquer l'accès aux plus jeunes.",
          expert: "Laure Miller — Députée et rapporteure de la commission d'enquête parlementaire sur les effets psychologiques de TikTok",
          source: "Présentation du rapport de la commission d'enquête à l'Assemblée nationale",
          date: "Septembre 2025"
        }
      ],
      cons: [
        {
          title: "Ne pas confondre un symptôme visible avec les vraies causes du mal-être adolescent",
          summary: "Le neuroscientifique Grégoire Borst souligne que lorsqu'on analyse l'ensemble des grandes études scientifiques mondiales, le temps passé sur les réseaux sociaux n'explique en réalité qu'une part très faible de la dégradation de la santé mentale des jeunes, loin derrière les inégalités sociales, la pression scolaire, l'anxiété climatique ou les fragilités familiales. Selon lui, brandir une interdiction générale donne l'illusion d'agir à moindre coût tout en masquant le manque criant de pédopsychiatres, d'infirmiers scolaires et d'éducation concrète au numérique.",
          expert: "Grégoire Borst — Professeur de psychologie du développement et de neurosciences cognitives (Université Paris Cité / CNRS)",
          source: "Entretien sur France Culture & tribune scientifique sur l'usage des écrans",
          date: "Janvier 2026"
        },
        {
          title: "Éviter la clandestinité numérique qui empêche les mineurs en danger de demander de l'aide",
          summary: "Les spécialistes de la prévention alertent sur l'effet pervers classique de toute prohibition sèche : les adolescents contournent très facilement les blocages grâce à des VPN, aux téléphones d'amis ou en migrant vers des messageries et forums beaucoup moins surveillés. Pire encore, si un collégien de 13 ou 14 ans subit du cyberharcèlement, du chantage à l'image intime ou l'approche d'un prédateur sur un réseau interdit, il risque de se taire et de ne pas prévenir ses parents par peur d'être puni pour s'être connecté illégalement.",
          expert: "Fédération Addiction — Réseau national des médecins, psychologues et éducateurs spécialisés en addictologie",
          source: "Note d'analyse et communiqué sur l'interdiction des réseaux sociaux aux mineurs",
          date: "Février 2026"
        },
        {
          title: "Refuser une vérification d'identité généralisée qui menace la vie privée de tous",
          summary: "Pour empêcher réellement un jeune de 14 ans d'ouvrir un compte, il faut obliger 100 % des internautes — adultes compris — à prouver leur âge par reconnaissance faciale ou transmission de pièces d'identité en ligne, ce qui pose un problème majeur de surveillance et de fuite de données personnelles. Claire Hédon rappelle en outre que pour certains adolescents isolés (en milieu rural, victimes de harcèlement scolaire ou en questionnement personnel), les espaces numériques constituent parfois une soupape d'entraide et d'accès à l'information : mieux vaut donc désactiver les algorithmes addictifs que bannir les jeunes.",
          expert: "Claire Hédon — Défenseure des droits (institution indépendante chargée de la défense des droits de l'enfant)",
          source: "Avis officiel du Défenseur des droits et audition parlementaire sur la majorité numérique",
          date: "Novembre 2025"
        }
      ],
	  synthesis: {
        figures: [
          { value: "16 ans", label: "Âge minimal voté par l'Australie fin 2024 pour accéder aux réseaux sociaux (première mondiale)", source: "Législation australienne" },
          { value: "58 %", label: "Part des 11-14 ans en France utilisant déjà quotidiennement au moins un réseau social malgré la limite de 13 ans", source: "CNIL / ARCOM" },
          { value: "3h à 4h", label: "Temps d'écran récréatif quotidien moyen mesuré chez les collégiens français", source: "Santé publique France" },
          { value: "Double anonymat", label: "Système certifié par la CNIL permettant de prouver sa majorité sans révéler son identité au site", source: "CNIL" }
        ],
        compromises: [
          "<strong>Réguler le design (« Safety by design ») :</strong> Interdire par défaut aux comptes mineurs le défilement infini, la lecture automatique, les notifications nocturnes (22h–7h) et le profilage algorithmique.",
          "<strong>Vérifier l'âge sans surveillance généralisée :</strong> Déployer des tiers de confiance en « double anonymat » afin de protéger les jeunes sans collecter les pièces d'identité sur les plateformes.",
          "<strong>Coupler règles collectives et accompagnement :</strong> Associer la pause numérique au collège à un renforcement du suivi psychologique scolaire et de l'éducation aux médias."
        ]
      },
      quiz: {
        openQuestions: [
          {
            question: "Expliquez avec vos propres mots deux arguments majeurs avancés par le camp du « Pour » (favorables à l'interdiction avant 15 ans).",
            sampleAnswer: "1) L'interdiction brise le piège collectif où aucun parent n'ose priver seul son enfant de peur de l'isoler de sa classe. 2) Le cerveau des 11-14 ans est biologiquement immature face aux mécanismes addictifs qui réduisent le sommeil et aux algorithmes qui poussent rapidement des contenus toxiques."
          },
          {
            question: "Expliquez avec vos propres mots deux arguments majeurs avancés par le camp du « Contre » (opposés à une interdiction sèche).",
            sampleAnswer: "1) L'interdiction masque les vraies causes du mal-être adolescent (manque de suivi psychologique, inégalités, pression scolaire). 2) Les jeunes contourneront le blocage et n'oseront plus alerter leurs parents en cas de cyberharcèlement, tout en imposant un contrôle d'identité risqué pour la vie privée de tous."
          }
        ]
      }
    };
	// =========================================================
    // 3. LES 6 CAPSULES PRÉ-CHARGÉES COMPLÈTES (100 % FAITS)
    // =========================================================
    const INITIAL_CAPSULES = [
      // 1. L'AFFAIRE CLASSÉE — Opération Mincemeat
      {
        id: 'cap-mincemeat-1943',
        rubriqueId: 'affaire-classee',
        title: "Opération Mincemeat (1943) : Le cadavre qui a dupé Hitler",
        subtitle: "Comment un sans-abri gallois, une fausse lettre d'amour et un ticket de théâtre ont détourné les divisions blindées allemandes de la Sicile.",
        readTime: '4 min de lecture',
        contentHtml: `
          <p class="dropcap">À l'aube du 30 avril 1943, au large des côtes espagnoles de Huelva, un pêcheur de sardines repère une silhouette flottant dans la brume. C'est le corps sans vie d'un officier des Royal Marines britanniques, menotté par une chaîne en cuir à une mallette diplomatique noire frappée du sceau royal. L'Espagne de Franco est officiellement neutre, mais ses ports grouillent d'espions nazis de l'Abwehr. Quelques heures plus tard, dans le plus grand secret, les agents allemands photographient le contenu trempé de la mallette et l'expédient en urgence sur le bureau d'Adolf Hitler à Berlin.</p>

          <p>À l'intérieur se trouve une bombe stratégique : une lettre personnelle entre deux généraux alliés révélant que le prochain grand débarquement en Europe n'aura <strong>pas</strong> lieu en Sicile — jugée trop évidente — mais en Grèce et en Sardaigne. Convaincu par cette prise inespérée, Hitler ordonne aussitôt de dégarnir la Sicile pour envoyer ses divisions blindées Panzer et ses vedettes lance-torpilles en Grèce. Deux mois plus tard, le 10 juillet 1943, les Alliés débarquent en Sicile, prenant la Wehrmacht à revers et épargnant des dizaines de milliers de vies.</p>

          <p>Car le « Commandant William Martin » n'a jamais existé. Dans un sous-sol londonien baptisé la Chambre 13, deux officiers du renseignement naval britannique — Ewen Montagu et Charles Cholmondeley, inspirés par une note rédigée quelques années plus tôt par Ian Fleming — avaient monté l'une des opérations d'intoxication les plus minutieuses de la Seconde Guerre mondiale.</p>

          <p>Pour tromper les médecins légistes espagnols et les contre-espions allemands, l'équipe a soigné ce que le renseignement appelle la « litière de poche ». Les agents britanniques avaient récupéré à la morgue de Londres le corps de Glyndwr Michael, un vagabond gallois décédé accidentellement après avoir ingéré un raticide au phosphore — un détail déterminant, car à l'autopsie, ses poumons remplis de liquide imitaient les stigmates d'une noyade après un crash aérien.</p>

          <p>Pour bâtir une identité vérifiable, le MI5 a glissé dans ses poches la photographie d'une fiancée fictive prénommée « Pam » (en réalité une employée des services secrets), deux lettres personnelles, une facture impayée de bague de fiançailles chez un joaillier de Bond Street, un courrier de relance de la Lloyds Bank pour un découvert de 79 livres sterling et deux talons de billets d'un théâtre londonien datés de l'avant-veille du départ en sous-marin. Avant de déposer le corps au large de Huelva depuis le sous-marin <em>HMS Seraph</em>, un agent avait pris soin de coincer un unique cil noir dans le pli de la lettre secrète. Lorsque Madrid restitua officiellement la mallette aux Britanniques et que Londres constata la disparition du cil, l'état-major allié eut la preuve matérielle que Berlin avait mordu à l'hameçon.</p>
        `
      },

      // 2. LE PROFILAGE DU JOUR — Le Biais du Survivant
      {
        id: 'cap-biais-survivant',
        rubriqueId: 'profilage-jour',
        title: "Le Biais du Survivant : L'énigme des bombardiers troués de 1943",
        subtitle: "Comment le mathématicien Abraham Wald a renversé la logique de l'armée américaine en étudiant les données absentes.",
        readTime: '3 min de lecture',
        contentHtml: `
          <p class="dropcap">New York, hiver 1943. Dans un appartement discret près de l'université Columbia, une cellule classifiée de statisticiens — le <em>Statistical Research Group</em> — travaille pour l'armée de l'air américaine. Les pertes aériennes au-dessus de l'Europe occupée sont lourdes. Chaque soir, les bombardiers qui parviennent à regagner leur base rentrent criblés d'éclats d'obus et de balles. Les ingénieurs militaires relèvent méthodiquement chaque impact : les ailes, le fuselage central et l'empennage arrière comptent deux fois plus de perforations au mètre carré que le cockpit et les moteurs, quasiment intacts.</p>

          <p>Pour le commandement militaire, la conclusion paraît évidente : puisqu'il est impossible de blinder tout l'appareil sans l'alourdir au point de l'empêcher de décoller, il faut poser les plaques d'acier sur les zones les plus touchées, à savoir les ailes et le fuselage. Un mathématicien hongrois exilé à New York, <strong>Abraham Wald</strong>, examine les relevés et oppose un constat inverse : blinder les zones criblées serait une erreur fatale ; l'acier doit être placé exclusivement là où les avions rentrés ne présentent aucun trou.</p>

          <p>La démonstration statistique de Wald tient en un angle mort que personne n'avait vu : l'échantillon étudié dans les hangars ne représente pas les avions touchés par la défense antiaérienne allemande, mais uniquement <strong>ceux qui ont survécu</strong> à ces tirs. Le fait qu'un bombardier rentre en Angleterre avec trente impacts dans les ailes prouve que la structure alaire tolère ces dégâts. À l'inverse, l'absence quasi totale d'impacts sur les moteurs et le cockpit des appareils rentrés signifie qu'une seule balle reçue à ces endroits suffit à abattre l'avion. Les preuves gisent au fond de la Manche.</p>

          <p>Ce mécanisme cognitif porte depuis le nom de <strong>biais du survivant</strong>. Il se produit chaque fois qu'une analyse ne porte que sur les éléments ayant franchi un filtre de sélection, tout en ignorant la masse silencieuse des échecs éliminés en chemin. En finance, il fausse l'évaluation des fonds d'investissement lorsque les fonds fermés pour faillite disparaissent des moyennes historiques ; en médecine, en histoire de l'architecture ou dans l'étude des entreprises, regarder uniquement ce qui a survécu conduit systématiquement à confondre un point de résistance avec une cause de succès, ou une vulnérabilité fatale avec une zone sans risque.</p>
        `
      },

      // 3. L'INDICE CACHÉ — Les Ambassadeurs de Hans Holbein
      {
        id: 'cap-ambassadeurs-holbein',
        rubriqueId: 'indice-cache',
        title: "Les Ambassadeurs de Holbein (1533) : Diplomatie secrète et crâne en anamorphose",
        subtitle: "À Londres, sous le règne d'Henri VIII, un double portrait grandeur nature dissimule les fractures politiques de la Renaissance.",
        readTime: '4 min de lecture',
        contentHtml: `
          <p class="dropcap">Londres, printemps 1533. La cour d'Angleterre s'apprête à basculer dans le schisme anglican. Le roi Henri VIII rompt avec l'autorité du pape pour officialiser son union avec Anne Boleyn, déjà enceinte de la future Élisabeth Ire. Pour surveiller de près cette crise qui menace l'équilibre européen, le roi de France François Ier dépêche à Londres Jean de Dinteville, bailli de Troyes vêtu d'un manteau doublé de lynx, rejoint au printemps par son ami Georges de Selve, évêque de Lavaur.</p>

          <p>Pour fixer cette mission diplomatique sous haute tension, Dinteville commande à Hans Holbein le Jeune un monumental double portrait sur bois de chêne, aujourd'hui conservé à la National Gallery de Londres. Au premier regard, la composition célèbre la richesse et l'érudition humaniste : globes terrestre et céleste, cadran solaire polyédrique, quadrant astronomique, tapis d'Anatolie. Mais un examen minutieux de l'étagère centrale révèle une série de dissonances volontaires.</p>

          <p>Sur le luth posé au centre — symbole classique d'harmonie diplomatique — <strong>une corde est rompue net</strong>. Juste devant l'instrument, un recueil de cantiques luthériens en allemand est ouvert, traduisant l'espoir fragile des deux diplomates français d'éviter une guerre irréversible entre catholiques et protestants. À côté, un traité d'arithmétique pour marchands est ouvert à la page consacrée aux « divisions ». Les âges exacts des commanditaires sont quant à eux dissimulés dans le décor : 29 ans gravés sur le fourreau de la dague dorée de Dinteville, 25 ans inscrits sur la tranche du livre où s'appuie le coude de l'évêque. Quant au sol géométrique sur lequel se tiennent les deux hommes, il reproduit le pavage médiéval dit « cosmatesque » du sanctuaire de l'abbaye de Westminster, lieu même du couronnement royal.</p>

          <p>L'élément le plus singulier traverse toutefois le bas du tableau : une longue forme diagonale blanchâtre qui paraît incohérente lorsqu'on observe l'œuvre de face. Il s'agit d'une <strong>anamorphose</strong> savamment calculée. Lorsque l'observateur se déplace complètement sur le côté droit du cadre et regarde la surface du bois en lumière rasante, la déformation géométrique se corrige d'un coup pour faire surgir un <strong>crâne humain</strong> tridimensionnel, tandis que les figures des deux puissants diplomates s'écrasent dans le flou. Associé au minuscule crucifix d'argent à demi caché derrière le rideau vert en haut à gauche, ce dispositif optique inscrit au cœur du faste politique un <em>Memento Mori</em> implacable.</p>
        `
      },

      // 4. LE MOT SOUS ENQUÊTE — Limoger & Complexe de Cassandre
      {
        id: 'cap-mot-limoger-cassandre',
        rubriqueId: 'mot-enquete',
        title: "« Limoger » & « Jouer les Cassandre » : État-major de 1914 et tragédie troyenne",
        subtitle: "D'une décision militaire secrète de Joseph Joffre en août 1914 au sanctuaire d'Apollon à Troie : l'origine exacte de deux expressions courantes.",
        readTime: '3 min de lecture',
        contentHtml: `
          <p class="dropcap">Août 1914. Les premières semaines de la Première Guerre mondiale tournent au désastre tactique lors de la bataille des Frontières. Plusieurs dizaines de généraux français âgés, formés aux doctrines offensives du XIXe siècle, lancent leurs régiments d'infanterie à découvert face à l'artillerie lourde et aux mitrailleuses allemandes. Au Grand Quartier Général de Vitry-le-François, le généralissime <strong>Joseph Joffre</strong> procède alors à une purge sans précédent dans l'histoire militaire française : en quelques semaines, il relève de leur commandement plus de <strong>160 officiers généraux</strong> jugés défaillants ou dépassés.</p>

          <p>Un problème politique immédiat se pose au gouvernement : en pleine retraite vers la Marne, ébruiter publiquement la mise à pied massive du haut commandement risquerait d'effondrer le moral des troupes. Inversement, renvoyer ces généraux à Paris leur permettrait d'assiéger les ministères, les députés et les rédactions de journaux pour contester leur éviction. Joffre utilise alors un expédient administratif : les officiers destitués sont assignés loin du front mais aussi loin de la capitale, au dépôt de la 12e région militaire, dont le siège se trouve à <strong>Limoges</strong>.</p>

          <p>Voir débarquer des dizaines de généraux désœuvrés dans les hôtels et cafés de la préfecture de Haute-Vienne frappe aussitôt les esprits. Dès l'automne 1914, l'argot militaire forge le verbe <strong>« limoger »</strong> pour désigner le fait d'écarter sans scandale un responsable de ses fonctions.</p>

          <p>Dans un registre opposé, la langue française désigne par l'expression <strong>« jouer les Cassandre »</strong> celui qui annonce à l'avance un désastre bien réel sans parvenir à se faire écouter. L'expression provient directement du cycle épique de la guerre de Troie, rapporté notamment par Homère et Eschyle. Cassandre, princesse troyenne et fille du roi Priam, avait reçu du dieu Apollon — épris d'elle — le don de prophétie infaillible. Mais lorsqu'elle se refusa au dieu après avoir obtenu ce pouvoir, Apollon, ne pouvant reprendre un présent divin, détourna sa promesse en lui crachant dans la bouche : Cassandre continuerait de voir l'avenir avec une exactitude absolue, mais plus aucun être humain n'accorderait foi à ses paroles. Lorsqu'elle avertit les Troyens que le cheval de bois abandonné sur la plage contenait des soldats achéens en armes, ses concitoyens la crurent folle et abattirent eux-mêmes un pan de leurs murailles pour faire entrer l'engin dans la cité.</p>
        `
      },

      // 5. LE GRAND PARADOXE — Le Bateau de Thésée
      {
        id: 'cap-bateau-thesee',
        rubriqueId: 'paradoxe-table',
        title: "Le Paradoxe du Bateau de Thésée : Matière d'origine ou continuité ?",
        subtitle: "De Plutarque à Thomas Hobbes : l'expérience de pensée antique sur la persistance de l'identité à travers le temps.",
        readTime: '4 min de lecture',
        contentHtml: `
          <p class="dropcap">Athènes, époque classique. Selon le récit consigné au Ier siècle par l'historien grec Plutarque dans ses <em>Vies parallèles</em>, la cité athénienne conservait précieusement au port du Pirée la galère à trente rames bordée de chêne à bord de laquelle Thésée était revenu de Crète. Jusqu'à l'époque de Démétrios de Phalère, soit pendant plusieurs siècles, le navire fut maintenu en état de naviguer pour accomplir chaque année une procession religieuse vers l'île de Délos.</p>

          <p>Pour empêcher le bois de pourrir sous l'effet de l'eau salée, les charpentiers de l'arsenal retiraient au fur et à mesure les planches abîmées afin de les remplacer par des pièces de bois neuf taillées à l'identique. Au fil des décennies, les rames, le bordage, le mât et la quille furent intégralement changés, jusqu'au jour où <strong>il ne resta plus un seul élément matériel de l'embarcation initiale</strong>. Dès l'Antiquité, ce cas concret devint le support d'une controverse logique majeure entre philosophes : le navire amarré au Pirée était-il toujours le même Bateau de Thésée, ou était-il devenu un autre objet ?</p>

          <p>Deux positions théoriques s'opposent frontalement. La première défend la continuité formelle et fonctionnelle : puisque les remplacements ont été graduels et que l'architecture comme l'usage du navire n'ont subi aucune interruption, l'identité de l'objet est préservée. La seconde soutient le primat de la composition matérielle : l'identité d'une chose étant indissociable de la matière physique qui la constitue à son origine, la substitution complète de ses composants équivaut à une disparition de l'original au profit d'une copie.</p>

          <p>En 1655, dans son traité philosophique <em>De Corpore</em>, le penseur anglais <strong>Thomas Hobbes</strong> radicalise le problème en y greffant une seconde hypothèse. Il imagine qu'un gardien ait recueilli secrètement chacune des vieilles planches retirées par les charpentiers au fil des siècles, les ait conservées dans un entrepôt, puis les ait réassemblées exactement dans leur ordre initial le jour où la dernière pièce du navire officiel était remplée. Deux galères coexistent désormais simultanément : l'une dotée d'une continuité historique et nautique ininterrompue, l'autre constituée à 100 % des matériaux authentiques d'origine.</p>

          <p>Loin d'être une simple curiosité grecque, ce paradoxe structure des questions fondamentales en biologie et en philosophie de l'esprit. L'organisme humain renouvelle l'immense majorité de ses cellules et de ses atomes en quelques années sans perdre son statut d'individu unique ; de même, une institution, une ville ou une langue demeure identifiable alors que tous ses membres ou éléments initiaux ont été remplacés. Quelques décennies après Hobbes, John Locke proposera de trancher la question pour les êtres conscients en détachant l'identité de la matière brute pour la fonder sur la continuité de la mémoire.</p>
        `
      },

      // 6. LE DOSSIER GÉOPOLITIQUE EXPRESS — Le Bouclier de Silicium de Taïwan
      {
        id: 'cap-bouclier-silicium-taiwan',
        rubriqueId: 'geopolitique-express',
        title: "Le Bouclier de Silicium : Comment Taïwan et une ville néerlandaise tiennent l'industrie mondiale",
        subtitle: "De Hsinchu à Veldhoven : anatomie de la chaîne industrielle la plus concentrée et la plus stratégique du XXIe siècle.",
        readTime: '4 min de lecture',
        contentHtml: `
          <p class="dropcap">Au XXIe siècle, une ressource industrielle dépasse le pétrole en criticité immédiate : les semi-conducteurs gravés sous la barre des 5 nanomètres. Sans ces microprocesseurs de pointe, la production mondiale de smartphones, de centres de données d'intelligence artificielle, de réseaux de télécommunications et de systèmes de guidage militaires s'interrompt en quelques semaines. Or, plus de <strong>90 % de la production mondiale</strong> de ces puces les plus avancées est concentrée sur la côte ouest de l'île de Taïwan, face au détroit qui la sépare de la Chine continentale.</p>

          <p>Au centre de cet écosystème opère une société fondée en 1987 par l'ingénieur Morris Chang : <strong>TSMC</strong> (<em>Taiwan Semiconductor Manufacturing Company</em>). Contrairement aux fabricants historiques, TSMC a adopté dès sa création le modèle de « fonderie pure » : l'entreprise ne commercialise aucun produit grand public sous sa marque, mais grave physiquement les puces conçues sur plan par des géants américains dits « sans usine » (<em>fabless</em>) tels qu'Apple, Nvidia, AMD ou Qualcomm. Un seul site industriel moderne de TSMC requiert plus de 20 milliards de dollars d'investissement et des salles blanches mille fois plus stériles qu'un bloc chirurgical.</p>

          <p>Pourtant, TSMC dépend elle-même d'un monopole technologique situé à 9 500 kilomètres de Taipei, dans la petite ville néerlandaise de <strong>Veldhoven</strong> : l'entreprise <strong>ASML</strong>. ASML est l'unique industriel au monde capable de produire les machines de lithographie extrême ultraviolet (EUV), indispensables pour graver des circuits à quelques dizaines d'atomes d'épaisseur. Chaque machine pèse environ 180 tonnes, mobilise trois avions-cargos Boeing 747 pour sa livraison et coûte plus de 300 millions d'euros. Son fonctionnement repose sur une prouesse physique extrême : projeter 50 000 fois par seconde des micro-gouttelettes d'étain en fusion dans une chambre à vide et les pulvériser par une double impulsion laser fournie par l'allemand Trumpf, générant un plasma qui émet une lumière ultraviolette réfléchie par des miroirs Zeiss polis à l'échelle atomique.</p>

          <p>Cette interdépendance extrême a donné naissance au concept géopolitique de <strong>« Bouclier de Silicium »</strong> (<em>Silicon Shield</em>). Sous l'impulsion de Washington, l'exportation des machines EUV d'ASML vers la Chine continentale est bloquée afin de freiner Pékin dans les technologies critiques. Mais en retour, aussi bien l'industrie américaine que les usines d'assemblage chinoises dépendent quotidiennement des livraisons de TSMC : toute destruction ou paralysie militaire des fonderies taïwanaises provoquerait une récession industrielle mondiale immédiate chiffrée en milliers de milliards de dollars.</p>
        `
      }
    ];

    // =========================================================
    // 3B. ACTUALITÉS RÉCENTES PRÉ-CHARGÉES (SCIENCES, IA & MONDE)
    // =========================================================
    const INITIAL_ACTUS = [
      {
        id: 'actu-riemann-nombres-premiers-ia-2026',
        group: 'sciences',
        categoryLabel: '🔬 Mathématiques & IA',
        dateLabel: 'Semaine du 20–26 nov. 2026',
        readTime: '5 min de lecture',
        title: "L'Hypothèse de Riemann et l'énigme des nombres premiers résolues après 167 ans grâce à l'IA",
        subtitle: "Le mathématicien Levent Alpöge a publié une démonstration formelle en code Lean de 17 millions de lignes — vérifiée par ordinateur — tranchant le plus célèbre problème ouvert des mathématiques.",
        keyFacts: [
          "<strong>L'événement :</strong> Le 20 novembre 2026, Levent Alpöge (chercheur chez Anthropic et membre de la Harvard Society of Fellows) a publié une preuve formelle de l'Hypothèse de Riemann, élaborée en six semaines avec l'assistance du modèle d'IA Claude.",
          "<strong>Ce que cela résout :</strong> Formulée en 1859 par Bernhard Riemann, cette conjecture gouverne la répartition cachée des nombres premiers (2, 3, 5, 7, 11...) et figurait parmi les sept problèmes du prix du millénaire de l'Institut Clay.",
          "<strong>Une preuve vérifiée par machine :</strong> D'abord longue de 17 millions de lignes dans l'assistant de preuve Lean 4, la démonstration a été validée dès le 21 novembre par la Lean FRO et Mathlib, puis condensée le 26 novembre à 76 000 lignes vérifiées par Andrew Sutherland (MIT)."
        ],
        contentHtml: `
          <p class="dropcap">Depuis cent soixante-sept ans, c'était la citadelle imprenable des mathématiques mondiales. Posée en novembre 1859 par le mathématicien allemand Bernhard Riemann dans un mémoire de huit pages à l'Académie de Berlin, <strong>l'Hypothèse de Riemann</strong> détenait la clé de l'ordre secret qui régit l'apparition des nombres premiers — ces briques élémentaires indivisibles sur lesquelles repose toute l'arithmétique moderne ainsi que la sécurité cryptographique mondiale. Le vendredi 20 novembre 2026, le théoricien des nombres américano-turc <strong>Levent Alpöge</strong>, formé à Harvard et chercheur chez Anthropic, a déposé une note de quatre pages accompagnée d'un fichier informatique hors norme : une démonstration complète du théorème, construite avec une version interne de l'IA Claude.</p>

          <p>Pour saisir l'ampleur du séisme, il faut revenir à l'anomalie apparente des nombres premiers (2, 3, 5, 7, 11, 13...). Plus on avance vers les grands nombres, plus leur apparition semble erratique, comme un tirage de dés imprévisible. Riemann avait découvert que l'écart exact entre la courbe moyenne des nombres premiers et leur position réelle dépendait des « zéros » d'une fonction complexe appelée la <em>fonction zêta</em>. Sa conjecture affirmait que tous les zéros non triviaux de cette fonction s'alignent sans aucune exception sur une unique droite verticale de coordonnée <strong>1/2</strong> (la « droite critique »). Des supercalculateurs avaient vérifié cet alignement pour plus de 12 000 milliards de zéros, mais en mathématiques, mille milliards d'exemples ne font pas une preuve : un seul contre-exemple très loin vers l'infini aurait suffi à faire s'écrouler des centaines de théorèmes.</p>

          <p>Lancée le 6 octobre 2026 — quelques semaines après qu'Axiom Math eut formalisé l'écart borné de 246 entre nombres premiers et qu'OpenAI eut réfuté une conjecture de Paul Erdős vieille de 80 ans —, l'enquête mathématique menée par Alpöge et l'IA a abouti le 16 novembre. Sur le plan théorique, l'idée directrice consiste à transporter vers les nombres entiers certaines méthodes algébriques conçues au XXe siècle pour les conjectures de Weil.</p>

          <p>Mais la véritable rupture historique tient à la nature même de la preuve : <strong>aucun être humain ne peut encore la lire de bout en bout sur papier</strong>. La version initiale générée et assemblée par le tandem humain-IA pesait <strong>17 millions de lignes de code</strong> rédigées en <strong>Lean</strong>, un logiciel de vérification formelle infaillible qui refuse la moindre approximation logique. Dès le 21 novembre 2026, les organisations <em>Lean FRO</em> et <em>Mathlib Initiative</em> ont confirmé que le fichier compilait sans détourner la définition officielle de l'Hypothèse de Riemann ni introduire d'axiome caché. Cinq jours plus tard, le 26 novembre, le mathématicien Andrew Sutherland (MIT) a achevé la vérification indépendante de deux versions drastiquement épurées : une version dite « lisible » de 300 000 lignes et une version compacte de 76 000 lignes. Les mathématiciens entament désormais un travail d'archéologie intellectuelle pour traduire en langage humain ce monument logique validé par la machine.</p>
        `,
        sources: [
          { title: "Lean Community Blog — Lean verification of the Riemann Hypothesis", uri: "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/" },
          { title: "Monash Lens — The Riemann hypothesis, AI and a proof no human can read", uri: "https://lens.monash.edu/the-sacred-object-in-mathematics-the-riemann-hypothesis-ai-and-a-proof-no-human-can-read/" }
        ]
      },
      {
        id: 'actu-cop31-antalya-impasse-2026',
        group: 'monde',
        categoryLabel: '🌍 Monde & Climat',
        dateLabel: '22 novembre 2026',
        readTime: '4 min de lecture',
        title: "COP31 d'Antalya : autopsie du plus long sommet climatique de l'ONU, achevé sans accord final",
        subtitle: "En Turquie, les négociations internationales se sont refermées dans la paralysie autour de la sortie des énergies fossiles et du financement climatique.",
        keyFacts: [
          "<strong>Un sommet marathon sans déclaration finale :</strong> Clôturée le dimanche 22 novembre 2026 à Antalya (Turquie), la 31e Conférence des Nations Unies sur le climat est devenue la plus longue de l'histoire onusienne, mais s'est achevée sans texte commun adopté.",
          "<strong>La pierre d'achoppement :</strong> L'effacement des recommandations explicites sur l'abandon progressif des énergies fossiles dans le projet de texte a provoqué une fracture irréconciliable entre États producteurs d'hydrocarbures et pays exigeant le maintien du cap de la COP28.",
          "<strong>Tensions géopolitiques et énergétiques :</strong> Ces blocages surviennent dans un contexte international alourdi par le renchérissement énergétique lié au conflit en Ukraine et aux tensions militaires dans le golfe Persique."
        ],
        contentHtml: `
          <p class="dropcap">Antalya, côte méditerranéenne turque, dimanche 22 novembre 2026. Après des nuits blanches de prolongations qui ont fait de cette <strong>COP31</strong> la conférence climatique la plus longue jamais organisée sous l'égide des Nations Unies, le coup de marteau final du ministre turc de l'Environnement Murat Kurum, coprésident des débats aux côtés de l'Australien Chris Bowen, est tombé comme un constat d'impuissance : <em>« Je comprends qu'il n'y a pas d'accord sur ce texte. Par conséquent, ces décisions n'ont pas été adoptées. »</em></p>

          <p>Pour comprendre comment près de deux cents délégations diplomatiques ont abouti à cette paralysie, il faut examiner la ligne de faille qui a traversé les couloirs d'Antalya dès l'ouverture du sommet : le sort réservé au charbon, au pétrole et au gaz. Trois ans après l'engagement historique pris à Dubaï lors de la COP28 d'opérer une transition hors des énergies fossiles, la dernière mouture du projet de déclaration soumise en séance plénière avait gommé toute mention contraignante d'abandon des hydrocarbures.</p>

          <p>Cette suppression a immédiatement braqué deux blocs opposés. D'un côté, les États européens, plusieurs nations insulaires menacées par la montée des eaux et des pays comme la Suisse ont refusé de cautionner un recul par rapport aux engagements acquis sous l'Accord de Paris. De l'autre, plusieurs grands pays exportateurs de pétrole et économies émergentes ont fait valoir leurs impératifs de sécurité énergétique et l'insuffisance des transferts financiers promis par les pays industrialisés vers les États les plus vulnérables.</p>

          <p>Réagissant dès la clôture, le secrétaire général de l'ONU António Guterres a qualifié cette impasse de « revers » face à des gouvernements qui ne se sont pas montrés à la hauteur de l'urgence physique mesurée par les climatologues. En coulisses, les diplomates soulignent que ce blocage climatique reflète directement la fragmentation géopolitique de cette fin d'année 2026 : entre les tensions militaires affectant les routes pétrolières du golfe Persique, la poursuite de la guerre en Ukraine et les recompositions politiques américaines issues des élections de mi-mandat de novembre, la coopération multilatérale traverse l'une de ses zones de turbulences les plus sévères depuis 2015.</p>
        `,
        sources: [
          { title: "ONU Info — La COP31 s'achève sans accord final", uri: "https://news.un.org/fr/story/2026/11/1159887" }
        ]
      },
      {
        id: 'actu-equation-13-novembre-2026-demographie',
        group: 'sciences',
        categoryLabel: '📊 Sciences & Démographie',
        dateLabel: 'Novembre 2026',
        readTime: '4 min de lecture',
        title: "Vendredi 13 novembre 2026 : pourquoi « l'équation de la fin du monde » publiée en 1960 a déraillé",
        subtitle: "Il y a 66 ans, un calcul célèbre paru dans la revue Science prédisait une population humaine infinie en novembre 2026. L'échéance réelle révèle à l'inverse un basculement démographique historique.",
        keyFacts: [
          "<strong>L'échéance d'une vieille prophétie mathématique :</strong> Le 4 novembre 1960, le physicien Heinz von Foerster publiait dans la revue <em>Science</em> une équation fixant au vendredi 13 novembre 2026 le point où la population mondiale tendrait mathématiquement vers l'infini.",
          "<strong>Le verdict du réel en novembre 2026 :</strong> Loin des dizaines de milliards d'habitants extrapolés par la courbe hyperbolique, l'humanité compte environ 8,3 milliards de personnes fin 2026, avec une croissance annuelle retombée sous 0,85 %.",
          "<strong>Le grand retournement :</strong> Le décrochage s'est amorcé dès le début des années 1990 sous l'effet du recul mondial de la fécondité, annonçant un plafonnement puis un déclin démographique au cours du XXIe siècle."
        ],
        contentHtml: `
          <p class="dropcap">Le 4 novembre 1960, les colonnes de la prestigieuse revue américaine <em>Science</em> publiaient un article au titre volontairement provocateur : <em>« Doomsday: Friday, 13 November, A.D. 2026 »</em>. Ses auteurs, le physicien et cybernéticien américano-autrichien <strong>Heinz von Foerster</strong> accompagné de deux chercheurs de l'Université de l'Illinois, venaient de modéliser deux millénaires de croissance démographique humaine. En novembre 2026, le calendrier mondial a enfin rejoint cette date fatidique — offrant aux démographes réunis en colloque à Vienne l'occasion de confronter ce modèle célèbre aux chiffres réels.</p>

          <p>Sur quoi reposait le calcul de 1960 ? Von Foerster avait observé que depuis l'Antiquité, non seulement la population mondiale augmentait, mais le temps nécessaire pour qu'elle double ne cessait de raccourcir grâce aux progrès agricoles, médicaux et techniques. Traduite en formule hyperbolique, cette accélération permanente atteignait une asymptote verticale — une population mathématiquement infinie — le 13 novembre 2026, jour du 115e anniversaire de naissance du chercheur. L'objectif n'était évidemment pas de prédire une infinité d'êtres humains, mais de démontrer par l'absurde qu'une telle surchauffe démographique allait se heurter à une rupture brutale.</p>

          <p>Le plus troublant est que pendant plus de trente ans, jusque vers 1990, la population réelle de la planète a suivi la courbe de von Foerster avec une précision stupéfiante. Pourtant, l'écrasement redouté n'a pas eu lieu : alors que l'équation projetait plus de 50 milliards d'individus à l'approche de l'échéance, la Terre compte en cet automne 2026 environ <strong>8,3 milliards d'habitants</strong>.</p>

          <p>L'explication tient en une révolution silencieuse que les équations purement physiques de 1960 ne pouvaient pas anticiper : la transition démographique mondiale. Après un pic du taux d'accroissement annuel à 2,28 % en 1963, le nombre moyen d'enfants par femme a chuté sur tous les continents sous l'effet de l'urbanisation, de la scolarisation des jeunes filles et de l'accès à la contraception, cassant net l'emballement hyperbolique à partir de 1993. Selon les projections des Nations Unies discutées cet automne, l'humanité devrait plafonner autour de 10,3 milliards d'habitants vers les années 2080 — voire plus tôt selon des recalculs récents — avant d'entamer une décrue inédite dans l'histoire moderne.</p>
        `,
        sources: [
          { title: "ONU — Perspectives de la population mondiale", uri: "https://population.un.org/wpp/" }
        ]
      }
    ];

    // =========================================================
    // 4. ÉTAT GLOBAL & PERSISTANCE LOCALSTORAGE
    // =========================================================
    const STORAGE_KEY = 'enquete_du_jour_v2_complete';
    const API_KEY_STORAGE = 'enquete_du_jour_gemini_key';
    const ICON_URL_STORAGE = 'filecture_github_icon_url';

    let appState = {
      theme: 'dark',
      fontSizeStep: 0,
	  autoGenerateWhenEmpty: true,
      activeSpace: 'aujourd-hui', // 'aujourd-hui' | 'livre' | 'debats' | 'actus' | 'pieces' | 'archives'
      todayUnreadCapsuleId: null,
      bookSubView: 'read',    // 'read' | 'quiz'
      debateSubView: 'read',  // 'read' | 'quiz'
      currentBookId: INITIAL_BOOK_1.id,
      currentDebateId: INITIAL_DEBATE_1.id,
      activeRubriqueId: 'affaire-classee',
      cultureFilter: 'all',   // 'all' | rubriqueId
      currentCapsuleId: INITIAL_CAPSULES[0].id,
      currentActuId: INITIAL_ACTUS[0].id,
      actuFilter: 'all',      // 'all' | 'sciences' | 'monde'
      books: {
        [INITIAL_BOOK_1.id]: INITIAL_BOOK_1
      },
      debates: {
        [INITIAL_DEBATE_1.id]: INITIAL_DEBATE_1
      },
      capsules: {},
      actus: {},
      completedBooks: {},     // { id: { title, date } }
      completedDebates: {},   // { id: { title, date } }
      completedCapsules: {},  // { id: { date } }
      completedActus: {},     // { id: { date } }
      favorites: [],          // [{ type: 'book'|'debate'|'capsule'|'actu', id }]
	  readingPositions: {},   // { 'book:id': 0.42, ... } — pourcentage de lecture mémorisé
      deletedIds: [],         // IDs supprimés (évite que les contenus pré-chargés ne réapparaissent au rechargement)
      spacedReviews: {},      // { 'book:id': { stage: 0, nextReviewTs: ... } } — planification J+7 / J+30
      streak: 1,
      lastActiveDate: new Date().toISOString().slice(0, 10)
    };

    // Initialiser les 6 capsules et les 3 actualités pré-chargées
    INITIAL_CAPSULES.forEach(c => {
      appState.capsules[c.id] = c;
    });
    INITIAL_ACTUS.forEach(a => {
      appState.actus[a.id] = a;
    });

    // États temporaires des Quiz & Vues Détail
    let bookQuizDone = false;
    let bookOpenMode = false;
    let debateQuizDone = false;
    let debateOpenMode = false;
    let debateArgFilter = 'all'; // 'all' | 'pro' | 'con'
    let actuOpenMode = false;
    let pieceOpenMode = false;
    let archivesCompletedFilter = null; // null | 'book' | 'debate' | 'capsule' | 'actu'
	let returnOriginSpace = null; // Mémorise d'où vient l'utilisateur (ex: 'aujourd-hui')

    const BACK_LABELS_BY_SPACE = {
      'aujourd-hui': "← Retour à Aujourd'hui",
      'livre': '← Retour aux livres',
      'debats': '← Retour aux débats',
      'pieces': '← Retour à la culture',
      'actus': '← Retour aux actualités',
      'archives': '← Retour aux archives'
    };

   function isAnyDetailOpen() {
      return (
        (appState.activeSpace === 'livre' && bookOpenMode) ||
        (appState.activeSpace === 'debats' && debateOpenMode) ||
        (appState.activeSpace === 'pieces' && pieceOpenMode) ||
        (appState.activeSpace === 'actus' && actuOpenMode)
      );
    }

    function syncHeaderBackButton() {
      const logoEl = document.getElementById('header-logo-img');
      const backBtn = document.getElementById('header-back-btn');
      if (!logoEl || !backBtn) return;
      const detailOpen = isAnyDetailOpen();
      logoEl.classList.toggle('hidden', detailOpen);
      backBtn.classList.toggle('hidden', !detailOpen);
    }

    function syncBackButtonsLabels() {
      syncHeaderBackButton();
    }

    function triggerActiveBackNavigation() {
      if (appState.activeSpace === 'livre' && bookOpenMode) closeBookDetail();
      else if (appState.activeSpace === 'debats' && debateOpenMode) closeDebateDetail();
      else if (appState.activeSpace === 'pieces' && pieceOpenMode) closeCapsuleDetail();
      else if (appState.activeSpace === 'actus' && actuOpenMode) closeActuDetail();
    }

    function navigateBackFromDetail(defaultSpace, closeFlagCallback, renderCallback) {
      closeFlagCallback();
      if (returnOriginSpace && returnOriginSpace !== defaultSpace) {
        const dest = returnOriginSpace;
        returnOriginSpace = null;
        switchSpace(dest);
      } else {
        returnOriginSpace = null;
        renderCallback();
      }
      syncHeaderBackButton();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        if (typeof checkAndAutoGenerateIfNeeded === 'function') {
          checkAndAutoGenerateIfNeeded(appState.activeSpace);
        }
      }, 250);
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          const deletedSet = new Set(Array.isArray(parsed.deletedIds) ? parsed.deletedIds : []);

          const mergedBooks = Object.assign({}, parsed.books || {});
          if (!deletedSet.has(INITIAL_BOOK_1.id)) mergedBooks[INITIAL_BOOK_1.id] = INITIAL_BOOK_1;

          const mergedDebates = Object.assign({}, parsed.debates || {});
          if (!deletedSet.has(INITIAL_DEBATE_1.id)) mergedDebates[INITIAL_DEBATE_1.id] = INITIAL_DEBATE_1;

          const mergedCapsules = Object.assign({}, parsed.capsules || {});
          INITIAL_CAPSULES.forEach(c => {
            if (!deletedSet.has(c.id)) mergedCapsules[c.id] = c;
          });

          const mergedActus = Object.assign({}, parsed.actus || {});
          INITIAL_ACTUS.forEach(a => {
            if (!deletedSet.has(a.id)) mergedActus[a.id] = a;
          });

          // Nettoyage de sécurité si un ID supprimé traînait encore
          deletedSet.forEach(delId => {
            delete mergedBooks[delId];
            delete mergedDebates[delId];
            delete mergedCapsules[delId];
            delete mergedActus[delId];
          });

          appState = {
            ...appState,
            ...parsed,
            books: mergedBooks,
            debates: mergedDebates,
            capsules: mergedCapsules,
            actus: mergedActus,
            completedBooks: parsed.completedBooks || {},
            completedDebates: parsed.completedDebates || {},
            completedCapsules: parsed.completedCapsules || {},
            completedActus: parsed.completedActus || {},
            readingPositions: parsed.readingPositions || {},
            deletedIds: Array.from(deletedSet),
            spacedReviews: parsed.spacedReviews || {},
            favorites: Array.isArray(parsed.favorites) ? parsed.favorites : []
          };
        }

        // Mise à jour automatique de la série quotidienne à l'ouverture
        const today = new Date().toISOString().slice(0, 10);
        if (appState.lastActiveDate !== today) {
          const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          appState.streak = appState.lastActiveDate === yesterday ? (appState.streak || 1) + 1 : 1;
          appState.lastActiveDate = today;
          saveState();
        }
      } catch (err) {
        console.warn('Lecture localStorage:', err);
      }
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      } catch (err) {
        console.warn('Sauvegarde localStorage:', err);
      }
    }

    function getPersonalApiKey() {
      try {
        return (localStorage.getItem(API_KEY_STORAGE) || '').trim();
      } catch {
        return '';
      }
    }

    // =========================================================
    // 6. NAVIGATION ENTRE LES ESPACES (BANDEAU FIXE EN BAS)
    // =========================================================
    function switchSpace(space, keepDetail = false) {
      appState.activeSpace = space;
      if (!keepDetail) returnOriginSpace = null;
	  if (space === 'livre' && !keepDetail) bookOpenMode = false;
      if (space === 'debats' && !keepDetail) debateOpenMode = false;
      if (space === 'actus' && !keepDetail) actuOpenMode = false;
      if (space === 'pieces' && !keepDetail) pieceOpenMode = false;
      saveState();

      ['aujourd-hui', 'livre', 'debats', 'actus', 'pieces', 'archives'].forEach(s => {
        const section = document.getElementById(`space-${s}`);
        const btn = document.getElementById(`nav-space-${s}`);
        if (section) {
          section.classList.toggle('hidden', s !== space);
        }
        if (btn) {
          if (s === space) {
            btn.className = 'flex items-center justify-center py-2.5 px-0.5 rounded-xl text-[11px] sm:text-sm font-bold bg-ambre-500/15 text-amber-800 dark:text-ambre-400 transition truncate';
          } else {
            btn.className = 'flex items-center justify-center py-2.5 px-0.5 rounded-xl text-[11px] sm:text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-papier-900 dark:hover:text-white transition truncate';
          }
        }
      });

      if (space === 'aujourd-hui') renderTodaySpace();
      if (space === 'livre') renderBookSpace();
      if (space === 'debats') renderDebatesSpace();
      if (space === 'actus') renderActusSpace();
      if (space === 'pieces') renderPiecesSpace();
      if (space === 'archives') renderArchivesSpace();
      updateReadingProgress();
	  if (!keepDetail) {
        setTimeout(() => checkAndAutoGenerateIfNeeded(space), 200);
      }
    }

    function pickRandomUnreadCapsuleId() {
      const unread = Object.values(appState.capsules).filter(c => !appState.completedCapsules?.[c.id]);
      if (unread.length === 0) return null;
      return unread[Math.floor(Math.random() * unread.length)].id;
    }

    function rerollTodayUnreadCapsule() {
      const unread = Object.values(appState.capsules).filter(c => !appState.completedCapsules?.[c.id]);
      if (unread.length <= 1) {
        showToast("Un seul épisode Culture non lu restant.");
        return;
      }
      const others = unread.filter(c => c.id !== appState.todayUnreadCapsuleId);
      appState.todayUnreadCapsuleId = others[Math.floor(Math.random() * others.length)].id;
      saveState();
      renderTodaySpace();
    }

    function getLatestUnreadBook() {
      const books = Object.values(appState.books);
      const unread = books.filter(b => !appState.completedBooks[b.id]);
      return unread.length > 0 ? unread[unread.length - 1] : books[books.length - 1] || INITIAL_BOOK_1;
    }

    function getLatestUnreadDebate() {
      const debates = Object.values(appState.debates);
      const unread = debates.filter(d => !appState.completedDebates?.[d.id]);
      return unread.length > 0 ? unread[unread.length - 1] : debates[debates.length - 1] || INITIAL_DEBATE_1;
    }

    function renderTodaySpace() {
      const unreadBooks = Object.values(appState.books).filter(b => !appState.completedBooks?.[b.id]);
      const nextBook = unreadBooks.length > 0 ? unreadBooks[unreadBooks.length - 1] : null;

      const unreadDebates = Object.values(appState.debates).filter(d => !appState.completedDebates?.[d.id]);
      const nextDebate = unreadDebates.length > 0 ? unreadDebates[unreadDebates.length - 1] : null;

      const unreadActus = Object.values(appState.actus).filter(a => !appState.completedActus?.[a.id]);
      const nextActu = unreadActus.length > 0 ? unreadActus[unreadActus.length - 1] : null;

      const unreadCaps = Object.values(appState.capsules).filter(c => !appState.completedCapsules?.[c.id]);
      if (unreadCaps.length === 0) {
        appState.todayUnreadCapsuleId = null;
      } else if (
        !appState.todayUnreadCapsuleId ||
        !appState.capsules[appState.todayUnreadCapsuleId] ||
        appState.completedCapsules?.[appState.todayUnreadCapsuleId]
      ) {
        appState.todayUnreadCapsuleId = pickRandomUnreadCapsuleId();
        saveState();
      }
      const nextCap = appState.todayUnreadCapsuleId ? appState.capsules[appState.todayUnreadCapsuleId] : null;
      const rub = nextCap ? (RUBRIQUES_META.find(r => r.id === nextCap.rubriqueId) || RUBRIQUES_META[0]) : null;

      const rerollBtn = document.querySelector('#space-aujourd-hui button[onclick="rerollTodayUnreadCapsule()"]');
      if (rerollBtn) {
        rerollBtn.classList.toggle('hidden', unreadCaps.length <= 1);
      }

      const cards = [];

      // 1. Carte Révision Espacée (J+7 / J+30) si arrivée à échéance
      const dueReview = typeof getDueSpacedReview === 'function' ? getDueSpacedReview() : null;
      if (dueReview || (typeof activeSpacedReviewResult !== 'undefined' && activeSpacedReviewResult)) {
        if (activeSpacedReviewResult) {
          cards.push(`
            <div class="p-5 sm:p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-ambre-500/50 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-ambre-400">🧠 Résultat du Rappel Mémoire</span>
                <button type="button" onclick="dismissSpacedReviewResult()" class="px-3 py-1 rounded-lg text-xs font-bold bg-papier-200 dark:bg-noir-800">Fermer</button>
              </div>
              ${renderQuizFeedbackBox(activeSpacedReviewResult.rev, activeSpacedReviewResult.sampleAnswer)}
            </div>
          `);
        } else if (dueReview) {
          const stageDays = SPACED_INTERVALS_DAYS[dueReview.entry.stage] || 7;
          cards.push(`
            <div class="p-5 sm:p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-ambre-500/50 space-y-3">
              <div class="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-ambre-400">
                🧠 Révision espacée (J+${stageDays}) • ${escapeHtml(dueReview.item.title)}
              </div>
              <p class="font-bold text-sm sm:text-base text-papier-900 dark:text-white leading-snug">
                ${escapeHtml(dueReview.questionObj.question)}
              </p>
              <textarea id="spaced-review-input" rows="2" placeholder="Répondez de mémoire en une phrase..." class="w-full p-3 rounded-xl bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-700 text-xs sm:text-sm focus:outline-none focus:border-ambre-500"></textarea>
              <div class="flex justify-end">
                <button type="button" id="spaced-review-btn" onclick="submitSpacedReviewAnswer()" class="px-4 py-2 rounded-xl text-xs font-bold bg-ambre-500 hover:bg-ambre-400 text-noir-950 transition">
                  Vérifier mon souvenir
                </button>
              </div>
            </div>
          `);
        }
      }

      // 2. Prochain Livre non lu
      if (nextBook) {
        const restCount = unreadBooks.length > 1 ? ` • ${unreadBooks.length} à lire` : '';
        cards.push(`
          <button type="button" onclick="openBookDetail('${nextBook.id}')" class="w-full text-left p-5 sm:p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 hover:border-ambre-500 transition space-y-2 block">
            <div class="flex items-center justify-between gap-2">
              <span class="truncate text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-ambre-400">
  ${escapeHtml(formatCategoryLabel(nextBook.category || 'Livre', '📚'))}${restCount}
</span>
              <div class="flex items-center gap-2 text-xs shrink-0">
                ${typeof getReadingProgressBadgeHtml === 'function' ? getReadingProgressBadgeHtml('book', nextBook.id) : ''}
                <span class="text-slate-500 dark:text-slate-400 whitespace-nowrap">${formatShortMin(nextBook.readTime, 12)}</span>
              </div>
            </div>
            <h3 class="font-display text-xl font-bold text-papier-900 dark:text-white">${escapeHtml(nextBook.title)}</h3>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(nextBook.hook || '')}</p>
          </button>
        `);
      }

      // 3. Prochain Débat non lu
      if (nextDebate) {
        const restCount = unreadDebates.length > 1 ? ` • ${unreadDebates.length} à lire` : '';
        cards.push(`
          <button type="button" onclick="openDebateDetail('${nextDebate.id}')" class="w-full text-left p-5 sm:p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 hover:border-ambre-500 transition space-y-2 block">
            <div class="flex items-center justify-between gap-2">
              <span class="truncate text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
  ${escapeHtml(formatCategoryLabel(nextDebate.category || 'Débat', '⚖️'))}${restCount}
</span>
              <div class="flex items-center gap-2 text-xs shrink-0">
                ${typeof getReadingProgressBadgeHtml === 'function' ? getReadingProgressBadgeHtml('debate', nextDebate.id) : ''}
                <span class="text-slate-500 dark:text-slate-400 whitespace-nowrap">${formatShortMin(nextDebate.readTime, 6)}</span>
              </div>
            </div>
            <h3 class="font-display text-xl font-bold text-papier-900 dark:text-white">${escapeHtml(nextDebate.title)}</h3>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(nextDebate.context || '')}</p>
          </button>
        `);
      }

      // 4. Prochaine Actualité non lue
      if (nextActu) {
        const restCount = unreadActus.length > 1 ? ` • ${unreadActus.length} non lues` : '';
        cards.push(`
          <button type="button" onclick="openActuDetail('${nextActu.id}')" class="w-full text-left p-5 sm:p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 hover:border-ambre-500 transition space-y-2 block">
            <div class="flex items-center justify-between gap-2">
              <span class="truncate text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
  ${escapeHtml(formatCategoryLabel(nextActu.categoryLabel || 'Actualité', '📰'))}${restCount}
</span>
              <div class="flex items-center gap-2 text-xs shrink-0">
                ${typeof getReadingProgressBadgeHtml === 'function' ? getReadingProgressBadgeHtml('actu', nextActu.id) : ''}
                <span class="text-slate-500 dark:text-slate-400 whitespace-nowrap">${formatShortMin(nextActu.readTime, 4)}</span>
              </div>
            </div>
            <h3 class="font-display text-xl font-bold text-papier-900 dark:text-white">${escapeHtml(nextActu.title)}</h3>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(nextActu.subtitle || '')}</p>
          </button>
        `);
      }

      // 5. Prochaine Capsule Culture non lue
      if (nextCap && rub) {
        const restCount = unreadCaps.length > 1 ? ` • ${unreadCaps.length} non lues` : '';
        cards.push(`
          <button type="button" onclick="openCapsuleFromToday('${nextCap.id}')" class="w-full text-left p-5 sm:p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 hover:border-ambre-500 transition space-y-2 block">
            <div class="flex items-center justify-between gap-2">
              <span class="truncate text-[11px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
  ${rub.icon} ${escapeHtml(rub.shortTitle)}${restCount}
</span>
              <div class="flex items-center gap-2 text-xs shrink-0">
                ${typeof getReadingProgressBadgeHtml === 'function' ? getReadingProgressBadgeHtml('capsule', nextCap.id) : ''}
                <span class="text-slate-500 dark:text-slate-400 whitespace-nowrap">${formatShortMin(nextCap.readTime, 4)}</span>
              </div>
            </div>
            <h3 class="font-display text-xl font-bold text-papier-900 dark:text-white">${escapeHtml(nextCap.title)}</h3>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(nextCap.subtitle || '')}</p>
          </button>
        `);
      }

      if (cards.length === 0) {
        cards.push(`
          <div class="p-8 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 text-center space-y-3">
            <div class="font-display text-xl font-bold text-papier-900 dark:text-white">Vous êtes à jour !</div>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              Toutes vos lectures du moment sont terminées et classées dans vos Archives.
            </p>
          </div>
        `);
      }

      document.getElementById('today-cards-list').innerHTML = cards.join('');
    }
	
    function openLatestUnreadBook() {
      const target = getLatestUnreadBook();
      openBookDetail(target.id);
    }

    function openCapsuleFromToday(capId) {
      openCapsuleDetail(capId);
    }

	function applyTheme() {
      appState.theme = 'light';
      document.documentElement.classList.remove('dark');
      const metaTheme = document.getElementById('meta-theme-color');
      if (metaTheme) {
        metaTheme.setAttribute('content', '#fdfbf7');
      }
    }

    function toggleTheme() {
      applyTheme();
    }

    function applyFontSize() {
      const idx = Math.min(Math.max((appState.fontSizeStep || 0) + 1, 0), FONT_SIZES_REM.length - 1);
      const size = FONT_SIZES_REM[idx];
      document.querySelectorAll('.adjustable-prose').forEach(el => {
        el.style.fontSize = size;
      });
    }

    function changeFontSize(delta) {
      const next = Math.min(Math.max((appState.fontSizeStep || 0) + delta, -1), 3);
      appState.fontSizeStep = next;
      applyFontSize();
      saveState();
    }

    function isCurrentlyReadingArticle() {
      if (appState.activeSpace === 'livre') {
        return bookOpenMode && appState.bookSubView === 'read';
      }
      if (appState.activeSpace === 'debats') {
        return debateOpenMode && appState.debateSubView === 'read';
      }
      if (appState.activeSpace === 'pieces') {
        return pieceOpenMode;
      }
      if (appState.activeSpace === 'actus') {
        return actuOpenMode;
      }
      return false; // Masquée dans Aujourd'hui, Archives, listes et Quiz
    }
// =========================================================
    // REPRISE AUTOMATIQUE DE POSITION DE LECTURE
    // =========================================================
    let isRestoringScroll = false;
    let scrollSaveTimer = null;

    function getActiveReadingKey() {
      if (!isCurrentlyReadingArticle()) return null;
      if (appState.activeSpace === 'livre') return `book:${appState.currentBookId}`;
      if (appState.activeSpace === 'debats') return `debate:${appState.currentDebateId}`;
      if (appState.activeSpace === 'pieces') return `capsule:${appState.currentCapsuleId}`;
      if (appState.activeSpace === 'actus') return `actu:${appState.currentActuId}`;
      return null;
    }

    function saveCurrentReadingPosition() {
      if (isRestoringScroll) return;
      const key = getActiveReadingKey();
      if (!key) return;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 120) return;
      const ratio = (window.scrollY || document.documentElement.scrollTop) / docHeight;
      if (!appState.readingPositions) appState.readingPositions = {};

      if (ratio > 0.04 && ratio < 0.94) {
        appState.readingPositions[key] = Number(ratio.toFixed(4));
      } else if (ratio >= 0.94) {
        delete appState.readingPositions[key]; // Lecture arrivée au bout : on repartira d'en haut la prochaine fois
      }
      saveState();
    }

    function restoreReadingPositionOrTop(type, id) {
      const key = `${type}:${id}`;
      const savedRatio = appState.readingPositions?.[key];
      if (savedRatio && savedRatio > 0.04) {
        isRestoringScroll = true;
        requestAnimationFrame(() => {
          setTimeout(() => {
            const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            if (docHeight > 120) {
              window.scrollTo({ top: Math.round(docHeight * savedRatio), behavior: 'smooth' });
              showToast(`Reprise de votre lecture à ${Math.round(savedRatio * 100)} %`);
            }
            setTimeout(() => { isRestoringScroll = false; }, 450);
          }, 60);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    function getReadingProgressBadgeHtml(type, id) {
      const ratio = appState.readingPositions?.[`${type}:${id}`];
      if (!ratio || ratio <= 0.04) return '';
      return `<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-ambre-500/20 text-amber-800 dark:text-ambre-300">Reprendre (${Math.round(ratio * 100)} %)</span>`;
    }

    // =========================================================
    // RÉVISION ESPACÉE (J+7, J+30, J+90) DANS AUJOURD'HUI
    // =========================================================
    const SPACED_INTERVALS_DAYS = [7, 30, 90];
    let activeSpacedReviewResult = null;

    function scheduleSpacedReview(type, id) {
      if (!appState.spacedReviews) appState.spacedReviews = {};
      const key = `${type}:${id}`;
      if (!appState.spacedReviews[key]) {
        appState.spacedReviews[key] = {
          type,
          id,
          stage: 0,
          nextReviewTs: Date.now() + SPACED_INTERVALS_DAYS[0] * 86400000
        };
      }
    }

    function getDueSpacedReview() {
      const now = Date.now();
      const entries = Object.values(appState.spacedReviews || {});
      for (const entry of entries) {
        if (entry.nextReviewTs <= now) {
          const item = entry.type === 'book' ? appState.books[entry.id] : appState.debates[entry.id];
          if (!item) continue;
          const openQs = entry.type === 'book' ? getBookOpenQuestions(item) : (item.quiz?.openQuestions || []);
          if (!openQs.length) continue;
          const qIdx = entry.stage % openQs.length;
          return { entry, item, questionObj: openQs[qIdx] };
        }
      }
      return null;
    }

    async function submitSpacedReviewAnswer() {
      const due = getDueSpacedReview();
      if (!due) return;
      const input = document.getElementById('spaced-review-input');
      const userAns = (input?.value || '').trim();
      if (userAns.length < 4) {
        showToast('Écrivez une courte phrase avant de valider.', 'error');
        return;
      }

      const btn = document.getElementById('spaced-review-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Vérification...'; }

      let rev = null;
      if (getPersonalApiKey() || apiKey) {
        try {
          const res = await evaluateOpenAnswersGemini(due.item.title, [due.questionObj], [userAns]);
          rev = res?.[0] || null;
        } catch {
          rev = null;
        }
      }
      if (!rev) {
        rev = evaluateAnswerLocally(userAns, due.questionObj.sampleAnswer);
      }

      activeSpacedReviewResult = { rev, sampleAnswer: due.questionObj.sampleAnswer, userAns };

      const key = `${due.entry.type}:${due.entry.id}`;
      if (rev.isCorrect) {
        const nextStage = due.entry.stage + 1;
        if (nextStage >= SPACED_INTERVALS_DAYS.length) {
          delete appState.spacedReviews[key];
          showToast('Ancrage à long terme terminé pour ce dossier !', 'success');
        } else {
          appState.spacedReviews[key].stage = nextStage;
          appState.spacedReviews[key].nextReviewTs = Date.now() + SPACED_INTERVALS_DAYS[nextStage] * 86400000;
          showToast(`Bien retenu ! Prochain rappel dans ${SPACED_INTERVALS_DAYS[nextStage]} jours.`, 'success');
        }
        saveState();
      } else {
        // En cas d'oubli, on reprogramme à demain pour consolider
        appState.spacedReviews[key].nextReviewTs = Date.now() + 86400000;
        saveState();
      }

      renderTodaySpace();
    }

    function dismissSpacedReviewResult() {
      activeSpacedReviewResult = null;
      renderTodaySpace();
    }

    // =========================================================
    // SUPPRESSION PROPRE D'UN CONTENU (LIVRE, DÉBAT, CULTURE, ACTU)
    // =========================================================
    let pendingDeleteTarget = null; // { type, id, title }

    function requestDeleteItem(event, type, id) {
      if (event) event.stopPropagation();
      const mapByType = {
        book: appState.books,
        debate: appState.debates,
        capsule: appState.capsules,
        actu: appState.actus
      };
      const item = mapByType[type]?.[id];
      if (!item) return;

      pendingDeleteTarget = { type, id, title: item.title };
      const txtEl = document.getElementById('delete-confirm-text');
      if (txtEl) {
        txtEl.textContent = `Voulez-vous supprimer définitivement « ${item.title} » de votre bibliothèque ?`;
      }
      document.getElementById('delete-confirm-modal')?.classList.remove('hidden');
    }

    function closeDeleteModal() {
      pendingDeleteTarget = null;
      document.getElementById('delete-confirm-modal')?.classList.add('hidden');
    }

    function confirmDeleteItem() {
      if (!pendingDeleteTarget) return;
      const { type, id } = pendingDeleteTarget;

      if (!Array.isArray(appState.deletedIds)) appState.deletedIds = [];
      if (!appState.deletedIds.includes(id)) appState.deletedIds.push(id);

      if (type === 'book') {
        delete appState.books[id];
        delete appState.completedBooks?.[id];
        if (appState.currentBookId === id) {
          appState.currentBookId = Object.keys(appState.books)[0] || '';
          bookOpenMode = false;
        }
      } else if (type === 'debate') {
        delete appState.debates[id];
        delete appState.completedDebates?.[id];
        if (appState.currentDebateId === id) {
          appState.currentDebateId = Object.keys(appState.debates)[0] || '';
          debateOpenMode = false;
        }
      } else if (type === 'capsule') {
        delete appState.capsules[id];
        delete appState.completedCapsules?.[id];
        if (appState.todayUnreadCapsuleId === id) appState.todayUnreadCapsuleId = null;
        if (appState.currentCapsuleId === id) {
          appState.currentCapsuleId = Object.keys(appState.capsules)[0] || '';
          pieceOpenMode = false;
        }
      } else if (type === 'actu') {
        delete appState.actus[id];
        delete appState.completedActus?.[id];
        if (appState.currentActuId === id) {
          appState.currentActuId = Object.keys(appState.actus)[0] || '';
          actuOpenMode = false;
        }
      }

      delete appState.readingPositions?.[`${type}:${id}`];
      delete appState.spacedReviews?.[`${type}:${id}`];
      appState.favorites = (appState.favorites || []).filter(f => !(f.type === type && f.id === id));

      closeDeleteModal();
      saveState();
      updateGlobalBadges();
      switchSpace(appState.activeSpace);
      showToast('Dossier supprimé.', 'info');
    }
	
    function updateReadingProgress() {
      const container = document.getElementById('reading-progress-container');
      const bar = document.getElementById('reading-progress-bar');
      if (!container || !bar) return;

      if (!isCurrentlyReadingArticle()) {
        container.classList.add('hidden');
        bar.style.width = '0%';
        return;
      }

      container.classList.remove('hidden');
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = `${pct}%`;
    }

    window.addEventListener('scroll', updateReadingProgress, { passive: true });
	window.addEventListener('scroll', () => {
      clearTimeout(scrollSaveTimer);
      scrollSaveTimer = setTimeout(saveCurrentReadingPosition, 250);
    }, { passive: true });
    window.addEventListener('resize', updateReadingProgress, { passive: true });

    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toast = document.createElement('div');
      const colorClasses =
        type === 'error'
          ? 'bg-rose-950/95 border-rose-500/60 text-rose-100'
          : type === 'success'
          ? 'bg-emerald-950/95 border-emerald-500/60 text-emerald-100'
          : 'bg-noir-900/95 border-ambre-500/50 text-slate-100';

      toast.className = `pointer-events-auto px-4 py-3 rounded-2xl border shadow-2xl text-xs sm:text-sm font-medium backdrop-blur-md transition-all duration-300 flex items-center gap-2.5 ${colorClasses}`;
      const icon = type === 'error' ? '⚠️' : type === 'success' ? '✓' : '🕵️';
      toast.innerHTML = `<span class="font-bold">${icon}</span><span>${escapeHtml(message)}</span>`;

      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        setTimeout(() => toast.remove(), 280);
      }, 3400);
    }

    function updateGlobalBadges() {
      const streakEl = document.getElementById('streak-count');
      if (streakEl) streakEl.textContent = appState.streak || 1;

      const hasKey = Boolean(getPersonalApiKey());
      const dot = document.getElementById('api-status-dot');
      if (dot) {
        dot.className = hasKey
          ? 'w-2 h-2 rounded-full bg-ambre-400'
          : 'w-2 h-2 rounded-full bg-emerald-500';
      }

      const modalBadge = document.getElementById('modal-key-badge');
      if (modalBadge) {
        modalBadge.textContent = hasKey ? 'Clé personnelle active' : 'Mode intégré actif';
      }

      const totalCompleted =
        Object.keys(appState.completedBooks || {}).length +
        Object.keys(appState.completedDebates || {}).length +
        Object.keys(appState.completedCapsules || {}).length +
        Object.keys(appState.completedActus || {}).length;
      const archBadge = document.getElementById('nav-archives-badge');
      if (archBadge) {
        archBadge.textContent = totalCompleted;
      }
    }

    // =========================================================
    // 7. ESPACE 1 : LIVRES (SYNTHÈSE UNIQUE & QUIZ 3 QUESTIONS OUVERTES)
    // =========================================================
    function toggleBookGenPanel() {
      const panel = document.getElementById('book-gen-panel');
      if (panel) panel.classList.toggle('hidden');
    }

    function openBookDetail(bookId) {
      if (!appState.books[bookId]) return;
      returnOriginSpace = appState.activeSpace;
      if (appState.currentBookId !== bookId) {
        bookQuizDone = false;
        bookQuizReviews = [];
      }
      appState.currentBookId = bookId;
      appState.bookSubView = 'read';
      bookOpenMode = true;
      saveState();
      switchSpace('livre', true);
      syncBackButtonsLabels('livre');
      restoreReadingPositionOrTop('book', bookId);
    }

    function closeBookDetail() {
      navigateBackFromDetail('livre', () => { bookOpenMode = false; }, renderBookSpace);
    }

    function switchBookSubView(subView) {
      appState.bookSubView = subView === 'quiz' ? 'quiz' : 'read';
      saveState();
      renderBookSpace();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function getBookUnifiedSummary(book) {
      if (Array.isArray(book.finalSummary) && book.finalSummary.length > 0) {
        return book.finalSummary;
      }
      // Rétrocompatibilité automatique avec d'éventuels anciens livres générés dans localStorage
      const combined = [
        ...(Array.isArray(book.mainIdeas) ? book.mainIdeas : []),
        ...(Array.isArray(book.goldenRules) ? book.goldenRules : [])
      ];
      return combined.slice(0, 6);
    }

    function getBookOpenQuestions(book) {
      const openQs = Array.isArray(book.quiz?.openQuestions) ? [...book.quiz.openQuestions] : [];
      // Si un ancien livre sauvegardé n'avait que 2 questions ouvertes, on convertit un ancien QCM en 3e question ouverte
      if (openQs.length < 3 && Array.isArray(book.quiz?.mcqs) && book.quiz.mcqs.length > 0) {
        const extraMcq = book.quiz.mcqs[0];
        const rightOpt = extraMcq.options?.[extraMcq.correctIndex] || '';
        openQs.push({
          question: extraMcq.question,
          sampleAnswer: [rightOpt, extraMcq.explanation].filter(Boolean).join(' — ')
        });
      }
      return openQs.slice(0, 3);
    }
	
	function formatCategoryLabel(rawLabel, fallbackIcon = '📌') {
      const clean = String(rawLabel || '').trim();
      if (!clean) return fallbackIcon;

      // Si le libellé commence déjà par un emoji (ex: Actus "🔬 Mathématiques & IA"), on le garde tel quel
      if (/^[\p{Emoji_Presentation}\p{Extended_Pictographic}]/u.test(clean)) {
        return clean;
      }

      const norm = clean
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

      const rules = [
        { kw: ['negociation', 'communication', 'persuasion', 'eloquence'], icon: '🤝' },
        { kw: ['ia ', 'ia,', 'intelligence artificielle', 'robot', 'algorithme'], icon: '🤖' },
        { kw: ['numerique', 'reseaux', 'ecran', 'smartphone', 'internet', 'cyber'], icon: '📱' },
        { kw: ['psychologie', 'biais', 'habitude', 'cerveau', 'mental', 'emotion'], icon: '🧠' },
        { kw: ['ecologie', 'climat', 'energie', 'environnement', 'transports', 'planete'], icon: '🌱' },
        { kw: ['economie', 'finance', 'business', 'argent', 'fiscalite', 'pouvoir d\'achat'], icon: '💰' },
        { kw: ['sante', 'sommeil', 'bien-etre', 'medecine', 'addiction', 'corps'], icon: '🩺' },
        { kw: ['productivite', 'organisation', 'efficacite', 'methode'], icon: '⚡' },
        { kw: ['geopolitique', 'monde', 'souverainete', 'diplomatie', 'international'], icon: '🌍' },
        { kw: ['histoire', 'archive', 'guerre', 'antiquite', 'secret'], icon: '🏛️' },
        { kw: ['science', 'physique', 'espace', 'biologie', 'chimie'], icon: '🔬' },
        { kw: ['math', 'demographie', 'statistique', 'chiffre', 'donnees'], icon: '📊' },
        { kw: ['art', 'oeuvre', 'peinture', 'culture', 'cinema', 'litterature'], icon: '🖼️' },
        { kw: ['mot', 'langue', 'etymologie', 'expression'], icon: '✒️' },
        { kw: ['paradoxe', 'philosophie', 'ethique', 'justice', 'droit'], icon: '⚖️' },
        { kw: ['societe', 'education', 'ecole', 'famille', 'social', 'travail'], icon: '👥' }
      ];

      for (const rule of rules) {
        if (rule.kw.some(k => norm.includes(k))) {
          return `${rule.icon} ${clean}`;
        }
      }

      return `${fallbackIcon} ${clean}`;
    }
	
	function formatShortMin(readTimeStr, fallback = 4) {
      const match = String(readTimeStr || '').match(/(\d+)/);
      return `⏱️ ${match ? match[1] : fallback} min`;
    }

    function renderBookSpace() {
      const listView = document.getElementById('books-list-view');
      const detailView = document.getElementById('book-detail-view');
      if (!listView || !detailView) return;

      const allBooks = Object.values(appState.books);
      const unreadBooks = allBooks.filter(b => !appState.completedBooks?.[b.id]);
      const bookPool = unreadBooks.length > 0 ? unreadBooks : allBooks;

      if (!bookOpenMode) {
        detailView.classList.add('hidden');
        listView.classList.remove('hidden');

        const cardsList = document.getElementById('books-cards-list');
        if (cardsList) {
          if (unreadBooks.length === 0) {
            cardsList.innerHTML = `
              <div class="p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 text-center space-y-3">
                <p class="text-sm text-slate-600 dark:text-slate-300">Tous vos livres actuels sont lus et classés dans Archives.</p>
                <button type="button" onclick="toggleBookGenPanel()" class="px-4 py-2 rounded-xl text-xs font-bold bg-ambre-500 hover:bg-ambre-400 text-noir-950 transition">
                  + Générer un nouveau livre
                </button>
              </div>
            `;
          } else {
            cardsList.innerHTML = bookPool.map(b => `
         <div onclick="openBookDetail('${b.id}')" class="cursor-pointer w-full text-left p-5 sm:p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 hover:border-ambre-500 transition space-y-2.5">
           <div class="flex items-center justify-between gap-2 text-xs">
             <span class="font-bold text-amber-700 dark:text-ambre-400">${escapeHtml(formatCategoryLabel(b.category || 'Non-fiction', '📚'))}</span>
             <div class="flex items-center gap-2">
               ${getReadingProgressBadgeHtml('book', b.id)}
               <span class="text-slate-500 dark:text-slate-400 whitespace-nowrap">${formatShortMin(b.readTime, 12)}</span>
               <button type="button" onclick="requestDeleteItem(event, 'book', '${b.id}')" title="Supprimer" class="px-2 py-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition">🗑️</button>
             </div>
           </div>
           <h3 class="font-display font-bold text-lg sm:text-xl text-papier-900 dark:text-white leading-snug">${escapeHtml(b.title)}</h3>
           <p class="text-xs font-medium text-slate-500 dark:text-slate-400">${escapeHtml(b.author || '')}</p>
           <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(b.hook || '')}</p>
         </div>
       `).join('');
          }
        }
        updateReadingProgress();
        return;
      }

      listView.classList.add('hidden');
      detailView.classList.remove('hidden');

      const book =
        (appState.currentBookId && appState.books[appState.currentBookId])
          ? appState.books[appState.currentBookId]
          : getLatestUnreadBook();
      appState.currentBookId = book.id;

      const isQuiz = appState.bookSubView === 'quiz';
      const btnRead = document.getElementById('btn-book-sub-read');
      const btnQuiz = document.getElementById('btn-book-sub-quiz');
      if (btnRead && btnQuiz) {
        btnRead.className = !isQuiz
          ? 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-ambre-500 text-noir-950 transition'
          : 'px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 transition';
        btnQuiz.className = isQuiz
          ? 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-ambre-500 text-noir-950 transition'
          : 'px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 transition';
      }

      document.getElementById('book-read-view').classList.toggle('hidden', isQuiz);
      document.getElementById('book-quiz-view').classList.toggle('hidden', !isQuiz);

      const catEl = document.getElementById('book-category-badge');
	  if (catEl) catEl.textContent = formatCategoryLabel(book.category || 'Non-fiction', '📚');
      document.getElementById('book-read-time').textContent = formatShortMin(book.readTime, 12);

      document.getElementById('book-title').textContent = book.title;
      document.getElementById('book-author').textContent = book.author || '';
      document.getElementById('book-hook').textContent = book.hook || '';
      document.getElementById('book-content').innerHTML = book.contentHtml || '';

      const summaryEl = document.getElementById('book-final-summary');
      if (summaryEl) {
        const summaryItems = getBookUnifiedSummary(book);
        summaryEl.innerHTML = summaryItems.map(item => `
          <li class="flex items-start gap-2.5 leading-relaxed">
            <span class="text-ambre-500 font-bold shrink-0">▸</span>
            <div>${item}</div>
          </li>
        `).join('');
      }

      updateFavoriteButtonUI('book', book.id, 'fav-book-btn');
      renderBookQuiz(book);
      applyFontSize();
      updateReadingProgress();
    }

let bookQuizReviews = [];
    let debateQuizReviews = [];

    function evaluateAnswerLocally(userAnswer, sampleAnswer) {
      const normalize = s => String(s || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9\s]/g, ' ');
      const stopWords = new Set([
        'dans', 'avec', 'pour', 'contre', 'plus', 'moins', 'cette', 'sont', 'etre', 'avoir',
        'faire', 'comme', 'sans', 'tout', 'tous', 'leur', 'leurs', 'mais', 'donc', 'parce',
        'cela', 'celui', 'elle', 'elles', 'nous', 'vous', 'meme', 'bien', 'tres', 'entre', 'autre'
      ]);

      const userWords = normalize(userAnswer).split(/\s+/).filter(w => w.length >= 4 && !stopWords.has(w));
      const sampleWords = [...new Set(normalize(sampleAnswer).split(/\s+/).filter(w => w.length >= 4 && !stopWords.has(w)))];

      if (userWords.length < 3) {
        return {
          isCorrect: false,
          verdict: 'Réponse trop courte',
          feedback: 'Votre réponse est trop brève pour valider cette idée.'
        };
      }

      let matches = 0;
      sampleWords.forEach(sw => {
        const stem = sw.slice(0, 5);
        if (userWords.some(uw => uw.slice(0, 5) === stem)) matches++;
      });

      const minNeeded = Math.max(2, Math.min(4, Math.ceil(sampleWords.length * 0.2)));
      if (matches >= minNeeded) {
        return {
          isCorrect: true,
          verdict: 'Bonne réponse',
          feedback: 'Vous avez bien restitué l’idée essentielle avec vos propres mots.'
        };
      }
      return {
        isCorrect: false,
        verdict: 'Réponse incorrecte ou incomplète',
        feedback: 'Il manque les éléments clés du raisonnement pour valider cette question.'
      };
    }

    function renderQuizFeedbackBox(rev, sampleAnswer) {
      if (!rev) return '';
      if (rev.isCorrect) {
        return `
          <div class="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs sm:text-sm space-y-1">
            <div class="font-bold text-emerald-700 dark:text-emerald-400">✓ ${escapeHtml(rev.verdict || 'Bonne réponse')}</div>
            <p class="text-papier-800 dark:text-slate-200 leading-relaxed">${escapeHtml(rev.feedback || '')}</p>
          </div>
        `;
      }
      return `
        <div class="p-4 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs sm:text-sm space-y-2">
          <div class="font-bold text-rose-700 dark:text-rose-400">✗ ${escapeHtml(rev.verdict || 'Réponse incorrecte ou incomplète')}</div>
          <p class="text-papier-800 dark:text-slate-200 leading-relaxed">${escapeHtml(rev.feedback || '')}</p>
          <div class="pt-2 border-t border-rose-500/25">
            <span class="font-bold text-amber-800 dark:text-ambre-400">Réponse attendue :</span>
            <p class="text-papier-800 dark:text-slate-200 leading-relaxed mt-0.5">${escapeHtml(sampleAnswer || '')}</p>
          </div>
        </div>
      `;
    }

    function renderBookQuiz(book) {
      const openQs = getBookOpenQuestions(book);
      const openContainer = document.getElementById('book-open-container');
      if (!openContainer) return;

      openContainer.innerHTML = openQs.map((oq, idx) => {
        const existingVal = document.getElementById(`open-q-input-${idx}`)?.value || '';
        const rev = bookQuizDone ? bookQuizReviews[idx] : null;
        return `
          <div class="p-5 rounded-2xl bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-800 space-y-3">
            <label for="open-q-input-${idx}" class="block font-bold text-sm sm:text-base text-papier-900 dark:text-white leading-relaxed">
              Question ${idx + 1} : ${escapeHtml(oq.question)}
            </label>
            <textarea id="open-q-input-${idx}" rows="3" placeholder="Écrivez votre réponse avec vos propres mots..." class="w-full p-3.5 rounded-xl bg-white dark:bg-noir-900 border border-papier-200 dark:border-noir-700 text-xs sm:text-sm focus:outline-none focus:border-ambre-500">${escapeHtml(existingVal)}</textarea>
            <div id="open-q-feedback-${idx}">${rev ? renderQuizFeedbackBox(rev, oq.sampleAnswer) : ''}</div>
          </div>
        `;
      }).join('');
    }

    async function submitBookQuiz() {
      const book = appState.books[appState.currentBookId] || INITIAL_BOOK_1;
      const openQs = getBookOpenQuestions(book);
      const openAnswers = openQs.map((_, idx) => (document.getElementById(`open-q-input-${idx}`)?.value || '').trim());

      if (openAnswers.some(a => a.length < 3)) {
        showToast(`Répondez aux ${openQs.length} questions avant de valider.`, 'error');
        return;
      }

      const submitBtn = document.getElementById('submit-book-quiz-btn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Vérification de vos réponses...';
      }

      let reviews = null;
      if (getPersonalApiKey() || apiKey) {
        try {
          reviews = await evaluateOpenAnswersGemini(book.title, openQs, openAnswers);
        } catch {
          reviews = null;
        }
      }

      if (!Array.isArray(reviews) || reviews.length < openQs.length) {
        reviews = openQs.map((oq, idx) => evaluateAnswerLocally(openAnswers[idx], oq.sampleAnswer));
      }

      bookQuizReviews = reviews;
      bookQuizDone = true;
      renderBookQuiz(book);

      openAnswers.forEach((val, idx) => {
        const el = document.getElementById(`open-q-input-${idx}`);
        if (el) el.value = val;
      });

      const correctCount = reviews.filter(r => r?.isCorrect).length;
      const banner = document.getElementById('book-quiz-result-banner');
      if (banner) {
        banner.classList.remove('hidden');
        if (correctCount === openQs.length) {
          banner.className = 'p-5 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-sm';
          banner.innerHTML = `<strong>Sans-faute (${correctCount} / ${openQs.length}) !</strong> — Toutes vos réponses sont justes. Ce livre est classé dans vos Archives.`;
        } else {
          banner.className = 'p-5 rounded-2xl bg-ambre-500/15 border border-ambre-500/40 text-sm';
          banner.innerHTML = `<strong>Résultat : ${correctCount} / ${openQs.length} bonne(s) réponse(s).</strong> — Consultez la réponse attendue sous les questions à revoir (vous pouvez corriger et revalider).`;
        }
      }

      if (correctCount === openQs.length) {
        appState.completedBooks[book.id] = {
          id: book.id,
          title: book.title,
          score: correctCount,
          total: openQs.length,
          date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
        };
		scheduleSpacedReview('book', book.id);
        saveState();
        updateGlobalBadges();
        showToast(`Bravo, ${correctCount}/${openQs.length} ! Livre classé dans Archives.`, 'success');
      } else {
        showToast(`${correctCount}/${openQs.length} bonne(s) réponse(s).`, 'info');
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Valider mes réponses';
      }
    }

    function resetBookQuiz() {
      bookQuizDone = false;
      bookQuizReviews = [];
      const banner = document.getElementById('book-quiz-result-banner');
      if (banner) banner.classList.add('hidden');
      const book = appState.books[appState.currentBookId] || INITIAL_BOOK_1;
      getBookOpenQuestions(book).forEach((_, idx) => {
        const el = document.getElementById(`open-q-input-${idx}`);
        if (el) el.value = '';
      });
      renderBookQuiz(book);
    }

    // =========================================================
    // 7A-BIS. ESPACE DÉBATS : 3 POUR / 3 CONTRE & QUIZ 2 QUESTIONS
    // =========================================================
    function toggleDebateGenPanel() {
      const panel = document.getElementById('debate-gen-panel');
      if (panel) panel.classList.toggle('hidden');
    }

    function openDebateDetail(debateId) {
      if (!appState.debates[debateId]) return;
      returnOriginSpace = appState.activeSpace;
      if (appState.currentDebateId !== debateId) {
        debateQuizDone = false;
        debateQuizReviews = [];
      }
      appState.currentDebateId = debateId;
      appState.debateSubView = 'read';
      debateArgFilter = 'all';
      debateOpenMode = true;
      saveState();
      switchSpace('debats', true);
      syncBackButtonsLabels('debats');
      restoreReadingPositionOrTop('debate', debateId);
    }

    function closeDebateDetail() {
      navigateBackFromDetail('debats', () => { debateOpenMode = false; }, renderDebatesSpace);
    }

    function switchDebateSubView(subView) {
      appState.debateSubView = subView === 'quiz' ? 'quiz' : 'read';
      saveState();
      renderDebatesSpace();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function setDebateArgFilter(filter) {
      debateArgFilter = filter;
      const prosSec = document.getElementById('debate-pros-section');
      const consSec = document.getElementById('debate-cons-section');
      if (prosSec) prosSec.classList.toggle('hidden', filter === 'con');
      if (consSec) consSec.classList.toggle('hidden', filter === 'pro');

      const btnAll = document.getElementById('debate-filter-all');
      const btnPro = document.getElementById('debate-filter-pro');
      const btnCon = document.getElementById('debate-filter-con');
      if (btnAll) {
        btnAll.className = filter === 'all'
          ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-ambre-500 text-noir-950 transition'
          : 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 transition';
      }
      if (btnPro) {
        btnPro.className = filter === 'pro'
          ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 text-noir-950 transition'
          : 'px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-700 dark:text-emerald-400 transition';
      }
      if (btnCon) {
        btnCon.className = filter === 'con'
          ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-500 text-white transition'
          : 'px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-700 dark:text-rose-400 transition';
      }
    }

    function renderDebateArgCard(arg, side, index) {
      const isPro = side === 'pro';
      const borderAccent = isPro
        ? 'border-emerald-500/40 dark:border-emerald-500/35'
        : 'border-rose-500/40 dark:border-rose-500/35';
      const badgeCls = isPro
        ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
        : 'bg-rose-500/15 text-rose-800 dark:text-rose-300';

      return `
        <div class="p-5 sm:p-6 rounded-2xl bg-papier-50 dark:bg-noir-950 border ${borderAccent} space-y-3.5">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold uppercase tracking-wider ${badgeCls}">
              ${isPro ? `Pour #${index + 1}` : `Contre #${index + 1}`}
            </span>
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">📅 ${escapeHtml(arg.date || '')}</span>
          </div>

          <h5 class="font-display font-bold text-lg sm:text-xl text-papier-900 dark:text-white leading-snug">
            ${escapeHtml(arg.title || '')}
          </h5>

          <p class="adjustable-prose font-serif text-base text-papier-800 dark:text-slate-200 leading-relaxed">
            ${escapeHtml(arg.summary || '')}
          </p>

          <div class="pt-3 border-t border-papier-200 dark:border-noir-800 space-y-1 text-xs text-slate-600 dark:text-slate-400">
            <div><strong class="text-papier-900 dark:text-slate-200">👤 Intervenant :</strong> ${escapeHtml(arg.expert || '')}</div>
            <div><strong class="text-papier-900 dark:text-slate-200">🎙️ Source / Média :</strong> <em>${escapeHtml(arg.source || '')}</em> (${escapeHtml(arg.date || '')})</div>
          </div>
        </div>
      `;
    }

    function renderDebatesSpace() {
      const listView = document.getElementById('debates-list-view');
      const detailView = document.getElementById('debate-detail-view');
      if (!listView || !detailView) return;

      const allDebates = Object.values(appState.debates);
      const unreadDebates = allDebates.filter(d => !appState.completedDebates?.[d.id]).reverse();

      if (!debateOpenMode) {
        detailView.classList.add('hidden');
        listView.classList.remove('hidden');

        const cardsList = document.getElementById('debates-cards-list');
        if (cardsList) {
          if (unreadDebates.length === 0) {
            cardsList.innerHTML = `
              <div class="p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 text-center space-y-3">
                <p class="text-sm text-slate-600 dark:text-slate-300">Tous vos débats actuels sont validés et rangés dans Archives.</p>
                <button type="button" onclick="toggleDebateGenPanel()" class="px-4 py-2 rounded-xl text-xs font-bold bg-ambre-500 hover:bg-ambre-400 text-noir-950 transition">
                  + Générer un nouveau débat d'actualité
                </button>
              </div>
            `;
          } else {
            cardsList.innerHTML = unreadDebates.map(d => `
         <div onclick="openDebateDetail('${d.id}')" class="cursor-pointer w-full text-left p-5 sm:p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 hover:border-ambre-500 transition space-y-2.5">
           <div class="flex items-center justify-between gap-2 text-xs">
             <span class="font-bold text-sky-700 dark:text-sky-400">${escapeHtml(formatCategoryLabel(d.category || 'Débat de société', '⚖️'))}</span>
             <div class="flex items-center gap-2">
               ${getReadingProgressBadgeHtml('debate', d.id)}
               <span class="text-slate-500 dark:text-slate-400 whitespace-nowrap">${formatShortMin(d.readTime, 6)}</span>
               <button type="button" onclick="requestDeleteItem(event, 'debate', '${d.id}')" title="Supprimer" class="px-2 py-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition">🗑️</button>
             </div>
           </div>
           <h3 class="font-display font-bold text-lg sm:text-xl text-papier-900 dark:text-white leading-snug">${escapeHtml(d.title)}</h3>
           <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(d.context || '')}</p>
         </div>
       `).join('');
          }
        }
        updateReadingProgress();
        return;
      }

      listView.classList.add('hidden');
      detailView.classList.remove('hidden');

      const debate =
        (appState.currentDebateId && appState.debates[appState.currentDebateId])
          ? appState.debates[appState.currentDebateId]
          : getLatestUnreadDebate();
      appState.currentDebateId = debate.id;

      const isQuiz = appState.debateSubView === 'quiz';
      const btnRead = document.getElementById('btn-debate-sub-read');
      const btnQuiz = document.getElementById('btn-debate-sub-quiz');
      if (btnRead && btnQuiz) {
        btnRead.className = !isQuiz
          ? 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-ambre-500 text-noir-950 transition'
          : 'px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 transition';
        btnQuiz.className = isQuiz
          ? 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-ambre-500 text-noir-950 transition'
          : 'px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 transition';
      }

      document.getElementById('debate-read-view').classList.toggle('hidden', isQuiz);
      document.getElementById('debate-quiz-view').classList.toggle('hidden', !isQuiz);

      document.getElementById('debate-category').textContent = formatCategoryLabel(debate.category || 'Débat d’actualité', '⚖️');
      document.getElementById('debate-read-time').textContent = formatShortMin(debate.readTime, 6);
      document.getElementById('debate-title').textContent = debate.title;
      document.getElementById('debate-context').textContent = debate.context || '';

      document.getElementById('debate-pros-list').innerHTML = (debate.pros || [])
        .map((arg, idx) => renderDebateArgCard(arg, 'pro', idx))
        .join('');
      document.getElementById('debate-cons-list').innerHTML = (debate.cons || [])
        .map((arg, idx) => renderDebateArgCard(arg, 'con', idx))
        .join('');
	  const synthSec = document.getElementById('debate-synthesis-section');
      const figuresGrid = document.getElementById('debate-figures-grid');
      const compList = document.getElementById('debate-compromises-list');
      const figures = debate.synthesis?.figures || [];
      const compromises = debate.synthesis?.compromises || [];

      if (synthSec && figuresGrid && compList) {
        if (figures.length === 0 && compromises.length === 0) {
          synthSec.classList.add('hidden');
        } else {
          synthSec.classList.remove('hidden');
          figuresGrid.innerHTML = figures.map(f => `
            <div class="p-3.5 rounded-xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 space-y-1">
              <div class="font-display text-xl font-extrabold text-sky-700 dark:text-sky-400">${escapeHtml(f.value || '')}</div>
              <p class="text-xs text-papier-800 dark:text-slate-200 leading-snug">${escapeHtml(f.label || '')}</p>
              <div class="text-[11px] text-slate-500 dark:text-slate-400">Source : ${escapeHtml(f.source || '')}</div>
            </div>
          `).join('');

          compList.innerHTML = compromises.map(c => `
            <li class="flex items-start gap-2.5 leading-relaxed">
              <span class="text-ambre-500 font-bold shrink-0">▸</span>
              <div>${c}</div>
            </li>
          `).join('');
        }
      }
      setDebateArgFilter(debateArgFilter);
      updateFavoriteButtonUI('debate', debate.id, 'fav-debate-btn');
      renderDebateQuiz(debate);
      applyFontSize();
      updateReadingProgress();
    }

 function renderDebateQuiz(debate) {
      const openQs = debate.quiz?.openQuestions || [];
      const container = document.getElementById('debate-open-container');
      if (!container) return;

      container.innerHTML = openQs.map((oq, idx) => {
        const existingVal = document.getElementById(`debate-open-input-${idx}`)?.value || '';
        const rev = debateQuizDone ? debateQuizReviews[idx] : null;
        return `
          <div class="p-5 rounded-2xl bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-800 space-y-3">
            <label for="debate-open-input-${idx}" class="block font-bold text-sm sm:text-base text-papier-900 dark:text-white leading-relaxed">
              Question ${idx + 1} : ${escapeHtml(oq.question)}
            </label>
            <textarea id="debate-open-input-${idx}" rows="4" placeholder="Formulez votre réponse avec vos propres mots..." class="w-full p-3.5 rounded-xl bg-white dark:bg-noir-900 border border-papier-200 dark:border-noir-700 text-xs sm:text-sm focus:outline-none focus:border-ambre-500">${escapeHtml(existingVal)}</textarea>
            <div id="debate-open-feedback-${idx}">${rev ? renderQuizFeedbackBox(rev, oq.sampleAnswer) : ''}</div>
          </div>
        `;
      }).join('');
    }

    async function submitDebateQuiz() {
      const debate = appState.debates[appState.currentDebateId] || INITIAL_DEBATE_1;
      const openQs = debate.quiz?.openQuestions || [];
      const openAnswers = openQs.map((_, idx) => (document.getElementById(`debate-open-input-${idx}`)?.value || '').trim());

      if (openAnswers.some(a => a.length < 5)) {
        showToast('Répondez aux 2 questions avant de valider.', 'error');
        return;
      }

      const submitBtn = document.getElementById('submit-debate-quiz-btn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Vérification de vos réponses...';
      }

      let reviews = null;
      if (getPersonalApiKey() || apiKey) {
        try {
          reviews = await evaluateDebateAnswersGemini(debate, openQs, openAnswers);
        } catch {
          reviews = null;
        }
      }

      if (!Array.isArray(reviews) || reviews.length < openQs.length) {
        reviews = openQs.map((oq, idx) => evaluateAnswerLocally(openAnswers[idx], oq.sampleAnswer));
      }

      debateQuizReviews = reviews;
      debateQuizDone = true;
      renderDebateQuiz(debate);

      openAnswers.forEach((val, idx) => {
        const el = document.getElementById(`debate-open-input-${idx}`);
        if (el) el.value = val;
      });

      const correctCount = reviews.filter(r => r?.isCorrect).length;
      const banner = document.getElementById('debate-quiz-result-banner');
      if (banner) {
        banner.classList.remove('hidden');
        if (correctCount === openQs.length) {
          banner.className = 'p-5 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-sm';
          banner.innerHTML = `<strong>Débat validé (${correctCount} / ${openQs.length}) !</strong> — Vos réponses sont justes. Ce dossier est classé dans vos Archives.`;
        } else {
          banner.className = 'p-5 rounded-2xl bg-ambre-500/15 border border-ambre-500/40 text-sm';
          banner.innerHTML = `<strong>Résultat : ${correctCount} / ${openQs.length} bonne(s) réponse(s).</strong> — Consultez la réponse attendue sous la question à revoir.`;
        }
      }

      if (correctCount === openQs.length) {
        appState.completedDebates[debate.id] = {
          id: debate.id,
          title: debate.title,
          date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
        };
		scheduleSpacedReview('debate', debate.id);
        saveState();
        updateGlobalBadges();
        showToast('Débat validé et classé dans vos Archives !', 'success');
      } else {
        showToast(`${correctCount}/${openQs.length} bonne(s) réponse(s).`, 'info');
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Valider et vérifier ma compréhension';
      }
    }

    function resetDebateQuiz() {
      debateQuizDone = false;
      debateQuizReviews = [];
      const banner = document.getElementById('debate-quiz-result-banner');
      if (banner) banner.classList.add('hidden');
      const debate = appState.debates[appState.currentDebateId] || INITIAL_DEBATE_1;
      (debate.quiz?.openQuestions || []).forEach((_, idx) => {
        const el = document.getElementById(`debate-open-input-${idx}`);
        if (el) el.value = '';
      });
      renderDebateQuiz(debate);
    }

    // =========================================================
    // 7B. ESPACE 3 : ACTUS — LISTE DE RÉSUMÉS & LECTURE AU CLIC
    // =========================================================
    function openActuDetail(actuId) {
      if (!appState.actus[actuId]) return;
      returnOriginSpace = appState.activeSpace;
      appState.currentActuId = actuId;
      actuOpenMode = true;
      saveState();
      switchSpace('actus', true);
      syncBackButtonsLabels('actus');
      restoreReadingPositionOrTop('actu', actuId);
    }

    function closeActuDetail() {
      navigateBackFromDetail('actus', () => { actuOpenMode = false; }, renderActusSpace);
    }

    function renderActusSpace() {
      const listView = document.getElementById('actus-list-view');
      const readerCard = document.getElementById('actu-reader-card');
      if (!listView || !readerCard) return;

      if (actuOpenMode) {
        listView.classList.add('hidden');
        readerCard.classList.remove('hidden');
        renderCurrentActu();
        updateReadingProgress();
        return;
      }

      readerCard.classList.add('hidden');
      listView.classList.remove('hidden');

      const unreadActus = Object.values(appState.actus)
        .filter(a => !appState.completedActus?.[a.id])
        .reverse();
      const grid = document.getElementById('actus-cards-grid');
      if (!grid) return;

      if (unreadActus.length === 0) {
        grid.innerHTML = `
          <div class="p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 text-center space-y-3">
            <p class="text-sm text-slate-600 dark:text-slate-300">Toutes les actualités ont été lues et classées dans vos Archives.</p>
            <button type="button" onclick="generateLiveActu()" class="px-4 py-2 rounded-xl text-xs font-bold bg-ambre-500 hover:bg-ambre-400 text-noir-950 transition">
              ↻ Charger de nouvelles actualités
            </button>
          </div>
        `;
      } else {
        grid.innerHTML = unreadActus.map(a => `
          <div onclick="openActuDetail('${a.id}')" class="cursor-pointer w-full text-left p-5 sm:p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 hover:border-ambre-500 transition space-y-2.5">
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-bold text-emerald-700 dark:text-emerald-400">${escapeHtml(formatCategoryLabel(a.categoryLabel || 'Actualité', '📰'))}</span>
              <div class="flex items-center gap-2">
                ${getReadingProgressBadgeHtml('actu', a.id)}
                <span class="text-slate-500 dark:text-slate-400 whitespace-nowrap">${formatShortMin(a.readTime, 4)}</span>
                <button type="button" onclick="requestDeleteItem(event, 'actu', '${a.id}')" title="Supprimer" class="px-2 py-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition">🗑️</button>
              </div>
            </div>
            <h3 class="font-display font-bold text-lg sm:text-xl text-papier-900 dark:text-white leading-snug">${escapeHtml(a.title)}</h3>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(a.subtitle || '')}</p>
          </div>
        `).join('');
      }

      updateReadingProgress();
    }

    // =========================================================
    // 8. ESPACE 2 : CULTURE — FILTRES SOBRES & LECTURE AU CLIC
    // =========================================================
    function setCultureFilter(filterId) {
      appState.cultureFilter = filterId;
      if (filterId !== 'all') {
        appState.activeRubriqueId = filterId;
      }
      saveState();
      renderPiecesSpace();
    }

    function openCapsuleDetail(capId) {
      const cap = appState.capsules[capId];
      if (!cap) return;
      returnOriginSpace = appState.activeSpace;
      appState.currentCapsuleId = cap.id;
      appState.activeRubriqueId = cap.rubriqueId;
      pieceOpenMode = true;
      saveState();
      switchSpace('pieces', true);
      syncBackButtonsLabels('pieces');
      restoreReadingPositionOrTop('capsule', capId);
    }

    function closeCapsuleDetail() {
      navigateBackFromDetail('pieces', () => { pieceOpenMode = false; }, renderPiecesSpace);
    }

    function handleGeneratePiece() {
      const currentFilter = appState.cultureFilter || 'all';
      if (currentFilter !== 'all') {
        generateNewEpisodeForCurrentRubrique(currentFilter);
      } else {
        generateRandomCapsule();
      }
    }

    function renderPiecesSpace() {
      const listView = document.getElementById('pieces-list-view');
      const readerCard = document.getElementById('piece-reader-card');

      if (pieceOpenMode) {
        listView.classList.add('hidden');
        readerCard.classList.remove('hidden');
        renderCurrentCapsule();
        updateReadingProgress();
        return;
      }

      readerCard.classList.add('hidden');
      listView.classList.remove('hidden');

      const activeFilter = appState.cultureFilter || 'all';
      const pillsEl = document.getElementById('rubriques-pills');
      const filterItems = [
  { id: 'all', label: '✨ Toutes' },
  ...RUBRIQUES_META.map(r => ({ id: r.id, label: `${r.icon} ${r.shortTitle}` }))
];

      pillsEl.innerHTML = filterItems.map(item => {
        const isSelected = item.id === activeFilter;
        return `
          <button type="button" onclick="setCultureFilter('${item.id}')" class="shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition border ${
            isSelected
              ? 'bg-ambre-500 text-noir-950 border-ambre-500 font-bold'
              : 'bg-papier-100 dark:bg-noir-900 text-slate-600 dark:text-slate-300 border-papier-200 dark:border-noir-800 hover:border-ambre-500/60'
          }">${escapeHtml(item.label)}</button>
        `;
      }).join('');

      const allCaps = Object.values(appState.capsules)
        .filter(c => !appState.completedCapsules?.[c.id])
        .reverse();
      const filteredCaps = activeFilter === 'all'
        ? allCaps
        : allCaps.filter(c => c.rubriqueId === activeFilter);

      const cardsList = document.getElementById('pieces-cards-list');
      if (filteredCaps.length === 0) {
        cardsList.innerHTML = `
          <div class="p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 text-center space-y-3">
            <p class="text-sm text-slate-600 dark:text-slate-300">Aucun article non lu dans cette vue — vos lectures terminées sont dans Archives.</p>
            <button type="button" onclick="handleGeneratePiece()" class="px-4 py-2 rounded-xl text-xs font-bold bg-ambre-500 hover:bg-ambre-400 text-noir-950 transition">
              + Générer un nouvel épisode
            </button>
          </div>
        `;
      } else {
        cardsList.innerHTML = filteredCaps.map(c => {
     const rub = RUBRIQUES_META.find(r => r.id === c.rubriqueId) || RUBRIQUES_META[0];
     return `
       <div onclick="openCapsuleDetail('${c.id}')" class="cursor-pointer w-full text-left p-5 sm:p-6 rounded-2xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 hover:border-ambre-500 transition space-y-2.5">
         <div class="flex items-center justify-between gap-2 text-xs">
           <span class="font-bold text-rose-700 dark:text-rose-400">${rub.icon} ${escapeHtml(rub.shortTitle)}</span>
           <div class="flex items-center gap-2">
             ${getReadingProgressBadgeHtml('capsule', c.id)}
             <span class="text-slate-500 dark:text-slate-400 whitespace-nowrap">${formatShortMin(c.readTime, 4)}</span>
             <button type="button" onclick="requestDeleteItem(event, 'capsule', '${c.id}')" title="Supprimer" class="px-2 py-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition">🗑️</button>
           </div>
         </div>
         <h3 class="font-display font-bold text-lg sm:text-xl text-papier-900 dark:text-white leading-snug">${escapeHtml(c.title)}</h3>
         <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(c.subtitle || '')}</p>
       </div>
     `;
   }).join('');
      }

      updateReadingProgress();
    }

    function renderCurrentCapsule() {
      const cap = appState.capsules[appState.currentCapsuleId] || INITIAL_CAPSULES[0];
      appState.currentCapsuleId = cap.id;

      const isDone = Boolean(appState.completedCapsules[cap.id]);
      const rubMeta = RUBRIQUES_META.find(r => r.id === cap.rubriqueId) || RUBRIQUES_META[0];
	  const capRubBadge = document.getElementById('cap-rubrique-badge');
	  if (capRubBadge) capRubBadge.textContent = `${rubMeta.icon} ${rubMeta.shortTitle}`;
      document.getElementById('cap-read-time').textContent = formatShortMin(cap.readTime, 4);

      document.getElementById('cap-title').textContent = cap.title;
      document.getElementById('cap-subtitle').textContent = cap.subtitle;
      document.getElementById('cap-content').innerHTML = cap.contentHtml;

      const markBtn = document.getElementById('mark-cap-read-btn');
      if (markBtn) {
        if (isDone) {
          markBtn.textContent = '✓ Pièce classée (Marquer comme non lue)';
          markBtn.className = 'px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40 transition';
        } else {
          markBtn.textContent = '✓ Classer cette pièce ';
          markBtn.className = 'px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-ambre-500 hover:bg-ambre-400 text-noir-950 shadow-md transition';
        }
      }

      updateFavoriteButtonUI('capsule', cap.id, 'fav-capsule-btn');
      applyFontSize();
    }

    function toggleCapsuleReadStatus() {
      const cap = appState.capsules[appState.currentCapsuleId];
      if (!cap) return;

      if (appState.completedCapsules[cap.id]) {
        delete appState.completedCapsules[cap.id];
        saveState();
        updateGlobalBadges();
        renderPiecesSpace();
        showToast('Pièce remise en « À lire ».');
      } else {
        appState.completedCapsules[cap.id] = {
          id: cap.id,
          title: cap.title,
          rubriqueId: cap.rubriqueId,
          date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
        };
        delete appState.readingPositions?.[`capsule:${cap.id}`];
        saveState();
        updateGlobalBadges();
        showToast('Pièce classée dans vos Archives !', 'success');
        closeCapsuleDetail(); // Renvoie automatiquement vers l'onglet d'origine (Aujourd'hui, Culture ou Archives)
      }
    }

    function renderCurrentActu() {
      const actu = appState.actus[appState.currentActuId] || INITIAL_ACTUS[0];
      if (!actu) return;
      appState.currentActuId = actu.id;

      const isDone = Boolean(appState.completedActus?.[actu.id]);

      const actuCatEl = document.getElementById('actu-category-badge');
	  if (actuCatEl) actuCatEl.textContent = formatCategoryLabel(actu.categoryLabel || 'Actualité', '📰');

      const readTimeEl = document.getElementById('actu-read-time');
      if (readTimeEl) readTimeEl.textContent = formatShortMin(actu.readTime, 4);

      const titleEl = document.getElementById('actu-title');
      if (titleEl) titleEl.textContent = actu.title;

      const subEl = document.getElementById('actu-subtitle');
      if (subEl) subEl.textContent = actu.subtitle || '';

      const contentEl = document.getElementById('actu-content');
      if (contentEl) contentEl.innerHTML = actu.contentHtml || '';

      const factsEl = document.getElementById('actu-key-facts');
      if (factsEl) {
        factsEl.innerHTML = (actu.keyFacts || []).map(f => `
          <li class="flex items-start gap-2.5 leading-relaxed">
            <span class="text-ambre-500 font-bold shrink-0">▸</span>
            <div>${f}</div>
          </li>
        `).join('');
      }

      const sourcesWrapper = document.getElementById('actu-sources-wrapper');
      const sourcesList = document.getElementById('actu-sources-list');
      if (sourcesWrapper && sourcesList) {
        if (Array.isArray(actu.sources) && actu.sources.length > 0) {
          sourcesWrapper.classList.remove('hidden');
          sourcesList.innerHTML = actu.sources.map(s => `
            <a href="${escapeHtml(s.uri)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-700 hover:border-ambre-500 text-amber-800 dark:text-ambre-400 transition">
              <span>🔗</span>
              <span class="truncate max-w-[260px]">${escapeHtml(s.title)}</span>
            </a>
          `).join('');
        } else {
          sourcesWrapper.classList.add('hidden');
        }
      }

      const markBtn = document.getElementById('mark-actu-read-btn');
      if (markBtn) {
        if (isDone) {
          markBtn.textContent = '✓ Actualité classée (Marquer comme non lue)';
          markBtn.className = 'px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40 transition';
        } else {
          markBtn.textContent = '✓ Classer cette actualité';
          markBtn.className = 'px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-ambre-500 hover:bg-ambre-400 text-noir-950 shadow-md transition';
        }
      }

      updateFavoriteButtonUI('actu', actu.id, 'fav-actu-btn');
      applyFontSize();
    }

    function toggleActuReadStatus() {
      const actu = appState.actus[appState.currentActuId];
      if (!actu) return;

      if (!appState.completedActus) appState.completedActus = {};
      if (appState.completedActus[actu.id]) {
        delete appState.completedActus[actu.id];
        saveState();
        updateGlobalBadges();
        renderActusSpace();
        showToast('Actualité remise en « À lire ».');
      } else {
        appState.completedActus[actu.id] = {
          id: actu.id,
          title: actu.title,
          date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
        };
        delete appState.readingPositions?.[`actu:${actu.id}`];
        saveState();
        updateGlobalBadges();
        showToast('Actualité classée dans vos Archives !', 'success');
        closeActuDetail();
      }
    }

    // =========================================================
    // 9. FAVORIS & ESPACE 4 ARCHIVES
    // =========================================================
    function isFavorited(type, id) {
      return appState.favorites.some(f => f.type === type && f.id === id);
    }

    function updateFavoriteButtonUI(type, id, btnId) {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      const fav = isFavorited(type, id);
      if (fav) {
        btn.innerHTML = `<span class="text-amber-500 leading-none">★</span>`;
        btn.classList.add('border-ambre-500', 'bg-ambre-500/15');
      } else {
        btn.innerHTML = `<span class="leading-none">☆</span>`;
        btn.classList.remove('border-ambre-500', 'bg-ambre-500/15');
      }
    }

    function toggleFavorite(type, id) {
      const idx = appState.favorites.findIndex(f => f.type === type && f.id === id);
      if (idx >= 0) {
        appState.favorites.splice(idx, 1);
        showToast('Retiré des favoris.');
      } else {
        appState.favorites.unshift({ type, id, addedAt: new Date().toISOString() });
        showToast('Épinglé dans vos favoris !', 'success');
      }
      saveState();
      updateGlobalBadges();
      if (type === 'book') updateFavoriteButtonUI('book', id, 'fav-book-btn');
      if (type === 'debate') updateFavoriteButtonUI('debate', id, 'fav-debate-btn');
      if (type === 'capsule') updateFavoriteButtonUI('capsule', id, 'fav-capsule-btn');
      if (type === 'actu') updateFavoriteButtonUI('actu', id, 'fav-actu-btn');
      if (appState.activeSpace === 'archives') renderArchivesSpace();
    }

    function openFromArchives(type, id) {
      if (type === 'book' && appState.books[id]) {
        openBookDetail(id);
      } else if (type === 'debate' && appState.debates[id]) {
        openDebateDetail(id);
      } else if (type === 'capsule' && appState.capsules[id]) {
        openCapsuleDetail(id);
      } else if (type === 'actu' && appState.actus[id]) {
        openActuDetail(id);
      }
    }

    function goToTabFromArchives(targetSpace) {
      if (targetSpace === 'livre') {
        const nextBook = getLatestUnreadBook();
        if (nextBook) appState.currentBookId = nextBook.id;
        appState.bookSubView = 'read';
        switchSpace('livre');
      } else if (targetSpace === 'debats') {
        debateOpenMode = false;
        switchSpace('debats');
      } else if (targetSpace === 'pieces') {
        appState.cultureFilter = 'all';
        pieceOpenMode = false;
        switchSpace('pieces');
      } else if (targetSpace === 'actus') {
        actuOpenMode = false;
        switchSpace('actus');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function toggleArchivesCompletedCategory(catType) {
      archivesCompletedFilter = archivesCompletedFilter === catType ? null : catType;
      renderArchivesSpace();
    }

    function unmarkCompletedItem(type, id) {
      if (type === 'book' && appState.completedBooks?.[id]) {
        delete appState.completedBooks[id];
        bookQuizDone = false;
      } else if (type === 'debate' && appState.completedDebates?.[id]) {
        delete appState.completedDebates[id];
        debateQuizDone = false;
      } else if (type === 'capsule' && appState.completedCapsules?.[id]) {
        delete appState.completedCapsules[id];
      } else if (type === 'actu' && appState.completedActus?.[id]) {
        delete appState.completedActus[id];
      }
      saveState();
      updateGlobalBadges();
      renderArchivesSpace();
      showToast('Remis dans les lectures à faire.');
    }
	
	function parseMinutesFromReadTime(readTimeStr, fallbackMinutes) {
      const match = String(readTimeStr || '').match(/(\d+)/);
      return match ? parseInt(match[1], 10) : fallbackMinutes;
    }

    function formatTotalReadingTime(totalMinutes) {
      if (!totalMinutes || totalMinutes <= 0) return '0 min';
      if (totalMinutes < 60) return `${totalMinutes} min`;
      const hours = Math.floor(totalMinutes / 60);
      const mins = totalMinutes % 60;
      return mins > 0 ? `${hours}h${String(mins).padStart(2, '0')}` : `${hours}h`;
    }

    function renderArchivesSpace() {
      const allBooks = Object.values(appState.books);
      const readBooks = allBooks.filter(b => Boolean(appState.completedBooks?.[b.id]));
      const readBooksCount = readBooks.length;
      const unreadBooksCount = Math.max(0, allBooks.length - readBooksCount);

      const allDebates = Object.values(appState.debates);
      const readDebates = allDebates.filter(d => Boolean(appState.completedDebates?.[d.id]));
      const readDebatesCount = readDebates.length;
      const unreadDebatesCount = Math.max(0, allDebates.length - readDebatesCount);

      const allCaps = Object.values(appState.capsules);
      const readCaps = allCaps.filter(c => Boolean(appState.completedCapsules?.[c.id]));
      const readCapsCount = readCaps.length;
      const unreadCapsCount = Math.max(0, allCaps.length - readCapsCount);

      const allActus = Object.values(appState.actus);
      const readActus = allActus.filter(a => Boolean(appState.completedActus?.[a.id]));
      const readActusCount = readActus.length;
      const unreadActusCount = Math.max(0, allActus.length - readActusCount);

      const totalItems = allBooks.length + allDebates.length + allCaps.length + allActus.length;
      const totalRead = readBooksCount + readDebatesCount + readCapsCount + readActusCount;
      const totalUnread = unreadBooksCount + unreadDebatesCount + unreadCapsCount + unreadActusCount;
      const globalPct = totalItems > 0 ? Math.round((totalRead / totalItems) * 100) : 0;

      const totalMinutesRead =
        readBooks.reduce((acc, b) => acc + parseMinutesFromReadTime(b.readTime, 12), 0) +
        readDebates.reduce((acc, d) => acc + parseMinutesFromReadTime(d.readTime, 6), 0) +
        readCaps.reduce((acc, c) => acc + parseMinutesFromReadTime(c.readTime, 4), 0) +
        readActus.reduce((acc, a) => acc + parseMinutesFromReadTime(a.readTime, 4), 0);

      const formattedTimeRead = formatTotalReadingTime(totalMinutesRead);

      const pctBadge = document.getElementById('archives-global-pct');
      if (pctBadge) pctBadge.textContent = `${globalPct} % accompli`;

      // 1. Grand encart principal "Avancement" avec chiffres XXL
      const globalSummaryEl = document.getElementById('archives-global-summary');
      if (globalSummaryEl) {
        globalSummaryEl.innerHTML = `
          <div class="flex items-center justify-between gap-2 pb-3 border-b border-papier-200 dark:border-noir-800">
            <h3 class="font-display text-lg sm:text-xl font-extrabold text-papier-900 dark:text-white">Avancement</h3>
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">${totalRead} / ${totalItems} dossiers</span>
          </div>

          <div class="grid grid-cols-3 gap-2 sm:gap-8 py-2 text-center">
            <div class="space-y-1.5">
              <div class="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-emerald-600 dark:text-emerald-400 leading-none">${totalRead}</div>
              <div class="text-[11px] sm:text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">Déjà lu</div>
            </div>

            <div class="border-x border-papier-200 dark:border-noir-700 px-2 space-y-1.5">
              <div class="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-papier-900 dark:text-white leading-none">${totalUnread}</div>
              <div class="text-[11px] sm:text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">Reste à lire</div>
            </div>

            <div class="space-y-1.5">
              <div class="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-amber-600 dark:text-ambre-400 leading-none flex items-center justify-center h-[36px] sm:h-[60px]">${formattedTimeRead}</div>
              <div class="text-[11px] sm:text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">Temps lu</div>
            </div>
          </div>

          <div class="w-full h-3 rounded-full bg-papier-200 dark:bg-noir-800 overflow-hidden">
            <div class="h-full bg-gradient-to-r from-ambre-500 to-emerald-500 rounded-full transition-all duration-500" style="width: ${globalPct}%"></div>
          </div>
        `;
      }

      // 2. Encarts par rubrique ultra-compacts (sans phrase sous la jauge)
      const cardsEl = document.getElementById('archives-summary-cards');
      if (cardsEl) {
        const categories = [
          {
            target: 'livre',
            label: 'Livres',
            read: readBooksCount,
            unread: unreadBooksCount,
            total: allBooks.length,
            barColor: 'bg-ambre-500',
            accentText: 'text-amber-700 dark:text-ambre-400'
          },
          {
            target: 'debats',
            label: 'Débats',
            read: readDebatesCount,
            unread: unreadDebatesCount,
            total: allDebates.length,
            barColor: 'bg-sky-500',
            accentText: 'text-sky-700 dark:text-sky-400'
          },
          {
            target: 'pieces',
            label: 'Culture',
            read: readCapsCount,
            unread: unreadCapsCount,
            total: allCaps.length,
            barColor: 'bg-rose-500',
            accentText: 'text-rose-700 dark:text-rose-400'
          },
          {
            target: 'actus',
            label: 'Actualités',
            read: readActusCount,
            unread: unreadActusCount,
            total: allActus.length,
            barColor: 'bg-emerald-500',
            accentText: 'text-emerald-700 dark:text-emerald-400'
          }
        ];

        cardsEl.innerHTML = categories.map(cat => {
          const pct = cat.total > 0 ? Math.round((cat.read / cat.total) * 100) : 0;
          return `
            <button type="button" onclick="goToTabFromArchives('${cat.target}')" class="w-full text-left px-4 py-3 rounded-xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 hover:border-ambre-500 transition space-y-2 block group">
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-display text-base font-bold text-papier-900 dark:text-white">${cat.label}</h3>
                <div class="flex items-center gap-3 text-xs">
                  <span class="font-semibold text-emerald-700 dark:text-emerald-400">Lus : ${cat.read}</span>
                  <span class="font-semibold text-papier-800 dark:text-slate-200">À lire : ${cat.unread}</span>
                  <span class="font-bold ${cat.accentText} group-hover:translate-x-0.5 transition-transform">→</span>
                </div>
              </div>

              <div class="w-full h-1.5 rounded-full bg-papier-200 dark:bg-noir-800 overflow-hidden">
                <div class="h-full ${cat.barColor} rounded-full transition-all duration-500" style="width: ${pct}%"></div>
              </div>
            </button>
          `;
        }).join('');
      }

      // 3. Liste repliable "Déjà lu"
      const completedCountEl = document.getElementById('archives-completed-count-label');
      const completedListEl = document.getElementById('archives-completed-list');
      if (completedCountEl && completedListEl) {
        completedCountEl.textContent = `${totalRead} élément${totalRead > 1 ? 's' : ''}`;

        const completedBuckets = [
          {
            type: 'book',
            label: 'Livres lus',
            items: readBooks.map(b => {
              const info = appState.completedBooks?.[b.id];
              const meta = info?.date ? `Quiz validé • ${info.date}` : 'Validé';
              return { id: b.id, title: b.title, meta };
            })
          },
          {
            type: 'debate',
            label: 'Débats validés',
            items: readDebates.map(d => ({
              id: d.id,
              title: d.title,
              meta: appState.completedDebates?.[d.id]?.date ? `Quiz validé • ${appState.completedDebates[d.id].date}` : 'Validé'
            }))
          },
          {
            type: 'capsule',
            label: 'Culture lue',
            items: readCaps.map(c => ({
              id: c.id,
              title: c.title,
              meta: appState.completedCapsules?.[c.id]?.date || 'Lu'
            }))
          },
          {
            type: 'actu',
            label: 'Actualités lues',
            items: readActus.map(a => ({
              id: a.id,
              title: a.title,
              meta: appState.completedActus?.[a.id]?.date || 'Lu'
            }))
          }
        ];

        completedListEl.innerHTML = completedBuckets.map(bucket => {
          const isOpen = archivesCompletedFilter === bucket.type;
          const itemsHtml = !isOpen
            ? ''
            : bucket.items.length === 0
            ? `<p class="text-xs text-slate-500 dark:text-slate-400 px-2 py-1">Aucun élément lu dans cette catégorie pour l'instant.</p>`
            : `<div class="space-y-2 pt-1">${bucket.items.map(it => `
                <div class="p-3 rounded-xl bg-papier-100 dark:bg-noir-900 border border-papier-200 dark:border-noir-800 flex items-center justify-between gap-2">
                  <button type="button" onclick="openFromArchives('${bucket.type}', '${it.id}')" class="text-left flex-1 min-w-0">
                    <div class="font-semibold text-xs sm:text-sm text-papier-900 dark:text-white truncate">${escapeHtml(it.title)}</div>
                    <div class="text-[11px] text-emerald-700 dark:text-emerald-400">${escapeHtml(it.meta)}</div>
                  </button>
                  <button type="button" onclick="unmarkCompletedItem('${bucket.type}', '${it.id}')" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-papier-200 dark:bg-noir-800 hover:text-amber-600 transition shrink-0" title="Remettre en à lire">
                    À lire
                  </button>
                  <button type="button" onclick="requestDeleteItem(event, '${bucket.type}', '${it.id}')" class="px-2 py-1 rounded-lg text-xs text-slate-400 hover:text-rose-500 transition shrink-0" title="Supprimer">
                    🗑️
                  </button>
                </div>
              `).join('')}</div>`;

          return `
            <div class="p-3.5 rounded-xl bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-800 space-y-2">
              <button type="button" onclick="toggleArchivesCompletedCategory('${bucket.type}')" class="w-full flex items-center justify-between gap-2 text-left">
                <span class="text-xs sm:text-sm font-bold text-papier-900 dark:text-white">${bucket.label} (${bucket.items.length})</span>
                <span class="text-xs font-bold text-amber-700 dark:text-ambre-400">${isOpen ? 'Masquer ▲' : 'Voir ▼'}</span>
              </button>
              ${itemsHtml}
            </div>
          `;
        }).join('');
      }

      // 4. Favoris épinglés
      const favWrapper = document.getElementById('favorites-wrapper');
      const favContainer = document.getElementById('favorites-list');
      if (favWrapper && favContainer) {
        const validFavs = (appState.favorites || []).filter(fav => {
          if (fav.type === 'book') return Boolean(appState.books[fav.id]);
          if (fav.type === 'debate') return Boolean(appState.debates[fav.id]);
          if (fav.type === 'capsule') return Boolean(appState.capsules[fav.id]);
          if (fav.type === 'actu') return Boolean(appState.actus[fav.id]);
          return false;
        });

        if (validFavs.length === 0) {
          favWrapper.classList.add('hidden');
        } else {
          favWrapper.classList.remove('hidden');
          favContainer.innerHTML = validFavs.map(fav => {
            const item =
              fav.type === 'book'
                ? appState.books[fav.id]
                : fav.type === 'debate'
                ? appState.debates[fav.id]
                : fav.type === 'capsule'
                ? appState.capsules[fav.id]
                : appState.actus[fav.id];
            const typeLabel =
              fav.type === 'book' ? 'Livre'
              : fav.type === 'debate' ? 'Débat'
              : fav.type === 'capsule' ? 'Culture'
              : 'Actus';
            return `
              <div class="p-3.5 rounded-xl bg-papier-50 dark:bg-noir-950 border border-papier-200 dark:border-noir-800 flex items-center justify-between gap-3">
                <button type="button" onclick="openFromArchives('${fav.type}', '${fav.id}')" class="text-left flex-1 min-w-0">
                  <span class="text-[11px] font-bold text-amber-700 dark:text-ambre-400">${typeLabel}</span>
                  <div class="font-semibold text-sm text-papier-900 dark:text-white truncate">${escapeHtml(item.title)}</div>
                </button>
                <button type="button" onclick="toggleFavorite('${fav.type}', '${fav.id}')" class="px-2 py-1 rounded-lg text-xs text-slate-400 hover:text-rose-500 transition" title="Retirer">✕</button>
              </div>
            `;
          }).join('');
        }
      }
    }
	
    // =========================================================
    // 10. INTÉGRATION API GEMINI (LIVRES, DÉBATS, CAPSULES, ACTUS & CORRECTION)
    // =========================================================
    const apiKey = ""; // Clé fournie par l'environnement ou surchargée par la clé personnelle dans localStorage

    function setLoading(visible, title = '', step = '', progressPct = 35) {
      const overlay = document.getElementById('loading-overlay');
      if (!overlay) return;
      if (!visible) {
        overlay.classList.add('hidden');
        return;
      }
      overlay.classList.remove('hidden');
      overlay.title = step || title || 'Génération IA en cours...';
      const titleEl = document.getElementById('loading-title');
      const stepEl = document.getElementById('loading-step');
      const barEl = document.getElementById('loading-bar');
      if (title && titleEl) titleEl.textContent = title;
      if (step && stepEl) stepEl.textContent = step;
      if (barEl) barEl.style.width = `${progressPct}%`;
    }

    async function fetchWithExponentialBackoff(url, options, maxRetries = 3) {
      let delay = 1000;
      for (let attempt = 0; attempt <= maxRetries; attempt++) {
        const response = await fetch(url, options);
        if (response.ok) return response;
        if ((response.status === 429 || response.status >= 500) && attempt < maxRetries) {
          await new Promise(res => setTimeout(res, delay));
          delay *= 2;
          continue;
        }
        const errData = await response.json().catch(() => ({}));
        const msg = errData?.error?.message || `Erreur API Gemini (${response.status}) — vérifiez votre clé dans « IA & PWA ».`;
        throw new Error(msg);
      }
    }
	
	// Met à jour les listes en arrière-plan sans jamais interrompre un article ou quiz ouvert
    function refreshUIAfterBackgroundGen(targetSpace) {
      updateGlobalBadges();
      const busyReadingOrQuiz =
        (appState.activeSpace === 'livre' && bookOpenMode) ||
        (appState.activeSpace === 'debats' && debateOpenMode) ||
        (appState.activeSpace === 'pieces' && pieceOpenMode) ||
        (appState.activeSpace === 'actus' && actuOpenMode);

      // Si vous lisez déjà quelque chose, on sauvegarde juste en silence sans changer d'écran !
      if (busyReadingOrQuiz) return;

      if (appState.activeSpace === 'aujourd-hui') renderTodaySpace();
      else if (appState.activeSpace === targetSpace) {
        if (targetSpace === 'livre') renderBookSpace();
        if (targetSpace === 'debats') renderDebatesSpace();
        if (targetSpace === 'pieces') renderPiecesSpace();
        if (targetSpace === 'actus') renderActusSpace();
      } else if (appState.activeSpace === 'archives') {
        renderArchivesSpace();
      }
    }

    function extractFirstJsonObject(rawText) {
      const cleaned = String(rawText || '').replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
      try {
        return JSON.parse(cleaned);
      } catch {
        const firstBrace = cleaned.indexOf('{');
        const lastBrace = cleaned.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace > firstBrace) {
          return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
        }
        throw new Error("Réponse IA incomplète : réessayez dans un instant.");
      }
    }

    async function callGeminiJSON(promptText, useGoogleSearch = false) {
      const activeKey = getPersonalApiKey() || apiKey;
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(activeKey)}`;

      const payload = {
        contents: [{ parts: [{ text: promptText }] }]
      };

      if (useGoogleSearch) {
        payload.tools = [{ google_search: {} }];
      } else {
        payload.generationConfig = {
          temperature: 0.75,
          responseMimeType: 'application/json'
        };
      }

      const response = await fetchWithExponentialBackoff(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      const candidate = data?.candidates?.[0];
      const parts = candidate?.content?.parts || [];
      const rawText = parts.map(p => p.text || '').join('\n');
      const parsed = extractFirstJsonObject(rawText);

      let sources = [];
      const attributions = candidate?.groundingMetadata?.groundingAttributions;
      if (Array.isArray(attributions)) {
        sources = attributions
          .map(attr => ({
            uri: attr.web?.uri,
            title: attr.web?.title
          }))
          .filter(s => s.uri && s.title)
          .slice(0, 5);
      }

      return useGoogleSearch ? { parsed, sources } : parsed;
    }

    async function handleGenerateDebateClick() {
      const theme = document.getElementById('debate-theme-select').value;
      const customDebate = document.getElementById('custom-debate-input').value.trim();
      const existingDebates = Object.values(appState.debates).map(d => d.title).join(' | ');
      const todayFr = new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

      try {
		document.getElementById('debate-gen-panel')?.classList.add('hidden');
        setLoading(
          true,
          customDebate ? `Dossier contradictoire : « ${customDebate} »` : 'Recherche d’un grand débat d’actualité...',
          'Vérification sur le web de 6 prises de parole réelles d’experts (3 Pour / 3 Contre) et vulgarisation...',
          50
        );

        const prompt = `Nous sommes en ${todayFr}. Tu es rédacteur en chef d'une grande revue de débats d'idées francophone, réputé pour ta rigueur factuelle et ton talent de vulgarisation.
Utilise Google Search pour documenter un grand débat d'actualité contemporain avec des prises de position RÉELLES.
${customDebate ? `Sujet précis demandé par le lecteur : "${customDebate}". Formule-le sous forme de question fermée claire (ex: "Faut-il... ?", "L'IA va-t-elle... ?").` : `Domaine demandé : "${theme}". Choisis un sujet de société ou d'actualité majeur qui fait débat, différent de ceux déjà présents : [${existingDebates}].`}

CONSIGNES IMPÉRATIVES :
1. EXACTEMENT 3 arguments dans "pros" (Pour) et 3 arguments dans "cons" (Contre).
2. VRAIS EXPERTS & VRAIES SOURCES : Chaque argument doit résumer la prise de position réelle d'une personnalité compétente et reconnue (chercheur, économiste, scientifique, magistrat, médecin, dirigeant d'institution, auteur spécialisé) dans une vraie interview, audition publique, tribune ou rapport identifié. Indique obligatoirement :
   - "expert" : Nom Prénom + fonction/titre précis de la personne.
   - "source" : Lieu précis de l'interview, média, émission, journal ou rapport officiel.
   - "date" : Mois et Année exacts (ex: "Mars 2025", "Octobre 2024"). N'invente jamais d'expert fictif.
3. CLARTÉ POUR NON-INITIÉS & PROFONDEUR : Le champ "summary" de chaque argument doit faire environ 90 à 130 mots (4 à 6 phrases bien construites). Explique les termes techniques simplement pour qu'un non-initié comprenne tout du premier coup, tout en gardant fidèlement le cœur du raisonnement, les exemples ou chiffres clés avancés par la personne.
4. QUIZ À 2 QUESTIONS OUVERTES OPTIMISÉES POUR LA MÉMORISATION :
   - Question 1 : Rappel actif contrasté demandant au lecteur de restituer avec ses propres mots les principaux arguments Pour et Contre.
   - Question 2 : Question de réflexion/synthèse sur le nœud central du débat ou un cas concret permettant de vérifier la compréhension profonde.

Réponds UNIQUEMENT avec un objet JSON valide respectant strictement cette structure (sans texte autour) :
{
  "category": "Catégorie courte",
  "readTime": "6 min de lecture",
  "title": "Question claire du débat ?",
  "context": "Présentation neutre et accessible de l'enjeu du débat en 3 phrases.",
  "pros": [
    {
      "title": "Titre clair résumant l'idée principale de l'argument Pour 1",
      "summary": "Résumé détaillé, fidèle et très compréhensible de ce qu'a expliqué cet expert...",
      "expert": "Nom Prénom — Fonction / compétence",
      "source": "Nom du média / lieu de l'interview ou de l'article",
      "date": "Mois Année"
    }
  ],
  "cons": [
    {
      "title": "Titre clair résumant l'idée principale de l'argument Contre 1",
      "summary": "Résumé détaillé, fidèle et très compréhensible de ce qu'a expliqué cet expert...",
      "expert": "Nom Prénom — Fonction / compétence",
      "source": "Nom du média / lieu de l'interview ou de l'article",
      "date": "Mois Année"
    }
  ],
  "synthesis": {
    "figures": [
      { "value": "Chiffre clé 1", "label": "Ce que mesure ce chiffre clairement", "source": "Institution / Étude" },
      { "value": "Chiffre clé 2", "label": "...", "source": "..." }
    ],
    "compromises": [
      "<strong>Piste d'équilibre 1 :</strong> ...",
      "<strong>Piste d'équilibre 2 :</strong> ...",
      "<strong>Piste d'équilibre 3 :</strong> ..."
    ]
  },
  "quiz": {
    "openQuestions": [
      { "question": "...", "sampleAnswer": "..." },
      { "question": "...", "sampleAnswer": "..." }
    ]
  }
}`;

        let generated;
        try {
          const searchRes = await callGeminiJSON(prompt, true);
          generated = searchRes.parsed;
        } catch {
          generated = await callGeminiJSON(prompt, false);
        }

        if (!Array.isArray(generated?.pros) || generated.pros.length < 3 || !Array.isArray(generated?.cons) || generated.cons.length < 3) {
          throw new Error("Le dossier généré était incomplet, veuillez relancer.");
        }

        setLoading(true, 'Mise en page du débat...', 'Préparation des 6 fiches sourcées et du quiz...', 90);

        const newId = 'debat-' + Date.now();
        const newDebate = {
          id: newId,
          category: generated.category || theme,
          readTime: generated.readTime || '6 min de lecture',
          title: generated.title || customDebate || 'Nouveau débat d’actualité',
          context: generated.context || '',
          pros: generated.pros.slice(0, 3),
          cons: generated.cons.slice(0, 3),
		  synthesis: {
       figures: Array.isArray(generated.synthesis?.figures) ? generated.synthesis.figures.slice(0, 4) : [],
       compromises: Array.isArray(generated.synthesis?.compromises) ? generated.synthesis.compromises.slice(0, 3) : []
     },
          quiz: {
            openQuestions: Array.isArray(generated.quiz?.openQuestions) && generated.quiz.openQuestions.length >= 2
              ? generated.quiz.openQuestions.slice(0, 2)
              : [
                  {
                    question: "Résumez de mémoire avec vos propres mots deux arguments majeurs du camp « Pour » et deux arguments majeurs du camp « Contre ».",
                    sampleAnswer: "Reprenez les idées directrices exposées dans les trois fiches Pour et les trois fiches Contre du dossier."
                  },
                  {
                    question: "Quel est selon vous le point de tension principal qui explique que ces experts arrivent à des conclusions opposées ?",
                    sampleAnswer: "Comparez la priorité donnée par chaque camp (efficacité immédiate, précaution, liberté individuelle, faisabilité économique ou impact social)."
                  }
                ]
          }
        };

        appState.debates[newId] = newDebate;
   document.getElementById('custom-debate-input').value = '';
   saveState();
   refreshUIAfterBackgroundGen('debats');
   showToast(`Nouveau débat ajouté : « ${newDebate.title} » !`, 'success');
        showToast(`Nouveau débat prêt : « ${newDebate.title} » !`, 'success');
      } catch (err) {
        console.warn('Génération IA interrompue :', err);
        showToast("Nouveau dossier indisponible pour l'instant.", 'info');
      } finally {
        setLoading(false);
      }
    }

    async function evaluateDebateAnswersGemini(debate, openQs, userAnswers) {
      const prosSummary = (debate.pros || []).map((p, i) => `Pour #${i + 1}: ${p.title} — ${p.summary}`).join('\n');
      const consSummary = (debate.cons || []).map((c, i) => `Contre #${i + 1}: ${c.title} — ${c.summary}`).join('\n');

      const prompt = `Tu es un correcteur bienveillant et souple sur le débat : "${debate.title}".
Arguments de référence du dossier :
${prosSummary}
${consSummary}

RÈGLES DE SOUPLESSE :
1. Le lecteur utilise ses propres mots de non-spécialiste et n'a JAMAIS besoin de citer les noms d'experts, médias ou chiffres exacts.
2. Dès que le sens général des arguments demandés est compris et cohérent (même résumé simplement ou de façon concise), mets OBLIGATOIREMENT "isCorrect": true !
3. Ne mets "isCorrect": false que si le lecteur confond les camps, fait un contresens complet ou ne cite qu'un seul argument quand on en demande deux.

Question 1 : ${openQs[0]?.question}
Réponse du lecteur 1 : ${userAnswers[0]}

Question 2 : ${openQs[1]?.question}
Réponse du lecteur 2 : ${userAnswers[1]}

Réponds UNIQUEMENT en JSON valide :
{
  "reviews": [
    { "isCorrect": true, "verdict": "Bonne réponse", "feedback": "Retour encourageant en 1 ou 2 phrases." },
    { "isCorrect": true, "verdict": "Bonne réponse", "feedback": "Retour encourageant en 1 ou 2 phrases." }
  ]
}`;
      const res = await callGeminiJSON(prompt, false);
      return Array.isArray(res) ? res : res?.reviews || null;
    }
	
    async function generateLiveActu() {
      const existingTitles = Object.values(appState.actus).map(a => a.title).join(' | ');
      const todayFr = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

      try {
        setLoading(
          true,
          'Recherche des actualités du jour...',
          'Vérification des sources en direct avec Google Search et rédaction du dossier factuel...',
          50
        );

        const prompt = `Nous sommes le ${todayFr}. Tu es un grand journaliste d'investigation scientifique et géopolitique au style précis, factuel et captivant comme un polar documentaire.
Utilise Google Search pour trouver une véritable actualité majeure et vérifiée du jour ou des derniers jours (avancée scientifique, IA, mathématiques, espace ou événement mondial marquant).
Évite de répéter exactement ces dossiers déjà présents : [${existingTitles}].

CONSIGNES IMPÉRATIVES :
1. 100 % FACTUEL : Dates exactes, noms des chercheurs, institutions, pays, chiffres vérifiés. N'invente aucun fait.
2. AUCUN EFFET MONDAIN : Interdiction d'écrire « racontez cela à vos amis », « brillez en dîner » ou d'interpeller artificiellement le lecteur. On veut uniquement l'histoire, le contexte, le mécanisme expliqué simplement et les enjeux réels.
3. Longueur du récit ("contentHtml") : environ 550 à 750 mots (4 à 5 minutes de lecture), structuré en 4 paragraphes HTML (<p class="dropcap"> pour le premier paragraphe, puis <p>, avec <strong> et <em>).

Réponds UNIQUEMENT avec un objet JSON valide respectant strictement ce schéma (sans texte autour) :
{
  "group": "sciences",
  "categoryLabel": "🔬 Sciences & IA ou 🌍 Monde (avec emoji)",
  "dateLabel": "Date précise de l'événement",
  "readTime": "4 min de lecture",
  "title": "Titre factuel et percutant de l'actualité",
  "subtitle": "Résumé clair de l'actualité en 2 phrases pour l'aperçu",
  "keyFacts": [
    "<strong>Le fait :</strong> ...",
    "<strong>Le décryptage :</strong> ...",
    "<strong>L'enjeu :</strong> ..."
  ],
  "contentHtml": "<p class=\\"dropcap\\">...</p><p>...</p><p>...</p><p>...</p>"
}`;

        const { parsed, sources } = await callGeminiJSON(prompt, true);
        setLoading(true, 'Mise sous presse...', 'Ajout des sources vérifiées...', 90);

        const newId = 'actu-' + Date.now();
        const groupVal = parsed.group === 'monde' ? 'monde' : 'sciences';

        const newActu = {
          id: newId,
          group: groupVal,
          categoryLabel: parsed.categoryLabel || (groupVal === 'monde' ? '🌍 Monde' : '🔬 Sciences & IA'),
          dateLabel: parsed.dateLabel || todayFr,
          readTime: parsed.readTime || '4 min de lecture',
          title: parsed.title || 'Nouvelle dépêche vérifiée',
          subtitle: parsed.subtitle || '',
          keyFacts: Array.isArray(parsed.keyFacts) ? parsed.keyFacts.slice(0, 4) : [],
          contentHtml: parsed.contentHtml || '<p>Dossier généré.</p>',
          sources: sources || []
        };

        appState.actus[newId] = newActu;
		saveState();
		refreshUIAfterBackgroundGen('actus');
        showToast(`Nouvelle actualité ajoutée : « ${newActu.title} »`, 'success');
      } catch (err) {
        console.warn('Génération IA interrompue :', err);
        showToast("Nouveau dossier indisponible pour l'instant.", 'info');
      } finally {
        setLoading(false);
      }
    }

    async function handleGenerateBookClick() {
      const theme = document.getElementById('book-theme-select').value;
      const customBook = document.getElementById('custom-book-input').value.trim();
      const existingTitles = Object.values(appState.books).map(b => b.title).join(', ');

      try {
		document.getElementById('book-gen-panel')?.classList.add('hidden');
        setLoading(
          true,
          customBook ? `Enquête sur « ${customBook} »...` : 'Sélection d’un best-seller captivant...',
          'Rédaction intégrale du récit façon polar (10-15 min) + synthèse finale et 3 questions ouvertes...',
          45
        );

        const prompt = `Tu es un brillant auteur de polars francophones doublé d'un vulgarisateur hors pair.
Rédige le résumé complet, approfondi et ultra-captivant (entre 1800 et 2400 mots, soit 10 à 15 minutes de lecture) d'un grand livre best-seller mondial de non-fiction accessible pour un débutant.
${customBook ? `Livre demandé par l'utilisateur : "${customBook}".` : `Thématique choisie : "${theme}". Choisis un incontournable mondialement connu mais PAS dans cette liste déjà lue : [${existingTitles}].`}

CONSIGNES IMPÉRATIVES :
1. Réécris tout avec TES PROPRES MOTS en français, avec le souffle narratif, le suspense, les scènes concrètes et l'accroche d'un excellent polar / roman d'enquête.
2. Structure le champ "contentHtml" avec des balises HTML propres (<p class="dropcap"> pour le tout premier paragraphe, puis <p>, <h3> pour 4 grands chapitres numérotés I. II. III. IV., <blockquote>, <strong>, <em>).
3. UN SEUL ENCART DE SYNTHÈSE FINALE ("finalSummary") : rédige 5 ou 6 points denses et limpides fusionnant les idées principales et les clés à retenir du livre (pas de section « passage à l'action » séparée).
4. COHÉRENCE STRICTE & 1 SEULE QUESTION PAR ITEM : Le quiz contient EXCLUSIVEMENT 3 questions ouvertes courtes. Chaque question ne doit poser qu'UNE SEULE question simple et ciblée (interdiction absolue de regrouper 2 ou 3 sous-questions avec des « et pourquoi... et comment... » dans un même item), et sa réponse doit figurer clairement dans "finalSummary".
Réponds UNIQUEMENT avec un objet JSON valide respectant exactement cette structure :
{
  "title": "Titre français connu du livre",
  "author": "Nom de l'auteur + courte présentation",
  "category": "Catégorie courte",
  "readTime": "12 min de lecture",
  "wordCount": 2100,
  "hook": "Citation d'accroche mystérieuse façon polar en 2 phrases",
  "contentHtml": "<p class=\\"dropcap\\">...</p><h3>I. ...</h3><p>...</p>",
  "finalSummary": [
    "<strong>Idée & clé #1 :</strong> ...",
    "<strong>Idée & clé #2 :</strong> ...",
    "<strong>Idée & clé #3 :</strong> ...",
    "<strong>Idée & clé #4 :</strong> ...",
    "<strong>Idée & clé #5 :</strong> ..."
  ],
  "quiz": {
    "openQuestions": [
      { "question": "Question ouverte 1...", "sampleAnswer": "Réponse complète attendue 1..." },
      { "question": "Question ouverte 2...", "sampleAnswer": "Réponse complète attendue 2..." },
      { "question": "Question ouverte 3...", "sampleAnswer": "Réponse complète attendue 3..." }
    ]
  }
}`;

        const generated = await callGeminiJSON(prompt);
        setLoading(true, 'Mise sous scellés...', 'Finalisation de la synthèse unique et des 3 questions ouvertes...', 90);

        const newId = 'book-' + Date.now();
        const nextNumber = Object.keys(appState.books).length + 1;
        const newBook = {
          id: newId,
          sealNumber: nextNumber,
          dateLabel: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
          title: generated.title || customBook || 'Nouveau Dossier',
          author: generated.author || 'Auteur Best-Seller',
          category: generated.category || theme,
          readTime: generated.readTime || '12 min de lecture',
          wordCount: Number(generated.wordCount) || 2100,
          hook: generated.hook || '',
          contentHtml: generated.contentHtml || '<p>Contenu généré.</p>',
          finalSummary: Array.isArray(generated.finalSummary) ? generated.finalSummary : [],
          quiz: {
            openQuestions: Array.isArray(generated.quiz?.openQuestions) ? generated.quiz.openQuestions.slice(0, 3) : []
          }
        };

        appState.books[newId] = newBook;
        appState.books[newId] = newBook;
   document.getElementById('custom-book-input').value = '';
   saveState();
   refreshUIAfterBackgroundGen('livre');
   showToast(`Nouveau livre ajouté : « ${newBook.title} » !`, 'success');
        showToast(`Nouveau livre prêt : « ${newBook.title} » !`, 'success');
} catch (err) {
        console.warn('Génération IA interrompue :', err);
        showToast("Nouveau dossier indisponible pour l'instant.", 'info');
      } finally {
        setLoading(false);
      }
    }

    async function generateNewEpisodeForCurrentRubrique(forcedRubriqueId = null) {
      const rubId = forcedRubriqueId || appState.activeRubriqueId;
      const rubMeta = RUBRIQUES_META.find(r => r.id === rubId) || RUBRIQUES_META[0];
      const existingCaps = Object.values(appState.capsules)
        .filter(c => c.rubriqueId === rubId)
        .map(c => c.title)
        .join(', ');

      try {
        setLoading(
          true,
          `Nouvel épisode : ${rubMeta.title}`,
          'Ouverture des archives et rédaction factuelle du dossier (3-4 min)...',
          55
        );

        const prompt = `Tu es un auteur d'enquêtes documentaires au style précis, tendu et captivant comme un bon polar.
Rédige un nouvel épisode inédit (environ 550 à 700 mots, 3 à 4 min de lecture) pour la rubrique : "${rubMeta.title}" (${rubMeta.promptHint}).
Sujets déjà traités à NE PAS répéter : [${existingCaps}].

CONSIGNES STRICTES :
1. Uniquement LES FAITS (historiques, scientifiques, artistiques, linguistiques, philosophiques ou géopolitiques), racontés avec le rythme prenant d'un dossier d'enquête.
2. INTERDICTION ABSOLUE d'utiliser des formules du type « racontez cela à vos amis », « posez la question à vos invités au dîner », « en soirée » ou d'interpeller artificiellement le lecteur. Pas d'accroche mondaine, uniquement l'histoire et les faits vérifiables.
3. Champ "contentHtml" en HTML propre (<p class="dropcap"> pour le 1er paragraphe, puis 3 ou 4 <p>, avec <strong> et <em>).

Réponds UNIQUEMENT en JSON valide :
{
  "title": "Titre factuel et accrocheur de l'épisode",
  "subtitle": "Sous-titre précis résumant l'enjeu en une phrase",
  "readTime": "4 min de lecture",
  "contentHtml": "<p class=\\"dropcap\\">...</p><p>...</p>"
}`;

        const gen = await callGeminiJSON(prompt);
        const capId = `cap-${rubId}-${Date.now()}`;
        const newCap = {
          id: capId,
          rubriqueId: rubId,
          dateLabel: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
          title: gen.title || `Nouvelle enquête — ${rubMeta.title}`,
          subtitle: gen.subtitle || '',
          readTime: gen.readTime || '4 min de lecture',
          contentHtml: gen.contentHtml || '<p>Épisode généré.</p>'
        };

        appState.capsules[capId] = newCap;
		saveState();
		refreshUIAfterBackgroundGen('pieces');
        showToast(`Nouvelle pièce débloquée : « ${newCap.title} » !`, 'success');
      } catch (err) {
        console.warn('Génération IA interrompue :', err);
        showToast("Nouveau dossier indisponible pour l'instant.", 'info');
      } finally {
        setLoading(false);
      }
    }

    function generateRandomCapsule() {
      const randomRub = RUBRIQUES_META[Math.floor(Math.random() * RUBRIQUES_META.length)];
      generateNewEpisodeForCurrentRubrique(randomRub.id);
    }

    async function evaluateOpenAnswersGemini(bookTitle, openQs, userAnswers) {
      const questionsBlock = openQs.map((oq, i) => (
        `Question ${i + 1} : ${oq?.question}\nIdée de référence ${i + 1} : ${oq?.sampleAnswer}\nRéponse du lecteur ${i + 1} : ${userAnswers[i] || ''}`
      )).join('\n\n');

      const prompt = `Tu es un lecteur-correcteur bienveillant, souple et intelligent qui évalue la compréhension globale du livre "${bookTitle}".

RÈGLES D'OR DE SOUPLESSE (TRÈS IMPORTANT) :
1. Valorise la reformulation personnelle ! Si le lecteur exprime la bonne intuition, le bon mécanisme ou l'idée générale avec ses propres mots courants (ex: dire "comprendre l'autre sans être d'accord" pour l'empathie tactique, ou "lui renvoyer le problème pour qu'il trouve la solution à notre place" pour les questions en Comment), tu DOIS mettre "isCorrect": true !
2. N'exige JAMAIS le vocabulaire technique exact ni tous les détails secondaires de l'idée de référence. Une seule idée juste qui répond au cœur de la question suffit largement pour valider ("isCorrect": true).
3. Ne mets "isCorrect": false QUE si la réponse est clairement à contresens, hors-sujet ou vide de sens.
4. Dans "feedback", félicite brièvement et complète éventuellement d'une nuance utile si "isCorrect" est true.

${questionsBlock}

Réponds UNIQUEMENT en JSON valide avec exactement ${openQs.length} éléments dans "reviews" :
{
  "reviews": [
    { "isCorrect": true, "verdict": "Bonne réponse", "feedback": "Commentaire encourageant et naturel en 1 ou 2 phrases." }
  ]
}`;
      const res = await callGeminiJSON(prompt);
      return Array.isArray(res) ? res : res?.reviews || null;
    }

    // =========================================================
    // 11. MODALE PARAMÈTRES, CLÉ API & INSTALLATION PWA
    // =========================================================
    function openSettingsModal() {
      const modal = document.getElementById('settings-modal');
	  const autoCheck = document.getElementById('auto-gen-checkbox');
      if (autoCheck) autoCheck.checked = appState.autoGenerateWhenEmpty !== false;
      const input = document.getElementById('gemini-key-input');
      const iconInput = document.getElementById('github-icon-url-input');
      if (input) input.value = getPersonalApiKey();
      if (iconInput) iconInput.value = getSavedIconUrl();
      if (modal) modal.classList.remove('hidden');
      updateGlobalBadges();
    }

    function closeSettingsModal() {
      const modal = document.getElementById('settings-modal');
      if (modal) modal.classList.add('hidden');
    }

    function saveApiKey() {
      const input = document.getElementById('gemini-key-input');
      const val = (input?.value || '').trim();
      try {
        if (val) {
          localStorage.setItem(API_KEY_STORAGE, val);
          showToast('Clé API Gemini sauvegardée.', 'success');
        } else {
          localStorage.removeItem(API_KEY_STORAGE);
          showToast('Clé API effacée (mode intégré actif).');
        }
      } catch (err) {
        showToast("Impossible d'enregistrer la clé API.", 'error');
      }
      updateGlobalBadges();
    }

    function clearApiKey() {
      try {
        localStorage.removeItem(API_KEY_STORAGE);
        const input = document.getElementById('gemini-key-input');
        if (input) input.value = '';
        updateGlobalBadges();
        showToast('Clé API effacée.');
      } catch (err) {
        showToast("Erreur lors de l'effacement de la clé.", 'error');
      }
    }

    function getSavedIconUrl() {
      try {
        return (localStorage.getItem(ICON_URL_STORAGE) || '').trim();
      } catch {
        return '';
      }
    }

    function saveGithubIconUrl() {
      const input = document.getElementById('github-icon-url-input');
      const rawUrl = (input?.value || '').trim();
      if (!rawUrl) {
        localStorage.removeItem(ICON_URL_STORAGE);
        setupDynamicPWA();
        showToast('Icône par défaut rétablie.');
        return;
      }
      if (!/^https?:\/\//i.test(rawUrl)) {
        showToast('Entrez une URL complète commençant par https://', 'error');
        return;
      }
      localStorage.setItem(ICON_URL_STORAGE, rawUrl);
      setupDynamicPWA();
      showToast('Icône GitHub appliquée au manifeste PWA !', 'success');
    }

    function setupDynamicPWA() {
      try {
        let link = document.querySelector('link[rel="manifest"]');
        if (!link) {
          link = document.createElement('link');
          link.rel = 'manifest';
          document.head.appendChild(link);
        }
        link.href = './manifest.json';

        if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
          navigator.serviceWorker.register('./sw.js').catch(err => {
            console.warn('Enregistrement sw.js ignoré:', err);
          });
        }
      } catch (e) {
        console.warn('Configuration PWA ignorée:', e);
      }

      window.addEventListener('beforeinstallprompt', e => {
        e.preventDefault();
        deferredInstallPrompt = e;
        const btn = document.getElementById('pwa-install-btn');
        if (btn) btn.classList.remove('hidden');
      });
    }

    async function triggerNativePwaInstall() {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById('pwa-install-btn').classList.add('hidden');
    }

    function downloadStandalonePWA() {
      try {
        const htmlContent = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
        const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'filecture_pwa.html';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('Fichier Filecture PWA téléchargé avec succès !', 'success');
      } catch (err) {
        showToast('Erreur lors du téléchargement du fichier.', 'error');
      }
    }

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }
	
	// =========================================================
    // 11B. AUTO-GÉNÉRATION QUAND UNE CATÉGORIE EST À 0 NON LU
    // =========================================================
    let autoGenRunning = false;
    const autoGenCooldown = {}; // Évite de boucler en cas d'erreur réseau/API

    function toggleAutoGenSetting(enabled) {
      appState.autoGenerateWhenEmpty = Boolean(enabled);
      saveState();
      showToast(
        appState.autoGenerateWhenEmpty
          ? 'Réapprovisionnement automatique activé !'
          : 'Réapprovisionnement automatique désactivé.'
      );
      if (appState.autoGenerateWhenEmpty) {
        checkAndAutoGenerateIfNeeded(appState.activeSpace);
      }
    }

    async function checkAndAutoGenerateIfNeeded(space) {
      if (appState.autoGenerateWhenEmpty === false) return;
      if (autoGenRunning) return;
      if (!navigator.onLine) return;
      if (!getPersonalApiKey() && !apiKey) return;

      const unreadBooksCount = Object.values(appState.books).filter(b => !appState.completedBooks?.[b.id]).length;
      const unreadDebatesCount = Object.values(appState.debates).filter(d => !appState.completedDebates?.[d.id]).length;
      const unreadActusCount = Object.values(appState.actus).filter(a => !appState.completedActus?.[a.id]).length;

      // On regarde le thème sélectionné (ou le dernier thème actif) dans Cultures
      const activeRubFilter =
        appState.cultureFilter && appState.cultureFilter !== 'all'
          ? appState.cultureFilter
          : (appState.activeRubriqueId || null);

      const unreadCapsInActiveTheme = activeRubFilter
        ? Object.values(appState.capsules).filter(
            c => c.rubriqueId === activeRubFilter && !appState.completedCapsules?.[c.id]
          ).length
        : Object.values(appState.capsules).filter(c => !appState.completedCapsules?.[c.id]).length;

      let target = null;
      let targetRubriqueId = null;

      if (space === 'livre' && unreadBooksCount === 0) target = 'book';
      else if (space === 'debats' && unreadDebatesCount === 0) target = 'debate';
      else if (space === 'pieces' && unreadCapsInActiveTheme === 0) {
        target = 'capsule';
        targetRubriqueId = activeRubFilter;
      } else if (space === 'actus' && unreadActusCount === 0) target = 'actu';
      else if (space === 'aujourd-hui') {
        if (unreadBooksCount === 0) target = 'book';
        else if (unreadDebatesCount === 0) target = 'debate';
        else if (unreadActusCount === 0) target = 'actu';
      }

      if (!target) return;

      const now = Date.now();
      if (autoGenCooldown[target] && now - autoGenCooldown[target] < 60000) return;
      autoGenCooldown[target] = now;
      autoGenRunning = true;

      let succeeded = false;
      try {
        if (target === 'book') {
          const sel = document.getElementById('book-theme-select');
          if (sel) sel.value = 'Surprise incontournable tous thèmes';
          const inp = document.getElementById('custom-book-input');
          if (inp) inp.value = '';
          const beforeCount = Object.keys(appState.books).length;
          await handleGenerateBookClick();
          succeeded = Object.keys(appState.books).length > beforeCount;
        } else if (target === 'debate') {
          const sel = document.getElementById('debate-theme-select');
          if (sel) sel.value = "Surprise grand débat d'actualité";
          const inp = document.getElementById('custom-debate-input');
          if (inp) inp.value = '';
          const beforeCount = Object.keys(appState.debates).length;
          await handleGenerateDebateClick();
          succeeded = Object.keys(appState.debates).length > beforeCount;
        } else if (target === 'capsule') {
          const beforeCount = Object.keys(appState.capsules).length;
          if (targetRubriqueId) {
            await generateNewEpisodeForCurrentRubrique(targetRubriqueId);
          } else {
            await generateRandomCapsule();
          }
          succeeded = Object.keys(appState.capsules).length > beforeCount;
        } else if (target === 'actu') {
          const beforeCount = Object.keys(appState.actus).length;
          await generateLiveActu();
          succeeded = Object.keys(appState.actus).length > beforeCount;
        }
      } finally {
        autoGenRunning = false;
        const readingNow = typeof isCurrentlyReadingArticle === 'function' && isCurrentlyReadingArticle();
        if (succeeded && !readingNow && appState.activeSpace === 'aujourd-hui') {
          renderTodaySpace();
          setTimeout(() => checkAndAutoGenerateIfNeeded('aujourd-hui'), 400);
        }
      }
    }

    // =========================================================
    // 12. DÉMARRAGE DE L'APPLICATION
    // =========================================================
    window.addEventListener('DOMContentLoaded', () => {
      loadState();
      applyTheme();
      applyAppIcon();
      setupDynamicPWA();
      switchSpace(appState.activeSpace || 'aujourd-hui');
      applyFontSize();
      updateGlobalBadges();
      updateReadingProgress();
    });
	
	// =========================================================
    // 13. FINITIONS VISUELLES : A-/A+ EN LECTURE & ICÔNES SVG
    // =========================================================
    const UI_SVGS = {
      starEmpty: `<svg class="w-4 h-4 text-slate-500 dark:text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"/></svg>`,
      starFull: `<svg class="w-4 h-4 text-ambre-500" fill="currentColor" viewBox="0 0 24 24"><path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"/></svg>`,
      trash: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.85" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"/></svg>`,
      calendar: `<svg class="w-3.5 h-3.5 inline-block -mt-0.5 mr-1 opacity-75 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path stroke-linecap="round" d="M16 2v4M8 2v4M3 10h18"/></svg>`,
      clock: `<svg class="w-3.5 h-3.5 inline-block -mt-0.5 mr-1 opacity-75 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 7v5l3 2"/></svg>`,
      link: `<svg class="w-3.5 h-3.5 shrink-0 opacity-80" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/></svg>`
    };

    // Remplace l'étoile texte par une étoile vectorielle nette
    updateFavoriteButtonUI = function(type, id, btnId) {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      const fav = isFavorited(type, id);
      btn.innerHTML = fav ? UI_SVGS.starFull : UI_SVGS.starEmpty;
      btn.classList.toggle('border-ambre-500', fav);
      btn.classList.toggle('bg-ambre-500/15', fav);
    };

    // Injecte les boutons A- / A+ uniquement dans l'en-tête des 4 pages de lecture
    // Boutons A- / A+ désactivés pour garder l'en-tête sur une seule ligne épurée
    function injectReaderFontControls() {}

    // Remplace automatiquement les émojis utilitaires (🗑️, 📅, ⏱️, 🔗) par des icônes SVG
    function upgradeDynamicIcons() {
      const mainEl = document.querySelector('main');
      if (!mainEl) return;

      mainEl.querySelectorAll('button[onclick*="requestDeleteItem"]:not([data-svg="1"])').forEach(btn => {
        btn.setAttribute('data-svg', '1');
        btn.innerHTML = UI_SVGS.trash;
      });

      mainEl.querySelectorAll('span:not([data-svg="1"])').forEach(sp => {
        if (sp.children.length > 0) return;
        const txt = sp.textContent || '';
        if (txt.startsWith('📅 ')) {
          sp.setAttribute('data-svg', '1');
          sp.innerHTML = UI_SVGS.calendar + escapeHtml(txt.slice(2).trim());
        } else if (txt.startsWith('⏱️ ')) {
          sp.setAttribute('data-svg', '1');
          sp.innerHTML = UI_SVGS.clock + escapeHtml(txt.slice(2).trim());
        } else if (txt.trim() === '🔗') {
          sp.setAttribute('data-svg', '1');
          sp.innerHTML = UI_SVGS.link;
        }
      });
    }

    window.addEventListener('DOMContentLoaded', () => {
      injectReaderFontControls();
      upgradeDynamicIcons();

      const mainEl = document.querySelector('main');
      if (mainEl && window.MutationObserver) {
        const obs = new MutationObserver(() => {
          obs.disconnect();
          upgradeDynamicIcons();
          obs.observe(mainEl, { childList: true, subtree: true });
        });
        obs.observe(mainEl, { childList: true, subtree: true });
      }
    });
	
	function updateDynamicCalendarIcon() {
      const dayEl = document.getElementById('nav-today-day');
      if (dayEl) {
        dayEl.textContent = String(new Date().getDate()).padStart(2, '0');
      }
    }

    updateDynamicCalendarIcon();
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) updateDynamicCalendarIcon();
    });
	
	// =========================================================
    // MODE LECTURE TRANQUILLE (MASQUAGE AUTO DE LA BARRE DU BAS)
    // =========================================================
    let lastQuietScrollY = window.scrollY || 0;
    let quietScrollTicking = false;

    function setQuietNavHidden(hidden) {
      const navEl = document.querySelector('nav[aria-label="Navigation principale"]');
      if (!navEl) return;
      navEl.classList.toggle('quiet-nav-hidden', Boolean(hidden));
    }

    function updateQuietReadingMode() {
      const currentY = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
      const readingNow = typeof isCurrentlyReadingArticle === 'function' && isCurrentlyReadingArticle();

      // Hors lecture d'article ou tout en haut : toujours visible
      if (!readingNow || currentY <= 48) {
        setQuietNavHidden(false);
        lastQuietScrollY = currentY;
        quietScrollTicking = false;
        return;
      }

      const deltaY = currentY - lastQuietScrollY;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const nearBottom = docHeight > 0 && currentY >= docHeight - 90;

      if (nearBottom) {
        // Fin d'article : on réaffiche la barre pour faciliter le passage à l'étape suivante
        setQuietNavHidden(false);
      } else if (deltaY > 10) {
        // Défilement vers le bas : immersion maximale
        setQuietNavHidden(true);
      } else if (deltaY < -8) {
        // Remontée même légère : réapparition immédiate de la navigation
        setQuietNavHidden(false);
      }

      lastQuietScrollY = currentY;
      quietScrollTicking = false;
    }

    window.addEventListener('scroll', () => {
      if (!quietScrollTicking) {
        quietScrollTicking = true;
        requestAnimationFrame(updateQuietReadingMode);
      }
    }, { passive: true });

    // Réaffiche toujours la barre lors d'un changement d'onglet ou d'ouverture/fermeture de vue
    document.addEventListener('click', () => {
      setTimeout(() => {
        lastQuietScrollY = Math.max(0, window.scrollY || 0);
        updateQuietReadingMode();
      }, 60);
    }, { passive: true });
	
	// Force le remplacement du logo par la flèche retour en lecture
    function forceHeaderLogoToggle() {
      const logoEl = document.getElementById('header-logo-img');
      const backBtn = document.getElementById('header-back-btn');
      const titleEl = document.getElementById('header-brand-title');
      if (!logoEl || !backBtn) return;

      const detailOpen =
        (appState.activeSpace === 'livre' && bookOpenMode) ||
        (appState.activeSpace === 'debats' && debateOpenMode) ||
        (appState.activeSpace === 'pieces' && pieceOpenMode) ||
        (appState.activeSpace === 'actus' && actuOpenMode);

      logoEl.style.display = detailOpen ? 'none' : 'block';
      backBtn.style.display = detailOpen ? 'flex' : 'none';
      if (titleEl) titleEl.style.display = 'block';
    }

    syncHeaderBackButton = forceHeaderLogoToggle;
    window.addEventListener('DOMContentLoaded', forceHeaderLogoToggle);
    document.addEventListener('click', () => setTimeout(forceHeaderLogoToggle, 50));
	
  </script>
</body>
</html>
