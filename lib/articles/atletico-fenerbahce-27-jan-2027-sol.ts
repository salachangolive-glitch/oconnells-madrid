import { ADDRESS, HOURS, MAPS_URL, SITE_NAME } from "@/lib/venue";

export type AtletiFenerLocale = "tr" | "en";

export type AtletiFenerCopy = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  upcomingBadge: string;
  upcomingText: string;
  addressLabel: string;
  solLine: string;
  hoursLine: string;
  mapsCta: string;
  sections: {
    title: string;
    paras?: string[];
    list?: string[];
  }[];
  linksTitle: string;
  links: { href: string; label: string }[];
  otherLang: { href: string; label: string; lang: string };
  screeningName: string;
};

export const ATLETICO_FENERBAHCE_2027 = {
  paths: {
    tr: "/tr/atletico-madrid-fenerbahce-bulusma-noktasi-sol",
    en: "/news/atletico-madrid-fenerbahce-fans-meeting-point-sol",
  },
  throughYmd: "2027-01-27",
  published: "2026-12-23",
  /** Official UEFA v5 API (match 2049685): 2027-01-27T20:00:00Z = 21:00 CET */
  startDate: "2027-01-27T21:00:00+01:00",
  sportsEventName: "Atlético de Madrid vs Fenerbahçe SK — UEFA Champions League",
  homeTeam: "Atlético de Madrid",
  awayTeam: "Fenerbahçe SK",
  venue: "Estadio Metropolitano",
  mapsUrl: MAPS_URL,
  copy: {
    tr: {
      title: "Atlético Madrid – Fenerbahçe Madrid buluşma noktası (Sol)",
      description:
        "27 Ocak 2027 Çarşamba (21:00 Madrid) Atlético de Madrid – Fenerbahçe maçı için Puerta del Sol'a bir dakikadan kısa mesafede buluşma noktası: O'Connell St, Calle de Espoz y Mina, 7.",
      eyebrow: "UEFA Champions League · 27 Ocak 2027 Çarşamba · Sol",
      h1: "Atlético de Madrid – Fenerbahçe: Madrid merkezde buluşma noktası",
      lead: "27 Ocak 2027 Çarşamba günü Madrid'de oynanacak UEFA Champions League karşılaşması için şehre gelen Fenerbahçe taraftarlarına yönelik pratik Sol rehberi. O'Connell St, Puerta del Sol'a bir dakikadan kısa mesafede merkezi bir buluşma noktasıdır.",
      upcomingBadge: "Yaklaşan maç · 27 Ocak 2027 Çarşamba",
      upcomingText:
        "Atlético de Madrid – Fenerbahçe SK, UEFA Champions League Lig Aşaması 8. Hafta: 27 Ocak 2027 Çarşamba, Madrid saatiyle 21:00 (İstanbul saatiyle 23:00), Estadio Metropolitano. O'Connell St Çarşamba günü 18:00–03:00 arasında açıktır.",
      addressLabel: `${SITE_NAME} · ${ADDRESS.full}`,
      solLine: "Puerta del Sol'a bir dakikadan kısa mesafede · Madrid merkez",
      hoursLine: `Çarşamba açılış saatleri: ${HOURS.monThu.open}–${HOURS.monThu.close} (Madrid saati)`,
      mapsCta: "Yol tarifi al (Google Maps)",
      sections: [
        {
          title: "Maç bilgileri ve saatler",
          list: [
            "Karşılaşma: Atlético de Madrid – Fenerbahçe SK (UEFA Champions League, Lig Aşaması 8. Hafta).",
            "Tarih: 27 Ocak 2027 Çarşamba.",
            "Başlama saati: 21:00 CET (Madrid yerel saati) · 23:00 (İstanbul saati).",
            "Stadyum: Estadio Metropolitano, Madrid.",
            "O'Connell St Çarşamba saatleri: 18:00–03:00 (Calle de Espoz y Mina, 7, 28012 Madrid).",
          ],
        },
        {
          title: "Maç öncesi Sol'da buluşma",
          paras: [
            "Madrid merkezde konaklayan veya şehir gezisinden sonra stadyuma birlikte geçmek isteyen taraftarlar için Puerta del Sol en kolay buluşma alanıdır. O'Connell St, Sol meydanından yürüyerek bir dakikadan kısa mesafede, Calle de Espoz y Mina, 7 adresinde yer alır.",
            "Çarşamba günü kapılar 18:00'de açılır. Maç öncesi gruptaki arkadaşlarınızla tek bir merkezi noktada toplanıp metroyla stadyuma doğru hareket edebilirsiniz. Maça gitmeyen taraftarlar için ekranlarımızda günün büyük spor karşılaşmaları takip edilebilir.",
          ],
        },
        {
          title: "Sol'dan Estadio Metropolitano'ya metro ile ulaşım",
          paras: [
            "Estadio Metropolitano'ya Madrid merkezden en rahat ulaşım Metro de Madrid ağıyla sağlanır. Maç günlerinde yoğunluk olacağından stadyuma en geç 19:30 civarında yola çıkmanız zaman kazandırır.",
          ],
          list: [
            "Sol istasyonundan Metro Hat 2 (kırmızı, Cuatro Caminos yönü) ile Canal istasyonuna gidin.",
            "Canal istasyonunda Metro Hat 7 (turuncu, Hospital del Henares yönü) hattına aktarma yapın ve doğrudan Estadio Metropolitano durağında inin.",
            "Toplam yolculuk süresi aktarma dahil ortalama 35–40 dakikadır.",
            "Alternatif olarak Sol'dan Hat 2 (Las Rosas yönü) ile son durak Las Rosas'a gidip yaklaşık 15 dakika yürüyerek stadyuma ulaşabilirsiniz.",
          ],
        },
        {
          title: "Maç sonrası Sol merkeze dönüş",
          paras: [
            "Karşılaşma yaklaşık 22:50 civarında sona erer. Metro de Madrid seferleri gece 01:30'a kadar devam eder; Estadio Metropolitano istasyonundan Hat 7 (Pitis yönü) ile Canal'a, oradan Hat 2 ile tekrar Sol'a dönebilirsiniz.",
            "O'Connell St Çarşamba gecesi 03:00'e kadar açıktır. Stadyumdan Sol merkeze döndükten sonra arkadaş grubunuzla buluşmak için Calle de Espoz y Mina, 7 adresine birkaç adımda ulaşabilirsiniz.",
          ],
        },
      ],
      linksTitle: "Faydalı bağlantılar",
      links: [
        { href: "/whats-on", label: "Haftalık spor takvimi (What's On)" },
        { href: "/location", label: "Konum ve ulaşım (Calle de Espoz y Mina, 7)" },
        { href: "/news/atletico-madrid-fenerbahce-fans-meeting-point-sol", label: "Read this guide in English" },
      ],
      otherLang: {
        href: "/news/atletico-madrid-fenerbahce-fans-meeting-point-sol",
        label: "English version",
        lang: "en",
      },
      screeningName: "Atlético de Madrid – Fenerbahçe SK · Sol buluşma noktası",
    },
    en: {
      title: "Atlético de Madrid v Fenerbahçe: fans meeting point near Sol",
      description:
        "Travelling to Madrid for Atlético de Madrid v Fenerbahçe SK on Wednesday 27 January 2027 (21:00)? Meet less than a minute from Puerta del Sol at O'Connell St, Espoz y Mina 7.",
      eyebrow: "UEFA Champions League · Wednesday 27 January 2027 · Sol",
      h1: "Atlético de Madrid v Fenerbahçe: meeting point near Sol",
      lead: "Practical matchday guide for visiting supporters in Madrid for UEFA Champions League Matchday 8 on Wednesday 27 January 2027. O'Connell St sits less than a minute from Puerta del Sol at Calle de Espoz y Mina, 7.",
      upcomingBadge: "Upcoming match · Wednesday 27 January 2027",
      upcomingText:
        "Atlético de Madrid v Fenerbahçe SK, UEFA Champions League League Phase Matchday 8: Wednesday 27 January 2027, 21:00 Madrid time (23:00 Istanbul time) at Estadio Metropolitano. O'Connell St is open Wednesday 18:00–03:00.",
      addressLabel: `${SITE_NAME} · ${ADDRESS.full}`,
      solLine: "Less than a minute from Puerta del Sol · Central Madrid",
      hoursLine: `Wednesday opening hours: ${HOURS.monThu.open}–${HOURS.monThu.close} (Madrid time)`,
      mapsCta: "Get directions (Google Maps)",
      sections: [
        {
          title: "Match details and kick-off time",
          list: [
            "Fixture: Atlético de Madrid v Fenerbahçe SK (UEFA Champions League, League Phase Matchday 8).",
            "Date: Wednesday 27 January 2027.",
            "Kick-off: 21:00 CET (Madrid local time) · 23:00 (Istanbul time).",
            "Stadium: Estadio Metropolitano, Madrid.",
            "O'Connell St Wednesday hours: 18:00–03:00 (Calle de Espoz y Mina, 7, 28012 Madrid).",
          ],
        },
        {
          title: "Meeting in Sol before kick-off",
          paras: [
            "Puerta del Sol is the simplest central landmark in Madrid for groups staying across different neighbourhoods. O'Connell St is less than a minute on foot from the square on Calle de Espoz y Mina, 7.",
            "Doors open at 18:00 on Wednesday. Meet your group in the centre before heading east to Estadio Metropolitano, or stay in Sol to follow the night's live sport on our screens if you are not travelling to the stadium.",
          ],
        },
        {
          title: "Getting from Sol to Estadio Metropolitano by Metro",
          paras: [
            "Metro de Madrid is the most reliable way to reach Estadio Metropolitano on a European night. Leave Sol around 19:30 to allow plenty of time for matchday queues around the ground.",
          ],
          list: [
            "From Sol station, take Metro Line 2 (red, towards Cuatro Caminos) to Canal.",
            "Change at Canal onto Metro Line 7 (orange, towards Hospital del Henares) straight to Estadio Metropolitano station.",
            "Total journey time is roughly 35–40 minutes including the interchange.",
            "Alternatively, take Line 2 eastbound to Las Rosas (terminus) and walk roughly 15 minutes to the stadium.",
          ],
        },
        {
          title: "Returning to Sol after the final whistle",
          paras: [
            "Full time is expected around 22:50. Metro de Madrid runs until 01:30, so you can return via Line 7 (towards Pitis) to Canal and Line 2 back to Sol.",
            "O'Connell St stays open until 03:00 on Wednesday nights, less than a minute from the Sol Metro exit at Calle de Espoz y Mina, 7.",
          ],
        },
      ],
      linksTitle: "Useful links",
      links: [
        { href: "/whats-on", label: "What's On this week" },
        { href: "/location", label: "Location & directions (Espoz y Mina 7)" },
        { href: "/tr/atletico-madrid-fenerbahce-bulusma-noktasi-sol", label: "Bu rehberi Türkçe okuyun" },
      ],
      otherLang: {
        href: "/tr/atletico-madrid-fenerbahce-bulusma-noktasi-sol",
        label: "Türkçe rehber",
        lang: "tr",
      },
      screeningName: "Atlético de Madrid v Fenerbahçe SK · Meeting point near Sol",
    },
  } satisfies Record<AtletiFenerLocale, AtletiFenerCopy>,
} as const;
