export type Locale = "lo" | "en";

export const dictionaries = {
  lo: {
    // Meta
    siteTitle: "BRT ວຽງຈັນ",
    siteDescription: "ຂໍ້ມູນລົດເມ BRT ສຳລັບນະຄອຫຼວງວຽງຈັນ, ລາວ",

    // Nav
    nav: {
      home: "ໜ້າຫຼັກ",
      stations: "ສະຖານີ",
      schedule: "ຕາຕະລາງ",
      routes: "ເສັ້ນທາງ",
      about: "ກ່ຽວກັບ",
    },

    // Home page
    home: {
      title: "BRT ວຽງຈັນ",
      subtitle: "ລົດເມ BRT ວຽງຈັນ",
      freeRidesUntil: "ຂີ່ຟຣີ ຈົນຮອດ 9 ພຶດສະພາ 2026",
      freeTrialStarts: (date: string) => `ທົດລອງຟຣີ ເລີ່ມ ${date}`,
      dongdok: "ດົງໂດກ",
      talatSao: "ຕະຫຼາດເຊົ້າ",
      findStation: "ຊອກຫາສະຖານີ",
      fullSchedule: "ຕາຕະລາງເຕັມ",
      connectingRoutes: "ເສັ້ນທາງເຊື່ອມຕໍ່",
      systemInfo: "ຂໍ້ມູນລະບົບ",
      route: "ເສັ້ນທາງ",
      stations: "ສະຖານີ",
      electricBuses: "ລົດເມໄຟຟ້າ",
      dailyService: "ບໍລິການປະຈຳວັນ",
    },

    // Stations page
    stationsPage: {
      title: "ສະຖານີ",
      subtitle: "19 ປ້າຍຢຸດ ຕາມເສັ້ນທາງ ດົງໂດກ–ຕະຫຼາດເຊົ້າ",
      errorLoading: "ບໍ່ສາມາດໂຫຼດສະຖານີໄດ້. ກະລຸນາກວດສອບ backend.",
      noStations: "ບໍ່ພົບສະຖານີ.",
      searchPlaceholder: "ຊອກຫາສະຖານີ...",
      north: "ເໜືອ",
      south: "ໃຕ້",
      noMatch: (query: string) => `ບໍ່ພົບສະຖານີ "${query}"`,
      terminus: "ປາຍທາງ",
      getDirections: "ເບິ່ງເສັ້ນທາງ",
    },

    // Schedule page
    schedulePage: {
      title: "ຕາຕະລາງ",
      subtitle: "ຄວາມຖີ່ຂອງລົດເມ ຕາມເສັ້ນທາງ ດົງໂດກ–ຕະຫຼາດເຊົ້າ",
      daily: "ປະຈຳວັນ",
      errorLoading: "ບໍ່ສາມາດໂຫຼດຕາຕະລາງໄດ້. ກະລຸນາກວດສອບ backend.",
      noData: "ບໍ່ມີຂໍ້ມູນຕາຕະລາງ.",
      northbound: "ຂາຂຶ້ນ (ຕະຫຼາດເຊົ້າ → ດົງໂດກ)",
      southbound: "ຂາລົງ (ດົງໂດກ → ຕະຫຼາດເຊົ້າ)",
    },

    // Routes page
    routesPage: {
      title: "ເສັ້ນທາງເຊື່ອມຕໍ່",
      subtitle: "ເສັ້ນທາງລົດເມ feeder ທີ່ເຊື່ອມຕໍ່ກັບ BRT",
      errorLoading: "ບໍ່ສາມາດໂຫຼດເສັ້ນທາງໄດ້. ກະລຸນາກວດສອບ backend.",
      noRoutes: "ບໍ່ພົບເສັ້ນທາງເຊື່ອມຕໍ່.",
      everyMin: (min: number) => `ທຸກໆ ${min} ນາທີ`,
      launched: (date: string) => `ເປີດໃຫ້ບໍລິການ ${date}`,
    },

    // About page
    aboutPage: {
      title: "ກ່ຽວກັບ BRT ວຽງຈັນ",
      errorLoading: "ບໍ່ສາມາດໂຫຼດຂໍ້ມູນລະບົບໄດ້. ກະລຸນາກວດສອບ backend.",
      overview: "ພາບລວມ",
      routeLength: "ຄວາມຍາວເສັ້ນທາງ",
      stations: "ສະຖານີ",
      fleet: "ຝູງລົດ",
      capacity: "ຄວາມຈຸ",
      operatingHours: "ເວລາໃຫ້ບໍລິການ",
      routeLabel: "ເສັ້ນທາງ",
      busType: "ປະເພດລົດ",
      freeTrialPeriod: "ໄລຍະທົດລອງຟຣີ",
      currentlyActive: "ກຳລັງໃຊ້ງານ",
      trialPeriod: "ໄລຍະທົດລອງ",
      normalFaresBegin: (date: string) => `ຄ່າໂດຍສານປົກກະຕິເລີ່ມ ${date}`,
      busSpecifications: "ຂໍ້ມູນສະເພາະຂອງລົດ",
      length: "ຄວາມຍາວ",
      doors: "ປະຕູ",
      doorsDetail: "ປະຕູ (2 ແຕ່ລະຝັ່ງ)",
      manufacturer: "ຜູ້ຜະລິດ",
      guidance: "ການນຳທາງ",
      laneRules: "ກົດລະບຽບເລນ",
      exclusiveHours: "ເວລາສະເພາະ",
      openToTraffic: "ເປີດໃຫ້ການຈະລາຈອນ",
      exceptions: "ຂໍ້ຍົກເວັ້ນ:",
      phase2Expansion: "ການຂະຫຍາຍໄລຍະ 2",
      target: "ເປົ້າໝາຍ:",
      via: "ຜ່ານ",
      majorRoadsServed: "ຖະໜົນຫຼັກ",
      projectBackground: "ພື້ນຖານໂຄງການ",
      project: "ໂຄງການ",
      totalInvestment: "ການລົງທຶນທັງໝົດ",
      futureUpgrade: "ການຍົກລະດັບໃນອະນາຄົດ",
      supportedBy: "ສະໜັບສະໜູນໂດຍ:",
      million: "ລ້ານ",
      buses: "ຄັນ",
      seatsBus: "ບ່ອນນັ່ງ/ຄັນ",
      meters: "ແມັດ",
      daily: "ປະຈຳວັນ",
    },

    // Shared / components
    common: {
      toDongdok: "ໄປດົງໂດກ",
      toTalatSao: "ໄປຕະຫຼາດເຊົ້າ",
      peak: "ຊົ່ວໂມງເລັ່ງ",
      offPeak: "ນອກຊົ່ວໂມງເລັ່ງ",
      everyMin: (min: number) => `ທຸກໆ ${min} ນາທີ`,
      min: "ນາທີ",
      serviceClosed: "ປິດບໍລິການ",
      nextServiceAt: "ບໍລິການຕໍ່ໄປ ເວລາ 6:00",
      km: "ກມ",
    },
  },

  en: {
    siteTitle: "BRT Vientiane",
    siteDescription: "Bus Rapid Transit information for Vientiane, Laos",

    nav: {
      home: "Home",
      stations: "Stations",
      schedule: "Schedule",
      routes: "Routes",
      about: "About",
    },

    home: {
      title: "BRT Vientiane",
      subtitle: "Bus Rapid Transit — Vientiane",
      freeRidesUntil: "Free rides until 9 May 2026",
      freeTrialStarts: (date: string) => `Free trial starts ${date}`,
      dongdok: "Dongdok",
      talatSao: "Talat Sao",
      findStation: "Find Station",
      fullSchedule: "Full Schedule",
      connectingRoutes: "Connecting Routes",
      systemInfo: "System Info",
      route: "Route",
      stations: "Stations",
      electricBuses: "Electric buses",
      dailyService: "Daily service",
    },

    stationsPage: {
      title: "Stations",
      subtitle: "19 stops along the Dongdok–Talat Sao corridor",
      errorLoading: "Unable to load stations. Make sure the backend is running.",
      noStations: "No stations found.",
      searchPlaceholder: "Search stations...",
      north: "North",
      south: "South",
      noMatch: (query: string) => `No stations match "${query}"`,
      terminus: "Terminus",
      getDirections: "Get Directions",
    },

    schedulePage: {
      title: "Schedule",
      subtitle: "Bus frequencies for the Dongdok–Talat Sao corridor",
      daily: "daily",
      errorLoading: "Unable to load schedules. Make sure the backend is running.",
      noData: "No schedule data available.",
      northbound: "Northbound (Talat Sao → Dongdok)",
      southbound: "Southbound (Dongdok → Talat Sao)",
    },

    routesPage: {
      title: "Connecting Routes",
      subtitle: "Feeder bus routes that connect to the BRT corridor",
      errorLoading: "Unable to load routes. Make sure the backend is running.",
      noRoutes: "No connecting routes found.",
      everyMin: (min: number) => `Every ${min} min`,
      launched: (date: string) => `Launched ${date}`,
    },

    aboutPage: {
      title: "About BRT Vientiane",
      errorLoading: "Unable to load system information. Make sure the backend is running.",
      overview: "Overview",
      routeLength: "Route length",
      stations: "Stations",
      fleet: "Fleet",
      capacity: "Capacity",
      operatingHours: "Operating hours",
      routeLabel: "Route",
      busType: "Bus type",
      freeTrialPeriod: "Free Trial Period",
      currentlyActive: "Currently active",
      trialPeriod: "Trial period",
      normalFaresBegin: (date: string) => `Normal fares begin ${date}`,
      busSpecifications: "Bus Specifications",
      length: "Length",
      doors: "Doors",
      doorsDetail: "Doors (2 on each side)",
      manufacturer: "Manufacturer",
      guidance: "Guidance",
      laneRules: "Lane Rules",
      exclusiveHours: "Exclusive hours",
      openToTraffic: "Open to traffic",
      exceptions: "Exceptions:",
      phase2Expansion: "Phase 2 Expansion",
      target: "Target:",
      via: "via",
      majorRoadsServed: "Major Roads Served",
      projectBackground: "Project Background",
      project: "Project",
      totalInvestment: "Total investment",
      futureUpgrade: "Future upgrade",
      supportedBy: "Supported by:",
      million: "million",
      buses: "buses",
      seatsBus: "seats/bus",
      meters: "meters",
      daily: "daily",
    },

    common: {
      toDongdok: "To Dongdok",
      toTalatSao: "To Talat Sao",
      peak: "Peak",
      offPeak: "Off-peak",
      everyMin: (min: number) => `Every ${min} min`,
      min: "min",
      serviceClosed: "Service closed",
      nextServiceAt: "Next service at 6:00 AM",
      km: "km",
    },
  },
} as const;

// Structural type that both locales satisfy
export type Dictionary = {
  siteTitle: string;
  siteDescription: string;
  nav: { home: string; stations: string; schedule: string; routes: string; about: string };
  home: {
    title: string; subtitle: string; freeRidesUntil: string;
    freeTrialStarts: (date: string) => string;
    dongdok: string; talatSao: string; findStation: string; fullSchedule: string;
    connectingRoutes: string; systemInfo: string; route: string; stations: string;
    electricBuses: string; dailyService: string;
  };
  stationsPage: {
    title: string; subtitle: string; errorLoading: string; noStations: string;
    searchPlaceholder: string; north: string; south: string;
    noMatch: (query: string) => string; terminus: string; getDirections: string;
  };
  schedulePage: {
    title: string; subtitle: string; daily: string; errorLoading: string;
    noData: string; northbound: string; southbound: string;
  };
  routesPage: {
    title: string; subtitle: string; errorLoading: string; noRoutes: string;
    everyMin: (min: number) => string; launched: (date: string) => string;
  };
  aboutPage: {
    title: string; errorLoading: string; overview: string; routeLength: string;
    stations: string; fleet: string; capacity: string; operatingHours: string;
    routeLabel: string; busType: string; freeTrialPeriod: string;
    currentlyActive: string; trialPeriod: string;
    normalFaresBegin: (date: string) => string;
    busSpecifications: string; length: string; doors: string; doorsDetail: string;
    manufacturer: string; guidance: string; laneRules: string; exclusiveHours: string;
    openToTraffic: string; exceptions: string; phase2Expansion: string; target: string;
    via: string; majorRoadsServed: string; projectBackground: string; project: string;
    totalInvestment: string; futureUpgrade: string; supportedBy: string;
    million: string; buses: string; seatsBus: string; meters: string; daily: string;
  };
  common: {
    toDongdok: string; toTalatSao: string; peak: string; offPeak: string;
    everyMin: (min: number) => string; min: string; serviceClosed: string;
    nextServiceAt: string; km: string;
  };
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.lo;
}
