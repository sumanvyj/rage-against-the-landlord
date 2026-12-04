import type { Messages } from './en.ts';

// AI translation (Spanish), pending review by a native speaker.
export const es: Messages = {
  meta: {
    documentTitle: 'Rage Against the Landlord',
  },
  language: {
    label: 'Idioma',
  },
  layout: {
    brandTag: 'San Francisco',
    methodologyLink: 'Cómo investigamos la ley',
    disclaimer:
      'Rage Against the Landlord ofrece información legal con ayuda de inteligencia artificial (IA), no asesoría legal ni representación legal. Las leyes cambian; verifique la información con las fuentes enlazadas o con un consejero de inquilinos.',
    disclaimerChecked: (date: string) => `Fuentes verificadas el ${date}.`,
  },
  content: {
    draft:
      'Borrador: una persona todavía no ha verificado las fuentes de esta guía. Confírmelo con las fuentes enlazadas antes de confiar en ella.',
    englishOnly:
      'Por ahora, esta información legal solo está disponible en inglés. Solo mostramos traducciones después de que una persona las haya revisado.',
    unreviewed:
      'Traducción automática, todavía sin revisar. Consulte la versión en inglés.',
  },
  jurisdiction: {
    SF: 'Ley de San Francisco',
    CA: 'Ley de California',
  },
  categories: {
    deposits: 'Depósitos',
    rent: 'Renta',
    repairs: 'Reparaciones',
    'housing-services': 'Servicios de vivienda',
    privacy: 'Privacidad y entrada a su vivienda',
    harassment: 'Acoso y cierres de acceso',
  },
  discovery: {
    draftBadge: 'Borrador',
    comingSoonTitle: 'Próximamente',
    comingSoon:
      'Estamos verificando nuestras primeras guías con la ley. Vuelva pronto.',
    heroLine1: 'Conozca sus derechos.',
    heroLine2: 'Hágalos valer.',
    tagline: 'Su propietario tiene abogados. Usted nos tiene a nosotros.',
    searchLabel: '¿Qué está haciendo su propietario?',
    searchPlaceholder:
      'p. ej., se quedó con mi depósito, me quitó el estacionamiento',
    categoriesLabel: 'Categorías',
    issueCount: (n: number) => (n === 1 ? '1 problema' : `${n} problemas`),
    featuredTitle: 'Derechos que quizás no sabe que tiene',
    matchingTitle: (n: number) =>
      n === 1 ? '1 problema que coincide' : `${n} problemas que coinciden`,
    allTitle: 'Todos los problemas',
    empty: 'Todavía no hay resultados para esa búsqueda.',
    clearSearch: 'Borrar búsqueda',
    urgentBadge: 'Urgente',
  },
  detail: {
    back: '← Todos los problemas',
    urgentTitle: 'Obtenga ayuda ahora',
    urgentText:
      'Esto puede avanzar rápido. Comuníquese hoy mismo con un servicio de ayuda legal calificado antes de hacer cualquier otra cosa.',
    buildTitle: 'Arme su caso.',
    buildText:
      'Responda algunas preguntas y prepararemos sus próximos pasos y una carta para su propietario.',
    buildButton: 'Arme su caso',
    eligibilityTitle: 'Cuándo puede aplicarse',
    exceptionsTitle: 'Excepciones',
    stepsTitle: 'Lo que puede hacer',
    evidenceTitle: 'Pruebas que debe guardar',
    helpTitle: 'Dónde obtener ayuda',
    lawTitle: 'La ley',
    checked: (date: string) => `verificado el ${date}`,
  },
  intake: {
    back: '← Volver al problema',
    title: 'Arme su caso.',
    privacy:
      'Sus respuestas se quedan en este dispositivo y nunca se envían a ningún lugar. Puede borrarlas al final de esta página.',
    required: '(obligatorio)',
    fieldRequired: 'Esta respuesta es obligatoria.',
    yes: 'Sí',
    no: 'No',
    unsure: 'No estoy seguro/a',
    choose: 'Elija…',
    formError:
      'Por favor, responda las preguntas obligatorias marcadas arriba.',
    submit: 'Obtener mi plan de acción',
  },
  plan: {
    back: '← Editar respuestas',
    title: 'Su plan de acción',
    applicability: {
      'potentially-applicable':
        'Es posible que esta protección se aplique a usted',
      'exception-identified': 'Es posible que se aplique una excepción',
      'needs-more-information': 'Necesitamos más información',
      'seek-legal-help': 'Obtenga ayuda legal ahora',
    },
    stepsTitle: 'Próximos pasos',
    evidenceTitle: 'Pruebas que debe reunir',
    letterTitle: 'Su carta',
    letterHelp:
      'Antes de enviarla, cambie todo lo que esté entre [corchetes]. Sus cambios no se guardan.',
    letterLabel: 'Carta para su propietario',
    letterEnglishNote:
      'La carta está en inglés porque los propietarios, los tribunales y la Junta de Rentas (Rent Board) trabajan en inglés.',
    translationTitle: 'Qué dice esta carta',
    translationNote:
      'Una traducción para ayudarle a entender la carta. Envíe la versión en inglés. Los cambios que haga arriba no aparecen aquí.',
    copyLetter: 'Copiar carta',
    copied: 'Copiado.',
    copyLetterFailed:
      'No se pudo copiar automáticamente. La carta está seleccionada: presione Ctrl+C (Cmd+C en Mac).',
    helpTitle: 'Dónde obtener ayuda',
    lawTitle: 'La ley',
    copyPlan: 'Copiar plan de acción',
    editAnswers: 'Editar respuestas',
    startOver: 'Empezar de nuevo',
    planCopied: 'Plan de acción copiado.',
    copyPlanFailed:
      'No se pudo copiar automáticamente. Seleccione el texto de esta página y cópielo.',
    textHeading: (title: string) => `PLAN DE ACCIÓN: ${title}`,
    textSteps: 'PRÓXIMOS PASOS',
    textEvidence: 'PRUEBAS QUE DEBE REUNIR',
    textHelp: 'DÓNDE OBTENER AYUDA',
    textSources: 'FUENTES',
    textLetter: 'CARTA',
  },
  engine: {
    urgent:
      'Es posible que esta situación necesite ayuda legal calificada de inmediato. Comuníquese con uno de los recursos de abajo lo antes posible.',
    noMatch:
      'Según sus respuestas, no pudimos confirmar que esta protección se aplique. Un consejero de inquilinos puede ayudarle a revisar su situación.',
    missingInfo: (labels: string[]) =>
      `Necesitamos más información para saber si esta protección se aplica. Por favor, responda: ${labels.join('; ')}.`,
  },
  saved: {
    openPlan: 'Abrir mi plan',
    addToCalendar: 'Agregar la fecha límite al calendario',
    unconfirmed:
      'Aún no está confirmado: complete sus respuestas para verificarlo.',
    myCases: 'Sus casos',
    addCase: 'Agregar otro caso',
    deleteCase: 'Borrar este caso',
    confirmCase:
      '¿Borrar este caso? Sus otros casos se conservan. No se puede deshacer.',
    ask: '¿Va a volver más tarde? Guarde su plan, salvo que comparta este dispositivo.',
    notNow: 'Ahora no',
    saved: 'Guardado en este dispositivo.',
    label: 'Sus respuestas guardadas',
    tab: 'Sus respuestas se conservan en esta pestaña, aunque actualice la página. Guárdelas para volver más tarde, pero no en un dispositivo compartido.',
    device:
      'Sus respuestas están guardadas en este dispositivo. Cualquier persona que lo use puede abrirlas. Safari puede borrarlas después de una semana sin visitar el sitio.',
    blocked:
      'Su navegador no permite guardar sus respuestas. Se borrarán si actualiza la página.',
    keep: 'Guardar en este dispositivo',
    delete: 'Borrar todo',
    confirm: '¿Borrar todos sus casos y respuestas? No se puede deshacer.',
    deleted: 'Borradas. Este sitio no tiene ninguna de sus respuestas.',
    deleteFailed:
      'Su navegador impidió borrarlas. Borre los datos de este sitio en la configuración del navegador.',
  },
  reader: {
    complaintPlaceholder:
      'Cuéntenos todo en inglés. Por ejemplo: I moved out October 15 and they still have my $2,400 deposit. There was mold too.',
    englishOnly:
      'Por ahora solo podemos leer descripciones y cartas escritas en inglés.',
    addLetterPhoto: 'Agregar una foto de una carta',
    unreadablePhoto:
      'No pudimos leer esa foto. Inténtelo de nuevo, más cerca y con más luz.',
    readFailed: 'No pudimos leer esa foto. Inténtelo de nuevo con más luz.',
    reading: (percent: number) => `Leyendo… ${percent}%`,
    privacy: 'Nada de lo que escriba o agregue sale de este dispositivo.',
    unsorted:
      'Todavía no sabemos de qué se trata. Agregue más detalles o elija abajo.',
    noGuide: 'Todavía no hay una guía para esto.',
    counselorLink: 'Hable con un consejero de la Junta de Rentas',
    orSearch: 'O busque entre todos los problemas',
    photoTitle: '¿Recibió una carta de su propietario?',
    photoText:
      'Tome una foto y completaremos lo que dice. Se lee en este dispositivo y nunca se sube a internet.',
    addPhoto: 'Agregar una foto',
    noAnswersFound: 'No encontramos respuestas en esa foto. Complételas abajo.',
    fromLetterTitle: 'De su carta. ¿Es correcto?',
    missing: 'falta',
    changeAnswer: 'Cambiar una respuesta',
    questionsLeft: (n: number) =>
      n === 1 ? 'Solo queda 1 pregunta' : `Solo quedan ${n} preguntas`,
  },
  timeline: {
    late: (n: number) =>
      `Su propietario lleva ${n === 1 ? '1 día' : `${n} días`} de retraso.`,
    passed: (n: number) =>
      `El plazo venció hace ${n === 1 ? '1 día' : `${n} días`}.`,
    dueToday: 'Hoy vence el plazo de su propietario.',
    left: (n: number) =>
      `A su propietario le ${n === 1 ? 'queda 1 día' : `quedan ${n} días`}.`,
    today: 'Hoy',
  },
  notFound: {
    title: 'No se encontró.',
    text: 'No pudimos encontrar esa página o ese problema.',
    link: 'Ver todos los problemas',
  },
};
