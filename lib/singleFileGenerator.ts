export function generateSingleFileHtml(approvalThreshold: number = 3): string {
  return `<!DOCTYPE html>
<html lang="te">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>సముదాయ నిఘంటువు - Telugu Crowd-Sourced Dictionary</title>
  <meta name="description" content="A crowd-sourced Telugu dictionary featuring word submissions, voting, and auto-promotion.">
  
  <!-- Web Fonts Fallback -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Anek+Telugu:wght@100..800&family=Suranna&family=Tenali+Ramakrishna&family=Noto+Sans+Telugu:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  
  <style>
    /* Custom Font Declarations */
    @font-face {
      font-family: 'SiriVennela';
      src: url('SiriVennela-Regular.ttf') format('truetype'),
           url('./fonts/SiriVennela-Regular.ttf') format('truetype'),
           url('/fonts/SiriVennela-Regular.ttf') format('truetype'),
           local('SiriVennela'),
           local('Siri Vennela');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'Anek Telugu';
      src: url('AnekTelugu-VariableFont_wdth.ttf') format('truetype'),
           url('./fonts/AnekTelugu-VariableFont_wdth.ttf') format('truetype'),
           url('/fonts/AnekTelugu-VariableFont_wdth.ttf') format('truetype'),
           local('Anek Telugu'),
           local('AnekTelugu');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
    }

    :root {
      --primary: #9E1A1A;
      --primary-dark: #7F1D1D;
      --primary-light: #FEF2F2;
      --gold: #D97706;
      --gold-light: #FEF3C7;
      --bg: #FCFAF6;
      --card-bg: #FFFFFF;
      --text: #1F2937;
      --text-muted: #6B7280;
      --border: #E5E0D8;
      --border-focus: #9E1A1A;
      --success: #059669;
      --success-bg: #ECFDF5;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Anek Telugu', 'Noto Sans Telugu', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.6;
      padding-bottom: 4rem;
      -webkit-font-smoothing: antialiased;
    }

    /* Headings strictly use SiriVennela */
    h1, h2, .site-banner-title, .heading-font {
      font-family: 'SiriVennela', 'Suranna', 'Tenali Ramakrishna', serif;
      letter-spacing: 0.02em;
    }

    /* Body, cards, buttons, and inputs strictly use Anek Telugu */
    button, input, textarea, select, label, .card, .body-font {
      font-family: 'Anek Telugu', 'Noto Sans Telugu', sans-serif;
    }

    .container {
      max-width: 1100px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    /* Header Banner */
    header {
      background: linear-gradient(135deg, #7F1D1D 0%, #9E1A1A 50%, #B91C1C 100%);
      color: #FFF;
      padding: 2.2rem 1rem 2rem;
      box-shadow: 0 4px 12px rgba(127, 29, 29, 0.25);
      border-bottom: 4px solid var(--gold);
      position: relative;
    }

    .banner-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 0.5rem;
    }

    .site-banner-title {
      font-size: 2.4rem;
      font-weight: normal;
      text-shadow: 0 2px 4px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .banner-subtitle {
      font-size: 1.1rem;
      color: #FEE2E2;
      max-width: 650px;
      font-weight: 400;
    }

    .header-stats {
      display: flex;
      gap: 1.5rem;
      margin-top: 1rem;
      flex-wrap: wrap;
      justify-content: center;
    }

    .stat-chip {
      background: rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(4px);
      padding: 0.35rem 0.9rem;
      border-radius: 9999px;
      font-size: 0.9rem;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    /* Navigation / Tabs */
    .tabs-bar {
      display: flex;
      gap: 0.5rem;
      margin: 1.5rem 0;
      border-bottom: 2px solid var(--border);
      padding-bottom: 0.25rem;
      overflow-x: auto;
    }

    .tab-btn {
      padding: 0.6rem 1.25rem;
      font-size: 1rem;
      font-weight: 600;
      border: none;
      background: transparent;
      color: var(--text-muted);
      cursor: pointer;
      border-radius: 8px 8px 0 0;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      white-space: nowrap;
    }

    .tab-btn.active {
      color: var(--primary);
      background: #FFF;
      border-bottom: 3px solid var(--primary);
      box-shadow: 0 -2px 6px rgba(0,0,0,0.04);
    }

    .tab-btn:hover:not(.active) {
      color: var(--text);
      background: rgba(0,0,0,0.03);
    }

    /* Search & Filter Bar */
    .search-section {
      background: #FFF;
      padding: 1.25rem;
      border-radius: 12px;
      border: 1px solid var(--border);
      box-shadow: 0 2px 8px rgba(0,0,0,0.04);
      margin-bottom: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .search-inputs {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .search-box {
      flex: 1;
      min-width: 260px;
      position: relative;
    }

    .search-box input {
      width: 100%;
      padding: 0.7rem 1rem 0.7rem 2.5rem;
      border: 1.5px solid var(--border);
      border-radius: 8px;
      font-size: 1rem;
      outline: none;
      transition: border-color 0.2s;
    }

    .search-box input:focus {
      border-color: var(--border-focus);
      box-shadow: 0 0 0 3px rgba(158, 26, 26, 0.1);
    }

    .search-icon {
      position: absolute;
      left: 0.85rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
    }

    .filter-select {
      padding: 0.7rem 1rem;
      border: 1.5px solid var(--border);
      border-radius: 8px;
      font-size: 0.95rem;
      background: #FFF;
      outline: none;
      cursor: pointer;
    }

    .filter-select:focus {
      border-color: var(--border-focus);
    }

    /* Alphabet bar */
    .alphabet-bar {
      display: flex;
      gap: 0.35rem;
      overflow-x: auto;
      padding: 0.25rem 0;
      scrollbar-width: thin;
    }

    .alpha-btn {
      min-width: 32px;
      height: 32px;
      padding: 0 0.4rem;
      border: 1px solid var(--border);
      background: #FFF;
      border-radius: 6px;
      font-size: 0.95rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.15s;
    }

    .alpha-btn.active, .alpha-btn:hover {
      background: var(--primary);
      color: #FFF;
      border-color: var(--primary);
    }

    /* Cards Grid */
    .words-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.25rem;
    }

    .word-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.25rem;
      box-shadow: 0 2px 6px rgba(0,0,0,0.03);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
    }

    .word-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0,0,0,0.06);
      border-color: #D1C7BA;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 0.5rem;
    }

    .word-title-group {
      display: flex;
      flex-direction: column;
    }

    .word-heading {
      font-size: 1.7rem;
      color: var(--primary-dark);
      font-weight: normal;
      line-height: 1.2;
    }

    .transliteration {
      font-size: 0.95rem;
      color: var(--text-muted);
      font-style: italic;
    }

    .pos-badge {
      font-size: 0.75rem;
      padding: 0.2rem 0.6rem;
      border-radius: 9999px;
      background: #F3F4F6;
      color: #374151;
      font-weight: 500;
      white-space: nowrap;
    }

    .status-badge {
      font-size: 0.75rem;
      padding: 0.2rem 0.6rem;
      border-radius: 9999px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
    }

    .status-approved {
      background: var(--success-bg);
      color: var(--success);
      border: 1px solid #A7F3D0;
    }

    .status-pending {
      background: #FEF3C7;
      color: #B45309;
      border: 1px solid #FDE68A;
    }

    .meaning-telugu {
      font-size: 1.05rem;
      color: #111827;
      margin: 0.5rem 0 0.25rem;
      font-weight: 500;
    }

    .meaning-english {
      font-size: 0.95rem;
      color: #4B5563;
      margin-bottom: 0.75rem;
    }

    .example-box {
      background: #F9FAFB;
      border-left: 3px solid var(--gold);
      padding: 0.5rem 0.75rem;
      border-radius: 0 6px 6px 0;
      font-size: 0.9rem;
      color: #374151;
      margin-bottom: 0.75rem;
    }

    .card-footer {
      border-top: 1px solid var(--border);
      padding-top: 0.75rem;
      margin-top: 0.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    /* Vote Actions */
    .vote-group {
      display: inline-flex;
      align-items: center;
      background: #F3F4F6;
      border-radius: 8px;
      padding: 0.15rem;
      gap: 0.25rem;
    }

    .vote-btn {
      background: transparent;
      border: none;
      padding: 0.35rem 0.6rem;
      border-radius: 6px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      font-size: 0.85rem;
      font-weight: 600;
      color: #4B5563;
      transition: all 0.15s;
    }

    .vote-btn:hover {
      background: #E5E7EB;
    }

    .vote-btn.active-up {
      background: #DCFCE7;
      color: #15803D;
    }

    .vote-btn.active-down {
      background: #FEE2E2;
      color: #B91C1C;
    }

    .vote-score {
      font-weight: bold;
      min-width: 1.2rem;
      text-align: center;
    }

    /* Modal / Form styling */
    .form-card {
      background: #FFF;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      max-width: 700px;
      margin: 0 auto;
    }

    .form-group {
      margin-bottom: 1.25rem;
    }

    .form-label {
      display: block;
      font-weight: 600;
      margin-bottom: 0.4rem;
      color: #374151;
      font-size: 0.95rem;
    }

    .form-control {
      width: 100%;
      padding: 0.7rem 0.9rem;
      border: 1.5px solid var(--border);
      border-radius: 8px;
      font-size: 1rem;
      outline: none;
      transition: border-color 0.2s;
    }

    .form-control:focus {
      border-color: var(--border-focus);
      box-shadow: 0 0 0 3px rgba(158, 26, 26, 0.1);
    }

    .btn-primary {
      background: var(--primary);
      color: #FFF;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }

    .btn-primary:hover {
      background: var(--primary-dark);
    }

    .btn-secondary {
      background: #FFF;
      color: #374151;
      border: 1.5px solid var(--border);
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-secondary:hover {
      background: #F9FAFB;
      border-color: #9CA3AF;
    }

    /* Virtual Keypad toggle */
    .keypad-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem;
      background: #F3F4F6;
      padding: 0.5rem;
      border-radius: 8px;
      margin-top: 0.4rem;
    }

    .key-btn {
      padding: 0.25rem 0.5rem;
      background: #FFF;
      border: 1px solid var(--border);
      border-radius: 4px;
      font-size: 0.95rem;
      cursor: pointer;
    }

    .key-btn:hover {
      background: var(--primary);
      color: #FFF;
    }

    /* Empty state */
    .empty-state {
      text-align: center;
      padding: 3.5rem 1.5rem;
      background: #FFF;
      border-radius: 12px;
      border: 1.5px dashed var(--border);
      margin: 1.5rem 0;
    }

    .empty-state h2 {
      font-size: 1.8rem;
      color: var(--primary-dark);
      margin-bottom: 0.5rem;
    }

    .empty-state p {
      color: var(--text-muted);
      max-width: 480px;
      margin: 0 auto 1.5rem;
    }

    /* Notice banner */
    .promotion-toast {
      position: fixed;
      bottom: 1.5rem;
      right: 1.5rem;
      background: #065F46;
      color: #FFF;
      padding: 0.85rem 1.25rem;
      border-radius: 10px;
      box-shadow: 0 6px 20px rgba(0,0,0,0.2);
      display: flex;
      align-items: center;
      gap: 0.75rem;
      z-index: 1000;
      animation: slideUp 0.3s ease-out;
      font-size: 0.95rem;
    }

    @keyframes slideUp {
      from { transform: translateY(100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  </style>
</head>
<body>

  <!-- Site Banner -->
  <header>
    <div class="container banner-content">
      <h1 class="site-banner-title">
        <span>📖</span> సముదాయ నిఘంటువు
      </h1>
      <p class="banner-subtitle">
        తెలుగు భాషా సంపదను పరిరక్షించే సముదాయ నిఘంటు ప్రాజెక్ట్. కొత్త పదాలను చేర్చండి, ఓటు వేయండి మరియు నిఘంటువును తీర్చిదిద్దండి!
      </p>
      <div class="header-stats">
        <span class="stat-chip" id="stat-approved">🌟 ఆమోదించినవి: 0</span>
        <span class="stat-chip" id="stat-pending">⏳ ఓటింగ్ పరిశీలనలో: 0</span>
        <span class="stat-chip" id="stat-threshold">🎯 ఆమోద పరిమితి: ${approvalThreshold} ఓట్లు</span>
      </div>
    </div>
  </header>

  <div class="container">
    <!-- Navigation Tabs -->
    <div class="tabs-bar">
      <button class="tab-btn active" onclick="switchTab('approved')" id="tab-approved">
        🌟 ఆమోదించిన పదాలు (<span id="count-approved">0</span>)
      </button>
      <button class="tab-btn" onclick="switchTab('pending')" id="tab-pending">
        ⏳ ఓటింగ్ దశలో ఉన్నవి (<span id="count-pending">0</span>)
      </button>
      <button class="tab-btn" onclick="switchTab('add')" id="tab-add">
        ➕ కొత్త పదాన్ని చేర్చండి
      </button>
      <button class="tab-btn" onclick="switchTab('export')" id="tab-export">
        📦 డేటా ఎగుమతి & సహాయం
      </button>
    </div>

    <!-- MAIN VIEW: Word Explorer -->
    <div id="view-words">
      <!-- Search & Filters -->
      <div class="search-section">
        <div class="search-inputs">
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input type="text" id="searchInput" placeholder="పదం, లిప్యంతరీకరణ లేదా అర్థం వెతకండి (Search word, transliteration, meaning)..." oninput="renderWords()">
          </div>
          <select id="posFilter" class="filter-select" onchange="renderWords()">
            <option value="">అన్ని విభాగాల పదాలు (All Parts of Speech)</option>
            <option value="నామవాచకం (Noun)">నామవాచకం (Noun)</option>
            <option value="క్రియ (Verb)">క్రియ (Verb)</option>
            <option value="విశేషణం (Adjective)">విశేషణం (Adjective)</option>
            <option value="క్రియా విశేషణం (Adverb)">క్రియా విశేషణం (Adverb)</option>
            <option value="సామెత / జాతీయం (Idiom/Proverb)">సామెత / జాతీయం (Idiom/Proverb)</option>
            <option value="అవ్యయం (Indeclinable)">అవ్యయం (Indeclinable)</option>
            <option value="ఇతరము (Other)">ఇతరము (Other)</option>
          </select>
          <select id="sortBy" class="filter-select" onchange="renderWords()">
            <option value="votes">అత్యధిక ఓట్లు (Top Voted)</option>
            <option value="newest">ఇటీవల చేర్చినవి (Newest)</option>
            <option value="alpha">అక్షర క్రమం (Alphabetical)</option>
          </select>
        </div>

        <!-- Telugu Alphabet Bar -->
        <div class="alphabet-bar" id="alphabetBar">
          <button class="alpha-btn active" onclick="setLetterFilter('')">అన్నీ</button>
          <!-- Injected via JS -->
        </div>
      </div>

      <!-- Word Cards Grid -->
      <div id="wordsContainer" class="words-grid"></div>

      <!-- Empty State -->
      <div id="emptyState" class="empty-state" style="display: none;">
        <h2>పదాలు ఏవీ లేవు (No Words Found)</h2>
        <p id="emptyMsg">ప్రస్తుతం ఈ విభాగంలో పదాలు ఏవీ లేవు. మీరే సరికొత్త తెలుగు పదాన్ని చేర్చి సముదాయానికి తోడ్పడండి!</p>
        <button class="btn-primary" onclick="switchTab('add')">➕ కొత్త పదాన్ని చేర్చండి</button>
      </div>
    </div>

    <!-- VIEW: Add Word Form -->
    <div id="view-add" style="display: none;">
      <div class="form-card">
        <h2 style="font-size: 1.8rem; color: var(--primary-dark); margin-bottom: 0.25rem;">కొత్త తెలుగు పదాన్ని సమర్పించండి</h2>
        <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.5rem;">
          సముదాయం పరిశీలించి ${approvalThreshold} కంటే ఎక్కువ ఓట్లు వేసిన వెంటనే ఈ పదం ఆటోమేటిక్‌గా ఆమోదించబడుతుంది.
        </p>

        <form id="addWordForm" onsubmit="handleWordSubmit(event)">
          <div class="form-group">
            <label class="form-label">తెలుగు పదం (Telugu Word) *</label>
            <input type="text" id="inputTeluguWord" class="form-control" placeholder="ఉదాహరణ: ప్రావీణ్యత, జున్నుపాలు, వెన్నెల..." required>
            <!-- Keypad Toggle & Assist -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.35rem;">
              <small style="color: var(--text-muted);">ఆంగ్లంలో టైప్ చేసి Transliterate బటన్ నొక్కండి లేదా కింది అక్షరాలను వాడండి</small>
              <button type="button" class="btn-secondary" style="padding: 0.2rem 0.5rem; font-size: 0.8rem;" onclick="toggleKeypad()">తెలుగు కీప్యాడ్</button>
            </div>
            <div id="keypadBox" class="keypad-bar" style="display: none;"></div>
          </div>

          <div class="form-group">
            <label class="form-label">ఆంగ్ల లిప్యంతరీకరణ (English Transliteration) *</label>
            <input type="text" id="inputTranslit" class="form-control" placeholder="ఉదాహరణ: Praveenyatha, Vennela..." required>
          </div>

          <div class="form-group">
            <label class="form-label">భాషా భాగం (Part of Speech) *</label>
            <select id="inputPos" class="form-control" required>
              <option value="నామవాచకం (Noun)">నామవాచకం (Noun)</option>
              <option value="క్రియ (Verb)">క్రియ (Verb)</option>
              <option value="విశేషణం (Adjective)">విశేషణం (Adjective)</option>
              <option value="క్రియా విశేషణం (Adverb)">క్రియా విశేషణం (Adverb)</option>
              <option value="సామెత / జాతీయం (Idiom/Proverb)">సామెత / జాతీయం (Idiom/Proverb)</option>
              <option value="అవ్యయం (Indeclinable)">అవ్యయం (Indeclinable)</option>
              <option value="ఇతరము (Other)">ఇతరము (Other)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">తెలుగులో అర్థం (Meaning in Telugu) *</label>
            <textarea id="inputMeaningTe" class="form-control" rows="2" placeholder="పదం యొక్క స్పష్టమైన తెలుగు వివరణ..." required></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">ఆంగ్లంలో అర్థం (Meaning in English) *</label>
            <textarea id="inputMeaningEn" class="form-control" rows="2" placeholder="Clear English definition..." required></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">ఉదాహరణ వాక్యం (Example Sentence in Telugu - ఐచ్ఛికం)</label>
            <input type="text" id="inputExample" class="form-control" placeholder="ఉదాహరణ: ఆమె సంగీతంలో విశేష ప్రావీణ్యత సాధించింది.">
          </div>

          <div class="form-group">
            <label class="form-label">సమర్పించినవారి పేరు (Your Name / Contributor) *</label>
            <input type="text" id="inputAuthor" class="form-control" placeholder="మీ పేరు లేదా కలం పేరు..." required>
          </div>

          <div style="display: flex; gap: 0.75rem; justify-content: flex-end; margin-top: 1.5rem;">
            <button type="button" class="btn-secondary" onclick="switchTab('pending')">రద్దు చేయండి</button>
            <button type="submit" class="btn-primary">సమర్పించండి (Submit Word)</button>
          </div>
        </form>
      </div>
    </div>

    <!-- VIEW: Export & Help -->
    <div id="view-export" style="display: none;">
      <div class="form-card">
        <h2 style="font-size: 1.8rem; color: var(--primary-dark); margin-bottom: 0.5rem;">డేటా ఎగుమతి & బ్యాకప్ (Export & Backup)</h2>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
          ఈ నిఘంటువులోని అన్ని పదాల సమాచారాన్ని సురక్షితంగా JSON రూపంలో డౌన్‌లోడ్ చేసుకోవచ్చు లేదా మరొక పరికరంలోకి దిగుమతి చేసుకోవచ్చు.
        </p>

        <div style="display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 2rem;">
          <button class="btn-primary" onclick="exportDataJson()">📥 నిఘంటువు డేటాను డౌన్‌లోడ్ చేయండి (JSON)</button>
          <button class="btn-secondary" onclick="document.getElementById('importFile').click()">📤 డేటాను దిగుమతి చేయండి (Import)</button>
          <input type="file" id="importFile" style="display:none;" accept=".json" onchange="importDataJson(event)">
        </div>

        <h3 style="font-size: 1.2rem; color: var(--primary-dark); margin-bottom: 0.5rem;">ఆటోమేటిక్ ప్రమోషన్ నియమం:</h3>
        <p style="color: #4B5563; font-size: 0.95rem; line-height: 1.7;">
          1. సమర్పించిన ప్రతి పదం తొలుత <strong>"ఓటింగ్ దశలో ఉన్నవి (Pending)"</strong> జాబితాలోకి చేరుతుంది.<br>
          2. సముదాయ సభ్యులు ఓటు వేసి, నికర ఓట్లు <strong>${approvalThreshold}</strong> లేదా అంతకంటే ఎక్కువ కాగానే, ఆ పదం ఆటోమేటిక్‌గా <strong>"ఆమోదించిన పదాలు (Approved)"</strong> జాబితాలోకి పదోన్నతి పొందుతుంది.<br>
          3. ఈ పేజీని GitHub Pages లో హోస్ట్ చేయడానికి కేవలం ఈ ఏకైక ఫైలును మీ రిపోజిటరీలో <code>index.html</code> గా ఉంచితే సరిపోతుంది!
        </p>
      </div>
    </div>
  </div>

  <script>
    // State management
    const STORAGE_KEY = 'telugu_crowdsourced_dictionary_data';
    const VOTES_KEY = 'telugu_dict_user_votes';
    const USER_ID_KEY = 'telugu_dict_current_user_id';
    const PROMOTION_THRESHOLD = ${approvalThreshold};

    // Get or initialize User ID
    let currentUserId = localStorage.getItem(USER_ID_KEY);
    if (!currentUserId) {
      currentUserId = 'user_' + Math.random().toString(36).substring(2, 9);
      localStorage.setItem(USER_ID_KEY, currentUserId);
    }

    // Load words - strict requirement: NO dummy/mock data initially
    let words = [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        words = JSON.parse(saved);
      }
    } catch(e) {
      words = [];
    }

    let currentTab = 'approved';
    let selectedLetter = '';

    // Alphabet Letters
    const TELUGU_LETTERS = ['అ', 'ఆ', 'ఇ', 'ఈ', 'ఉ', 'ఊ', 'ఋ', 'ఎ', 'ఏ', 'ఐ', 'ఒ', 'ఓ', 'ఔ', 'క', 'ఖ', 'గ', 'ఘ', 'చ', 'ఛ', 'జ', 'ఝ', 'ట', 'ఠ', 'డ', 'ఢ', 'త', 'థ', 'ద', 'ధ', 'న', 'ప', 'ఫ', 'బ', 'భ', 'మ', 'య', 'ర', 'ల', 'వ', 'శ', 'ష', 'స', 'హ', 'ళ', 'క్ష', 'ఱ'];

    function initAlphabetBar() {
      const bar = document.getElementById('alphabetBar');
      bar.innerHTML = '<button class="alpha-btn ' + (selectedLetter === '' ? 'active' : '') + '" onclick="setLetterFilter(\\'\\')">అన్నీ</button>';
      TELUGU_LETTERS.forEach(char => {
        const btn = document.createElement('button');
        btn.className = 'alpha-btn ' + (selectedLetter === char ? 'active' : '');
        btn.textContent = char;
        btn.onclick = () => setLetterFilter(char);
        bar.appendChild(btn);
      });
    }

    function initKeypad() {
      const keypad = document.getElementById('keypadBox');
      keypad.innerHTML = '';
      const matras = ['ా', 'ి', 'ీ', 'ు', 'ూ', 'ృ', 'ె', 'ే', 'ై', 'ొ', 'ో', 'ౌ', 'ం', 'ః', '్'];
      [...TELUGU_LETTERS.slice(0, 20), ...matras].forEach(char => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'key-btn';
        btn.textContent = char;
        btn.onclick = () => {
          const input = document.getElementById('inputTeluguWord');
          input.value += char;
          input.focus();
        };
        keypad.appendChild(btn);
      });
    }

    function toggleKeypad() {
      const kp = document.getElementById('keypadBox');
      kp.style.display = kp.style.display === 'none' ? 'flex' : 'none';
    }

    function setLetterFilter(char) {
      selectedLetter = char;
      initAlphabetBar();
      renderWords();
    }

    function switchTab(tab) {
      currentTab = tab;
      document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
      const activeBtn = document.getElementById('tab-' + tab);
      if (activeBtn) activeBtn.classList.add('active');

      document.getElementById('view-words').style.display = (tab === 'approved' || tab === 'pending') ? 'block' : 'none';
      document.getElementById('view-add').style.display = tab === 'add' ? 'block' : 'none';
      document.getElementById('view-export').style.display = tab === 'export' ? 'block' : 'none';

      if (tab === 'approved' || tab === 'pending') {
        renderWords();
      }
    }

    function updateStats() {
      const approvedCount = words.filter(w => w.status === 'approved').length;
      const pendingCount = words.filter(w => w.status === 'pending').length;

      document.getElementById('stat-approved').textContent = '🌟 ఆమోదించినవి: ' + approvedCount;
      document.getElementById('stat-pending').textContent = '⏳ ఓటింగ్ పరిశీలనలో: ' + pendingCount;
      document.getElementById('count-approved').textContent = approvedCount;
      document.getElementById('count-pending').textContent = pendingCount;
    }

    function saveWords() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
      updateStats();
    }

    // Auto-promotion and voting logic
    function handleVote(wordId, type) {
      const word = words.find(w => w.id === wordId);
      if (!word) return;

      if (!word.voters) word.voters = {};
      const currentVote = word.voters[currentUserId];

      if (currentVote === type) {
        // Toggle off vote
        delete word.voters[currentUserId];
        if (type === 'up') word.upvotes = Math.max(0, word.upvotes - 1);
        if (type === 'down') word.downvotes = Math.max(0, word.downvotes - 1);
      } else {
        // Switch vote or new vote
        if (currentVote === 'up') word.upvotes = Math.max(0, word.upvotes - 1);
        if (currentVote === 'down') word.downvotes = Math.max(0, word.downvotes - 1);

        word.voters[currentUserId] = type;
        if (type === 'up') word.upvotes = (word.upvotes || 0) + 1;
        if (type === 'down') word.downvotes = (word.downvotes || 0) + 1;
      }

      // Check auto-promotion threshold
      const netScore = (word.upvotes || 0) - (word.downvotes || 0);
      if (word.status === 'pending' && netScore >= PROMOTION_THRESHOLD) {
        word.status = 'approved';
        word.promotedAt = new Date().toISOString();
        showToast('🎉 "' + word.teluguWord + '" పదం ' + netScore + ' ఓట్లు సాధించి ఆమోదించబడింది!');
      }

      saveWords();
      renderWords();
    }

    function showToast(msg) {
      const toast = document.createElement('div');
      toast.className = 'promotion-toast';
      toast.textContent = msg;
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.remove();
      }, 4000);
    }

    function handleWordSubmit(e) {
      e.preventDefault();
      const teluguWord = document.getElementById('inputTeluguWord').value.trim();
      const translit = document.getElementById('inputTranslit').value.trim();
      const pos = document.getElementById('inputPos').value;
      const meaningTe = document.getElementById('inputMeaningTe').value.trim();
      const meaningEn = document.getElementById('inputMeaningEn').value.trim();
      const example = document.getElementById('inputExample').value.trim();
      const author = document.getElementById('inputAuthor').value.trim();

      if (!teluguWord || !meaningTe || !meaningEn) {
        alert('దయచేసి తప్పనిసరి వివరాలను పూరించండి.');
        return;
      }

      const newWord = {
        id: 'word_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
        teluguWord: teluguWord,
        englishTransliteration: translit,
        partOfSpeech: pos,
        meaningTelugu: meaningTe,
        meaningEnglish: meaningEn,
        exampleSentence: example,
        submittedBy: author,
        createdAt: new Date().toISOString(),
        upvotes: 1, // Author's automatic initial upvote
        downvotes: 0,
        voters: { [currentUserId]: 'up' },
        status: 'pending'
      };

      // Check immediate promotion if threshold is 1
      if (PROMOTION_THRESHOLD <= 1) {
        newWord.status = 'approved';
        newWord.promotedAt = new Date().toISOString();
      }

      words.unshift(newWord);
      saveWords();
      document.getElementById('addWordForm').reset();
      showToast('✨ "' + teluguWord + '" పదం విజయవంతంగా చేర్చబడింది!');
      switchTab('pending');
    }

    function renderWords() {
      const container = document.getElementById('wordsContainer');
      const emptyState = document.getElementById('emptyState');
      const search = document.getElementById('searchInput').value.trim().toLowerCase();
      const pos = document.getElementById('posFilter').value;
      const sortBy = document.getElementById('sortBy').value;

      let filtered = words.filter(w => {
        if (currentTab === 'approved' && w.status !== 'approved') return false;
        if (currentTab === 'pending' && w.status !== 'pending') return false;

        if (pos && w.partOfSpeech !== pos) return false;

        if (selectedLetter && !w.teluguWord.startsWith(selectedLetter)) return false;

        if (search) {
          const matchTe = w.teluguWord.toLowerCase().includes(search);
          const matchTr = (w.englishTransliteration || '').toLowerCase().includes(search);
          const matchMTe = (w.meaningTelugu || '').toLowerCase().includes(search);
          const matchMEn = (w.meaningEnglish || '').toLowerCase().includes(search);
          if (!matchTe && !matchTr && !matchMTe && !matchMEn) return false;
        }

        return true;
      });

      // Sorting
      if (sortBy === 'votes') {
        filtered.sort((a, b) => ((b.upvotes || 0) - (b.downvotes || 0)) - ((a.upvotes || 0) - (a.downvotes || 0)));
      } else if (sortBy === 'newest') {
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else if (sortBy === 'alpha') {
        filtered.sort((a, b) => a.teluguWord.localeCompare(b.teluguWord, 'te'));
      }

      if (filtered.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        return;
      }

      emptyState.style.display = 'none';
      container.innerHTML = filtered.map(w => {
        const netVotes = (w.upvotes || 0) - (w.downvotes || 0);
        const myVote = w.voters ? w.voters[currentUserId] : null;

        return \`
          <div class="word-card">
            <div>
              <div class="card-header">
                <div class="word-title-group">
                  <h3 class="word-heading">\${escapeHtml(w.teluguWord)}</h3>
                  <span class="transliteration">\${escapeHtml(w.englishTransliteration || '')}</span>
                </div>
                <span class="pos-badge">\${escapeHtml(w.partOfSpeech || 'నామవాచకం')}</span>
              </div>

              <div style="margin-bottom: 0.5rem;">
                <span class="status-badge \${w.status === 'approved' ? 'status-approved' : 'status-pending'}">
                  \${w.status === 'approved' ? '🌟 ఆమోదించబడింది' : '⏳ ఓటింగ్ పరిశీలన (' + netVotes + '/' + PROMOTION_THRESHOLD + ')'}
                </span>
              </div>

              <p class="meaning-telugu">📘 \${escapeHtml(w.meaningTelugu)}</p>
              <p class="meaning-english">📖 \${escapeHtml(w.meaningEnglish)}</p>

              \${w.exampleSentence ? \`
                <div class="example-box">
                  <strong>ఉదాహరణ:</strong> \${escapeHtml(w.exampleSentence)}
                </div>
              \` : ''}
            </div>

            <div class="card-footer">
              <span>సమర్పణ: <strong>\${escapeHtml(w.submittedBy || 'అజ్ఞాత')}</strong></span>

              <div class="vote-group">
                <button class="vote-btn \${myVote === 'up' ? 'active-up' : ''}" onclick="handleVote('\${w.id}', 'up')" title="సహాయకరమైనది / అంగీకారం">
                  ▲ \${w.upvotes || 0}
                </button>
                <button class="vote-btn \${myVote === 'down' ? 'active-down' : ''}" onclick="handleVote('\${w.id}', 'down')" title="సవరణ అవసరం">
                  ▼ \${w.downvotes || 0}
                </button>
              </div>
            </div>
          </div>
        \`;
      }).join('');
    }

    function escapeHtml(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function exportDataJson() {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(words, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", "telugu_dictionary_words.json");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    }

    function importDataJson(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target.result);
          if (Array.isArray(imported)) {
            words = imported;
            saveWords();
            renderWords();
            showToast('✅ డేటా విజయవంతంగా దిగుమతి చేయబడింది!');
          }
        } catch (err) {
          alert('చెల్లని JSON ఫైల్.');
        }
      };
      reader.readAsText(file);
    }

    // Initialize on page load
    initAlphabetBar();
    initKeypad();
    updateStats();
    renderWords();
  </script>
</body>
</html>`;
}
