import type { Messages } from './en.ts';

// AI translation (Filipino), pending review by a native speaker.
export const fil: Messages = {
  meta: {
    documentTitle: 'Rage Against the Landlord',
  },
  language: {
    label: 'Wika',
  },
  layout: {
    brandTag: 'San Francisco',
    methodologyLink: 'Paano namin sinasaliksik ang batas',
    disclaimer:
      'Ang Rage Against the Landlord ay nagbibigay ng legal na impormasyon sa tulong ng AI. Hindi ito legal na payo o legal na representasyon. Nagbabago ang mga batas; tiyakin ito sa mga naka-link na sanggunian o sa isang tenant counselor.',
    disclaimerChecked: (date: string) =>
      `Sinuri ang mga sanggunian noong ${date}.`,
  },
  content: {
    draft:
      'Draft: Hindi pa nasusuri ng isang tao ang mga sanggunian ng gabay na ito. Tingnan muna ang mga naka-link na sanggunian bago umasa rito.',
    englishOnly:
      'Sa ngayon, available lamang sa Ingles ang legal na impormasyong ito. Nagpapakita lamang kami ng mga pagsasalin pagkatapos itong suriin ng isang tao.',
    unreviewed:
      'Awtomatikong pagsasalin, hindi pa nasusuri. Tingnan ang bersyong Ingles.',
  },
  jurisdiction: {
    SF: 'Batas ng San Francisco',
    CA: 'Batas ng California',
  },
  categories: {
    deposits: 'Deposito',
    rent: 'Upa',
    repairs: 'Pagkukumpuni',
    'housing-services': 'Mga serbisyo sa pabahay',
    privacy: 'Privacy at pagpasok sa tirahan',
    harassment: 'Panliligalig at lockout',
  },
  discovery: {
    draftBadge: 'Draft',
    comingSoonTitle: 'Malapit na',
    comingSoon:
      'Sinusuri pa namin ang aming mga unang gabay batay sa batas. Bumalik kayo sa lalong madaling panahon.',
    heroLine1: 'Alamin ang inyong mga karapatan.',
    heroLine2: 'Ipaglaban ang mga ito.',
    tagline: 'May mga abogado ang landlord ninyo. Kami ang kakampi ninyo.',
    searchLabel: 'Ano ang ginagawa ng landlord ninyo?',
    searchPlaceholder:
      'hal. hindi ibinalik ang deposito ko, inalis ang parking',
    categoriesLabel: 'Mga kategorya',
    issueCount: (n: number) => `${n} isyu`,
    featuredTitle: 'Mga karapatang maaaring hindi ninyo alam na mayroon kayo',
    matchingTitle: (n: number) => `${n} tugmang isyu`,
    allTitle: 'Lahat ng isyu',
    empty: 'Wala pang tumutugma diyan.',
    clearSearch: 'I-clear ang paghahanap',
    urgentBadge: 'Apurahan',
  },
  detail: {
    back: '← Lahat ng isyu',
    urgentTitle: 'Humingi ng tulong ngayon',
    urgentText:
      'Maaaring mabilis ang takbo nito. Makipag-ugnayan ngayong araw sa kwalipikadong legal na tulong bago gumawa ng anupamang bagay.',
    buildTitle: 'Buuin ang inyong kaso.',
    buildText:
      'Sagutin ang ilang tanong at ihahanda namin ang inyong mga susunod na hakbang at isang sulat para sa inyong landlord.',
    buildButton: 'Buuin ang inyong kaso',
    eligibilityTitle: 'Kailan ito maaaring naaangkop',
    exceptionsTitle: 'Mga eksepsiyon',
    stepsTitle: 'Ang maaari ninyong gawin',
    evidenceTitle: 'Ebidensiyang dapat itago',
    helpTitle: 'Saan hihingi ng tulong',
    lawTitle: 'Ang batas',
    checked: (date: string) => `sinuri noong ${date}`,
  },
  intake: {
    back: '← Bumalik sa isyu',
    title: 'Buuin ang inyong kaso.',
    privacy:
      'Mananatili sa device na ito ang inyong mga sagot at hindi kailanman ipinapadala kahit saan. Maaari ninyong burahin ang mga ito sa ibaba ng page na ito.',
    required: '(kailangan)',
    fieldRequired: 'Kailangan ito.',
    yes: 'Oo',
    no: 'Hindi',
    unsure: 'Hindi sigurado',
    choose: 'Pumili…',
    formError: 'Pakisagot ang mga kailangang tanong na may marka sa itaas.',
    submit: 'Kunin ang aking plano ng aksyon',
  },
  plan: {
    back: '← I-edit ang mga sagot',
    title: 'Ang inyong plano ng aksyon',
    applicability: {
      'potentially-applicable':
        'Maaaring naaangkop sa inyo ang proteksyong ito',
      'exception-identified': 'Maaaring may naaangkop na eksepsiyon',
      'needs-more-information': 'Kailangan namin ng karagdagang impormasyon',
      'seek-legal-help': 'Humingi agad ng legal na tulong',
    },
    stepsTitle: 'Mga susunod na hakbang',
    evidenceTitle: 'Ebidensiyang dapat kolektahin',
    letterTitle: 'Ang inyong sulat',
    letterHelp:
      'Bago ipadala, i-edit ang lahat ng nasa [bracket]. Hindi sine-save ang inyong mga pagbabago.',
    letterLabel: 'Sulat para sa inyong landlord',
    letterEnglishNote:
      'Nasa Ingles ang sulat dahil Ingles ang ginagamit ng mga landlord, ng mga korte at ng Rent Board.',
    translationTitle: 'Ang sinasabi ng sulat na ito',
    translationNote:
      'Isang pagsasalin para matulungan kayong maunawaan ang sulat. Ang bersyong Ingles ang ipadala. Hindi makikita rito ang mga pagbabagong ginawa ninyo sa itaas.',
    copyLetter: 'Kopyahin ang sulat',
    copied: 'Nakopya na.',
    copyLetterFailed:
      'Hindi ito awtomatikong makopya. Naka-select na ang sulat: pindutin ang Ctrl+C (Cmd+C sa Mac).',
    helpTitle: 'Saan hihingi ng tulong',
    lawTitle: 'Ang batas',
    copyPlan: 'Kopyahin ang plano ng aksyon',
    editAnswers: 'I-edit ang mga sagot',
    startOver: 'Magsimulang muli',
    planCopied: 'Nakopya na ang plano ng aksyon.',
    copyPlanFailed:
      'Hindi ito awtomatikong makopya. Piliin ang teksto sa page na ito at kopyahin ito.',
    textHeading: (title: string) => `PLANO NG AKSYON: ${title}`,
    textSteps: 'MGA SUSUNOD NA HAKBANG',
    textEvidence: 'EBIDENSIYANG DAPAT KOLEKTAHIN',
    textHelp: 'SAAN HIHINGI NG TULONG',
    textSources: 'MGA SANGGUNIAN',
    textLetter: 'SULAT',
  },
  engine: {
    urgent:
      'Maaaring kailanganin ng sitwasyong ito ang kwalipikadong legal na tulong kaagad. Makipag-ugnayan sa isa sa mga mapagkukunan ng tulong sa ibaba sa lalong madaling panahon.',
    noMatch:
      'Batay sa inyong mga sagot, hindi namin makumpirma na naaangkop ang proteksyong ito. Matutulungan kayo ng isang tenant counselor na suriin ang inyong sitwasyon.',
    missingInfo: (labels: string[]) =>
      `Kailangan namin ng karagdagang impormasyon para malaman kung naaangkop ang proteksyong ito. Pakisagot: ${labels.join('; ')}.`,
  },
  saved: {
    openPlan: 'Buksan ang aking plano',
    addToCalendar: 'Idagdag ang deadline sa kalendaryo',
    unconfirmed:
      'Hindi pa kumpirmado: tapusin ang inyong mga sagot para masuri.',
    myCases: 'Ang inyong mga kaso',
    addCase: 'Magdagdag ng isa pang kaso',
    deleteCase: 'Burahin ang kasong ito',
    confirmCase:
      'Burahin ang kasong ito? Mananatili ang iba ninyong kaso. Hindi na ito maibabalik.',
    ask: 'Babalik ba kayo? I-save ang inyong plano, maliban kung may kahati kayo sa device na ito.',
    notNow: 'Hindi muna',
    saved: 'Na-save sa device na ito.',
    label: 'Ang inyong mga naka-save na sagot',
    tab: 'Mananatili sa tab na ito ang inyong mga sagot, kahit i-refresh ninyo ang page. I-save ang mga ito para mabalikan, pero huwag sa device na ginagamit din ng iba.',
    device:
      'Naka-save sa device na ito ang inyong mga sagot. Mabubuksan ang mga ito ng sinumang gumagamit nito. Maaaring burahin ng Safari ang mga ito pagkalipas ng isang linggong walang pagbisita.',
    blocked:
      'Hindi ma-save ng browser ang inyong mga sagot. Mabubura ang mga ito kapag ni-refresh ninyo ang page.',
    keep: 'I-save sa device na ito',
    delete: 'Burahin lahat',
    confirm:
      'Burahin ang lahat ng inyong kaso at sagot? Hindi na ito maibabalik.',
    deleted: 'Nabura na. Walang natitirang sagot ninyo sa site na ito.',
    deleteFailed:
      'Hinarang ng browser ang pagbura. Burahin ang data ng site na ito sa settings ng browser.',
  },
  reader: {
    complaintPlaceholder:
      'Ikuwento ninyo sa amin ang lahat sa Ingles. Halimbawa: I moved out October 15 and they still have my $2,400 deposit. There was mold too.',
    englishOnly:
      'Sa ngayon, mga paglalarawan at sulat na nakasulat sa Ingles lamang ang kaya naming basahin.',
    addLetterPhoto: 'Magdagdag ng litrato ng sulat',
    unreadablePhoto:
      'Hindi namin mabasa ang litratong iyon. Subukan ulit nang mas malapit at sa mas maliwanag na lugar.',
    readFailed:
      'Hindi namin mabasa ang litratong iyon. Subukan ulit sa mas maliwanag na lugar.',
    reading: (percent: number) => `Binabasa… ${percent}%`,
    privacy:
      'Walang anumang itina-type o idinaragdag ninyo ang lumalabas sa device na ito.',
    unsorted:
      'Hindi pa namin matukoy kung tungkol saan ito. Magdagdag pa, o pumili sa ibaba.',
    noGuide: 'Wala pang gabay para dito.',
    counselorLink: 'Makipag-usap sa isang counselor ng Rent Board',
    orSearch: 'O hanapin sa lahat ng isyu',
    photoTitle: 'May natanggap ba kayong sulat mula sa landlord ninyo?',
    photoText:
      'Kumuha ng litrato at pupunan namin ang nakasulat dito. Binabasa ito sa device na ito at hindi kailanman ina-upload.',
    addPhoto: 'Magdagdag ng litrato',
    noAnswersFound:
      'Wala kaming nakitang sagot sa litratong iyon. Punan ang mga ito sa ibaba.',
    fromLetterTitle: 'Mula sa sulat ninyo. Tama ba ito?',
    missing: 'kulang',
    changeAnswer: 'Baguhin ang isang sagot',
    questionsLeft: (n: number) => `${n} tanong na lang ang natitira`,
  },
  timeline: {
    late: (n: number) => `${n} araw nang huli ang landlord ninyo.`,
    passed: (n: number) =>
      `Lumipas na ang deadline ${n} araw na ang nakalipas.`,
    dueToday: 'Ngayon ang deadline ng landlord ninyo.',
    left: (n: number) => `May ${n} araw pa ang landlord ninyo.`,
    today: 'Ngayon',
  },
  notFound: {
    title: 'Hindi nakita.',
    text: 'Hindi namin mahanap ang page o isyung iyon.',
    link: 'Tingnan ang lahat ng isyu',
  },
};
