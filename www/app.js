(function () {
  "use strict";

  var $ = function (s) {
    return document.querySelector(s);
  };

  var $$ = function (s) {
    return Array.from(document.querySelectorAll(s));
  };

  /* =========================================
   TRANSLATIONS
   ========================================= */

  var translations = {
    tr: {
      scoreLoading: "Nota yükleniyor",
      libraryLoading: "Kütüphane yükleniyor",
      retry: "Tekrar dene",
      autoScroll: "Kaydır",
      metronome: "Metronom",
      scrollSlower: "Yavaşlat",
      scrollFaster: "Hızlandır",
      tempoDown: "Tempoyu düşür",
      tempoUp: "Tempoyu artır",
      playNote: "Sesini dinle",
      vibration: "Titreşim",
      touchVibration: "Dokunuşlarda",
      touchVibrationHelp: "Düğmelere dokunduğunuzda kısa bir titreşim.",
      tuningVibration: "Akort onayında",
      tuningVibrationHelp: "Ses doğru akorda gelince ve tel tamamlanınca titreşir.",
      vibrationUnsupported: "Bu cihaz titreşimi desteklemiyor.",
      tuningSounds: "Akort sesleri",
      normal: "Küçük düzen",
      big: "Büyük düzen",
      flat: "Pes",
      sharp: "Tiz",
      ready: "Hazır",
      listening: "Dinliyor",
      inTune: "Akort tamam",
      noSignal: "Ses bekleniyor",
      micError: "Mikrofona erişilemedi",
      string1: "1. tel · Zil",
      string2: "2. tel · Bom",
      tapString: "Akort etmek istediğiniz tele dokunun.",
      tuner: "Akort",
      frets: "Perdeler",
      songs: "Kütüphane",
      aboutTitle: "Hakkında",
      feedback: "Geri Bildirim Gönder",
      fretsTitle: "Perde Haritası",
      fretsSub: "Solda 2. tel · Bom, sağda 1. tel · Zil. Sesini duymak için bir notaya dokunun.",
      songsTitle: "Kütüphane",
      songsSub: "Duttar için derlenmiş ve düzenlenmiş nota kaynakları.",
      comingSoon: "Yakında geliyor",
      allSongs: "Tümü",
      favorites: "Favoriler",
      songsComingTitle: "Bu bölüm yakında geliyor",
      songsComingText: "Duttar parçaları, notalar ve detaylı çalma önerileri üzerinde çalışıyoruz.",
      songPlaceholder: "Yakında eklenecek",
      duttarSongs: "Duttar parçaları",
      settings: "Ayarlar",
      settingsSub: "Dili, referans frekansını ve uygulama tercihlerini yönetin.",
      language: "Dil",
      appLanguage: "Uygulama dili",
      newSong: "Yeni",
      pages: "sayfa",
      tempo: "Tempo",
      tuningSettings: "Akort ayarları",
      reference: "Referans frekansı",
      notation: "Nota gösterimi",
      aboutMain: "Duttarim, Uygur dutarı için geliştirilmiş bir akort ve nota kaynağı uygulamasıdır.",
      startMic: "Mikrofonu başlat",
      stopMic: "Dinlemeyi durdur",
      chooseLanguage: "Başlamak için dilinizi seçin.",
      micTitle: "Mikrofon izni",
      micExplain: "Duttarınızın sesini dinleyip doğru notayı göstermek için mikrofon erişimi gerekir.",
      allowMic: "İzin ver",
      denyMic: "Şimdi değil",
      home: "Ana sayfa",
      openSettings: "Ayarlar",
      preview: "Dinle",
      privacy: "Gizlilik Politikası",
      normalNotation: "Nota",
      backToSongs: "Kütüphane",
      sourceNotes: "Kaynak ve Notlar",
      uyghurDuttarPiece: "Uygur Duttar Eseri",
      arrangedSource: "Düzenlenmiş nota kaynağı.",
      notationMissing: "Normal nota henüz eklenmedi.",
      scoreOffline: "Çevrimdışı",
      scoreOfflineDetail: "Nota görseli şu anda yüklenemiyor.",
      newSongAdded: "Yeni nota eklendi: {title}",
      newSongsAdded: "{count} yeni nota eklendi.",
      tuningHaptics: "Hafif titreşim",
      tuningComplete: "✓ Akort tamamlandı",
      on: "Açık",
      off: "Kapalı",
      contentType: "İçerik türü",
      micRequired: "Mikrofon izni gerekli",
      micSettings: "Mikrofon izni için Ayarları Aç",
      allContent: "Tümü",
      pieces: "Parçalar",
      exercises: "Alıştırmalar",
      librarySearch: "Kütüphanede ara",
      emptyLibrary: "Henüz favori eklemediniz.",
      previewMissing: "Önizleme yok",
      difficulty: "Seviye",
      beginner: "Başlangıç",
      intermediate: "Orta",
      advanced: "İleri",
      unspecified: "Tümü",
      allLevels: "Tüm seviyeler",
      shuffle: "Karıştır",
      orderedByLevel: "Kolaydan zora",
      savedPieces: "Kaydettiğin parçalar",
      exploreLibrary: "Keşfet",
      emptyLevel: "Bu seviyede henüz parça yok",
      emptyLevelHelp: "Diğer seviyelere göz atabilirsin.",
      emptyFavoritesHelp: "Parçaların yanındaki kalbe dokunarak buraya ekle.",
      showAllPieces: "Parçaları keşfet",
      addFavorite: "Favorilere ekle",
      removeFavorite: "Favorilerden çıkar",
      favoriteAdded: "Favorilere eklendi",
      favoriteRemoved: "Favorilerden çıkarıldı",
      appearance: "Görünüm",
      theme: "Tema",
      themeSystem: "Sistem",
      themeLight: "Açık",
      themeDark: "Koyu",
      themeHelp: "Sistem seçeneği cihazının görünümünü takip eder.",
      tapFeedback: "Dokunma titreşimi",
      tapFeedbackHelp: "Desteklenen cihazlarda hafif titreşim.",
      zoomIn: "Yakınlaştır",
      zoomOut: "Uzaklaştır",
      resetZoom: "Yakınlaştırmayı sıfırla",
      fullscreenScore: "Tam ekran nota",
    },

    en: {
      scoreLoading: "Loading score",
      libraryLoading: "Loading library",
      retry: "Try again",
      autoScroll: "Scroll",
      metronome: "Metronome",
      scrollSlower: "Slower",
      scrollFaster: "Faster",
      tempoDown: "Lower tempo",
      tempoUp: "Raise tempo",
      playNote: "Play",
      vibration: "Vibration",
      touchVibration: "On touch",
      touchVibrationHelp: "A short vibration when you tap a button.",
      tuningVibration: "When tuned",
      tuningVibrationHelp: "Vibrates when a note is held in tune and when a string is done.",
      vibrationUnsupported: "This device does not support vibration.",
      normal: "Small Tuning",
      big: "Big Tuning",
      flat: "Flat",
      sharp: "Sharp",
      ready: "Ready",
      listening: "Listening",
      inTune: "In tune",
      noSignal: "Waiting for sound",
      micError: "Microphone unavailable",
      string1: "String 1 · Zil",
      string2: "String 2 · Bom",
      aboutTitle: "About",
      feedback: "Send Feedback",
      tapString: "Tap the string you want to tune.",
      tuner: "Tuner",
      frets: "Frets",
      songs: "Library",
      favorites: "Favorites",
      newSong: "New",
      pages: "pages",
      tempo: "Tempo",
      fretsTitle: "Fret Map",
      fretsSub: "Left: string 2 · Bom. Right: string 1 · Zil. Tap a note to hear it.",
      songsTitle: "Library",
      songsSub: "Collected and arranged notation resources for the duttar.",
      comingSoon: "Coming soon",
      allSongs: "All",
      songsComingTitle: "This section is coming soon",
      songsComingText: "We are working on duttar songs, notes and detailed playing guides.",
      songPlaceholder: "Coming soon",
      duttarSongs: "Duttar songs",
      settings: "Settings",
      settingsSub: "Manage language, reference frequency and app preferences.",
      language: "Language",
      appLanguage: "App language",
      tuningSettings: "Tuning settings",
      reference: "Reference frequency",
      notation: "Note notation",
      aboutMain: "Duttarim is a tuner and notation resource app developed for the Uyghur dutar.",
      aboutLibrary: "The Songs section aims to bring dutar pieces and different notation formats together in an accessible resource.",
      aboutDisclaimer: "Notation and source information is provided for each piece and may be updated over time.",
      startMic: "Start microphone",
      stopMic: "Stop listening",
      chooseLanguage: "Choose your language to begin.",
      micTitle: "Microphone access",
      micExplain: "Microphone access is required to listen to your dutar and identify the note.",
      allowMic: "Allow",
      denyMic: "Not now",
      home: "Home",
      openSettings: "Settings",
      preview: "Listen",
      privacy: "Privacy Policy",
      normalNotation: "Notation",
      backToSongs: "Library",
      sourceNotes: "Sources and Notes",
      uyghurDuttarPiece: "Uyghur Duttar Piece",
      arrangedSource: "Arranged notation source.",
      notationMissing: "Standard notation has not been added yet.",
      scoreOffline: "Offline",
      scoreOfflineDetail: "The score image cannot be loaded right now.",
      newSongAdded: "New notation added: {title}",
      newSongsAdded: "{count} new notations added.",
      tuningSounds: "Tuning sounds",
      tuningHaptics: "Light haptics",
      tuningComplete: "✓ Tuning complete",
      on: "On",
      off: "Off",
      contentType: "Content type",
      micRequired: "Microphone permission required",
      micSettings: "Open Settings for microphone access",
      allContent: "All",
      pieces: "Pieces",
      exercises: "Exercises",
      librarySearch: "Search library",
      emptyLibrary: "You haven't added any favorites yet.",
      previewMissing: "No preview",
      difficulty: "Level",
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced",
      unspecified: "All",
      allLevels: "All levels",
      shuffle: "Shuffle",
      orderedByLevel: "Easy to advanced",
      savedPieces: "Your saved pieces",
      exploreLibrary: "Explore",
      emptyLevel: "No pieces at this level yet",
      emptyLevelHelp: "Try another level.",
      emptyFavoritesHelp: "Tap the heart next to a piece to save it here.",
      showAllPieces: "Explore pieces",
      addFavorite: "Add to favorites",
      removeFavorite: "Remove from favorites",
      favoriteAdded: "Added to favorites",
      favoriteRemoved: "Removed from favorites",
      appearance: "Appearance",
      theme: "Theme",
      themeSystem: "System",
      themeLight: "Light",
      themeDark: "Dark",
      themeHelp: "System follows your device appearance.",
      tapFeedback: "Touch vibration",
      tapFeedbackHelp: "Light vibration on supported devices.",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      resetZoom: "Reset zoom",
      fullscreenScore: "Fullscreen score",
    },

    ug: {
      scoreLoading: "نوتا يۈكلىنىۋاتىدۇ",
      libraryLoading: "كۇتۇپخانا يۈكلىنىۋاتىدۇ",
      retry: "قايتا سىناش",
      autoScroll: "سىيرىش",
      metronome: "مېترونوم",
      scrollSlower: "ئاستىلىتىش",
      scrollFaster: "تېزلىتىش",
      tempoDown: "رېتىمنى تۆۋەنلىتىش",
      tempoUp: "رېتىمنى ئۆستۈرۈش",
      playNote: "ئاۋازىنى ئاڭلاش",
      vibration: "تەۋرىنىش",
      touchVibration: "باسقاندا",
      touchVibrationHelp: "كۇنۇپكىنى باسقاندا قىسقا تەۋرىنىش.",
      tuningVibration: "تەڭشەلگەندە",
      tuningVibrationHelp: "نوتا توغرا تۇرغاندا ۋە تار تەڭشىلىپ بولغاندا تەۋرىنىدۇ.",
      vibrationUnsupported: "بۇ ئۈسكۈنە تەۋرىنىشنى قوللىمايدۇ.",
      normal: "كىچىك تۈزەش",
      big: "چوڭ تۈزەش",
      flat: "پەس",
      sharp: "ئېگىز",
      ready: "تەييار",
      listening: "ئاڭلاۋاتىدۇ",
      inTune: "توغرا تەڭشەلدى",
      noSignal: "ئاۋاز كۈتۈۋاتىدۇ",
      micError: "مىكروفوننى ئىشلەتكىلى بولمىدى",
      string1: "1-تار · زىل",
      string2: "2-تار · بوم",
      favorites: "ياقتۇرغانلار",
      newSong: "يېڭى",
      pages: "بەت",
      tempo: "رېتىم",
      aboutTitle: "ھەققىدە",
      feedback: "پىكىر ئەۋەتىش",
      tapString: "تەڭشىمەكچى بولغان تارغا ئۇرۇڭ.",
      tuner: "تەڭشىگۈچ",
      frets: "پەردىلەر",
      songs: "كۈتۈپخانا",
      fretsTitle: "پەردە خەرىتىسى",
      fretsSub: "سول تەرەپتە 2-تار · بوم، ئوڭ تەرەپتە 1-تار · زىل. ئاۋازىنى ئاڭلاش ئۈچۈن نوتىنى بېسىڭ.",
      songsTitle: "كۈتۈپخانا",
      songsSub: "دۇتتار ئۈچۈن توپلانغان ۋە تەھرىرلەنگەن نوتا مەنبەلىرى.",
      comingSoon: "يېقىندا كېلىدۇ",
      allSongs: "ھەممىسى",
      songsComingTitle: "بۇ قىسىم يېقىندا كېلىدۇ",
      songsComingText: "دۇتتار ئەسەرلىرى ، نوتىلار ۋە تەپسىلاتلىق ئەسەر تەۋسىيەلىرى ئۈستىدە ئىشلەۋاتىمىز.",
      songPlaceholder: "يېقىندا قوشۇلىدۇ",
      duttarSongs: "دۇتتار ئەسەرلىرى",
      settings: "تەڭشەكلەر",
      settingsSub: "تىل، پايدىلىنىش چاستوتىسى ۋە ئەپ تاللانمىلىرى.",
      language: "تىل",
      appLanguage: "ئەپ تىلى",
      tuningSettings: "تەڭشەش تاللانمىلىرى",
      reference: "پايدىلىنىش چاستوتىسى",
      notation: "نوتا كۆرسىتىش",
      aboutMain: "Duttarim ئۇيغۇر دۇتارى ئۈچۈن ياسالغان تەڭشىگۈچ ۋە نوتا مەنبە ئەپى.",
      aboutLibrary: "ناخشىلار بۆلىكى دۇتار ئەسەرلىرى ۋە ئوخشىمىغان نوتا شەكىللىرىنى بىر مەنبەدە توپلاشنى مەقسەت قىلىدۇ.",
      aboutDisclaimer: "نوتا ۋە مەنبە ئۇچۇرلىرى ھەر بىر ئەسەرگە ئايرىم كۆرسىتىلىدۇ ۋە ۋاقىتنىڭ ئۆتۈشى بىلەن يېڭىلىنىشى مۇمكىن.",
      startMic: "مىكروفوننى قوزغىتىش",
      stopMic: "ئاڭلاشنى توختىتىش",
      chooseLanguage: "باشلاش ئۈچۈن تىلنى تاللاڭ.",
      micTitle: "مىكروفون ئىجازىتى",
      micExplain: "دۇتار ئاۋازىنى ئاڭلاپ نوتىنى تېپىش ئۈچۈن مىكروفون زۆرۈر.",
      allowMic: "ئىجازەت بېرىش",
      denyMic: "ھازىرچە ياق",
      home: "باش بەت",
      openSettings: "تەڭشەكلەر",
      preview: "ئاڭلاڭ",
      privacy: "مەخپىيەتلىك سىياسىتى",
      normalNotation: "نوتا",
      backToSongs: "كۈتۈپخانا",
      sourceNotes: "مەنبە ۋە ئىزاھەت",
      uyghurDuttarPiece: "ئۇيغۇر دۇتار ئەسىرى",
      arrangedSource: "تەھرىرلەنگەن نوتا مەنبەسى.",
      notationMissing: "نورمال نوتا تېخى قوشۇلمىدى.",
      scoreOffline: "تورسىز ھالەت",
      scoreOfflineDetail: "نوتا رەسىمىنى ھازىر يۈكلىگىلى بولمىدى.",
      newSongAdded: "يېڭى نوتا قوشۇلدى: {title}",
      newSongsAdded: "{count} يېڭى نوتا قوشۇلدى.",
      tuningSounds: "تەڭشەش ئاۋازى",
      tuningHaptics: "يېنىك تەۋرىنىش",
      tuningComplete: "✓ تەڭشەش تاماملاندى",
      on: "ئوچۇق",
      off: "تاقاق",
      contentType: "مەزمۇن تۈرى",
      micRequired: "مىكروفون ئىجازىتى كېرەك",
      micSettings: "مىكروفون ئىجازىتى ئۈچۈن تەڭشەكلەرنى ئېچىڭ",
      allContent: "ھەممىسى",
      pieces: "ئەسەرلەر",
      exercises: "مەشىقلەر",
      librarySearch: "كۈتۈپخانىدىن ئىزدەش",
      emptyLibrary: "ھازىرچە ياقتۇرغانلىرىڭىزغا ئەسەر قوشمىدىڭىز.",
      previewMissing: "ئالدىن كۆرۈش يوق",
      difficulty: "دەرىجە",
      beginner: "باشلانغۇچ",
      intermediate: "ئوتتۇرا",
      advanced: "ئىلغار",
      unspecified: "ھەممىسى",
      allLevels: "بارلىق دەرىجىلەر",
      shuffle: "ئارىلاشتۇرۇش",
      orderedByLevel: "ئاسانلىقتىن قىيىنلىققا",
      savedPieces: "ساقلىغان ئەسەرلىرىڭىز",
      exploreLibrary: "بايقاش",
      emptyLevel: "بۇ دەرىجىدە تېخى ئەسەر يوق",
      emptyLevelHelp: "باشقا دەرىجىلەرنى كۆرۈپ بېقىڭ.",
      emptyFavoritesHelp: "ئەسەر يېنىدىكى يۈرەك بەلگىسىنى بېسىپ بۇ يەرگە قوشۇڭ.",
      showAllPieces: "ئەسەرلەرنى كۆرۈش",
      addFavorite: "ياقتۇرغانلارغا قوشۇش",
      removeFavorite: "ياقتۇرغانلاردىن چىقىرىش",
      favoriteAdded: "ياقتۇرغانلارغا قوشۇلدى",
      favoriteRemoved: "ياقتۇرغانلاردىن چىقىرىلدى",
      appearance: "كۆرۈنۈش",
      theme: "ئۇسلۇب",
      themeSystem: "سىستېما",
      themeLight: "يورۇق",
      themeDark: "قاراڭغۇ",
      themeHelp: "سىستېما تاللانمىسى ئۈسكۈنىڭىزنىڭ كۆرۈنۈشىگە ئەگىشىدۇ.",
      tapFeedback: "چەككەندە تەۋرىنىش",
      tapFeedbackHelp: "قوللايدىغان ئۈسكۈنىلەردە يېنىك تەۋرىنىش.",
      zoomIn: "چوڭايتىش",
      zoomOut: "كىچىكلىتىش",
      resetZoom: "ئەسلىگە كەلتۈرۈش",
      fullscreenScore: "پۈتۈن ئېكرانلىق نوتا",
    },
  };

  /* =========================================
   STATE
   ========================================= */

  var lang = localStorage.getItem("dutarLang") || "tr";

  var noteStyle = localStorage.getItem("noteStyle") || "solfege";

  var touchFeedbackEnabled = localStorage.getItem("touchFeedback") === "1";
  var mode = "normal";
  var activeString = 0;
  var currentPanel = "tuner";

  /* Microphone */

  var audioCtx = null;
  var analyser = null;
  var stream = null;
  var raf = 0;

  var listening = false;
  var noSignalFrames = 0;

  /*
   * Lifecycle state
   */

  var userWantsListening = false;

  var sessionCompleted = false;
  var wasInTune = false;
  var appIsActive = !document.hidden;

  /* Native tuner */

  var nativeTuner = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.DutarTuner;
  // iOS has no navigator.vibrate; the Capacitor Haptics plugin stands in where it is installed.
  var nativeHaptics = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics;

  function canVibrate() {
    return Boolean(nativeHaptics) || typeof navigator.vibrate === "function";
  }

  // kind: "tick" (light tap), "step" (one string done), "done" (both strings done)
  function vibrate(kind) {
    if (nativeHaptics) {
      var call =
        kind === "done"
          ? nativeHaptics.notification({ type: "SUCCESS" })
          : nativeHaptics.impact({ style: kind === "step" ? "MEDIUM" : "LIGHT" });
      if (call && call.catch) call.catch(function () {});
      return;
    }
    if (typeof navigator.vibrate !== "function") return;
    navigator.vibrate(kind === "done" ? [24, 45, 38] : kind === "step" ? 28 : kind === "tap" ? 8 : 12);
  }

  function syncNativeAppearance() {
    if (!nativeTuner || !nativeTuner.setAppearance) return;
    nativeTuner
      .setAppearance({
        preference: window.DuttarTheme.preference,
        dark: document.documentElement.dataset.theme === "dark",
      })
      .catch(function () {});
  }
  window.addEventListener("duttar-theme-change", syncNativeAppearance);
  syncNativeAppearance();

  var nativePitchListener = null;
  var nativeWatchdog = 0;

  function setNoteDetailOrientation(allowRotation) {
    if (!nativeTuner || !nativeTuner.setNoteDetailOrientation) {
      return;
    }

    nativeTuner
      .setNoteDetailOrientation({
        allowRotation: Boolean(allowRotation),
      })
      .catch(function () {});
  }

  /* Pitch */

  var pitchHistory = [];

  var displayedNeedleAngle = 0;
  var targetNeedleAngle = 0;

  var needleRaf = 0;

  var lastValidPitchAt = 0;
  var lastPitchEventAt = 0;

  /* Calibration */

  var referenceHz = Number(localStorage.getItem("referenceHz")) || 440;

  /* Reference tone */

  var toneCtx = null;
  var referenceActive = false;
  var referenceRequest = 0;
  var analysisResumeAt = 0;
  var tunerStartPending = false;
  var tunerStatus = "ready";
  var navigationHistory = [];
  var restoringNavigation = false;
  var libraryCategory = "all";
  var libraryLevel = "all";

  var toneOscillators = [];
  var toneTimer = 0;

  /* Tuning completion */

  var tuneAttemptTimer = 0;
  var tuneAttemptStartedAt = 0;
  var tuneEvidence = 0;

  var TUNE_CONFIRM_MS = 2200;
  var TUNE_REQUIRED_HITS = 3;

  var IN_TUNE_CENTS = 8;
  var DECAY_TOLERANCE_CENTS = 12;

  var lastInTuneAt = 0;
  var tuneGraceMs = 1500;
  var holdTickTimer = 0;

  /* Automatic string detection */
  var AUTO_SWITCH_FRAMES = 4;
  var AUTO_SWITCH_MAX_CENTS = 120;
  var AUTO_SWITCH_MARGIN_CENTS = 150;
  var autoSwitchCandidate = -1;
  var autoSwitchVotes = 0;
  var autoSwitchBlockedUntil = 0;
  var IDLE_CENTS_TEXT = "— cent";
  var REARM_CENTS = 35;
  var REARM_CONFIRM_MS = 1200;
  var completedOutOfTuneSince = 0;

  /* Completion feedback (offline Web Audio + optional vibration) */
  var tuningSoundsEnabled = localStorage.getItem("tuningSoundsEnabled") !== "0";
  var tuningHapticsEnabled = localStorage.getItem("tuningHapticsEnabled") === "1";
  var completionAudioCtx = null;
  var completionMessageTimer = 0;
  var completionStopTimer = 0;

  /* =========================================
   TUNINGS
   ========================================= */

  var tunings = {
    normal: [
      {
        note: "D",
        octave: 3,
        hz: 146.83,
      },
      {
        note: "G",
        octave: 3,
        hz: 196.0,
      },
    ],

    big: [
      {
        note: "D",
        octave: 3,
        hz: 146.83,
      },
      {
        note: "A",
        octave: 3,
        hz: 220.0,
      },
    ],
  };

  /* =========================================
   NOTE NAMES
   ========================================= */

  var solfege = {
    C: "DO",
    "C#": "DO♯",

    D: "RE",
    "D#": "RE♯",

    E: "Mİ",

    F: "FA",
    "F#": "FA♯",

    G: "SOL",
    "G#": "SOL♯",

    A: "LA",
    "A#": "LA♯",

    B: "Sİ",
  };
  /* =========================================
   SONGS
   ========================================= */

  var songsData = [];

  var LOCAL_SONGS_URL = "data/songs-local.json";

  var REMOTE_SONGS_URL = "https://selmankarakas.github.io/Duttarim-app/content/songs.json";

  /* Set only after the Worker is deployed and its /health endpoint is verified. */
  var ADMIN_API_URL = "https://duttarim-content-api.duttarim-content-api.workers.dev";

  var SONGS_CACHE_KEY = "duttarimSongsCacheV1";

  var KNOWN_SONG_IDS_KEY = "duttarimKnownSongIdsV1";

  var NEW_SONG_IDS_KEY = "duttarimNewSongIdsV1";

  var INITIAL_REMOTE_CATALOG_PENDING_KEY = "duttarimInitialRemoteCatalogPendingV1";

  var remoteRefreshPromise = null;

  var catalogPending = false;

  /*
   * Region-limited content. A song may list ISO country codes in
   * hiddenRegions (e.g. ["CN"]); it is then left out of the library on
   * devices in those countries. The country is worked out on the device
   * (App Store country on iOS, SIM / mobile network country on Android,
   * the time zone everywhere) and is never sent anywhere. The language
   * region is not used: Uyghur speakers abroad often have ug-CN set.
   */
  var DEVICE_REGIONS_KEY = "duttarimDeviceRegionsV1";
  var ALPHA3_TO_ALPHA2 = { CHN: "CN", HKG: "HK", MAC: "MO", TWN: "TW" };
  var CHINA_TIME_ZONES = [
    "Asia/Shanghai",
    "Asia/Urumqi",
    "Asia/Kashgar",
    "Asia/Chongqing",
    "Asia/Chungking",
    "Asia/Harbin",
    "PRC",
  ];

  function normaliseRegion(code) {
    if (typeof code !== "string") return "";
    code = code.trim().toUpperCase();
    if (/^[A-Z]{3}$/.test(code)) code = ALPHA3_TO_ALPHA2[code] || "";
    return /^[A-Z]{2}$/.test(code) ? code : "";
  }

  function uniqueRegions(list) {
    return list.filter(function (code, index) {
      return code && list.indexOf(code) === index;
    });
  }

  function timeZoneRegions() {
    try {
      var zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      return CHINA_TIME_ZONES.indexOf(zone) !== -1 ? ["CN"] : [];
    } catch (e) {
      return [];
    }
  }

  function readDeviceRegions() {
    var stored = [];
    try {
      stored = JSON.parse(localStorage.getItem(DEVICE_REGIONS_KEY) || "[]");
    } catch (e) {}
    return uniqueRegions(timeZoneRegions().concat(Array.isArray(stored) ? stored.map(normaliseRegion) : []));
  }

  var deviceRegions = readDeviceRegions();

  async function refreshDeviceRegions() {
    if (!nativeTuner || !nativeTuner.getRegion) return;
    try {
      var result = (await nativeTuner.getRegion()) || {};
      var native = uniqueRegions([result.storefront, result.sim, result.network].map(normaliseRegion));
      try {
        localStorage.setItem(DEVICE_REGIONS_KEY, JSON.stringify(native));
      } catch (e) {}
      var next = uniqueRegions(timeZoneRegions().concat(native));
      if (next.join() !== deviceRegions.join()) {
        deviceRegions = next;
        renderSongs();
      }
    } catch (e) {}
  }

  function hiddenInThisRegion(song) {
    var list = song && song.hiddenRegions;
    if (!Array.isArray(list) || !list.length) return false;
    return list.some(function (code) {
      return deviceRegions.indexOf(normaliseRegion(code)) !== -1;
    });
  }

  function readStoredArray(key) {
    try {
      var value = JSON.parse(localStorage.getItem(key) || "[]");

      return Array.isArray(value) ? value : [];
    } catch (e) {
      return [];
    }
  }

  function writeStoredArray(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("Song state could not be saved", e);
    }
  }

  function validSong(song) {
    return !!(
      song &&
      typeof song.id === "string" &&
      song.id &&
      song.title &&
      typeof song.title.latin === "string" &&
      Array.isArray(song.simplePages) &&
      Array.isArray(song.notationPages)
    );
  }

  function normaliseCatalog(data, baseUrl) {
    if (!Array.isArray(data)) {
      throw new Error("Invalid songs catalog");
    }

    ScoreVersions.validate(data);
    var ids = Object.create(null);

    return data.map(function (rawSong) {
      if (!validSong(rawSong)) {
        throw new Error("Invalid song entry");
      }

      if (ids[rawSong.id]) {
        throw new Error("Duplicate song id");
      }

      ids[rawSong.id] = true;

      var song = Object.assign({}, rawSong);

      ["simplePages", "notationPages", "darkNotationPages"].forEach(function (key) {
        if (key === "darkNotationPages" && !Array.isArray(rawSong[key])) return;
        song[key] = rawSong[key].map(function (page) {
          if (typeof page !== "string") {
            throw new Error("Invalid score page");
          }

          if (!baseUrl) {
            return page;
          }

          return new URL(page, baseUrl).href;
        });
      });

      return song;
    });
  }

  function applyNewSongFlags(songs) {
    var unreadIds = readStoredArray(NEW_SONG_IDS_KEY);

    return songs.map(function (song) {
      return Object.assign({}, song, {
        isNew: unreadIds.indexOf(song.id) !== -1,
      });
    });
  }

  async function fetchSongCatalog(url, baseUrl) {
    var response = await fetch(url, { cache: "no-store" });

    if (!response.ok) {
      throw new Error("Songs catalog unavailable");
    }

    return normaliseCatalog(await response.json(), baseUrl);
  }

  function loadCachedSongs() {
    try {
      var cached = JSON.parse(localStorage.getItem(SONGS_CACHE_KEY) || "[]");

      return normaliseCatalog(cached, null);
    } catch (e) {
      return [];
    }
  }

  function saveSongsCache(songs) {
    try {
      localStorage.setItem(SONGS_CACHE_KEY, JSON.stringify(songs));
    } catch (e) {
      console.warn("Songs cache could not be saved", e);
    }
  }

  function formatTranslation(key, values) {
    return Object.keys(values).reduce(function (text, keyName) {
      return text.replace("{" + keyName + "}", String(values[keyName]));
    }, t(key));
  }

  function showSongsToast(message) {
    var toast = document.getElementById("songsToast");

    if (!toast) {
      toast = document.createElement("div");
      toast.id = "songsToast";
      toast.className = "songs-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("visible");

    window.clearTimeout(showSongsToast.timeoutId);

    showSongsToast.timeoutId = window.setTimeout(function () {
      toast.classList.remove("visible");
    }, 5000);
  }

  async function notifyNewSongs(newSongs) {
    if (!newSongs.length) {
      return;
    }

    var message =
      newSongs.length === 1
        ? formatTranslation("newSongAdded", { title: songTitle(newSongs[0]) })
        : formatTranslation("newSongsAdded", { count: newSongs.length });

    showSongsToast(message);

    var localNotifications =
      window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications;

    if (!localNotifications || !localNotifications.checkPermissions || !localNotifications.schedule) {
      return;
    }

    try {
      var permission = await localNotifications.checkPermissions();

      if (permission.display !== "granted") {
        return;
      }

      await localNotifications.schedule({
        notifications: [
          {
            id: Math.floor(Date.now() / 1000) % 2147483647,
            title: "Duttarim",
            body: message,
          },
        ],
      });
    } catch (e) {
      console.warn("System notification unavailable", e);
    }
  }

  async function refreshSongsFromRemote() {
    if (remoteRefreshPromise) {
      return remoteRefreshPromise;
    }

    remoteRefreshPromise = (async function () {
      try {
        var remoteSongs = await fetchSongCatalog(REMOTE_SONGS_URL, REMOTE_SONGS_URL);

        if (isOlderThanLastPublish(remoteSongs)) {
          return;
        }

        var knownIds = readStoredArray(KNOWN_SONG_IDS_KEY);

        var unreadIds = readStoredArray(NEW_SONG_IDS_KEY);

        var newSongs = remoteSongs.filter(function (song) {
          return knownIds.indexOf(song.id) === -1 && hasScore(song);
        });

        var isInitialRemoteCatalog = localStorage.getItem(INITIAL_REMOTE_CATALOG_PENDING_KEY) === "1";

        if (isInitialRemoteCatalog) {
          newSongs = [];
        }

        newSongs.forEach(function (song) {
          if (unreadIds.indexOf(song.id) === -1) {
            unreadIds.push(song.id);
          }
        });

        writeStoredArray(NEW_SONG_IDS_KEY, unreadIds);

        writeStoredArray(
          KNOWN_SONG_IDS_KEY,
          remoteSongs.map(function (song) {
            return song.id;
          }),
        );

        if (isInitialRemoteCatalog) {
          localStorage.removeItem(INITIAL_REMOTE_CATALOG_PENDING_KEY);
        }

        saveSongsCache(remoteSongs);

        songsData = applyNewSongFlags(remoteSongs);

        renderSongs();
        renderAdminSongs();

        await notifyNewSongs(newSongs);
      } catch (e) {
        // Offline use is an expected state; keep the cached catalog without
        // exposing implementation details in the production console.
      } finally {
        remoteRefreshPromise = null;
      }
    })();

    return remoteRefreshPromise;
  }

  async function initialiseSongs() {
    var localSongs = [];

    try {
      localSongs = await fetchSongCatalog(LOCAL_SONGS_URL, null);
    } catch (e) {
      console.warn("Bundled songs catalog unavailable", e);
    }

    var knownIds = readStoredArray(KNOWN_SONG_IDS_KEY);

    if (!knownIds.length) {
      localStorage.setItem(INITIAL_REMOTE_CATALOG_PENDING_KEY, "1");
    }

    if (!knownIds.length && localSongs.length) {
      writeStoredArray(
        KNOWN_SONG_IDS_KEY,
        localSongs.map(function (song) {
          return song.id;
        }),
      );
    }

    var cachedSongs = loadCachedSongs();

    songsData = applyNewSongFlags(cachedSongs.length ? cachedSongs : localSongs);

    // First launch has no saved catalog: show skeleton cards while the full
    // list downloads, and fall back to the bundled list if that takes long.
    catalogPending = !cachedSongs.length && navigator.onLine !== false;
    var fallbackTimer = setTimeout(finishCatalogLoading, 6000);
    function finishCatalogLoading() {
      clearTimeout(fallbackTimer);
      if (!catalogPending) return;
      catalogPending = false;
      renderSongs();
    }

    renderSongs();
    renderAdminSongs();

    refreshSongsFromRemote().then(function () {
      finishCatalogLoading();
      syncScoreCache();
    });
  }

  function adminSlug(value) {
    return value
      .toLocaleLowerCase("tr-TR")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ı/g, "i")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  var adminVersionEditor = createVersionEditor(
    document.getElementById("adminVersionEditor"),
    document.getElementById("adminDifficulty"),
    function () {
      return songsData;
    },
  );
  var adminEditingSongId = null;
  var adminDraftSimplePages = [];
  var adminDraftNotationPages = [];
  var adminDraftDarkPages = [];

  function adminDraftPages(kind) {
    if (kind === "simple") return adminDraftSimplePages;
    if (kind === "dark") return adminDraftDarkPages;
    return adminDraftNotationPages;
  }

  function adminEscapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  var ADMIN_UPLOAD_TYPES = ["image/png", "image/jpeg", "image/webp"];
  var ADMIN_MAX_PAGE_WIDTH = 2400;
  var ADMIN_KEEP_ORIGINAL_BYTES = 1.5 * 1024 * 1024;

  function adminFileExtension(type) {
    if (type === "image/png") return "png";
    if (type === "image/webp") return "webp";
    return "jpg";
  }

  function adminReadFile(blob) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        resolve(String(reader.result));
      };
      reader.onerror = function () {
        reject(new Error("Resim okunamadı"));
      };
      reader.readAsDataURL(blob);
    });
  }

  function adminCanvasBlob(canvas, type, quality) {
    return new Promise(function (resolve) {
      canvas.toBlob(resolve, type, quality);
    });
  }

  /*
   * Score pages are viewed on phones, so very large photos are scaled down and
   * re-encoded before upload. Small PNG/JPEG/WebP files are sent untouched;
   * other formats (such as HEIC from an iPhone) are converted when the device
   * can decode them.
   */
  async function adminPrepareImage(file) {
    var supported = ADMIN_UPLOAD_TYPES.indexOf(file.type) !== -1;
    var bitmap = null;
    try {
      bitmap = window.createImageBitmap ? await createImageBitmap(file) : null;
    } catch (e) {
      bitmap = null;
    }
    if (!bitmap) {
      if (!supported) throw new Error(file.name + ": bu resim biçimi desteklenmiyor (PNG, JPEG veya WebP seçin).");
      return { blob: file, type: file.type };
    }
    var tooWide = bitmap.width > ADMIN_MAX_PAGE_WIDTH;
    if (supported && !tooWide && file.size <= ADMIN_KEEP_ORIGINAL_BYTES) {
      bitmap.close && bitmap.close();
      return { blob: file, type: file.type };
    }
    var scale = Math.min(1, ADMIN_MAX_PAGE_WIDTH / bitmap.width);
    var canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    var context = canvas.getContext("2d");
    // Transparent PNG scores would turn black in JPEG; paint them on white.
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.imageSmoothingQuality = "high";
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close && bitmap.close();
    var blob = await adminCanvasBlob(canvas, "image/webp", 0.9);
    // Some WebViews ignore the WebP request and return PNG; fall back to JPEG.
    if (!blob || blob.type !== "image/webp") blob = await adminCanvasBlob(canvas, "image/jpeg", 0.9);
    if (!blob) throw new Error(file.name + ": resim hazırlanamadı.");
    // Keep the original when re-encoding did not make it smaller.
    if (supported && blob.size >= file.size) return { blob: file, type: file.type };
    return { blob: blob, type: blob.type };
  }

  function formatMegabytes(bytes) {
    return (bytes / (1024 * 1024)).toFixed(1).replace(".", ",") + " MB";
  }

  function adminCatalogPagePath(page) {
    if (typeof page !== "string") return "";
    if (page.indexOf("songs/") === 0) return page;
    try {
      var pathname = new URL(page).pathname;
      var marker = "/content/songs/";
      var markerIndex = pathname.indexOf(marker);
      if (markerIndex !== -1) {
        return "songs/" + decodeURIComponent(pathname.slice(markerIndex + marker.length));
      }
    } catch (error) {
      return "";
    }
    return "";
  }

  function adminCleanSong(song) {
    var copy = Object.assign({}, song);
    delete copy.isNew;
    copy.simplePages = (copy.simplePages || []).map(adminCatalogPagePath);
    copy.notationPages = (copy.notationPages || []).map(adminCatalogPagePath);
    if (copy.darkNotationPages) copy.darkNotationPages = copy.darkNotationPages.map(adminCatalogPagePath);
    return copy;
  }

  function adminPageName(item) {
    if (item.file) return item.file.name;
    var path = adminCatalogPagePath(item.path || "");
    return path.split("/").pop() || "Nota sayfası";
  }

  function adminPagePreview(item) {
    if (item.file) {
      if (!item.preview) item.preview = URL.createObjectURL(item.file);
      return item.preview;
    }
    return item.path || "";
  }

  function releaseAdminPreviews(pages) {
    pages.forEach(function (item) {
      if (item.preview) URL.revokeObjectURL(item.preview);
      item.preview = null;
    });
  }

  function renderAdminPages(kind) {
    // Simplified pages are kept in the catalog for compatibility but no longer edited.
    if (kind !== "notation" && kind !== "dark") return;
    var dark = kind === "dark";
    var pages = adminDraftPages(kind);
    var target = document.getElementById(dark ? "adminDarkPages" : "adminNotationPages");
    if (!target) return;
    var count = document.getElementById(dark ? "adminDarkPageCount" : "adminPageCount");
    if (count) count.textContent = pages.length + " sayfa";
    if (!pages.length) {
      target.innerHTML = dark
        ? '<p class="admin-empty">İsteğe bağlı. Koyu temada bu sayfalar gösterilir; eklenmezse normal sayfalar görünür.</p>'
        : '<p class="admin-empty">Henüz sayfa yok. Aşağıdan en az bir nota sayfası ekleyin.</p>';
      return;
    }
    target.innerHTML = pages
      .map(function (item, index) {
        var button = function (action, label, icon, disabled) {
          return (
            '<button type="button" data-admin-page-kind="' +
            kind +
            '" data-admin-page-action="' +
            action +
            '" data-admin-page-index="' +
            index +
            '" aria-label="' +
            label +
            '"' +
            (disabled ? " disabled" : "") +
            '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
            icon +
            '"/></svg></button>'
          );
        };
        return (
          '<div class="admin-page-row">' +
          '<span class="admin-page-number">' +
          (index + 1) +
          "</span>" +
          '<img class="admin-page-thumb" loading="lazy" alt="" src="' +
          adminEscapeHtml(adminPagePreview(item)) +
          '">' +
          '<span class="admin-page-info"><span class="admin-page-name">' +
          (item.file ? adminEscapeHtml(item.file.name) : "Yayında") +
          "</span>" +
          (item.file ? '<span class="admin-page-new">Yeni · ' + formatMegabytes(item.file.size) + "</span>" : "") +
          "</span>" +
          '<span class="admin-page-actions">' +
          button("up", (index + 1) + ". sayfayı yukarı taşı", "m6 15 6-6 6 6", index === 0) +
          button("down", (index + 1) + ". sayfayı aşağı taşı", "m6 9 6 6 6-6", index === pages.length - 1) +
          button("remove", (index + 1) + ". sayfayı kaldır", "M6 6l12 12M18 6 6 18", false) +
          "</span></div>"
        );
      })
      .join("");
  }

  function adminHiddenRegions() {
    var raw = document.getElementById("adminHiddenRegions").value;
    var codes = raw
      .split(/[\s,;]+/)
      .map(function (code) {
        return code.trim().toUpperCase();
      })
      .filter(Boolean);
    codes.forEach(function (code) {
      if (!/^[A-Z]{2}$/.test(code)) {
        throw new Error("Ülke kodu anlaşılamadı: " + code + ". İki harfli kod yazın, örneğin CN.");
      }
    });
    return uniqueRegions(codes);
  }

  function adminSongMeta(song) {
    var parts = [];
    if (ScoreVersions.isVersion(song)) parts.push(song.versionLevel + ". seviye");
    else {
      var level = { beginner: "Kolay", intermediate: "Orta", advanced: "Zor" }[songDifficulty(song)];
      if (level) parts.push(level);
    }
    parts.push(song.category === "exercise" || song.category === "exercises" ? "Alıştırma" : "Parça");
    var pages = (song.notationPages || []).length;
    parts.push(pages ? pages + " sayfa" : "Nota yok · uygulamada gizli");
    if (song.darkNotationPages && song.darkNotationPages.length) parts.push("Koyu nota: " + song.darkNotationPages.length + " sayfa");
    if (Array.isArray(song.hiddenRegions) && song.hiddenRegions.length) {
      parts.push("Gizli: " + song.hiddenRegions.join(", "));
    }
    return parts.join(" · ");
  }

  function renderAdminSongs() {
    var target = document.getElementById("adminSongList");
    if (!target) return;
    var count = document.getElementById("adminSongCount");
    if (count) count.textContent = String(songsData.length);
    var sorted = songsData.slice().sort(function (a, b) {
      var byTitle = songTitle(a).localeCompare(songTitle(b), "tr");
      return byTitle || (a.versionLevel || 0) - (b.versionLevel || 0);
    });
    target.innerHTML = sorted
      .map(function (song) {
        var protectedSong = song.id === "talka-tagliri";
        var editing = song.id === adminEditingSongId;
        return (
          '<div class="admin-song-row' +
          (editing ? " editing" : "") +
          (song.notationPages && song.notationPages.length ? "" : " hidden-song") +
          '"><span class="admin-song-text"><strong>' +
          adminEscapeHtml(songTitle(song)) +
          "</strong><small>" +
          adminEscapeHtml(adminSongMeta(song)) +
          "</small></span>" +
          '<span class="admin-song-actions">' +
          '<button class="admin-mini-btn" type="button" data-admin-edit="' +
          adminEscapeHtml(song.id) +
          '" aria-label="' +
          adminEscapeHtml(adminSongTitleWithLevel(song)) +
          ' düzenle"' +
          (editing ? ' aria-current="true"' : "") +
          '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4"/></svg></button>' +
          (ScoreVersions.isVersion(song)
            ? '<button class="admin-mini-btn" type="button" data-admin-version="' +
              adminEscapeHtml(song.id) +
              '" aria-label="' +
              adminEscapeHtml(songTitle(song)) +
              ' için yeni seviye ekle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>'
            : "") +
          '<button class="admin-mini-btn danger" type="button" data-admin-remove="' +
          adminEscapeHtml(song.id) +
          '" aria-label="' +
          adminEscapeHtml(songTitle(song)) +
          ' kaldır"' +
          (protectedSong ? ' disabled title="Uygulamayla gelen temel nota kaldırılamaz"' : "") +
          '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 11v6M14 11v6M7 7l1 13h8l1-13M9 7V4h6v3"/></svg></button>' +
          "</span></div>"
        );
      })
      .join("");
  }

  function adminHasUnsavedPages() {
    return adminDraftNotationPages.concat(adminDraftDarkPages).some(function (item) {
      return item.file;
    });
  }

  function confirmDiscardAdminDraft() {
    return !adminHasUnsavedPages() || window.confirm("Eklediğiniz yeni sayfalar yayınlanmadı. Vazgeçilsin mi?");
  }

  function showAdminEditing(label, buttonText) {
    var banner = document.getElementById("adminEditingBanner");
    document.getElementById("adminEditingTitle").textContent = label || "";
    banner.classList.toggle("hidden", !label);
    document.getElementById("adminFormTitle").textContent = label ? "Notayı düzenle" : "Yeni nota";
    document.getElementById("adminPublish").textContent = buttonText;
    document.getElementById("adminCancelEdit").classList.toggle("hidden", !label);
  }

  function revealAdminForm() {
    var library = document.getElementById("adminLibrary");
    if (library) library.open = false;
    var form = document.getElementById("adminSongForm");
    var panel = document.getElementById("settingsPanel");
    if (form && panel) {
      panel.scrollTo({
        top: Math.max(0, form.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop - 90),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
    document.getElementById("adminLatinTitle").focus({ preventScroll: true });
  }

  function resetAdminEditor() {
    var token = document.getElementById("adminToken").value;

    var form = document.getElementById("adminSongForm");

    if (form) {
      form.reset();
    }

    document.getElementById("adminToken").value = token;

    document.getElementById("adminTempo").value = "90";

    adminEditingSongId = null;
    adminVersionEditor.set(null);

    adminDraftSimplePages = [];

    releaseAdminPreviews(adminDraftNotationPages);
    adminDraftNotationPages = [];
    releaseAdminPreviews(adminDraftDarkPages);
    adminDraftDarkPages = [];

    showAdminEditing("", "Notayı yayınla");
    document.querySelectorAll("#adminSongForm details").forEach(function (group) {
      group.open = false;
    });
    renderAdminSongs();

    var status = document.getElementById("adminStatus");

    if (status) {
      status.textContent = "";

      status.className = "admin-status";
    }

    renderAdminPages("simple");

    renderAdminPages("notation");

    renderAdminPages("dark");
  }

  function editAdminSong(songId) {
    var song = songsData.find(function (item) {
      return item.id === songId;
    });

    if (!song) {
      return;
    }

    if (song.id !== adminEditingSongId && !confirmDiscardAdminDraft()) {
      return;
    }
    releaseAdminPreviews(adminDraftNotationPages);

    adminVersionEditor.set(song);
    $("#adminCategory").value =
      song.category === "exercise" || song.category === "exercises" ? "exercise" : "piece";
    $("#adminDifficulty").value = songDifficulty(song) === "unspecified" ? "" : songDifficulty(song);
    $("#adminTuning").value = songTuning(song) === "unspecified" ? "" : songTuning(song);
    adminEditingSongId = song.id;

    document.getElementById("adminLatinTitle").value = song.title.latin || "";

    document.getElementById("adminUyghurTitle").value = song.title.ug || "";

    document.getElementById("adminTempo").value = song.tempo || 90;

    document.getElementById("adminHiddenRegions").value = (song.hiddenRegions || []).join(", ");

    /*
     * Yeni çok dilli alanlar.
     * Eski Key sistemi varsa otomatik doldur.
     */

    document.getElementById("adminOriginTr").value =
      song.origin && song.origin.tr
        ? song.origin.tr
        : song.originKey
          ? translations.tr[song.originKey] || ""
          : "";

    document.getElementById("adminOriginEn").value =
      song.origin && song.origin.en
        ? song.origin.en
        : song.originKey
          ? translations.en[song.originKey] || ""
          : "";

    document.getElementById("adminOriginUg").value =
      song.origin && song.origin.ug
        ? song.origin.ug
        : song.originKey
          ? translations.ug[song.originKey] || ""
          : "";

    document.getElementById("adminSourceTr").value =
      song.sourceNotes && song.sourceNotes.tr
        ? song.sourceNotes.tr
        : song.sourceKey
          ? translations.tr[song.sourceKey] || ""
          : "";

    document.getElementById("adminSourceEn").value =
      song.sourceNotes && song.sourceNotes.en
        ? song.sourceNotes.en
        : song.sourceKey
          ? translations.en[song.sourceKey] || ""
          : "";

    document.getElementById("adminSourceUg").value =
      song.sourceNotes && song.sourceNotes.ug
        ? song.sourceNotes.ug
        : song.sourceKey
          ? translations.ug[song.sourceKey] || ""
          : "";

    document.getElementById("adminArrangementTr").value =
      song.arrangementNotes && song.arrangementNotes.tr
        ? song.arrangementNotes.tr
        : song.arrangementKey
          ? translations.tr[song.arrangementKey] || ""
          : "";

    document.getElementById("adminArrangementEn").value =
      song.arrangementNotes && song.arrangementNotes.en
        ? song.arrangementNotes.en
        : song.arrangementKey
          ? translations.en[song.arrangementKey] || ""
          : "";

    document.getElementById("adminArrangementUg").value =
      song.arrangementNotes && song.arrangementNotes.ug
        ? song.arrangementNotes.ug
        : song.arrangementKey
          ? translations.ug[song.arrangementKey] || ""
          : "";

    adminDraftSimplePages = (song.simplePages || []).map(function (path) {
      return {
        path: path,
      };
    });

    adminDraftNotationPages = (song.notationPages || []).map(function (path) {
      return {
        path: path,
      };
    });

    releaseAdminPreviews(adminDraftDarkPages);
    adminDraftDarkPages = (song.darkNotationPages || []).map(function (path) {
      return {
        path: path,
      };
    });
    renderAdminPages("dark");

    showAdminEditing(adminSongTitleWithLevel(song), "Değişiklikleri yayınla");
    // Open the text groups that already have content.
    document.querySelectorAll("#adminSongForm details").forEach(function (group) {
      group.open = Array.from(group.querySelectorAll("input, textarea")).some(function (field) {
        return field.value.trim();
      });
    });
    document.getElementById("adminDarkGroup").open = adminDraftDarkPages.length > 0;

    renderAdminPages("notation");
    renderAdminSongs();
    revealAdminForm();
  }

  function adminSongTitleWithLevel(song) {
    return songTitle(song) + (ScoreVersions.isVersion(song) ? " · " + song.versionLevel + ". seviye" : "");
  }

  function addAdminFiles(kind, fileList) {
    var target = adminDraftPages(kind);
    var skipped = [];
    Array.from(fileList || []).forEach(function (file) {
      if (file.type && file.type.indexOf("image/") !== 0) {
        skipped.push(file.name);
        return;
      }
      target.push({ file: file });
    });
    renderAdminPages(kind);
    var status = document.getElementById("adminStatus");
    if (status) {
      status.className = "admin-status" + (skipped.length ? " error" : "");
      status.textContent = skipped.length ? "Resim olmadığı için eklenmedi: " + skipped.join(", ") : "";
    }
  }

  function moveAdminPage(kind, index, action) {
    var pages = adminDraftPages(kind);
    if (action === "remove") releaseAdminPreviews(pages.splice(index, 1));
    if (action === "up" && index > 0) {
      var previous = pages[index - 1];
      pages[index - 1] = pages[index];
      pages[index] = previous;
    }
    if (action === "down" && index < pages.length - 1) {
      var next = pages[index + 1];
      pages[index + 1] = pages[index];
      pages[index] = next;
    }
    renderAdminPages(kind);
  }

  var LAST_PUBLISH_KEY = "duttarimLastPublishV1";
  var PUBLISH_PROPAGATION_MS = 15 * 60 * 1000;

  /* Sends one change; the server merges it into the catalog it reads from GitHub. */
  async function adminPublishRequest(change, uploads) {
    var response;
    try {
      response = await fetch(ADMIN_API_URL + "/publish", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: "Bearer " + document.getElementById("adminToken").value,
        },
        body: JSON.stringify(Object.assign({}, change, { files: uploads })),
      });
    } catch (e) {
      throw new Error("Yayın servisine ulaşılamadı. İnternet bağlantısını kontrol edin.");
    }
    var result = await response.json().catch(function () {
      return {};
    });
    if (response.status === 401) throw new Error("Yönetici anahtarı hatalı.");
    if (!response.ok) throw new Error(result.error || "Yayın başarısız");
    return result;
  }

  /*
   * GitHub Pages serves the old catalog for several minutes after a publish.
   * Remember what was published so a refresh in that window does not bring
   * the old list back on this device.
   */
  function rememberPublishedCatalog(catalog) {
    try {
      localStorage.setItem(LAST_PUBLISH_KEY, JSON.stringify({ at: Date.now(), catalog: JSON.stringify(catalog) }));
    } catch (e) {}
  }

  function isOlderThanLastPublish(remoteSongs) {
    try {
      var last = JSON.parse(localStorage.getItem(LAST_PUBLISH_KEY) || "null");
      if (!last) return false;
      if (Date.now() - last.at > PUBLISH_PROPAGATION_MS) {
        localStorage.removeItem(LAST_PUBLISH_KEY);
        return false;
      }
      if (JSON.stringify(remoteSongs.map(adminCleanSong)) === last.catalog) {
        localStorage.removeItem(LAST_PUBLISH_KEY);
        return false;
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  /* Apply the server's merged catalog here, and keep new pages viewable before Pages deploys. */
  async function applyPublishedCatalog(result, uploads) {
    if (!Array.isArray(result.catalog)) return;
    rememberPublishedCatalog(result.catalog);
    songsData = applyNewSongFlags(normaliseCatalog(result.catalog, REMOTE_SONGS_URL));
    saveSongsCache(songsData);
    var cache = await openScoreCache();
    if (cache) {
      await Promise.all(
        uploads.map(function (upload) {
          var url = new URL(upload.path, REMOTE_SONGS_URL).href;
          scoreRevalidated[url] = true;
          return cache.put(url, new Response(upload.blob, { headers: { "content-type": upload.type } })).catch(function () {});
        }),
      );
    }
    renderSongs();
    renderAdminSongs();
  }

  async function removeAdminSong(songId) {
    var song = songsData.find(function (item) {
      return item.id === songId;
    });
    if (!song || song.id === "talka-tagliri") return;
    if (!document.getElementById("adminToken").value) {
      showSongsToast("Önce yönetici anahtarını girin.");
      return;
    }
    if (!window.confirm(songTitle(song) + " çevrimiçi katalogdan kaldırılsın mı?")) return;
    var status = document.getElementById("adminStatus");
    status.className = "admin-status";
    status.textContent = "Katalog güncelleniyor…";
    try {
      var result = await adminPublishRequest(
        { op: "remove", id: songId, message: "Remove " + song.title.latin + " from Duttarim catalog" },
        [],
      );
      await applyPublishedCatalog(result, []);
      resetAdminEditor();
      status.textContent = "Nota çevrimiçi katalogdan kaldırıldı. Dosyalar kurtarma için saklandı.";
      status.classList.add("success");
    } catch (error) {
      status.textContent = error.message || "Kaldırma başarısız";
      status.classList.add("error");
    }
  }

  async function publishAdminSong(event) {
    event.preventDefault();
    var status = document.getElementById("adminStatus");
    var button = document.getElementById("adminPublish");
    status.className = "admin-status";

    if (!ADMIN_API_URL) {
      status.textContent = "Yayın servisi henüz bağlanmadı.";
      status.classList.add("error");
      return;
    }

    if (!document.getElementById("adminSongForm").reportValidity()) return;
    var title = document.getElementById("adminLatinTitle").value.trim();
    var versionFields;
    try {
      versionFields = adminVersionEditor.read();
    } catch (error) {
      status.textContent = error.message;
      status.classList.add("error");
      return;
    }
    var id =
      adminEditingSongId ||
      (versionFields.versionGroup
        ? versionFields.versionGroup.id + "-level-" + versionFields.versionLevel
        : adminSlug(title));
    if (!id || !adminDraftNotationPages.length) {
      status.textContent = "Parça adı ve en az bir nota sayfası gereklidir.";

      status.classList.add("error");

      return;
    }
    if (
      !adminEditingSongId &&
      songsData.some(function (song) {
        return song.id === id;
      })
    ) {
      status.textContent = "Bu isimde bir nota zaten var.";
      status.classList.add("error");
      return;
    }

    var idleLabel = button.textContent;
    button.disabled = true;
    button.textContent = "Yayınlanıyor…";
    document.getElementById("adminCancelEdit").disabled = true;
    status.textContent = "Resimler hazırlanıyor…";
    try {
      var uploads = [];
      var stamp = Date.now();
      var newFiles = adminDraftNotationPages.concat(adminDraftDarkPages).filter(function (item) {
        return item.file;
      }).length;
      var prepared = 0;
      async function prepare(items, kind) {
        var paths = [];
        for (var index = 0; index < items.length; index += 1) {
          var item = items[index];
          if (!item.file) {
            var existing = adminCatalogPagePath(item.path);
            if (!existing) throw new Error("Bir sayfanın konumu okunamadı. Sayfayı kaldırıp yeniden ekleyin.");
            paths.push(existing);
            continue;
          }
          if (kind === "normal" || kind === "koyu") {
            prepared += 1;
            status.textContent = "Resimler hazırlanıyor… " + prepared + "/" + newFiles;
          }
          var image = await adminPrepareImage(item.file);
          if (image.blob.size > 8 * 1024 * 1024) {
            throw new Error(item.file.name + " çok büyük (" + formatMegabytes(image.blob.size) + "). En fazla 8 MB olabilir.");
          }
          var path =
            "songs/" + id.replace(/-/g, "_") + "_" + kind + "_" + stamp + "_" + (index + 1) + "." + adminFileExtension(image.type);
          paths.push(path);
          uploads.push({ path: path, type: image.type, base64: await adminReadFile(image.blob), blob: image.blob });
        }
        return paths;
      }
      var simplePaths = await prepare(adminDraftSimplePages, "basit");
      var notationPaths = await prepare(adminDraftNotationPages, "normal");
      var darkPaths = await prepare(adminDraftDarkPages, "koyu");
      var cleanCatalog = songsData.map(adminCleanSong);
      var wasEditing = !!adminEditingSongId;
      var updatedSong = {
        category: $("#adminCategory").value,
        difficulty: $("#adminDifficulty").value,
        tuning: $("#adminTuning").value,

        id: id,

        title: {
          latin: title,

          ug: document.getElementById("adminUyghurTitle").value.trim(),
        },

        origin: {
          tr: document.getElementById("adminOriginTr").value.trim(),

          en: document.getElementById("adminOriginEn").value.trim(),

          ug: document.getElementById("adminOriginUg").value.trim(),
        },

        tempo: Number(document.getElementById("adminTempo").value),

        simplePages: simplePaths,

        notationPages: notationPaths,

        sourceNotes: {
          tr: document.getElementById("adminSourceTr").value.trim(),

          en: document.getElementById("adminSourceEn").value.trim(),

          ug: document.getElementById("adminSourceUg").value.trim(),
        },

        arrangementNotes: {
          tr: document.getElementById("adminArrangementTr").value.trim(),

          en: document.getElementById("adminArrangementEn").value.trim(),

          ug: document.getElementById("adminArrangementUg").value.trim(),
        },
      };
      Object.assign(updatedSong, versionFields);
      if (versionFields.versionGroup) delete updatedSong.difficulty;
      if (darkPaths.length) updatedSong.darkNotationPages = darkPaths;
      var hiddenRegions = adminHiddenRegions();
      if (hiddenRegions.length) updatedSong.hiddenRegions = hiddenRegions;
      if (adminEditingSongId) {
        cleanCatalog = cleanCatalog.map(function (song) {
          return song.id === id ? updatedSong : song;
        });
      } else {
        cleanCatalog.push(updatedSong);
      }
      // Quick local check; the server validates again against the live catalog.
      ScoreVersions.validate(cleanCatalog);
      var uploadBytes = uploads.reduce(function (sum, upload) {
        return sum + upload.blob.size;
      }, 0);
      status.textContent = "Yayınlanıyor…" + (uploadBytes ? " (" + formatMegabytes(uploadBytes) + ")" : "");
      var result = await adminPublishRequest(
        {
          op: "upsert",
          mode: wasEditing ? "update" : "create",
          song: updatedSong,
          message: (wasEditing ? "Update " : "Add ") + title + " from Duttarim app",
        },
        uploads.map(function (upload) {
          return { path: upload.path, type: upload.type, base64: upload.base64 };
        }),
      );
      await applyPublishedCatalog(result, uploads);
      resetAdminEditor();
      status.textContent = wasEditing
        ? "Nota güncellendi. Diğer cihazlarda birkaç dakika içinde görünür."
        : "Nota yayınlandı. Diğer cihazlarda birkaç dakika içinde görünür.";
      status.classList.add("success");
    } catch (error) {
      status.textContent = error.message || "Yayın başarısız";
      status.classList.add("error");
      button.textContent = idleLabel;
    } finally {
      button.disabled = false;
      document.getElementById("adminCancelEdit").disabled = false;
    }
  }

  /* FAVORITES */

  var favoriteSongs = readStoredArray("favoriteSongs").filter(function (id) {
    return typeof id === "string";
  });

  function isFavorite(songId) {
    return favoriteSongs.indexOf(songId) !== -1;
  }

  function toggleFavorite(songId) {
    var index = favoriteSongs.indexOf(songId);

    if (index === -1) {
      favoriteSongs.push(songId);
      var favouriteSong = songsData.find(function (song) {
        return song.id === songId;
      });
      if (favouriteSong) prefetchScorePages(pagesForTheme(favouriteSong));
    } else {
      favoriteSongs.splice(index, 1);
    }

    writeStoredArray("favoriteSongs", favoriteSongs);

    renderSongs();
  }

  /* SONG NAME */

  function songTitle(song) {
    if (lang === "ug" && song.title && song.title.ug) {
      return song.title.ug;
    }

    return song.title.latin;
  }

  /* SONG STATE */

  var activeSong = null;
  var activeScorePage = 0;

  /* SONG LIST */

  var expandedVersionGroups = new Set();
  function versionShortLabel(n) {
    return lang === "tr" ? n + ".sv" : lang === "ug" ? n + "-د" : n + ".lvl";
  }
  function versionText(key, n) {
    var labels = {
      tr: {
        versions: "Versiyonlar",
        empty: "Henüz versiyonlu eser yok",
        help: "Bir eserin farklı seviyelerdeki çalınımları burada bir araya gelir.",
        count: n + " çalınım · Seviyeyi seç",
        level: n + ". seviye",
      },
      en: {
        versions: "Versions",
        empty: "No multi-version pieces yet",
        help: "Different levels of the same piece appear together here.",
        count: n + " versions · Choose a level",
        level: "Level " + n,
      },
      ug: {
        versions: "نۇسخىلار",
        empty: "تېخى كۆپ نۇسخىلىق ئەسەر يوق",
        help: "بىر ئەسەرنىڭ ئوخشىمىغان دەرىجىدىكى چېلىنىشلىرى بۇ يەردە كۆرسىتىلىدۇ.",
        count: n + " خىل چېلىنىش · دەرىجىنى تاللاڭ",
        level: n + "-دەرىجە",
      },
    };
    return (labels[lang] || labels.tr)[key];
  }
  function versionStackMarkup(group) {
    var id = "versions-" + group[0].versionGroup.id;
    var title = songTitle({ title: group[0].versionGroup.title });
    return (
      '<details class="score-stack" data-version-group="' +
      adminEscapeHtml(group[0].versionGroup.id) +
      '" ' +
      (expandedVersionGroups.has(group[0].versionGroup.id) ? "open" : "") +
      '><summary aria-controls="' +
      adminEscapeHtml(id) +
      '"><span class="stack-icon">' +
      libraryIcon("versions") +
      '</span><span class="stack-copy"><strong>' +
      adminEscapeHtml(title) +
      "</strong><small>" +
      versionText("count", group.length) +
      '</small></span><span class="stack-chevron" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary><div class="stack-children" id="' +
      adminEscapeHtml(id) +
      '">' +
      group
        .slice()
        .sort(function (a, b) {
          return a.versionLevel - b.versionLevel;
        })
        .map(songCardMarkup)
        .join("") +
      "</div></details>"
    );
  }
  function bindVersionStackAnimation(details) {
    var summary = details.querySelector("summary");
    var animation = null;
    var desiredOpen = details.open;
    function remember() {
      if (desiredOpen) expandedVersionGroups.add(details.dataset.versionGroup);
      else expandedVersionGroups.delete(details.dataset.versionGroup);
    }
    details.addEventListener("toggle", function () {
      if (!animation) {
        desiredOpen = details.open;
        remember();
      }
    });
    summary.addEventListener("click", function (event) {
      event.preventDefault();
      var start = details.getBoundingClientRect().height;
      desiredOpen = !desiredOpen;
      remember();
      if (animation) {
        animation.cancel();
        animation = null;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !details.animate) {
        details.open = desiredOpen;
        details.style.overflow = "";
        return;
      }
      details.open = true;
      var end = desiredOpen ? details.getBoundingClientRect().height : summary.getBoundingClientRect().height;
      details.style.overflow = "hidden";
      var run = details.animate([{ height: start + "px" }, { height: end + "px" }], {
        duration: 220,
        easing: "cubic-bezier(.2,.7,.2,1)",
      });
      animation = run;
      run.onfinish = function () {
        if (animation !== run) return;
        details.open = desiredOpen;
        animation = null;
        details.style.overflow = "";
        run.cancel();
      };
    });
  }
  function versionListMarkup(songs) {
    var groups = new Map();
    songs.filter(ScoreVersions.isVersion).forEach(function (s) {
      var id = s.versionGroup.id;
      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(s);
    });
    var seen = new Set();
    return songs
      .map(function (s) {
        if (!ScoreVersions.isVersion(s)) return songCardMarkup(s);
        if (seen.has(s.versionGroup.id)) return "";
        seen.add(s.versionGroup.id);
        return versionStackMarkup(groups.get(s.versionGroup.id));
      })
      .join("");
  }
  var difficultyOrder = ["beginner", "intermediate", "advanced", "unspecified"];
  function songDifficulty(song) {
    return ["beginner", "intermediate", "advanced"].indexOf(song.difficulty) !== -1
      ? song.difficulty
      : "unspecified";
  }
  function songTuning(song) {
    return ["normal", "big"].indexOf(song.tuning) !== -1 ? song.tuning : "unspecified";
  }
  function songMetadata(song) {
    var parts = [songOrigin(song)];
    if (ScoreVersions.isVersion(song)) parts.push(versionText("level", song.versionLevel));
    else if (songDifficulty(song) !== "unspecified") parts.push(t(songDifficulty(song)));
    if (songTuning(song) !== "unspecified") parts.push(t(songTuning(song)));
    return parts.filter(Boolean).join(" · ");
  }
  function libraryIcon(name) {
    var paths = {
      versions: '<rect x="8" y="3" width="12" height="15" rx="2"/><path d="M5 7v12a2 2 0 0 0 2 2h9"/><path d="M11 8h6M11 12h6"/>',
      all: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
      pieces: '<path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
      exercises: '<path d="M7 21h10L13 3h-2L7 21Z"/><path d="m12 15 6-8M10 18h4"/>',
      favorites:
        '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
      shuffle:
        '<path d="m17 3 4 4-4 4M3 17h3c5 0 5-10 10-10h5M17 13l4 4-4 4M3 7h3c2 0 3 2 4 4M14 16l2 1h5"/>',
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + paths[name] + "</svg>";
  }
  function songThumbnail(song) {
    var exercise = song.category === "exercise" || song.category === "exercises";
    var shape = exercise
      ? '<path d="M8 20h8L13 4h-2L8 20Z"/><path d="m12 14 6-7M10 17h4"/>'
      : '<path d="M9 17V5l10-2v12M9 8l10-2"/><ellipse cx="6" cy="17" rx="3" ry="2"/><ellipse cx="16" cy="15" rx="3" ry="2"/>';
    return (
      '<div class="song-card-icon" data-level="' +
      songDifficulty(song) +
      '" role="img" aria-label="' +
      t(exercise ? "exercises" : "pieces") +
      '"><svg viewBox="0 0 24 24" aria-hidden="true">' +
      shape +
      "</svg></div>"
    );
  }
  function songCardMarkup(song) {
    var notation = (song.notationPages || []).length;
    var favorite = isFavorite(song.id);
    var version = ScoreVersions.isVersion(song);
    return (
      '<div class="song-card-wrap" ' +
      (version ? 'data-band="' + ScoreVersions.band(song.versionLevel) + '" ' : "") +
      'data-level="' +
      songDifficulty(song) +
      '"><button class="song-card" data-song-id="' +
      adminEscapeHtml(song.id) +
      '" type="button">' +
      songThumbnail(song) +
      '<div class="song-card-copy"><div class="song-title-row"><strong class="song-card-title">' +
      adminEscapeHtml(songTitle(song)) +
      "</strong>" +
      (song.isNew ? '<span class="song-new">' + t("newSong") + "</span>" : "") +
      '</div><span class="song-card-meta">' +
      adminEscapeHtml(
        version
          ? [songOrigin(song), songTuning(song) !== "unspecified" ? t(songTuning(song)) : ""]
              .filter(Boolean)
              .join(" · ")
          : songMetadata(song),
      ) +
      '</span><div class="song-card-tags">' +
      (song.tempo ? "<span>♩ " + adminEscapeHtml(song.tempo) + "</span>" : "") +
      "<span>" +
      notation +
      " " +
      t("pages") +
      "</span></div></div></button>" +
      (version
        ? '<span class="version-badge" aria-label="' +
          adminEscapeHtml(versionText("level", song.versionLevel)) +
          '">' +
          versionShortLabel(song.versionLevel) +
          "</span>"
        : "") +
      '<button class="song-favorite-btn ' +
      (favorite ? "active" : "") +
      '" data-favorite-id="' +
      adminEscapeHtml(song.id) +
      '" type="button" aria-pressed="' +
      favorite +
      '" aria-label="' +
      adminEscapeHtml(t(favorite ? "removeFavorite" : "addFavorite") + ": " + songTitle(song)) +
      '">' +
      libraryIcon("favorites") +
      "</button></div>"
    );
  }
  function renderSongs() {
    var filters = $("#libraryFilters");
    if (filters) {
      filters.setAttribute("aria-label", t("contentType"));
      filters.querySelectorAll("[data-category]").forEach(function (button) {
        button.innerHTML =
          libraryIcon(button.dataset.category) +
          "<span>" +
          (button.dataset.category === "versions"
            ? versionText("versions")
            : t(button.dataset.category === "all" ? "allContent" : button.dataset.category)) +
          "</span>";
        button.setAttribute("aria-pressed", String(libraryCategory === button.dataset.category));
      });
    }
    var levelControls = $("#libraryLevels");
    var grouped = libraryCategory === "pieces" || libraryCategory === "exercises";
    if (levelControls) {
      levelControls.hidden = !grouped;
      levelControls.setAttribute("aria-label", t("difficulty"));
      levelControls.querySelectorAll("[data-level]").forEach(function (button) {
        button.textContent = t(button.dataset.level === "all" ? "allLevels" : button.dataset.level);
        button.setAttribute("aria-pressed", String(libraryLevel === button.dataset.level));
      });
    }
    var list = $("#songList");
    if (!list) return;
    list.setAttribute("aria-busy", String(catalogPending));
    if (catalogPending) {
      var skeleton = "";
      for (var skeletonIndex = 0; skeletonIndex < 5; skeletonIndex += 1) {
        skeleton +=
          '<div class="song-card song-card-skeleton" aria-hidden="true">' +
          '<span class="skeleton-block skeleton-icon"></span>' +
          '<span class="skeleton-lines"><span class="skeleton-block"></span><span class="skeleton-block"></span></span>' +
          "</div>";
      }
      list.innerHTML =
        '<span class="visually-hidden" role="status">' + adminEscapeHtml(t("libraryLoading")) + "</span>" + skeleton;
      return;
    }
    var visible = songsData.filter(hasScore).filter(function (song) {
      var category = song.category === "exercise" || song.category === "exercises" ? "exercises" : "pieces";
      if (ScoreVersions.isVersion(song))
        return libraryCategory === "all" || (libraryCategory === "favorites" && isFavorite(song.id));
      return (
        (libraryCategory === "all" ||
          libraryCategory === category ||
          (libraryCategory === "favorites" && isFavorite(song.id))) &&
        (!grouped || libraryLevel === "all" || libraryLevel === songDifficulty(song))
      );
    });
    if (grouped) {
      list.innerHTML = difficultyOrder
        .map(function (level) {
          var group = visible.filter(function (song) {
            return songDifficulty(song) === level;
          });
          if (!group.length) return "";
          return (
            '<section class="library-group" aria-labelledby="group-' +
            level +
            '"><h3 id="group-' +
            level +
            '" class="library-group-title"><span>' +
            t(level) +
            '</span><span class="group-count">' +
            group.length +
            "</span></h3>" +
            group.map(songCardMarkup).join("") +
            "</section>"
          );
        })
        .join("");
    } else list.innerHTML = versionListMarkup(visible);
    list.querySelectorAll(".score-stack").forEach(bindVersionStackAnimation);
    if (!visible.length) {
      list.innerHTML =
        '<div class="library-empty">' +
        libraryIcon(libraryCategory === "favorites" ? "favorites" : "pieces") +
        "<strong>" +
        (libraryCategory === "versions"
          ? versionText("empty")
          : t(libraryCategory === "favorites" ? "emptyLibrary" : "emptyLevel")) +
        "</strong><p>" +
        (libraryCategory === "versions"
          ? versionText("help")
          : t(libraryCategory === "favorites" ? "emptyFavoritesHelp" : "emptyLevelHelp")) +
        '</p><button type="button" id="resetLibraryFilters">' +
        t("showAllPieces") +
        "</button></div>";
      $("#resetLibraryFilters").onclick = function () {
        libraryCategory = "all";
        libraryLevel = "all";
        renderSongs();
      };
    }
    list.querySelectorAll(".song-card").forEach(function (card) {
      card.onclick = function () {
        openSong(card.dataset.songId);
      };
    });
    list.querySelectorAll(".song-favorite-btn").forEach(function (button) {
      button.onclick = function (event) {
        event.preventDefault();
        var id = button.dataset.favoriteId;
        toggleFavorite(id);
        showSongsToast(t(isFavorite(id) ? "favoriteAdded" : "favoriteRemoved"));
        var next = list.querySelector('[data-favorite-id="' + CSS.escape(id) + '"]');
        if (next) next.focus({ preventScroll: true });
        else if ($("#resetLibraryFilters")) $("#resetLibraryFilters").focus();
      };
    });
  }

  /*
   * Only standard notation is shown. Catalog entries keep their simplePages
   * field for compatibility, but pieces without notation pages stay hidden.
   */
  function hasScore(song) {
    return !!(song.notationPages && song.notationPages.length) && !hiddenInThisRegion(song);
  }

  /* CURRENT PAGES */

  function isDarkTheme() {
    return document.documentElement.dataset.theme === "dark";
  }

  /* Dark theme shows the dark-score pages when a piece has them, otherwise the normal ones. */
  function pagesForTheme(song) {
    if (!song) return [];
    if (isDarkTheme() && song.darkNotationPages && song.darkNotationPages.length) return song.darkNotationPages;
    return song.notationPages || [];
  }

  function getCurrentPages() {
    return pagesForTheme(activeSong);
  }

  // Switching theme while a score is open swaps to the matching pages.
  window.addEventListener("duttar-theme-change", function () {
    if (!activeSong || !activeSong.darkNotationPages || !activeSong.darkNotationPages.length) return;
    var pages = getCurrentPages();
    activeScorePage = Math.max(0, Math.min(activeScorePage, pages.length - 1));
    renderCurrentScorePage();
  });

  /* =========================================
   SCORE LOADING
   Remote pages are kept in Cache Storage so a score opened once also opens
   offline. Each page shows a skeleton until its image is decoded, the
   neighbouring pages are fetched in the background, and a newer request
   always wins over an older one.
   ========================================= */

  var SCORE_CACHE_NAME = "duttarim-scores-v1";
  var SCORE_MEMORY_LIMIT = 8;
  var scoreObjectUrls = [];
  var scoreRevalidated = Object.create(null);
  var scoreLoadToken = 0;

  function isRemoteScore(url) {
    try {
      var parsed = new URL(url, location.href);
      return /^https?:$/.test(parsed.protocol) && parsed.origin !== location.origin;
    } catch (e) {
      return false;
    }
  }

  async function openScoreCache() {
    if (!("caches" in window)) return null;
    try {
      return await caches.open(SCORE_CACHE_NAME);
    } catch (e) {
      return null;
    }
  }

  function rememberScoreObjectUrl(url, objectUrl) {
    scoreObjectUrls.push({ url: url, objectUrl: objectUrl });
    while (scoreObjectUrls.length > SCORE_MEMORY_LIMIT) {
      URL.revokeObjectURL(scoreObjectUrls.shift().objectUrl);
    }
    return objectUrl;
  }

  function memoryScoreUrl(url) {
    var hit = scoreObjectUrls.find(function (item) {
      return item.url === url;
    });
    return hit ? hit.objectUrl : null;
  }

  /* Refresh a cached page once per session, for pages re-published under the same name. */
  function revalidateScore(cache, url) {
    if (scoreRevalidated[url] || navigator.onLine === false) return;
    scoreRevalidated[url] = true;
    fetch(url, { mode: "cors", cache: "no-cache" })
      .then(function (response) {
        if (response.ok) return cache.put(url, response);
      })
      .catch(function () {});
  }

  /* Returns a URL an <img> can show, from memory, the score cache or the network. */
  async function resolveScoreSource(url) {
    if (!isRemoteScore(url)) return url;
    var remembered = memoryScoreUrl(url);
    if (remembered) return remembered;
    var cache = await openScoreCache();
    if (cache) {
      var cached = await cache.match(url).catch(function () {
        return null;
      });
      if (cached) {
        revalidateScore(cache, url);
        return rememberScoreObjectUrl(url, URL.createObjectURL(await cached.blob()));
      }
    }
    try {
      var response = await fetch(url, { mode: "cors" });
      if (!response.ok) throw new Error("Score page unavailable");
      scoreRevalidated[url] = true;
      if (cache) await cache.put(url, response.clone()).catch(function () {});
      return rememberScoreObjectUrl(url, URL.createObjectURL(await response.blob()));
    } catch (e) {
      // Without CORS or Cache Storage the plain URL still works through the HTTP cache.
      return url;
    }
  }

  /* Warm the cache for pages the user is likely to open next. */
  async function prefetchScorePages(urls) {
    var cache = await openScoreCache();
    if (!cache || navigator.onLine === false) return;
    for (var i = 0; i < urls.length; i += 1) {
      var url = urls[i];
      if (!isRemoteScore(url)) continue;
      try {
        if (await cache.match(url)) continue;
        var response = await fetch(url, { mode: "cors" });
        if (response.ok) {
          scoreRevalidated[url] = true;
          await cache.put(url, response);
        }
      } catch (e) {
        return;
      }
    }
  }

  function whenIdle(callback) {
    if (window.requestIdleCallback) window.requestIdleCallback(callback, { timeout: 3000 });
    else setTimeout(callback, 600);
  }

  /* Keep pages of favourites offline, and drop pages no longer in the catalog. */
  function syncScoreCache() {
    whenIdle(async function () {
      var cache = await openScoreCache();
      if (!cache) return;
      var wanted = Object.create(null);
      songsData.forEach(function (song) {
        (song.notationPages || []).concat(song.darkNotationPages || []).forEach(function (page) {
          wanted[page] = true;
        });
      });
      try {
        var keys = await cache.keys();
        await Promise.all(
          keys
            .filter(function (request) {
              return !wanted[request.url];
            })
            .map(function (request) {
              return cache.delete(request);
            }),
        );
      } catch (e) {}
      var favouritePages = [];
      songsData.forEach(function (song) {
        if (isFavorite(song.id) && hasScore(song)) favouritePages = favouritePages.concat(pagesForTheme(song));
      });
      prefetchScorePages(favouritePages);
    });
  }

  function scoreSkeletonMarkup() {
    var lines = "";
    for (var i = 0; i < 6; i += 1) lines += '<span class="score-skeleton-staff"></span>';
    return (
      '<div class="score-skeleton" role="status" aria-label="' +
      adminEscapeHtml(t("scoreLoading")) +
      '"><span class="score-skeleton-title"></span><span class="score-skeleton-subtitle"></span>' +
      lines +
      "</div>"
    );
  }

  function showScoreError(container, token) {
    if (token !== scoreLoadToken) return;
    container.innerHTML =
      '<div class="score-offline" role="status">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"></circle>' +
      '<path d="M7.5 10.5c2.5-2 6.5-2 9 0M9.5 13.5c1.5-1 3.5-1 5 0M5 5l14 14"></path>' +
      '<circle class="score-offline-dot" cx="12" cy="16.5" r=".8"></circle>' +
      "</svg>" +
      "<strong>" +
      adminEscapeHtml(t("scoreOffline")) +
      "</strong>" +
      "<span>" +
      adminEscapeHtml(t("scoreOfflineDetail")) +
      "</span>" +
      '<button class="score-retry" type="button">' +
      adminEscapeHtml(t("retry")) +
      "</button>" +
      "</div>";
    container.querySelector(".score-retry").onclick = renderCurrentScorePage;
  }

  /* RENDER CURRENT PAGE */

  async function renderCurrentScorePage() {
    if (!activeSong) {
      return;
    }

    var pages = getCurrentPages();
    var container = document.getElementById("notationSheet");

    if (!container) {
      return;
    }

    // Dark pages sit on a dark sheet; normal pages keep the white one.
    container.classList.toggle("dark-score", pages === activeSong.darkNotationPages);

    var token = ++scoreLoadToken;

    if (!pages.length) {
      container.innerHTML = '<div class="notation-placeholder">' + t("notationMissing") + "</div>";
      updateScorePagination(0);
      return;
    }

    if (activeScorePage >= pages.length) {
      activeScorePage = 0;
    }

    var pageUrl = pages[activeScorePage];
    updateScorePagination(pages.length);
    container.setAttribute("aria-busy", "true");
    container.innerHTML = scoreSkeletonMarkup();

    var source = await resolveScoreSource(pageUrl);
    if (token !== scoreLoadToken) return;

    var image = new Image();
    image.className = "song-score-image score-entering";
    image.alt = songTitle(activeSong) + (pages.length > 1 ? " · " + (activeScorePage + 1) + "/" + pages.length : "");
    image.decoding = "async";
    image.src = source;

    var loaded = await new Promise(function (resolve) {
      image.onload = function () {
        resolve(true);
      };
      image.onerror = function () {
        resolve(false);
      };
    });
    if (token !== scoreLoadToken) return;
    container.removeAttribute("aria-busy");

    if (!loaded) {
      showScoreError(container, token);
      return;
    }
    if (image.decode) await image.decode().catch(function () {});
    if (token !== scoreLoadToken) return;

    container.replaceChildren(image);
    image.onerror = function () {
      showScoreError(container, token);
    };
    applyScoreZoom();
    requestAnimationFrame(function () {
      image.classList.remove("score-entering");
    });

    whenIdle(function () {
      prefetchScorePages(pages.slice(activeScorePage + 1, activeScorePage + 3));
    });
  }

  /* PAGINATION */

  function updateScorePagination(pageCount) {
    var pagination = document.getElementById("scorePagination");

    var label = document.getElementById("scorePageLabel");

    var previous = document.getElementById("scorePrevPage");

    var next = document.getElementById("scoreNextPage");

    if (!pagination) {
      return;
    }

    if (pageCount <= 1) {
      pagination.classList.add("hidden");

      return;
    }

    pagination.classList.remove("hidden");

    if (label) {
      label.textContent = activeScorePage + 1 + " / " + pageCount;
    }

    if (previous) {
      previous.disabled = activeScorePage === 0;
    }

    if (next) {
      next.disabled = activeScorePage === pageCount - 1;
    }
  }

  /* OPEN SONG */

  function openSong(songId) {
    var song = songsData.find(function (item) {
      return item.id === songId;
    });

    if (!song || !hasScore(song)) {
      return;
    }

    if (song.isNew) {
      var unreadIds = readStoredArray(NEW_SONG_IDS_KEY).filter(function (id) {
        return id !== songId;
      });

      writeStoredArray(NEW_SONG_IDS_KEY, unreadIds);

      song.isNew = false;
      renderSongs();
    }

    activeSong = song;

    activeScorePage = 0;

    scoreZoom = 1;
    stopPractice();
    metronome.bpm = practiceTempo();
    renderPractice();

    document.getElementById("songsHome").classList.add("hidden");

    document.getElementById("songDetail").classList.remove("hidden");

    setNoteDetailOrientation(false);

    document.getElementById("songDetailTitle").textContent = songTitle(song);

    document.getElementById("songDetailOrigin").textContent = songMetadata(song);

    document.getElementById("songSource").textContent = songSourceText(song);

    document.getElementById("songArrangement").textContent = songArrangementText(song);

    renderCurrentScorePage();
    renderPanelTitle();

    document.getElementById("songsPanel").scrollTop = 0;
  }

  /* FULLSCREEN */
  function updateScoreFullscreenButton() {
    var full = document.body.classList.contains("score-fullscreen");
    var button = $("#scoreFullscreen");
    var exitLabels = { tr: "Notayı küçült", en: "Exit fullscreen", ug: "نوتىنى كىچىكلىتىش" };
    button.setAttribute("aria-label", full ? exitLabels[lang] || exitLabels.en : t("fullscreenScore"));
    button.setAttribute("aria-pressed", String(full));
    button.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
      (full ? "M4 9h5V4M15 4v5h5M20 15h-5v5M9 20v-5H4" : "M9 4H4v5M15 4h5v5M20 15v5h-5M9 20H4v-5") +
      '"/></svg>';
  }
  function toggleScoreFullscreen() {
    var detail = document.getElementById("songDetail");

    if (!detail) {
      return;
    }

    document.body.classList.toggle("score-fullscreen");

    detail.classList.toggle("score-fullscreen-active");
    setNoteDetailOrientation(detail.classList.contains("score-fullscreen-active"));
    updateScoreFullscreenButton();
  }
  /* =========================================
   FRET DATA
   ========================================= */
  var fretData = [
    { number: "2#", note: "D#" },
    { number: "3", note: "E" },
    { number: "4", note: "F" },
    { number: "4#", note: "F#" },

    { number: "5", note: "G" },
    { number: "6", note: "A" },
    { number: "6#", note: "A#" },
    { number: "7", note: "B" },
    { number: "1", note: "C", octave: true },

    { number: "2", note: "D" },
    { number: "2", note: "D", octave: true },
    { number: "2#", note: "D#", octave: true },
    { number: "3", note: "E", octave: true },
    { number: "4", note: "F", octave: true },
    { number: "4#", note: "F#", octave: true },
    { number: "5", note: "G", octave: true },
  ];

  /* =========================================
   TRANSLATION HELPERS
   ========================================= */


  function t(k) {
    return (translations[lang] && translations[lang][k]) || translations.tr[k] || k;
  }

  function noteName(n) {
    return noteStyle === "letters" ? n : solfege[n] || n;
  }
  function localizedField(field, fallback) {
    if (!field) {
      return fallback || "";
    }

    /*
     * Alan doğrudan string olarak geldiyse
     * eski/veri basitliği için destekle.
     */
    if (typeof field === "string") {
      return field;
    }

    /*
     * Öncelik:
     * aktif dil
     * Türkçe
     * İngilizce
     * Uygurca
     * ilk mevcut değer
     */
    if (field[lang]) {
      return field[lang];
    }

    if (field.tr) {
      return field.tr;
    }

    if (field.en) {
      return field.en;
    }

    if (field.ug) {
      return field.ug;
    }

    var keys = Object.keys(field);

    if (keys.length) {
      return String(field[keys[0]] || "");
    }

    return fallback || "";
  }

  function songOrigin(song) {
    if (song.origin) {
      return localizedField(song.origin);
    }

    /*
     * Eski katalog desteği
     */
    if (song.originKey) {
      return t(song.originKey);
    }

    return "";
  }

  function songSourceText(song) {
    if (song.sourceNotes) {
      return localizedField(song.sourceNotes);
    }

    /*
     * Eski katalog desteği
     */
    if (song.sourceKey) {
      return t(song.sourceKey);
    }

    return "";
  }

  function songArrangementText(song) {
    if (song.arrangementNotes) {
      return localizedField(song.arrangementNotes);
    }

    /*
     * Eski katalog desteği
     */
    if (song.arrangementKey) {
      return t(song.arrangementKey);
    }

    return "";
  }

  function targetLabel(target) {
    return noteName(target.note);
  }

  function calibratedHz(base) {
    return base * (referenceHz / 440);
  }

  /* =========================================
   RENDER
   ========================================= */

  function renderCalibration() {
    var button = $("#calibrateBtn");

    if (button) {
      button.textContent = "A4 = " + referenceHz + " Hz";
    }
  }


  function renderAppearance() {
    $("#themePreference").value = window.DuttarTheme.preference;
    var vibrationSupported = canVibrate();
    var button = $("#touchFeedbackToggle");
    button.setAttribute("aria-checked", String(touchFeedbackEnabled && vibrationSupported));
    button.disabled = !vibrationSupported;
    $("#vibrationUnsupported").hidden = vibrationSupported;
    [
      ["scoreZoomIn", "zoomIn"],
      ["scoreZoomOut", "zoomOut"],
      ["scoreZoomLabel", "resetZoom"],
    ].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.setAttribute("aria-label", t(pair[1]));
    });
  }
  function applyLanguage(v) {
    lang = v;

    localStorage.setItem("dutarLang", v);

    document.documentElement.lang = v;

    document.documentElement.dir = v === "ug" ? "rtl" : "ltr";

    $$("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    $$("[data-i18n-label]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.dataset.i18nLabel));
    });

    if ($("#settingsLang")) {
      $("#settingsLang").value = v;
    }

    renderFeedbackSettings();
    renderAppearance();
    renderPractice();
    if (activeSong) {
      $("#songDetailTitle").textContent = songTitle(activeSong);
      $("#songDetailOrigin").textContent = songMetadata(activeSong);
    }

    renderAll();

    if (!listening) {
      setTunerStatus(sessionCompleted ? "inTune" : tunerStatus);
    }
  }

  function renderAll() {
    renderPanelTitle();

    renderStrings();
    renderFrets();
    renderSongs();
    renderNotationButton();
    renderCalibration();
  }

  function renderNotationButton() {
    var letters = noteStyle === "letters";

    $("#notationMain").textContent = letters ? "C D E" : "DO RE";

    $("#notationAlt").textContent = letters ? "DO RE" : "C D E";

    $("#settingsNotation").textContent = letters ? "C D E F G" : "DO RE Mİ";
  }

  function syncStringVisualState() {
    $$(".string-card").forEach(function (card) {
      card.setAttribute("aria-pressed", String(card.classList.contains("active")));
    });
    var selected = $(".string-card.active");
    $("#instrumentWrap").dataset.activeString = selected ? selected.dataset.string : "none";
  }
  function flashTunerConfirmation() {
    var card = $(".tuner-card");
    card.classList.add("confirmed-flash");
    clearTimeout(flashTunerConfirmation.timer);
    flashTunerConfirmation.timer = setTimeout(function () {
      card.classList.remove("confirmed-flash");
    }, 550);
  }
  function renderStrings() {
    var data = tunings[mode];

    $("#normalNotes").textContent = noteStyle === "letters" ? "D / G" : "RE / SOL";

    $("#bigNotes").textContent = noteStyle === "letters" ? "D / A" : "RE / LA";

    var stringNotes = $$(".string-note");

    if (stringNotes[0]) {
      stringNotes[0].textContent = targetLabel(data[0]);
    }

    if (stringNotes[1]) {
      stringNotes[1].textContent = targetLabel(data[1]);
    }

    $("#note").textContent = targetLabel(data[activeString]);

    var instrument = $("#instrumentWrap");

    if (instrument) {
      instrument.setAttribute("data-active-string", String(activeString));
    }
    syncStringVisualState();
  }

  /*
   * Natural notes on string 1 (zil), as semitones above its open string, in
   * the order of fretData's natural entries.
   */
  var ZIL_NATURAL_SEMITONES = [2, 3, 5, 7, 9, 10, 0, 12, 14, 15, 17];
  var PITCH_CLASS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  function renderFrets() {
    var grid = $("#fretGrid");
    if (!grid) return;
    var zil = tunings[mode][0];
    var bom = tunings[mode][1];
    // The bom string sounds an octave below its tuner target.
    var bomOpenHz = bom.hz / 2;
    // Fret where the bom string plays DO: its label sits beside that zil fret.
    var bomDoFret = (12 - PITCH_CLASS[bom.note]) % 12;
    function label(number, note, string, index, octave, hz, align) {
      return (
        '<div class="fret-label dual-fret string-' +
        string +
        '" data-index="' +
        index +
        '"' +
        (align != null ? ' data-align="' + align + '"' : "") +
        ' data-hz="' +
        hz.toFixed(2) +
        '" role="button" tabindex="0" aria-label="' +
        noteName(note) +
        " · " +
        t("playNote") +
        '">' +
        '<span class="fret-number">' +
        (octave ? '<span class="fret-octave">•</span>' : "") +
        number +
        "</span>" +
        '<span class="fret-note">' +
        noteName(note) +
        "</span></div>"
      );
    }
    var natural = fretData.filter(function (item) {
      return !item.note.includes("#");
    });
    var right = natural
      .map(function (item, index) {
        var hz = zil.hz * Math.pow(2, ZIL_NATURAL_SEMITONES[index] / 12);
        return label(item.number, item.note, 1, index, item.octave, hz);
      })
      .join("");
    var alignIndex = ZIL_NATURAL_SEMITONES.indexOf(bomDoFret);
    var bomDoHz = bomOpenHz * Math.pow(2, bomDoFret / 12);
    grid.innerHTML = label("1", "C", 0, "open", false, bomDoHz, alignIndex) + right;
  }

  async function playFretNote(labelEl) {
    var AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor || !labelEl) return;
    if (!toneCtx) toneCtx = new AudioCtor();
    try {
      await toneCtx.resume();
    } catch (e) {
      return;
    }
    createPluck(toneCtx, calibratedHz(Number(labelEl.dataset.hz)), toneCtx.currentTime + 0.01, 1.4, 0.22);
    labelEl.classList.remove("sounding");
    void labelEl.offsetWidth;
    labelEl.classList.add("sounding");
    clearTimeout(labelEl.soundingTimer);
    labelEl.soundingTimer = setTimeout(function () {
      labelEl.classList.remove("sounding");
    }, 480);
  }

  /* =========================================
   NOTATION
   ========================================= */

  function toggleNotation() {
    noteStyle = noteStyle === "letters" ? "solfege" : "letters";

    localStorage.setItem("noteStyle", noteStyle);

    renderAll();
  }

  /* =========================================
   MODE
   ========================================= */

  function setMode(v) {
    cancelTuneAttempt();

    sessionCompleted = false;
    wasInTune = false;

    mode = v;
    renderFrets();
    activeString = 0;

    pitchHistory = [];
    completedOutOfTuneSince = 0;
    hideCompletionMessage();

    lastInTuneAt = 0;

    $(".tuner-card").classList.remove("all-complete", "tune-hit", "in-tune", "off-tune");

    $$(".mode-btn").forEach(function (button) {
      button.classList.toggle("active", button.dataset.mode === v);
    });

    $$(".string-card").forEach(function (card, index) {
      card.classList.toggle("active", index === 0);

      card.classList.remove("completed", "complete-pulse");
    });

    resetGauge();
    renderStrings();

    if (listening) {
      setTunerStatus("listening");
    }
  }

  /* =========================================
   STRING SELECTION
   ========================================= */

  function selectString(i, options) {
    options = options || {};
    autoSwitchBlockedUntil = Date.now() + (options.auto ? 900 : 2500);
    autoSwitchCandidate = -1;
    autoSwitchVotes = 0;
    cancelTuneAttempt();

    lastInTuneAt = 0;
    wasInTune = false;

    activeString = i;

    pitchHistory = [];
    completedOutOfTuneSince = 0;

    $$(".string-card").forEach(function (card, index) {
      card.classList.toggle("active", index === i);
    });

    resetGauge();

    renderStrings();

    if (listening) {
      setTunerStatus("listening");
    }
  }

  /* =========================================
   TOP CONTEXT
   ========================================= */

  function renderPanelTitle() {
    var titles = {
      tr: { tuner: "Akort", frets: "Perdeler", songs: "Kütüphane", settings: "Ayarlar", score: "Nota" },
      en: { tuner: "Tuner", frets: "Frets", songs: "Library", settings: "Settings", score: "Score" },
      ug: { tuner: "تەڭشىگۈچ", frets: "پەردىلەر", songs: "كۈتۈپخانا", settings: "تەڭشەكلەر", score: "نوتا" },
    };
    var panel = currentPanel || "tuner";
    if (panel === "songs" && !$("#songDetail").classList.contains("hidden")) panel = "score";
    $(".brand").textContent = panel === "tuner" ? "Duttarim" : (titles[lang] || titles.tr)[panel];
  }

  function setTopContext(settingsOpen) {
    $("#gearIcon").classList.toggle("hidden", settingsOpen);

    $("#homeIcon").classList.toggle("hidden", !settingsOpen);

    $("#contextTop").setAttribute(
      "aria-label",

      settingsOpen ? t("home") : t("openSettings"),
    );
  }

  /* =========================================
   PANELS
   ========================================= */

  var PANEL_ORDER = ["tuner", "frets", "songs", "settings"];

  async function showPanel(name) {
    if (!restoringNavigation && currentPanel && currentPanel !== name) {
      navigationHistory.push({
        panel: currentPanel,
        song:
          currentPanel === "songs" && !$("#songDetail").classList.contains("hidden") && activeSong
            ? activeSong.id
            : null,
        page: activeScorePage,
      });
    }

    var previousPanel = currentPanel;

    if (name !== "songs") {
      setNoteDetailOrientation(false);
    }

    if (name !== "tuner") {
      stopReferenceTone();

      if (listening) {
        await stopTuner({
          preserveProgress: false,
          keepIntent: false,
        });
      } else {
        resetTuningProgress();
        resetGauge();
      }
    }

    currentPanel = name;
    renderPanelTitle();
    if (name === "songs") {
      renderSongs();

      if (previousPanel !== "songs") {
        var songsHome = document.getElementById("songsHome");

        var songDetail = document.getElementById("songDetail");

        if (songsHome) {
          songsHome.classList.remove("hidden");
        }

        if (songDetail) {
          songDetail.classList.add("hidden");

          setNoteDetailOrientation(false);
        }
      }
    }

    var direction = PANEL_ORDER.indexOf(name) >= PANEL_ORDER.indexOf(previousPanel) ? "forward" : "back";
    ["tuner", "frets", "settings", "songs"].forEach(function (panel) {
      var element = $("#" + panel + "Panel");
      if (panel === name && previousPanel !== name) element.dataset.enter = direction;
      element.classList.toggle("active", panel === name);
    });

    $$(".nav-btn").forEach(function (button) {
      button.classList.toggle("active", button.dataset.panel === name);
    });
    var navIndex = ["tuner", "frets", "songs"].indexOf(name);
    $(".bottom-nav").style.setProperty("--nav-index", String(Math.max(0, navIndex)));
    $(".bottom-nav").classList.toggle("no-active", navIndex === -1);

    $("#micDock").classList.toggle("hidden", name !== "tuner");

    setTopContext(name === "settings");

    window.scrollTo(0, 0);
  }

  /* =========================================
   RESET PROGRESS
   ========================================= */

  function resetTuningProgress() {
    clearTimeout(completionStopTimer);
    completionStopTimer = 0;

    cancelTuneAttempt();

    sessionCompleted = false;
    wasInTune = false;

    lastInTuneAt = 0;

    activeString = 0;

    pitchHistory = [];
    completedOutOfTuneSince = 0;

    hideCompletionMessage();

    $(".tuner-card").classList.remove("all-complete", "tune-hit");

    $$(".string-card").forEach(function (card, index) {
      card.classList.remove("completed", "complete-pulse");

      card.classList.toggle("active", index === 0);
    });

    renderStrings();
  }

  /* =========================================
   TUNE ATTEMPT
   ========================================= */

  function cancelTuneAttempt() {
    if (tuneAttemptTimer) {
      clearTimeout(tuneAttemptTimer);
    }

    tuneAttemptTimer = 0;
    tuneAttemptStartedAt = 0;
    tuneEvidence = 0;

    lastInTuneAt = 0;
    setHoldProgress(false);
  }

  /* A ring fills around the needle pivot while the note is held in tune. */
  function setHoldProgress(active) {
    clearTimeout(holdTickTimer);
    holdTickTimer = 0;
    var card = $(".tuner-card");
    if (!card) return;
    if (!active) {
      card.classList.remove("holding");
      return;
    }
    card.style.setProperty("--hold-ms", TUNE_CONFIRM_MS + "ms");
    card.classList.remove("holding");
    void card.offsetWidth;
    card.classList.add("holding");
    holdTickTimer = setTimeout(function () {
      if (tuneAttemptTimer && tuningHapticsEnabled && canVibrate()) vibrate("tick");
    }, 500);
  }

  function setGaugeIdle(idle) {
    var card = $(".tuner-card");
    card.classList.toggle("gauge-idle", idle);
    if (idle) {
      targetNeedleAngle = 0;
      $("#cents").textContent = IDLE_CENTS_TEXT;
    }
  }

  function startTuneAttempt() {
    if (tuneAttemptTimer) {
      return;
    }

    tuneAttemptStartedAt = Date.now();

    tuneEvidence = 1;
    setHoldProgress(true);

    tuneAttemptTimer = setTimeout(function () {
      tuneAttemptTimer = 0;
      setHoldProgress(false);

      var card = $$(".string-card")[activeString];

      if (listening && tuneEvidence >= TUNE_REQUIRED_HITS && card && !card.classList.contains("completed")) {
        completeActiveString();
      }

      tuneAttemptStartedAt = 0;
      tuneEvidence = 0;
      lastInTuneAt = 0;
    }, TUNE_CONFIRM_MS);
  }

  /* =========================================
   GAUGE RESET
   ========================================= */

  function resetGauge() {
    cancelTuneAttempt();

    displayedNeedleAngle = 0;
    targetNeedleAngle = 0;

    pitchHistory = [];

    wasInTune = false;

    $("#needle").style.transform = "rotate(0deg)";

    setGaugeIdle(true);

    setTunerStatus("ready");

    $("#status").style.color = "";

    $(".tuner-card").classList.remove("in-tune", "off-tune", "tune-hit");
  }

  function resetGaugeForNextString() {
    cancelTuneAttempt();

    pitchHistory = [];

    displayedNeedleAngle = 0;
    targetNeedleAngle = 0;

    wasInTune = false;

    $("#needle").style.transform = "rotate(0deg)";

    setGaugeIdle(true);

    $(".tuner-card").classList.remove("in-tune", "off-tune", "tune-hit");
  }

  /* =========================================
   MEDIAN
   ========================================= */

  function median(a) {
    var b = a.slice().sort(function (x, y) {
      return x - y;
    });

    return b[Math.floor(b.length / 2)];
  }

  /* =========================================
   OCTAVE CORRECTION
   ========================================= */

  function normalizePitchForTarget(freq, targetHz) {
    if (!isFinite(freq) || freq <= 0 || !isFinite(targetHz) || targetHz <= 0) {
      return freq;
    }

    var candidates = [
      {
        hz: freq,
        type: "original",
      },

      {
        hz: freq / 2,
        type: "half",
      },

      {
        hz: freq * 2,
        type: "double",
      },
    ];

    var originalCents = Math.abs((1200 * Math.log(freq / targetHz)) / Math.LN2);

    var bestHz = freq;
    var bestCents = originalCents;
    var bestType = "original";

    candidates.forEach(function (candidate) {
      if (candidate.hz < 55 || candidate.hz > 1200) {
        return;
      }

      var distance = Math.abs((1200 * Math.log(candidate.hz / targetHz)) / Math.LN2);

      if (distance < bestCents) {
        bestCents = distance;
        bestHz = candidate.hz;
        bestType = candidate.type;
      }
    });

    if (bestType !== "original" && bestCents <= 70 && originalCents >= 900) {
      return bestHz;
    }

    return freq;
  }

  /* =========================================
   PROCESS PITCH
   ========================================= */

  function setTunerStatus(key) {
    tunerStatus = key;
    var card = $(".tuner-card");
    card.dataset.state = key === "inTune" && sessionCompleted ? "completed" : key;
    $("#status").textContent = t(key);
    if (key === "micRequired" || key === "micSettings" || key === "micError") {
      card.classList.remove("in-tune", "off-tune", "all-complete");
      $("#status").style.color = "var(--muted)";
    }
  }

  function processDetectedPitch(freq) {
    if (referenceActive || Date.now() < analysisResumeAt) return;

    if (!isFinite(freq) || freq <= 0) {
      return;
    }

    maybeAutoSelectString(freq);

    var target = tunings[mode][activeString];

    var targetHz = calibratedHz(target.hz);

    var correctedFreq = normalizePitchForTarget(freq, targetHz);

    updatePitch(correctedFreq);
  }

  /* Cents to a target, allowing for the octave errors common on plucked strings. */
  function centsToTarget(freq, targetHz) {
    return Math.min.apply(
      null,
      [0.5, 1, 2].map(function (factor) {
        return Math.abs((1200 * Math.log(((freq * factor) / targetHz))) / Math.LN2);
      }),
    );
  }

  /*
   * Select the string being played. A different string must be clearly closer
   * for several consecutive readings, and never right after a manual choice or
   * a completed string, so ringing strings cannot bounce the selection.
   */
  function maybeAutoSelectString(freq) {
    if (!listening || Date.now() < autoSwitchBlockedUntil) return;
    var distances = tunings[mode].map(function (target) {
      return centsToTarget(freq, calibratedHz(target.hz));
    });
    var nearest = distances.indexOf(Math.min.apply(null, distances));
    if (
      nearest === activeString ||
      distances[nearest] > AUTO_SWITCH_MAX_CENTS ||
      distances[activeString] - distances[nearest] < AUTO_SWITCH_MARGIN_CENTS
    ) {
      autoSwitchCandidate = -1;
      autoSwitchVotes = 0;
      return;
    }
    if (autoSwitchCandidate !== nearest) {
      autoSwitchCandidate = nearest;
      autoSwitchVotes = 0;
    }
    autoSwitchVotes += 1;
    if (autoSwitchVotes >= AUTO_SWITCH_FRAMES) selectString(nearest, { auto: true });
  }

  /* =========================================
   NEEDLE
   ========================================= */

  function animateNeedle() {
    if (!listening) {
      needleRaf = 0;
      return;
    }

    displayedNeedleAngle += (targetNeedleAngle - displayedNeedleAngle) * 0.2;

    if (Math.abs(targetNeedleAngle - displayedNeedleAngle) < 0.03) {
      displayedNeedleAngle = targetNeedleAngle;
    }

    $("#needle").style.transform = "rotate(" + displayedNeedleAngle + "deg)";

    needleRaf = requestAnimationFrame(animateNeedle);
  }

  function startNeedleAnimation() {
    if (!needleRaf) {
      needleRaf = requestAnimationFrame(animateNeedle);
    }
  }

  /* =========================================
   BROWSER YIN
   ========================================= */

  function yin(buf, sr) {
    var size = buf.length;

    var minFreq = 55;
    var maxFreq = 1200;

    var minLag = Math.max(2, Math.floor(sr / maxFreq));

    var maxLag = Math.min(Math.ceil(sr / minFreq), Math.floor(size / 2));

    if (maxLag <= minLag + 2) {
      return null;
    }

    var difference = new Float64Array(maxLag + 1);

    for (var tau = 1; tau <= maxLag; tau++) {
      var sum = 0;

      var count = size - tau;

      for (var i = 0; i < count; i++) {
        var delta = buf[i] - buf[i + tau];

        sum += delta * delta;
      }

      difference[tau] = sum;
    }

    var cmnd = new Float64Array(maxLag + 1);

    cmnd[0] = 1;

    var runningSum = 0;

    for (var j = 1; j <= maxLag; j++) {
      runningSum += difference[j];

      cmnd[j] = runningSum <= 1e-20 ? 1 : (difference[j] * j) / runningSum;
    }

    var threshold = 0.15;
    var bestLag = -1;

    for (var lag = minLag; lag <= maxLag; lag++) {
      if (cmnd[lag] < threshold) {
        while (lag + 1 <= maxLag && cmnd[lag + 1] < cmnd[lag]) {
          lag++;
        }

        bestLag = lag;
        break;
      }
    }

    if (bestLag < 0) {
      return null;
    }

    var refinedLag = bestLag;

    if (bestLag > minLag && bestLag < maxLag) {
      var s0 = cmnd[bestLag - 1];

      var s1 = cmnd[bestLag];

      var s2 = cmnd[bestLag + 1];

      var denominator = s0 - 2 * s1 + s2;

      if (Math.abs(denominator) > 1e-12) {
        var correction = (0.5 * (s0 - s2)) / denominator;

        if (isFinite(correction) && Math.abs(correction) <= 1) {
          refinedLag += correction;
        }
      }
    }

    if (!isFinite(refinedLag) || refinedLag <= 0) {
      return null;
    }

    var frequency = sr / refinedLag;

    if (!isFinite(frequency) || frequency < minFreq || frequency > maxFreq) {
      return null;
    }

    return frequency;
  }

  /* =========================================
   STRING COMPLETE
   ========================================= */

  function completeActiveString() {
    var completedIndex = activeString;

    var cards = $$(".string-card");

    var completedCard = cards[completedIndex];

    if (!completedCard || completedCard.classList.contains("completed")) {
      return;
    }

    completedCard.classList.add("completed");

    flashTunerConfirmation();
    completedCard.classList.add("complete-pulse");

    setTimeout(function () {
      completedCard.classList.remove("complete-pulse");
    }, 550);

    cancelTuneAttempt();

    lastInTuneAt = 0;
    pitchHistory = [];

    /*
     * İlk tamamlanmamış teli bul.
     */

    var unfinishedIndex = -1;

    cards.forEach(function (card, index) {
      if (unfinishedIndex === -1 && !card.classList.contains("completed")) {
        unfinishedIndex = index;
      }
    });

    /*
     * İkisi de tamam.
     */

    if (unfinishedIndex === -1) {
      sessionCompleted = true;

      cards.forEach(function (card) {
        card.classList.remove("active");
      });

      $(".tuner-card").classList.add("all-complete");

      setTunerStatus("inTune");

      $("#status").style.color = "var(--good)";

      syncStringVisualState();
      showCompletionMessage(true);
      playCompletionFeedback(completedIndex, true);

      completionStopTimer = setTimeout(function () {
        stopTuner({
          preserveProgress: true,
          keepIntent: false,
          completedSession: true,
        });
      }, 1500);

      return;
    }

    showCompletionMessage(false);
    playCompletionFeedback(completedIndex, false);

    /*
     * Diğer tamamlanmamış tele geç.
     */

    autoSwitchBlockedUntil = Date.now() + 1800;
    activeString = unfinishedIndex;

    cards.forEach(function (card, index) {
      card.classList.toggle("active", index === unfinishedIndex);
    });

    renderStrings();

    resetGaugeForNextString();

    setTunerStatus("listening");

    $("#status").style.color = "";
  }

  /* =========================================
   PITCH UPDATE
   ========================================= */

  function updatePitch(freq) {
    var target = tunings[mode][activeString];

    var targetHz = calibratedHz(target.hz);

    var rawCents = (1200 * Math.log(freq / targetHz)) / Math.LN2;

    /*
     * Bir oktavdan daha uzaktaki
     * sonuçları kullanma.
     */

    if (!isFinite(rawCents) || Math.abs(rawCents) > 1200) {
      lastInTuneAt = 0;
      pitchHistory = [];
      wasInTune = false;

      return;
    }

    pitchHistory.push(rawCents);

    if (pitchHistory.length > 3) {
      pitchHistory.shift();
    }

    var c = median(pitchHistory);

    var clamped = Math.max(-50, Math.min(50, c));

    var absCents = Math.abs(c);

    var inTune = absCents <= IN_TUNE_CENTS;

    targetNeedleAngle = (clamped / 50) * 68;

    lastValidPitchAt = Date.now();

    setGaugeIdle(false);
    $("#cents").textContent = (c > 0 ? "+" : "") + Math.round(c) + " cent";

    $("#note").textContent = targetLabel(target);

    setTunerStatus(inTune ? "inTune" : c < 0 ? "flat" : "sharp");

    $("#status").style.color = inTune ? "var(--good)" : "var(--warn)";

    $(".tuner-card").classList.toggle("in-tune", inTune);

    $(".tuner-card").classList.toggle("off-tune", !inTune);

    /*
     * Doğru bölgeye ilk girişte
     * feedback animasyonu.
     */

    if (inTune && !wasInTune) {
      var tunerCard = $(".tuner-card");

      tunerCard.classList.remove("tune-hit");

      void tunerCard.offsetWidth;

      tunerCard.classList.add("tune-hit");

      setTimeout(function () {
        tunerCard.classList.remove("tune-hit");
      }, 420);
    }

    wasInTune = inTune;

    /*
     * Keep completion latched through ordinary drift. A completed string is
     * re-armed only after the user selects it and it stays clearly out of
     * tune across a wider hysteresis window.
     */
    var activeCard = $$(".string-card")[activeString];

    if (activeCard && activeCard.classList.contains("completed")) {
      cancelTuneAttempt();

      if (absCents >= REARM_CENTS) {
        if (!completedOutOfTuneSince) {
          completedOutOfTuneSince = Date.now();
        } else if (Date.now() - completedOutOfTuneSince >= REARM_CONFIRM_MS) {
          activeCard.classList.remove("completed");
          sessionCompleted = false;
          completedOutOfTuneSince = 0;
          $(".tuner-card").classList.remove("all-complete");
          hideCompletionMessage();
        }
      } else {
        completedOutOfTuneSince = 0;
      }

      return;
    }

    completedOutOfTuneSince = 0;

    /*
     * Tek vuruş doğrulama.
     */

    if (inTune) {
      lastInTuneAt = Date.now();

      if (!tuneAttemptTimer) {
        startTuneAttempt();
      } else {
        tuneEvidence++;
      }
    } else if (tuneAttemptTimer && absCents <= DECAY_TOLERANCE_CENTS) {
      /*
       * Decay sırasında ±12 cent
       * tolerans.
       */

      lastInTuneAt = Date.now();
    } else {
      wasInTune = false;

      cancelTuneAttempt();
    }
  }

  /* =========================================
   BROWSER FALLBACK LOOP
   ========================================= */

  function loop() {
    if (!listening || !analyser) {
      return;
    }

    var buf = new Float32Array(analyser.fftSize);

    analyser.getFloatTimeDomainData(buf);

    var sum = 0;

    for (var i = 0; i < buf.length; i++) {
      sum += buf[i] * buf[i];
    }

    var rms = Math.sqrt(sum / buf.length);

    if (rms > 0.006) {
      var frequency = yin(buf, audioCtx.sampleRate);

      if (frequency && isFinite(frequency)) {
        noSignalFrames = 0;

        processDetectedPitch(frequency);
      } else {
        noSignalFrames++;
      }
    } else {
      noSignalFrames++;
    }

    if (noSignalFrames > 25) {
      if (!lastInTuneAt || Date.now() - lastInTuneAt > tuneGraceMs) {
        lastInTuneAt = 0;
        cancelTuneAttempt();
      }

      setTunerStatus("noSignal");
      setGaugeIdle(true);

      $("#status").style.color = "var(--muted)";
    }

    raf = requestAnimationFrame(loop);
  }

  /* =========================================
   REFERENCE TONE
   ========================================= */

  function stopReferenceTone() {
    referenceRequest++;
    if (referenceActive) {
      referenceActive = false;
      analysisResumeAt = Date.now() + 350;
      pitchHistory = [];
      if (nativeTuner) nativeTuner.setAnalysisMuted({ muted: false }).catch(console.error);
    }

    if (toneTimer) {
      clearTimeout(toneTimer);
    }

    toneTimer = 0;

    toneOscillators.forEach(function (oscillator) {
      try {
        oscillator.stop();
      } catch (e) {}
    });

    toneOscillators = [];

    $$(".string-card").forEach(function (card) {
      card.classList.remove("previewing");
    });
  }

  async function playReference(i) {
    stopReferenceTone();
    var request = referenceRequest;

    selectString(i);

    var AudioCtor = window.AudioContext || window.webkitAudioContext;

    if (!AudioCtor) {
      return;
    }

    if (!toneCtx) {
      toneCtx = new AudioCtor();
    }

    try {
      await toneCtx.resume();
    } catch (e) {
      return;
    }

    if (request !== referenceRequest || currentPanel !== "tuner" || !appIsActive) return;
    referenceActive = true;
    cancelTuneAttempt();
    pitchHistory = [];
    if (isIOSApp && nativeTuner && nativeTuner.prepareReferencePlayback) {
      try {
        await nativeTuner.prepareReferencePlayback();
      } catch (error) {
        stopReferenceTone();
        console.error(error);
        return;
      }
    }
    if (nativeTuner && listening) {
      try {
        await nativeTuner.setAnalysisMuted({ muted: true });
      } catch (error) {
        referenceActive = false;
        return;
      }
    }
    if (request !== referenceRequest || currentPanel !== "tuner" || !appIsActive) return;
    var hz = calibratedHz(tunings[mode][i].hz);

    var now = toneCtx.currentTime;

    var master = toneCtx.createGain();

    var filter = toneCtx.createBiquadFilter();

    filter.type = "lowpass";

    filter.frequency.setValueAtTime(2200, now);

    filter.Q.value = 0.65;

    master.connect(filter);

    filter.connect(toneCtx.destination);

    /*
     * Natural pluck envelope
     */

    master.gain.setValueAtTime(0.0001, now);

    master.gain.exponentialRampToValueAtTime(0.2, now + 0.012);

    master.gain.exponentialRampToValueAtTime(0.065, now + 0.18);

    master.gain.exponentialRampToValueAtTime(0.0001, now + 1.75);

    var fund = toneCtx.createOscillator();

    var harmonic2 = toneCtx.createOscillator();

    var harmonic3 = toneCtx.createOscillator();

    var g1 = toneCtx.createGain();

    var g2 = toneCtx.createGain();

    var g3 = toneCtx.createGain();

    fund.type = "triangle";

    harmonic2.type = "sine";

    harmonic3.type = "sine";

    /*
     * Exact reference frequencies.
     */

    fund.frequency.setValueAtTime(hz, now);

    harmonic2.frequency.setValueAtTime(hz * 2, now);

    harmonic3.frequency.setValueAtTime(hz * 3, now);

    g1.gain.value = 0.88;
    g2.gain.value = 0.12;
    g3.gain.value = 0.035;

    fund.connect(g1).connect(master);

    harmonic2.connect(g2).connect(master);

    harmonic3.connect(g3).connect(master);

    fund.start(now);
    harmonic2.start(now);
    harmonic3.start(now);

    fund.stop(now + 1.78);

    harmonic2.stop(now + 1.5);

    harmonic3.stop(now + 1.05);

    toneOscillators = [fund, harmonic2, harmonic3];

    var card = $$(".string-card")[i];

    if (card) {
      card.classList.add("previewing");
    }

    toneTimer = setTimeout(stopReferenceTone, 1820);
  }

  /* =========================================
   CALIBRATION
   ========================================= */

  function toggleCalibration() {
    referenceHz = referenceHz === 440 ? 442 : 440;

    localStorage.setItem("referenceHz", String(referenceHz));

    renderCalibration();

    resetGauge();

    if (listening) {
      setTunerStatus("listening");
    }
  }

  /* =========================================
   START TUNER
   ========================================= */

  async function startTuner(options) {
    if (tunerStartPending) return;
    primeCompletionAudio();
    tunerStartPending = true;
    try {
      if (!listening && nativeTuner) {
        var p = await nativeTuner.checkPermissions();
        if (p.microphone !== "granted") {
          setTunerStatus("micRequired");
          if (p.microphone === "denied") {
            setTunerStatus("micSettings");
            await nativeTuner.openMicrophoneSettings();
            return;
          }
          p = await nativeTuner.requestPermissions({ permissions: ["microphone"] });
          if (p.microphone !== "granted") {
            setTunerStatus(p.microphone === "denied" ? "micSettings" : "micRequired");
            return;
          }
        }
      }
      if (currentPanel !== "tuner" || !appIsActive) return;
      await startTunerSession(options);
    } catch (error) {
      setTunerStatus("micError");
    } finally {
      tunerStartPending = false;
    }
  }

  async function refreshMicrophonePermission() {
    if (!nativeTuner || listening) return;
    try {
      var permission = await nativeTuner.checkPermissions();
      if (permission.microphone !== "granted") setTunerStatus("micRequired");
      else setTunerStatus("ready");
    } catch (error) {
      console.error(error);
    }
  }

  async function startTunerSession(options) {
    options = options || {};

    if (listening) {
      if (!options.lifecycleResume) {
        userWantsListening = false;

        await stopTuner({
          preserveProgress: false,
          keepIntent: false,
        });
      }

      return;
    }

    if (!options.lifecycleResume) {
      userWantsListening = true;

      if (sessionCompleted) {
        resetTuningProgress();
      }
    }

    stopReferenceTone();

    try {
      /*
       * Native Android tuner
       */

      if (nativeTuner) {
        if (nativePitchListener) {
          try {
            await nativePitchListener.remove();
          } catch (e) {}

          nativePitchListener = null;
        }

        nativePitchListener = await nativeTuner.addListener(
          "pitch",

          function (data) {
            if (!listening || referenceActive || Date.now() < analysisResumeAt) {
              return;
            }

            lastPitchEventAt = Date.now();
            if (referenceActive || Date.now() < analysisResumeAt) return;

            var freq = Number(data && data.frequency);

            if (freq > 0 && isFinite(freq)) {
              noSignalFrames = 0;

              processDetectedPitch(freq);

              return;
            }

            /*
             * frequency=0:
             * pitch bulunamadı.
             */

            if (Date.now() - lastValidPitchAt > 650) {
              if (!lastInTuneAt || Date.now() - lastInTuneAt > tuneGraceMs) {
                cancelTuneAttempt();
              }

              setTunerStatus("noSignal");
              setGaugeIdle(true);

              $("#status").style.color = "var(--muted)";
            }
          },
        );

        await nativeTuner.start();
        if (currentPanel !== "tuner" || !appIsActive) {
          await stopTuner();
          return;
        }

        listening = true;

        noSignalFrames = 0;
        pitchHistory = [];

        lastInTuneAt = 0;

        lastValidPitchAt = Date.now();

        lastPitchEventAt = Date.now();

        startNeedleAnimation();

        if (nativeWatchdog) {
          clearInterval(nativeWatchdog);
        }

        nativeWatchdog = setInterval(function () {
          if (!listening || referenceActive || Date.now() < analysisResumeAt) {
            return;
          }

          if (Date.now() - lastPitchEventAt > 1500) {
            lastInTuneAt = 0;
            cancelTuneAttempt();

            setTunerStatus("micError");

            $("#status").style.color = "#b55b5b";
          }
        }, 500);

        $("#micBtn").classList.add("listening");

        $("#micBtn span").textContent = t("stopMic");

        setTunerStatus("listening");

        $("#status").style.color = "";

        return;
      }

      /*
       * Browser / Web fallback
       */

      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },

        video: false,
      });

      audioCtx = new (window.AudioContext || window.webkitAudioContext)();

      await audioCtx.resume();

      analyser = audioCtx.createAnalyser();

      analyser.fftSize = 4096;
      analyser.smoothingTimeConstant = 0;

      audioCtx.createMediaStreamSource(stream).connect(analyser);

      listening = true;

      noSignalFrames = 0;
      pitchHistory = [];

      lastInTuneAt = 0;

      lastValidPitchAt = Date.now();

      startNeedleAnimation();

      $("#micBtn").classList.add("listening");

      $("#micBtn span").textContent = t("stopMic");

      setTunerStatus("listening");

      $("#status").style.color = "";

      loop();
    } catch (e) {
      listening = false;

      userWantsListening = false;

      setTunerStatus("micError");

      $("#status").style.color = "#b55b5b";

      $("#micBtn").classList.remove("listening");

      $("#micBtn span").textContent = t("startMic");
    }
  }

  /* =========================================
   STOP TUNER
   ========================================= */

  async function stopTuner(options) {
    options = options || {};

    var preserveProgress = !!options.preserveProgress;

    var keepIntent = !!options.keepIntent;

    var completedSession = !!options.completedSession;

    listening = false;

    if (!keepIntent) {
      userWantsListening = false;
    }

    cancelTuneAttempt();

    lastInTuneAt = 0;
    wasInTune = false;

    if (raf) {
      cancelAnimationFrame(raf);
    }

    raf = 0;

    if (needleRaf) {
      cancelAnimationFrame(needleRaf);
    }

    needleRaf = 0;

    if (nativeWatchdog) {
      clearInterval(nativeWatchdog);
    }

    nativeWatchdog = 0;

    if (nativeTuner) {
      try {
        await nativeTuner.stop();
      } catch (e) {}
    }

    if (nativePitchListener) {
      try {
        await nativePitchListener.remove();
      } catch (e) {}

      nativePitchListener = null;
    }

    if (stream) {
      stream.getTracks().forEach(function (track) {
        track.stop();
      });
    }

    stream = null;

    if (audioCtx) {
      try {
        await audioCtx.close();
      } catch (e) {}
    }

    audioCtx = null;
    analyser = null;

    $("#micBtn").classList.remove("listening");

    $("#micBtn span").textContent = t("startMic");

    if (!preserveProgress) {
      resetTuningProgress();
      resetGauge();
    } else if (completedSession) {
      setTunerStatus("inTune");

      $("#status").style.color = "var(--good)";
    }
  }

  /* =========================================
   EVENTS
   ========================================= */
  var fullscreenButton = document.getElementById("scoreFullscreen");

  if (fullscreenButton) {
    fullscreenButton.onclick = toggleScoreFullscreen;
  }

  $("#scorePrevPage").onclick = function () {
    var pages = getCurrentPages();

    if (!pages.length || activeScorePage <= 0) {
      return;
    }

    activeScorePage--;

    renderCurrentScorePage();
  };

  $("#scoreNextPage").onclick = function () {
    var pages = getCurrentPages();

    if (!pages.length || activeScorePage >= pages.length - 1) {
      return;
    }

    activeScorePage++;

    renderCurrentScorePage();
  };
  $$(".mode-btn").forEach(function (button) {
    button.onclick = function () {
      setMode(button.dataset.mode);
    };
  });

  $$(".string-card").forEach(function (card) {
    card.onclick = function () {
      selectString(Number(card.dataset.string));
    };

    card.onkeydown = function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();

        selectString(Number(card.dataset.string));
      }
    };
  });

  $("#fretGrid").addEventListener("click", function (event) {
    playFretNote(event.target.closest(".fret-label"));
  });
  $("#fretGrid").addEventListener("keydown", function (event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    playFretNote(event.target.closest(".fret-label"));
  });

  $$(".preview-tone").forEach(function (button) {
    button.onclick = function (e) {
      e.stopPropagation();

      playReference(Number(button.dataset.string));
    };
  });

  /* =========================================
   SONG EVENTS
   ========================================= */


  var songBackBtn = document.getElementById("songBackBtn");

  if (songBackBtn) {
    songBackBtn.onclick = function () {
      var detail = document.getElementById("songDetail");

      var home = document.getElementById("songsHome");

      if (detail) {
        detail.classList.add("hidden");

        setNoteDetailOrientation(false);
      }

      if (home) {
        home.classList.remove("hidden");
      }

      var songsPanel = document.getElementById("songsPanel");

      if (songsPanel) {
        songsPanel.scrollTop = 0;
      }
      renderPanelTitle();
    };
  }
  $$(".nav-btn").forEach(function (button) {
    button.onclick = function () {
      var panel = button.dataset.panel;

      /*
       * Songs detayındayken
       * tekrar Songs'a basılırsa
       * ana şarkı listesine dön.
       */
      if (panel === "songs" && currentPanel === "songs") {
        var detail = document.getElementById("songDetail");

        var home = document.getElementById("songsHome");

        if (detail && home && !detail.classList.contains("hidden")) {
          detail.classList.add("hidden");

          setNoteDetailOrientation(false);

          home.classList.remove("hidden");

          var songsPanel = document.getElementById("songsPanel");

          if (songsPanel) {
            songsPanel.scrollTop = 0;
          }
          renderPanelTitle();

          return;
        }
      }

      showPanel(panel);
    };
  });
  var scoreZoom = 1;

  var SCORE_ZOOM_MIN = 1;
  var SCORE_ZOOM_MAX = 4;
  var SCORE_ZOOM_STEP = 0.25;
  function applyScoreZoom() {
    document.querySelectorAll(".song-score-image").forEach(function (img) {
      img.style.width = scoreZoom * 100 + "%";
    });

    var label = document.getElementById("scoreZoomLabel");

    if (label) {
      label.textContent = Math.round(scoreZoom * 100) + "%";
    }
  }
  var zoomIn = document.getElementById("scoreZoomIn");

  var zoomOut = document.getElementById("scoreZoomOut");

  if (zoomIn) {
    zoomIn.onclick = function () {
      scoreZoom = Math.min(SCORE_ZOOM_MAX, scoreZoom + SCORE_ZOOM_STEP);

      applyScoreZoom();
    };
  }

  if (zoomOut) {
    zoomOut.onclick = function () {
      scoreZoom = Math.max(SCORE_ZOOM_MIN, scoreZoom - SCORE_ZOOM_STEP);

      applyScoreZoom();
    };
  }
  var zoomLabel = document.getElementById("scoreZoomLabel");

  if (zoomLabel) {
    zoomLabel.onclick = function () {
      scoreZoom = 1;

      applyScoreZoom();
    };
  }

  /* =========================================
   SCORE GESTURES: pinch and double-tap zoom
   ========================================= */

  function scoreScroller() {
    return document.body.classList.contains("score-fullscreen") ? $("#songDetail") : $("#songsPanel");
  }

  /* Zoom while keeping the point under the finger in place. */
  function setScoreZoomAt(zoom, clientX, clientY) {
    var sheet = $("#notationSheet");
    var img = sheet && sheet.querySelector(".song-score-image");
    zoom = Math.max(SCORE_ZOOM_MIN, Math.min(SCORE_ZOOM_MAX, zoom));
    if (!img) {
      scoreZoom = zoom;
      applyScoreZoom();
      return;
    }
    var before = img.getBoundingClientRect();
    var fx = (clientX - before.left) / before.width;
    var fy = (clientY - before.top) / before.height;
    sheet.classList.add("pinching");
    scoreZoom = zoom;
    applyScoreZoom();
    var after = img.getBoundingClientRect();
    sheet.scrollLeft += after.left + fx * after.width - clientX;
    scoreScroller().scrollTop += after.top + fy * after.height - clientY;
  }

  (function bindScoreGestures() {
    var sheet = $("#notationSheet");
    if (!sheet) return;
    var pinch = null;
    var lastTap = null;
    function distance(a, b) {
      return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    }
    sheet.addEventListener(
      "touchstart",
      function (event) {
        if (event.touches.length === 2) {
          pinch = {
            distance: distance(event.touches[0], event.touches[1]),
            zoom: scoreZoom,
          };
          lastTap = null;
        }
      },
      { passive: true },
    );
    sheet.addEventListener(
      "touchmove",
      function (event) {
        if (!pinch || event.touches.length !== 2) return;
        event.preventDefault();
        var a = event.touches[0];
        var b = event.touches[1];
        setScoreZoomAt(
          (pinch.zoom * distance(a, b)) / pinch.distance,
          (a.clientX + b.clientX) / 2,
          (a.clientY + b.clientY) / 2,
        );
      },
      { passive: false },
    );
    sheet.addEventListener("touchend", function (event) {
      if (pinch && event.touches.length < 2) {
        pinch = null;
        sheet.classList.remove("pinching");
        return;
      }
      if (event.touches.length || event.changedTouches.length !== 1) return;
      var touch = event.changedTouches[0];
      var now = Date.now();
      if (lastTap && now - lastTap.time < 300 && distance(lastTap, touch) < 30) {
        event.preventDefault();
        setScoreZoomAt(scoreZoom > 1.05 ? 1 : 2, touch.clientX, touch.clientY);
        sheet.classList.remove("pinching");
        lastTap = null;
        return;
      }
      lastTap = { time: now, clientX: touch.clientX, clientY: touch.clientY };
    });
    sheet.addEventListener("dblclick", function (event) {
      setScoreZoomAt(scoreZoom > 1.05 ? 1 : 2, event.clientX, event.clientY);
      sheet.classList.remove("pinching");
    });
  })();

  /* =========================================
   PRACTICE: auto-scroll and metronome
   ========================================= */

  var SCROLL_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
  var autoScroll = { on: false, speedIndex: 2, raf: 0, last: 0, carry: 0 };
  var metronome = { on: false, bpm: 90, next: 0, timer: 0 };

  function practiceTempo() {
    return Number(activeSong && activeSong.tempo) || 90;
  }

  function renderPractice() {
    var scrollChip = $("#autoScrollChip");
    var metroChip = $("#metronomeChip");
    if (!scrollChip || !metroChip) return;
    scrollChip.classList.toggle("on", autoScroll.on);
    metroChip.classList.toggle("on", metronome.on);
    $("#practiceBar").classList.toggle("both-on", autoScroll.on && metronome.on);
    $("#autoScrollToggle").setAttribute("aria-pressed", String(autoScroll.on));
    $("#metronomeToggle").setAttribute("aria-pressed", String(metronome.on));
    $("#autoScrollToggle").innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      (autoScroll.on ? '<path d="M8.5 5v14M15.5 5v14"/>' : '<path d="M8 5.5v13l10.5-6.5Z"/>') +
      '</svg><span>' +
      t("autoScroll") +
      "</span>";
    $("#scrollSpeedLabel").textContent = SCROLL_SPEEDS[autoScroll.speedIndex].toString().replace(".", ",") + "×";
    $("#bpmLabel").textContent = String(metronome.bpm);
    $("#scrollSlower").disabled = autoScroll.speedIndex === 0;
    $("#scrollFaster").disabled = autoScroll.speedIndex === SCROLL_SPEEDS.length - 1;
    $("#bpmDown").disabled = metronome.bpm <= 30;
    $("#bpmUp").disabled = metronome.bpm >= 240;
  }

  function autoScrollFrame(timestamp) {
    if (!autoScroll.on) return;
    var elapsed = autoScroll.last ? Math.min(0.1, (timestamp - autoScroll.last) / 1000) : 0;
    autoScroll.last = timestamp;
    var scroller = scoreScroller();
    // About 20 px/s at 90 BPM, scaled by tempo, chosen speed and zoom.
    var pixelsPerSecond = (practiceTempo() / 90) * 20 * SCROLL_SPEEDS[autoScroll.speedIndex] * scoreZoom;
    autoScroll.carry += pixelsPerSecond * elapsed;
    var whole = Math.floor(autoScroll.carry);
    if (whole >= 1) {
      scroller.scrollTop += whole;
      autoScroll.carry -= whole;
    }
    if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1) {
      setAutoScroll(false);
      return;
    }
    autoScroll.raf = requestAnimationFrame(autoScrollFrame);
  }

  function setAutoScroll(on) {
    autoScroll.on = on;
    cancelAnimationFrame(autoScroll.raf);
    autoScroll.raf = 0;
    autoScroll.last = 0;
    autoScroll.carry = 0;
    if (on) autoScroll.raf = requestAnimationFrame(autoScrollFrame);
    renderPractice();
  }

  function scheduleMetronome() {
    if (!metronome.on || !toneCtx) return;
    while (metronome.next < toneCtx.currentTime + 0.12) {
      var at = metronome.next;
      var osc = toneCtx.createOscillator();
      var gain = toneCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1600, at);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.35, at + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.05);
      osc.connect(gain).connect(toneCtx.destination);
      osc.start(at);
      osc.stop(at + 0.06);
      setTimeout(flashMetronomeBeat, Math.max(0, (at - toneCtx.currentTime) * 1000));
      metronome.next += 60 / metronome.bpm;
    }
  }

  function flashMetronomeBeat() {
    var toggle = $("#metronomeToggle");
    if (!metronome.on || !toggle) return;
    toggle.classList.remove("beat");
    void toggle.offsetWidth;
    toggle.classList.add("beat");
  }

  async function setMetronome(on) {
    metronome.on = on;
    clearInterval(metronome.timer);
    metronome.timer = 0;
    if (on) {
      var AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) {
        metronome.on = false;
        renderPractice();
        return;
      }
      if (!toneCtx) toneCtx = new AudioCtor();
      try {
        await toneCtx.resume();
      } catch (e) {
        metronome.on = false;
        renderPractice();
        return;
      }
      if (!metronome.on) return;
      metronome.next = toneCtx.currentTime + 0.05;
      scheduleMetronome();
      metronome.timer = setInterval(scheduleMetronome, 25);
    }
    renderPractice();
  }

  function stopPractice() {
    if (autoScroll.on) setAutoScroll(false);
    if (metronome.on) setMetronome(false);
  }

  /* Hold a stepper button to repeat it. */
  function bindStepper(button, step) {
    var delay = 0;
    var repeat = 0;
    function stop() {
      clearTimeout(delay);
      clearInterval(repeat);
    }
    button.addEventListener("pointerdown", function () {
      stop();
      delay = setTimeout(function () {
        repeat = setInterval(function () {
          if (button.disabled) return stop();
          step();
        }, 90);
      }, 420);
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (name) {
      button.addEventListener(name, stop);
    });
    button.addEventListener("click", step);
  }

  if ($("#practiceBar")) {
    $("#autoScrollToggle").onclick = function () {
      setAutoScroll(!autoScroll.on);
    };
    $("#metronomeToggle").onclick = function () {
      setMetronome(!metronome.on);
    };
    bindStepper($("#scrollSlower"), function () {
      autoScroll.speedIndex = Math.max(0, autoScroll.speedIndex - 1);
      renderPractice();
    });
    bindStepper($("#scrollFaster"), function () {
      autoScroll.speedIndex = Math.min(SCROLL_SPEEDS.length - 1, autoScroll.speedIndex + 1);
      renderPractice();
    });
    bindStepper($("#bpmDown"), function () {
      metronome.bpm = Math.max(30, metronome.bpm - 1);
      renderPractice();
    });
    bindStepper($("#bpmUp"), function () {
      metronome.bpm = Math.min(240, metronome.bpm + 1);
      renderPractice();
    });
  }

  /* =========================================
   KEEP THE SCREEN ON WHILE A SCORE IS OPEN
   ========================================= */

  var screenWakeLock = null;
  var keepAwakeWanted = false;

  async function setKeepAwake(on) {
    if (on === keepAwakeWanted && (!on || screenWakeLock || nativeTuner)) return;
    keepAwakeWanted = on;
    if (nativeTuner && nativeTuner.setKeepScreenOn) {
      nativeTuner.setKeepScreenOn({ enabled: on }).catch(function () {});
    }
    if (!("wakeLock" in navigator)) return;
    if (on && !screenWakeLock) {
      try {
        screenWakeLock = await navigator.wakeLock.request("screen");
        screenWakeLock.addEventListener("release", function () {
          screenWakeLock = null;
        });
      } catch (e) {
        screenWakeLock = null;
      }
    } else if (!on && screenWakeLock) {
      screenWakeLock.release().catch(function () {});
      screenWakeLock = null;
    }
  }

  /* One place decides whether a score session is active. */
  function syncScoreSession() {
    var detail = $("#songDetail");
    var open = currentPanel === "songs" && detail && !detail.classList.contains("hidden") && !document.hidden;
    if (!open) stopPractice();
    setKeepAwake(Boolean(open));
  }

  new MutationObserver(syncScoreSession).observe($("#songDetail"), {
    attributes: true,
    attributeFilter: ["class"],
  });
  new MutationObserver(syncScoreSession).observe($("#songsPanel"), {
    attributes: true,
    attributeFilter: ["class"],
  });
  document.addEventListener("visibilitychange", function () {
    // Wake locks are released when the page is hidden; take it again on return.
    if (!document.hidden) screenWakeLock = null;
    syncScoreSession();
  });

  $("#notationToggle").onclick = toggleNotation;

  $("#settingsNotation").onclick = toggleNotation;

  $("#contextTop").onclick = function () {
    showPanel(currentPanel === "settings" ? "tuner" : "settings");
  };

  $("#settingsLang").onchange = function (e) {
    applyLanguage(e.target.value);
  };

  $("#tuningSoundsToggle").onclick = function () {
    tuningSoundsEnabled = !tuningSoundsEnabled;
    if (tuningSoundsEnabled) primeCompletionAudio();
    localStorage.setItem("tuningSoundsEnabled", tuningSoundsEnabled ? "1" : "0");
    renderFeedbackSettings();
  };

  $("#tuningHapticsToggle").onclick = function () {
    if (!canVibrate()) {
      return;
    }

    tuningHapticsEnabled = !tuningHapticsEnabled;
    localStorage.setItem("tuningHapticsEnabled", tuningHapticsEnabled ? "1" : "0");
    renderFeedbackSettings();
  };

  var adminTapCount = 0;
  var adminTapTimer = 0;
  var adminUnlockTap = document.getElementById("adminUnlockTap");
  if (adminUnlockTap) {
    adminUnlockTap.onclick = function () {
      adminTapCount += 1;
      window.clearTimeout(adminTapTimer);
      adminTapTimer = window.setTimeout(function () {
        adminTapCount = 0;
      }, 2500);
      if (adminTapCount >= 7) {
        adminTapCount = 0;
        var adminCard = document.getElementById("adminCard");
        var settingsPanel = document.getElementById("settingsPanel");
        adminCard.classList.remove("hidden");
        renderAdminSongs();
        window.setTimeout(function () {
          settingsPanel.scrollTo({
            top: Math.max(0, adminCard.offsetTop - settingsPanel.offsetTop - 8),
            behavior: "smooth",
          });
        }, 0);
      }
    };
  }

  function hideCompletionMessage() {
    if (completionMessageTimer) {
      clearTimeout(completionMessageTimer);
    }

    completionMessageTimer = 0;

    var message = $("#tuningCompleteMessage");
    if (message) {
      message.classList.remove("visible");
      message.hidden = true;
    }
  }

  function showCompletionMessage(allComplete) {
    if (!appIsActive || document.hidden) {
      return;
    }

    hideCompletionMessage();

    var message = $("#tuningCompleteMessage");
    if (!message) {
      return;
    }

    message.setAttribute("aria-label", t(allComplete ? "tuningComplete" : "inTune"));
    message.dataset.stage = allComplete ? "all" : "single";
    message.hidden = false;
    message.querySelectorAll("circle,path").forEach(function (shape) {
      var length = shape.getTotalLength();
      shape.style.strokeDasharray = String(length);
      shape.style.setProperty("--completion-length", String(length));
    });
    void message.offsetWidth;
    message.classList.add("visible");

    completionMessageTimer = setTimeout(hideCompletionMessage, 1800);
  }

  function createPluck(ctx, hz, start, duration, volume) {
    var master = ctx.createGain();
    var filter = ctx.createBiquadFilter();
    var fundamental = ctx.createOscillator();
    var harmonic = ctx.createOscillator();
    var fundamentalGain = ctx.createGain();
    var harmonicGain = ctx.createGain();

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1900, start);
    filter.frequency.exponentialRampToValueAtTime(700, start + duration);

    master.gain.setValueAtTime(0.0001, start);
    master.gain.exponentialRampToValueAtTime(volume, start + 0.008);
    master.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    fundamental.type = "triangle";
    harmonic.type = "sine";
    fundamental.frequency.setValueAtTime(hz, start);
    harmonic.frequency.setValueAtTime(hz * 2, start);
    fundamentalGain.gain.value = 0.88;
    harmonicGain.gain.value = 0.12;

    fundamental.connect(fundamentalGain).connect(master);
    harmonic.connect(harmonicGain).connect(master);
    master.connect(filter).connect(ctx.destination);

    fundamental.start(start);
    harmonic.start(start);
    fundamental.stop(start + duration + 0.02);
    harmonic.stop(start + duration + 0.02);
  }

  function primeCompletionAudio() {
    if (!tuningSoundsEnabled) return;
    var AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    if (!completionAudioCtx || completionAudioCtx.state === "closed") completionAudioCtx = new AudioCtor();
    // Unlock playback in the microphone button's user gesture, before permission awaits.
    completionAudioCtx.resume().catch(function () {});
  }

  async function playCompletionFeedback(completedIndex, allComplete) {
    if (!appIsActive || document.hidden) {
      return;
    }

    if (tuningHapticsEnabled) vibrate(allComplete ? "done" : "step");

    if (!tuningSoundsEnabled) {
      return;
    }

    analysisResumeAt = Math.max(analysisResumeAt, Date.now() + (allComplete ? 1300 : 800));
    if (nativeTuner && listening) {
      try {
        await nativeTuner.setAnalysisMuted({ muted: true });
      } catch (error) {}
      clearTimeout(playCompletionFeedback.unmuteTimer);
      playCompletionFeedback.unmuteTimer = setTimeout(
        function () {
          if (!referenceActive) nativeTuner.setAnalysisMuted({ muted: false }).catch(function () {});
        },
        allComplete ? 1200 : 650,
      );
    }
    if (isIOSApp && nativeTuner && nativeTuner.prepareReferencePlayback) {
      try {
        await nativeTuner.prepareReferencePlayback();
      } catch (error) {}
    }

    var AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) {
      return;
    }

    if (!completionAudioCtx || completionAudioCtx.state === "closed") {
      completionAudioCtx = new AudioCtor();
    }

    try {
      await completionAudioCtx.resume();
    } catch (e) {
      return;
    }

    if (!appIsActive || document.hidden) {
      return;
    }

    var targets = tunings[mode];
    var now = completionAudioCtx.currentTime + 0.015;

    if (allComplete) {
      /* Active tuning signature: target order, never hardcoded note names. */
      [
        calibratedHz(targets[0].hz) * 2,
        calibratedHz(targets[1].hz) * 2,
        calibratedHz(targets[1].hz) * 4,
      ].forEach(function (hz, index) {
        createPluck(
          completionAudioCtx,
          hz,
          now + index * 0.18,
          index === 2 ? 0.55 : 0.3,
          index === 2 ? 0.21 : 0.165,
        );
      });
    } else {
      createPluck(completionAudioCtx, calibratedHz(targets[completedIndex].hz) * 2, now, 0.42, 0.18);
      createPluck(completionAudioCtx, calibratedHz(targets[completedIndex].hz) * 3, now + 0.12, 0.3, 0.12);
    }
  }

  function renderFeedbackSettings() {
    var soundButton = $("#tuningSoundsToggle");
    var hapticButton = $("#tuningHapticsToggle");

    if (soundButton) {
      soundButton.setAttribute("aria-checked", String(tuningSoundsEnabled));
    }

    if (hapticButton) {
      var hapticsSupported = canVibrate();
      hapticButton.disabled = !hapticsSupported;
      hapticButton.setAttribute("aria-checked", String(tuningHapticsEnabled && hapticsSupported));
    }
  }

  var adminSongForm = document.getElementById("adminSongForm");
  if (adminSongForm) {
    adminSongForm.onsubmit = publishAdminSong;
  }


  document.getElementById("adminNotationFiles").onchange = function (event) {
    addAdminFiles("notation", event.target.files);
    event.target.value = "";
  };

  document.getElementById("adminDarkFiles").onchange = function (event) {
    addAdminFiles("dark", event.target.files);
    event.target.value = "";
  };

  document.getElementById("adminCancelEdit").onclick = function () {
    if (confirmDiscardAdminDraft()) resetAdminEditor();
  };

  (function bindAdminDropZone() {
    var zone = document.getElementById("adminDropZone");
    if (!zone) return;
    ["dragenter", "dragover"].forEach(function (name) {
      zone.addEventListener(name, function (event) {
        event.preventDefault();
        zone.classList.add("dragging");
      });
    });
    ["dragleave", "drop"].forEach(function (name) {
      zone.addEventListener(name, function () {
        zone.classList.remove("dragging");
      });
    });
    zone.addEventListener("drop", function (event) {
      event.preventDefault();
      addAdminFiles("notation", event.dataTransfer.files);
    });
  })();

  document.getElementById("adminSongList").onclick = function (event) {
    var editButton = event.target.closest("[data-admin-edit]");
    var removeButton = event.target.closest("[data-admin-remove]");
    if (editButton) editAdminSong(editButton.dataset.adminEdit);
    if (removeButton) removeAdminSong(removeButton.dataset.adminRemove);
  };

  ["adminNotationPages", "adminDarkPages"].forEach(function (id) {
    document.getElementById(id).onclick = function (event) {
      var button = event.target.closest("[data-admin-page-action]");
      if (!button) return;
      moveAdminPage(
        button.dataset.adminPageKind,
        Number(button.dataset.adminPageIndex),
        button.dataset.adminPageAction,
      );
    };
  });

  $("#micBtn").onclick = function () {
    startTuner();
  };

  $("#calibrateBtn").onclick = toggleCalibration;

  /* =========================================
   ONBOARDING
   ========================================= */

  var isIOSApp = Boolean(
    window.Capacitor && window.Capacitor.getPlatform && window.Capacitor.getPlatform() === "ios",
  );
  function finishOnboarding() {
    localStorage.setItem("onboardingDone", "1");
    $("#onboarding").classList.add("hidden");
  }
  $$(".language-options button").forEach(function (button) {
    button.onclick = function () {
      applyLanguage(button.dataset.lang);
      if (isIOSApp) {
        finishOnboarding();
        return;
      }
      $("#languageStep").classList.add("hidden");
      $("#permissionStep").classList.remove("hidden");
    };
  });
  $("#allowMic").onclick = async function () {
    finishOnboarding();
    await startTuner();
  };
  $("#denyMic").onclick = function () {
    finishOnboarding();
    setTunerStatus("micRequired");
  };
  async function beginOnboarding() {
    var needsLanguage = !localStorage.getItem("onboardingDone");
    if (!needsLanguage && !isIOSApp) return;
    if (isIOSApp) {
      // Ask for the microphone before the language choices appear, and again
      // on later launches if the first prompt never ran.
      if (needsLanguage) {
        $("#languageStep").classList.add("hidden");
        $("#permissionStep").classList.add("hidden");
      }
      try {
        if (nativeTuner) {
          var permission = await nativeTuner.checkPermissions();
          if (permission.microphone === "prompt" || permission.microphone === "prompt-with-rationale") {
            await nativeTuner.requestPermissions({ permissions: ["microphone"] });
          }
        }
      } catch (error) {
        console.error("Microphone permission unavailable", error);
      }
    }
    if (!needsLanguage) return;
    $("#languageStep").classList.remove("hidden");
    $("#onboarding").classList.remove("hidden");
  }
  beginOnboarding();
  refreshDeviceRegions();

  /* No page zoom: only the score viewer zooms, with its own gestures. */
  document.addEventListener(
    "gesturestart",
    function (event) {
      event.preventDefault();
    },
    { passive: false },
  );

  /* =========================================
   CAPACITOR APP LIFECYCLE
   ========================================= */

  var capacitorApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;

  if (capacitorApp) {
    capacitorApp.addListener(
      "appStateChange",

      async function (state) {
        /*
         * Background
         */

        if (!state.isActive) {
          appIsActive = false;
          hideCompletionMessage();

          if (navigator.vibrate) {
            navigator.vibrate(0);
          }

          stopReferenceTone();

          userWantsListening = false;

          if (listening) {
            await stopTuner({
              preserveProgress: true,
              keepIntent: false,
            });
          }

          return;
        }

        /*
         * Foreground
         *
         * Mikrofon otomatik başlamaz.
         * Kullanıcı tekrar butona basar.
         */

        userWantsListening = false;
        appIsActive = true;

        refreshSongsFromRemote();
      },
    );
  }

  document.addEventListener("visibilitychange", function () {
    appIsActive = !document.hidden;

    if (!appIsActive) {
      hideCompletionMessage();

      if (navigator.vibrate) {
        navigator.vibrate(0);
      }
    }
  });

  /* =========================================
   INITIALISE
   ========================================= */

  applyLanguage(lang);

  setMode("normal");

  initialiseSongs();

  var privacyReturnPanel = sessionStorage.getItem("privacyReturnPanel");
  sessionStorage.removeItem("privacyReturnPanel");
  var privacyLink = document.querySelector('.privacy-link[href="privacy.html"]');
  if (privacyLink) {
    privacyLink.addEventListener("click", function () {
      sessionStorage.setItem("privacyReturnPanel", "settings");
    });
  }
  showPanel(privacyReturnPanel === "settings" ? "settings" : "tuner");
  refreshMicrophonePermission();
  if (capacitorApp) {
    capacitorApp.addListener("appStateChange", function (state) {
      if (state.isActive) refreshMicrophonePermission();
    });
    capacitorApp.addListener("backButton", async function () {
      var detail = $("#songDetail");
      if (currentPanel === "songs" && !detail.classList.contains("hidden")) {
        if (detail.classList.contains("score-fullscreen-active")) {
          toggleScoreFullscreen();
          return;
        }
        $("#songBackBtn").click();
        return;
      }
      var previous = navigationHistory.pop();
      if (!previous) {
        capacitorApp.exitApp();
        return;
      }
      restoringNavigation = true;
      try {
        await showPanel(previous.panel);
        if (previous.song) {
          openSong(previous.song);
          activeScorePage = previous.page;
          renderCurrentScorePage();
        }
      } finally {
        restoringNavigation = false;
      }
    });
  }
  $("#adminSongList").addEventListener("click", function (event) {
    var button = event.target.closest("[data-admin-version]");
    if (!button) return;
    var song = songsData.find(function (s) {
      return s.id === button.dataset.adminVersion;
    });
    if (!song) return;
    editAdminSong(song.id);
    adminEditingSongId = null;
    var draft = Object.assign({}, song, {
      id: null,
      versionLevel:
        Math.max.apply(
          null,
          songsData
            .filter(function (s) {
              return s.versionGroup && s.versionGroup.id === song.versionGroup.id;
            })
            .map(function (s) {
              return s.versionLevel;
            }),
        ) + 1,
    });
    adminVersionEditor.set(draft);
    adminDraftSimplePages = [];
    releaseAdminPreviews(adminDraftNotationPages);
    adminDraftNotationPages = [];
    releaseAdminPreviews(adminDraftDarkPages);
    adminDraftDarkPages = [];
    renderAdminPages("notation");
    renderAdminPages("dark");
    showAdminEditing(songTitle(song) + " · " + draft.versionLevel + ". seviye (yeni)", "Yeni seviyeyi yayınla");
    renderAdminSongs();
  });
  $("#libraryFilters").addEventListener("click", function (event) {
    var button = event.target.closest("[data-category]");
    if (button) {
      libraryCategory = button.dataset.category;
      renderSongs();
    }
  });

  $("#libraryLevels").addEventListener("click", function (event) {
    var button = event.target.closest("[data-level]");
    if (button) {
      libraryLevel = button.dataset.level;
      renderSongs();
    }
  });
  $("#themePreference").onchange = function (event) {
    window.DuttarTheme.apply(event.target.value);
  };
  $("#touchFeedbackToggle").onclick = function () {
    touchFeedbackEnabled = !touchFeedbackEnabled;
    localStorage.setItem("touchFeedback", touchFeedbackEnabled ? "1" : "0");
    renderAppearance();
  };
  document.addEventListener(
    "click",
    function (event) {
      var button = event.target.closest('button,[role="button"]');
      if (!button || button.disabled) return;
      button.classList.remove("tap-confirmed");
      void button.offsetWidth;
      button.classList.add("tap-confirmed");
      setTimeout(function () {
        button.classList.remove("tap-confirmed");
      }, 220);
      if (touchFeedbackEnabled && !listening && canVibrate()) vibrate("tap");
    },
    true,
  );

  new MutationObserver(updateScoreFullscreenButton).observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });
  new MutationObserver(function () {
    updateScoreFullscreenButton();
    $$(".preview-tone").forEach(function (b) {
      b.setAttribute("aria-label", t("preview"));
    });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  updateScoreFullscreenButton();
  $$(".preview-tone").forEach(function (b) {
    b.setAttribute("aria-label", t("preview"));
  });
  document.addEventListener("dblclick", function (event) {
    if (!event.target.closest("input,textarea,[contenteditable=true]")) event.preventDefault();
  });
})();
