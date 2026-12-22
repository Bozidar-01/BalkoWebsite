import { Lang } from '../../i18n/lang';

export const JOBS_T: Record<Lang, Record<string, string> & { benefits: { t: string; p: string }[] }> = {
  mk: {
    title: 'Вработување', intro: 'Стани дел од тимот на БАЛКО Маркети — работа блиску до дома, во семејна компанија.',
    open: 'Отворени позиции', full: 'Полно работно време', apply: 'Аплицирај', chosen: 'Избрано',
    general: 'Општа пријава', generalText: 'Не гледате позиција за вас? Испратете општа пријава — ќе ве контактираме кога ќе се отвори место.',
    noJobs: 'Моментално нема отворени позиции. Испратете општа пријава и ќе ве контактираме.',
    offer: 'Што нудиме', form: 'Пријава за работа', req: 'Полињата со * се задолжителни.', back: '‹ Позиции',
    name: 'Име и презиме', phone: 'Телефон', email: 'Е-пошта', position: 'Позиција', town: 'Место', choose: 'Изберете…',
    cv: 'CV (PDF или Word, до 5 MB)', cvBtn: 'Избери датотека', cvNone: 'Не е избрана датотека', cvRemove: 'Отстрани',
    message: 'Порака', messagePh: 'Кратко за вас, искуство, кога можете да почнете…',
    consentA: 'Ја прочитав ', consentLink: 'политиката за приватност', consentB: ' и се согласувам моите податоци да се обработуваат за изборот на кандидати.',
    send: 'Испрати пријава', sending: 'Се испраќа…',
    eName: 'Внесете име и презиме.', ePhone: 'Внесете телефонски број.', eEmail: 'Е-поштата не е точна.', ePos: 'Изберете позиција.', eTown: 'Изберете место.',
    eConsent: 'Потребна е согласност за да ја испратите пријавата.', eCvType: 'CV мора да биде PDF или Word (.doc, .docx).', eCvSize: 'CV е поголемо од 5 MB.',
    eFix: 'Проверете ги означените полиња.',
    errSend: 'Пријавата не можеше да се испрати. Обидете се повторно или пишете ни на info@balkomarketi.com.',
    errMany: 'Испративте повеќе пријави во кратко време. Обидете се повторно подоцна.',
    thanks: 'Ви благодариме', sentA: 'Пријавата за', sentB: 'е испратена. Ќе ве контактираме на', again: 'Нова пријава',
    previewNote: 'Пример: во прегледот пријавата не се испраќа.'
  , benefits: [
      { t: 'Редовна плата', p: 'Секој месец, навреме и без доцнење.' },
      { t: 'Платен одмор', p: 'Годишен одмор за пауза и време со најблиските.' },
      { t: 'Слободни денови', p: 'Договорени според организацијата на работата.' },
      { t: 'Добар тим', p: 'Разбирање, меѓусебна почит и добра комуникација.' }
    ] } as any,
  sq: {
    title: 'Punësim', intro: 'Bëhu pjesë e ekipit të BALKO Marketi — punë pranë shtëpisë, në një kompani familjare.',
    open: 'Pozitat e hapura', full: 'Me orar të plotë', apply: 'Apliko', chosen: 'E zgjedhur',
    general: 'Aplikim i përgjithshëm', generalText: 'Nuk gjeni pozitë për ju? Dërgoni aplikim të përgjithshëm — do t’ju kontaktojmë kur të hapet një vend.',
    noJobs: 'Për momentin nuk ka pozita të hapura. Dërgoni aplikim të përgjithshëm dhe do t’ju kontaktojmë.',
    offer: 'Çfarë ofrojmë', form: 'Aplikim për punë', req: 'Fushat me * janë të detyrueshme.', back: '‹ Pozitat',
    name: 'Emri dhe mbiemri', phone: 'Telefoni', email: 'E-maili', position: 'Pozita', town: 'Vendi', choose: 'Zgjidhni…',
    cv: 'CV (PDF ose Word, deri 5 MB)', cvBtn: 'Zgjidh skedarin', cvNone: 'Nuk është zgjedhur skedar', cvRemove: 'Hiq',
    message: 'Mesazhi', messagePh: 'Shkurt për ju, përvoja, kur mund të filloni…',
    consentA: 'E kam lexuar ', consentLink: 'politikën e privatësisë', consentB: ' dhe pajtohem që të dhënat e mia të përpunohen për përzgjedhjen e kandidatëve.',
    send: 'Dërgo aplikimin', sending: 'Po dërgohet…',
    eName: 'Shkruani emrin dhe mbiemrin.', ePhone: 'Shkruani numrin e telefonit.', eEmail: 'E-maili nuk është i saktë.', ePos: 'Zgjidhni pozitën.', eTown: 'Zgjidhni vendin.',
    eConsent: 'Nevojitet pëlqimi për ta dërguar aplikimin.', eCvType: 'CV duhet të jetë PDF ose Word (.doc, .docx).', eCvSize: 'CV është më e madhe se 5 MB.',
    eFix: 'Kontrolloni fushat e shënuara.',
    errSend: 'Aplikimi nuk u dërgua dot. Provoni përsëri ose na shkruani në info@balkomarketi.com.',
    errMany: 'Keni dërguar shumë aplikime në pak kohë. Provoni përsëri më vonë.',
    thanks: 'Faleminderit', sentA: 'Aplikimi për', sentB: 'u dërgua. Do t’ju kontaktojmë në', again: 'Aplikim i ri',
    previewNote: 'Shembull: në parapamje aplikimi nuk dërgohet.'
  , benefits: [
      { t: 'Pagë e rregullt', p: 'Çdo muaj, në kohë dhe pa vonesë.' },
      { t: 'Pushim i paguar', p: 'Pushim vjetor për çlodhje dhe kohë me të afërmit.' },
      { t: 'Ditë të lira', p: 'Të caktuara sipas organizimit të punës.' },
      { t: 'Ekip i mirë', p: 'Mirëkuptim, respekt i ndërsjellë dhe komunikim i mirë.' }
    ] } as any,
  en: {
    title: 'Careers', intro: 'Join the BALKO Marketi team — work close to home, in a family company.',
    open: 'Open positions', full: 'Full time', apply: 'Apply', chosen: 'Selected',
    general: 'General application', generalText: 'No position for you? Send a general application — we’ll contact you when a place opens.',
    noJobs: 'There are no open positions right now. Send a general application and we’ll contact you.',
    offer: 'What we offer', form: 'Job application', req: 'Fields marked * are required.', back: '‹ Positions',
    name: 'Full name', phone: 'Phone', email: 'Email', position: 'Position', town: 'Town', choose: 'Choose…',
    cv: 'CV (PDF or Word, up to 5 MB)', cvBtn: 'Choose file', cvNone: 'No file chosen', cvRemove: 'Remove',
    message: 'Message', messagePh: 'A little about you, your experience, when you can start…',
    consentA: 'I have read the ', consentLink: 'privacy policy', consentB: ' and agree that my data may be processed for the selection of candidates.',
    send: 'Send application', sending: 'Sending…',
    eName: 'Enter your full name.', ePhone: 'Enter a phone number.', eEmail: 'This email address isn’t valid.', ePos: 'Choose a position.', eTown: 'Choose a town.',
    eConsent: 'Consent is needed to send the application.', eCvType: 'The CV must be a PDF or Word file (.doc, .docx).', eCvSize: 'The CV is larger than 5 MB.',
    eFix: 'Please check the marked fields.',
    errSend: 'The application could not be sent. Please try again or write to info@balkomarketi.com.',
    errMany: 'You sent several applications in a short time. Please try again later.',
    thanks: 'Thank you', sentA: 'Your application for', sentB: 'has been sent. We’ll contact you on', again: 'New application',
    previewNote: 'Sample: the preview does not send the application.'
  , benefits: [
      { t: 'Regular pay', p: 'Every month, on time, without delays.' },
      { t: 'Paid leave', p: 'Annual leave to rest and spend time with family.' },
      { t: 'Days off', p: 'Agreed around how the work is organised.' },
      { t: 'A good team', p: 'Understanding, mutual respect and good communication.' }
    ] } as any
};
