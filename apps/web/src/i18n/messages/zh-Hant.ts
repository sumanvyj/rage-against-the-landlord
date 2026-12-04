import type { Messages } from './en.ts';

// AI translation (Traditional Chinese), pending review by a native speaker.
export const zhHant: Messages = {
  meta: {
    documentTitle: 'Rage Against the Landlord',
  },
  language: {
    label: '語言',
  },
  layout: {
    brandTag: '三藩市',
    methodologyLink: '我們如何研究法律',
    disclaimer:
      'Rage Against the Landlord 提供由 AI 輔助的法律資訊，並非法律意見，也不是法律代表。法律會改變；請透過所附連結的資料來源或向租客輔導員核實。',
    disclaimerChecked: (date: string) => `資料來源已於 ${date} 核對。`,
  },
  content: {
    draft:
      '草稿：此指南的資料來源尚未經人工核實。依據本指南前，請先查看所附的資料來源。',
    englishOnly:
      '此法律資訊目前只有英文版本。翻譯必須先經過真人審閱，我們才會顯示。',
    unreviewed: '機器翻譯，尚未經過審閱。請查看英文原文。',
  },
  jurisdiction: {
    SF: '三藩市法律',
    CA: '加州法律',
  },
  categories: {
    deposits: '押金',
    rent: '租金',
    repairs: '維修',
    'housing-services': '住房服務',
    privacy: '隱私與進入住所',
    harassment: '騷擾與被鎖在門外',
  },
  discovery: {
    draftBadge: '草稿',
    comingSoonTitle: '即將推出',
    comingSoon: '我們正在根據法律核實首批指南，請稍後再來查看。',
    heroLine1: '認識您的權利。',
    heroLine2: '讓權利發揮作用。',
    tagline: '您的房東有律師。您有我們。',
    searchLabel: '您的房東在做什麼？',
    searchPlaceholder: '例如：扣留了我的押金、取消了我的停車位',
    categoriesLabel: '類別',
    issueCount: (n: number) => `${n} 個問題`,
    featuredTitle: '您可能不知道自己擁有的權利',
    matchingTitle: (n: number) => `${n} 個相符的問題`,
    allTitle: '所有問題',
    empty: '目前沒有相符的結果。',
    clearSearch: '清除搜尋',
    urgentBadge: '緊急',
  },
  detail: {
    back: '← 所有問題',
    urgentTitle: '立即求助',
    urgentText:
      '這類情況可能發展得很快。在採取任何其他行動之前，請今天就聯絡合資格的法律協助。',
    buildTitle: '建立您的個案。',
    buildText: '回答幾個問題，我們會為您整理下一步行動，以及一封寫給房東的信。',
    buildButton: '建立您的個案',
    eligibilityTitle: '何時可能適用',
    exceptionsTitle: '例外情況',
    stepsTitle: '您可以怎樣做',
    evidenceTitle: '需要保留的證據',
    helpTitle: '在哪裡尋求協助',
    lawTitle: '相關法律',
    checked: (date: string) => `已於 ${date} 核對`,
  },
  intake: {
    back: '← 返回此問題',
    title: '建立您的個案。',
    privacy:
      '您的答案只會保留在這部裝置上，絕不會傳送到任何地方。您可以在本頁底部刪除答案。',
    required: '（必填）',
    fieldRequired: '此項為必填。',
    yes: '是',
    no: '否',
    unsure: '不確定',
    choose: '請選擇…',
    formError: '請回答上方標示為必填的問題。',
    submit: '取得我的行動計劃',
  },
  plan: {
    back: '← 修改答案',
    title: '您的行動計劃',
    applicability: {
      'potentially-applicable': '此保障可能適用於您',
      'exception-identified': '可能有例外情況適用',
      'needs-more-information': '我們需要更多資料',
      'seek-legal-help': '立即尋求法律協助',
    },
    stepsTitle: '下一步',
    evidenceTitle: '需要收集的證據',
    letterTitle: '您的信件',
    letterHelp:
      '寄出前，請修改所有 [方括號] 內的內容。您所作的修改不會被儲存。',
    letterLabel: '寫給房東的信',
    letterEnglishNote:
      '這封信是英文的，因為房東、法院和租務委員會 (Rent Board) 都以英文處理事務。',
    translationTitle: '這封信的內容',
    translationNote:
      '此翻譯是為了幫助您理解這封信。請寄出英文版本。您在上方所作的修改不會反映在這裡。',
    copyLetter: '複製信件',
    copied: '已複製。',
    copyLetterFailed:
      '無法自動複製。信件已被選取：請按 Ctrl+C（Mac 請按 Cmd+C）。',
    helpTitle: '在哪裡尋求協助',
    lawTitle: '相關法律',
    copyPlan: '複製行動計劃',
    editAnswers: '修改答案',
    startOver: '重新開始',
    planCopied: '行動計劃已複製。',
    copyPlanFailed: '無法自動複製。請選取此頁面上的文字並複製。',
    textHeading: (title: string) => `行動計劃：${title}`,
    textSteps: '下一步',
    textEvidence: '需要收集的證據',
    textHelp: '在哪裡尋求協助',
    textSources: '資料來源',
    textLetter: '信件',
  },
  engine: {
    urgent:
      '這種情況可能需要立即尋求合資格的法律協助。請盡快聯絡下列其中一個資源。',
    noMatch:
      '根據您的答案，我們無法確認此保障適用。租客輔導員可以幫助您查核您的情況。',
    missingInfo: (labels: string[]) =>
      `我們需要更多資料，才能判斷此保障是否適用。請回答：${labels.join('；')}。`,
  },
  saved: {
    openPlan: '開啟我的計畫',
    addToCalendar: '將期限加入行事曆',
    unconfirmed: '尚未確認：請完成您的答案以便核對。',
    myCases: '您的個案',
    addCase: '新增另一個個案',
    deleteCase: '刪除這個個案',
    confirmCase: '要刪除這個個案嗎？您的其他個案會保留。此操作無法復原。',
    ask: '之後還會回來嗎？請儲存您的計畫，除非您與他人共用這部裝置。',
    notNow: '暫時不要',
    saved: '已儲存在這部裝置上。',
    label: '您儲存的答案',
    tab: '即使重新整理頁面，您的答案仍會保留在這個分頁中。如要日後再回來查看，請儲存答案，但請勿儲存在與他人共用的裝置上。',
    device:
      '您的答案已儲存在這部裝置上。任何使用這部裝置的人都能開啟。如果一週沒有造訪，Safari 可能會刪除答案。',
    blocked: '您的瀏覽器無法儲存答案。重新整理頁面就會清除答案。',
    keep: '儲存在這部裝置上',
    delete: '全部刪除',
    confirm: '要刪除您的所有個案和答案嗎？此操作無法復原。',
    deleted: '已刪除。本網站沒有保留您的任何答案。',
    deleteFailed: '您的瀏覽器阻止了刪除。請在瀏覽器設定中清除本網站的資料。',
  },
  reader: {
    complaintPlaceholder:
      '請用英文把情況全部告訴我們，例如：I moved out October 15 and they still have my $2,400 deposit. There was mold too.',
    englishOnly: '目前我們只能讀取以英文書寫的描述和信件。',
    addLetterPhoto: '加入信件照片',
    unreadablePhoto:
      '我們無法讀取這張照片。請靠近一點，並在光線較充足的地方再試一次。',
    readFailed: '我們無法讀取這張照片。請在光線較充足的地方再試一次。',
    reading: (percent: number) => `讀取中… ${percent}%`,
    privacy: '您輸入或加入的任何內容都不會離開這部裝置。',
    unsorted: '我們還無法判斷這與哪類問題有關。請補充更多內容，或在下方選擇。',
    noGuide: '目前還沒有這方面的指南。',
    counselorLink: '聯絡租務委員會輔導員',
    orSearch: '或搜尋所有問題',
    photoTitle: '收到房東的信件嗎？',
    photoText:
      '拍一張照片，我們會根據內容填寫答案。照片只在這部裝置上讀取，絕不會上傳。',
    addPhoto: '加入照片',
    noAnswersFound: '我們在這張照片中找不到任何答案。請在下方填寫。',
    fromLetterTitle: '以下內容取自您的信件。是否正確？',
    missing: '缺少',
    changeAnswer: '修改答案',
    questionsLeft: (n: number) => `只剩 ${n} 個問題`,
  },
  timeline: {
    late: (n: number) => `您的房東已逾期 ${n} 天。`,
    passed: (n: number) => `期限已過了 ${n} 天。`,
    dueToday: '今天是房東的期限。',
    left: (n: number) => `您的房東還有 ${n} 天。`,
    today: '今天',
  },
  notFound: {
    title: '找不到。',
    text: '我們找不到該頁面或問題。',
    link: '查看所有問題',
  },
};
