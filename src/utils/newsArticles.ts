import type { Locale } from './locale';

export const NEWS_TOPICS = ['reservoirs', 'desalination', 'irrigation', 'policy', 'weather'] as const;
export type NewsTopic = (typeof NEWS_TOPICS)[number];

export interface NewsArticle {
  title: string;
  url: string;
  lang: Locale;
  source: string;
  /** Publication date, YYYY-MM-DD, as stated on the article page. */
  date: string;
  /** reservoirs = levels/inflows, desalination = plants/supply, irrigation = farming water,
   *  policy = government plans/funding, weather = rain/climate. */
  topic: NewsTopic;
}

export const newsArticles: NewsArticle[] = [
  // English
  { title: 'Desalination cannot be the sole solution to Cyprus’ water scarcity, Kokkinos warns', url: 'https://cyprus-mail.com/2026/12/04/desalination-cannot-be-the-sole-solution-to-cyprus-water-scarcity-kokkinos-warns', lang: 'en', source: 'Cyprus Mail', date: '2026-12-04', topic: 'desalination' },
  { title: 'MPs unconvinced by government explanations over Mazotos desalination plant', url: 'https://cyprus-mail.com/2026/12/02/mps-unconvinced-by-government-explanations-over-mazotos-desalination-plant', lang: 'en', source: 'Cyprus Mail', date: '2026-12-02', topic: 'desalination' },
  { title: 'Heavy rain causes flooding in Larnaca', url: 'https://cyprus-mail.com/2026/12/01/heavy-rain-causes-flooding-in-larnaca', lang: 'en', source: 'Cyprus Mail', date: '2026-12-01', topic: 'weather' },
  { title: 'MPs unanimously approve new water management law', url: 'https://cyprus-mail.com/2026/11/19/mps-unanimously-approve-new-water-management-law', lang: 'en', source: 'Cyprus Mail', date: '2026-11-19', topic: 'policy' },
  { title: 'Mazotos Desalination Dispute Intensifies as Works Suspended', url: 'https://en.politis.com.cy/news/environment/1071084/mazotos-desalination-dispute-intensifies-as-works-suspended', lang: 'en', source: 'Politis', date: '2026-11-19', topic: 'desalination' },
  { title: 'Mazotos residents reject compensation measures over desalination plant', url: 'https://cyprus-mail.com/2026/11/03/mazotos-residents-reject-compensation-measures-over-desalination-plant', lang: 'en', source: 'Cyprus Mail', date: '2026-11-03', topic: 'desalination' },
  { title: 'Agriculture Ministry Budget Rises to €532m, With 43% Allocated to Water', url: 'https://en.politis.com.cy/news/environment/1061681/agriculture-ministry-budget-rises-to-eur532m-with-43-allocated-to-water', lang: 'en', source: 'Politis', date: '2026-11-02', topic: 'policy' },
  { title: 'Reservoir levels rise to 35.1% after rainfall', url: 'https://cyprus-mail.com/2026/10/30/reservoir-levels-rise-to-35-1-after-rainfall', lang: 'en', source: 'Cyprus Mail', date: '2026-10-30', topic: 'reservoirs' },
  { title: 'Cyprus Reservoir Levels Rise After Early Rainfall, but Water Concerns Remain', url: 'https://en.politis.com.cy/news/environment/1060401/cyprus-reservoir-levels-rise-after-early-rainfall-but-water-concerns-remain', lang: 'en', source: 'Politis', date: '2026-10-30', topic: 'reservoirs' },
  { title: 'Fire brigade responds to 78 calls in 24 hours, 13 flood related', url: 'https://cyprus-mail.com/2026/10/15/fire-brigade-responds-to-78-calls-in-24-hours-13-flood-related', lang: 'en', source: 'Cyprus Mail', date: '2026-10-15', topic: 'weather' },

  // Greek
  { title: 'Καμπανάκι Κομισιόν για την Κύπρο: Πρωταθλήτρια στην υδατική στενότητα', url: 'https://dialogos.com.cy/kampanaki-komision-gia-tin-kypro-protathlitria-stin-ydatiki-stenotita/', lang: 'el', source: 'Dialogos', date: '2026-12-03', topic: 'policy' },
  { title: 'Εικόνες-βίντεο: Άσπρισε το Τρόοδος, κοκκίνισε η θάλασσα του Πρωταρά - Έντονες βροχοπτώσεις στο νησί', url: 'https://dialogos.com.cy/eikones-vinteo-asprise-to-troodos-kokkinise-i-thalassa-toy-protara-entones-vrochoptoseis-sto-nisi/', lang: 'el', source: 'Dialogos', date: '2026-11-30', topic: 'weather' },
  { title: 'Οδηγοί προσοχή! Καταρρακτώδεις βροχές στο Ζύγι, περιορισμένη η ορατότητα', url: 'https://www.alphanews.live/cyprus/odigoi-prosochi-katarraktodeis-vroches-sto-zygi-periorismeni-i-oratotita/', lang: 'el', source: 'AlphaNews', date: '2026-11-30', topic: 'weather' },
  { title: 'Ηλιάνα Τόφα για μονάδα αφαλάτωσης στον Μαζωτό: Κανονικά συνεχίζονται οι εργασίες - Έγιναν όλες οι περιβαλλοντικές μελέτες', url: 'https://www.politis.com.cy/cyprus/perivallon/1071790/hliana-tofa-ghia-monada-afalatosis-ston-mazoto-kanonika-sinekhizontai-oi-erghasies-eghinan-oles-oi-perivallontikes-meletes-ikhitiko', lang: 'el', source: 'Πολίτης', date: '2026-11-20', topic: 'desalination' },
  { title: '«Ξύπνησαν» νωρίς οι ποταμοί της Κύπρου: Αισιοδοξία για τις εισροές στα φράγματα - Τριπλάσιο νερό σε σχέση με πέρυσι', url: 'https://www.politis.com.cy/cyprus/perivallon/1060393/ksypnisan-noris-oi-potami-tis-kyproy-aisiodoksia-ghia-tis-eisroes-sta-fraghmata-triplasio-nero-se-skhesi-me-persi', lang: 'el', source: 'Πολίτης', date: '2026-10-30', topic: 'reservoirs' },
  { title: 'Φράγματα: Από το 10,7% στο 35,1% η πληρότητα, πόσο νερό έφεραν οι τελευταίες βροχές', url: 'https://www.alphanews.live/cyprus/fragmata-apo-to-107-sto-351-i-plirotita-poso-nero-eferan-oi-teleftaies-vroches/', lang: 'el', source: 'AlphaNews', date: '2026-10-30', topic: 'reservoirs' },
  { title: 'Έντονες βροχοπτώσεις, χωρίς πλημμύρες στη Λεμεσό – Τί λέει ο ΕΟΑΛ', url: 'https://dialogos.com.cy/entones-vrochoptoseis-choris-plimmyres-sti-lemeso-ti-leei-o-eoal/', lang: 'el', source: 'Dialogos', date: '2026-12-01', topic: 'weather' },
  { title: 'Τέταρτη ημέρα έντασης στον Μαζωτό: Υπό αστυνομική περιφρούρηση οι εργασίες για την μονάδα αφαλάτωσης', url: 'https://www.alphanews.live/cyprus/tetarti-imera-entasis-ston-mazoto-ypo-astynomiki-perifrourisi-oi-ergasies-gia-tin-monada-afalatosis/', lang: 'el', source: 'AlphaNews', date: '2026-11-19', topic: 'desalination' },
  { title: 'Καιρική αστάθεια: Πότε αναμένονται βροχές και πώς θα κινηθεί η θερμοκρασία μέχρι την Κυριακή', url: 'https://www.alphanews.live/cyprus/kairiki-astatheia-pote-anamenontai-vroches-kai-pos-tha-kinithei-i-thermokrasia-mechri-tin-kyriaki/', lang: 'el', source: 'AlphaNews', date: '2026-11-26', topic: 'weather' },
  { title: 'Ίδια τέλη νερού και τιμωρητικές χρεώσεις για υπερκατανάλωση: Τι αλλάζει με πρόταση του Υπουργείου Εσωτερικών', url: 'https://www.alphanews.live/cyprus/idia-teli-nerou-kai-timoritikes-chreoseis-gia-yperkatanalosi-ti-allazei-me-nomoschedio-tou-ypourgeiou-esoterikon/', lang: 'el', source: 'AlphaNews', date: '2026-11-18', topic: 'policy' },

  // Russian
  { title: 'Сильные дожди на Кипре вызвали наводнения, перебои с электричеством и ограничения движения', url: 'https://cyprusbutterfly.com.cy/news/silnyie-dozhdi-kipre-vyizvali-navodneniya', lang: 'ru', source: 'Cyprus Butterfly', date: '2026-10-15', topic: 'weather' },
  { title: '14 и 15 октября на Кипр обрушатся ливни и сильные грозы', url: 'https://evropakipr.com/novosti/14-i-15-oktyabrya-na-kipr-obrushatsya-livni-i-silnye-grozy', lang: 'ru', source: 'Европа Кипр', date: '2026-10-13', topic: 'weather' },
];
