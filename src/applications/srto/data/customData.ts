import { ServerTimeOffset } from "../components/header/header-new";
import { SimRailDataTypes } from "../types/simrail-api";
import { Screen, Server } from '../types/types';

export const DEV_TRAIN: SimRailDataTypes.FilteredTrainData[] = [
  // {
  //   TrainNoLocal: 'TR1L',
  //   Type: 'O-II-A-I',
  //   StartStation: 'Katowice',
  //   EndStation: 'Warszawa',
  //   Vehicles: ["Impuls/36wed-007"],
  //   TrainData: {
  //     ControlledBySteamID: '76561198147577290',
  //     ControlledByXboxID: null,
  //     Velocity: 5,
  //     SignalInFront: '2426_LCH_M',
  //     DistanceToSignalInFront: 20,
  //     SignalInFrontSpeed: 40,
  //   },
  //   ControlledBy: 'user'
  // },
  // {
  //   TrainNoLocal: 'TR1R',
  //   Type: 'O-II-A-I',
  //   StartStation: 'Katowice',
  //   EndStation: 'Warszawa',
  //   Vehicles: ["Impuls/36wed-007"],
  //   TrainData: {
  //     ControlledBySteamID: null,
  //     ControlledByXboxID: null,
  //     Velocity: 5,
  //     SignalInFront: '2432_LK_G1',
  //     DistanceToSignalInFront: 20,
  //     SignalInFrontSpeed: 0,
  //   },
  //   ControlledBy: 'user'
  // },
  // {
  //   TrainNoLocal: 'TR2L',
  //   Type: 'O-II-A-I',
  //   StartStation: 'Katowice',
  //   EndStation: 'Warszawa',
  //   Vehicles: ["Impuls/36wed-007"],
  //   TrainData: {
  //     ControlledBySteamID: null,
  //     ControlledByXboxID: null,
  //     Velocity: 50,
  //     SignalInFront: '2432_LK_K2',
  //     DistanceToSignalInFront: 20,
  //     SignalInFrontSpeed: 0,
  //   },
  //   ControlledBy: 'user'
  // },
  // {
  //   TrainNoLocal: 'TR2R',
  //   Type: 'O-II-A-I',
  //   StartStation: 'Katowice',
  //   EndStation: 'Warszawa',
  //   Vehicles: ["Impuls/36wed-007"],
  //   TrainData: {
  //     ControlledBySteamID: null,
  //     ControlledByXboxID: null,
  //     Velocity: 50,
  //     SignalInFront: '2432_LK_G4',
  //     DistanceToSignalInFront: 20,
  //     SignalInFrontSpeed: 0,
  //   },
  //   ControlledBy: 'user'
  // },
  // {
  //   TrainNoLocal: 'TR3L',
  //   Type: 'O-II-A-I',
  //   StartStation: 'Katowice',
  //   EndStation: 'Warszawa',
  //   Vehicles: ["Impuls/36wed-007"],
  //   TrainData: {
  //     ControlledBySteamID: null,
  //     ControlledByXboxID: null,
  //     Velocity: 250,
  //     SignalInFront: '2432_LK_K6',
  //     DistanceToSignalInFront: 20,
  //     SignalInFrontSpeed: 0,
  //   },
  //   ControlledBy: 'user'
  // },
  // {
  //   TrainNoLocal: 'TR3R',
  //   Type: 'O-II-A-I',
  //   StartStation: 'Katowice',
  //   EndStation: 'Warszawa',
  //   Vehicles: ["Impuls/36wed-007"],
  //   TrainData: {
  //     ControlledBySteamID: null,
  //     ControlledByXboxID: null,
  //     Velocity: 2500,
  //     SignalInFront: '2432_LK_G8',
  //     DistanceToSignalInFront: 20,
  //     SignalInFrontSpeed: 0,
  //   },
  //   ControlledBy: 'user'
  // },
]

export const serverListOnAbortOrEmpty: SimRailDataTypes.ServerData[] = [
  {
      "ServerCode": "cz1",
      "ServerName": "CZ1 (Česky)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "cz11",
      "ServerName": "CZ11 (Česky)",
      "ServerRegion": "Europe",
      "IsActive": false,

  },
  {
      "ServerCode": "de1",
      "ServerName": "DE1 (Deutsch) [KEINE EVENTS]",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "de11",
      "ServerName": "DE11 (Deutsch)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "de2",
      "ServerName": "DE2 (Deutsch)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "de3",
      "ServerName": "DE3 (Deutsch)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "fr1",
      "ServerName": "FR1 (Français)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "fr11",
      "ServerName": "FR11 (Français)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "int1",
      "ServerName": "INT1 (International, Europe) [NO EVENTS]",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "int11",
      "ServerName": "INT11 (International, Europe)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "int2",
      "ServerName": "INT2 (International, Europe)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "int3",
      "ServerName": "INT3 (International, North America)",
      "ServerRegion": "North_America",
      "IsActive": false,
  },
  {
      "ServerCode": "int4",
      "ServerName": "INT4 (International, Europe)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "int5",
      "ServerName": "INT5 (International, Europe)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "int6",
      "ServerRegion": "Asia",
      "ServerName": "INT6 (International, Asia)",
      "IsActive": false,
  },
  {
      "ServerCode": "int9",
      "ServerName": "INT9 (TESTING & TRAINING SERVER) [No moderation]",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "ku1",
      "ServerName": "KU1 SERVER LOAD TEST",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "pl1",
      "ServerName": "PL1 (Polski) [Dla zaawansowanych]",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "pl11",
      "ServerName": "PL11 (Polski)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "pl2",
      "ServerName": "PL2 (Polski)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "pl3",
      "ServerName": "PL3 (Polski) [BEZ WYDARZEŃ]",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "pl5",
      "ServerName": "PL5 (Polski)",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "xbx1",
      "ServerName": "Xbox Polski 1",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "xbx2",
      "ServerName": "Xbox International 1",
      "ServerRegion": "Europe",
      "IsActive": false,
  },
  {
      "ServerCode": "xbx3-off",
      "ServerName": "Xbox International 2",
      "ServerRegion": "Europe",
      "IsActive": false,
  }
]

export const screenList: Screen[] = [
  {
    screenid: 'screen1',
    screenBadge: 'S1',
    screenTitle: 'Katowice - Włoszczowa Północ',
    screenText: 'Katowice - Dąbrowa Górnicza - Łazy - Zawiercie - Myszków / Góra Włodowska - Psary - Włoszczowa Północ'
  },
  {
    screenid: 'screen2',
    screenBadge: 'S2',
    screenTitle: 'Góra Włodowska - Warszawa',
    screenText: 'Włoszczowa Północ - Opoczno Południe - Grodzisk Mazowiecki - Warszawa'
  },
  {
    screenid: 'screen3',
    screenBadge: 'S3',
    screenTitle: 'Sędzice - Gałkówek',
    screenText: 'Sędzice - Łódź Kaliska - Zgierz -> Łódź North - Łódź Widzew - Łódź Olechów - Gałkówek'
  },
  {
    screenid: 'screen4',
    screenBadge: 'S4',
    screenTitle: 'Rozprza - Pruszków',
    screenText: 'Rozprza - Rokiciny - Koluszki - Skierniewice - Żyrardów - Pruszków'
  },
  {
    screenid: 'screen5',
    screenBadge: 'S5',
    screenTitle: 'Sędziszów - Kraków Główny',
    screenText: 'Sędziszów / Psary - Kozłów - Tunel - Słomniki - Niedźwiedź - Zastów - Kraków Główny',
    soonPlayable: true
  },
  {
    screenid: 'screen6',
    screenBadge: 'S6',
    screenTitle: 'Staszic - Sędziszów',
    screenText: 'Staszic - Sosn. Dańdówka - Juliusz - Dorota - Dąb. Górn. Wschodnia - Sławków - Tunel - Sędziszów'
  },
  {
    screenid: 'screen7',
    screenBadge: 'S7',
    screenTitle: 'Dęblin - Chełm',
    screenText: 'Dęblin - Puławy - Lublin Główny - Świdnik - Rejowiec - Chełm'
  },
]

export const serverList: Server[] = [
    {
      ServerCode: "cz1"
    },
    {
      ServerCode: "cz11",
      isLublin: true
    },
    {
      ServerCode: "de1"
    },
    {
      ServerCode: "de11",
      isLublin: true
    },
    {
      ServerCode: "de2"
    },
    {
      ServerCode: "de3",
      isLublin: true
    },
    {
      ServerCode: "fr1"
    },
    {
      ServerCode: "fr11",
      isLublin: true
    },
    {
      ServerCode: "int1"
    },
    {
      ServerCode: "int11",
      isLublin: true
    },
    {
      ServerCode: "int2"
    },
    {
      ServerCode: "int3"
    },
    {
      ServerCode: "int4"
    },
    {
      ServerCode: "int5",
      isLublin: true
    },
    {
      ServerCode: "int6",
      isLublin: true
    },
    {
      ServerCode: "int9"
    },
    {
      ServerCode: "ku1"
    },
    {
      ServerCode: "pl1"
    },
    {
      ServerCode: "pl11",
      isLublin: true
    },
    {
      ServerCode: "pl2"
    },
    {
      ServerCode: "pl3"
    },
    {
      ServerCode: "pl5",
      isLublin: true
    },
    {
      ServerCode: "xbx1"
    },
    {
      ServerCode: "xbx2"
    },
    {
      ServerCode: "xbx3-off"
    }
]

//? ONLY USE AS A FALLBACK IF API NOT AVAILABLE
export const serverTimeOffsetFallback: ServerTimeOffset = {
    "cz1": 1,
    "cz11": 1,
    "de1": 1,
    "de2": -5,
    "de3": -7,
    "de11": 1,
    "fr1": 1,
    "fr11": 1,
    "int1": 0,
    "int2": 1,
    "int3": -8,
    "int4": 12,
    "int5": -7,
    "int6": 9,
    "int9": -3,
    "int11": 1,
    "ku1": -1,
    "pl1": -7,
    "pl2": -3,
    "pl3": 1,
    "pl5": 7,
    "pl11": -7
}