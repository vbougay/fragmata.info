import { type Locale } from '@/utils/locale';

export interface ArticleMeta {
  slug: string;
  date: string;
  dataSetId: string;
  author: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  hidden?: boolean;
  /** Has its own card at /og/articles/<slug>.<locale>.png (see scripts/og/generate.tsx). */
  ogImage?: boolean;
  /**
   * Published on another site (Kairika). Listed with a link out per locale; there is no
   * local page, content/articles/<slug>/ file, sitemap entry or OG card. `dataSetId` is unused.
   */
  externalUrl?: Record<Locale, string>;
}

export const ARTICLES: ArticleMeta[] = [
  {
    // DRAFT: hidden until reviewed. "Where the ground is now" and ARTICLE_SEASON run
    // to 2 Dec; check for newer soil data just before publishing (about 6 days behind).
    slug: '2026-12-13-the-sponge',
    date: '2026-12-13',
    dataSetId: '08-DEC-2026',
    author: 'Vladimir Bugay',
    hidden: true,
    title: {
      en: 'The sponge: why the first rains of the season do not reach the dams',
      el: 'Το σφουγγάρι: γιατί οι πρώτες βροχές της περιόδου δεν φτάνουν στα φράγματα',
      ru: 'Губка: почему первые дожди сезона не доходят до дамб',
    },
    description: {
      en: 'Forty years of modelled soil moisture show why storms early in the season barely move the dams, how much rain the ground takes first, and why that resets every summer.',
      el: 'Σαράντα χρόνια μοντελοποιημένης υγρασίας εδάφους δείχνουν γιατί οι πρώτες καταιγίδες της περιόδου σχεδόν δεν αγγίζουν τα φράγματα, πόση βροχή παίρνει πρώτα το έδαφος και γιατί αυτό μηδενίζεται κάθε καλοκαίρι.',
      ru: 'Сорок лет модельных данных о влажности почвы показывают, почему первые штормы сезона почти не меняют уровень в дамбах, сколько дождя сначала забирает земля и почему каждое лето всё начинается заново.',
    },
  },
  {
    slug: '2026-12-09-surviving-a-cyprus-winter',
    date: '2026-12-09',
    dataSetId: '09-DEC-2026',
    author: 'Vladimir Bugay',
    externalUrl: {
      en: 'https://kairika.info/articles/surviving-a-cyprus-winter',
      el: 'https://kairika.info/el/articles/surviving-a-cyprus-winter',
      ru: 'https://kairika.info/ru/articles/surviving-a-cyprus-winter',
    },
    title: {
      en: 'How to survive a Cyprus winter, one hour at a time',
      el: 'Πώς βγαίνει ο κυπριακός χειμώνας, ώρα με την ώρα',
      ru: 'Как пережить кипрскую зиму: по часу за раз',
    },
    description: {
      en: 'In a typical winter Nicosia spends about 1,180 hours below 10°. How much of that is still ahead, when the worst is usually over, and how often it is any temperature you care to pick.',
      el: 'Σε έναν τυπικό χειμώνα η Λευκωσία περνά περίπου 1.180 ώρες κάτω από τους 10°. Πόσες απομένουν, πότε συνήθως περνούν τα χειρότερα και πόσο συχνά κάνει όποια θερμοκρασία διαλέξετε.',
      ru: 'В обычную зиму в Никосии набирается около 1180 часов холоднее 10°. Сколько из них ещё впереди, когда худшее обычно позади и как часто бывает любая выбранная вами температура.',
    },
  },
  {
    slug: '2026-12-07-snow-in-cyprus',
    date: '2026-12-07',
    dataSetId: '07-DEC-2026',
    author: 'Vladimir Bugay',
    externalUrl: {
      en: 'https://kairika.info/articles/snow-in-cyprus',
      el: 'https://kairika.info/el/articles/snow-in-cyprus',
      ru: 'https://kairika.info/ru/articles/snow-in-cyprus',
    },
    title: {
      en: 'When Cyprus gets snow',
      el: 'Πότε χιονίζει στην Κύπρο;',
      ru: 'Когда на Кипре выпадает снег',
    },
    description: {
      en: 'Chromio measured 18 cm on 7 December. A look at how snow builds on Troodos, how far down the mountain it can reach, and how late it can return.',
      el: 'Στις 7 Δεκεμβρίου το χιόνι στο Χρώμιο έφτανε τα 18 εκατοστά. Ως ποια χωριά κατεβαίνει ο χιονιάς και πόσο αργά την άνοιξη μπορεί να επιστρέψει;',
      ru: 'Утром 7 декабря на станции Хромио лежало 18 см снега. До каких деревень спускаются снегопады и как долго длится зима в Троодосе?',
    },
  },
  {
    slug: '2026-12-01-november-2026-in-numbers',
    date: '2026-12-01',
    dataSetId: '30-NOV-2026',
    author: 'Vladimir Bugay',
    externalUrl: {
      en: 'https://kairika.info/articles/november-2026-in-numbers',
      el: 'https://kairika.info/el/articles/november-2026-in-numbers',
      ru: 'https://kairika.info/ru/articles/november-2026-in-numbers',
    },
    title: {
      en: "November 2026 in numbers: the last day didn't disappoint",
      el: 'Ο Νοέμβριος 2026 σε αριθμούς: η τελευταία μέρα δεν μας απογοήτευσε',
      ru: 'Ноябрь 2026 в цифрах: последний день не подвёл',
    },
    description: {
      en: "November 2026 was dry for 29 days. Then storm Argos brought more than half the month's rain on the 30th, the season's first snow on Troodos, and the month's busiest lightning.",
      el: 'Ο Νοέμβριος 2026 ήταν ξερός για 29 μέρες. Στις 30 η κακοκαιρία Argos έφερε πάνω από το μισό της βροχής του μήνα, τα πρώτα χιόνια στο Τρόοδος και τις περισσότερες αστραπές του μήνα.',
      ru: '29 дней ноябрь 2026 года был сухим. А 30-го шторм Argos принёс больше половины месячных осадков, первый снег на Троодосе и самые частые молнии за месяц.',
    },
  },
  {
    slug: '2026-11-01-october-2026-in-numbers',
    date: '2026-11-01',
    dataSetId: '30-OCT-2026',
    author: 'Vladimir Bugay',
    externalUrl: {
      en: 'https://kairika.info/articles/october-2026-in-numbers',
      el: 'https://kairika.info/el/articles/october-2026-in-numbers',
      ru: 'https://kairika.info/ru/articles/october-2026-in-numbers',
    },
    title: {
      en: 'October 2026 in numbers: 2.5 times the rain, and the sponge drank first',
      el: 'Ο Οκτώβριος 2026 σε αριθμούς: 2,5 φορές η κανονική βροχή, και το σφουγγάρι ρούφηξε πρώτο',
      ru: 'Октябрь 2026 в цифрах: дождя в 2,5 раза больше нормы, но первой напиталась губка',
    },
    description: {
      en: 'October 2026 brought Cyprus about 81 mm of rain, roughly 2.5 times normal, in three storm spells with 11 thunder days and unusually cool days. Then the question of where all that water went.',
      el: 'Ο Οκτώβριος 2026 έφερε στην Κύπρο περίπου 81 mm βροχής, περίπου 2,5 φορές το κανονικό, σε τρία κύματα κακοκαιρίας, με 11 μέρες καταιγίδας και ασυνήθιστα δροσερές μέρες. Μένει το ερώτημα: πού πήγε όλο αυτό το νερό;',
      ru: 'В октябре 2026 года на Кипре выпало около 81 мм осадков, примерно в 2,5 раза больше нормы: три штормовых периода, 11 грозовых дней и необычно прохладные дни. А дальше — вопрос: куда ушла вся эта вода?',
    },
  },
  {
    slug: '2026-10-09-cyprus-water-ins-and-outs',
    date: '2026-10-09',
    dataSetId: '30-SEP-2026',
    author: 'Vladimir Bugay',
    ogImage: true,
    title: {
      en: "Where Cyprus's Water Comes From, and Where It Goes",
      el: 'Από Πού Έρχεται το Νερό της Κύπρου και Πού Πηγαίνει',
      ru: 'Откуда на Кипре берётся вода и куда она уходит',
    },
    description: {
      en: 'Rain, dams, desalination, boreholes and recycled water on one side; taps, farms and evaporation on the other. A map of the whole system for 2024 shows why new desalination plants spare the dams only about 31 mln. m³ a year, not the 66 they can produce.',
      el: 'Βροχή, φράγματα, αφαλάτωση, γεωτρήσεις και ανακυκλωμένο νερό από τη μία· βρύσες, γεωργία και εξάτμιση από την άλλη. Ένας χάρτης ολόκληρου του συστήματος για το 2024 δείχνει γιατί οι νέες μονάδες αφαλάτωσης γλιτώνουν στα φράγματα μόνο περίπου 31 εκατ. κ.μ. τον χρόνο και όχι τα 66 που μπορούν να παράγουν.',
      ru: 'Дождь, водохранилища, опреснение, скважины и очищенные стоки с одной стороны; краны, поля и испарение — с другой. Карта всей системы за 2024 год показывает, почему новые опреснительные станции сберегут водохранилищам лишь около 31 млн. м³ в год, а не те 66, что они способны произвести.',
    },
  },
  {
    slug: '2026-10-01-happy-new-hydrological-year',
    date: '2026-10-01',
    dataSetId: '30-SEP-2026',
    author: 'Vladimir Bugay',
    ogImage: true,
    title: {
      en: 'Happy New Hydrological Year: 2025/26 in Review, and What the Dams Can Expect in 2026/27',
      el: 'Καλή Νέα Υδρολογική Χρονιά: Ο Απολογισμός του 2025/26 και τι Περιμένει τα Φράγματα το 2026/27',
      ru: 'С новым гидрологическим годом! Итоги 2025/26 и чего ждать дамбам в 2026/27',
    },
    description: {
      en: 'The 2025/26 water year began with the dams at a 17-year low and five months of below-normal rain, then brought a record-breaking spring, nine overflowing reservoirs and the wettest August since 1902. The dams end it 2.9 times fuller than a year ago, which is back to average, not to plenty, and they need about 77 mln. m³ of inflow in 2026/27 just to stay level.',
      el: 'Το υδρολογικό έτος 2025/26 ξεκίνησε με τα φράγματα στο χαμηλότερο σημείο 17 ετών και πέντε μήνες βροχών κάτω από το κανονικό. Ακολούθησαν μια άνοιξη-ρεκόρ, εννέα ταμιευτήρες που υπερχείλισαν και ο πιο βροχερός Αύγουστος από το 1902. Τα φράγματα κλείνουν τη χρονιά 2.9 φορές πιο γεμάτα από πέρυσι, δηλαδή πίσω στον μέσο όρο και όχι σε αφθονία, και το 2026/27 χρειάζονται περίπου 77 εκατ. κ.μ. εισροής μόνο για να μείνουν στα ίδια.',
      ru: 'Гидрологический год 2025/26 начался с минимума запасов за 17 лет и пяти месяцев осадков ниже нормы. Затем пришли рекордная весна, девять переполненных водохранилищ и самый дождливый август с 1902 года. Дамбы заканчивают год в 2.9 раза полнее, чем годом ранее, но это лишь возвращение к среднему, а не изобилие. В 2026/27 им нужно около 77 млн. м³ притока, только чтобы остаться на том же уровне.',
    },
  },
  {
    slug: '2026-09-25-summer-that-wouldnt-stay-dry',
    date: '2026-09-25',
    dataSetId: '25-SEP-2026',
    author: 'Vladimir Bugay',
    title: {
      en: "The Summer That Wouldn't Stay Dry: Record Rain, Record Late-Summer Inflow, and Achna Refills by Pipe",
      el: 'Το Καλοκαίρι που Δεν Έλεγε να Στεγνώσει: Βροχές-Ρεκόρ, Εισροές-Ρεκόρ και η Άχνα Γεμίζει από τον Αγωγό',
      ru: 'Лето, которое так и не стало сухим: рекордные дожди, рекордный приток, а Ахну наполняют по трубе',
    },
    description: {
      en: 'August 2026 was the wettest August in Cyprus since records began in 1902. Four Met Department gauges logged their wettest late summer on record, the dams took in 1.366 mln. m³ in August–September — 2.5 times the previous best — and Achna tripled in eleven days, not from its own record storm but from water piped in after the cabinet released 3 mln. m³ from the Southern Conveyor.',
      el: 'Ο Αύγουστος του 2026 ήταν ο πιο βροχερός Αύγουστος στην Κύπρο από το 1902. Τέσσερις σταθμοί του Τμήματος Μετεωρολογίας κατέγραψαν το πιο βροχερό τέλος καλοκαιριού στα χρονικά τους, τα φράγματα δέχτηκαν 1.366 εκατ. κ.μ. τον Αύγουστο–Σεπτέμβριο — 2.5 φορές το προηγούμενο ρεκόρ — και τα αποθέματα της Άχνας τριπλασιάστηκαν σε έντεκα μέρες, όχι από την καταιγίδα-ρεκόρ που έπεσε πάνω της αλλά από νερό του Νότιου Αγωγού.',
      ru: 'Август 2026 года стал самым дождливым августом на Кипре с начала наблюдений в 1902 году. Четыре станции Департамента метеорологии зафиксировали самый дождливый конец лета за всю историю измерений, в дамбы поступило 1.366 млн. м³ за август–сентябрь — в 2.5 раза больше прежнего рекорда, а запас Ахны за одиннадцать дней вырос втрое — не от рекордного ливня над ней самой, а благодаря воде из Южного водовода.',
    },
  },
  {
    slug: '2026-09-06-el-nino-cyprus-dams',
    date: '2026-09-06',
    dataSetId: '24-AUG-2026',
    author: 'Vladimir Bugay',
    title: {
      en: "The Strongest El Niño Since 1950 Is Coming. Cyprus's Dams Won't Notice.",
      el: "Έρχεται το Ισχυρότερο Ελ Νίνιο από το 1950. Τα Φράγματα της Κύπρου Δεν θα το Προσέξουν.",
      ru: 'Идёт сильнейший Эль-Ниньо с 1950 года. Кипрские дамбы этого не заметят.',
    },
    description: {
      en: 'NOAA gives a better than 90% chance of a very strong El Niño this winter. Seventy-six winters of Cyprus rainfall and thirty-nine of dam data say it makes no difference: the correlation is 0.05, the eight strongest El Niños averaged 82% of normal rain, and the two worst dam refills of the past decade were El Niño years.',
      el: 'Η NOAA δίνει πάνω από 90% πιθανότητα για πολύ ισχυρό Ελ Νίνιο αυτόν τον χειμώνα. Εβδομήντα έξι χειμώνες βροχοπτώσεων και τριάντα εννέα χρόνια δεδομένων φραγμάτων λένε ότι δεν κάνει διαφορά: συσχέτιση 0.05, τα οκτώ ισχυρότερα Ελ Νίνιο έφεραν κατά μέσο όρο 82% της κανονικής βροχής.',
      ru: 'NOAA даёт более 90% вероятности очень сильного Эль-Ниньо этой зимой. Семьдесят шесть зим осадков и тридцать девять лет данных по дамбам говорят, что разницы нет: корреляция 0.05, восемь сильнейших Эль-Ниньо принесли в среднем 82% нормы осадков.',
    },
  },
  {
    slug: '2026-08-24-last-week-of-summer',
    date: '2026-08-24',
    dataSetId: '24-AUG-2026',
    author: 'Vladimir Bugay',
    title: {
      en: 'The Summer the Dams Barely Drained: Cyprus Just Had Its Gentlest Drawdown in 39 Years',
      el: 'Το Καλοκαίρι που τα Φράγματα Δεν Άδειασαν: Η Ηπιότερη Πτώση σε Τριάντα Εννέα Χρόνια',
      ru: 'Лето, когда дамбы почти не мелели: самый медленный расход воды за 39 лет',
    },
    description: {
      en: 'Between 15 June and 24 August the 18 main dams gave up just 9.8% of their water — of the twenty-seven summers since 1988 that began with 100 mln. m³ or more, 2026 drained the slowest. Storage stands at 111.0 mln. m³ (38.2%), the seasonal peak came absurdly late in June, and the year still finishes 21st of 39, below the long-run average.',
      el: 'Από τις 15 Ιουνίου ως τις 24 Αυγούστου τα 18 κύρια φράγματα έχασαν μόλις το 9.8% του νερού τους — από τα είκοσι επτά καλοκαίρια μετά το 1988 που ξεκίνησαν με 100 εκατ. κ.μ. και πάνω, το 2026 ξόδεψε νερό πιο αργά απ\' όλα. Το απόθεμα είναι 111.0 εκατ. κ.μ. (38.2%), η εποχιακή κορύφωση ήρθε απίστευτα αργά, τον Ιούνιο, κι όμως η χρονιά βγαίνει μόλις εικοστή πρώτη στα τριάντα εννέα — κάτω από τον μέσο όρο.',
      ru: 'С 15 июня по 24 августа 18 основных дамб потеряли лишь 9.8% воды — из двадцати семи лет с 1988 года, входивших в лето со 100 млн. м³ и более, 2026-й расходовал воду медленнее всех. Запас — 111.0 млн. м³ (38.2%), сезонный пик пришёлся неприлично поздно, на июнь, и всё равно год занимает лишь 21-е место из 39, ниже среднего.',
    },
  },
  {
    slug: '2026-07-20-introducing-zen-mode',
    date: '2026-07-20',
    dataSetId: '20-JUL-2026',
    author: 'Vladimir Bugay',
    title: {
      en: "Introducing Zen Mode: It's 40°C Outside, So We Built a Page Where It's Always Raining",
      el: 'Παρουσιάζουμε το Zen Mode: Έχει 40°C Έξω, Οπότε Φτιάξαμε μια Σελίδα Όπου Πάντα Βρέχει',
      ru: 'Представляем дзен-режим: за окном 40°C, поэтому мы сделали страницу, где всегда идёт дождь',
    },
    description: {
      en: 'Cyprus is baking and the dams have begun their long summer exhale — about 1,727 litres gone every second. Zen Mode is a live, full-screen counter over real footage of flowing water from this spring: watch the island\'s savings drain in real time, listen to the rain, and then go close a tap.',
      el: 'Η Κύπρος ψήνεται και τα φράγματα άρχισαν τη μεγάλη καλοκαιρινή τους εκπνοή — περίπου 1.727 λίτρα χάνονται κάθε δευτερόλεπτο. Το Zen Mode είναι ένας ζωντανός μετρητής πάνω σε πραγματικά πλάνα νερού από φέτος την άνοιξη: δείτε τα αποθέματα να αδειάζουν σε πραγματικό χρόνο, ακούστε τη βροχή, και μετά κλείστε μια βρύση.',
      ru: 'Кипр печётся на жаре, и водохранилища начали свой долгий летний выдох — примерно 1 727 литров уходит каждую секунду. Дзен-режим — это живой полноэкранный счётчик поверх настоящих видео текущей воды, снятых этой весной: смотрите, как тают запасы острова, слушайте дождь — а потом закройте кран.',
    },
  },
  {
    slug: '2026-07-06-anatomy-of-cyprus-dams',
    date: '2026-07-06',
    dataSetId: '06-JUL-2026',
    author: 'Vladimir Bugay',
    title: {
      en: 'The Anatomy of a Cyprus Dam: 108 Reservoirs, a Sunken Church, and How to Read a Dam Wall',
      el: 'Η Ανατομία ενός Κυπριακού Φράγματος: 108 Ταμιευτήρες, μια Βυθισμένη Εκκλησία και Πώς να Διαβάζετε ένα Φράγμα',
      ru: 'Анатомия кипрской плотины: 108 водохранилищ, затонувшая церковь и как «читать» стену дамбы',
    },
    description: {
      en: 'Cyprus has more dams per square kilometre than almost any country in Europe. A field guide to all 21 of its major dams — earthfill, rockfill and hybrid — with the engineering, history and stories behind each wall, from Kouris\'s drowned village to Solea on the island\'s only permanent river.',
      el: 'Η Κύπρος έχει περισσότερα φράγματα ανά τετραγωνικό χιλιόμετρο από σχεδόν κάθε χώρα στην Ευρώπη. Ένας οδηγός για τα 21 μεγάλα φράγματα — χωμάτινα, λιθόρριπτα και υβριδικά — με τη μηχανική, την ιστορία και τις ιστορίες πίσω από κάθε φράγμα, από το βυθισμένο χωριό του Κούρη έως τη Σόλεα στον μοναδικό μόνιμο ποταμό του νησιού.',
      ru: 'В Кипре плотность плотин на квадратный километр выше, чем почти в любой стране Европы. Путеводитель по всем 21 крупным плотинам — земляным, каменно-набросным и смешанным — с инженерией, историей и сюжетами за каждой стеной: от затопленной деревни у Куриса до Солеа на единственной постоянной реке острова.',
    },
  },
  {
    slug: '2026-06-05-inflow-season-peak-plateau',
    date: '2026-06-05',
    dataSetId: '05-JUN-2026',
    author: 'Vladimir Bugay',
    title: {
      en: 'Peak Water: Cyprus Reservoirs Crest at a Two-Year High as the Inflow Season Hands Off to Summer',
      el: 'Στην Κορυφή: Τα Φράγματα Κύπρου Κορυφώνονται σε Υψηλό Διετίας Καθώς η Περίοδος Εισροής Παραδίδει τη Σκυτάλη στο Καλοκαίρι',
      ru: 'Пик воды: водохранилища Кипра вышли на двухлетний максимум, а сезон притока передаёт эстафету лету',
    },
    description: {
      en: 'Storage in the 18 main dams has flattened at 42.4% (123.4 mln. m³) — a two-year high and almost double last year. The 2025/26 inflow season delivered 112 mln. m³, the most in four years, with 86% of it arriving February–May and nine dams filling to 100%.',
      el: 'Η αποθήκευση στα 18 κύρια φράγματα σταθεροποιήθηκε στο 42.4% (123.4 ΕΚΜ) — υψηλό διετίας και σχεδόν διπλάσιο απ\' ό,τι πέρυσι. Η σεζόν 2025/26 απέδωσε 112 ΕΚΜ εισροής, την καλύτερη σε τέσσερα χρόνια, με το 86% να καταγράφεται το διάστημα Φεβρουαρίου–Μαΐου και εννέα φράγματα να φτάνουν στο 100%.',
      ru: 'Запас 18 основных дамб стабилизировался на 42.4% (123.4 МКМ) — двухлетний максимум и почти вдвое больше прошлогоднего. Сезон 2025/26 принёс 112 МКМ притока, лучший за четыре года: 86% поступило с февраля по май, девять дамб наполнились до 100%.',
    },
  },
  {
    slug: '2026-05-05-100mcm-seasonal-inflow',
    date: '2026-05-05',
    dataSetId: '05-MAY-2026',
    author: 'Vladimir Bugay',
    title: {
      en: '100 Million Cubic Metres of Inflow: Cyprus Reservoirs Cross a Line for the First Time in Four Years',
      el: '100 Εκατομμύρια Κυβικά Μέτρα Εισροής: Τα Φράγματα Κύπρου Ξεπερνούν Όριο για Πρώτη Φορά σε Τέσσερα Χρόνια',
      ru: '100 миллионов кубометров притока: водохранилища Кипра преодолели рубеж впервые за четыре года',
    },
    description: {
      en: 'Cumulative seasonal inflow since October has reached 100.88 mln. m³ — the first season above the line since 2021/22, driven by an April that ranked as the second-largest since 1987/88.',
      el: 'Η συνολική εποχιακή εισροή από τον Οκτώβριο έφτασε τα 100.88 ΕΚΜ — η πρώτη σεζόν πάνω από το όριο μετά το 2021/22, με Απρίλιο τον δεύτερο μεγαλύτερο από το 1987/88.',
      ru: 'Суммарный сезонный приток с октября достиг 100.88 МКМ — первый сезон выше отметки с 2021/22 года, благодаря апрелю, ставшему вторым по величине с 1987/88 года.',
    },
  },
  {
    slug: '2026-04-13-monopatia-dam-trails',
    date: '2026-04-13',
    dataSetId: '09-APR-2026',
    author: 'Vladimir Bugay',
    title: {
      en: 'From Water Levels to Hiking Trails: Introducing Monopatia — A Free Guide to 164 Cyprus Trails',
      el: 'Από τα Επίπεδα Νερού στα Μονοπάτια: Παρουσιάζουμε το Monopatia — Δωρεάν Οδηγός 164 Μονοπατιών Κύπρου',
      ru: 'От уровней воды к пешим тропам: представляем Monopatia — бесплатный гид по 164 маршрутам Кипра',
    },
    description: {
      en: 'Fragmata tracks dam water levels — now a companion project maps 164 hiking trails across Cyprus, including 7 trails at dam reservoirs. Free maps, GPS tracks, elevation profiles, and GPX downloads.',
      el: 'Το Fragmata παρακολουθεί τα φράγματα — τώρα ένα αδελφό έργο χαρτογραφεί 164 μονοπάτια πεζοπορίας σε όλη την Κύπρο, συμπεριλαμβανομένων 7 στα φράγματα. Δωρεάν χάρτες, GPS και GPX.',
      ru: 'Fragmata отслеживает уровни воды — теперь родственный проект картографирует 164 пешеходных маршрута по Кипру, включая 7 троп у водохранилищ. Бесплатные карты, GPS-треки и GPX.',
    },
  },
  {
    slug: '2026-04-07-100mcm-milestone',
    date: '2026-04-07',
    dataSetId: '07-APR-2026',
    author: 'Vladimir Bugay',
    title: {
      en: '100 Million Cubic Metres: Cyprus Reservoirs Cross a Milestone for the First Time in 20 Months',
      el: '100 Εκατομμύρια Κυβικά Μέτρα: Τα Φράγματα Κύπρου Ξεπερνούν Ορόσημο για Πρώτη Φορά σε 20 Μήνες',
      ru: '100 миллионов кубометров: водохранилища Кипра преодолели рубеж впервые за 20 месяцев',
    },
    description: {
      en: 'Total storage in Cyprus\'s 18 main dams crossed 100 mln. m³ on 7 April 2026 — the first time since August 2024. A season that began at 27 mln. m³ has delivered a remarkable recovery.',
      el: 'Η συνολική αποθήκευση στα 18 κύρια φράγματα Κύπρου ξεπέρασε τα 100 ΕΚΜ στις 7 Απριλίου 2026 — για πρώτη φορά από τον Αύγουστο 2024. Μια σεζόν που ξεκίνησε στα 27 ΕΚΜ απέδωσε αξιοσημείωτη ανάκαμψη.',
      ru: 'Суммарный запас 18 основных дамб Кипра превысил 100 МКМ 7 апреля 2026 года — впервые с августа 2024. Сезон, начавшийся на 27 МКМ, принёс впечатляющее восстановление.',
    },
  },
  {
    slug: '2026-03-31-nicosia-north-troodos-drought-free',
    date: '2026-03-31',
    dataSetId: '30-MAR-2026',
    author: 'Vladimir Bugay',
    title: {
      en: 'Drought Over North of Troodos: All Five Nicosia Dams Full — Xyliatos, Klirou, Solea, Kalopanagiotis and Tamassos Overflowing',
      el: 'Τέλος Ξηρασίας Βόρεια του Τροόδους: Και τα Πέντε Φράγματα της Λευκωσίας Γεμάτα — Ξυλιάτος, Κλήρου, Σόλεα, Καλοπαναγιώτης και Ταμασσός Υπερχειλίζουν',
      ru: 'Засуха отступила к северу от Троодоса: все пять никосийских дамб полны — Ксилиатос, Клиру, Солеа, Калопанайотис и Тамассос переполнены',
    },
    description: {
      en: 'Five dams north of the Troodos — Xyliatos, Kalopanagiotis, Klirou-Malounta, Solea, and Tamassos — are all at 100% capacity as of 31 March. For the Nicosia district, the drought is over.',
      el: 'Πέντε φράγματα βόρεια του Τροόδους — Ξυλιάτος, Καλοπαναγιώτης, Κλήρου-Μαλούντα, Σόλεα και Ταμασσός — βρίσκονται όλα στο 100% χωρητικότητας στις 30 Μαρτίου. Για την επαρχία Λευκωσίας, η ξηρασία έχει τελειώσει.',
      ru: 'Пять водохранилищ к северу от Троодоса — Ксилиатос, Калопанайотис, Клиру-Малунта, Солеа и Тамассос — все на 100% ёмкости по данным на 30 марта. Для района Никосии засуха завершилась.',
    },
  },
  {
    slug: '2026-04-03-kalavasos-southern-conveyor',
    date: '2026-04-03',
    dataSetId: '02-APR-2026',
    author: 'Vladimir Bugay',
    title: {
      en: 'Why Kalavasos Dam Drops When It Rains: The Southern Conveyor Explained',
      el: 'Γιατί το Φράγμα Καλαβασού Πέφτει Ενώ Βρέχει: Εξήγηση του Νότιου Αγωγού',
      ru: 'Почему уровень дамбы Калавасос падает, когда идёт дождь: объяснение Южного водовода',
    },
    description: {
      en: 'A reader noticed Kalavasos keeps dropping even after rainfall. The answer involves a deliberate WDD extraction strategy, the Southern Conveyor system, and alarming gaps in dam safety monitoring.',
      el: 'Ένας αναγνώστης παρατήρησε ότι ο Καλαβασός συνεχίζει να πέφτει ακόμα και μετά τη βροχή. Η απάντηση αφορά τη σκόπιμη στρατηγική άντλησης του ΤΑΥ, το σύστημα του Νότιου Αγωγού και ανησυχητικά κενά στην παρακολούθηση ασφάλειας φραγμάτων.',
      ru: 'Читатель заметил, что Калавасос продолжает снижаться даже после дождя. Ответ связан с намеренной стратегией откачки Департамента водного развития, системой Южного водовода и тревожными пробелами в мониторинге безопасности дамб.',
    },
  },
  {
    slug: '2026-03-27-famagusta-water-supply',
    date: '2026-03-27',
    dataSetId: '23-MAR-2026',
    author: 'Vladimir Bugay',
    title: {
      en: 'Where Does Protaras Get Its Water? Desalination, Pipes, and the Empty Dam That Was Never the Source',
      el: 'Από Πού Παίρνει Νερό η Πρωταράς; Αφαλάτωση, Αγωγοί και το Άδειο Φράγμα που Ποτέ δεν Ήταν η Πηγή',
      ru: 'Откуда Протарас берёт воду? Опреснение, трубопроводы и пустая дамба, которая никогда не была источником',
    },
    description: {
      en: 'Achna Dam has been empty for ages — so where does Protaras / Ayia Napa / Paralimni actually get its drinking water? The answer involves aging desalination plants, a single 50-year-old pipeline, and infrastructure projects that exist only on paper.',
      el: 'Το Φράγμα Αχνας είναι άδειο εδώ και χρόνια — πού παίρνει λοιπόν πόσιμο νερό η Πρωταράς / Αγία Νάπα / Παραλίμνι; Η απάντηση αφορά γηρασμένες μονάδες αφαλάτωσης, έναν μοναδικό αγωγό 50 ετών και έργα υποδομής που υπάρχουν μόνο στα χαρτιά.',
      ru: 'Дамба Ахна пуста уже давно — откуда тогда Протарас / Айя-Напа / Паралимни берут питьевую воду? Ответ связан со стареющими опреснительными установками, единственным 50-летним трубопроводом и инфраструктурными проектами, существующими только на бумаге.',
    },
  },
  {
    slug: '2026-03-23-reserves-exceed-last-year',
    date: '2026-03-23',
    dataSetId: '23-MAR-2026',
    author: 'Vladimir Bugay',
    title: {
      en: 'Cyprus Reservoirs Exceed Last Year for the First Time — 12 mln. m³ in 3 Days, Xyliatos Overflows',
      el: 'Τα φράγματα Κύπρου ξεπέρασαν πέρυσι για πρώτη φορά — 12 εκ. m³ σε 3 ημέρες, ο Ξυλιάτος υπερχείλισε',
      ru: 'Водохранилища Кипра впервые превысили прошлогодний уровень — 12 млн. м³ за 3 дня, Ксилиатос вышел из берегов',
    },
    description: {
      en: 'Exceptional Troodos rainfall delivers 12 mln. m³ in 72 hours, pushing total storage to 26.9% — above last year for the first time this season.',
      el: 'Εξαιρετικές βροχοπτώσεις Τροόδους αποδίδουν 12 εκ. m³ σε 72 ώρες, ανεβάζοντας αποθέματα στο 26.9% — πάνω από πέρυσι για πρώτη φορά φέτος.',
      ru: 'Исключительные осадки на Троодосе приносят 12 млн. м³ за 72 часа, поднимая общий запас до 26.9% — впервые в этом сезоне выше прошлогоднего уровня.',
    },
  },
  {
    slug: '2026-03-02-cyprus-reservoirs-forecast',
    date: '2026-03-02',
    dataSetId: '02-MAR-2026',
    author: 'Vladimir Bugay',
    title: {
      en: 'Cyprus Reservoirs at 20.6% with Forecast Down to 7% — But 38 Years of Data Promise a Turnaround',
      el: 'Ταμιευτήρες Κύπρου στο 20.6% με πρόβλεψη πτώσης στο 7% — Αλλά 38 χρόνια δεδομένων υπόσχονται ανάκαμψη',
      ru: 'Водохранилища Кипра: 20.6% и прогноз до 7% — но данные за 38 лет обещают разворот',
    },
    description: {
      en: 'Analysis of current Cyprus reservoir levels and forecast based on 38 years of hydrological data.',
      el: 'Ανάλυση τρεχόντων επιπέδων ταμιευτήρων Κύπρου και πρόβλεψη βάσει 38 ετών υδρολογικών δεδομένων.',
      ru: 'Анализ текущего состояния водохранилищ Кипра и прогноз на основе 38 лет гидрологических данных.',
    },
  },
  {
    slug: '2026-03-18-drought-retreating',
    date: '2026-03-18',
    dataSetId: '18-MAR-2026',
    author: 'Vladimir Bugay',
    title: {
      en: 'Is the Drought Retreating? 12 of 21 Cyprus Reservoirs Exceed Last Year\'s Levels',
      el: 'Υποχωρεί η ξηρασία; 12 από 21 ταμιευτήρες Κύπρου ξεπέρασαν τα περυσινά επίπεδα',
      ru: 'Засуха отступает? 12 из 21 водохранилища Кипра превысили прошлогодний уровень',
    },
    description: {
      en: 'Updated Fragmata analysis: forecast improved, water deficit unlikely.',
      el: 'Ενημερωμένη ανάλυση Fragmata: η πρόβλεψη βελτιώθηκε, το έλλειμμα νερού απίθανο.',
      ru: 'Обновлённый анализ Fragmata: прогноз улучшился, дефицит маловероятен.',
    },
  },
];

/** Everything the /articles list shows, including external articles. */
export function getAllArticles(): ArticleMeta[] {
  return [...ARTICLES].filter((a) => !a.hidden).sort((a, b) => b.date.localeCompare(a.date));
}

/** Articles that have a page on this site (neighbour links, sitemap, static params). */
export function getLocalArticles(): ArticleMeta[] {
  return getAllArticles().filter((a) => !a.externalUrl);
}

export function getArticleBySlug(slug: string): ArticleMeta | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

// Cyprus calendar date, so a day-dated article appears at Cyprus midnight whatever the reader's clock.
export function cyprusToday(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Nicosia' }).format(new Date());
}

export function getLatestPublishedArticle(today: string = cyprusToday()): ArticleMeta | undefined {
  return getAllArticles().find((a) => a.date <= today);
}

export function getAllArticleSlugs(): string[] {
  return getLocalArticles().map((a) => a.slug);
}
