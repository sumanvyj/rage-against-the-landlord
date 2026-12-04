// English UI text: the source every other language is checked against.
// Legal content (issue text) lives in the catalog, not here.

export const en = {
  meta: {
    documentTitle: 'Rage Against the Landlord',
  },
  language: {
    label: 'Language',
  },
  layout: {
    brandTag: 'San Francisco',
    methodologyLink: 'How we research the law',
    disclaimer:
      'Rage Against the Landlord provides AI-assisted legal information, not legal advice or representation. Laws change; verify with the linked sources or a tenant counselor.',
    disclaimerChecked: (date: string) => `Sources checked on ${date}.`,
  },
  content: {
    draft:
      "Draft: a person hasn't checked this guide's sources yet. Verify with the linked sources before relying on it.",
    englishOnly:
      'This legal information is only available in English for now. We show translations only after a person has reviewed them.',
    unreviewed:
      'Machine translation, not yet reviewed. Check the English version.',
  },
  jurisdiction: {
    SF: 'San Francisco law',
    CA: 'California law',
  },
  categories: {
    deposits: 'Deposits',
    rent: 'Rent',
    repairs: 'Repairs',
    'housing-services': 'Housing services',
    privacy: 'Privacy & entry',
    harassment: 'Harassment & lockouts',
  },
  discovery: {
    draftBadge: 'Draft',
    comingSoonTitle: 'Coming soon',
    comingSoon:
      "We're checking our first guides against the law. Check back soon.",
    heroLine1: 'Know your rights.',
    heroLine2: 'Make them count.',
    tagline: 'Your landlord has lawyers. You have us.',
    searchLabel: "What's your landlord doing?",
    searchPlaceholder: 'e.g. kept my deposit, took away parking',
    categoriesLabel: 'Categories',
    issueCount: (n: number) => (n === 1 ? '1 issue' : `${n} issues`),
    featuredTitle: 'Rights you might not know you have',
    matchingTitle: (n: number) =>
      n === 1 ? '1 matching issue' : `${n} matching issues`,
    allTitle: 'All issues',
    empty: 'Nothing matches that yet.',
    clearSearch: 'Clear search',
    urgentBadge: 'Urgent',
  },
  detail: {
    back: '← All issues',
    urgentTitle: 'Get help now',
    urgentText:
      'This can move fast. Contact qualified legal help today before doing anything else.',
    buildTitle: 'Build your case.',
    buildText:
      "Answer a few questions and we'll put together your next steps and a letter to your landlord.",
    buildButton: 'Build your case',
    eligibilityTitle: 'When this may apply',
    exceptionsTitle: 'Exceptions',
    stepsTitle: 'What you can do',
    evidenceTitle: 'Evidence to keep',
    helpTitle: 'Where to get help',
    lawTitle: 'The law',
    checked: (date: string) => `checked ${date}`,
  },
  intake: {
    back: '← Back to the issue',
    title: 'Build your case.',
    privacy:
      'Your answers stay on this device and are never sent anywhere. You can delete them at the bottom of this page.',
    required: '(required)',
    fieldRequired: 'This is required.',
    yes: 'Yes',
    no: 'No',
    unsure: 'Not sure',
    choose: 'Choose…',
    formError: 'Please answer the required questions marked above.',
    submit: 'Get my action plan',
  },
  plan: {
    back: '← Edit answers',
    title: 'Your action plan',
    applicability: {
      'potentially-applicable': 'This protection may apply to you',
      'exception-identified': 'An exception may apply',
      'needs-more-information': 'We need more information',
      'seek-legal-help': 'Get legal help now',
    },
    stepsTitle: 'Next steps',
    evidenceTitle: 'Evidence to collect',
    letterTitle: 'Your letter',
    letterHelp:
      "Edit anything in [brackets] before sending. Your changes aren't saved.",
    letterLabel: 'Letter to your landlord',
    letterEnglishNote:
      'The letter is in English because landlords, courts and the Rent Board work in English.',
    translationTitle: 'What this letter says',
    translationNote:
      "A translation to help you understand the letter. Send the English version. Edits you make above aren't reflected here.",
    copyLetter: 'Copy letter',
    copied: 'Copied.',
    copyLetterFailed:
      'Couldn’t copy automatically. The letter is selected: press Ctrl+C (Cmd+C on Mac).',
    helpTitle: 'Where to get help',
    lawTitle: 'The law',
    copyPlan: 'Copy action plan',
    editAnswers: 'Edit answers',
    startOver: 'Start over',
    planCopied: 'Action plan copied.',
    copyPlanFailed:
      'Couldn’t copy automatically. Select the text on this page and copy it.',
    textHeading: (title: string) => `ACTION PLAN: ${title}`,
    textSteps: 'NEXT STEPS',
    textEvidence: 'EVIDENCE TO COLLECT',
    textHelp: 'WHERE TO GET HELP',
    textSources: 'SOURCES',
    textLetter: 'LETTER',
  },
  engine: {
    urgent:
      'This situation may need qualified legal help right away. Contact one of the resources below as soon as you can.',
    noMatch:
      'Based on your answers, we could not confirm that this protection applies. A tenant counselor can help you check your situation.',
    missingInfo: (labels: string[]) =>
      `We need more information to tell whether this protection applies. Please answer: ${labels.join('; ')}.`,
  },
  saved: {
    openPlan: 'Open my plan',
    addToCalendar: 'Add deadline to calendar',
    unconfirmed: 'Not confirmed yet: finish your answers to check.',
    myCases: 'Your cases',
    addCase: 'Add another case',
    deleteCase: 'Delete this case',
    confirmCase:
      "Delete this case? Your other cases stay. You can't undo this.",
    ask: 'Coming back later? Save your plan, unless you share this device.',
    notNow: 'Not now',
    saved: 'Saved on this device.',
    label: 'Your saved answers',
    tab: 'Your answers are kept in this tab, even if you refresh. Save them to come back later, but not on a shared device.',
    device:
      'Your answers are saved on this device. Anyone who uses it can open them. Safari may delete them after a week without a visit.',
    blocked: "Your browser won't save your answers. A refresh will clear them.",
    keep: 'Save on this device',
    delete: 'Delete everything',
    confirm: "Delete all your cases and answers? You can't undo this.",
    deleted: 'Deleted. This site has none of your answers.',
    deleteFailed:
      "Your browser blocked deleting. Clear this site's data in your browser settings.",
  },
  reader: {
    complaintPlaceholder:
      'Just tell us everything. I moved out October 15 and they still have my $2,400 deposit. There was mold too.',
    englishOnly:
      'For now we can only read descriptions and letters written in English.',
    addLetterPhoto: 'Add a photo of a letter',
    unreadablePhoto:
      "We couldn't read that photo. Try again, closer and with more light.",
    readFailed: "We couldn't read that photo. Try again with more light.",
    reading: (percent: number) => `Reading… ${percent}%`,
    privacy: 'Nothing you type or add leaves this device.',
    unsorted: "We can't tell what this is about yet. Add more, or pick below.",
    noGuide: 'No guide for this yet.',
    counselorLink: 'Talk to a Rent Board counselor',
    orSearch: 'Or search all issues',
    photoTitle: 'Got a letter from your landlord?',
    photoText:
      "Take a photo and we'll fill in what it says. It's read on this device and never uploaded.",
    addPhoto: 'Add a photo',
    noAnswersFound:
      "We didn't find any answers in that photo. Fill them in below.",
    fromLetterTitle: 'From your letter. Is this right?',
    missing: 'missing',
    changeAnswer: 'Change an answer',
    questionsLeft: (n: number) =>
      n === 1 ? 'Just 1 question left' : `Just ${n} questions left`,
  },
  timeline: {
    late: (n: number) =>
      `Your landlord is ${n === 1 ? '1 day' : `${n} days`} late.`,
    passed: (n: number) =>
      `The deadline passed ${n === 1 ? '1 day' : `${n} days`} ago.`,
    dueToday: "Today is your landlord's deadline.",
    left: (n: number) =>
      `Your landlord has ${n === 1 ? '1 day' : `${n} days`} left.`,
    today: 'Today',
  },
  notFound: {
    title: 'Not found.',
    text: "We couldn't find that page or issue.",
    link: 'See all issues',
  },
};

export type Messages = typeof en;
