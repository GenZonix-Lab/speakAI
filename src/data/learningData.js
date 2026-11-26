export const CLASSROOM_MODULES = [
  {
    id: 'cls-1',
    unit: 'Unit 4 · Business Fluency',
    title: 'Executive Updates & Project Timelines',
    duration: '15 min',
    level: 'B1',
    progress: 68,
    tutorNote: 'Focus on pairing temporal connectors ("antes de que", "cuando") with the subjunctive when referring to future milestones.',
    steps: [
      {
        id: 'st-1',
        title: 'Key Connector Patterns',
        explanation:
          'When a timeline milestone has not happened yet, Spanish uses the present subjunctive after "cuando", "en cuanto", and "hasta que".',
        example: 'Cuando terminemos la auditoría, lanzaremos la versión beta.',
        translation: 'When we finish the audit, we will launch the beta version.',
      },
      {
        id: 'st-2',
        title: 'Status Reporting Verbs',
        explanation:
          'Use "avanzar con" (make progress on), "retrasarse" (be delayed), and "desbloquear" (unblock) for crisp standup updates.',
        example: 'Hemos avanzado con el diseño, pero necesitamos desbloquear el acceso.',
        translation: 'We have made progress on the design, but we need to unblock access.',
      },
      {
        id: 'st-3',
        title: 'Mini Checkpoint',
        question: 'Choose the natural sentence for a future launch milestone:',
        options: [
          'En cuanto recibamos la aprobación, enviaremos el contrato.',
          'En cuanto recibimos la aprobación, enviaremos el contrato.',
          'En cuanto recibir la aprobación, enviaremos el contrato.',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'cls-2',
    unit: 'Unit 5 · Persuasion & Diplomacy',
    title: 'Disagreeing Constructively in Meetings',
    duration: '18 min',
    level: 'B2',
    progress: 25,
    tutorNote: 'Softening phrases ("Entiendo tu punto, sin embargo...") keep cross-cultural discussions collaborative.',
    steps: [
      {
        id: 'st-2-1',
        title: 'Softening & Reframing',
        explanation:
          'Avoid abrupt "No estoy de acuerdo". Instead, validate the premise first and pivot with "desde otra perspectiva".',
        example: 'Valoro esa propuesta; desde otra perspectiva, podríamos reducir el riesgo.',
        translation: 'I value that proposal; from another perspective, we could reduce the risk.',
      },
    ],
  },
];

export const VOCABULARY_CARDS = [
  {
    id: 'v-1',
    term: 'El presupuesto',
    phonetic: '/el pɾe.suˈpwes.to/',
    translation: 'The budget',
    example: 'Debemos aprobar el presupuesto antes del cierre trimestral.',
    category: 'Business',
    mastery: 'Mastered',
  },
  {
    id: 'v-2',
    term: 'Desbloquear',
    phonetic: '/des.βlo.keˈaɾ/',
    translation: 'To unblock / unlock',
    example: 'Esta reunión es para desbloquear la entrega del viernes.',
    category: 'Engineering',
    mastery: 'Learning',
  },
  {
    id: 'v-3',
    term: 'El plazo de entrega',
    phonetic: '/el ˈpla.θo ðe enˈtɾe.ɣa/',
    translation: 'The delivery deadline',
    example: 'Cumplimos con el plazo de entrega sin comprometer la calidad.',
    category: 'Project Management',
    mastery: 'Learning',
  },
  {
    id: 'v-4',
    term: 'Rentabilidad',
    phonetic: '/ren.ta.βi.liˈðað/',
    translation: 'Profitability / ROI',
    example: 'El nuevo flujo de incorporación mejoró la rentabilidad.',
    category: 'Finance',
    mastery: 'New',
  },
  {
    id: 'v-5',
    term: 'Alinear expectativas',
    phonetic: '/a.li.neˈaɾ eks.pek.taˈti.βas/',
    translation: 'To align expectations',
    example: 'Conviene alinear expectativas con el cliente desde el primer día.',
    category: 'Leadership',
    mastery: 'New',
  },
];

export const GRAMMAR_TOPICS = [
  {
    id: 'g-1',
    title: 'Por vs. Para in Professional Contexts',
    level: 'B1',
    summary: 'Distinguish cause, exchange, and duration (por) from purpose, recipient, and deadline (para).',
    rules: [
      { label: 'Para → Deadline', example: 'El informe es para el jueves.', note: 'Due by Thursday' },
      { label: 'Para → Recipient / Goal', example: 'Preparamos esta demo para el comité.', note: 'Intended for the committee' },
      { label: 'Por → Cause / Reason', example: 'Gracias por su flexibilidad.', note: 'Because of your flexibility' },
      { label: 'Por → Duration / Channel', example: 'Hablamos por videollamada durante veinte minutos.', note: 'Via video call' },
    ],
    quiz: {
      prompt: 'Necesitamos terminar la propuesta ___ el lunes por la mañana.',
      options: ['por', 'para'],
      correctIndex: 1,
      explanation: 'Use "para" to indicate a specific deadline (by Monday morning).',
    },
  },
  {
    id: 'g-2',
    title: 'Conditional Politeness (Quisiera / Podría)',
    level: 'B1',
    summary: 'Elevate requests in interviews, client calls, and executive emails.',
    rules: [
      { label: 'Podría + infinitive', example: '¿Podría compartir los resultados del Q2?', note: 'Could you share the Q2 results?' },
      { label: 'Me gustaría + infinitive', example: 'Me gustaría proponer una alternativa.', note: 'I would like to propose an alternative.' },
    ],
    quiz: {
      prompt: '¿___ enviarme la agenda actualizada antes de la sesión?',
      options: ['Podría', 'Puede tú'],
      correctIndex: 0,
      explanation: '"Podría" provides polite formal distance appropriate for professional settings.',
    },
  },
];

export const LISTENING_EXERCISES = [
  {
    id: 'l-1',
    title: 'Quarterly Product Sync — Madrid Team',
    level: 'B1',
    durationSec: 48,
    accent: 'Castilian & Latin American',
    transcript:
      'Buenos días equipo. Hoy revisaremos las métricas de retención del último trimestre. Notamos un incremento del dieciocho por ciento en usuarios activos diarios gracias a la nueva sala de conversación con inteligencia artificial. Nuestro siguiente paso es optimizar la latencia de audio para conexiones móviles.',
    question: 'What drove the 18% increase in daily active users?',
    options: [
      'A seasonal discount campaign',
      'The new AI conversation room',
      'Expanding into three new countries',
    ],
    correctIndex: 1,
  },
  {
    id: 'l-2',
    title: 'Customer Discovery Interview Clip',
    level: 'B2',
    durationSec: 62,
    accent: 'Mexico City',
    transcript:
      'Lo que más valoro de la plataforma es poder practicar presentaciones reales antes de hablar con inversionistas. El resumen de pronunciación me ayuda a corregir palabras técnicas sin sentir presión.',
    question: 'Why does the speaker value the platform?',
    options: [
      'To practice investor presentations and technical pronunciation without pressure',
      'To translate legal contracts automatically',
      'To book international flights',
    ],
    correctIndex: 0,
  },
];

export const READING_ARTICLES = [
  {
    id: 'r-1',
    title: 'La comunicación intercultural en equipos remotos',
    level: 'B1',
    readTime: '4 min read',
    paragraphs: [
      'En las empresas globales actuales, colaborar entre zonas horarias requiere más que dominar el vocabulario técnico. La claridad y la empatía cultural determinan la velocidad con la que un equipo toma decisiones.',
      'Estudios recientes muestran que los equipos bilingües que establecen acuerdos explícitos de comunicación reducen los malentendidos en un cuarenta por ciento.',
    ],
    glossary: [
      { word: 'zonas horarias', meaning: 'time zones' },
      { word: 'acuerdos explícitos', meaning: 'explicit agreements' },
      { word: 'malentendidos', meaning: 'misunderstandings' },
    ],
    question: 'According to the article, what reduces misunderstandings by 40%?',
    options: [
      'Working in the same office',
      'Establishing explicit communication agreements',
      'Replacing meetings with spreadsheets',
    ],
    correctIndex: 1,
  },
];

export const WRITING_PROMPTS = [
  {
    id: 'w-prompt-1',
    title: 'Follow-Up Email After a Client Demo',
    level: 'B1',
    goal: 'Write 3–5 sentences thanking the client, summarizing one key benefit, and proposing a next step.',
    starterText:
      'Estimada Sofía, muchas gracias por su tiempo en la demostración de hoy. Como comentamos, Genzonix SpeakAI puede ayudar a su equipo a mejorar la fluidez en reuniones internacionales. ¿Le parece bien si coordinamos una prueba piloto para el próximo martes?',
  },
  {
    id: 'w-prompt-2',
    title: 'Concise Project Status Update',
    level: 'B2',
    goal: 'Summarize progress, one risk, and mitigation in a Slack/Teams style update.',
    starterText:
      'Actualización semanal: Completamos el 80% de la integración de voz. Riesgo menor: latencia en redes 3G. Mitigación: compresión adaptativa lista para pruebas mañana.',
  },
];
