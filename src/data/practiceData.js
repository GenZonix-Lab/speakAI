export const CONVERSATION_SCENARIOS = [
  {
    id: 'standup',
    title: 'Daily Engineering & Product Standup',
    personaName: 'Mateo AI',
    personaRole: 'Principal Product Lead',
    description: 'Practice concise status updates, blockers, and cross-functional alignment.',
    initialPrompt:
      '¡Hola! Welcome to the morning sync. Could you walk us through your top priority for today and whether anything is blocking your release?',
    initialTranslation:
      'Hi! Welcome to the morning sync. Could you walk us through your top priority for today and whether anything is blocking your release?',
    sampleUserResponses: [
      {
        text: 'Buenos días. Hoy estoy finalizando la integración de pagos y no tengo bloqueos críticos.',
        translation: 'Good morning. Today I am finalizing the payment integration and I have no critical blockers.',
        aiReply:
          'Excelente claridad. ¿Cómo va la cobertura de pruebas automatizadas antes del despliegue de esta tarde?',
        aiTranslation:
          'Excellent clarity. How is the automated test coverage looking before this afternoon’s deployment?',
        feedback: {
          fluency: 92,
          grammar: 95,
          vocabulary: 88,
          tip: 'Natural phrasing! You could also say "sin bloqueos importantes" for variety.',
        },
      },
      {
        text: 'Necesito coordinar con el equipo de diseño para aprobar los últimos cambios de la interfaz.',
        translation: 'I need to coordinate with the design team to approve the latest interface changes.',
        aiReply:
          'Perfecto, puedo agendar una revisión rápida de diez minutos justo después de esta reunión.',
        aiTranslation:
          'Perfect, I can schedule a quick ten-minute review right after this meeting.',
        feedback: {
          fluency: 89,
          grammar: 91,
          vocabulary: 90,
          tip: 'Great use of "coordinar con". Keep your pacing steady on "últimos cambios".',
        },
      },
    ],
  },
  {
    id: 'interview',
    title: 'Global Behavioral Interview',
    personaName: 'Claire AI',
    personaRole: 'Director of Talent',
    description: 'Answer STAR-method leadership and conflict resolution questions.',
    initialPrompt:
      'Tell me about a time you had to align stakeholders with competing priorities under a tight deadline.',
    initialTranslation:
      'Tell me about a time you had to align stakeholders with competing priorities under a tight deadline.',
    sampleUserResponses: [
      {
        text: 'En mi último proyecto, organicé una matriz de impacto para priorizar las entregas críticas en dos días.',
        translation: 'In my last project, I organized an impact matrix to prioritize critical deliverables in two days.',
        aiReply:
          'Muy buen enfoque estructurado. ¿Cuál fue el resultado medible después de implementar esa matriz?',
        aiTranslation:
          'Very good structured approach. What was the measurable outcome after implementing that matrix?',
        feedback: {
          fluency: 94,
          grammar: 93,
          vocabulary: 92,
          tip: 'Strong executive vocabulary ("matriz de impacto", "entregas críticas").',
        },
      },
    ],
  },
  {
    id: 'travel',
    title: 'Hotel & Logistics Concierge',
    personaName: 'Lucía AI',
    personaRole: 'Hospitality Specialist',
    description: 'Handle check-in upgrades, late checkout, and local transit requests.',
    initialPrompt:
      'Buenas tardes, bienvenido al Hotel Mirador. ¿En qué puedo ayudarle con su reserva hoy?',
    initialTranslation:
      'Good afternoon, welcome to Hotel Mirador. How can I assist you with your reservation today?',
    sampleUserResponses: [
      {
        text: 'Hola, tengo una reserva a nombre de Elena y quisiera saber si es posible un check-out tardío.',
        translation: 'Hello, I have a reservation under Elena and would like to know if late checkout is possible.',
        aiReply:
          'Con mucho gusto. Podemos extender su salida hasta las dos de la tarde sin costo adicional.',
        aiTranslation:
          'With pleasure. We can extend your checkout until 2:00 PM at no extra charge.',
        feedback: {
          fluency: 90,
          grammar: 94,
          vocabulary: 86,
          tip: 'Polite and accurate! "Salida tardía" is also widely understood.',
        },
      },
    ],
  },
];

export const PRONUNCIATION_DRILLS = {
  words: [
    {
      id: 'w-1',
      text: 'Desarrollo',
      ipa: '/de.saˈro.ʝo/',
      meaning: 'Development',
      languageCode: 'es',
      phonemeSupported: true,
      provider: 'Azure Neural Speech (es-ES)',
      phonemes: [
        { symbol: 'd', score: 96, status: 'good' },
        { symbol: 'e', score: 94, status: 'good' },
        { symbol: 's', score: 91, status: 'good' },
        { symbol: 'a', score: 95, status: 'good' },
        { symbol: 'r', score: 74, status: 'warn', note: 'Hold trill slightly longer' },
        { symbol: 'o', score: 92, status: 'good' },
        { symbol: 'ʝ', score: 86, status: 'good' },
        { symbol: 'o', score: 90, status: 'good' },
      ],
    },
    {
      id: 'w-2',
      text: 'Estrategia',
      ipa: '/es.tɾaˈte.xja/',
      meaning: 'Strategy',
      languageCode: 'es',
      phonemeSupported: true,
      provider: 'Azure Neural Speech (es-ES)',
      phonemes: [
        { symbol: 'e', score: 95, status: 'good' },
        { symbol: 's', score: 93, status: 'good' },
        { symbol: 't', score: 94, status: 'good' },
        { symbol: 'ɾ', score: 82, status: 'good' },
        { symbol: 'a', score: 96, status: 'good' },
        { symbol: 't', score: 92, status: 'good' },
        { symbol: 'e', score: 91, status: 'good' },
        { symbol: 'x', score: 69, status: 'warn', note: 'Soften velar fricative /x/' },
        { symbol: 'j', score: 88, status: 'good' },
        { symbol: 'a', score: 94, status: 'good' },
      ],
    },
    {
      id: 'w-3',
      text: '협업 (Collaboration)',
      ipa: '/hjʌp̚.ʌp̚/',
      meaning: 'Collaboration',
      languageCode: 'ko',
      phonemeSupported: false,
      provider: 'Standard Audio Scoring Only',
      phonemes: [],
    },
  ],
  sentences: [
    {
      id: 's-1',
      text: 'Necesitamos alinear los objetivos del trimestre antes del viernes.',
      ipa: '/ne.θe.siˈta.mos a.li.neˈaɾ los ob.xeˈti.βos/',
      meaning: 'We need to align the quarterly objectives before Friday.',
      languageCode: 'es',
      phonemeSupported: true,
      provider: 'Azure Neural Speech (es-ES)',
      phonemes: [
        { symbol: 'n', score: 94, status: 'good' },
        { symbol: 'e', score: 92, status: 'good' },
        { symbol: 's', score: 89, status: 'good' },
        { symbol: 'ɾ', score: 76, status: 'warn', note: 'Keep tap crisp in "alinear"' },
        { symbol: 'x', score: 78, status: 'warn', note: 'Clear /x/ in "objetivos"' },
        { symbol: 'β', score: 85, status: 'good' },
      ],
    },
    {
      id: 's-2',
      text: 'La presentación ejecutiva comienza en diez minutos.',
      ipa: '/la pɾe.sen.taˈθjon e.xe.kuˈti.βa/',
      meaning: 'The executive presentation starts in ten minutes.',
      languageCode: 'es',
      phonemeSupported: true,
      provider: 'Azure Neural Speech (es-ES)',
      phonemes: [
        { symbol: 'p', score: 96, status: 'good' },
        { symbol: 'ɾ', score: 88, status: 'good' },
        { symbol: 's', score: 92, status: 'good' },
        { symbol: 'x', score: 81, status: 'good' },
        { symbol: 'β', score: 89, status: 'good' },
      ],
    },
  ],
};

export const INITIAL_PRACTICE_HISTORY = [
  {
    id: 'ph-1',
    phrase: 'Desarrollo',
    type: 'Word',
    score: 89,
    accuracy: 91,
    fluency: 87,
    timestamp: 'Today, 10:15 AM',
    phonemeSupported: true,
  },
  {
    id: 'ph-2',
    phrase: 'Necesitamos alinear los objetivos del trimestre antes del viernes.',
    type: 'Sentence',
    score: 84,
    accuracy: 86,
    fluency: 82,
    timestamp: 'Yesterday, 6:40 PM',
    phonemeSupported: true,
  },
  {
    id: 'ph-3',
    phrase: 'Estrategia',
    type: 'Word',
    score: 92,
    accuracy: 94,
    fluency: 90,
    timestamp: '2 days ago',
    phonemeSupported: true,
  },
];

export const PRO_SIMULATOR_SCENARIOS = [
  {
    id: 'exec-brief',
    title: 'Executive Roadmap Alignment',
    audience: 'C-Suite & VP Engineering',
    category: 'Executive Briefing',
    difficulty: 'B2',
    duration: '10 min',
    context:
      'Your Q3 platform migration is delayed by 2 weeks due to third-party API rate limits. Present the mitigation plan calmly and protect stakeholder confidence.',
    talkingPoints: [
      'State the 2-week variance clearly in the opening sentence',
      'Explain root cause without blaming external partners',
      'Present the parallel caching workaround and new target date',
      'Ask for sign-off on QA resource reallocation',
    ],
    samplePrompts: [
      'What is the net impact on our enterprise launch date, and what are we doing this week to de-risk it?',
    ],
  },
  {
    id: 'salary-neg',
    title: 'Compensation & Role Scope Negotiation',
    audience: 'Hiring Manager / HR Partner',
    category: 'Job Seeker',
    difficulty: 'B2',
    duration: '12 min',
    context:
      'You received a strong offer, but the base salary is 10% below market benchmark for your bilingual product leadership experience.',
    talkingPoints: [
      'Express genuine enthusiasm for the team and mission first',
      'Anchor on market data and measurable past impact',
      'Propose a collaborative package (base + signing bonus or 6-month review)',
    ],
    samplePrompts: [
      'We are thrilled to extend this offer. How are you feeling about the compensation package we shared?',
    ],
  },
  {
    id: 'client-escalation',
    title: 'Enterprise Client Escalation',
    audience: 'Global Account Director',
    category: 'Client Success',
    difficulty: 'C1',
    duration: '15 min',
    context:
      'A key European client experienced intermittent latency during their onboarding workshop. Rebuild trust and outline immediate SLA safeguards.',
    talkingPoints: [
      'Acknowledge frustration with empathy and ownership',
      'Share verified latency telemetry and fix timeline',
      'Offer dedicated engineering support for their next session',
    ],
    samplePrompts: [
      'Our leadership team was watching that workshop live. How can we be sure this will not happen again?',
    ],
  },
];
