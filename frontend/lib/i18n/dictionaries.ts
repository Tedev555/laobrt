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
      drive: "ຂັບລົດ",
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

    // Drive page
    drivePage: {
      title: "ລົງທະບຽນເປັນຄົນຂັບ",
      subtitle: "ແບ່ງປັນການເດີນທາງ, ເຊື່ອມຕໍ່ຜູ້ໂດຍສານກັບ BRT",
      stepPersonal: "ຂໍ້ມູນສ່ວນຕົວ",
      stepVehicle: "ຍານພາຫະນະ",
      stepRoute: "ເສັ້ນທາງ",
      stepSchedule: "ຕາຕະລາງ",
      name: "ຊື່ເຕັມ",
      phone: "ເບີໂທລະສັບ",
      phonePlaceholder: "020 XXXX XXXX",
      idDocType: "ປະເພດເອກະສານ",
      passport: "ໜັງສືຜ່ານແດນ",
      nationalId: "ບັດປະຈຳຕົວ",
      familyBook: "ປຶ້ມສຳມະໂນຄົວ",
      idDocNumber: "ເລກທີ່ເອກະສານ",
      vehicleMake: "ຍີ່ຫໍ້",
      vehicleModel: "ລຸ່ນ",
      vehicleColor: "ສີ",
      vehiclePlate: "ປ້າຍທະບຽນ",
      availableSeats: "ບ່ອນນັ່ງວ່າງ",
      origin: "ຈຸດເລີ່ມຕົ້ນ",
      destination: "ຈຸດໝາຍປາຍທາງ",
      selectStations: "ເລືອກສະຖານີ BRT ຕາມເສັ້ນທາງຂອງທ່ານ",
      recurring: "ປະຈຳ",
      oneOff: "ຄັ້ງດຽວ",
      outbound: "ຂາໄປ",
      returnTrip: "ຂາກັບ",
      startTime: "ເວລາເລີ່ມ",
      endTime: "ເວລາສິ້ນສຸດ",
      dayOfWeek: "ວັນໃນອາທິດ",
      date: "ວັນທີ",
      addSchedule: "ເພີ່ມຕາຕະລາງ",
      removeSchedule: "ລຶບ",
      submit: "ລົງທະບຽນ",
      success: "ລົງທະບຽນສຳເລັດ!",
      successDetail: "ທ່ານໄດ້ລົງທະບຽນເປັນຄົນຂັບສຳເລັດແລ້ວ.",
      back: "ກັບຄືນ",
      next: "ຕໍ່ໄປ",
      phoneError: "ເບີໂທຕ້ອງເລີ່ມດ້ວຍ 020 ແລະ ມີຢ່າງໜ້ອຍ 10 ຕົວເລກ",
      requiredError: "ກະລຸນາຕື່ມຂໍ້ມູນນີ້",
      stationRequired: "ກະລຸນາເລືອກຢ່າງໜ້ອຍ 1 ສະຖານີ",
      scheduleRequired: "ກະລຸນາເພີ່ມຢ່າງໜ້ອຍ 1 ຕາຕະລາງ",
      days: ["ອາທິດ", "ຈັນ", "ອັງຄານ", "ພຸດ", "ພະຫັດ", "ສຸກ", "ເສົາ"],
      submitting: "ກຳລັງລົງທະບຽນ...",
      errorSubmitting: "ລົງທະບຽນບໍ່ສຳເລັດ. ກະລຸນາລອງໃໝ່.",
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
      drive: "Drive",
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

    drivePage: {
      title: "Become a Driver",
      subtitle: "Share your commute, connect riders to BRT",
      stepPersonal: "Personal Info",
      stepVehicle: "Vehicle",
      stepRoute: "Route",
      stepSchedule: "Schedule",
      name: "Full Name",
      phone: "Phone Number",
      phonePlaceholder: "020 XXXX XXXX",
      idDocType: "ID Document Type",
      passport: "Passport",
      nationalId: "National ID",
      familyBook: "Family Book",
      idDocNumber: "Document Number",
      vehicleMake: "Make",
      vehicleModel: "Model",
      vehicleColor: "Color",
      vehiclePlate: "Plate Number",
      availableSeats: "Available Seats",
      origin: "Origin",
      destination: "Destination",
      selectStations: "Select BRT stations along your route",
      recurring: "Recurring",
      oneOff: "One-off Trip",
      outbound: "Outbound",
      returnTrip: "Return",
      startTime: "Start Time",
      endTime: "End Time",
      dayOfWeek: "Day of Week",
      date: "Date",
      addSchedule: "Add Schedule",
      removeSchedule: "Remove",
      submit: "Register as Driver",
      success: "Registration Complete!",
      successDetail: "You have been registered as a driver successfully.",
      back: "Back",
      next: "Next",
      phoneError: "Phone must start with 020 and be at least 10 digits",
      requiredError: "This field is required",
      stationRequired: "Select at least one station",
      scheduleRequired: "Add at least one schedule",
      days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const,
      submitting: "Submitting...",
      errorSubmitting: "Registration failed. Please try again.",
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
  nav: { home: string; stations: string; schedule: string; routes: string; drive: string; about: string };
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
  drivePage: {
    title: string; subtitle: string;
    stepPersonal: string; stepVehicle: string; stepRoute: string; stepSchedule: string;
    name: string; phone: string; phonePlaceholder: string;
    idDocType: string; passport: string; nationalId: string; familyBook: string; idDocNumber: string;
    vehicleMake: string; vehicleModel: string; vehicleColor: string; vehiclePlate: string; availableSeats: string;
    origin: string; destination: string; selectStations: string;
    recurring: string; oneOff: string; outbound: string; returnTrip: string;
    startTime: string; endTime: string; dayOfWeek: string; date: string;
    addSchedule: string; removeSchedule: string;
    submit: string; success: string; successDetail: string; back: string; next: string;
    phoneError: string; requiredError: string; stationRequired: string; scheduleRequired: string;
    days: readonly string[]; submitting: string; errorSubmitting: string;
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
