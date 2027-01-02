import { ScreenData } from "../../types/mapdata-types";

/* =================================================================================================
    SCREEN 6 = STASZIC - SOSN.DANDOWKA - JULIUSZ - DAB.GROM.WSCHODNIA - SLAWKOW - TUNEL - SEDZISZOW
   ================================================================================================= */

const STATION_TRACK_COLOR = 'rgb(255, 255, 255)';
const OUT_OF_STATION_TRACK_COLOR = 'rgb(120, 120, 120)'
const NON_PLAYABLE_TRACKS_COLOR = 'rgb(60, 60, 60)'

export const SCREEN6_DATA: ScreenData.ScreenDataProps = {
    "ADDITIONAL_ELEMENTS": {
        "TRACKS": [
            {
                color: 'orange',
                commands: [
                    //? Wschodia Right Bridge
                    'M2076,581 LINE2083,581 LINE2101,563 LINE2101,556',
                    'M2099,604 LINE2099,597 LINE2117,579 LINE2124,579',
                    //? Koziol / DTA Bridge
                    'M740,720 DRD5-5 LR20 DRU5-5',
                    'M740,760 DRU5-5 LR20 DRD5-5',
                    //? DTA Bridge
                    'M740,840 DRD5-5 LR20 DRU5-5',
                    'M740,860 DRU5-5 LR20 DRD5-5',
                    //? LK65 TUNEL - KOZLOW Bridge
                    'M266,1485 DRD5-5 LD40 DLD5-5',
                    'M284,1485 DLD5-5 LD40 DRD5-5',


                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            // {
            //     annotationType: 'differentScreenMarker',
            //     nodePos: { x: 635, y: 45 },
            //     text: 'LK171 - Panewnik'
            // },
            // {
            //     annotationType: 'differentScreenMarker',
            //     nodePos: { x: 585, y: 235 },
            //     text: 'LK653 - Katowice Ochojec'
            // },
            // {
            //     annotationType: 'differentScreenMarker',
            //     nodePos: { x: 565, y: 65 },
            //     text: 'LK142 - Katowice Ligota'
            // },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 300, y: 85 },
                text: 'LK142 - Tychy'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 730, y: 405 },
                text: 'LK163 - Sosnowiec Maczki'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 920, y: 525 },
                text: 'LK133 - Sosnowiec Maczki'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1830, y: 65 },
                text: 'LK138 - Katowice'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 10, y: 485 },
                text: 'LK62 - Sosnowiec Główny'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1230, y: 245 },
                text: 'LK162 - D.G. Huta Katowice'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 2320, y: 365 },
                text: 'LK133 - D.G. Huta Katowice'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1380, y: 715 },
                text: 'LK154 - Łazy Łc'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 620, y: 1105 },
                text: 'LK156 - Borowa Górka'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1960, y: 1325 },
                text: 'LK8 - Miechów'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 760, y: 1465 },
                text: 'LK64 - Psary'
            },
            {
                annotationType: 'trackBreakMarker',
                breakLetters: [
                    { first: { x: 1750, y: 145 }, second: { x: 20, y: 575 } },       // [A] Stawiska <-> Sosnowiec Dańdówka
                    { first: { x: 1905, y: 260 }, second: { x: 1435, y: 510 } },       // [B] Dąbrowa Górnicza Strzemieszyce <-> Dabrowa Gornicza Wschodnia
                    { first: { x: 1385, y: 540 }, second: { x: 1800, y: 340 } },       // [C] Dorota <-> Dąbrowa Górnicza Południowa
                    { first: { x: 2180, y: 520 }, second: { x: 370, y: 800 } },       // [D] Dabrowa Gornicza Wschodnia <-> Kozioł
                    { first: { x: 2180, y: 650 }, second: { x: 20, y: 990 } },       // [E] Dabrowa Gornicza Wschodnia <-> Slawkow
                    { first: { x: 2520, y: 980 }, second: { x: 20, y: 1210 } },       // [F] Jaroszowiec Olkuski <-> Zarzecze APO
                    { first: { x: 2540, y: 1135 }, second: { x: 20, y: 1410 } },       // [G] Tunel <-> Kozłów LK65
                    { first: { x: 2540, y: 1320 }, second: { x: 20, y: 1470 } },       // [H] Tunel <-> Kozłów
                ]
            }
        ]
    },
    "1637_StA_KATOWICEMUCHWIECSTASZIC": {
        "TRACKS": [
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    'M10,100 DOT5-5-10 SPR10 LR100',
                    'M10,120 DOT5-5-10 SPR10 LR35 SWUP20',
                    'M10,140 DOT5-5-10 SPR10 LR40',
                    'M10,160 DOT5-5-10 SPR10 LR15 SWUP20',
                    'M10,180 DOT5-5-10 SPR10 LR35 SWUP40 LR15 SWUP40',
                    'M10,200 DOT5-5-10 SPR10 LR60',
                    'M10,220 DOT5-5-10 SPR10 LR40',
                    'M10,240 DOT5-5-10 SPR10 LR20',
                    'M10,260 DOT5-5-10 SPR10 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20 LR15 SWUP100',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS
            {
                signalName: 'StA_A',
                signalPos: { x: '215', y: '100' },
                trainPos: { x: '230', y: '100' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS
            {
                signalName: 'StA_L',
                signalPos: { x: '115', y: '100' },
                trainPos: { x: '100', y: '100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_K',
                signalPos: { x: '115', y: '120' },
                trainPos: { x: '100', y: '120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_J',
                signalPos: { x: '115', y: '140' },
                trainPos: { x: '100', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_H',
                signalPos: { x: '115', y: '160' },
                trainPos: { x: '100', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_G',
                signalPos: { x: '115', y: '180' },
                trainPos: { x: '100', y: '180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_F',
                signalPos: { x: '115', y: '200' },
                trainPos: { x: '100', y: '200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_E',
                signalPos: { x: '115', y: '220' },
                trainPos: { x: '100', y: '220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_D',
                signalPos: { x: '115', y: '240' },
                trainPos: { x: '100', y: '240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_C',
                signalPos: { x: '115', y: '260' },
                trainPos: { x: '100', y: '260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Katowice Muchowiec Staszic',
                    prefix: 'StA',
                    pos: { x: 160, y: 60 },
                    posFlipped: { x: 160, y: 300 }
                },
            },
        ]
    },
    "4096_Ssc_STASZIC": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M565,120 LR5 DOT5-5-10',
                    'M520,120 SWDN10 LR10 BUFF-R',
                    'M520,140 SWDN10 LR10 BUFF-R',
                    // TOR 1O/S
                    'M485,100 LR20 SWUP20 LR15 SPR10 DOT5-5-10',

                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M365,100 DOT5-5-10',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 1M
                    'M470,100 LR15 SWDN20 LR60',
                    //^ TOR 1S - TOR 25
                    'M470,140 LR75 SWUP20 LR15 SWUP20 LR15',
                    // SW3
                    'M535,120 SWUP20 LR30',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Ssc_C',
                signalPos: { x: '470', y: '100' },
                trainPos: { x: '455', y: '100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ssc_D',
                signalPos: { x: '470', y: '140' },
                trainPos: { x: '455', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Ssc_E',
                signalPos: { x: '525', y: '80' },
                trainPos: { x: '540', y: '80' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ssc_B',
                signalPos: { x: '585', y: '100' },
                trainPos: { x: '600', y: '100' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Staszic',
                    prefix: 'Ssc',
                    pos: { x: 515, y: 50 },
                    posFlipped: { x: 515, y: 180 }
                },
            },
        ]
    },
    "KATOWICEMUCHOWIECSTASZIC_STASZIC_KMB": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M225,100 LR115 SWDN40 LR115',
                    'M595,100 LR225',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "1636_KMB_KATOWICEMUCHKMB": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M725,80 DOT5-5-10 SPR10 LR20',
                    'M725,60 DOT5-5-10 SPR10 LR55',
                    'M865,60 LINE885,80',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TRACK ABOVE
                    'M865,80 LINE885,60 LR15',
                    //~ TRACK BELOW
                    'M830,100 LR15 SWUP20 LR50',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'KMB_Y21',
                signalPos: { x: '830', y: '60' },
                trainPos: { x: '815', y: '60' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'KMB_Y23',
                signalPos: { x: '830', y: '80' },
                trainPos: { x: '815', y: '80' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'KMB_Y25',
                signalPos: { x: '830', y: '100' },
                trainPos: { x: '815', y: '100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'KMB_M',
                signalPos: { x: '900', y: '60' },
                trainPos: { x: '915', y: '60' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5100 m
                    { distanceToSignal: 3000, x: 1090, y: 60 },
                    { distanceToSignal: 500, x: 915, y: 60 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'KMB_L',
                signalPos: { x: '900', y: '80' },
                trainPos: { x: '915', y: '80' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5100 m
                    { distanceToSignal: 3000, x: 1090, y: 100 },
                    { distanceToSignal: 500, x: 915, y: 80 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Katowice Much. KMB',
                    prefix: 'KMB',
                    pos: { x: 870, y: 30 },
                    posFlipped: { x: 870, y: 130 }
                },
            },
        ]
    },
    "KMB_KATOWICEJANOW": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M910,60 LR275',
                    'M910,80 LR135 SWDN20 LR135',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "1618_KJw_KATOWICEJANOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //~ T4
                    'M1195,80 BUFF-L LR65',
                    'M1215,80 SWUP20 LR15 SWDN20',
                    'M1225,80 SWDN10 LR15 BUFF-R',
                    //~ T2
                    'M1195,120 BUFF-L LR65',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ T3
                    'M1195,60 LR65',
                    //~ T1
                    'M1195,100 LR65',

                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'KJw_H',
                signalPos: { x: '1195', y: '60' },
                trainPos: { x: '1180', y: '60' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5100 m
                    { distanceToSignal: 3000, x: 1005, y: 60 },
                    { distanceToSignal: 500, x: 1180, y: 60 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'KJw_Z',
                signalPos: { x: '1195', y: '100' },
                trainPos: { x: '1180', y: '100' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5100 m
                    { distanceToSignal: 3000, x: 1005, y: 80 },
                    { distanceToSignal: 500, x: 1180, y: 100 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'KJw_A',
                signalPos: { x: '1260', y: '60' },
                trainPos: { x: '1275', y: '60' },
                // DISTANCE TO MAIN SIGNAL: ~2100 m
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'KJw_W',
                signalPos: { x: '1260', y: '100' },
                trainPos: { x: '1275', y: '100' },
                // DISTANCE TO MAIN SIGNAL: ~2100 m
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Katowice Janów',
                    prefix: 'KJw',
                    pos: { x: 1228, y: 30 },
                    posFlipped: { x: 1235, y: 145 }
                },
                trackLabels: [
                    { text: '3', pos: { x: 1228, y: 60 } },
                    // { text: '4', pos: { x: 1228, y: 80 } },
                    { text: '1', pos: { x: 1228, y: 100 } },
                    // { text: '2', pos: { x: 1228, y: 120 } },
                ]
            },
        ]
    },
    "KATOWICEJANOW_STAWISKA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1260,80 LR220',
                    'M1260,120 LR220',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1270,60 LR200',
                    'M1270,100 LR200',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "4104_Sk_STAWISKA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //~ T2
                    'M1480,80 LR30',
                    'M2090,180 LR15 BUFF-R',
                    //~ T4
                    'M1480,120 LR70',
                    // SW28
                    'M1500,120 SWUP20',

                ]
            },
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1830,140 DOT5-5-10',

                    // SW2 - Myslowice
                    'M1950,140 SWUP20 LR15 SPR10 LR130 SWDN40',
                    // T3
                    'M1480,60 LR120 SPR10 LR195 SWDN100 LR270 UTLU20 LL100 SPL10 LL35',

                    // SW21
                    'M1580,80 SWUP20'
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T4 - Myslowice
                    'M1510,80 LR90 SPR10 LR180 SWDN100 LR295 SWUP20 LR35',
                    // T2
                    'M1480,100 LR120',
                    // SW23
                    'M1560,100 SWUP20',
                    // SW29 - SW24
                    'M1480,60 LR20 SWDN20 LR15 SWDN20 LR15 SWDN20 LR55'
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Sk1_A',
                signalPos: { x: '1935', y: '140' },
                trainPos: { x: '1920', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk_M',
                signalPos: { x: '1480', y: '60' },
                trainPos: { x: '1465', y: '60' },
                // DISTANCE TO MAIN SIGNAL: ~2100 m
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk_E',
                signalPos: { x: '1480', y: '100' },
                trainPos: { x: '1465', y: '100' },
                // DISTANCE TO MAIN SIGNAL: ~2100 m
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY & EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Sk1_O',
                signalPos: { x: '1970', y: '120' },
                trainPos: { x: '1985', y: '120' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk1_H',
                signalPos: { x: '1970', y: '140' },
                trainPos: { x: '1985', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk_L',
                signalPos: { x: '1600', y: '60' },
                trainPos: { x: '1615', y: '60' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk_K',
                signalPos: { x: '1600', y: '80' },
                trainPos: { x: '1615', y: '80' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk_D',
                signalPos: { x: '1600', y: '100' },
                trainPos: { x: '1615', y: '100' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5100 m
                    { distanceToSignal: 3000, x: 25, y: 540 },
                    { distanceToSignal: 500, x: 1615, y: 100 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk_X',
                signalPos: { x: '1600', y: '120' },
                trainPos: { x: '1615', y: '120' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5100 m
                    { distanceToSignal: 3000, x: 25, y: 560 },
                    { distanceToSignal: 500, x: 1615, y: 120 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk1_B',
                signalPos: { x: '2130', y: '160' },
                trainPos: { x: '2145', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Stawiska',
                    prefix: 'Sk',
                    pos: { x: 1620, y: 30 },
                    posFlipped: { x: 1620, y: 160 }
                },
            },
        ]
    },
    "MW_MYSLOWICE": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M2370,120 LR15 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 1
                    'M2355,80 LR80 SPR10 DOT5-5-10',
                    //~ TOR 2
                    'M2355,100 LR80 DOT5-5-11',
                    //^
                    'M2355,120 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20 LR20 SPR10 DOT5-5-10',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'MW_Z',
                signalPos: { x: '2355', y: '80' },
                trainPos: { x: '2340', y: '80' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'MW_W',
                signalPos: { x: '2355', y: '100' },
                trainPos: { x: '2340', y: '100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'MW_U',
                signalPos: { x: '2355', y: '120' },
                trainPos: { x: '2340', y: '120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'MW_A',
                signalPos: { x: '2435', y: '60' },
                trainPos: { x: '2450', y: '60' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'MW_B',
                signalPos: { x: '2435', y: '80' },
                trainPos: { x: '2450', y: '80' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Mysłowice',
                    prefix: 'MW',
                    pos: { x: 2455, y: 30 },
                    posFlipped: { x: 2455, y: 145 }
                },
            },
        ]
    },
    "Szb_SZABELNIA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M2180,60 LR15 BUFF-R'
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //^ SW1
                    'M2125,60 LR55 SWDN20',
                    //~ T1
                    'M2135,80 LR100',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Szb_D',
                signalPos: { x: '2125', y: '60' },
                trainPos: { x: '2110', y: '60' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Szb_D1',
                signalPos: { x: '2125', y: '80' },
                trainPos: { x: '2110', y: '80' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Szb_C1',
                signalPos: { x: '2125', y: '80' },
                trainPos: { x: '2140', y: '80' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Szb_A',
                signalPos: { x: '2235', y: '80' },
                trainPos: { x: '2250', y: '80' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Szabelnia',
                    prefix: 'Szb',
                    pos: { x: 2180, y: 30 },
                    posFlipped: { x: 2180, y: 125 }
                },
            },
        ]
    },
    "SZABELNIA_MYSLOWICE_STAWISKA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2245,80 LR100',
                    'M2135,100 LR210 ',
                    'M2140,160 LR100 SWUP40 LR100',
                    // TO SDn
                    'M1610,100 LR140 TEND',
                    'M1610,120 LR140 TEND',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'L138_266',
                signalPos: { x: '2125', y: '100' },
                trainPos: { x: '2110', y: '100' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L138_266N',
                signalPos: { x: '2125', y: '100' },
                trainPos: { x: '2140', y: '100' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '266', pos: { x: 2240, y: 100 } },
                ]
            },
        ]
    },
    "KATOWICEZAWODZIE_SZABELNIA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1885,80 DOT5-5-3 SPR5 LR80 SPR20 LR100',
                    'M1885,100 DOT5-5-3 SPR5 LR80 SPR20 LR100',
                ]
            },
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M2015,60 DOT5-5-10',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'KZw_A',
                invisibleSignal: true,
                signalPos: { x: '1885', y: '80' },
                trainPos: { x: '1900', y: '80' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'KZ_J',
                invisibleSignal: true,
                signalPos: { x: '1885', y: '100' },
                trainPos: { x: '1900', y: '100' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'L138_279N',
                signalPos: { x: '2005', y: '80' },
                trainPos: { x: '1990', y: '80' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'L138_282',
                signalPos: { x: '2005', y: '100' },
                trainPos: { x: '1990', y: '100' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'L138_279',
                signalPos: { x: '2005', y: '80' },
                trainPos: { x: '2020', y: '80' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'L138_282N',
                signalPos: { x: '2005', y: '100' },
                trainPos: { x: '2020', y: '100' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '279', pos: { x: 1950, y: 80 } },
                    { text: '272', pos: { x: 1950, y: 100 } },
                    { text: '267', pos: { x: 2065, y: 80 } },
                    { text: '282', pos: { x: 2065, y: 100 } },
                ]
            },
        ]
    },


    "STAWISKA_POLUDNIOWY_SOSNOWIECDANDOWKA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M10,500 DOT5-5-3 SPR5 LR80',
                    'M10,530 TSTART LR100',
                    'M10,550 TSTART LR100',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'SPł1_A',
                invisibleSignal: true,
                signalPos: { x: '10', y: '500' },
                trainPos: { x: '25', y: '500' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": []
    },
    "3990_SDn_SOSNOWIECDANDOWKA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //^ T3 - SW10/13
                    'M230,520 BUFF-L LR50 SPR10 LR140 SPR10 LR95 SWUP20',
                    //^ SW35/39
                    'M240,500 SWDN20',
                    //^ SW34/36
                    'M260,540 SWUP20',
                    //^ SW3/13
                    'M515,520 SWDN20',
                    //^ T4 - SW17
                    'M154,580 BUFF-L DOT4-2-3 SSR LR90 SPR10 LR150 SPR10 LR55 SWUP20',
                    //^ T6 LEFT
                    'M90,600 DOT5-5-10 LR50',
                    //^ T12a
                    // 'M525,620 BUFF-L LR15 SWUP20',
                    //^ SW40 - T10 - T11a
                    'M190,580 SWDN20 LR15 SWDN40 LR215 SPR10 LR55 SWUP40', //LR65 BUFF-R
                    //^ T12
                    'M250,640 SWDN20 LR175 SPR10 LR15 SWUP20',
                    //^ T14
                    'M230,640 SWDN40 LR195 SPR10 LR35 SWUP40',
/*                    //^ T16
                    'M250,680 SWDN20 LR80 BUFF-R',
                    //^ SW28
                    'M285,720 BUFF-L LR10 SWUP20',
                    //^ SW27 - T18
                    'M320,700 SWDN20 LR10 BUFF-R',*/

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ T5
                    'M130,500 LR150 SPR10 LR140 SPR10 LR160',
                    //~ T1
                    'M130,540 LR150 SPR10 LR310',
                    //~ T2
                    'M130,560 LR150 SPR10 LR140 SPR10 LR160',
                    // SW48/50
                    'M150,560 SWUP20',
                    //^ SW47/49 - T6 - SW2/4
                    'M170,500 SWDN40 LR15 SWDN20 LR15 SWDN20 LR15 SWDN20 LR35 SPR10 LR150 SPR10 LR75 SWUP40 LR15 SWUP20 LR15 SWUP40',
                    //^ T8
                    'M250,600 SWDN20 LR15 SPR10 LR150 SPR10 LR35 SWUP20',
                    //^ SW1/3
                    'M570,540 SWDN20',


                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'SDn_W',
                signalPos: { x: '130', y: '500' },
                trainPos: { x: '115', y: '500' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_Sz1N', //? SDn_X
                signalPos: { x: '130', y: '540' },
                trainPos: { x: '115', y: '540' },
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 1705, y: 100 },
                    { distanceToSignal: 500, x: 115, y: 540 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_sz',
            },
            {
                signalName: 'SDn_Z',
                signalPos: { x: '130', y: '560' },
                trainPos: { x: '115', y: '560' },
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 1705, y: 120 },
                    { distanceToSignal: 500, x: 115, y: 560 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'SDn_N',
                signalPos: { x: '280', y: '500' },
                trainPos: { x: '295', y: '500' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_O',
                signalPos: { x: '280', y: '520' },
                trainPos: { x: '295', y: '520' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_P',
                signalPos: { x: '280', y: '540' },
                trainPos: { x: '295', y: '540' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_R',
                signalPos: { x: '280', y: '560' },
                trainPos: { x: '295', y: '560' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_S',
                signalPos: { x: '270', y: '580' },
                trainPos: { x: '285', y: '580' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_T',
                signalPos: { x: '270', y: '600' },
                trainPos: { x: '285', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_U',
                signalPos: { x: '270', y: '620' },
                trainPos: { x: '285', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'SDn1_D',
                signalPos: { x: '440', y: '500' },
                trainPos: { x: '425', y: '500' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_E',
                signalPos: { x: '440', y: '520' },
                trainPos: { x: '425', y: '520' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDN1_F',
                signalPos: { x: '440', y: '560' },
                trainPos: { x: '425', y: '560' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_G',
                signalPos: { x: '440', y: '580' },
                trainPos: { x: '425', y: '580' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_H',
                signalPos: { x: '440', y: '600' },
                trainPos: { x: '425', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_J',
                signalPos: { x: '440', y: '620' },
                trainPos: { x: '425', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_K',
                signalPos: { x: '440', y: '640' },
                trainPos: { x: '425', y: '640' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_L',
                signalPos: { x: '440', y: '660' },
                trainPos: { x: '425', y: '660' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_M',
                signalPos: { x: '440', y: '680' },
                trainPos: { x: '425', y: '680' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'SDn_A',
                signalPos: { x: '600', y: '500' },
                trainPos: { x: '615', y: '500' },
                trainPosDistance: [
                    { distanceToSignal: 2000, x: 775, y: 300 },
                    { distanceToSignal: 500, x: 615, y: 500 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_B',
                signalPos: { x: '600', y: '540' },
                trainPos: { x: '615', y: '540' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_C',
                signalPos: { x: '600', y: '560' },
                trainPos: { x: '615', y: '560' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Sosnowiec Dańdówka',
                    prefix: 'SDn',
                    pos: { x: 350, y: 460 },
                    posFlipped: { x: 350, y: 705 }
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 295, y: 485 } },
                    { label: 'Peron II', width: 80, height: 10, pos: { x: 295, y: 545 } },
                ],
                trackLabels: [
                    { text: '5', pos: { x: 360, y: 500 } },
                    { text: '3', pos: { x: 360, y: 520 } },
                    { text: '1', pos: { x: 360, y: 540 } },
                    { text: '2', pos: { x: 360, y: 560 } },
                    { text: '4', pos: { x: 360, y: 580 } },
                    { text: '6', pos: { x: 360, y: 600 } },
                    { text: '8', pos: { x: 360, y: 620 } },
                    { text: '10', pos: { x: 360, y: 640 } },
                    { text: '12', pos: { x: 360, y: 660 } },
                    { text: '14', pos: { x: 360, y: 680 } },
                ]
            },
        ]
    },
    "SOSNOWIECDANDOWKA_JULIUSZ_KAZIMIERZ": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // to KAZ
                    'M610,500 LR100 SWUP200 LR155',
                    // to JUL
                    'M610,540 LR100',
                    'M610,560 LR100',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Sosnowiec Porąbka',
                    pos: { x: 810, y: 270 },
                    posFlipped: { x: 810, y: 315 },
                    platforms: [
                        { pos: { x: 780, y: 285 }, width: 50, height: 10 }
                    ]
                }
            },
        ]
    },
    "4004_SKz_SOSNOWIECKAZIMIERZ": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //~ T3
                    'M1035,280 LR15 SPR10 LR100 SPR10 LR15 LINE1190,275',
                    //~ T4
                    'M990,400 LR20 SPR10 LR100 SPR10 LR20',
                    //^ T10
                    // 'M1035,420 SWDN40 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    //^ T8
                    // 'M1055,420 SWDN20 LR10 DERAILER LR5 SSL  DOT5-2-4',
                    // T13 LEFT
                    'M890,320 BUFF-L LR15',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 1D - T1 - TOR 1S
                    'M880,300 LR170 SPR10 LR100 SPR10 LR60',
                    //^ TOR 1M - T2 - SW2
                    'M880,380 LR130 SPR10 LR100 SPR10 LR55 SWUP80',
                    //^ T13
                    'M900,300 SWDN20 LR15 SPR10 LR100 UTLD40 LL100',
                    'M900,380 SWUP20 LR15',
                    //^ T5
                    'M1020,300 SWUP40 LR25 SPR10 LR100 SPR10 LR35 SWDN40',
                    //^ T6
                    'M970,380 SWDN20 LR15 SWDN20 LR15 SPR10 LR100 SPR10 LR15 SWUP20 LR15 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'SKz_S',
                signalPos: { x: '880', y: '300' },
                trainPos: { x: '865', y: '300' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3500 m
                    { distanceToSignal: 2000, x: 705, y: 500 },
                    { distanceToSignal: 300, x: 865, y: 300 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_T',
                signalPos: { x: '880', y: '380' },
                trainPos: { x: '865', y: '380' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'SKz_R',
                signalPos: { x: '1050', y: '260' },
                trainPos: { x: '1065', y: '260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_P',
                signalPos: { x: '1050', y: '280' },
                trainPos: { x: '1065', y: '280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_O',
                signalPos: { x: '1050', y: '300' },
                trainPos: { x: '1065', y: '300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_N',
                signalPos: { x: '920', y: '320' },
                trainPos: { x: '935', y: '320' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_M',
                signalPos: { x: '920', y: '360' },
                trainPos: { x: '935', y: '360' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_L',
                signalPos: { x: '1010', y: '380' },
                trainPos: { x: '1025', y: '380' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_K',
                signalPos: { x: '1010', y: '400' },
                trainPos: { x: '1025', y: '400' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_J',
                signalPos: { x: '1010', y: '420' },
                trainPos: { x: '1025', y: '420' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'SKz_C',
                signalPos: { x: '1170', y: '260' },
                trainPos: { x: '1155', y: '260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_D',
                signalPos: { x: '1170', y: '280' },
                trainPos: { x: '1155', y: '280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_E',
                signalPos: { x: '1170', y: '300' },
                trainPos: { x: '1155', y: '300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_F',
                signalPos: { x: '1130', y: '380' },
                trainPos: { x: '1115', y: '380' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_G',
                signalPos: { x: '1130', y: '400' },
                trainPos: { x: '1115', y: '400' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_H',
                signalPos: { x: '1130', y: '420' },
                trainPos: { x: '1115', y: '420' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'SKz_A',
                signalPos: { x: '1230', y: '300' },
                trainPos: { x: '1245', y: '300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Sosnowiec Kazimierz',
                    prefix: 'SKz',
                    pos: { x: 1050, y: 220 },
                    posFlipped: { x: 1050, y: 455 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 1170, y: 230 },
                    rotation: 180,
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 1030, y: 365 } },
                    { label: 'Peron II', width: 80, height: 10, pos: { x: 1070, y: 305 } },
                    { label: 'Peron III', width: 80, height: 10, pos: { x: 1070, y: 245 } },
                ],
                trackLabels: [
                    { text: '5', pos: { x: 1110, y: 260 } },
                    { text: '3', pos: { x: 1110, y: 280 } },
                    { text: '1', pos: { x: 1110, y: 300 } },
                    { text: '13', pos: { x: 1032.5, y: 340 } },
                    { text: '2', pos: { x: 1070, y: 380 } },
                    { text: '4', pos: { x: 1070, y: 400 } },
                    { text: '6', pos: { x: 1070, y: 420 } },
                ]
            },
        ]
    },
    "KAZIMIERZ_DGSTRZEMIESZYCE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1240,300 LR120',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "727_DS_DABROWAGORNICZASTRZEMIESZYCE": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //~ T1a
                    'M1265,280 DOT5-5-11 LR10 SWDN20',
                    //~ T6
                    'M1396,340 DOT5-2-3 SSR LR90 SPR10 LR100 SPR10 LR45',
                    //^ T8
                    'M1495,340 SWDN20 LR15 SPR10 LR100 SPR10 LR25',
                    //^ T12
                    // 'M1450,320 SWDN60 LR75 SPR10 LR100 SPR10 LR15 SWUP20',
                    //^ SW
                    // 'M1510,360 SWDN20',
                    // peron I left SW
                    'M1435,280 SWUP10 LR15 BUFF-R',
                    // T4 RIGHT
                    'M1710,320 LR15 BUFF-R',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T1
                    'M1370,260 LR20 SWDN20 LR80 SPR10 LR180 SPR10 LR100',
                    // T2
                    'M1370,300 LR105 SPR10 LR180 SPR10 LR100',
                    // SW T2 - T1 near peron on left
                    'M1455,300 SWUP20',
                    // SW T1 - T4 - SW T1 - SW T2
                    'M1415,280 SWDN20 LR15 SWDN20 LR35 SPR10 LR180 SPR10 LR35 SWUP20 LR15 SWUP20 LR15 SWDN20',
                    // SW T4 -  T10 - SW T4
                    'M1455,320 SWDN20 LR15 SWDN40 LR35 SPR10 LR100 SPR10 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'DS_Z',
                signalPos: { x: '1370', y: '260' },
                trainPos: { x: '1355', y: '260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_W',
                signalPos: { x: '1370', y: '300' },
                trainPos: { x: '1355', y: '300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'DS_V',
                signalPos: { x: '1475', y: '280' },
                trainPos: { x: '1490', y: '280' },
                trainPosDistance: [
                    { distanceToSignal: 250, x: 1570, y: 280 },
                    { distanceToSignal: 100, x: 1490, y: 280 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_U',
                signalPos: { x: '1475', y: '300' },
                trainPos: { x: '1490', y: '300' },
                trainPosDistance: [
                    { distanceToSignal: 300, x: 1570, y: 300 },
                    { distanceToSignal: 200, x: 1490, y: 300 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_Q',
                signalPos: { x: '1475', y: '320' },
                trainPos: { x: '1490', y: '320' },
                trainPosDistance: [
                    { distanceToSignal: 360, x: 1570, y: 320 },
                    { distanceToSignal: 200, x: 1490, y: 320 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_T',
                signalPos: { x: '1515', y: '340' },
                trainPos: { x: '1530', y: '340' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_S',
                signalPos: { x: '1515', y: '360' },
                trainPos: { x: '1530', y: '360' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_R',
                signalPos: { x: '1515', y: '380' },
                trainPos: { x: '1530', y: '380' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            // {
            //     signalName: 'DS_P',
            //     signalPos: { x: '1530', y: '380' },
            //     trainPos: { x: '1545', y: '380' },
            //     signalDirectionOnMap: 'left',
            //     signalType: 'station_standard',
            // },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'DS_E',
                signalPos: { x: '1675', y: '280' },
                trainPos: { x: '1660', y: '280' },
                trainPosDistance: [
                    { distanceToSignal: 380, x: 1580, y: 280 },
                    { distanceToSignal: 200, x: 1660, y: 280 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_F',
                signalPos: { x: '1675', y: '300' },
                trainPos: { x: '1660', y: '300' },
                trainPosDistance: [
                    { distanceToSignal: 380, x: 1580, y: 300 },
                    { distanceToSignal: 200, x: 1660, y: 300 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_G',
                signalPos: { x: '1675', y: '320' },
                trainPos: { x: '1660', y: '320' },
                trainPosDistance: [
                    { distanceToSignal: 380, x: 1580, y: 320 },
                    { distanceToSignal: 200, x: 1660, y: 320 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_H',
                signalPos: { x: '1635', y: '340' },
                trainPos: { x: '1620', y: '340' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_J',
                signalPos: { x: '1635', y: '360' },
                trainPos: { x: '1620', y: '360' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_K',
                signalPos: { x: '1635', y: '380' },
                trainPos: { x: '1620', y: '380' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            // {
            //     signalName: 'DS_L',
            //     signalPos: { x: '1650', y: '380' },
            //     trainPos: { x: '1635', y: '380' },
            //     signalDirectionOnMap: 'right',
            //     signalType: 'station_standard',
            // },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'DS_A',
                signalPos: { x: '1775', y: '280' },
                trainPos: { x: '1790', y: '280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_B',
                signalPos: { x: '1775', y: '300' },
                trainPos: { x: '1790', y: '300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Dąbrowa Górnicza Strzemieszyce',
                    prefix: 'DS',
                    pos: { x: 1555, y: 210 },
                    posFlipped: { x: 1555, y: 410 }
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 1485, y: 265 } },
                    { label: 'Peron II', width: 100, height: 10, pos: { x: 1485, y: 305 } },
                ],
                trackLabels: [
                    { text: '1', pos: { x: 1565, y: 280 } },
                    { text: '2', pos: { x: 1565, y: 300 } },
                    { text: '4', pos: { x: 1565, y: 320 } },
                    { text: '6', pos: { x: 1555, y: 340 } },
                    { text: '8', pos: { x: 1555, y: 360 } },
                    { text: '10', pos: { x: 1555, y: 380 } },
                    // { text: '12', pos: { x: 1590, y: 380 } },
                ]
            },
        ]
    },
    "DABROWAGORNICZASTRZEMIESZYCE_DABROWAGORNICZAWSCHODNIA_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // END
                    'M1785,280 LR120 TEND',
                    'M1785,300 LR120 TEND',

                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "DABROWAGORNICZASTRZEMIESZYCE_DABROWAGORNICZAWSCHODNIA_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // START
                    'M1430,530 TSTART LR110',
                    'M1430,550 TSTART LR110',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "733_DW_DABROWAGORNICZAWSCHODNIA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //^ SW21 - T10
                    'M1562,640 BUFF-L SPR2 DOT4-2-3 SSR LR70 SWDN20 LR15 SPR10 LR100 SPR10 LR15 SWUP20',
                    //^ SW21 - T12 - SW59cd/59ab
                    'M1600,640 SWDN40 LR75 SSL SPR2 DOT5-2-14 SPR1 SSR LR52 SWUP40',
                    //^ T16
                    'M1620,680 SWDN20 LR55 SSL SPR2 DOT5-2-14 SPR1 SSR LR15 SWUP20',
                    //^ T18
                    'M1640,700 SWDN20 LR35 SSL SPR2 DOT5-2-14 SPR1 SSR LR31 SWUP40',
                    //^ T20
                    // 'M1775,730 BUFF-L LR35 SWUP10',
                    // 'M1785,740 BUFF-L LR10 SWUP10',
                    //^ T22
                    'M1875,640 LR10 DERAILER LR5 SSL DOT4-2-3',
                    //^ T24
                    // 'M1895,640 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    //^ SW66/67
                    'M1905,520 SWDN20',
                    'M1850,520 DOT5-2-5 SSR LR25 BUFF-R'
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 1T - T1 - TOR 1S
                    'M1560,540 LR80 SPR10 LR200 SPR10 LR100',
                    //~ TOR 2T - T2 - TOR 2S
                    'M1560,560 LR80 SPR10 LR200 SPR10 LR100',
                    //~ TOR 1D - T4 - TOR 1K
                    'M1560,600 LR120 SPR10 LR100 SPR10 LR160',
                    //~ TOR 2D - T6 - TOR 2K
                    'M1560,620 LR120 SPR10 LR100 SPR10 LR160',
                    //^ SW1/2 - T8 - SW64/65
                    'M1580,540 SWDN20 LR15 SWDN40 LR15 SWDN20 LR15 SWDN20 LR35 SPR10 LR100 SPR10 LR35 SWUP20 LR15 SWUP20 LR55 SWUP40 LR15 SWUP20',
                    //^ SW62cd/61ab - SW61cd/59ab - SW59cd/59ab
                    'M1820,640 LR55 SWUP20 LR15 SWUP20',


                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'DW_A',
                signalPos: { x: '1560', y: '540' },
                trainPos: { x: '1545', y: '540' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_B',
                signalPos: { x: '1560', y: '560' },
                trainPos: { x: '1545', y: '560' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_C',
                signalPos: { x: '1560', y: '600' },
                trainPos: { x: '1545', y: '600' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 1800, x: 1370, y: 560 },
                    { distanceToSignal: 500, x: 1545, y: 600 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_D',
                signalPos: { x: '1560', y: '620' },
                trainPos: { x: '1545', y: '620' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 1800, x: 1370, y: 620 },
                    { distanceToSignal: 500, x: 1545, y: 620 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'DW_F',
                signalPos: { x: '1640', y: '540' },
                trainPos: { x: '1655', y: '540' },
                trainPosDistance: [
                    { distanceToSignal: 680, x: 1735, y: 540 },
                    { distanceToSignal: 300, x: 1655, y: 540 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_G',
                signalPos: { x: '1640', y: '560' },
                trainPos: { x: '1655', y: '560' },
                trainPosDistance: [
                    { distanceToSignal: 600, x: 1735, y: 560 },
                    { distanceToSignal: 300, x: 1655, y: 560 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_H',
                signalPos: { x: '1680', y: '600' },
                trainPos: { x: '1695', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_J',
                signalPos: { x: '1680', y: '620' },
                trainPos: { x: '1695', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_K8',
                signalPos: { x: '1680', y: '640' },
                trainPos: { x: '1695', y: '640' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_K10',
                signalPos: { x: '1680', y: '660' },
                trainPos: { x: '1695', y: '660' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'DW_R',
                signalPos: { x: '1860', y: '540' },
                trainPos: { x: '1845', y: '540' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_P',
                signalPos: { x: '1860', y: '560' },
                trainPos: { x: '1845', y: '560' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_O',
                signalPos: { x: '1800', y: '600' },
                trainPos: { x: '1785', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_N',
                signalPos: { x: '1800', y: '620' },
                trainPos: { x: '1785', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_M8',
                signalPos: { x: '1800', y: '640' },
                trainPos: { x: '1785', y: '640' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_M10',
                signalPos: { x: '1800', y: '660' },
                trainPos: { x: '1785', y: '660' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'DW_T',
                signalPos: { x: '1960', y: '540' },
                trainPos: { x: '1975', y: '540' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3000 m
                    { distanceToSignal: 1800, x: 45, y: 1020 },
                    { distanceToSignal: 500, x: 1975, y: 540 },
                ],
                trainPosDistance2: {
                    totalDistance: 3000,
                    lines: [
                        { startX: 45, endX: 25, y: 1020 },
                        { startX: 2060, endX: 1975, y: 540 }
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_U',
                signalPos: { x: '1960', y: '560' },
                trainPos: { x: '1975', y: '560' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3000 m
                    { distanceToSignal: 1800, x: 45, y: 1040 },
                    { distanceToSignal: 500, x: 1975, y: 560 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_W',
                signalPos: { x: '1960', y: '600' },
                trainPos: { x: '1975', y: '600' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5000 m
                    { distanceToSignal: 3000, x: 395, y: 830 },
                    { distanceToSignal: 500, x: 1975, y: 600 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_X',
                signalPos: { x: '1960', y: '620' },
                trainPos: { x: '1975', y: '620' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5000 m
                    { distanceToSignal: 3000, x: 395, y: 850 },
                    { distanceToSignal: 500, x: 1975, y: 620 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Dąbrowa Górnicza Wschodnia',
                    prefix: 'DW',
                    pos: { x: 1765, y: 490 },
                    posFlipped: { x: 1765, y: 760 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 1565, y: 650 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 1740, y: 545 } },
                ],
                trackLabels: [
                    { text: '1', pos: { x: 1750, y: 540 } },
                    { text: '2', pos: { x: 1750, y: 560 } },
                    { text: '4', pos: { x: 1740, y: 600 } },
                    { text: '6', pos: { x: 1740, y: 620 } },
                    { text: '8', pos: { x: 1740, y: 640 } },
                    { text: '10', pos: { x: 1740, y: 660 } },
                    { text: '12', pos: { x: 1740, y: 680 } },
                    { text: '16', pos: { x: 1740, y: 700 } },
                    { text: '18', pos: { x: 1740, y: 720 } },
                ]
            },
        ]
    },
    "DABROWAGORNICZAWSCHODNIA_KOZIOL_SLAWKOW_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1970,540 LR100 LINE2095,565',
                    'M1970,560 LR100 LINE2085,575',

                    'M2115,585 LINE2130,600 LR50 TEND',
                    'M2105,595 LINE2130,620 LR50 TEND',



                    'M1970,600 LR100 LINE2130,540 LR50 TEND',
                    'M1970,620 LR100 LINE2130,560 LR50 TEND',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },


    /*"4006_SMA_SOSNOWIECMACZKI": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //^ T6
                    'M550,810 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    'M795,810 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    //^ T8
                    'M680,830 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR55 SWUP20',
                    //^ T10
                    'M680,850 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR35 SWUP20',
                    //^ T14
                    'M680,870 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR15 SWUP20',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // LEFT
                    'M440,770 DOT5-5-10',
                    'M435,790 DOT5-5-10',
                    // RIGHT
                    'M865,790 DOT5-5-10',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T6 - SW1/2
                    'M600,790 SWDN20 LR35 SPR10 LR100 SPR10 LR35 SWUP20 LR15 SWUP20 LR15 SWUP20',
                    // T4
                    'M540,790 LR100 SPR10 LR100 SPR10 LR100',
                    // T2
                    'M540,770 LR100 SPR10 LR100 SPR10 LR100',
                    // T1
                    'M620,770 SWUP20 LR15 SPR10 LR100 SPR10 LR100',
                    // ABOVE TRACK
                    'M600,770 SWUP40 LR35 SPR10 LR100',
                    // CROSS
                    'M560,770 CROSS',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'SMA_B2',
                signalPos: { x: '860', y: '770' },
                trainPos: { x: '875', y: '770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2200 m
                    { distanceToSignal: 1600, x: 1024, y: 770 },
                    { distanceToSignal: 500, x: 875, y: 770 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SMA_B',
                signalPos: { x: '860', y: '750' },
                trainPos: { x: '875', y: '750' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2200 m
                    { distanceToSignal: 1600, x: 1024, y: 750 },
                    { distanceToSignal: 500, x: 875, y: 750 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'SMA_J',
                signalPos: { x: '760', y: '810' },
                trainPos: { x: '745', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SMA_H',
                signalPos: { x: '760', y: '790' },
                trainPos: { x: '745', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SMA_G',
                signalPos: { x: '760', y: '770' },
                trainPos: { x: '745', y: '770' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SMA_F',
                signalPos: { x: '760', y: '750' },
                trainPos: { x: '745', y: '750' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'SMA_M',
                signalPos: { x: '640', y: '810' },
                trainPos: { x: '655', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SMA_N',
                signalPos: { x: '640', y: '790' },
                trainPos: { x: '655', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'sma_R',
                signalPos: { x: '640', y: '770' },
                trainPos: { x: '655', y: '770' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'sma_O',
                signalPos: { x: '640', y: '750' },
                trainPos: { x: '655', y: '750' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'sma_P',
                signalPos: { x: '640', y: '730' },
                trainPos: { x: '655', y: '730' },
                trainPosDistance: [
                    { distanceToSignal: 2500, x: 695, y: 520 },
                    { distanceToSignal: 500, x: 655, y: 730 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'sma_V',
                signalPos: { x: '540', y: '790' },
                trainPos: { x: '525', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Sosnowiec Maczki',
                    prefix: 'SMA',
                    pos: { x: 720, y: 710 },
                    posFlipped: { x: 700, y: 890 }
                },
                platforms: [
                    { label: 'Peron I', width: 60, height: 5, pos: { x: 670, y: 753 } },
                    { label: 'Peron II', width: 60, height: 5, pos: { x: 670, y: 761 } },
                ],
                trackLabels: [
                    { text: '1', pos: { x: 700, y: 750 } },
                    { text: '2', pos: { x: 700, y: 770 } },
                    { text: '4', pos: { x: 700, y: 790 } },
                    { text: '6', pos: { x: 700, y: 810 } },
                ]
            },
        ]
    },*/


    "SOSNOWIECMACZKI_DOROTA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1000,580 DOT5-5-10',
                    'M1000,600 DOT5-5-10',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "SOSNOWIECMACZKI_KAZIMIERZ": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
/*                    // start
                    'M750,730 LR100 LINE860,720',

                    // end
                    'M760,390 LINE770,380 LR100',*/
                    'M775,380 DOT5-5-10',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'sma_P',
                invisibleSignal: true,
                signalPos: { x: '760', y: '380' },
                trainPos: { x: '775', y: '380' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": []
    },
    "1545_Ju_JULIUSZ": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // SW6
                    // 'M780,560 SWDN20 LR50 BUFF-R',
                    // SW3/4cd
                    'M773,600 DOT4-2-3 SSR LR7 SWUP40',
                    // 'M785,590 BUFF-L LR10 SWUP10',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 1W - T1
                    'M720,540 LR140',
                    // TOR 2W - T2
                    'M720,560 LR140',
                    // SW7/8 SW 1/2
                    'M740,540 SWDN20 LR95 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Ju_H',
                signalPos: { x: '720', y: '540' },
                trainPos: { x: '705', y: '540' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ju_G',
                signalPos: { x: '720', y: '560' },
                trainPos: { x: '705', y: '560' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Ju_A',
                signalPos: { x: '860', y: '540' },
                trainPos: { x: '875', y: '540' },
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 980, y: 540 },
                    { distanceToSignal: 500, x: 875, y: 540 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ju_B',
                signalPos: { x: '860', y: '560' },
                trainPos: { x: '875', y: '560' },
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 980, y: 620 },
                    { distanceToSignal: 500, x: 875, y: 560 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Juliusz',
                    prefix: 'Ju',
                    pos: { x: 790, y: 510 },
                    posFlipped: { x: 790, y: 630 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 765, y: 570 },
                    rotation: 0,
                },
            },
        ]
    },
    "JULIUSZ_DOROTA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M870,540  LR205',
                    'M870,560 LR100 SWDN60 LR100',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "835_Dra_DOROTA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // TOR 1J - TB
                    'M990,560 DOT5-5-9 SPR10 LR50',
                    // SW28
                    'M1225,540 BUFF-L LR15 SWDN20',
                    // SW9/10 SW15/16
                    // 'M1145,640 SWUP20',
                    // 'M1200,640 SWUP20',
                    // 'M1133,640 BUFF-L LR80 BUFF-R'
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 1S - JA
                    'M1085,540 LR115 SWDN20',
                    // TB - TOR 1W
                    'M1135,560 LR130',
                    // TOR 1M - TC - TOR 1P
                    'M1105,580 LR160',
                    // TOR 2M - TD - TOR 2P
                    'M1105,600 LR160',
                    // TOR 2S - TE - TOR 2W
                    'M1085,620 LR180',
                    // SW7/8 - SW11/12 - SW24/25
                    'M1125,540 SWDN20 LR35 SWDN20 LR50 SWUP20',
                    // SW14/13 - SW26/27
                    'M1165,620 SWUP20 LR50 SWDN20',
                    // CORSS
                    'M1185,580 CROSS',

                ]
            }
        ],
        "SIGNALS": [
        //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Dra_A',
                signalPos: { x: '1085', y: '540' },
                trainPos: { x: '1070', y: '540' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4200 m
                    { distanceToSignal: 3000, x: 965, y: 540 },
                    { distanceToSignal: 500, x: 1070, y: 540 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_B',
                signalPos: { x: '1085', y: '560' },
                trainPos: { x: '1070', y: '560' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_C',
                signalPos: { x: '1105', y: '580' },
                trainPos: { x: '1090', y: '580' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_D',
                signalPos: { x: '1105', y: '600' },
                trainPos: { x: '1090', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_E',
                signalPos: { x: '1085', y: '620' },
                trainPos: { x: '1070', y: '620' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4500 m
                    { distanceToSignal: 3000, x: 965, y: 560 },
                    { distanceToSignal: 500, x: 1070, y: 620 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
             //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Dra_M',
                signalPos: { x: '1265', y: '560' },
                trainPos: { x: '1280', y: '560' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 1800, x: 1455, y: 600 },
                    { distanceToSignal: 500, x: 1280, y: 560 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_L',
                signalPos: { x: '1265', y: '580' },
                trainPos: { x: '1280', y: '580' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1200, x: 1815, y: 360 },
                    { distanceToSignal: 500, x: 1280, y: 580 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_K',
                signalPos: { x: '1265', y: '600' },
                trainPos: { x: '1280', y: '600' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1200, x: 1815, y: 400 },
                    { distanceToSignal: 500, x: 1280, y: 600 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_J',
                signalPos: { x: '1265', y: '620' },
                trainPos: { x: '1280', y: '620' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 1800, x: 1455, y: 620 },
                    { distanceToSignal: 500, x: 1280, y: 620 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },

        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Dorota',
                    prefix: 'Dra',
                    pos: { x: 1175, y: 490 },
                    posFlipped: { x: 1175, y: 680 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 1185, y: 630 },
                    rotation: 0,
                },
            },
        ]
    },
    "DOROTA_DABROWAGORNICZAPOLUDNIOWA_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // START
                    'M1275,580 LR110 LINE1395,570',
                    'M1275,600 LR110 LINE1395,590',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "DOROTA_DABROWAGORNICZAWSCHODNIA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1275,560 LR135 SWDN40 LR135',
                    'M1275,620 LR275 ',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "DOROTA_DABROWAGORNICZAPOLUDNIOWA_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // END
                    'M1790,370 LINE1800,360 LR110',
                    'M1790,410 LINE1800,400 LR110',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "725_DP_DABROWAGORNICZAPOLUDNIOWA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T3 LEFT
                    'M1910,380 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    // T3 RIGHT
                    'M2195,380 LR15 BUFF-R',
                    // T4
                    'M2015,400 SWDN20 LR35 SPR10 LR100 SPR10 LR60 SWUP20',
                    // T6
                    'M2035,420 SWDN20 LR30 DERAILER LR5 SSL SPR1 DOT5-2-10 SPR1 SSR LR15 SWUP20',
                    // T8
                    'M2055,440 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // SW14
                    'M2135,440 SWDN20 LR10 DERAILER DOT4-2-4',
                    // T4a
                    'M2235,420 LR10 DERAILER DOT4-2-3 SPR2 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T1
                    'M1920,360 LR120 SPR10 LR100 SPR10 LR140 SWDN20 LR35',
                    // T2
                    'M1920,400 LR120 SPR10 LR100 SPR10 LR180',
                    // T3 - T2 SW near Peron on left
                    'M1960,360 SWDN20 LR75 SPR10 LR100 SPR10 LR35 SWDN20',
                    // SW on left T2 - T3 - T1
                    'M1975,400 SWUP20 LR35 SWUP20',
                    // SW on left T3 - T2
                    'M1995,380 SWDN20',
                    // SW near Peron on left
                    'M2175,380 SWUP20',
                    // SW near Peron on right
                    'M2320,400 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'DP1_M',
                signalPos: { x: '1920', y: '360' },
                trainPos: { x: '1905', y: '360' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1200, x: 1370, y: 580 },
                    { distanceToSignal: 500, x: 1905, y: 360 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP1_K',
                signalPos: { x: '1920', y: '400' },
                trainPos: { x: '1905', y: '400' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1200, x: 1370, y: 600 },
                    { distanceToSignal: 500, x: 1905, y: 400 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'DP1_J',
                signalPos: { x: '2040', y: '360' },
                trainPos: { x: '2055', y: '360' },
                trainPosDistance: [
                    { distanceToSignal: 750, x: 2210, y: 360 },
                    { distanceToSignal: 300, x: 2055, y: 360 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP1_H3',
                signalPos: { x: '2040', y: '380' },
                trainPos: { x: '2055', y: '380' },
                trainPosDistance: [
                    { distanceToSignal: 750, x: 2210, y: 400 },
                    { distanceToSignal: 300, x: 2055, y: 400 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP1_H',
                signalPos: { x: '2040', y: '400' },
                trainPos: { x: '2055', y: '400' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP1_G',
                signalPos: { x: '2055', y: '420' },
                trainPos: { x: '2070', y: '420' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'DP_B1',
                signalPos: { x: '2160', y: '360' },
                trainPos: { x: '2145', y: '360' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP_B3',
                signalPos: { x: '2160', y: '380' },
                trainPos: { x: '2145', y: '380' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP_C',
                signalPos: { x: '2160', y: '400' },
                trainPos: { x: '2145', y: '400' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP_D',
                signalPos: { x: '2175', y: '420' },
                trainPos: { x: '2160', y: '420' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            // DISTANCE TO MAIN SIGNAL: ~3500 m
            {
                signalName: 'DP_A',
                signalPos: { x: '2340', y: '380' },
                trainPos: { x: '2355', y: '380' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            // DISTANCE TO MAIN SIGNAL: ~3500 m
            {
                signalName: 'DP_L',
                signalPos: { x: '2340', y: '400' },
                trainPos: { x: '2355', y: '400' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Dąbrowa Górnicza Południowa',
                    prefix: 'DP',
                    pos: { x: 2130, y: 320 },
                    posFlipped: { x: 2130, y: 485 }
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 30, pos: { x: 2215, y: 365 } },
                ],
                trackLabels: [
                    { text: '1', pos: { x: 2100, y: 360 } },
                    { text: '3', pos: { x: 2100, y: 380 } },
                    { text: '2', pos: { x: 2100, y: 400 } },
                    { text: '4', pos: { x: 2115, y: 420 } },
                    { text: '6', pos: { x: 2115, y: 440 } },
                ]
            },
        ]
    },
    "DABROWAGORNICZASTRZEMIESZYCE_DABROWAGORNICZAHUTAKATOWICE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1250,260 DOT5-5-3 SPR5 LR80',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'DGHK_N',
                invisibleSignal: true,
                signalPos: { x: '1250', y: '260' },
                trainPos: { x: '1265', y: '260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": []
    },
    "DABROWAGORNICZAPOLUDNIOWA_DABROWAGORNICZAHUTAKATOWICE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2350,380 LR80 SPR5 DOT5-5-3',
                    'M2350,400 LR80 SPR5 DOT5-5-3',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'DGHK_M',
                invisibleSignal: true,
                signalPos: { x: '2460', y: '380' },
                trainPos: { x: '2445', y: '380' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DGHK_L',
                invisibleSignal: true,
                signalPos: { x: '2460', y: '400' },
                trainPos: { x: '2445', y: '400' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": []
    },

    "DABROWAGORNICZAWSCHODNIA_KOZIOL_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M360,820 TSTART LR120',
                    'M360,840 TSTART LR120',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "1913_Kzl_KOZIOL": {
        "TRACKS": [
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T1
                    'M500,830 LR80 SPR10',
                    // T2
                    'M500,850 LR80 SPR10',
                    // SW8/10 - SW12
                    'M520,830 SWDN20 LR35 SWDN20 LR15 SPR10',
                    // SW11/13
                    'M540,850 SWUP20'

                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Kzl_B',
                signalPos: { x: '500', y: '830' },
                trainPos: { x: '485', y: '830' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5000 m
                    { distanceToSignal: 3000, x: 2065, y: 600 },
                    { distanceToSignal: 500, x: 485, y: 830 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Kzl_C',
                signalPos: { x: '500', y: '850' },
                trainPos: { x: '485', y: '850' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5000 m
                    { distanceToSignal: 3000, x: 2065, y: 620 },
                    { distanceToSignal: 500, x: 485, y: 850 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Kzl_L',
                signalPos: { x: '580', y: '830' },
                trainPos: { x: '595', y: '830' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2400 m
                    { distanceToSignal: 1200, x: 735, y: 770, switchDirection: true },
                    { distanceToSignal: 500, x: 595, y: 830 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Kzl_J',
                signalPos: { x: '580', y: '850' },
                trainPos: { x: '595', y: '850' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3000 m
                    { distanceToSignal: 1500, x: 775, y: 770},
                    { distanceToSignal: 500, x: 595, y: 850 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Kzl_G',
                signalPos: { x: '580', y: '870' },
                trainPos: { x: '595', y: '870' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 1300, x: 735, y: 710, switchDirection: true },
                    { distanceToSignal: 500, x: 595, y: 870 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Kozioł',
                    prefix: 'Kzl',
                    pos: { x: 540, y: 800 },
                    posFlipped: { x: 540, y: 900 }
                },
            },
        ]
    },
    "KOZIOL_DTA_DGTOWAROWA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // KOZIOL - DGTOWAROWA
                    'M590,830 LR150 UTLU60 LL100',
                    'M590,850 LR175 SWUP80 LR100',
                    'M590,870 LR162.5 LINE755,865 LU7.5 SPU15 LU85 SPU35 LU7.5 LINE752.5,710 LL112.5',
                ]
            },
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M895,770 LR15 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T1
                    'M450,730 DOT5-5-10 SPR5 LR80 SPR10 LR230 SPR10 LR80',
                    // T2
                    'M445,750 DOT5-5-10 SPR10 LR80 SPR10 LR230 SPR10 LR80',
                    // SW13/14 - SW11/12
                    'M590,730 SWDN20 LR15 SWDN20',
                    // T6
                    'M450,770 DOT5-5-10 SPR5 LR80',
                    // SW16
                    'M570,730 SWUP20 LR55',
                    // SW5/6 - SW3/4 - SW1/2
                    'M880,770 LR15 SWUP20 LR15 SWUP20 LR15 SWDN20'
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'DTA_Z',
                signalPos: { x: '550', y: '750' },
                trainPos: { x: '535', y: '750' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'DTA_E2',
                signalPos: { x: '630', y: '710' },
                trainPos: { x: '645', y: '710' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 1300, x: 685, y: 870, switchDirection: true },
                    { distanceToSignal: 500, x: 645, y: 710 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DTA_F1',
                signalPos: { x: '630', y: '730' },
                trainPos: { x: '645', y: '730' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1000, x: 775, y: 730 },
                    { distanceToSignal: 500, x: 645, y: 730 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DTA_F2',
                signalPos: { x: '630', y: '750' },
                trainPos: { x: '645', y: '750' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1000, x: 775, y: 750 },
                    { distanceToSignal: 500, x: 645, y: 750 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DTA_E1',
                signalPos: { x: '630', y: '770' },
                trainPos: { x: '645', y: '770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2400 m
                    { distanceToSignal: 1200, x: 685, y: 830, switchDirection: true },
                    { distanceToSignal: 500, x: 645, y: 770 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'DTA_C1',
                signalPos: { x: '880', y: '730' },
                trainPos: { x: '865', y: '730' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1000, x: 735, y: 730 },
                    { distanceToSignal: 500, x: 865, y: 730 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DTA_C2',
                signalPos: { x: '880', y: '750' },
                trainPos: { x: '865', y: '750' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1000, x: 735, y: 750 },
                    { distanceToSignal: 500, x: 865, y: 750 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DTA_D',
                signalPos: { x: '880', y: '770' },
                trainPos: { x: '865', y: '770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3000 m
                    { distanceToSignal: 1500, x: 685, y: 850 },
                    { distanceToSignal: 500, x: 865, y: 770 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'DTA_B',
                signalPos: { x: '960', y: '730' },
                trainPos: { x: '975', y: '730' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6700 m
                    { distanceToSignal: 3800, x: 1155, y: 730 },
                    { distanceToSignal: 500, x: 975, y: 730 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DTA_A',
                signalPos: { x: '960', y: '750' },
                trainPos: { x: '975', y: '750' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6700 m
                    { distanceToSignal: 3800, x: 1155, y: 750 },
                    { distanceToSignal: 500, x: 975, y: 750 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'D.G. Towarowa',
                    prefix: 'DTA',
                    pos: { x: 760, y: 680 },
                    posFlipped: { x: 630, y: 800 }
                },
                trackLabels: [
                    { text: '1', pos: { x: 755, y: 730 } },
                    { text: '2', pos: { x: 755, y: 750 } },
                ]
            },
        ]
    },
    "DGTOWAROWA_PRZEMIARKI": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M970,730 LR280',
                    'M970,750 LR280',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "3398_Pmi_PRZEMIARKI": {
        "TRACKS": [
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    'M1260,730 LR50',
                    'M1260,750 LR50',
                    'M1270,750 SWUP20 LR20 SWDN20',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'Pmi_B',
                signalPos: { x: '1310', y: '730' },
                trainPos: { x: '1325', y: '730' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Pmi_A',
                signalPos: { x: '1310', y: '750' },
                trainPos: { x: '1325', y: '750' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Pmi_C',
                signalPos: { x: '1260', y: '730' },
                trainPos: { x: '1245', y: '730' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6700 m
                    { distanceToSignal: 3800, x: 1065, y: 730 },
                    { distanceToSignal: 500, x: 1245, y: 730 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Pmi_D',
                signalPos: { x: '1260', y: '750' },
                trainPos: { x: '1245', y: '750' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6700 m
                    { distanceToSignal: 3800, x: 1065, y: 750 },
                    { distanceToSignal: 500, x: 1245, y: 750 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Przemiarki',
                    prefix: 'Pmi',
                    pos: { x: 1285, y: 705 },
                    posFlipped: { x: 1285, y: 785 }
                },
                platforms: [],
                trackLabels: []
            },
        ]
    },
    "PRZEMIARKI_LAZYLC": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1320,730 LR80 SPR5 DOT5-5-3',
                    'M1320,750 LR80 SPR5 DOT5-5-3',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'LC_T',
                invisibleSignal: true,
                signalPos: { x: '1430', y: '730' },
                trainPos: { x: '1415', y: '730' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'LC_Z',
                invisibleSignal: true,
                signalPos: { x: '1430', y: '750' },
                trainPos: { x: '1415', y: '750' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": []
    },


    "DABROWAGORNICZAWSCHODNIA_SLAWKOW_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M10,1010 TSTART LR120',
                    'M10,1030 TSTART LR120',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "3916_Sl_SLAWKOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T8
                    'M290,1080 SWDN20 LR10 DERAILER LR5 SSL SPR2 DOT5-2-11 SPR2 SSR LR5 DERAILER LR10 SWUP20',
                    // T5
                    'M290,1000 SWUP20 LR10 DERAILER LR5 SSL SPR2 DOT5-2-14 SPR2 SSR LR5 DERAILER LR10 SWDN20',
                    // T101
                    'M465,1080 LR10 DERAILER LR5 SSL DOT5-2-3',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 1W - T1
                    'M150,1020 LR80 SPR10 LR200 SPR10 LR100',
                    // TOR 2W - T2
                    'M150,1040 LR80 SPR10 LR200 SPR10 LR100',
                    // SW25cd - T4 - SW1/4d
                    'M210,1040 SWDN20 LR15 SPR10 LR200 SPR10 LR35 SWUP20',
                    // T6
                    'M270,1060 SWDN20 LR35 SPR10 LR100 SPR10 LR35 SWUP20',
                    // T3
                    'M210,1020 SWUP20 LR15 SPR10 LR200 SPR10 LR35 SWDN20',
                    // CROSS SW26/25ab SW27/24ab
                    'M170,1020 CROSS',
                    // CROSS SW2/3cd SW1/4cd
                    'M510,1020 CROSS'
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Sl_J',
                signalPos: { x: '150', y: '1020' },
                trainPos: { x: '135', y: '1020' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3000 m
                    { distanceToSignal: 1800, x: 2065, y: 540 },
                    { distanceToSignal: 500, x: 135, y: 1020 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_K',
                signalPos: { x: '150', y: '1040' },
                trainPos: { x: '135', y: '1040' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3000 m
                    { distanceToSignal: 1800, x: 2065, y: 560 },
                    { distanceToSignal: 500, x: 135, y: 1040 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Sl_H3',
                signalPos: { x: '230', y: '1000' },
                trainPos: { x: '245', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_H1',
                signalPos: { x: '230', y: '1020' },
                trainPos: { x: '245', y: '1020' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_H2',
                signalPos: { x: '230', y: '1040' },
                trainPos: { x: '245', y: '1040' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_H4',
                signalPos: { x: '230', y: '1060' },
                trainPos: { x: '245', y: '1060' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_H6',
                signalPos: { x: '310', y: '1080' },
                trainPos: { x: '325', y: '1080' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Sl_E3',
                signalPos: { x: '450', y: '1000' },
                trainPos: { x: '435', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_E1',
                signalPos: { x: '450', y: '1020' },
                trainPos: { x: '435', y: '1020' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_E2',
                signalPos: { x: '450', y: '1040' },
                trainPos: { x: '435', y: '1040' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_E4',
                signalPos: { x: '450', y: '1060' },
                trainPos: { x: '435', y: '1060' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_E6',
                signalPos: { x: '430', y: '1080' },
                trainPos: { x: '415', y: '1080' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Sl_C',
                signalPos: { x: '550', y: '1020' },
                trainPos: { x: '565', y: '1020' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m, peron 2800 m
                    { distanceToSignal: 4500, x: 715, y: 1020 },
                    { distanceToSignal: 2800, x: 655, y: 1020 },
                    { distanceToSignal: 500, x: 565, y: 1020 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_B',
                signalPos: { x: '550', y: '1040' },
                trainPos: { x: '565', y: '1040' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m, peron 2800 m
                    { distanceToSignal: 4500, x: 715, y: 1040 },
                    { distanceToSignal: 2800, x: 655, y: 1040 },
                    { distanceToSignal: 500, x: 565, y: 1040 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Sławków',
                    prefix: 'Sł',
                    pos: { x: 340, y: 910 },
                    posFlipped: { x: 340, y: 1130 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 360, y: 940 },
                    rotation: 180,
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 320, y: 965 } },
                    { label: 'Peron II', width: 100, height: 10, pos: { x: 300, y: 1025 } },
                ],
                trackLabels: [
                    { text: '5', pos: { x: 380, y: 980 } },
                    { text: '3', pos: { x: 340, y: 1000 } },
                    { text: '1', pos: { x: 340, y: 1020 } },
                    { text: '2', pos: { x: 340, y: 1040 } },
                    { text: '4', pos: { x: 340, y: 1060 } },
                    { text: '6', pos: { x: 370, y: 1080 } },
                    { text: '8', pos: { x: 370, y: 1100 } },
                ]
            },
        ]
    },
    "SLAWKOW_BUKOWNO": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M560,1020 LR250',
                    'M560,1040 LR250',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Bukowno Przymiarki',
                    pos: { x: 680, y: 990 },
                    posFlipped: { x: 680, y: 990 },
                    platforms: [
                        { pos: { x: 660, y: 1005 }, width: 50, height: 10 },
                        { pos: { x: 660, y: 1045 }, width: 50, height: 10 }
                    ]
                }
            },
        ]
    },
    "381_Bo_BUKOWNO": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T11
                    'M960,940 SWUP20 LR35 SPR10 LR140 SPR10 LR15 SWDN20',
                    // TOR 1S - T5 - TOR 1S
                    'M960,1020 SWUP20 LR15 SWUP20 LR15 SPR10 LR120 SPR10 LR15 SWDN20 LR15 SWDN20',
                    // T3
                    'M867,1000 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR90 SPR10 LR120 SPR10 LR100 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // TOR 2B - T6
                    'M860,1080 LR120 SPR10 LR100 SPR10 LR20',
                    // T201
                    'M815,920 DOT5-5-10 SPR10 LR20 SWUP20 LR35 SPR10 LR140 SPR10 LR75 SWDN40 LR60',
                    // T203
                    'M960,900 SWUP20 LR15 SPR10 LR140 SPR10 LR15 SWDN20',
                    // T100 SW106ab/cd
                    'M1210,980 LR25 SWUP20 LR15 SWUP60 LR15 SSL DOT4-2-3',
                    // T4 RIGHT
                    'M1155,1060 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',

                    'M1235,980 LR15 BUFF-R',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 1S - T1
                    'M820,1020 LR180 SPR10 LR120 SPR10 LR140',
                    // TOR 2S - T2
                    'M820,1040 LR160 SPR10 LR100 SPR10 LR180',
                    // TOR 1B - T4
                    'M820,1060 LR160 SPR10 LR100 SPR10 LR40',
                    // TOR 2B
                    'M820,1080 LR40',
                    // TOR 1B - T11 - TOR 2S
                    'M860,1080 SWUP20 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20 LR15 SWUP60 LR15 SPR220 LR15 SWDN40 LR15 SWDN20 LR15 SWDN20 LR15 SWDN20',
                    // SW42/41 - T8 - SW7/4
                    'M840,1020 SWDN20 LR75 M920,1040 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SPR10 LR100 SPR10 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20 LR35 SWUP20',
                    // T9
                    'M950,940 LR50 SPR10 LR140 SPR10 LR20',
                    // T7
                    'M980,940 SWDN20 LR15 SPR10 LR140 SPR10 LR15 SWDN20 LR20',

                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Bo_T',
                signalPos: { x: '920', y: '920' },
                trainPos: { x: '905', y: '920' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_K',
                signalPos: { x: '820', y: '1020' },
                trainPos: { x: '805', y: '1020' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m, peron 2500 m
                    { distanceToSignal: 4500, x: 655, y: 1020 },
                    { distanceToSignal: 2500, x: 715, y: 1020 },
                    { distanceToSignal: 500, x: 805, y: 1020 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_L',
                signalPos: { x: '820', y: '1040' },
                trainPos: { x: '805', y: '1040' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m, peron 2500 m
                    { distanceToSignal: 4500, x: 655, y: 1040 },
                    { distanceToSignal: 2500, x: 715, y: 1040 },
                    { distanceToSignal: 500, x: 805, y: 1040 },
                ],
                trainPosDistance2: {
                    totalDistance: 6000,
                    lines: [
                        { startX: 655, endX: 805, y: 1040 }
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_O',
                signalPos: { x: '820', y: '1060' },
                trainPos: { x: '805', y: '1060' },
                // DISTANCE TO MAIN SIGNAL: ~9000 m
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_P',
                signalPos: { x: '820', y: '1080' },
                trainPos: { x: '805', y: '1080' },
                // DISTANCE TO MAIN SIGNAL: ~9000 m
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Bo_S',
                signalPos: { x: '980', y: '880' },
                trainPos: { x: '995', y: '880' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_R',
                signalPos: { x: '980', y: '900' },
                trainPos: { x: '995', y: '900' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F11',
                signalPos: { x: '1000', y: '920' },
                trainPos: { x: '1015', y: '920' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F9',
                signalPos: { x: '1000', y: '940' },
                trainPos: { x: '1015', y: '940' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F7',
                signalPos: { x: '1000', y: '960' },
                trainPos: { x: '1015', y: '960' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F5',
                signalPos: { x: '1000', y: '980' },
                trainPos: { x: '1015', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F3',
                signalPos: { x: '1000', y: '1000' },
                trainPos: { x: '1015', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F1',
                signalPos: { x: '1000', y: '1020' },
                trainPos: { x: '1015', y: '1020' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F2',
                signalPos: { x: '980', y: '1040' },
                trainPos: { x: '995', y: '1040' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F4',
                signalPos: { x: '980', y: '1060' },
                trainPos: { x: '995', y: '1060' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F6',
                signalPos: { x: '980', y: '1080' },
                trainPos: { x: '995', y: '1080' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F8',
                signalPos: { x: '980', y: '1100' },
                trainPos: { x: '995', y: '1100' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Bo_J',
                signalPos: { x: '1140', y: '880' },
                trainPos: { x: '1125', y: '880' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_H',
                signalPos: { x: '1140', y: '900' },
                trainPos: { x: '1125', y: '900' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D11',
                signalPos: { x: '1160', y: '920' },
                trainPos: { x: '1145', y: '920' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D9',
                signalPos: { x: '1160', y: '940' },
                trainPos: { x: '1145', y: '940' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D7',
                signalPos: { x: '1160', y: '960' },
                trainPos: { x: '1145', y: '960' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D5',
                signalPos: { x: '1140', y: '980' },
                trainPos: { x: '1125', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D3',
                signalPos: { x: '1140', y: '1000' },
                trainPos: { x: '1125', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D1',
                signalPos: { x: '1140', y: '1020' },
                trainPos: { x: '1125', y: '1020' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D2',
                signalPos: { x: '1100', y: '1040' },
                trainPos: { x: '1085', y: '1040' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D4',
                signalPos: { x: '1100', y: '1060' },
                trainPos: { x: '1085', y: '1060' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D6',
                signalPos: { x: '1100', y: '1080' },
                trainPos: { x: '1085', y: '1080' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D8',
                signalPos: { x: '1100', y: '1100' },
                trainPos: { x: '1085', y: '1100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Bo_G',
                signalPos: { x: '1280', y: '940' },
                trainPos: { x: '1295', y: '940' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_B',
                signalPos: { x: '1280', y: '1020' },
                trainPos: { x: '1295', y: '1020' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m
                    { distanceToSignal: 3000, x: 1405, y: 1020 },
                    { distanceToSignal: 500, x: 1295, y: 1020 },
                ],
                trainPosDistance2: {
                    totalDistance: 6000,
                    lines: [
                        { startX: 1405, endX: 1295, y: 1020 }
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_A',
                signalPos: { x: '1280', y: '1040' },
                trainPos: { x: '1295', y: '1040' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m
                    { distanceToSignal: 3000, x: 1405, y: 1040 },
                    { distanceToSignal: 500, x: 1295, y: 1040 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Bukowno',
                    prefix: 'Bo',
                    pos: { x: 1060, y: 850 },
                    posFlipped: { x: 1040, y: 1140 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 925, y: 1090 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 1020, y: 1025 } },
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 1020, y: 1065 } },
                ],
                trackLabels: [
                    { text: '203', pos: { x: 1060, y: 880 } },
                    { text: '201', pos: { x: 1060, y: 900 } },
                    { text: '11', pos: { x: 1080, y: 920 } },
                    { text: '9', pos: { x: 1080, y: 940 } },
                    { text: '7', pos: { x: 1080, y: 960 } },
                    { text: '5', pos: { x: 1070, y: 980 } },
                    { text: '3', pos: { x: 1070, y: 1000 } },
                    { text: '1', pos: { x: 1070, y: 1020 } },
                    { text: '2', pos: { x: 1040, y: 1040 } },
                    { text: '4', pos: { x: 1040, y: 1060 } },
                    { text: '6', pos: { x: 1040, y: 1080 } },
                    { text: '8', pos: { x: 1040, y: 1100 } },
                ]
            },
        ]
    },
    "BUKOWNO_OLKUSZ": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1290,940 LR110 SWDN40 LR105',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1290,1020 LR210',
                    'M1290,1040 LR210',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "2966_O_OLKUSZ": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // TRACK ABOVE
                    'M1510,980 LR370',
                    // T3
                    'M1550,1020 SWUP20 LR15 SPR10 LR100 SPR10 LR15 SWDN20',
                    // BOTTOM TRACKS
                    // 'M1570,1060 SWDN20 LR210 SWUP20',
                    // 'M1560,1080 BUFF-L LR280 BUFF-R',
                    // 'M1675,1100 SWUP20 LR15 SWDN20 LR15 SWDN20 LR15 BUFF-R',
                    // 'M1660,1100 BUFF-L LR75 BUFF-R',
                    // 'M1820,1080 SWUP20 LR15 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T1
                    'M1510,1020 LR60 SPR10 LR160 SPR10 LR80',
                    // T2
                    'M1510,1040 LR230 SPR10 LR80',
                    // T4
                    'M1530,1020 SWDN20 LR15 SWDN20 LR15 SPR10 LR160 SPR10 LR15 SWUP20',
                    // CROSS on Right
                    'M1790,1020 CROSS',

                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'O1_SzN1',
                signalPos: { x: '1510', y: '1020' },
                trainPos: { x: '1495', y: '1020' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m
                    { distanceToSignal: 3000, x: 1385, y: 1020 },
                    { distanceToSignal: 500, x: 1495, y: 1020 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_sz',
            },
            {
                signalName: 'O1_H',
                signalPos: { x: '1510', y: '1040' },
                trainPos: { x: '1495', y: '1040' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m
                    { distanceToSignal: 3000, x: 1385, y: 1040 },
                    { distanceToSignal: 500, x: 1495, y: 1040 },
                ],
                trainPosDistance2: {
                    totalDistance: 6000,
                    lines: [
                        { startX: 1385, endX: 1495, y: 1040 }
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'O1_G',
                signalPos: { x: '1570', y: '1000' },
                trainPos: { x: '1585', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'O1_F',
                signalPos: { x: '1570', y: '1020' },
                trainPos: { x: '1585', y: '1020' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'O1_E',
                signalPos: { x: '1570', y: '1060' },
                trainPos: { x: '1585', y: '1060' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'O_B3',
                signalPos: { x: '1690', y: '1000' },
                trainPos: { x: '1675', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'O_B',
                signalPos: { x: '1750', y: '1020' },
                trainPos: { x: '1735', y: '1020' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'O_C',
                signalPos: { x: '1750', y: '1040' },
                trainPos: { x: '1735', y: '1040' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'O_D',
                signalPos: { x: '1750', y: '1060' },
                trainPos: { x: '1735', y: '1060' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'O_A',
                signalPos: { x: '1830', y: '1020' },
                trainPos: { x: '1845', y: '1020' },
                trainPosDistance: [
                    { distanceToSignal: 5000, x: 1995, y: 1020 },
                    { distanceToSignal: 500, x: 1845, y: 1020 },
                ],
                trainPosDistance2: {
                    totalDistance: 6000,
                    lines: [
                        { startX: 1995, endX: 1845, y: 1020 }
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'O_SzN2',
                signalPos: { x: '1830', y: '1040' },
                trainPos: { x: '1845', y: '1040' },
                trainPosDistance: [
                    { distanceToSignal: 5000, x: 1995, y: 1040 },
                    { distanceToSignal: 500, x: 1845, y: 1040 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_sz',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Olkusz',
                    prefix: 'O',
                    pos: { x: 1660, y: 950 },
                    posFlipped: { x: 1660, y: 1090 }
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 1590, y: 985 } },
                    { label: 'Peron II', width: 110, height: 10, pos: { x: 1590, y: 1025 } },
                ],
                trackLabels: [
                    { text: '3', pos: { x: 1630, y: 1000 } },
                    { text: '1', pos: { x: 1660, y: 1020 } },
                    { text: '2', pos: { x: 1660, y: 1040 } },
                    { text: '4', pos: { x: 1660, y: 1060 } },
                ]
            },
        ]
    },
    "OLKUSZ_JAROSZOWIECOLKUSKI": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1840,1020 LR250',
                    'M1840,1040 LR250',
                ]
            },
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1880,980 LR210',
                ]
            },
        ],

        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "533_JO_JAROSZOWIECOLKUSKI": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // TRACKS
                    'M2140,960 DOT5-2-4 LR30 DOT5-2-4',
                    'M2100,980 LR215 SWUP10 LR50 SWDN30 LR15',
                    'M2145,1000 BUFF-L LR50 SPR10 LR100 SPR10 LR45 BUFF-R',

                    // SWITCHES
                    'M2155,1020 SWUP20 LR15 SWUP40',
                    'M2335,1000 SWDN20',
                    'M2325,1000 SWUP10 LR25 BUFF-R',
                    'M2335,990 SWUP10 LR10 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TRACKS
                    'M2100,1020 LR95 SPR10 LR185',
                    'M2100,1040 LR205 SPR10 LR75',
                    'M2115,1040 SWUP20 LR15 SWDN20 LR15 SWDN20 LR35 SPR10 LR100 SPR10 LR15 SWUP20',

                    // SWITCHES
                    'M2350,1020 SWDN20 LR15 SWUP20',

                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'JO_M',
                signalPos: { x: '2100', y: '980' },
                trainPos: { x: '2085', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'JO_SzN1',
                signalPos: { x: '2100', y: '1020' },
                trainPos: { x: '2085', y: '1020' },
                trainPosDistance: [
                    { distanceToSignal: 5000, x: 1935, y: 1020 },
                    { distanceToSignal: 500, x: 2085, y: 1020 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_sz',
            },
            {
                signalName: 'JO_H',
                signalPos: { x: '2100', y: '1040' },
                trainPos: { x: '2085', y: '1040' },
                trainPosDistance: [
                    { distanceToSignal: 5000, x: 1935, y: 1040 },
                    { distanceToSignal: 500, x: 2085, y: 1040 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'JO_G',
                signalPos: { x: '2195', y: '1000' },
                trainPos: { x: '2210', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'JO_F',
                signalPos: { x: '2195', y: '1020' },
                trainPos: { x: '2210', y: '1020' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'JO_E',
                signalPos: { x: '2195', y: '1060' },
                trainPos: { x: '2210', y: '1060' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'JO1_B',
                signalPos: { x: '2315', y: '1000' },
                trainPos: { x: '2300', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'JO1_C',
                signalPos: { x: '2315', y: '1040' },
                trainPos: { x: '2300', y: '1040' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'JO1_D',
                signalPos: { x: '2315', y: '1060' },
                trainPos: { x: '2300', y: '1060' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'LHS2_L',
                signalPos: { x: '2390', y: '1000' },
                trainPos: { x: '2405', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'JO1_A',
                signalPos: { x: '2390', y: '1020' },
                trainPos: { x: '2405', y: '1020' },
                trainPosDistance: [
                    { distanceToSignal: 4000, x: 105, y: 1260 },
                    { distanceToSignal: 2000, x: 25, y: 1260 },
                    { distanceToSignal: 500, x: 2405, y: 1020 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'JO1_SzN2',
                signalPos: { x: '2390', y: '1040' },
                trainPos: { x: '2405', y: '1040' },
                trainPosDistance: [
                    { distanceToSignal: 4000, x: 105, y: 1280 },
                    { distanceToSignal: 2000, x: 25, y: 1280 },
                    { distanceToSignal: 500, x: 2405, y: 1040 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_sz',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Jaroszowiec Olkuski',
                    prefix: 'JO',
                    pos: { x: 2255, y: 920 },
                    posFlipped: { x: 2255, y: 1090 }
                },
                platforms: [
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 2225, y: 1025 } },
                ],
                trackLabels: [
                    { text: '3', pos: { x: 2255, y: 1000 } },
                    { text: '1', pos: { x: 2255, y: 1020 } },
                    { text: '2', pos: { x: 2255, y: 1040 } },
                    { text: '4', pos: { x: 2255, y: 1060 } },
                ]
            },
        ]
    },
    /*"285_BG_BOROWAGORKA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T4 - SW1/2
                    'M200,1150 DOT5-5-11 LR45 SWDN40 LR15 SWDN20 LR15 SWUP20',
                    // T3 - SW6
                    'M200,1170 DOT5-5-11 LR10 SWDN20 LR15 SWDN20',
                    // T1
                    'M200,1190 DOT5-5-11 LR110',
                    // T2
                    'M200,1210 DOT5-5-10 SPR10 LR110',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: '285_BG_C',
                signalPos: { x: '305', y: '1210' },
                trainPos: { x: '290', y: '1210' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            // ~9km
            {
                signalName: '285_BG_B',
                signalPos: { x: '415', y: '1190' },
                trainPos: { x: '430', y: '1190' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~9000 m
                    { distanceToSignal: 5000, x: 715, y: 1060 },
                    { distanceToSignal: 500, x: 430, y: 1190 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '285_BG_A',
                signalPos: { x: '415', y: '1210' },
                trainPos: { x: '430', y: '1210' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~9000 m
                    { distanceToSignal: 5000, x: 715, y: 1080 },
                    { distanceToSignal: 500, x: 430, y: 1210 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Borowa Górka',
                    prefix: 'BG',
                    pos: { x: 340, y: 1130 },
                    posFlipped: { x: 340, y: 1240 }
                },
            },
        ]
    },
    "BOROWAGORKA_BUKOWNO": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M425,1190 LR180 SWUP130 LR200',
                    'M425,1210 LR200 SWUP130 LR180',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },*/
    "BOROWAGORKA_BUKOWNO": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M705,1060 DOT5-5-11',
                    'M705,1080 DOT5-5-11',
                ]
            },
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: '285_BG_C',
                invisibleSignal: true,
                signalPos: { x: '705', y: '1080' },
                trainPos: { x: '700', y: '1080' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            // TODO Add signal prediction ~9km
            {
                signalName: '285_BG_B',
                invisibleSignal: true,
                signalPos: { x: '700', y: '1060' },
                trainPos: { x: '715', y: '1060' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '285_BG_A',
                invisibleSignal: true,
                signalPos: { x: '700', y: '1080' },
                trainPos: { x: '715', y: '1080' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": []
    },
    "JAROSZOWIECOLKUSKI_WOLBROM_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2400,1020 LR120 TEND',
                    'M2400,1040 LR120 TEND',
                ]
            },
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M2400,1000 LR120 TEND',
                ]
            },
        ],

        "SIGNALS": [],
        "ANNOTATIONS": []
    },


    "JAROSZOWIECOLKUSKI_WOLBROM_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M10,1250 TSTART LR180 SPR10 LR100 SPR10 LR300',
                    'M10,1270 TSTART LR180 SPR10 LR100 SPR10 LR300',
                ]
            },
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M10,1230 TSTART LR100 SPR10 LR55 SPR10 LR100 SPR10 LR55 SPR10 LR260',

                    'M165,1220 SWUP20 LR15 SPR10 LR100 SPR10 LR15 SWDN20',
                    'M145,1240 SWUP20 LR35 SPR10 LR100 SPR10 LR35 SWDN20',


                ]
            },
        ],

        "SIGNALS": [
            {
                signalName: 'LHS1_N',
                signalPos: { x: '130', y: '1240' },
                trainPos: { x: '115', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Za_C',
                signalPos: { x: '210', y: '1260' },
                trainPos: { x: '195', y: '1260' },
                trainPosDistance: [
                    { distanceToSignal: 4000, x: 2495, y: 1020 },
                    { distanceToSignal: 2000, x: 115, y: 1260 },
                    { distanceToSignal: 500, x: 195, y: 1260 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'apo_red-green',
            },
            {
                signalName: 'Za_D',
                signalPos: { x: '210', y: '1280' },
                trainPos: { x: '195', y: '1280' },
                trainPosDistance: [
                    { distanceToSignal: 4000, x: 2495, y: 1040 },
                    { distanceToSignal: 2000, x: 115, y: 1280 },
                    { distanceToSignal: 500, x: 195, y: 1280 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'apo_red-green',
            },


            {
                signalName: 'LHS1_L',
                signalPos: { x: '185', y: '1200' },
                trainPos: { x: '200', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'LHS1_K',
                signalPos: { x: '185', y: '1220' },
                trainPos: { x: '200', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'LHS1_J',
                signalPos: { x: '185', y: '1240' },
                trainPos: { x: '200', y: '1240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },

            {
                signalName: 'LHS1_D',
                signalPos: { x: '305', y: '1200' },
                trainPos: { x: '290', y: '1200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'LHS1_E',
                signalPos: { x: '305', y: '1220' },
                trainPos: { x: '290', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'LHS1_F',
                signalPos: { x: '305', y: '1240' },
                trainPos: { x: '290', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },


            {
                signalName: 'Za_B',
                signalPos: { x: '310', y: '1260' },
                trainPos: { x: '325', y: '1260' },
                trainPosDistance: [
                    { distanceToSignal: 5000, x: 525, y: 1260 },
                    { distanceToSignal: 2500, x: 425, y: 1260 },
                    { distanceToSignal: 500, x: 325, y: 1260 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'apo_red-green',
            },
            {
                signalName: 'Za_A',
                signalPos: { x: '310', y: '1280' },
                trainPos: { x: '325', y: '1280' },
                trainPosDistance: [
                    { distanceToSignal: 5000, x: 525, y: 1280 },
                    { distanceToSignal: 2500, x: 425, y: 1280 },
                    { distanceToSignal: 500, x: 325, y: 1280 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'apo_red-green',
            },

            {
                signalName: 'LHS1_A',
                signalPos: { x: '360', y: '1240' },
                trainPos: { x: '375', y: '1240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Zarzecze APO',
                    prefix: 'Za',
                    pos: { x: 260, y: 1170 },
                    posFlipped: { x: 260, y: 1320 }
                },
                trackLabels: [
                    { text: '5', pos: { x: 245, y: 1200 } },
                    { text: '3', pos: { x: 245, y: 1220 } },
                    { text: '1', pos: { x: 245, y: 1240 } },
                    { text: '1', pos: { x: 260, y: 1260 } },
                    { text: '2', pos: { x: 260, y: 1280 } },
                ]
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Chrząstowice Olkuskie',
                    pos: { x: 155, y: 1305 },
                    posFlipped: { x: 155, y: 1305 },
                    platforms: [
                        { pos: { x: 130, y: 1247 }, width: 50, height: 10 },
                        { pos: { x: 130, y: 1283 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Zarzecze',
                    pos: { x: 380, y: 1225 },
                    posFlipped: { x: 380, y: 1305 },
                    platforms: [
                        { pos: { x: 355, y: 1247 }, width: 50, height: 10 },
                        { pos: { x: 355, y: 1283 }, width: 50, height: 10 }
                    ]
                }
            },
        ]
    },
    "5013_W_WOLBROM": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M630,1240 LR15 SWUP40 LR290 SWDN40 LR20',

                    // T13
                    // 'M740,1240 SWUP20 LR125 SWDN20',
                    // T11
                    // 'M720,1260 SWUP20 LR170 SWDN40',
                    // T5
                    'M700,1240 SWUP20 LR35 SPR10 LR100 SPR10 LR15 SWDN20',
                    // T6
                    'M700,1300 SWDN20 LR15 SPR10 LR50 BUFF-R',

                    'M670,1240 BUFF-L LR15',
                    'M650,1300 DOT5-2-5',

                    // T4 RIGHT
                    'M875,1300 LR15 BUFF-R',
                    // T4 RIGHT
                    // 'M870,1360 DOT5-2-3 SWUP20',

                    // T13 RIGHT
                    // 'M870,1220 LR50 DOT5-2-4',
                    // 'M910,1220 SWDN20 LR25 BUFF-R',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TRACKS

                    // T3
                    'M680,1260 SWUP20 LR55 SPR10 LR100 SPR10 LR35 SWDN20 LR15 SWDN20',
                    // T1
                    'M630,1260 LR110 SPR10 LR185',
                    // T2
                    'M630,1280 LR220 SPR10 LR75',
                    // T4
                    'M680,1280 SWDN20 LR165 SPR10 LR15 SWUP20',

                    // SWITCHES


                    // CROSS
                    'M645,1260 CROSS',


                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'W_SzN1',
                signalPos: { x: '630', y: '1260' },
                trainPos: { x: '615', y: '1260' },
                trainPosDistance: [
                    { distanceToSignal: 5000, x: 415, y: 1260 },
                    { distanceToSignal: 2500, x: 515, y: 1260 },
                    { distanceToSignal: 500, x: 615, y: 1260 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_sz',
            },
            {
                signalName: 'W_K',
                signalPos: { x: '630', y: '1280' },
                trainPos: { x: '615', y: '1280' },
                trainPosDistance: [
                    { distanceToSignal: 5000, x: 415, y: 1280 },
                    { distanceToSignal: 2500, x: 515, y: 1280 },
                    { distanceToSignal: 500, x: 615, y: 1280 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'W_J',
                signalPos: { x: '740', y: '1220' },
                trainPos: { x: '755', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'W_H',
                signalPos: { x: '740', y: '1240' },
                trainPos: { x: '755', y: '1240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'W_G',
                signalPos: { x: '740', y: '1260' },
                trainPos: { x: '755', y: '1260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'W_F',
                signalPos: { x: '720', y: '1320' },
                trainPos: { x: '735', y: '1320' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'W1_B',
                signalPos: { x: '860', y: '1220' },
                trainPos: { x: '845', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'W1_C',
                signalPos: { x: '860', y: '1240' },
                trainPos: { x: '845', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'W1_D',
                signalPos: { x: '860', y: '1280' },
                trainPos: { x: '845', y: '1280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'W1_E',
                signalPos: { x: '860', y: '1300' },
                trainPos: { x: '845', y: '1300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'W1_A',
                signalPos: { x: '935', y: '1260' },
                trainPos: { x: '950', y: '1260' },
                // PERON ~4350 m
                trainPosDistance: [
                    { distanceToSignal: 5000, x: 1165, y: 1260 },
                    { distanceToSignal: 3000, x: 1065, y: 1260 },
                    { distanceToSignal: 500, x: 950, y: 1260 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'W1_SzN2',
                signalPos: { x: '935', y: '1280' },
                trainPos: { x: '950', y: '1280' },
                // PERON ~4350 m
                trainPosDistance: [
                    { distanceToSignal: 5000, x: 1165, y: 1280 },
                    { distanceToSignal: 3000, x: 1065, y: 1280 },
                    { distanceToSignal: 500, x: 950, y: 1280 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_sz',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Wolbrom',
                    prefix: 'W',
                    pos: { x: 800, y: 1170 },
                    posFlipped: { x: 800, y: 1360 }
                },
                platforms: [
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 770, y: 1265 } },
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 785, y: 1305 } },
                    { label: 'Peron I', width: 35, height: 10, pos: { x: 735, y: 1325 } },
                ],
                trackLabels: [
                    // { text: '13', pos: { x: 800, y: 1220 } },
                    // { text: '11', pos: { x: 800, y: 1240 } },
                    { text: '5', pos: { x: 800, y: 1220 } },
                    { text: '3', pos: { x: 800, y: 1240 } },
                    { text: '1', pos: { x: 800, y: 1260 } },
                    { text: '2', pos: { x: 800, y: 1280 } },
                    { text: '4', pos: { x: 800, y: 1300 } },
                    { text: '6', pos: { x: 755, y: 1320 } },
                ]
            },
        ]
    },
    "WOLBROM_CHARSZNICA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M945,1260 LR315 SPR10 LR30 SPR10 LR240',
                    'M945,1280 LR315 SPR10 LR30 SPR10 LR240',
                ]
            },
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // LK65
                    'M965,1240 LR550 SWUP80 LR1020 TEND',
                ]
            },
        ],

        "SIGNALS": [
            {
                signalName: 'GA_C',
                signalPos: { x: '1270', y: '1260' },
                trainPos: { x: '1255', y: '1260' },
                // PERON ~2900 m
                trainPosDistance: [
                    { distanceToSignal: 5000, x: 1040, y: 1260 },
                    { distanceToSignal: 2900, x: 1155, y: 1260 },
                    { distanceToSignal: 500, x: 1255, y: 1260 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'apo_red-green',
            },
            {
                signalName: 'GA_D',
                signalPos: { x: '1270', y: '1280' },
                trainPos: { x: '1255', y: '1280' },
                // PERON ~2900 m
                trainPosDistance: [
                    { distanceToSignal: 5000, x: 1040, y: 1280 },
                    { distanceToSignal: 2900, x: 1155, y: 1280 },
                    { distanceToSignal: 500, x: 1255, y: 1280 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'apo_red-green',
            },

            {
                signalName: 'Ga_B',
                signalPos: { x: '1300', y: '1260' },
                trainPos: { x: '1315', y: '1260' },
                trainPosDistance: [
                    { distanceToSignal: 4000, x: 1455, y: 1260 },
                    { distanceToSignal: 500, x: 1315, y: 1260 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'apo_red-green',
            },
            {
                signalName: 'Ga_A',
                signalPos: { x: '1300', y: '1280' },
                trainPos: { x: '1315', y: '1280' },
                trainPosDistance: [
                    { distanceToSignal: 4000, x: 1455, y: 1280 },
                    { distanceToSignal: 500, x: 1315, y: 1280 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'apo_red-green',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Gajówka APO',
                    prefix: 'Ga',
                    pos: { x: 1285, y: 1200 },
                    posFlipped: { x: 1285, y: 1320 }
                },
                trackLabels: [
                    { text: '5', pos: { x: 245, y: 1200 } },
                    { text: '3', pos: { x: 245, y: 1220 } },
                    { text: '1', pos: { x: 245, y: 1240 } },
                    { text: '1', pos: { x: 260, y: 1260 } },
                    { text: '2', pos: { x: 260, y: 1280 } },
                ]
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Jeżówka',
                    pos: { x: 1125, y: 1225 },
                    posFlipped: { x: 1125, y: 1305 },
                    platforms: [
                        { pos: { x: 1100, y: 1247 }, width: 50, height: 10 },
                        { pos: { x: 1100, y: 1283 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Gajówka',
                    pos: { x: 1375, y: 1225 },
                    posFlipped: { x: 1375, y: 1305 },
                    platforms: [
                        { pos: { x: 1350, y: 1247 }, width: 50, height: 10 },
                        { pos: { x: 1350, y: 1283 }, width: 50, height: 10 }
                    ]
                }
            },
        ]
    },
    "447_Ch_CHARSZNICA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T7
                    // 'M1620,1240 BUFF-L LR170 BUFF-R',
                    // T3 LEFT - T5
                    'M1585,1240 BUFF-L LR30 SWUP20 LR170 SWDN20',
                    // T4 RIGHT
                    'M1810,1300 LR15 BUFF-R',

                    //SW
                    // 'M1635,1260 SWUP20',
                    // 'M1665,1260 SWUP20 LR15 SWUP20 LR15 BUFF-R',
                    // 'M1735,1240 SWUP20 LR15 BUFF-R',
                    // 'M1750,1240 SWUP10 LR15 BUFF-R',
                    // 'M1770,1240 SWDN20',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T3
                    'M1575,1280 SWUP20 LR15 SWUP20 LR55 SPR10 LR100 SPR10 LR35 SWDN20 LR15 SWDN20',
                    // T1
                    'M1560,1260 LR95 SPR10 LR100 SPR10 LR75',
                    // T2
                    'M1560,1280 LR205 SPR10 LR85',
                    // T4
                    'M1615,1260 SWDN20 LR15 SWDN20 LR15 SPR10 LR100 SPR10 LR35 SWUP20',

                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Ch1_SzN1',
                signalPos: { x: '1560', y: '1260' },
                trainPos: { x: '1545', y: '1260' },
                trainPosDistance: [
                    { distanceToSignal: 4000, x: 1435, y: 1260 },
                    { distanceToSignal: 500, x: 1545, y: 1260 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_sz',
            },
            {
                signalName: 'Ch1_H',
                signalPos: { x: '1560', y: '1280' },
                trainPos: { x: '1545', y: '1280' },
                trainPosDistance: [
                    { distanceToSignal: 4000, x: 1435, y: 1280 },
                    { distanceToSignal: 500, x: 1545, y: 1280 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Ch1_G',
                signalPos: { x: '1655', y: '1240' },
                trainPos: { x: '1670', y: '1240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ch1_F',
                signalPos: { x: '1655', y: '1260' },
                trainPos: { x: '1670', y: '1260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ch1_E',
                signalPos: { x: '1655', y: '1300' },
                trainPos: { x: '1670', y: '1300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Ch_B',
                signalPos: { x: '1775', y: '1240' },
                trainPos: { x: '1760', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ch_K',
                signalPos: { x: '1775', y: '1260' },
                trainPos: { x: '1760', y: '1260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ch_C',
                signalPos: { x: '1775', y: '1280' },
                trainPos: { x: '1760', y: '1280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ch_D',
                signalPos: { x: '1775', y: '1300' },
                trainPos: { x: '1760', y: '1300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Ch_Y',
                signalPos: { x: '1860', y: '1260' },
                trainPos: { x: '1845', y: '1260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ch_A',
                signalPos: { x: '1860', y: '1260' },
                trainPos: { x: '1875', y: '1260' },
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 1995, y: 1260 },
                    { distanceToSignal: 500, x: 1875, y: 1260 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ch_X',
                signalPos: { x: '1860', y: '1280' },
                trainPos: { x: '1875', y: '1280' },
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 1995, y: 1280 },
                    { distanceToSignal: 500, x: 1875, y: 1280 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Charsznica',
                    prefix: 'Ch',
                    pos: { x: 1715, y: 1190 },
                    posFlipped: { x: 1715, y: 1340 }
                },
                platforms: [
                    { label: 'Peron III', width: 60, height: 10, pos: { x: 1685, y: 1265 } },
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 1685, y: 1285 } },
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 1685, y: 1305 } },
                ],
                trackLabels: [
                    // { text: '7', pos: { x: 1715, y: 1200 } },
                    { text: '5', pos: { x: 1715, y: 1220 } },
                    { text: '3', pos: { x: 1715, y: 1240 } },
                    { text: '1', pos: { x: 1715, y: 1260 } },
                    { text: '2', pos: { x: 1715, y: 1280 } },
                    { text: '4', pos: { x: 1715, y: 1300 } },
                ]
            },
        ]
    },
    "CHARSZNICA_TUNEL": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1870,1260 LR220',
                    'M1870,1280 LR220',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "4595_Tl_TUNEL": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // BUFFER RIGHT TRACK 4
                    'M2195,1380 LL15 BUFF-L',
                    // BUFFER LEFT TRACK 4
                    'M2385,1380 LR15 BUFF-R',

                    // T11
                    'M2185,1260 LR15 DERAILER LR6 SPR2 SSL LR30 SPR2 BUFF-R',
                    // BUFF-L SPR2 LR30 SSR SPR2 LR6 DERAILER LR15

                    // EOT
                    'M2120,1280 SWDN20 LR10 SPR2 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 2K - 2a/2b - TOR 2M
                    'M2100,1340 LR110 SPR10 LR140 SPR10 LR40',
                    //~ TOR 1K - 1a/1b - TOR 1M
                    'M2100,1360 LR110 SPR10 LR140 SPR10 LR40',

                    //^ SW1/2 - 4a/4b - SW11/12 - SW14/16 - SW22/23
                    'M2140,1360 SWUP20 LR20 SWDN20 LR20 SWDN20 LR15 SPR10 LR140 SPR10 LR15 SWUP20',

                    //~ SW13/15 - TOR 1C
                    'M2100,1260 LR85 SWDN80',
                    //~ SW21 - TOR 2C
                    'M2100,1280 LR50 SWDN60',
                    //? SW24/25
                    'M2130,1260 SWDN20',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1980,1340 DOT5-5-3 SPR5 LR80' ,
                    'M1980,1360 DOT5-5-3 SPR5 LR80',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'Tl_A',
                signalPos: { x: '2410', y: '1360' },
                trainPos: { x: '2425', y: '1360' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_B',
                signalPos: { x: '2410', y: '1340' },
                trainPos: { x: '2425', y: '1340' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },

            {
                signalName: 'Tl_E',
                signalPos: { x: '2370', y: '1380' },
                trainPos: { x: '2355', y: '1380' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Tl_D',
                signalPos: { x: '2370', y: '1360' },
                trainPos: { x: '2355', y: '1360' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Tl_C',
                signalPos: { x: '2370', y: '1340' },
                trainPos: { x: '2355', y: '1340' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

            {
                signalName: 'Tl_G',
                signalPos: { x: '2210', y: '1380' },
                trainPos: { x: '2225', y: '1380' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_H',
                signalPos: { x: '2210', y: '1360' },
                trainPos: { x: '2225', y: '1360' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_J',
                signalPos: { x: '2210', y: '1340' },
                trainPos: { x: '2225', y: '1340' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },

            {
                signalName: 'Tl_S',
                signalPos: { x: '2100', y: '1360' },
                trainPos: { x: '2085', y: '1360' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Tl_R',
                signalPos: { x: '2100', y: '1340' },
                trainPos: { x: '2085', y: '1340' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Tl_N',
                signalPos: { x: '2100', y: '1280' },
                trainPos: { x: '2085', y: '1280' },
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 1965, y: 1280 },
                    { distanceToSignal: 500, x: 2085, y: 1280 },
                ],
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Tl_M',
                signalPos: { x: '2100', y: '1260' },
                trainPos: { x: '2085', y: '1260' },
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 1965, y: 1260 },
                    { distanceToSignal: 500, x: 2085, y: 1260 },
                ],
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

            //? ABS signals towards Miechow
            {
                signalName: 'L8_2704N',
                invisibleSignal: true,
                signalPos: { x: '1980', y: '1360' },
                trainPos: { x: '1995', y: '1360' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'L8_2699',
                invisibleSignal: true,
                signalPos: { x: '1980', y: '1340' },
                trainPos: { x: '1995', y: '1340' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Tunel',
                    prefix: 'Tl',
                    pos: { x: 2245, y: 1220 },
                    posFlipped: { x: 2245, y: 1410 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 2240, y: 1300 },
                    rotation: 180,
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 2278, y: 1345 } },
                ],
                trackLabels: [
                    { text: '4a', pos: { x: 2325, y: 1380 } },
                    { text: '2a', pos: { x: 2325, y: 1360 } },
                    { text: '1a', pos: { x: 2325, y: 1340 } },
                    { text: '4b', pos: { x: 2255, y: 1380 } },
                    { text: '2b', pos: { x: 2255, y: 1360 } },
                    { text: '1b', pos: { x: 2255, y: 1340 } },
                ]
            },
        ]
    },
    "CHARSZNICA_TUNEL_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2420,1340 LR100 SPR10 LR10 TEND',
                    'M2420,1360 LR100 SPR10 LR10 TEND',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'L62_2665N',
                signalPos: { x: '2530', y: '1340' },
                trainPos: { x: '2515', y: '1340' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'L62_2666',
                signalPos: { x: '2530', y: '1360' },
                trainPos: { x: '2515', y: '1360' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
            },
        ],
        "ANNOTATIONS": [
                        {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '2663', pos: { x: 2470, y: 1340 } },
                    { text: '2676', pos: { x: 2470, y: 1360 } },
                ]
            },
        ]
    },

    "CHARSZNICA_TUNEL_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M10,1490 TSTART LR10 SPR10 ABS100-20-2 SPR30 LR100',
                    'M10,1510 TSTART LR10 SPR10 ABS100-20-2 SPR30 LR100',
                ]
            },
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // LK65
                    'M10,1430 TSTART LR252.5 SWDN200 LR437.5 SWUP80 LR30',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'L62_2663',
                signalPos: { x: '30', y: '1500' },
                trainPos: { x: '45', y: '1500' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
//                withW22: true,
            },
            {
                signalName: 'L62_2664N',
                signalPos: { x: '30', y: '1520' },
                trainPos: { x: '45', y: '1520' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
//                withW22: true,
            },
            {
                signalName: 'L62_2655N',
                signalPos: { x: '150', y: '1500' },
                trainPos: { x: '135', y: '1500' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'L62_2656',
                signalPos: { x: '150', y: '1520' },
                trainPos: { x: '135', y: '1520' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
            },

            {
                signalName: 'L62_2649',
                signalPos: { x: '150', y: '1500' },
                trainPos: { x: '165', y: '1500' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
//                withW22: true,
            },
            {
                signalName: 'L62_2650N',
                signalPos: { x: '150', y: '1520' },
                trainPos: { x: '165', y: '1520' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
//                withW22: true,
            },
            {
                signalName: 'L62_2645N',
                signalPos: { x: '270', y: '1500' },
                trainPos: { x: '255', y: '1500' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'L62_2646',
                signalPos: { x: '270', y: '1520' },
                trainPos: { x: '255', y: '1520' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'L62_2639',
                signalPos: { x: '280', y: '1500' },
                trainPos: { x: '295', y: '1500' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
//                withW22: true,
            },
            {
                signalName: 'L62_2640N',
                signalPos: { x: '280', y: '1520' },
                trainPos: { x: '295', y: '1520' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
//                withW22: true,
            },
        ],
        "ANNOTATIONS": [
                        {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '2649', pos: { x: 90, y: 1500 } },
                    { text: '2666', pos: { x: 90, y: 1520 } },
                    { text: '2639', pos: { x: 210, y: 1500 } },
                    { text: '2656', pos: { x: 210, y: 1520 } },
                    { text: '2631', pos: { x: 340, y: 1500 } },
                    { text: '2646', pos: { x: 340, y: 1520 } },
                ]
            },
        ]
    },
    "1917_Kz_KOZLOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T5 LEFT
                    'M410,1440 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR12',
                    // T5 RIGHT
                    'M655,1440 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T3 LEFT
                    'M410,1480 BUFF-L SPR2 DOT4-2-3 SSR LR12',
                    // T4 LEFT
                    'M400,1540 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M750,1500 LR80 SPR5 DOT5-5-3',
                    'M750,1520 LR80 SPR5 DOT5-5-3',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 2S - SW11/13 - T4a - SW24/28
                    'M445,1520 SWDN20 LR10 SWDN20 LR35 SPR10 LR100 SPR10 LR35 SWUP20 LR80',
                    //~ TOR 1Sp - T2a - TOR 2T
                    'M400,1520 LR70 SWDN20 LR25 SPR10 LR100 SPR10 LR25 SWUP20 LR90',
                    //~ TOR 2Sp - T1a - TOR 1T
                    'M400,1500 LR100 SPR10 LR100 SPR10 LR120',
                    //~ TOR 1S - T3 - SW26/27
                    'M445,1500 SWUP20 LR50 SPR10 LR100 SPR10 LR120',

                    //^ SW13 - T6a - SW24
                    'M475,1560 SWDN40 LR20 SPR10 LR100 SPR10 LR20 SWUP40',

                    //^ SW14/15 - T5 - SW22/23
                    'M460,1480 SWUP40 LR35 SPR10 LR100 SPR10 LR35 SWDN40',
                    //^ SW15/16 - T7 - SW12/22
                    'M475,1440 SWUP20 LR20 SPR10 LR100 SPR10 LR20 SWDN20',

                    //? SWITCHES

                    //? 1/3 - 9/11
                    'M670,1540 SWUP20 LR40 SWDN20',
                    //? CROSS 5/6/7/8
                    'M685,1500 CROSS',
                    //? 2/4 - 10/12
                    'M670,1480 SWDN20 LR40 SWUP20',

                    //? CROSS 30/31/32/33
                    'M415,1500 CROSS',

                ]
            },

        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Kz_X',
                signalPos: { x: '400', y: '1520' },
                trainPos: { x: '385', y: '1520' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_Y',
                signalPos: { x: '400', y: '1500' },
                trainPos: { x: '385', y: '1500' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Kz_R6',
                signalPos: { x: '500', y: '1600' },
                trainPos: { x: '515', y: '1600' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_R4',
                signalPos: { x: '500', y: '1560' },
                trainPos: { x: '515', y: '1560' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_R2',
                signalPos: { x: '500', y: '1540' },
                trainPos: { x: '515', y: '1540' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_S1',
                signalPos: { x: '500', y: '1500' },
                trainPos: { x: '515', y: '1500' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_S3',
                signalPos: { x: '500', y: '1480' },
                trainPos: { x: '515', y: '1480' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_S5',
                signalPos: { x: '500', y: '1440' },
                trainPos: { x: '515', y: '1440' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_S7',
                signalPos: { x: '500', y: '1420' },
                trainPos: { x: '515', y: '1420' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },

            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Kz_G6',
                signalPos: { x: '620', y: '1600' },
                trainPos: { x: '605', y: '1600' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_G4',
                signalPos: { x: '620', y: '1560' },
                trainPos: { x: '605', y: '1560' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_G2',
                signalPos: { x: '620', y: '1540' },
                trainPos: { x: '605', y: '1540' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_F1',
                signalPos: { x: '620', y: '1500' },
                trainPos: { x: '605', y: '1500' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_F3',
                signalPos: { x: '620', y: '1480' },
                trainPos: { x: '605', y: '1480' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_F5',
                signalPos: { x: '620', y: '1440' },
                trainPos: { x: '605', y: '1440' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_F7',
                signalPos: { x: '620', y: '1420' },
                trainPos: { x: '605', y: '1420' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Kz_A',
                signalPos: { x: '740', y: '1540' },
                trainPos: { x: '755', y: '1540' },
                trainPosDistance: [
                    // ~3600 m
                    { distanceToSignal: 2000, x: 895, y: 1540 },
                    { distanceToSignal: 500, x: 755, y: 1540 },
                ],
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_B',
                signalPos: { x: '740', y: '1520' },
                trainPos: { x: '755', y: '1520' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: 'Kz_C',
                signalPos: { x: '740', y: '1500' },
                trainPos: { x: '755', y: '1500' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: 'Kz_D',
                signalPos: { x: '740', y: '1480' },
                trainPos: { x: '755', y: '1480' },
                trainPosDistance: [
                    // ~3600 m
                    { distanceToSignal: 2000, x: 895, y: 1520 },
                    { distanceToSignal: 500, x: 755, y: 1480 },
                ],
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },


            // TO SPROWA
            {
                signalName: 'Sp_A',
                invisibleSignal: true,
                signalPos: { x: '860', y: '1500' },
                trainPos: { x: '845', y: '1500' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sp_B',
                invisibleSignal: true,
                signalPos: { x: '860', y: '1520' },
                trainPos: { x: '845', y: '1520' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Kozłów',
                    prefix: 'Kz',
                    pos: { x: 560, y: 1390 },
                    posFlipped: { x: 560, y: 1625 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 660, y: 1570 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron III', width: 82.5, height: 25, pos: { x: 525, y: 1447.5 } },
                    { label: 'Peron II', width: 82.5, height: 25, pos: { x: 525, y: 1507.5 } },
                    { label: 'Peron I', width: 82.5, height: 25, pos: { x: 525, y: 1567.5 } },
                ],
                trackLabels: [
                    { text: '7', pos: { x: 560, y: 1420 } },
                    { text: '5', pos: { x: 560, y: 1440 } },
                    { text: '3', pos: { x: 560, y: 1480 } },
                    { text: '1a', pos: { x: 560, y: 1500 } },
                    { text: '2a', pos: { x: 560, y: 1540 } },
                    { text: '4a', pos: { x: 560, y: 1560 } },
                    { text: '6a', pos: { x: 560, y: 1600 } },
                ]
            },
        ]
    },
    "KOZLOW_SEDZISZOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // LK65
                    'M750,1560 LR750',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M750,1480 LR135 SWDN40 LR100 SPR10 LR40 SPR10 LR220 SPR10 LR50 SPR10 LR150',
                    'M750,1540 LR240 SPR10 LR40 SPR10 LR220 SPR10 LR50 SPR10 LR150',
                ]
            }
        ],
        "SIGNALS": [
            // KIMONTOW APO
            {
                signalName: 'Kl_C',
                signalPos: { x: '1000', y: '1520' },
                trainPos: { x: '985', y: '1520' },
                trainPosDistance: [
                    // ~3600 m
                    { distanceToSignal: 2000, x: 845, y: 1480 },
                    { distanceToSignal: 500, x: 985, y: 1520 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kl_D',
                signalPos: { x: '1000', y: '1540' },
                trainPos: { x: '985', y: '1540' },
                trainPosDistance: [
                    // ~3600 m
                    { distanceToSignal: 2000, x: 845, y: 1540 },
                    { distanceToSignal: 500, x: 985, y: 1540 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kl_B',
                signalPos: { x: '1040', y: '1520' },
                trainPos: { x: '1055', y: '1520' },
                // ~3800 m PERON ~1800 m
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 1175, y: 1520 },
                    { distanceToSignal: 1500, x: 1155, y: 1520 },
                    { distanceToSignal: 500, x: 1055, y: 1520 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kl_A',
                signalPos: { x: '1040', y: '1540' },
                trainPos: { x: '1055', y: '1540' },
                // ~3800 m PERON ~1800 m
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 1175, y: 1540 },
                    { distanceToSignal: 1500, x: 1155, y: 1540 },
                    { distanceToSignal: 500, x: 1055, y: 1540 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
            // GNIEWIECIN APO
            {
                signalName: 'Gn_C',
                signalPos: { x: '1280', y: '1520' },
                trainPos: { x: '1265', y: '1520' },
                // ~3800 m PERON ~1700 m
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 1145, y: 1520 },
                    { distanceToSignal: 1500, x: 1215, y: 1520 },
                    { distanceToSignal: 500, x: 1265, y: 1520 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Gn_D',
                signalPos: { x: '1280', y: '1540' },
                trainPos: { x: '1265', y: '1540' },
                // ~3800 m PERON ~1700 m
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 1145, y: 1540 },
                    { distanceToSignal: 1500, x: 1215, y: 1540 },
                    { distanceToSignal: 500, x: 1265, y: 1540 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Gn_B',
                signalPos: { x: '1330', y: '1520' },
                trainPos: { x: '1345', y: '1520' },
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Gn_A',
                signalPos: { x: '1330', y: '1540' },
                trainPos: { x: '1345', y: '1540' },
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Klimontów',
                    pos: { x: 1185, y: 1490 },
                    posFlipped: { x: 1185, y: 1575 },
                    platforms: [
                        { pos: { x: 1160, y: 1507 }, width: 50, height: 10 },
                        { pos: { x: 1160, y: 1543 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Klimontów APO',
                    prefix: 'Kl',
                    lcsControlledBy: 'Kozłów',
                    pos: { x: 1020, y: 1470 },
                    posFlipped: { x: 1020, y: 1600 }
                },
            },
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Gniewięcin APO',
                    prefix: 'Gn',
                    lcsControlledBy: 'Kozłów',
                    pos: { x: 1305, y: 1470 },
                    posFlipped: { x: 1305, y: 1600 }
                },
            },
        ]
    },
    "3795_Sd_SEDZISZOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T4 LEFT
                    'M1525,1560 BUFF-L LR15 DERAILER LR10',
                    // T4 RIGHT
                    'M1715,1560 LR15 BUFF-R',
                    'M1695,1570 BUFF-L LR45 BUFF-R',
                    'M1705,1560 SWDN10 LR10 SWDN10 LR25 BUFF-R',
                    'M1735,1580 SWDN10 LR20 BUFF-R',
                    // T206 LEFT
                    'M1765,1560 LL15 BUFF-L',
                    // T3 LEFT
                    'M1535,1500 LL40 BUFF-L',
                    // T3 BUTTOM
                    'M1688,1510 BUFF-L LR25 SWUP10',
                    // SW115 - T13
                    'M1480,1480 DOT5-2-3 LR10 SWDN20 LR10 SWUP20 LR10 SWUP40 LR25 SWUP40 LR30 SSL LR105 SWDN20',
                    // T19
                    'M1590,1400 SWUP20 LR105 SWDN20',
                    // T1S
                    'M1500,1560 SWDN40 LR200 SWDN20 LR350 SWUP40 LR15 DOT5-5-4',
                    // T5 LEFT
                    'M1538,1480 LR10',
                    // SW47 - T57
                    'M1845,1500 LR45 SWUP60 LR55 SSL LR120 SPR10 DOT5-5-3',
                    // T55
                    'M1930,1440 SWDN20 LR15 SSL LR120 SPR10 DOT5-5-3',
                    // T53
                    'M1910,1440 SWDN40 LR35 SSL LR120 SPR10 DOT5-5-3',
                    // T51
                    'M1930,1480 SWDN20 LR15 SSL LR120 SPR10 DOT5-5-3',
                    // T204
                    'M1945,1560 SWDN20 LR10 SSL LR50 SSR LR10 SWUP20',
                    // T206
                    'M1760,1540 SWDN20 LR40 SSL LR70 SPR10 LR10 SWDN20',
                    // T208 - T202
                    'M1775,1560 SWDN20 LR25 SPR10 LR70 SSR LR35 SWUP20 LR25 SSL LR50 SSR LR25 SSL LR15 SPR10 DOT5-5-3',
                    // T210
                    'M1790,1580 SWDN20 LR10 SSL LR70 SSR LR20 SWUP20',
                    // SW30
                    'M1865,1520 SWUP20',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T11
                    'M1590,1440 SWUP20 LR10 SPR10 LR120 SWDN20',
                    // T9 - SW33
                    'M1575,1460 SWUP20 LR25 SPR10 LR135 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SWDN20',
                    // T7
                    'M1560,1480 SWUP20 LR20 SPR10 LR100 SPR10 LR50',
                    // T5
                    'M1545,1500 SWUP20 LR145 SPR10 LR70',
                    // T3 - SW36
                    'M1530,1520 SWUP20 LR50 SPR10 LR100 SPR10 LR20 SWUP20 LR30 SWDN40',
                    // T1
                    'M1500,1520 LR85 SPR10 LR300 SPR10 LR175 SPR10 DOT5-5-3',
                    // T2
                    'M1500,1540 LR195 SPR10 LR375 SPR10 DOT5-5-3',
                    // T4
                    'M1515,1520 SWDN20 LR35 SWDN20 LR15 SPR10 LR100 SPR10 LR20 SWUP20',



                    // SW34 - SW31
                    'M1810,1500 LR35 SWDN20',
                    // SW84 - SW71
                    'M1540,1540 SWUP20 LR10 SWUP20 LR10 SWUP20 LR30 SWUP20 ',

                    // CROSS T1 - T2
                    'M1730,1520 CROSS',
                ]
            },

        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Sd3_J1',
                signalPos: { x: '1500', y: '1520' },
                trainPos: { x: '1485', y: '1520' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd3_J2',
                signalPos: { x: '1500', y: '1540' },
                trainPos: { x: '1485', y: '1540' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Sd3_H11',
                signalPos: { x: '1605', y: '1420' },
                trainPos: { x: '1620', y: '1420' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd3_H9',
                signalPos: { x: '1605', y: '1440' },
                trainPos: { x: '1620', y: '1440' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd3_H7',
                signalPos: { x: '1585', y: '1460' },
                trainPos: { x: '1600', y: '1460' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd3_H3',
                signalPos: { x: '1585', y: '1500' },
                trainPos: { x: '1600', y: '1500' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd3_H1',
                signalPos: { x: '1585', y: '1520' },
                trainPos: { x: '1600', y: '1520' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd3_H4',
                signalPos: { x: '1575', y: '1560' },
                trainPos: { x: '1590', y: '1560' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },

            //& EXIT SIGNALS TO RIGHT
            {
                signalName: 'Sd_F7',
                signalPos: { x: '1705', y: '1460' },
                trainPos: { x: '1690', y: '1460' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd_F5',
                signalPos: { x: '1705', y: '1480' },
                trainPos: { x: '1690', y: '1480' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd_F3',
                signalPos: { x: '1705', y: '1500' },
                trainPos: { x: '1690', y: '1500' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd_G2',
                signalPos: { x: '1705', y: '1540' },
                trainPos: { x: '1690', y: '1540' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd_G4',
                signalPos: { x: '1695', y: '1560' },
                trainPos: { x: '1680', y: '1560' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

            //& SIGNALS CENTER RIGHT SIDE
            {
                signalName: 'Sd_E',
                signalPos: { x: '1895', y: '1520' },
                trainPos: { x: '1910', y: '1520' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd_K',
                signalPos: { x: '1895', y: '1560' },
                trainPos: { x: '1880', y: '1560' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd_L',
                signalPos: { x: '1805', y: '1580' },
                trainPos: { x: '1820', y: '1580' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            // EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Sd1_C57',
                signalPos: { x: '2090', y: '1440' },
                trainPos: { x: '2075', y: '1440' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd1_C55',
                signalPos: { x: '2090', y: '1460' },
                trainPos: { x: '2075', y: '1460' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd1_C53',
                signalPos: { x: '2090', y: '1480' },
                trainPos: { x: '2075', y: '1480' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd1_C51',
                signalPos: { x: '2090', y: '1500' },
                trainPos: { x: '2075', y: '1500' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd1_B1',
                signalPos: { x: '2090', y: '1520' },
                trainPos: { x: '2075', y: '1520' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd1_B2',
                signalPos: { x: '2090', y: '1540' },
                trainPos: { x: '2075', y: '1540' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd1_C200',
                signalPos: { x: '2090', y: '1560' },
                trainPos: { x: '2075', y: '1560' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Sędziszów',
                    prefix: 'Sd',
                    pos: { x: 1850, y: 1390 },
                    posFlipped: { x: 1800, y: 1650 }
                },
                platforms: [
                    { label: 'Peron II', width: 80, height: 10, pos: { x: 1600, y: 1525 } },
                    { label: 'Peron I', width: 70, height: 30, pos: { x: 1610, y: 1565} },
                ],
                trackLabels: [
                    { text: '19', pos: { x: 1645, y: 1380 } },
                    { text: '13', pos: { x: 1645, y: 1400 } },
                    { text: '11', pos: { x: 1645, y: 1420 } },
                    { text: '9', pos: { x: 1645, y: 1440 } },
                    { text: '7', pos: { x: 1645, y: 1460 } },
                    { text: '5', pos: { x: 1645, y: 1480 } },
                    { text: '3', pos: { x: 1645, y: 1500 } },
                    { text: '1', pos: { x: 1645, y: 1520 } },
                    { text: '2', pos: { x: 1645, y: 1540 } },
                    { text: '4', pos: { x: 1645, y: 1560 } },
                    { text: '1s', pos: { x: 1645, y: 1600 } },

                    { text: '57', pos: { x: 2020, y: 1440 } },
                    { text: '55', pos: { x: 2020, y: 1460 } },
                    { text: '53', pos: { x: 2020, y: 1480 } },
                    { text: '51', pos: { x: 2020, y: 1500 } },
                    { text: '1', pos: { x: 2020, y: 1520 } },
                    { text: '2', pos: { x: 2020, y: 1540 } },
                    { text: '1s', pos: { x: 2020, y: 1620 } },

                    { text: '206', pos: { x: 1850, y: 1560 } },
                    { text: '208', pos: { x: 1850, y: 1580 } },
                    { text: '210', pos: { x: 1850, y: 1600 } },

                    { text: '202', pos: { x: 1995, y: 1560 } },
                    { text: '204', pos: { x: 1995, y: 1580 } },

                ]
            },
        ]
    },

}