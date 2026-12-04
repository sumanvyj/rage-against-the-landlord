import type { Messages } from './en.ts';

// AI translation (Vietnamese), pending review by a native speaker.
export const vi: Messages = {
  meta: {
    documentTitle: 'Rage Against the Landlord',
  },
  language: {
    label: 'Ngôn ngữ',
  },
  layout: {
    brandTag: 'San Francisco',
    methodologyLink: 'Cách chúng tôi nghiên cứu luật',
    disclaimer:
      'Rage Against the Landlord cung cấp thông tin pháp lý có sự hỗ trợ của AI, không phải tư vấn pháp lý hay đại diện pháp lý. Luật pháp có thể thay đổi; hãy kiểm chứng với các nguồn được liên kết hoặc với một chuyên viên tư vấn cho người thuê nhà.',
    disclaimerChecked: (date: string) =>
      `Các nguồn đã được kiểm tra vào ngày ${date}.`,
  },
  content: {
    draft:
      'Bản nháp: nguồn tham khảo của hướng dẫn này chưa được người kiểm tra. Hãy đối chiếu với các nguồn được liên kết trước khi dựa vào hướng dẫn này.',
    englishOnly:
      'Hiện tại, thông tin pháp lý này chỉ có bằng tiếng Anh. Chúng tôi chỉ hiển thị bản dịch sau khi đã có người xem xét.',
    unreviewed:
      'Bản dịch máy, chưa được xem xét. Hãy đối chiếu với bản tiếng Anh.',
  },
  jurisdiction: {
    SF: 'Luật San Francisco',
    CA: 'Luật California',
  },
  categories: {
    deposits: 'Tiền đặt cọc',
    rent: 'Tiền thuê nhà',
    repairs: 'Sửa chữa',
    'housing-services': 'Dịch vụ nhà ở',
    privacy: 'Quyền riêng tư & việc vào nhà',
    harassment: 'Quấy rối & khóa cửa không cho vào nhà',
  },
  discovery: {
    draftBadge: 'Bản nháp',
    comingSoonTitle: 'Sắp ra mắt',
    comingSoon:
      'Chúng tôi đang đối chiếu các hướng dẫn đầu tiên với luật. Quý vị vui lòng quay lại sau.',
    heroLine1: 'Hiểu rõ quyền của quý vị.',
    heroLine2: 'Hãy sử dụng các quyền đó.',
    tagline: 'Chủ nhà của quý vị có luật sư. Quý vị có chúng tôi.',
    searchLabel: 'Chủ nhà của quý vị đang làm gì?',
    searchPlaceholder: 'ví dụ: giữ tiền đặt cọc của tôi, lấy mất chỗ đậu xe',
    categoriesLabel: 'Danh mục',
    issueCount: (n: number) => `${n} vấn đề`,
    featuredTitle: 'Những quyền quý vị có thể chưa biết mình có',
    matchingTitle: (n: number) => `${n} vấn đề phù hợp`,
    allTitle: 'Tất cả vấn đề',
    empty: 'Chưa có kết quả phù hợp.',
    clearSearch: 'Xóa tìm kiếm',
    urgentBadge: 'Khẩn cấp',
  },
  detail: {
    back: '← Tất cả vấn đề',
    urgentTitle: 'Tìm trợ giúp ngay',
    urgentText:
      'Tình huống này có thể diễn biến nhanh. Hãy liên hệ với nơi trợ giúp pháp lý có chuyên môn ngay hôm nay, trước khi làm bất cứ điều gì khác.',
    buildTitle: 'Xây dựng hồ sơ của quý vị.',
    buildText:
      'Hãy trả lời một vài câu hỏi và chúng tôi sẽ soạn các bước tiếp theo cùng một lá thư gửi chủ nhà của quý vị.',
    buildButton: 'Xây dựng hồ sơ',
    eligibilityTitle: 'Khi nào điều này có thể áp dụng',
    exceptionsTitle: 'Các trường hợp ngoại lệ',
    stepsTitle: 'Những việc quý vị có thể làm',
    evidenceTitle: 'Bằng chứng cần giữ lại',
    helpTitle: 'Nơi tìm trợ giúp',
    lawTitle: 'Luật',
    checked: (date: string) => `đã kiểm tra ngày ${date}`,
  },
  intake: {
    back: '← Quay lại vấn đề',
    title: 'Xây dựng hồ sơ của quý vị.',
    privacy:
      'Câu trả lời của quý vị chỉ nằm trên thiết bị này và không bao giờ được gửi đi bất cứ đâu. Quý vị có thể xóa ở cuối trang này.',
    required: '(bắt buộc)',
    fieldRequired: 'Mục này là bắt buộc.',
    yes: 'Có',
    no: 'Không',
    unsure: 'Không chắc',
    choose: 'Chọn…',
    formError: 'Vui lòng trả lời các câu hỏi bắt buộc được đánh dấu ở trên.',
    submit: 'Nhận kế hoạch hành động của tôi',
  },
  plan: {
    back: '← Sửa câu trả lời',
    title: 'Kế hoạch hành động của quý vị',
    applicability: {
      'potentially-applicable': 'Sự bảo vệ này có thể áp dụng cho quý vị',
      'exception-identified': 'Có thể có một trường hợp ngoại lệ được áp dụng',
      'needs-more-information': 'Chúng tôi cần thêm thông tin',
      'seek-legal-help': 'Hãy tìm trợ giúp pháp lý ngay',
    },
    stepsTitle: 'Các bước tiếp theo',
    evidenceTitle: 'Bằng chứng cần thu thập',
    letterTitle: 'Lá thư của quý vị',
    letterHelp:
      'Hãy sửa mọi nội dung trong [ngoặc vuông] trước khi gửi. Các thay đổi của quý vị sẽ không được lưu.',
    letterLabel: 'Thư gửi chủ nhà',
    letterEnglishNote:
      'Lá thư được viết bằng tiếng Anh vì chủ nhà, tòa án và Ủy ban Thuê nhà (Rent Board) đều làm việc bằng tiếng Anh.',
    translationTitle: 'Nội dung lá thư này',
    translationNote:
      'Bản dịch này giúp quý vị hiểu lá thư. Hãy gửi bản tiếng Anh. Những thay đổi quý vị thực hiện ở trên sẽ không được cập nhật ở đây.',
    copyLetter: 'Sao chép thư',
    copied: 'Đã sao chép.',
    copyLetterFailed:
      'Không thể tự động sao chép. Lá thư đã được chọn: hãy nhấn Ctrl+C (Cmd+C trên máy Mac).',
    helpTitle: 'Nơi tìm trợ giúp',
    lawTitle: 'Luật',
    copyPlan: 'Sao chép kế hoạch hành động',
    editAnswers: 'Sửa câu trả lời',
    startOver: 'Bắt đầu lại',
    planCopied: 'Đã sao chép kế hoạch hành động.',
    copyPlanFailed:
      'Không thể tự động sao chép. Hãy chọn văn bản trên trang này và sao chép.',
    textHeading: (title: string) => `KẾ HOẠCH HÀNH ĐỘNG: ${title}`,
    textSteps: 'CÁC BƯỚC TIẾP THEO',
    textEvidence: 'BẰNG CHỨNG CẦN THU THẬP',
    textHelp: 'NƠI TÌM TRỢ GIÚP',
    textSources: 'NGUỒN',
    textLetter: 'LÁ THƯ',
  },
  engine: {
    urgent:
      'Tình huống này có thể cần trợ giúp pháp lý có chuyên môn ngay lập tức. Hãy liên hệ với một trong các nơi trợ giúp dưới đây càng sớm càng tốt.',
    noMatch:
      'Dựa trên câu trả lời của quý vị, chúng tôi không thể xác nhận rằng sự bảo vệ này được áp dụng. Một chuyên viên tư vấn cho người thuê nhà có thể giúp quý vị xem xét tình huống của mình.',
    missingInfo: (labels: string[]) =>
      `Chúng tôi cần thêm thông tin để biết sự bảo vệ này có được áp dụng hay không. Vui lòng trả lời: ${labels.join('; ')}.`,
  },
  saved: {
    openPlan: 'Mở kế hoạch của tôi',
    addToCalendar: 'Thêm hạn chót vào lịch',
    unconfirmed: 'Chưa được xác nhận: hãy trả lời hết các câu hỏi để kiểm tra.',
    myCases: 'Các vụ việc của quý vị',
    addCase: 'Thêm vụ việc khác',
    deleteCase: 'Xóa vụ việc này',
    confirmCase:
      'Xóa vụ việc này? Các vụ việc khác vẫn được giữ lại. Không thể hoàn tác.',
    ask: 'Quý vị sẽ quay lại sau? Hãy lưu kế hoạch, trừ khi dùng chung thiết bị này.',
    notNow: 'Để sau',
    saved: 'Đã lưu trên thiết bị này.',
    label: 'Câu trả lời đã lưu của quý vị',
    tab: 'Câu trả lời của quý vị được giữ trong thẻ này, kể cả khi tải lại trang. Hãy lưu lại để quay lại sau, nhưng đừng lưu trên thiết bị dùng chung.',
    device:
      'Câu trả lời của quý vị đã được lưu trên thiết bị này. Bất cứ ai dùng thiết bị đều có thể mở xem. Safari có thể xóa chúng sau một tuần quý vị không truy cập.',
    blocked:
      'Trình duyệt không cho lưu câu trả lời. Chúng sẽ bị xóa khi quý vị tải lại trang.',
    keep: 'Lưu trên thiết bị này',
    delete: 'Xóa tất cả',
    confirm:
      'Xóa tất cả vụ việc và câu trả lời của quý vị? Không thể hoàn tác.',
    deleted: 'Đã xóa. Trang này không còn câu trả lời nào của quý vị.',
    deleteFailed:
      'Trình duyệt đã chặn việc xóa. Hãy xóa dữ liệu của trang này trong phần cài đặt trình duyệt.',
  },
  reader: {
    complaintPlaceholder:
      'Hãy kể cho chúng tôi mọi chuyện bằng tiếng Anh. Ví dụ: I moved out October 15 and they still have my $2,400 deposit. There was mold too.',
    englishOnly:
      'Hiện tại chúng tôi chỉ đọc được phần mô tả và thư viết bằng tiếng Anh.',
    addLetterPhoto: 'Thêm ảnh chụp lá thư',
    unreadablePhoto:
      'Chúng tôi không đọc được ảnh đó. Quý vị hãy thử lại, chụp gần hơn và ở nơi có nhiều ánh sáng hơn.',
    readFailed:
      'Chúng tôi không đọc được ảnh đó. Quý vị hãy thử lại ở nơi có nhiều ánh sáng hơn.',
    reading: (percent: number) => `Đang đọc… ${percent}%`,
    privacy:
      'Mọi nội dung quý vị nhập hoặc thêm vào đều không rời khỏi thiết bị này.',
    unsorted:
      'Chúng tôi chưa xác định được vấn đề này là gì. Quý vị hãy thêm thông tin, hoặc chọn ở bên dưới.',
    noGuide: 'Hiện chưa có hướng dẫn cho vấn đề này.',
    counselorLink: 'Nói chuyện với chuyên viên tư vấn của Ủy ban Thuê nhà',
    orSearch: 'Hoặc tìm trong tất cả các vấn đề',
    photoTitle: 'Quý vị có nhận được thư từ chủ nhà không?',
    photoText:
      'Hãy chụp ảnh và chúng tôi sẽ điền những gì trong thư. Ảnh được đọc ngay trên thiết bị này và không bao giờ được tải lên.',
    addPhoto: 'Thêm ảnh',
    noAnswersFound:
      'Chúng tôi không tìm thấy câu trả lời nào trong ảnh đó. Quý vị hãy điền ở bên dưới.',
    fromLetterTitle: 'Từ lá thư của quý vị. Thông tin này có đúng không?',
    missing: 'còn thiếu',
    changeAnswer: 'Thay đổi câu trả lời',
    questionsLeft: (n: number) => `Chỉ còn ${n} câu hỏi`,
  },
  timeline: {
    late: (n: number) => `Chủ nhà của quý vị đã trễ hạn ${n} ngày.`,
    passed: (n: number) => `Thời hạn đã qua ${n} ngày.`,
    dueToday: 'Hôm nay là hạn chót của chủ nhà.',
    left: (n: number) => `Chủ nhà của quý vị còn ${n} ngày.`,
    today: 'Hôm nay',
  },
  notFound: {
    title: 'Không tìm thấy.',
    text: 'Chúng tôi không tìm thấy trang hoặc vấn đề đó.',
    link: 'Xem tất cả vấn đề',
  },
};
