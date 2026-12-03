import type { Locale, Topic } from "@/lib/monitoring-model";

const en = {
  brand: "FIELDWORK",
  brandSubtitle: "The editorial observatory",
  radar: "Radar",
  sources: "Sources",
  dispatches: "Dispatches",
  scout: "Market scout",
  intelligence: "Intelligence",
  issue: "ISSUE 48 · WEEKLY BRIEF",
  heroTitle: "The world, newly published.",
  heroLead: "A considered view of where travel culture is moving next.",
  sample: "SAMPLE EDITION",
  live: "PRIVATE WORKSPACE",
  trackedSources: "Sources tracked",
  newSignals: "New signals",
  coverageGaps: "Open territories",
  scanAll: "Scan due sources",
  scanNow: "Scan now",
  addSource: "Add a source",
  sourceLibrary: "Source library",
  sourceLibraryLead: "A first reading list across independent travel, hospitality and art de vivre.",
  articleFeed: "Latest dispatches",
  allDispatches: "All dispatches",
  newPage: "New page",
  updatedPage: "Updated article",
  allTypes: "All signals",
  allLanguages: "All languages",
  emptyFeed: "No dispatches match these filters.",
  sourceName: "Publication name",
  sourceUrl: "Website address",
  sourceRegion: "Region",
  sourceLanguage: "Language",
  sourceTopic: "Editorial focus",
  sourceInterval: "Check interval",
  daily: "Daily",
  every3: "Every 3 days",
  weekly: "Weekly",
  every2Weeks: "Every 2 weeks",
  active: "Active",
  scanning: "Scanning",
  paused: "Paused",
  nextCheck: "Next check",
  lastChecked: "Last checked",
  pause: "Pause source",
  resume: "Resume source",
  save: "Save source",
  cancel: "Cancel",
  added: "Source added to your workspace.",
  scanComplete: "Source scan completed.",
  scanError: "The scan could not be completed. Try again shortly.",
  discoverTitle: "A wider listening field.",
  discoverLead: "Find independent travel, lifestyle and hospitality voices across six languages.",
  findSources: "Find emerging sources",
  candidates: "Signals to review",
  onboard: "Add to sources",
  dismiss: "Dismiss",
  coverageTitle: "Where the conversation gathers.",
  coverageLead: "A small gap is a useful editorial beginning.",
  openTerritory: "Open territory",
  seasonalTitle: "Seasonal horizon",
  seasonalLead: "The first signs of the next travel season.",
  brandTitle: "Hospitality & brand signals",
  brandLead: "Names appearing across the monitored field.",
  pitchTitle: "A counter-story, in one clear line.",
  pitchLead: "Find an angle where competitor coverage leaves room to look closer.",
  destination: "Destination or subject",
  pitchTheme: "Editorial territory",
  generatePitch: "Shape an angle",
  pitchGenerating: "Finding a quieter angle…",
  angle: "The counter-story",
  brief: "Editorial brief",
  savePitch: "Save brief",
  samplePitch: "SAMPLE ANGLE",
  sourcesEmpty: "Add a publication to begin your private monitor.",
  authTitle: "A quieter view of the field.",
  authLead: "Sign in to enter your private editorial observatory.",
  email: "Email address",
  password: "Password",
  signIn: "Sign in",
  signUp: "Create account",
  continueGoogle: "Continue with Google",
  continueLovable: "Continue with Lovable",
  or: "or",
  switchToSignUp: "New here? Create an account",
  switchToSignIn: "Already have an account? Sign in",
  signOut: "Sign out",
  authError: "We couldn’t complete that sign-in. Please try again.",
  emailCheck: "Check your email to confirm your account, then return here to sign in.",
  passwordReset: "Choose a new password",
  newPassword: "New password",
  updatePassword: "Update password",
  back: "Back to sign in",
  destinations: "Destinations",
  stays: "Stays",
  gastronomy: "Gastronomy",
  wellness: "Wellbeing",
  shopping: "Shopping",
  more: "More",
  clearFilters: "Clear filters",
  showingSamples: "Sample signals are illustrative until a source is added and scanned.",
  noCandidates: "No new candidates yet. Run the scout to look further afield.",
  urlInvalid: "Enter a complete website address beginning with https://.",
  pitchError: "The pitch could not be created just now.",
  copyBrief: "Copy brief",
  copied: "Brief copied",
} as const;

type CopyKey = keyof typeof en;

const translations: Record<Locale, Record<CopyKey, string>> = {
  en,
  fr: {
    brand: "FIELDWORK", brandSubtitle: "L’observatoire éditorial", radar: "Radar", sources: "Sources", dispatches: "Dépêches", scout: "Veille du marché", intelligence: "Intelligence", issue: "NUMÉRO 48 · LE BRIEF", heroTitle: "Le monde vient de paraître.", heroLead: "Un regard attentif sur les prochains mouvements de la culture du voyage.", sample: "ÉDITION EXEMPLE", live: "ESPACE PRIVÉ", trackedSources: "Sources suivies", newSignals: "Nouveaux signaux", coverageGaps: "Territoires ouverts", scanAll: "Analyser les sources dues", scanNow: "Analyser", addSource: "Ajouter une source", sourceLibrary: "Répertoire des sources", sourceLibraryLead: "Une première lecture du voyage indépendant, de l’hospitalité et de l’art de vivre.", articleFeed: "Dernières dépêches", allDispatches: "Toutes les dépêches", newPage: "Nouvelle page", updatedPage: "Article mis à jour", allTypes: "Tous les signaux", allLanguages: "Toutes les langues", emptyFeed: "Aucune dépêche ne correspond à ces filtres.", sourceName: "Nom de la publication", sourceUrl: "Adresse du site", sourceRegion: "Région", sourceLanguage: "Langue", sourceTopic: "Thème éditorial", sourceInterval: "Fréquence de contrôle", daily: "Chaque jour", every3: "Tous les 3 jours", weekly: "Chaque semaine", every2Weeks: "Toutes les 2 semaines", active: "Active", scanning: "Analyse en cours", paused: "En pause", nextCheck: "Prochaine vérification", lastChecked: "Dernière vérification", pause: "Mettre en pause", resume: "Reprendre la source", save: "Enregistrer la source", cancel: "Annuler", added: "Source ajoutée à votre espace.", scanComplete: "Analyse terminée.", scanError: "L’analyse n’a pas abouti. Réessayez dans un instant.", discoverTitle: "Élargir le champ d’écoute.", discoverLead: "Repérez des voix indépendantes du voyage, du lifestyle et de l’hospitalité dans six langues.", findSources: "Chercher de nouvelles sources", candidates: "Signaux à examiner", onboard: "Ajouter aux sources", dismiss: "Ignorer", coverageTitle: "Là où la conversation se concentre.", coverageLead: "Un petit manque peut devenir un beau début éditorial.", openTerritory: "Territoire ouvert", seasonalTitle: "Horizon saisonnier", seasonalLead: "Les premiers signes de la prochaine saison du voyage.", brandTitle: "Signaux hôteliers et de marques", brandLead: "Les noms repérés dans le paysage suivi.", pitchTitle: "Un contre-récit, en une phrase juste.", pitchLead: "Trouver un angle là où la couverture concurrente laisse place à un autre regard.", destination: "Destination ou sujet", pitchTheme: "Territoire éditorial", generatePitch: "Trouver un angle", pitchGenerating: "À la recherche d’un angle plus discret…", angle: "Le contre-récit", brief: "Brief éditorial", savePitch: "Enregistrer le brief", samplePitch: "ANGLE EXEMPLE", sourcesEmpty: "Ajoutez une publication pour démarrer votre veille privée.", authTitle: "Un regard plus calme sur le paysage.", authLead: "Connectez-vous pour accéder à votre observatoire éditorial privé.", email: "Adresse e-mail", password: "Mot de passe", signIn: "Se connecter", signUp: "Créer un compte", continueGoogle: "Continuer avec Google", continueLovable: "Continuer avec Lovable", or: "ou", switchToSignUp: "Nouveau ici ? Créer un compte", switchToSignIn: "Vous avez déjà un compte ? Connexion", signOut: "Se déconnecter", authError: "La connexion n’a pas abouti. Veuillez réessayer.", emailCheck: "Confirmez votre compte depuis votre e-mail, puis revenez vous connecter.", passwordReset: "Choisir un nouveau mot de passe", newPassword: "Nouveau mot de passe", updatePassword: "Mettre à jour le mot de passe", back: "Retour à la connexion", destinations: "Destinations", stays: "Hébergements", gastronomy: "Gastronomie", wellness: "Bien-être", shopping: "Shopping", more: "Plus", clearFilters: "Effacer les filtres", showingSamples: "Les signaux exemples sont indicatifs jusqu’à l’ajout et l’analyse d’une source.", noCandidates: "Aucune nouvelle source pour l’instant. Lancez la veille pour élargir le champ.", urlInvalid: "Saisissez une adresse complète commençant par https://.", pitchError: "Le brief n’a pas pu être créé pour le moment.", copyBrief: "Copier le brief", copied: "Brief copié",
  },
  es: {
    brand: "FIELDWORK", brandSubtitle: "Observatorio editorial", radar: "Radar", sources: "Fuentes", dispatches: "Novedades", scout: "Explorar mercado", intelligence: "Inteligencia", issue: "NÚMERO 48 · BOLETÍN", heroTitle: "El mundo acaba de publicarse.", heroLead: "Una mirada atenta a los próximos movimientos de la cultura viajera.", sample: "EDICIÓN DE MUESTRA", live: "ESPACIO PRIVADO", trackedSources: "Fuentes seguidas", newSignals: "Nuevas señales", coverageGaps: "Territorios libres", scanAll: "Revisar fuentes pendientes", scanNow: "Revisar ahora", addSource: "Añadir una fuente", sourceLibrary: "Biblioteca de fuentes", sourceLibraryLead: "Una primera lectura de viajes independientes, hospitalidad y estilo de vida.", articleFeed: "Últimas novedades", allDispatches: "Todas las novedades", newPage: "Página nueva", updatedPage: "Artículo actualizado", allTypes: "Todas las señales", allLanguages: "Todos los idiomas", emptyFeed: "No hay novedades con estos filtros.", sourceName: "Nombre de la publicación", sourceUrl: "Dirección del sitio web", sourceRegion: "Región", sourceLanguage: "Idioma", sourceTopic: "Tema editorial", sourceInterval: "Frecuencia de revisión", daily: "Diaria", every3: "Cada 3 días", weekly: "Semanal", every2Weeks: "Cada 2 semanas", active: "Activa", scanning: "Revisando", paused: "En pausa", nextCheck: "Próxima revisión", lastChecked: "Última revisión", pause: "Pausar fuente", resume: "Reanudar fuente", save: "Guardar fuente", cancel: "Cancelar", added: "Fuente añadida al espacio.", scanComplete: "Revisión completada.", scanError: "No se pudo completar la revisión. Inténtalo de nuevo en un momento.", discoverTitle: "Un campo de escucha más amplio.", discoverLead: "Descubre voces independientes de viajes, estilo de vida y hospitalidad en seis idiomas.", findSources: "Buscar nuevas fuentes", candidates: "Señales por revisar", onboard: "Añadir a fuentes", dismiss: "Descartar", coverageTitle: "Donde se concentra la conversación.", coverageLead: "Un pequeño vacío puede ser un buen comienzo editorial.", openTerritory: "Territorio abierto", seasonalTitle: "Horizonte estacional", seasonalLead: "Las primeras señales de la próxima temporada viajera.", brandTitle: "Señales de hoteles y marcas", brandLead: "Nombres que aparecen en el panorama observado.", pitchTitle: "Una historia alternativa, en una frase clara.", pitchLead: "Busca un ángulo donde la cobertura ajena deja espacio para otra mirada.", destination: "Destino o tema", pitchTheme: "Territorio editorial", generatePitch: "Crear un ángulo", pitchGenerating: "Buscando una mirada más sutil…", angle: "La historia alternativa", brief: "Brief editorial", savePitch: "Guardar brief", samplePitch: "ÁNGULO DE MUESTRA", sourcesEmpty: "Añade una publicación para iniciar tu seguimiento privado.", authTitle: "Una mirada más serena al panorama.", authLead: "Inicia sesión para entrar en tu observatorio editorial privado.", email: "Correo electrónico", password: "Contraseña", signIn: "Iniciar sesión", signUp: "Crear cuenta", continueGoogle: "Continuar con Google", continueLovable: "Continuar con Lovable", or: "o", switchToSignUp: "¿Primera vez aquí? Crea una cuenta", switchToSignIn: "¿Ya tienes una cuenta? Inicia sesión", signOut: "Cerrar sesión", authError: "No se pudo completar el acceso. Inténtalo de nuevo.", emailCheck: "Confirma tu cuenta desde el correo y vuelve para iniciar sesión.", passwordReset: "Elige una nueva contraseña", newPassword: "Nueva contraseña", updatePassword: "Actualizar contraseña", back: "Volver al inicio de sesión", destinations: "Destinos", stays: "Alojamientos", gastronomy: "Gastronomía", wellness: "Bienestar", shopping: "Compras", more: "Más", clearFilters: "Borrar filtros", showingSamples: "Las señales de muestra son orientativas hasta añadir y revisar una fuente.", noCandidates: "Aún no hay candidatas. Ejecuta la búsqueda para ampliar el radar.", urlInvalid: "Escribe una dirección completa que empiece por https://.", pitchError: "No se pudo crear el brief ahora.", copyBrief: "Copiar brief", copied: "Brief copiado",
  },
  it: {
    brand: "FIELDWORK", brandSubtitle: "Osservatorio editoriale", radar: "Radar", sources: "Fonti", dispatches: "Novità", scout: "Esplora il mercato", intelligence: "Intelligence", issue: "NUMERO 48 · RASSEGNA", heroTitle: "Il mondo, appena pubblicato.", heroLead: "Uno sguardo attento ai prossimi movimenti della cultura del viaggio.", sample: "EDIZIONE DI ESEMPIO", live: "SPAZIO PRIVATO", trackedSources: "Fonti monitorate", newSignals: "Nuovi segnali", coverageGaps: "Territori liberi", scanAll: "Controlla le fonti in scadenza", scanNow: "Controlla ora", addSource: "Aggiungi una fonte", sourceLibrary: "Raccolta fonti", sourceLibraryLead: "Una prima lettura di viaggi indipendenti, ospitalità e arte di vivere.", articleFeed: "Ultime novità", allDispatches: "Tutte le novità", newPage: "Nuova pagina", updatedPage: "Articolo aggiornato", allTypes: "Tutti i segnali", allLanguages: "Tutte le lingue", emptyFeed: "Nessuna novità corrisponde a questi filtri.", sourceName: "Nome della pubblicazione", sourceUrl: "Indirizzo del sito", sourceRegion: "Regione", sourceLanguage: "Lingua", sourceTopic: "Tema editoriale", sourceInterval: "Frequenza di controllo", daily: "Ogni giorno", every3: "Ogni 3 giorni", weekly: "Ogni settimana", every2Weeks: "Ogni 2 settimane", active: "Attiva", scanning: "In scansione", paused: "In pausa", nextCheck: "Prossimo controllo", lastChecked: "Ultimo controllo", pause: "Metti in pausa", resume: "Riprendi la fonte", save: "Salva fonte", cancel: "Annulla", added: "Fonte aggiunta allo spazio.", scanComplete: "Scansione completata.", scanError: "Non è stato possibile completare la scansione. Riprova tra poco.", discoverTitle: "Un campo d’ascolto più ampio.", discoverLead: "Scopri voci indipendenti di viaggio, lifestyle e ospitalità in sei lingue.", findSources: "Cerca nuove fonti", candidates: "Segnali da valutare", onboard: "Aggiungi alle fonti", dismiss: "Ignora", coverageTitle: "Dove si concentra la conversazione.", coverageLead: "Un piccolo spazio libero può essere un buon inizio editoriale.", openTerritory: "Territorio libero", seasonalTitle: "Orizzonte stagionale", seasonalLead: "I primi segnali della prossima stagione di viaggio.", brandTitle: "Segnali di ospitalità e brand", brandLead: "I nomi che ricorrono nel panorama monitorato.", pitchTitle: "Una controstoria, in una frase nitida.", pitchLead: "Trova un’angolazione dove la copertura altrui lascia spazio a uno sguardo nuovo.", destination: "Destinazione o argomento", pitchTheme: "Territorio editoriale", generatePitch: "Trova un’angolazione", pitchGenerating: "Cerco un punto di vista più quieto…", angle: "La controstoria", brief: "Brief editoriale", savePitch: "Salva il brief", samplePitch: "ANGOLO DI ESEMPIO", sourcesEmpty: "Aggiungi una pubblicazione per iniziare il monitoraggio privato.", authTitle: "Uno sguardo più quieto sul panorama.", authLead: "Accedi al tuo osservatorio editoriale privato.", email: "Indirizzo e-mail", password: "Password", signIn: "Accedi", signUp: "Crea account", continueGoogle: "Continua con Google", continueLovable: "Continua con Lovable", or: "oppure", switchToSignUp: "Prima volta qui? Crea un account", switchToSignIn: "Hai già un account? Accedi", signOut: "Esci", authError: "Accesso non riuscito. Riprova.", emailCheck: "Conferma l’account dalla tua e-mail, poi torna per accedere.", passwordReset: "Scegli una nuova password", newPassword: "Nuova password", updatePassword: "Aggiorna password", back: "Torna all’accesso", destinations: "Destinazioni", stays: "Soggiorni", gastronomy: "Gastronomia", wellness: "Benessere", shopping: "Shopping", more: "Altro", clearFilters: "Azzera filtri", showingSamples: "I segnali di esempio sono indicativi finché una fonte non viene aggiunta e analizzata.", noCandidates: "Nessuna nuova candidata. Avvia la ricerca per ampliare il radar.", urlInvalid: "Inserisci un indirizzo completo che inizi con https://.", pitchError: "Non è stato possibile creare il brief.", copyBrief: "Copia brief", copied: "Brief copiato",
  },
  pt: {
    brand: "FIELDWORK", brandSubtitle: "Observatório editorial", radar: "Radar", sources: "Fontes", dispatches: "Novidades", scout: "Explorar o mercado", intelligence: "Inteligência", issue: "EDIÇÃO 48 · BOLETIM", heroTitle: "O mundo, acabado de publicar.", heroLead: "Um olhar atento para os próximos movimentos da cultura de viagem.", sample: "EDIÇÃO DE AMOSTRA", live: "ESPAÇO PRIVADO", trackedSources: "Fontes monitorizadas", newSignals: "Novos sinais", coverageGaps: "Territórios em aberto", scanAll: "Ver fontes pendentes", scanNow: "Ver agora", addSource: "Adicionar uma fonte", sourceLibrary: "Biblioteca de fontes", sourceLibraryLead: "Uma primeira leitura de viagens independentes, hospitalidade e estilo de vida.", articleFeed: "Últimas novidades", allDispatches: "Todas as novidades", newPage: "Nova página", updatedPage: "Artigo atualizado", allTypes: "Todos os sinais", allLanguages: "Todos os idiomas", emptyFeed: "Não há novidades com estes filtros.", sourceName: "Nome da publicação", sourceUrl: "Endereço do site", sourceRegion: "Região", sourceLanguage: "Idioma", sourceTopic: "Tema editorial", sourceInterval: "Frequência de verificação", daily: "Diária", every3: "A cada 3 dias", weekly: "Semanal", every2Weeks: "A cada 2 semanas", active: "Ativa", scanning: "A analisar", paused: "Em pausa", nextCheck: "Próxima verificação", lastChecked: "Última verificação", pause: "Pausar fonte", resume: "Retomar fonte", save: "Guardar fonte", cancel: "Cancelar", added: "Fonte adicionada ao espaço.", scanComplete: "Verificação concluída.", scanError: "Não foi possível concluir a verificação. Tente novamente daqui a pouco.", discoverTitle: "Um campo de escuta mais amplo.", discoverLead: "Descubra vozes independentes de viagens, lifestyle e hospitalidade em seis idiomas.", findSources: "Encontrar novas fontes", candidates: "Sinais para rever", onboard: "Adicionar às fontes", dismiss: "Ignorar", coverageTitle: "Onde a conversa se concentra.", coverageLead: "Uma pequena lacuna pode ser um bom começo editorial.", openTerritory: "Território em aberto", seasonalTitle: "Horizonte sazonal", seasonalLead: "Os primeiros sinais da próxima época de viagens.", brandTitle: "Sinais de hotelaria e marcas", brandLead: "Nomes que surgem no panorama monitorizado.", pitchTitle: "Uma história alternativa, numa frase clara.", pitchLead: "Encontre um ângulo onde a cobertura concorrente deixa espaço para outro olhar.", destination: "Destino ou tema", pitchTheme: "Território editorial", generatePitch: "Criar um ângulo", pitchGenerating: "À procura de um olhar mais subtil…", angle: "A história alternativa", brief: "Brief editorial", savePitch: "Guardar brief", samplePitch: "ÂNGULO DE AMOSTRA", sourcesEmpty: "Adicione uma publicação para iniciar a monitorização privada.", authTitle: "Um olhar mais sereno sobre o panorama.", authLead: "Inicie sessão no seu observatório editorial privado.", email: "Endereço de e-mail", password: "Palavra-passe", signIn: "Iniciar sessão", signUp: "Criar conta", continueGoogle: "Continuar com Google", continueLovable: "Continuar com Lovable", or: "ou", switchToSignUp: "É novo aqui? Crie uma conta", switchToSignIn: "Já tem conta? Inicie sessão", signOut: "Terminar sessão", authError: "Não foi possível concluir o acesso. Tente novamente.", emailCheck: "Confirme a sua conta no e-mail e volte para iniciar sessão.", passwordReset: "Escolha uma nova palavra-passe", newPassword: "Nova palavra-passe", updatePassword: "Atualizar palavra-passe", back: "Voltar ao início de sessão", destinations: "Destinos", stays: "Estadias", gastronomy: "Gastronomia", wellness: "Bem-estar", shopping: "Compras", more: "Mais", clearFilters: "Limpar filtros", showingSamples: "Os sinais de amostra são ilustrativos até adicionar e analisar uma fonte.", noCandidates: "Ainda sem novas candidatas. Execute a pesquisa para ampliar o radar.", urlInvalid: "Introduza um endereço completo iniciado por https://.", pitchError: "Não foi possível criar o brief agora.", copyBrief: "Copiar brief", copied: "Brief copiado",
  },
  de: {
    brand: "FIELDWORK", brandSubtitle: "Das redaktionelle Observatorium", radar: "Radar", sources: "Quellen", dispatches: "Meldungen", scout: "Marktbeobachtung", intelligence: "Intelligenz", issue: "AUSGABE 48 · WOCHENBRIEF", heroTitle: "Die Welt, frisch erschienen.", heroLead: "Ein genauer Blick auf die nächsten Bewegungen der Reisekultur.", sample: "BEISPIELAUSGABE", live: "PRIVATER BEREICH", trackedSources: "Beobachtete Quellen", newSignals: "Neue Signale", coverageGaps: "Offene Themenfelder", scanAll: "Fällige Quellen prüfen", scanNow: "Jetzt prüfen", addSource: "Quelle hinzufügen", sourceLibrary: "Quellenbibliothek", sourceLibraryLead: "Eine erste Leseliste für unabhängiges Reisen, Gastlichkeit und Lebensart.", articleFeed: "Neueste Meldungen", allDispatches: "Alle Meldungen", newPage: "Neue Seite", updatedPage: "Artikel aktualisiert", allTypes: "Alle Signale", allLanguages: "Alle Sprachen", emptyFeed: "Keine Meldungen für diese Filter.", sourceName: "Name der Publikation", sourceUrl: "Website-Adresse", sourceRegion: "Region", sourceLanguage: "Sprache", sourceTopic: "Redaktionelles Thema", sourceInterval: "Prüfrhythmus", daily: "Täglich", every3: "Alle 3 Tage", weekly: "Wöchentlich", every2Weeks: "Alle 2 Wochen", active: "Aktiv", scanning: "Wird geprüft", paused: "Pausiert", nextCheck: "Nächste Prüfung", lastChecked: "Zuletzt geprüft", pause: "Quelle pausieren", resume: "Quelle fortsetzen", save: "Quelle speichern", cancel: "Abbrechen", added: "Quelle zum Bereich hinzugefügt.", scanComplete: "Prüfung abgeschlossen.", scanError: "Die Prüfung konnte nicht abgeschlossen werden. Bitte gleich erneut versuchen.", discoverTitle: "Ein weiterer Blick nach draußen.", discoverLead: "Finde unabhängige Stimmen zu Reisen, Lifestyle und Gastlichkeit in sechs Sprachen.", findSources: "Neue Quellen finden", candidates: "Signale zur Prüfung", onboard: "Zu Quellen hinzufügen", dismiss: "Ausblenden", coverageTitle: "Wo sich das Gespräch bündelt.", coverageLead: "Eine kleine Lücke kann ein guter redaktioneller Anfang sein.", openTerritory: "Offenes Themenfeld", seasonalTitle: "Saisonhorizont", seasonalLead: "Die ersten Zeichen der nächsten Reisesaison.", brandTitle: "Signale zu Hotels und Marken", brandLead: "Namen aus dem beobachteten Feld.", pitchTitle: "Eine Gegengeschichte, in einem klaren Satz.", pitchLead: "Finde einen Winkel, wo die Konkurrenz noch Raum für einen anderen Blick lässt.", destination: "Reiseziel oder Thema", pitchTheme: "Redaktionelles Feld", generatePitch: "Winkel entwickeln", pitchGenerating: "Suche nach einem leiseren Blick…", angle: "Die Gegengeschichte", brief: "Redaktionelles Briefing", savePitch: "Briefing speichern", samplePitch: "BEISPIELWINKEL", sourcesEmpty: "Füge eine Publikation hinzu, um deine private Beobachtung zu starten.", authTitle: "Ein ruhigerer Blick auf das Feld.", authLead: "Melde dich bei deinem privaten redaktionellen Observatorium an.", email: "E-Mail-Adresse", password: "Passwort", signIn: "Anmelden", signUp: "Konto erstellen", continueGoogle: "Mit Google fortfahren", continueLovable: "Mit Lovable fortfahren", or: "oder", switchToSignUp: "Neu hier? Konto erstellen", switchToSignIn: "Schon ein Konto? Anmelden", signOut: "Abmelden", authError: "Die Anmeldung ist fehlgeschlagen. Bitte erneut versuchen.", emailCheck: "Bestätige dein Konto per E-Mail und kehre dann zur Anmeldung zurück.", passwordReset: "Neues Passwort wählen", newPassword: "Neues Passwort", updatePassword: "Passwort aktualisieren", back: "Zurück zur Anmeldung", destinations: "Reiseziele", stays: "Unterkünfte", gastronomy: "Gastronomie", wellness: "Wohlbefinden", shopping: "Shopping", more: "Mehr", clearFilters: "Filter zurücksetzen", showingSamples: "Beispielsignale sind nur illustrativ, bis eine Quelle hinzugefügt und geprüft wird.", noCandidates: "Noch keine neuen Kandidaten. Starte die Suche für einen weiteren Blick.", urlInvalid: "Gib eine vollständige Website-Adresse mit https:// ein.", pitchError: "Das Briefing konnte gerade nicht erstellt werden.", copyBrief: "Briefing kopieren", copied: "Briefing kopiert",
  },
};

export function t(locale: Locale, key: CopyKey): string {
  return translations[locale][key];
}

export function topicLabel(locale: Locale, topic: Topic): string {
  return t(locale, topic);
}

const englishExtensions = {
  signInEyebrow: "A PRIVATE EDITORIAL DESK",
  selectLanguage: "Interface language",
  privateAccessNote: "Your saved sources and research stay private to this account.",
  sampleOnlyNote: "Illustrative sample data · not a live scan",
  manualChecks: "Checks run when you ask. No unattended schedule is active yet.",
  nothingDue: "No active sources are due for a check right now.",
  searchingMarkets: "Listening across six language markets…",
  marketSearchNote: "Searches travel, hospitality, wellbeing and shopping publications in six languages.",
  recentSignals: "RECENT SIGNALS",
  editorialSample: "EDITORIAL SAMPLE",
  liveWorkspace: "YOUR PRIVATE DESK",
  noLiveCoverage: "Coverage scores below are an editorial sample, not measured competitor data.",
  noLiveBrands: "Brand mentions are illustrative until source scans produce real signals.",
  noLiveSeasonal: "Seasonal timing shown here is a sample reading of the market.",
  sampleList: "A reading list to begin with",
  sourceAdded: "Source added to your private list.",
  cadenceSaved: "Check interval updated.",
  sourcePaused: "Source paused.",
  sourceResumed: "Source resumed.",
  candidateAdded: "Candidate added to your source list.",
  candidateDismissed: "Candidate dismissed.",
  pitchSaved: "Brief saved to your private desk.",
  pitchSubjectRequired: "Add a destination or subject first.",
  liveSignals: "LIVE SIGNALS",
  allTopics: "All themes",
  close: "Close",
  followSample: "Add sample source",
  sampleSource: "SAMPLE SOURCE",
  deleteSource: "Remove source",
  sourceRemoved: "Source removed from your private list.",
  editorFieldNote: "An editor’s field note",
  madeiraCaption: "Madeira · the Atlantic edge",
  madeiraAlt: "Madeira’s terraced coast and ocean",
  privateAccount: "Private account",
} as const;

type ExtensionKey = keyof typeof englishExtensions;

const extendedTranslations: Record<Locale, Record<ExtensionKey, string>> = {
  en: englishExtensions,
  fr: {
    signInEyebrow: "UN ESPACE ÉDITORIAL PRIVÉ", selectLanguage: "Langue de l’interface", privateAccessNote: "Vos sources et recherches restent privées à ce compte.", sampleOnlyNote: "Données d’exemple · aucune analyse en direct", manualChecks: "Les vérifications sont lancées à votre demande. Aucune programmation automatique n’est active.", nothingDue: "Aucune source active n’est à vérifier pour le moment.", searchingMarkets: "Écoute des marchés dans six langues…", marketSearchNote: "Recherche de publications voyage, hospitalité, bien-être et shopping en six langues.", recentSignals: "SIGNAUX RÉCENTS", editorialSample: "EXEMPLE ÉDITORIAL", liveWorkspace: "VOTRE ESPACE PRIVÉ", noLiveCoverage: "Les scores ci-dessous sont un exemple éditorial, pas une mesure de la concurrence.", noLiveBrands: "Les mentions de marques sont indicatives jusqu’aux premières analyses réelles.", noLiveSeasonal: "Le calendrier saisonnier est une lecture d’exemple du marché.", sampleList: "Une première liste de lecture", sourceAdded: "Source ajoutée à votre espace privé.", cadenceSaved: "Fréquence de contrôle mise à jour.", sourcePaused: "Source mise en pause.", sourceResumed: "Source relancée.", candidateAdded: "Source ajoutée à votre répertoire.", candidateDismissed: "Source écartée.", pitchSaved: "Brief enregistré dans votre espace privé.", pitchSubjectRequired: "Ajoutez d’abord une destination ou un sujet.", liveSignals: "SIGNAUX EN DIRECT", allTopics: "Tous les thèmes", close: "Fermer", followSample: "Ajouter l’exemple", sampleSource: "SOURCE EXEMPLE", deleteSource: "Retirer la source", sourceRemoved: "Source retirée de votre espace privé.", editorFieldNote: "Note de terrain éditoriale", madeiraCaption: "Madère · à la lisière de l’Atlantique", madeiraAlt: "Les terrasses côtières et l’océan de Madère", privateAccount: "Compte privé",
  },
  es: {
    signInEyebrow: "UN ESPACIO EDITORIAL PRIVADO", selectLanguage: "Idioma de la interfaz", privateAccessNote: "Tus fuentes e investigaciones guardadas son privadas para esta cuenta.", sampleOnlyNote: "Datos de muestra · no es una revisión en directo", manualChecks: "Las revisiones se ejecutan cuando las solicitas. Aún no hay una programación automática.", nothingDue: "No hay fuentes activas pendientes de revisión.", searchingMarkets: "Explorando mercados en seis idiomas…", marketSearchNote: "Busca publicaciones de viajes, hospitalidad, bienestar y compras en seis idiomas.", recentSignals: "SEÑALES RECIENTES", editorialSample: "MUESTRA EDITORIAL", liveWorkspace: "TU ESPACIO PRIVADO", noLiveCoverage: "Las puntuaciones son una muestra editorial, no una medición de la competencia.", noLiveBrands: "Las menciones de marcas son ilustrativas hasta obtener señales reales.", noLiveSeasonal: "El calendario estacional es una lectura de muestra del mercado.", sampleList: "Una lista inicial de lectura", sourceAdded: "Fuente añadida a tu lista privada.", cadenceSaved: "Frecuencia de revisión actualizada.", sourcePaused: "Fuente pausada.", sourceResumed: "Fuente reanudada.", candidateAdded: "Candidata añadida a tus fuentes.", candidateDismissed: "Candidata descartada.", pitchSaved: "Brief guardado en tu espacio privado.", pitchSubjectRequired: "Añade primero un destino o tema.", liveSignals: "SEÑALES EN DIRECTO", allTopics: "Todos los temas", close: "Cerrar", followSample: "Añadir muestra", sampleSource: "FUENTE DE MUESTRA", deleteSource: "Quitar fuente", sourceRemoved: "Fuente eliminada de tu lista privada.", editorFieldNote: "Apunte de campo editorial", madeiraCaption: "Madeira · al borde del Atlántico", madeiraAlt: "La costa escalonada y el océano de Madeira", privateAccount: "Cuenta privada",
  },
  it: {
    signInEyebrow: "UNO SPAZIO EDITORIALE PRIVATO", selectLanguage: "Lingua dell’interfaccia", privateAccessNote: "Le fonti e le ricerche salvate restano private per questo account.", sampleOnlyNote: "Dati di esempio · nessuna scansione in tempo reale", manualChecks: "I controlli partono su richiesta. Non è ancora attiva una programmazione automatica.", nothingDue: "Nessuna fonte attiva è da controllare ora.", searchingMarkets: "Ricerca nei mercati in sei lingue…", marketSearchNote: "Cerca pubblicazioni su viaggi, ospitalità, benessere e shopping in sei lingue.", recentSignals: "SEGNALI RECENTI", editorialSample: "ESEMPIO EDITORIALE", liveWorkspace: "IL TUO SPAZIO PRIVATO", noLiveCoverage: "I punteggi sono un esempio editoriale, non una misurazione dei concorrenti.", noLiveBrands: "Le menzioni dei brand sono indicative fino alle prime scansioni reali.", noLiveSeasonal: "Il calendario stagionale è una lettura d’esempio del mercato.", sampleList: "Una prima lista di lettura", sourceAdded: "Fonte aggiunta al tuo spazio privato.", cadenceSaved: "Frequenza di controllo aggiornata.", sourcePaused: "Fonte in pausa.", sourceResumed: "Fonte riattivata.", candidateAdded: "Candidata aggiunta alle fonti.", candidateDismissed: "Candidata ignorata.", pitchSaved: "Brief salvato nel tuo spazio privato.", pitchSubjectRequired: "Aggiungi prima una destinazione o un tema.", liveSignals: "SEGNALI IN DIRETTA", allTopics: "Tutti i temi", close: "Chiudi", followSample: "Aggiungi esempio", sampleSource: "FONTE DI ESEMPIO", deleteSource: "Rimuovi fonte", sourceRemoved: "Fonte rimossa dal tuo spazio privato.", editorFieldNote: "Nota di campo editoriale", madeiraCaption: "Madeira · sul bordo dell’Atlantico", madeiraAlt: "Le terrazze costiere e l’oceano di Madeira", privateAccount: "Account privato",
  },
  pt: {
    signInEyebrow: "UM ESPAÇO EDITORIAL PRIVADO", selectLanguage: "Idioma da interface", privateAccessNote: "As suas fontes e pesquisas guardadas são privadas para esta conta.", sampleOnlyNote: "Dados de exemplo · não é uma análise em direto", manualChecks: "As verificações são executadas quando pede. Ainda não existe uma agenda automática.", nothingDue: "Não há fontes ativas a verificar neste momento.", searchingMarkets: "A explorar mercados em seis idiomas…", marketSearchNote: "Pesquisa publicações de viagens, hospitalidade, bem-estar e compras em seis idiomas.", recentSignals: "SINAIS RECENTES", editorialSample: "EXEMPLO EDITORIAL", liveWorkspace: "O SEU ESPAÇO PRIVADO", noLiveCoverage: "As pontuações são um exemplo editorial, não uma medição da concorrência.", noLiveBrands: "As menções de marcas são ilustrativas até existirem sinais reais.", noLiveSeasonal: "O calendário sazonal é uma leitura de exemplo do mercado.", sampleList: "Uma primeira lista de leitura", sourceAdded: "Fonte adicionada ao seu espaço privado.", cadenceSaved: "Frequência de verificação atualizada.", sourcePaused: "Fonte pausada.", sourceResumed: "Fonte retomada.", candidateAdded: "Candidata adicionada às fontes.", candidateDismissed: "Candidata descartada.", pitchSaved: "Brief guardado no seu espaço privado.", pitchSubjectRequired: "Adicione primeiro um destino ou tema.", liveSignals: "SINAIS EM DIRETO", allTopics: "Todos os temas", close: "Fechar", followSample: "Adicionar exemplo", sampleSource: "FONTE DE EXEMPLO", deleteSource: "Remover fonte", sourceRemoved: "Fonte removida do seu espaço privado.", editorFieldNote: "Nota de campo editorial", madeiraCaption: "Madeira · na orla do Atlântico", madeiraAlt: "Os socalcos costeiros e o oceano da Madeira", privateAccount: "Conta privada",
  },
  de: {
    signInEyebrow: "EIN PRIVATER REDAKTIONSBEREICH", selectLanguage: "Sprache der Oberfläche", privateAccessNote: "Gespeicherte Quellen und Recherchen bleiben für dieses Konto privat.", sampleOnlyNote: "Beispieldaten · kein Live-Scan", manualChecks: "Prüfungen starten auf Anfrage. Es ist noch kein automatischer Zeitplan aktiv.", nothingDue: "Aktuell ist keine aktive Quelle zur Prüfung fällig.", searchingMarkets: "Suche in sechs Sprachmärkten…", marketSearchNote: "Durchsucht Reise-, Hotel-, Wellbeing- und Shopping-Publikationen in sechs Sprachen.", recentSignals: "NEUE SIGNALE", editorialSample: "REDAKTIONELLES BEISPIEL", liveWorkspace: "DEIN PRIVATER BEREICH", noLiveCoverage: "Die Werte sind ein redaktionelles Beispiel, keine gemessenen Wettbewerbsdaten.", noLiveBrands: "Markennennungen sind beispielhaft, bis echte Scan-Signale vorliegen.", noLiveSeasonal: "Der Saisonkalender ist eine beispielhafte Marktbeobachtung.", sampleList: "Eine erste Leseliste", sourceAdded: "Quelle zum privaten Bereich hinzugefügt.", cadenceSaved: "Prüfintervall aktualisiert.", sourcePaused: "Quelle pausiert.", sourceResumed: "Quelle fortgesetzt.", candidateAdded: "Kandidat zu den Quellen hinzugefügt.", candidateDismissed: "Kandidat ausgeblendet.", pitchSaved: "Briefing im privaten Bereich gespeichert.", pitchSubjectRequired: "Gib zuerst ein Reiseziel oder Thema ein.", liveSignals: "LIVE-SIGNALE", allTopics: "Alle Themen", close: "Schließen", followSample: "Beispiel hinzufügen", sampleSource: "BEISPIELQUELLE", deleteSource: "Quelle entfernen", sourceRemoved: "Quelle aus dem privaten Bereich entfernt.", editorFieldNote: "Redaktionelle Feldnotiz", madeiraCaption: "Madeira · am Rand des Atlantiks", madeiraAlt: "Madeiras Terrassenküste und Atlantik", privateAccount: "Privates Konto",
  },
};

export function tx(locale: Locale, key: ExtensionKey): string {
  return extendedTranslations[locale][key];
}