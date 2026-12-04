// What the homepage shows of each issue, in the app's other languages.
// AI translations, pending review by native speakers. An issue's own
// `translations` (a full guide) win over these.

import type {
  IssueTranslation,
  TenantIssue,
  TranslatedLocale,
} from '../types.ts';

/** By issue id: title, short description and, if it has one, the deadline. */
type Texts = Record<string, [string, string, string?]>;

const TEXTS: Record<TranslatedLocale, Texts> = {
  'zh-Hant': {
    'deposit-not-returned': [
      '房東扣留了我的押金',
      '您已搬走，但還沒有收到退還的押金或逐項列明的扣款清單。',
      '退還押金給您的期限',
    ],
    'deposit-interest-unpaid': [
      '房東從未支付我的押金利息',
      '三藩市的房東持有押金滿一年後，必須每年支付利息。',
    ],
    'deposit-nonrefundable': [
      '我的租約說部分押金「不可退還」',
      '加州的租約不能把任何押金或費用稱為「不可退還」。',
    ],
    'deposit-unfair-deductions': [
      '房東因正常損耗扣除我的押金',
      '房東不能因為正常損耗，或您入住前已有的問題而扣除押金。',
    ],
    'deposit-pre-move-out-inspection': [
      '我要搬走，想保住我的押金',
      '您可以在搬走前要求驗屋，這樣就有機會先把問題修好。',
    ],
    'decreased-housing-services': [
      '房東取消了我的停車位、洗衣設施、儲物空間或其他服務',
      '如果租金所包含的服務被取消或減少，您或許可以向租務委員會 (Rent Board) 申請減租。',
    ],
    'repairs-not-made': [
      '房東不肯維修',
      '您的家有黴菌、漏水、沒有暖氣或其他嚴重問題，而房東還沒有修好。',
    ],
    'rent-increase': [
      '我的租金似乎漲得太多',
      '房東大幅提高您的租金，或沒有給您適當的通知。',
    ],
    'rent-increase-notice': [
      '房東用簡訊通知漲租，或沒有提前足夠時間通知',
      '加州的房東必須給予書面通知：漲幅 10% 或以下須提前 30 天，超過 10% 須提前 90 天。',
    ],
    'ca-rent-cap': [
      '我的單位不受租金管制。漲租有上限嗎？',
      '許多不受本地租金管制的單位，每年漲幅受加州《租客保護法》(Tenant Protection Act) 限制。',
    ],
    'sf-no-heat': [
      '我的公寓暖氣不足（三藩市）',
      '三藩市的房東必須提供能讓房間保持 70°F 的固定暖氣設備。可攜式電暖器不算。',
    ],
    'entry-without-notice': [
      '房東沒有通知就進入我的家',
      '房東或其代理人沒有事先書面通知您，就進入您的家。',
    ],
    'lockout-or-threats': [
      '房東把我鎖在門外、切斷水電或威脅我',
      '房東換了門鎖、切斷水電煤氣、搬走您的物品，或正在威脅您。',
    ],
    'sf-landlord-harassment': [
      '房東騷擾我（三藩市）',
      '三藩市法律禁止房東惡意騷擾租客，包括威脅、濫用進入住所的權利和切斷服務。',
    ],
    'sf-buyout-offer': [
      '房東出錢要我搬走（三藩市）',
      '您不必接受買斷搬遷協議。三藩市的房東必須先給您一份披露文件，而且您可以在 45 天內取消協議。',
    ],
    'eviction-notice': [
      '我收到驅逐通知或法院文件',
      '房東給您通知，要求您付款或搬走；或您收到了驅逐案件的法院文件。',
    ],
    retaliation: [
      '我提出意見後，房東報復我',
      '您要求維修或行使了自己的權利，現在房東想驅逐您或取消您原有的東西。',
    ],
    discrimination: [
      '房東歧視我',
      '您因為自己的身分、殘障或 Section 8 租金補助券而被拒租，或受到較差的對待。',
    ],
    pests: ['我的家有老鼠、蟑螂或其他害蟲', '您的家有害蟲，而房東還沒有處理。'],
    'move-in-fees': [
      '我的入住費或押金似乎太高',
      '房東要求超過一個月租金的押金，或另外收取入住費、寵物費或清潔費。',
    ],
  },
  es: {
    'deposit-not-returned': [
      'Mi propietario se quedó con mi depósito',
      'Se mudó y no ha recibido su depósito ni una lista detallada de los descuentos.',
      'Fecha límite para devolverle el depósito',
    ],
    'deposit-interest-unpaid': [
      'Mi propietario nunca me pagó intereses por mi depósito',
      'Los propietarios de San Francisco deben pagar intereses cada año por los depósitos que tienen desde hace al menos un año.',
    ],
    'deposit-nonrefundable': [
      'Mi contrato dice que parte de mi depósito “no es reembolsable”',
      'En California, los contratos de alquiler no pueden decir que un depósito o cargo de garantía “no es reembolsable”.',
    ],
    'deposit-unfair-deductions': [
      'Mi propietario descontó dinero de mi depósito por el desgaste normal',
      'Los propietarios no pueden descontar de su depósito el desgaste normal ni los problemas que ya existían antes de que usted se mudara allí.',
    ],
    'deposit-pre-move-out-inspection': [
      'Me voy a mudar y quiero proteger mi depósito',
      'Puede pedir una inspección antes de mudarse, para tener la oportunidad de arreglar los problemas primero.',
    ],
    'decreased-housing-services': [
      'Mi propietario me quitó el estacionamiento, la lavandería, el espacio de almacenamiento u otro servicio',
      'Si le quitan o reducen un servicio incluido en su renta, es posible que pueda pedir una reducción de renta a la Junta de Rentas (Rent Board).',
    ],
    'repairs-not-made': [
      'Mi propietario no quiere hacer reparaciones',
      'Su vivienda tiene moho, goteras, falta de calefacción u otro problema grave, y su propietario no lo ha arreglado.',
    ],
    'rent-increase': [
      'El aumento de mi renta parece demasiado alto',
      'Su propietario le subió mucho la renta o no le avisó de la forma debida.',
    ],
    'rent-increase-notice': [
      'Mi propietario me subió la renta por mensaje de texto o sin suficiente aviso',
      'Los propietarios de California deben avisar por escrito: 30 días antes si el aumento es del 10% o menos, y 90 días antes si es mayor.',
    ],
    'ca-rent-cap': [
      'Mi vivienda no tiene control de rentas. ¿Hay algún límite para los aumentos?',
      'La Ley de Protección al Inquilino de California (Tenant Protection Act) limita los aumentos anuales en muchas viviendas sin control de rentas local.',
    ],
    'sf-no-heat': [
      'Mi apartamento no tiene suficiente calefacción (San Francisco)',
      'Los propietarios de San Francisco deben proporcionar una calefacción permanente que pueda mantener las habitaciones a 70 °F. Los calentadores portátiles no cuentan.',
    ],
    'entry-without-notice': [
      'Mi propietario entra sin avisar',
      'Su propietario o su representante entra en su vivienda sin avisarle antes por escrito.',
    ],
    'lockout-or-threats': [
      'Mi propietario me dejó afuera, me cortó los servicios o me está amenazando',
      'Su propietario cambió las cerraduras, cortó los servicios públicos, sacó sus cosas o le está amenazando.',
    ],
    'sf-landlord-harassment': [
      'Mi propietario me está acosando (San Francisco)',
      'La ley de San Francisco prohíbe que los propietarios acosen de mala fe a los inquilinos, por ejemplo, con amenazas, entradas abusivas o cortes de servicios.',
    ],
    'sf-buyout-offer': [
      'Mi propietario me ofrece dinero para que me vaya (San Francisco)',
      'No tiene que aceptar dinero a cambio de irse. En San Francisco, el propietario debe darle primero un aviso informativo, y usted puede cancelar el acuerdo en un plazo de 45 días.',
    ],
    'eviction-notice': [
      'Recibí un aviso de desalojo o documentos de la corte',
      'Su propietario le dio un aviso para que pague o se vaya, o le entregaron los documentos de un caso de desalojo.',
    ],
    retaliation: [
      'Mi propietario me castiga por reclamar',
      'Pidió reparaciones o ejerció sus derechos, y ahora su propietario intenta desalojarle o quitarle cosas.',
    ],
    discrimination: [
      'Mi propietario me discrimina',
      'Le negaron una vivienda o le trataron peor por ser quien es, por una discapacidad o por tener un vale de la Sección 8 (Section 8).',
    ],
    pests: [
      'Mi vivienda tiene ratas, cucarachas u otras plagas',
      'Hay plagas en su vivienda y su propietario no se ha ocupado de ellas.',
    ],
    'move-in-fees': [
      'Mi cargo de entrada o mi depósito parece demasiado alto',
      'Su propietario le pide un depósito de más de un mes de renta, o agrega cargos de entrada, por mascotas o de limpieza.',
    ],
  },
  fil: {
    'deposit-not-returned': [
      'Hindi ibinalik ng landlord ang deposito ko',
      'Lumipat na kayo pero hindi pa ninyo natatanggap ang inyong deposito o ang detalyadong listahan ng mga ibinawas.',
      'Deadline ng pagbabalik ng inyong deposito',
    ],
    'deposit-interest-unpaid': [
      'Hindi kailanman nagbayad ang landlord ko ng interes sa deposito ko',
      'Dapat magbayad ang mga landlord sa San Francisco ng taunang interes sa mga depositong hawak nila nang hindi bababa sa isang taon.',
    ],
    'deposit-nonrefundable': [
      'Sabi sa lease ko, “nonrefundable” ang bahagi ng deposito ko',
      'Sa California, hindi maaaring tawaging “nonrefundable” (hindi na maibabalik) sa lease ang anumang deposito o bayad na panseguridad.',
    ],
    'deposit-unfair-deductions': [
      'Binawasan ng landlord ang deposito ko dahil sa normal na pagkaluma',
      'Hindi maaaring ibawas ng landlord sa inyong deposito ang normal na pagkaluma o mga problemang naroon na bago kayo lumipat.',
    ],
    'deposit-pre-move-out-inspection': [
      'Aalis na ako sa tirahan at gusto kong protektahan ang deposito ko',
      'Maaari kayong humiling ng inspeksiyon bago kayo umalis, para may pagkakataon kayong ayusin muna ang mga problema.',
    ],
    'decreased-housing-services': [
      'Inalis ng landlord ang parking, labahan, imbakan o ibang serbisyo',
      'Kung inalis o binawasan ang serbisyong kasama sa inyong upa, maaaring makahiling kayo sa Rent Board ng pagbaba ng upa.',
    ],
    'repairs-not-made': [
      'Ayaw magkumpuni ng landlord ko',
      'May amag, tagas, walang heating o may iba pang malubhang problema sa inyong tirahan, at hindi pa ito inaayos ng landlord ninyo.',
    ],
    'rent-increase': [
      'Parang masyadong mataas ang itinaas ng upa ko',
      'Malaki ang itinaas ng landlord sa inyong upa, o hindi kayo binigyan ng tamang abiso.',
    ],
    'rent-increase-notice': [
      'Itinaas ng landlord ang upa ko sa text, o nang kulang ang abiso',
      'Dapat magbigay ng nakasulat na abiso ang mga landlord sa California: 30 araw kung 10% o mas mababa ang pagtaas, 90 araw kung mas mataas.',
    ],
    'ca-rent-cap': [
      'Hindi sakop ng rent control ang unit ko. May limitasyon ba ang pagtaas ng upa?',
      'Nililimitahan ng Tenant Protection Act ng California ang taunang pagtaas ng upa sa maraming unit na hindi sakop ng lokal na rent control.',
    ],
    'sf-no-heat': [
      'Kulang ang heating sa apartment ko (San Francisco)',
      'Dapat magbigay ang mga landlord sa San Francisco ng permanenteng heating na kayang panatilihin sa 70°F ang mga kuwarto. Hindi kasama rito ang mga space heater.',
    ],
    'entry-without-notice': [
      'Pumapasok ang landlord ko nang walang abiso',
      'Pumapasok sa inyong tirahan ang landlord o ang kinatawan niya nang hindi muna kayo inaabisuhan nang nakasulat.',
    ],
    'lockout-or-threats': [
      'Pinagsarhan ako ng landlord, pinutulan ng utilities o pinagbabantaan ako',
      'Pinalitan ng landlord ang mga kandado, pinutol ang utilities, inalis ang mga gamit ninyo o pinagbabantaan kayo.',
    ],
    'sf-landlord-harassment': [
      'Hina-harass ako ng landlord ko (San Francisco)',
      'Ipinagbabawal ng batas ng San Francisco ang panliligalig ng landlord sa mga nangungupahan nang may masamang layunin, kabilang ang pagbabanta, pang-aabuso sa pagpasok at pagputol ng mga serbisyo.',
    ],
    'sf-buyout-offer': [
      'Inaalok ako ng landlord ng pera para umalis (San Francisco)',
      'Hindi ninyo kailangang tanggapin ang buyout. Sa San Francisco, dapat munang magbigay ang landlord ng disclosure, at maaari ninyong kanselahin ang kasunduan sa loob ng 45 araw.',
    ],
    'eviction-notice': [
      'Nakatanggap ako ng abiso ng pagpapaalis o mga papeles ng korte',
      'Binigyan kayo ng landlord ng abiso na magbayad o umalis, o pinadalhan kayo ng mga papeles ng kaso ng pagpapaalis.',
    ],
    retaliation: [
      'Pinaparusahan ako ng landlord dahil nagreklamo ako',
      'Humiling kayo ng pagkukumpuni o ginamit ninyo ang inyong mga karapatan, at ngayon ay sinusubukan kayong paalisin o alisan ng landlord.',
    ],
    discrimination: [
      'Dinidiskrimina ako ng landlord ko',
      'Tinanggihan kayo ng tirahan o mas masama ang naging trato sa inyo dahil sa inyong pagkatao, kapansanan, o Section 8 voucher.',
    ],
    pests: [
      'May mga daga, ipis o iba pang peste sa tirahan ko',
      'May mga peste sa inyong tirahan at hindi pa ito inaaksyunan ng landlord ninyo.',
    ],
    'move-in-fees': [
      'Parang masyadong mataas ang move-in fee o deposito ko',
      'Humihingi ang landlord ng depositong higit sa isang buwang upa, o nagdaragdag ng bayad sa paglipat, alagang hayop o paglilinis.',
    ],
  },
  vi: {
    'deposit-not-returned': [
      'Chủ nhà giữ tiền đặt cọc của tôi',
      'Quý vị đã dọn đi nhưng chưa nhận lại tiền đặt cọc hoặc bảng kê chi tiết các khoản khấu trừ.',
      'Hạn chót trả lại tiền đặt cọc cho quý vị',
    ],
    'deposit-interest-unpaid': [
      'Chủ nhà chưa bao giờ trả tiền lãi cho tiền đặt cọc của tôi',
      'Chủ nhà ở San Francisco phải trả lãi hằng năm cho tiền đặt cọc đã giữ từ một năm trở lên.',
    ],
    'deposit-nonrefundable': [
      'Hợp đồng thuê nhà ghi rằng một phần tiền đặt cọc của tôi “không hoàn lại”',
      'Ở California, hợp đồng thuê nhà không được ghi bất kỳ khoản tiền đặt cọc hay phí bảo đảm nào là “không hoàn lại”.',
    ],
    'deposit-unfair-deductions': [
      'Chủ nhà trừ tiền đặt cọc của tôi vì hao mòn thông thường',
      'Chủ nhà không được trừ tiền đặt cọc vì hao mòn thông thường hoặc những hư hỏng đã có trước khi quý vị dọn vào.',
    ],
    'deposit-pre-move-out-inspection': [
      'Tôi sắp dọn đi và muốn bảo vệ tiền đặt cọc',
      'Quý vị có thể yêu cầu kiểm tra nhà trước khi dọn đi để có cơ hội sửa các vấn đề trước.',
    ],
    'decreased-housing-services': [
      'Chủ nhà lấy mất chỗ đậu xe, chỗ giặt đồ, chỗ chứa đồ hoặc dịch vụ khác',
      'Nếu một dịch vụ đi kèm với tiền thuê nhà bị cắt hoặc giảm, quý vị có thể được yêu cầu Ủy ban Thuê nhà (Rent Board) giảm tiền thuê.',
    ],
    'repairs-not-made': [
      'Chủ nhà không chịu sửa chữa',
      'Nhà của quý vị bị nấm mốc, rò rỉ nước, không có sưởi hoặc có vấn đề nghiêm trọng khác, mà chủ nhà chưa sửa.',
    ],
    'rent-increase': [
      'Tiền thuê nhà của tôi có vẻ tăng quá cao',
      'Chủ nhà tăng tiền thuê quá nhiều, hoặc không thông báo cho quý vị đúng cách.',
    ],
    'rent-increase-notice': [
      'Chủ nhà tăng tiền thuê qua tin nhắn, hoặc không báo trước đủ thời gian',
      'Chủ nhà ở California phải thông báo bằng văn bản: trước 30 ngày nếu tăng từ 10% trở xuống, trước 90 ngày nếu tăng hơn 10%.',
    ],
    'ca-rent-cap': [
      'Nhà tôi thuê không thuộc diện kiểm soát tiền thuê. Có giới hạn mức tăng không?',
      'Đạo luật Bảo vệ Người thuê nhà của California (Tenant Protection Act) giới hạn mức tăng hằng năm cho nhiều căn nhà không thuộc diện kiểm soát tiền thuê của địa phương.',
    ],
    'sf-no-heat': [
      'Căn hộ của tôi không đủ ấm (San Francisco)',
      'Chủ nhà ở San Francisco phải cung cấp hệ thống sưởi cố định có thể giữ các phòng ở mức 70°F. Máy sưởi di động không được tính.',
    ],
    'entry-without-notice': [
      'Chủ nhà vào nhà tôi mà không báo trước',
      'Chủ nhà hoặc người đại diện của họ vào nhà quý vị mà không báo trước bằng văn bản.',
    ],
    'lockout-or-threats': [
      'Chủ nhà khóa cửa không cho tôi vào, cắt điện nước hoặc đe dọa tôi',
      'Chủ nhà đã thay ổ khóa, cắt điện nước, dọn đồ của quý vị đi hoặc đang đe dọa quý vị.',
    ],
    'sf-landlord-harassment': [
      'Chủ nhà đang quấy rối tôi (San Francisco)',
      'Luật San Francisco cấm chủ nhà quấy rối người thuê nhà với ý đồ xấu, bao gồm đe dọa, lạm dụng quyền vào nhà và cắt dịch vụ.',
    ],
    'sf-buyout-offer': [
      'Chủ nhà đề nghị trả tiền để tôi dọn đi (San Francisco)',
      'Quý vị không bắt buộc phải nhận tiền để dọn đi. Chủ nhà ở San Francisco phải đưa bản thông báo về quyền của quý vị trước, và quý vị có thể hủy thỏa thuận trong vòng 45 ngày.',
    ],
    'eviction-notice': [
      'Tôi nhận được thông báo trục xuất hoặc giấy tờ của tòa án',
      'Chủ nhà đưa thông báo yêu cầu quý vị trả tiền hoặc dọn đi, hoặc quý vị đã được tống đạt giấy tờ của một vụ kiện trục xuất.',
    ],
    retaliation: [
      'Chủ nhà trả đũa vì tôi lên tiếng',
      'Quý vị đã yêu cầu sửa chữa hoặc sử dụng quyền của mình, và bây giờ chủ nhà tìm cách trục xuất quý vị hoặc cắt bớt quyền lợi.',
    ],
    discrimination: [
      'Chủ nhà phân biệt đối xử với tôi',
      'Quý vị bị từ chối cho thuê nhà hoặc bị đối xử tệ hơn vì bản thân quý vị là ai, vì khuyết tật, hoặc vì có phiếu trợ cấp Section 8.',
    ],
    pests: [
      'Nhà tôi có chuột, gián hoặc côn trùng gây hại khác',
      'Nhà của quý vị có chuột bọ hoặc côn trùng gây hại mà chủ nhà chưa xử lý.',
    ],
    'move-in-fees': [
      'Phí dọn vào hoặc tiền đặt cọc của tôi có vẻ quá cao',
      'Chủ nhà đòi tiền đặt cọc hơn một tháng tiền thuê, hoặc tính thêm phí dọn vào, phí thú nuôi hay phí dọn dẹp.',
    ],
  },
};

export function withHomepageTranslations(issue: TenantIssue): TenantIssue {
  const translations: Partial<Record<TranslatedLocale, IssueTranslation>> = {};
  for (const locale of Object.keys(TEXTS) as TranslatedLocale[]) {
    const texts = TEXTS[locale][issue.id];
    if (!texts) continue;
    const [title, shortDescription, landlordDeadline] = texts;
    translations[locale] = {
      reviewedBy: 'ai-only',
      title,
      shortDescription,
      landlordDeadline,
    };
  }
  return {
    ...issue,
    translations: { ...translations, ...issue.translations },
  };
}
