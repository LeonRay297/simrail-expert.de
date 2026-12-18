import { ScreenData } from "../../types/mapdata-types";

/* ========================================================================================================
    SCREEN 6 = KM STASZIC - STAWISKA - DANDOWKA - JULIUSZ - DABROWA GORNICZA WSCHODNIA - SLAWKOW - BUKOWNO
   ======================================================================================================== */

const STATION_TRACK_COLOR = 'rgb(255, 255, 255)';
const OUT_OF_STATION_TRACK_COLOR = 'rgb(120, 120, 120)'
const NON_PLAYABLE_TRACKS_COLOR = 'rgb(60, 60, 60)'

export const SCREEN6_DATA: ScreenData.ScreenDataProps = {
    "ADDITIONAL_ELEMENTS": {
        "TRACKS": [
            {
                color: 'orange',
                commands: [
                    //? Juliusz / Dorota Bridge
                    'M973,735 DRD5-5 LD40 DLD5-5',
                    'M992,735 DLD5-5 LD40 DRD5-5',
                    //? Koziol / DTA Bridge
                    'M370,950 DRD5-5 LR20 DRU5-5',
                    'M370,990 DRU5-5 LR20 DRD5-5',
                    //? DTA Bridge
                    'M370,1070 DRD5-5 LR20 DRU5-5',
                    'M370,1090 DRU5-5 LR20 DRD5-5',


                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 635, y: 210 },
                text: 'LK171 - Panewnik'
            },
            // {
            //     annotationType: 'differentScreenMarker',
            //     nodePos: { x: 585, y: 235 },
            //     text: 'LK653 - Katowice Ochojec'
            // },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 515, y: 300 },
                text: 'LK142 - Katowice Ligota'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 300, y: 250 },
                text: 'LK142 - Tychy'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1450, y: 170 },
                text: 'LK161 - Chorzów Stary'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1615, y: 40 },
                text: 'LK161 - Chorzów Stary'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1920, y: 270 },
                text: 'LK138 - Katowice Zawodzie'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1410, y: 60 },
                text: 'LK660 - Katowice Zawodzie'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1920, y: 190 },
                text: 'LK62 - Sosnowiec Główny'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 2240, y: 40 },
                text: 'LK138 - Oświęcim'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 5, y: 830 },
                text: 'LK133 - Jaworzno Szczakowa'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 450, y: 810 },
                text: 'LK665 - Sławków Euroterminal'
            },
            // {
            //     annotationType: 'differentScreenMarker',
            //     nodePos: { x: 810, y: 720 },
            //     text: 'LK180 - Mysłowice Brzezinka'
            // },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 2240, y: 830 },
                text: 'LK133 - Dąbrowa Górnicza Ząbkowice'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 5, y: 930 },
                text: 'LK154 - Dąbrowa Górnicza Towarowa'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1020, y: 940 },
                text: 'LK154 - Łazy Łc'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 10, y: 1340 },
                text: 'LK156 - Jaworzno Szczakowa'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1940, y: 1265 },
                text: 'LK62 - Tunel'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1940, y: 1200 },
                text: 'LK65 - Sędziszów'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 580, y: 1100 },
                text: 'LK65 - Sławków Południowy'
            },
            {
                annotationType: 'trackBreakMarker',
                breakLetters: [
                    { first: { x: 2535, y: 200 }, second: { x: 20, y: 410 } },       // [A] Sosnowiec Południowy <-> Sosnowiec Dańdówka
                    { first: { x: 1863, y: 305 }, second: { x: 20, y: 515 } },       // [B] Stawiska <-> Sosnowiec Dańdówka
                    { first: { x: 1245, y: 380 }, second: { x: 2230, y: 700 } },       // [C] Dąbrowa Górnicza Strzemieszyce <-> Dąbrowa Górnicza Huta Katowice
                    { first: { x: 713, y: 463 }, second: { x: 610, y: 610 } },       // [D] Sosnowiec Dańdówka <-> Juliusz
                    { first: { x: 677, y: 543 }, second: { x: 436, y: 705 } },       // [E] Sosnowiec Kazimierz <-> Sosnowiec Maczki
                    { first: { x: 1896, y: 445 }, second: { x: 1405, y: 700 } },       // [F] Dabrowa Gornicza Wschodnia <-> Dorota
                    { first: { x: 2535, y: 375 }, second: { x: 20, y: 1190 } },       // [G] Dabrowa Gornicza Wschodnia <-> Slawkow
                    { first: { x: 2535, y: 505 }, second: { x: 20, y: 1035 } },       // [H] Dabrowa Gornicza Wschodnia <-> Kozioł
                ]
            }
        ]
    },
    "StA_KATOWICEMUCHWIECSTASZIC": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    'M10,60 DOT5-5-10 SPR10 LR15 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SWDN100',
                    'M10,80 DOT5-5-10 SPR10 LR20',
                    'M10,100 DOT5-5-10 SPR10 LR40',
                    'M10,120 DOT5-5-10 SPR10 LR60',
                    'M10,140 DOT5-5-10 SPR10 LR35 SWDN40 LR15 SWDN40',
                    'M10,160 DOT5-5-10 SPR10 LR15 SWDN20',
                    'M10,180 DOT5-5-10 SPR10 LR40',
                    'M10,200 DOT5-5-10 SPR10 LR35 SWDN20',
                    'M10,220 DOT5-5-10 SPR10 LR100',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS
            {
                signalName: 'StA_A',
                signalPos: { x: '215', y: '220' },
                trainPos: { x: '230', y: '220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS
            {
                signalName: 'StA_C',
                signalPos: { x: '115', y: '60' },
                trainPos: { x: '100', y: '60' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_D',
                signalPos: { x: '115', y: '80' },
                trainPos: { x: '100', y: '80' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_E',
                signalPos: { x: '115', y: '100' },
                trainPos: { x: '100', y: '100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_F',
                signalPos: { x: '115', y: '120' },
                trainPos: { x: '100', y: '120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_G',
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
                signalName: 'StA_J',
                signalPos: { x: '115', y: '180' },
                trainPos: { x: '100', y: '180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_K',
                signalPos: { x: '115', y: '200' },
                trainPos: { x: '100', y: '200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'StA_L',
                signalPos: { x: '115', y: '220' },
                trainPos: { x: '100', y: '220' },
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
                    pos: { x: 160, y: 30 },
                    posFlipped: { x: 160, y: 250 }
                },
            },
        ]
    },
    "Ssc_STASZIC": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M495,260 SWUP20 LR25',
                    'M535,240 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // TOR 1O/S
                    'M475,260 SWDN20 LR15 SPR10 DOT5-5-10',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M350,260 DOT5-5-10',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 1M - TOR 25
                    'M455,260 LR100',
                    //^ TOR 1S - TOR 25
                    'M455,220 LR60 SWDN20 LR15 SWDN20',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Ssc_B',
                signalPos: { x: '555', y: '260' },
                trainPos: { x: '570', y: '260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ssc_E',
                signalPos: { x: '495', y: '280' },
                trainPos: { x: '510', y: '280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Ssc_D',
                signalPos: { x: '455', y: '220' },
                trainPos: { x: '440', y: '220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ssc_C',
                signalPos: { x: '455', y: '260' },
                trainPos: { x: '440', y: '260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Staszic',
                    prefix: 'Ssc',
                    pos: { x: 500, y: 180 },
                    posFlipped: { x: 555, y: 330 }
                },
            },
        ]
    },
    "KATOWICEMUCHOWIECSTASZIC_STASZIC_KMB": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M225,220 LR220',
                    'M565,260 LR255',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "KMB_KATOWICEMUCHKMB": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M725,240 DOT5-5-10 SPR10 LR30',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M725,220 DOT5-5-10',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TRACK ABOVE
                    'M830,220 LR80',
                    //~ TRACK BELOW
                    'M830,260 LR20 SWUP20 LR55',
                    'M870,220 CROSS',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'KMB_Y21',
                signalPos: { x: '830', y: '220' },
                trainPos: { x: '815', y: '220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'KMB_Y23',
                signalPos: { x: '830', y: '240' },
                trainPos: { x: '815', y: '240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'KMB_Y25',
                signalPos: { x: '830', y: '260' },
                trainPos: { x: '815', y: '260' },
                trainPosDistance: [
                    { distanceToSignal: 1000, x: 720, y: 570, switchDirection: true },
                    { distanceToSignal: 500, x: 815, y: 260 ,},
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'KMB_M',
                signalPos: { x: '910', y: '220' },
                trainPos: { x: '925', y: '220' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5100 m
                    { distanceToSignal: 4800, x: 1270, y: 220 },
                    { distanceToSignal: 3600, x: 1140, y: 220 },
                    { distanceToSignal: 2400, x: 1067, y: 220 },
                    { distanceToSignal: 1200, x: 995, y: 220 },
                    { distanceToSignal: 500, x: 925, y: 220 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'KMB_L',
                signalPos: { x: '910', y: '240' },
                trainPos: { x: '925', y: '240' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5100 m
                    { distanceToSignal: 4800, x: 1270, y: 260 },
                    { distanceToSignal: 3600, x: 1140, y: 240 },
                    { distanceToSignal: 2400, x: 1067, y: 240 },
                    { distanceToSignal: 1200, x: 995, y: 240 },
                    { distanceToSignal: 500, x: 925, y: 240 },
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
                    pos: { x: 870, y: 180 },
                    posFlipped: { x: 870, y: 290 }
                },
            },
        ]
    },
    "KMB_KATOWICEJANOW": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M920,220 LR365',
                    'M920,240 LR200 SWDN20 LR160',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "KJw_KATOWICEJANOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //~ T4
                    'M1250,240 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    'M1295,240 LR65',
                    'M1315,240 SWUP20 LR15 SWDN20',
                    //~ T2
                    'M1250,280 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    'M1295,280 LR65',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ T3
                    'M1295,220 LR65',
                    //~ T1
                    'M1295,260 LR65',

                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'KJw_H',
                signalPos: { x: '1295', y: '220' },
                trainPos: { x: '1280', y: '220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'KJw_Z',
                signalPos: { x: '1295', y: '260' },
                trainPos: { x: '1280', y: '260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'KJw_A',
                signalPos: { x: '1360', y: '220' },
                trainPos: { x: '1375', y: '220' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2100 m
                    { distanceToSignal: 1100, x: 1415, y: 220 },
                    { distanceToSignal: 500, x: 1375, y: 220 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'KJw_W',
                signalPos: { x: '1360', y: '260' },
                trainPos: { x: '1375', y: '260' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2100 m
                    { distanceToSignal: 1100, x: 1415, y: 260 },
                    { distanceToSignal: 500, x: 1375, y: 260 },
                ],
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
                    pos: { x: 1328, y: 180 },
                    posFlipped: { x: 1415, y: 330 }
                },
                trackLabels: [
                    { text: '3', pos: { x: 1328, y: 220 } },
                    { text: '4', pos: { x: 1328, y: 240 } },
                    { text: '1', pos: { x: 1328, y: 260 } },
                    { text: '2', pos: { x: 1328, y: 280 } },
                ]
            },
        ]
    },
    "KATOWICEJANOW_STAWISKA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1360,240 LR220',
                    'M1360,280 LR220',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1370,220 LR200',
                    'M1370,260 LR200',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "Sk_STAWISKA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //~ T2
                    'M1580,240 LR30',
                    'M1830,240 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    //~ T4
                    'M1580,280 LR70',
                    // SW28
                    'M1600,280 SWUP20',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1555,180 DOT5-5-10',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW2 - Myslowice
                    'M1680,180 SWUP20 LR15 SPR10 LR140',
                    // T3
                    'M1660,180 LR40 SPR10 LR100 UTLD40 LL100 SPL10 LL120',
                    // T4 - Myslowice
                    'M1610,240 LR90 SPR10 LR120 SWUP80',
                    // T2
                    'M1580,260 LR120',
                    // SW23 - SW21
                    'M1660,260 SWUP20 LR15 SWUP20',
                    // SW29 - SW24
                    'M1600,220 SWDN20 LR15 SWDN20 LR15 SWDN20 LR55'
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Sk1_A',
                signalPos: { x: '1660', y: '180' },
                trainPos: { x: '1645', y: '180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk_M',
                signalPos: { x: '1580', y: '220' },
                trainPos: { x: '1565', y: '220' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2100 m
                    { distanceToSignal: 1600, x: 1290, y: 220 },
                    { distanceToSignal: 1000, x: 1525, y: 220 },
                    { distanceToSignal: 500, x: 1565, y: 220 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk_E',
                signalPos: { x: '1580', y: '260' },
                trainPos: { x: '1565', y: '260' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2100 m
                    { distanceToSignal: 1600, x: 1290, y: 260 },
                    { distanceToSignal: 1000, x: 1525, y: 260 },
                    { distanceToSignal: 500, x: 1565, y: 260 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY & EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Sk1_O',
                signalPos: { x: '1700', y: '160' },
                trainPos: { x: '1715', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk1_H',
                signalPos: { x: '1700', y: '180' },
                trainPos: { x: '1715', y: '180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk_L',
                signalPos: { x: '1700', y: '220' },
                trainPos: { x: '1715', y: '220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk_K',
                signalPos: { x: '1700', y: '240' },
                trainPos: { x: '1715', y: '240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk_D',
                signalPos: { x: '1700', y: '260' },
                trainPos: { x: '1715', y: '260' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5100 m
                    { distanceToSignal: 4500, x: 2495, y: 260 },
                    { distanceToSignal: 3000, x: 2250, y: 260 },
                    { distanceToSignal: 1500, x: 2000, y: 260 },
                    { distanceToSignal: 500, x: 1715, y: 260 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk_X',
                signalPos: { x: '1700', y: '280' },
                trainPos: { x: '1715', y: '280' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4900 m
                    { distanceToSignal: 4500, x: 2495, y: 280 },
                    { distanceToSignal: 3000, x: 2250, y: 280 },
                    { distanceToSignal: 1500, x: 2000, y: 280 },
                    { distanceToSignal: 500, x: 1715, y: 280 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sk1_B',
                signalPos: { x: '1850', y: '160' },
                trainPos: { x: '1865', y: '160' },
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
                    pos: { x: 1720, y: 130 },
                    posFlipped: { x: 1720, y: 320 }
                },
            },
        ]
    },
    "MW_MYSLOWICE": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M2090,110 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 1
                    'M2075,70 LR80 SPR10 DOT5-5-10',
                    //~ TOR 2
                    'M2075,90 LR80 DOT5-5-11',
                    //^
                    'M2075,110 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20 LR20 SPR10 DOT5-5-10',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'MW_Z',
                signalPos: { x: '2075', y: '70' },
                trainPos: { x: '2060', y: '70' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'MW_W',
                signalPos: { x: '2075', y: '90' },
                trainPos: { x: '2060', y: '90' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'MW_U',
                signalPos: { x: '2075', y: '110' },
                trainPos: { x: '2060', y: '110' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'MW_A',
                signalPos: { x: '2155', y: '50' },
                trainPos: { x: '2170', y: '50' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'MW_B',
                signalPos: { x: '2155', y: '70' },
                trainPos: { x: '2170', y: '70' },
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
                    pos: { x: 2175, y: 20 },
                    posFlipped: { x: 2175, y: 140 }
                },
            },
        ]
    },
    "Szb_SZABELNIA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1900,50 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R'
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //^ SW1
                    'M1845,50 LR55 SWDN20',
                    //~ T1
                    'M1855,70 LR100',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Szb_D',
                signalPos: { x: '1845', y: '50' },
                trainPos: { x: '1830', y: '50' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Szb_D1',
                signalPos: { x: '1845', y: '70' },
                trainPos: { x: '1830', y: '70' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Szb_C1',
                signalPos: { x: '1845', y: '70' },
                trainPos: { x: '1860', y: '70' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Szb_A',
                signalPos: { x: '1955', y: '70' },
                trainPos: { x: '1970', y: '70' },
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
                    pos: { x: 1900, y: 30 },
                    posFlipped: { x: 1900, y: 120 }
                },
            },
        ]
    },
    "SZABELNIA_MYSLOWICE_STAWISKA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1965,70 LR100',
                    'M1855,90 LR210 ',
                    'M1860,160 LR100 SWUP50 LR100',
                    // TO SDn
                    'M1710,260 LR150 TEND',
                    'M1710,280 LR150 TEND',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'L138_266',
                signalPos: { x: '1845', y: '90' },
                trainPos: { x: '1830', y: '90' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L138_266N',
                signalPos: { x: '1845', y: '90' },
                trainPos: { x: '1860', y: '90' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '266', pos: { x: 1960, y: 90 } },
                ]
            },
        ]
    },
    "KATOWICEZAWODZIE_SZABELNIA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1735,50 DOT5-5-10',

                    'M1615,70 DOT5-5-4 LR65 SPR20 LR100',
                    'M1615,90 DOT5-5-4 LR65 SPR20 LR100',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'KZw_A',
                invisibleSignal: true,
                signalPos: { x: '1605', y: '70' },
                trainPos: { x: '1620', y: '70' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'KZ_J',
                invisibleSignal: true,
                signalPos: { x: '1605', y: '90' },
                trainPos: { x: '1620', y: '90' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'L138_279N',
                signalPos: { x: '1725', y: '70' },
                trainPos: { x: '1710', y: '70' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'L138_282',
                signalPos: { x: '1725', y: '90' },
                trainPos: { x: '1710', y: '90' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'L138_279',
                signalPos: { x: '1725', y: '70' },
                trainPos: { x: '1740', y: '70' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'L138_282N',
                signalPos: { x: '1725', y: '90' },
                trainPos: { x: '1740', y: '90' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '279', pos: { x: 1677.5, y: 70 } },
                    { text: '272', pos: { x: 1677.5, y: 90 } },
                    { text: '267', pos: { x: 1785, y: 70 } },
                    { text: '282', pos: { x: 1785, y: 90 } },
                ]
            },
        ]
    },
    "4010_Spl1_SOSNOWIECPOLUDNIOWY": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M2230,240 SWDN20 LR25 SPR10 LR100 SPR10 LR10 SWUP20',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2060,200 DOT5-5-4 LR65',
                    'M2060,280 DOT5-5-4 LR65',
                ]
            },

            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ FROM UPPER CONNECTOR - T1
                    'M2170,200 LR90 SPR10 LR100 SPR10 LR10 SWDN20',
                    //^ T2 - TOR 1D
                    'M2185,200 SWDN20 LR70 SPR10 LR100 SPR10 LR50',
                    //~ FROM LOWER CONNECTOR - T4
                    'M2170,280 LR20 SWUP40 LR65 SPR10 LR100 SPR10 LR25 SWUP20',

                    //? SWITCHES LEFT SIDE
                    'M2205,240 SWUP20 LR10 SWUP20',
                    'M2245,220 SWDN20',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'SG_S',
                invisibleSignal: true,
                signalPos: { x: '2170', y: '120' },
                trainPos: { x: '2155', y: '120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: 'SG_P',
                invisibleSignal: true,
                signalPos: { x: '2170', y: '160' },
                trainPos: { x: '2155', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: 'SPł1_W',
                signalPos: { x: '2170', y: '200' },
                trainPos: { x: '2155', y: '200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: 'SPł1_T',
                signalPos: { x: '2170', y: '280' },
                trainPos: { x: '2155', y: '280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: 'Spł1_J',
                signalPos: { x: '2260', y: '200' },
                trainPos: { x: '2280', y: '200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: 'SPł1_K',
                signalPos: { x: '2260', y: '220' },
                trainPos: { x: '2280', y: '220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: 'SPł1_L',
                signalPos: { x: '2260', y: '240' },
                trainPos: { x: '2280', y: '240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: 'SPł1_M',
                signalPos: { x: '2260', y: '260' },
                trainPos: { x: '2280', y: '260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: 'SPł1_C',
                signalPos: { x: '2380', y: '200' },
                trainPos: { x: '2365', y: '200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: 'SPł1_B',
                signalPos: { x: '2380', y: '220' },
                trainPos: { x: '2365', y: '220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: 'SPł1_D',
                signalPos: { x: '2380', y: '240' },
                trainPos: { x: '2365', y: '240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: 'SPł1_E',
                signalPos: { x: '2380', y: '260' },
                trainPos: { x: '2365', y: '260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: 'SPł1_A',
                signalPos: { x: '2430', y: '220' },
                trainPos: { x: '2445', y: '220' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 1600, x: 2550, y: 260 },
                    { distanceToSignal: 500, x: 2445, y: 220 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Sosnowiec Południowy',
                    prefix: 'Spł1',
                    pos: { x: 2280, y: 177.5 },
                    posFlipped: { x: 2320, y: 300 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 2150, y: 230 },
                    rotation: 90,
                },
                platforms: [
                    { label: 'Peron I', width: 55, height: 10, pos: { x: 2280, y: 205 } },
                ],
                trackLabels: [
                    { text: '1', pos: { x: 2320, y: 200 } },
                    { text: '2', pos: { x: 2320, y: 220 } },
                    { text: '4', pos: { x: 2320, y: 240 } },
                    { text: '6', pos: { x: 2320, y: 260 } },
                ]
            },
        ]
    },
    "SOSNOWIECPOLUDNIOWY_SOSNOWIECDANDOWKA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2440,220 LR100 TEND',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },

    "STAWISKA_POLUDNIOWY_SOSNOWIECDANDOWKA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M10,430 TSTART LR100',
                    'M10,470 TSTART LR100',
                    'M10,490 TSTART LR100',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "SDn_SOSNOWIECDANDOWKA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //^ T3 - SW10/13
                    'M192,460 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR45 SPR10 LR140 SPR10 LR35 SWUP20',
                    //^ SW35/39
                    'M240,440 SWDN20',
                    //^ SW34/36
                    'M260,480 SWUP20',
                    //^ SW3/13
                    'M455,460 SWDN20',
                    //^ T4 - SW17
                    'M137,520 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR90 SPR10 LR150 SPR10 LR15 SWUP20',
                    //^ T6 LEFT
                    'M160,560 LR15 SWUP20 LR60',
                    //^ T12a
                    'M505,560 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10 SWUP20',
                    //^ SW40 - T10 - T11a
                    'M190,520 SWDN20 LR15 SWDN40 LR215 SPR10 LR55 SWUP40 LR70 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    //^ T12
                    'M250,580 SWDN20 LR175 SPR10 LR15 SWUP20',
                    //^ T14
                    'M230,580 SWDN40 LR195 SPR10 LR35 SWUP40',
                    //^ T16
                    'M250,620 SWDN20 LR80 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    //^ SW28
                    'M245,660 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10 SWUP20',
                    //^ SW27 - T18
                    'M320,640 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ T5
                    'M130,440 LR150 SPR10 LR140 SPR10 LR160',
                    //~ T1
                    'M130,480 LR150 SPR10 LR310',
                    //~ T2
                    'M130,500 LR150 SPR10 LR140 SPR10 LR160',
                    // SW48/50
                    'M150,500 SWUP20',
                    //^ SW47/49 - T6 - SW2/4
                    'M170,440 SWDN40 LR15 SWDN20 LR15 SWDN20 LR15 SWDN20 LR35 SPR10 LR150 SPR10 LR75 SWUP40 LR15 SWUP20 LR15 SWUP40',
                    //^ T8
                    'M250,540 SWDN20 LR15 SPR10 LR150 SPR10 LR15 SWUP20',
                    //^ SW1/3
                    'M570,480 SWDN20',

                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'SDn_W',
                signalPos: { x: '130', y: '440' },
                trainPos: { x: '115', y: '440' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 1600, x: 10, y: 400 },
                    { distanceToSignal: 500, x: 115, y: 440 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_Sz1N', //? SDn_X
                signalPos: { x: '130', y: '480' },
                trainPos: { x: '115', y: '480' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5100 m
                    { distanceToSignal: 4500, x: -665, y: 480 },
                    { distanceToSignal: 3000, x: -380, y: 480 },
                    { distanceToSignal: 1500, x: -130, y: 480 },
                    { distanceToSignal: 500, x: 115, y: 480 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_Z',
                signalPos: { x: '130', y: '500' },
                trainPos: { x: '115', y: '500' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5100 m
                    { distanceToSignal: 4500, x: -665, y: 500 },
                    { distanceToSignal: 3000, x: -380, y: 500 },
                    { distanceToSignal: 1500, x: -130, y: 500 },
                    { distanceToSignal: 500, x: 115, y: 500 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'SDn_N',
                signalPos: { x: '280', y: '440' },
                trainPos: { x: '295', y: '440' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_O',
                signalPos: { x: '280', y: '460' },
                trainPos: { x: '295', y: '460' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_P',
                signalPos: { x: '280', y: '480' },
                trainPos: { x: '295', y: '480' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_R',
                signalPos: { x: '280', y: '500' },
                trainPos: { x: '295', y: '500' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_S',
                signalPos: { x: '270', y: '520' },
                trainPos: { x: '285', y: '520' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_T',
                signalPos: { x: '270', y: '540' },
                trainPos: { x: '285', y: '540' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_U',
                signalPos: { x: '270', y: '560' },
                trainPos: { x: '285', y: '560' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'SDn1_D',
                signalPos: { x: '440', y: '440' },
                trainPos: { x: '425', y: '440' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_E',
                signalPos: { x: '440', y: '460' },
                trainPos: { x: '425', y: '460' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDN1_F',
                signalPos: { x: '440', y: '500' },
                trainPos: { x: '425', y: '500' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_G',
                signalPos: { x: '440', y: '520' },
                trainPos: { x: '425', y: '520' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_H',
                signalPos: { x: '440', y: '540' },
                trainPos: { x: '425', y: '540' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_J',
                signalPos: { x: '440', y: '560' },
                trainPos: { x: '425', y: '560' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_K',
                signalPos: { x: '440', y: '580' },
                trainPos: { x: '425', y: '580' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_L',
                signalPos: { x: '440', y: '600' },
                trainPos: { x: '425', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn1_M',
                signalPos: { x: '440', y: '620' },
                trainPos: { x: '425', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'SDn_A',
                signalPos: { x: '600', y: '440' },
                trainPos: { x: '615', y: '440' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3500 m
                    { distanceToSignal: 2800, x: -1435, y: 870 },
                    { distanceToSignal: 2000, x: -1645, y: 870 },
                    { distanceToSignal: 1200, x: -1835, y: 870 },
                    { distanceToSignal: 500, x: 595, y: 440 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_B',
                signalPos: { x: '600', y: '480' },
                trainPos: { x: '615', y: '480' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3400 m
                    { distanceToSignal: 2000, x: -1815, y: 1010 },
                    { distanceToSignal: 500, x: 595, y: 480 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SDn_C',
                signalPos: { x: '600', y: '500' },
                trainPos: { x: '615', y: '500' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3400 m
                    { distanceToSignal: 2000, x: -1815, y: 1030 },
                    { distanceToSignal: 500, x: 595, y: 500 },
                ],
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
                    pos: { x: 350, y: 400 },
                    posFlipped: { x: 350, y: 680 }
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 295, y: 425 } },
                    { label: 'Peron II', width: 80, height: 10, pos: { x: 295, y: 485 } },
                ],
                trackLabels: [
                    { text: '5', pos: { x: 360, y: 440 } },
                    { text: '3', pos: { x: 360, y: 460 } },
                    { text: '1', pos: { x: 360, y: 480 } },
                    { text: '2', pos: { x: 360, y: 500 } },
                    { text: '4', pos: { x: 360, y: 520 } },
                    { text: '6', pos: { x: 360, y: 540 } },
                    { text: '8', pos: { x: 360, y: 560 } },
                    { text: '10', pos: { x: 360, y: 580 } },
                    { text: '12', pos: { x: 360, y: 600 } },
                    { text: '14', pos: { x: 360, y: 620 } },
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
                    'M610,440 LR180',

                    // to JUL
                    'M610,480 LR100 TEND',
                    'M610,500 LR100 TEND',

                    // arrive JUL
                    'M610,630 TSTART LR100',
                    'M610,650 TSTART LR100',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Sosnowiec Porąbka',
                    pos: { x: 715, y: 410 },
                    // TODO Flipped
                    posFlipped: { x: 255, y: 710 },
                    platforms: [
                        { pos: { x: 690, y: 425 }, width: 50, height: 10 }
                    ]
                }
            },
        ]
    },
    "SKz_SOSNOWIECKAZIMIERZ": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //~ T3
                    'M955,420 LR15 SPR10 LR100 SPR10 LR15 LINE1110,415',
                    //~ T4
                    'M910,540 LR20 SPR10 LR100 SPR10 LR20',
                    //^ T10
                    'M955,560 SWDN40 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    //^ T8
                    'M975,560 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 1D - T1 - TOR 1S
                    'M800,440 LR170 SPR10 LR100 SPR10 LR60',
                    //^ TOR 1M - T2 - SW2
                    'M800,520 LR130 SPR10 LR100 SPR10 LR55 SWUP80',
                    //^ T13
                    'M820,440 SWDN20 LR15 SPR10 LR100 UTLD40 LL100',
                    'M820,520 SWUP20 LR15',
                    //^ T5
                    'M940,440 SWUP40 LR25 SPR10 LR100 SPR10 LR35 SWDN40',
                    //^ T6
                    'M890,520 SWDN20 LR15 SWDN20 LR15 SPR10 LR100 SPR10 LR15 SWUP20 LR15 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'SKz_S',
                signalPos: { x: '800', y: '440' },
                trainPos: { x: '785', y: '440' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3500 m
                    { distanceToSignal: 2000, x: 385, y: 440 },
                    { distanceToSignal: 500, x: 545, y: 440 },
                    { distanceToSignal: 300, x: 785, y: 440 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_T',
                signalPos: { x: '800', y: '520' },
                trainPos: { x: '785', y: '520' },
                trainPosDistance: [
                    { distanceToSignal: 1100, x: 585, y: 700 },
                    { distanceToSignal: 500, x: 785, y: 520 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'SKz_R',
                signalPos: { x: '970', y: '400' },
                trainPos: { x: '985', y: '400' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_P',
                signalPos: { x: '970', y: '420' },
                trainPos: { x: '985', y: '420' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_O',
                signalPos: { x: '970', y: '440' },
                trainPos: { x: '985', y: '440' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_N',
                signalPos: { x: '840', y: '460' },
                trainPos: { x: '855', y: '460' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_M',
                signalPos: { x: '840', y: '500' },
                trainPos: { x: '855', y: '500' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_L',
                signalPos: { x: '930', y: '520' },
                trainPos: { x: '945', y: '520' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_K',
                signalPos: { x: '930', y: '540' },
                trainPos: { x: '945', y: '540' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_J',
                signalPos: { x: '930', y: '560' },
                trainPos: { x: '945', y: '560' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'SKz_C',
                signalPos: { x: '1090', y: '400' },
                trainPos: { x: '1075', y: '400' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_D',
                signalPos: { x: '1090', y: '420' },
                trainPos: { x: '1075', y: '420' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_E',
                signalPos: { x: '1090', y: '440' },
                trainPos: { x: '1075', y: '440' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_F',
                signalPos: { x: '1050', y: '520' },
                trainPos: { x: '1035', y: '520' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_G',
                signalPos: { x: '1050', y: '540' },
                trainPos: { x: '1035', y: '540' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SKz_H',
                signalPos: { x: '1050', y: '560' },
                trainPos: { x: '1035', y: '560' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'SKz_A',
                signalPos: { x: '1150', y: '440' },
                trainPos: { x: '1165', y: '440' },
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
                    pos: { x: 970, y: 360 },
                    posFlipped: { x: 970, y: 630 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 1090, y: 370 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 950, y: 505 } },
                    { label: 'Peron II', width: 80, height: 10, pos: { x: 990, y: 445 } },
                    { label: 'Peron III', width: 80, height: 10, pos: { x: 990, y: 385 } },
                ],
                trackLabels: [
                    { text: '5', pos: { x: 1030, y: 400 } },
                    { text: '3', pos: { x: 1030, y: 420 } },
                    { text: '1', pos: { x: 1030, y: 440 } },
                    { text: '13', pos: { x: 952.5, y: 480 } },
                    { text: '2', pos: { x: 990, y: 520 } },
                    { text: '4', pos: { x: 990, y: 540 } },
                    { text: '6', pos: { x: 990, y: 560 } },
                ]
            },
        ]
    },
    "KAZIMIERZ_DGSTRZEMIESZYCE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1160,440 LR200',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "DS_DABROWAGORNICZASTREMIESZYCE": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //~ T1a
                    'M1270,420 DOT5-5-11 LR40',
                    //~ T6
                    'M1397,460 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR90 SPR10 LR100 SPR10 LR65',
                    //^ T8
                    'M1510,460 SWDN20 LR15 SPR10 LR100 SPR10 LR45',
                    //^ T12
                    'M1450,460 SWDN60 LR75 SPR10 LR100 SPR10 LR15 SWUP20',
                    //^ SW
                    'M1510,500 SWDN20',
                    // peron I left SW
                    'M1450,400 SWUP20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R'

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T1
                    'M1370,400 LR120 SPR10 LR200 SPR10 LR100',
                    // T2
                    'M1370,440 LR20 LINE1410,420 LR80 SPR10 LR200 SPR10 LR100',
                    // SW T2 - T1 near peron on left
                    'M1470,420 SWUP20',
                    // SW T1 - T4 - SW T1 - SW T2
                    'M1430,400 SWDN20 LR15 SWDN20 LR35 SPR10 LR200 SPR10 LR35 SWUP20 LR15 SWUP20 LR15 SWDN20',
                    // SW T4 -  playable track below T4 - SW T4
                    'M1470,440 SWDN20 LR15 SWDN40 LR35 SPR10 LR100 SPR10 LR35 SWUP20 LR15 SWUP20 LR15 SWUP20'
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'DS_Z',
                signalPos: { x: '1370', y: '400' },
                trainPos: { x: '1355', y: '400' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2500 m
                    { distanceToSignal: 2200, x: 2610, y: 440, switchDirection: true },
                    { distanceToSignal: 1600, x: 2345, y: 300, switchDirection: true },
                    { distanceToSignal: 1200, x: 1845, y: 300, switchDirection: true },
                    { distanceToSignal: 800, x: 1325, y: 300, switchDirection: true },
                    { distanceToSignal: 500, x: 1355, y: 400 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_W',
                signalPos: { x: '1370', y: '440' },
                trainPos: { x: '1355', y: '440' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'DS_V',
                signalPos: { x: '1490', y: '400' },
                trainPos: { x: '1505', y: '400' },
                trainPosDistance: [
                    { distanceToSignal: 250, x: 1605, y: 400 },
                    { distanceToSignal: 100, x: 1505, y: 400 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_U',
                signalPos: { x: '1490', y: '420' },
                trainPos: { x: '1505', y: '420' },
                trainPosDistance: [
                    { distanceToSignal: 300, x: 1605, y: 420 },
                    { distanceToSignal: 200, x: 1505, y: 420 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_Q',
                signalPos: { x: '1490', y: '440' },
                trainPos: { x: '1505', y: '440' },
                trainPosDistance: [
                    { distanceToSignal: 360, x: 1605, y: 440 },
                    { distanceToSignal: 200, x: 1505, y: 440 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_T',
                signalPos: { x: '1530', y: '460' },
                trainPos: { x: '1545', y: '460' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_S',
                signalPos: { x: '1530', y: '480' },
                trainPos: { x: '1545', y: '480' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_R',
                signalPos: { x: '1530', y: '500' },
                trainPos: { x: '1545', y: '500' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_P',
                signalPos: { x: '1530', y: '520' },
                trainPos: { x: '1545', y: '520' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'DS_E',
                signalPos: { x: '1710', y: '400' },
                trainPos: { x: '1695', y: '400' },
                trainPosDistance: [
                    { distanceToSignal: 380, x: 1595, y: 400 },
                    { distanceToSignal: 200, x: 1695, y: 400 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_F',
                signalPos: { x: '1710', y: '420' },
                trainPos: { x: '1695', y: '420' },
                trainPosDistance: [
                    { distanceToSignal: 380, x: 1595, y: 420 },
                    { distanceToSignal: 200, x: 1695, y: 420 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_G',
                signalPos: { x: '1710', y: '440' },
                trainPos: { x: '1695', y: '440' },
                trainPosDistance: [
                    { distanceToSignal: 380, x: 1595, y: 440 },
                    { distanceToSignal: 200, x: 1695, y: 440 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_H',
                signalPos: { x: '1650', y: '460' },
                trainPos: { x: '1635', y: '460' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_J',
                signalPos: { x: '1650', y: '480' },
                trainPos: { x: '1635', y: '480' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_K',
                signalPos: { x: '1650', y: '500' },
                trainPos: { x: '1635', y: '500' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_L',
                signalPos: { x: '1650', y: '520' },
                trainPos: { x: '1635', y: '520' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'DS_A',
                signalPos: { x: '1810', y: '400' },
                trainPos: { x: '1825', y: '400' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~1500 m
                    { distanceToSignal: 1000, x: 1960, y: 680 },
                    { distanceToSignal: 500, x: 1825, y: 400 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DS_B',
                signalPos: { x: '1810', y: '420' },
                trainPos: { x: '1825', y: '420' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~1500 m
                    { distanceToSignal: 1000, x: 1960, y: 700 },
                    { distanceToSignal: 500, x: 1825, y: 420 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Dąbrowa Górnicza Strzemieszyce',
                    prefix: 'O',
                    pos: { x: 1590, y: 350 },
                    posFlipped: { x: 1590, y: 550 }
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 1520, y: 385 } },
                    { label: 'Peron II', width: 100, height: 10, pos: { x: 1520, y: 425 } },
                ],
                trackLabels: [
                    { text: '1', pos: { x: 1600, y: 400 } },
                    { text: '2', pos: { x: 1600, y: 420 } },
                    { text: '4', pos: { x: 1600, y: 440 } },
                    { text: '6', pos: { x: 1590, y: 460 } },
                    { text: '8', pos: { x: 1590, y: 480 } },
                    { text: '10', pos: { x: 1590, y: 500 } },
                    { text: '12', pos: { x: 1590, y: 520 } },
                ]
            },
        ]
    },
    "DABROWAGORNICZASTREMIESZYCE_DABROWAGORNICZAWSCHODNIA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1820,400 LR200',
                    'M1820,420 LR200',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "DW_DABROWAGORNICZAWSCHODNIA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //^ SW21 - T10
                    'M2020,500 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR67 SWDN20 LR15 SPR10 LR100 SPR10 LR15 SWUP20',
                    //^ SW21 - T12 - SW59cd/59ab
                    'M2070,500 SWDN40 LR245 SWUP40',
                    //^ T16
                    'M2090,540 SWDN20 LR185 SWUP20',
                    //^ T18
                    'M2110,560 SWDN20 LR185 SWUP40',
                    //^ T20
                    'M2230,600 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10 SWUP20',
                    //^ T22
                    'M2340,500 LR40 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    //^ T24
                    'M2365,500 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    //^ SW66/67
                    'M2375,380 SWDN20',
                    'M2360,380 LR30 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R'
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 1T - T1 - TOR 1S
                    'M2030,400 LR80 SPR10 LR200 SPR10 LR100',
                    //~ TOR 2T - T2 - TOR 2S
                    'M2030,420 LR80 SPR10 LR200 SPR10 LR100',
                    //~ TOR 1D - T4 - TOR 1K
                    'M2030,460 LR120 SPR10 LR100 SPR10 LR160',
                    //~ TOR 2D - T6 - TOR 2K
                    'M2030,480 LR120 SPR10 LR100 SPR10 LR160',
                    //^ SW1/2 - T8 - SW64/65
                    'M2050,400 SWDN20 LR15 SWDN40 LR15 SWDN20 LR15 SWDN20 LR35 SPR10 LR100 SPR10 LR35 SWUP20 LR15 SWUP20 LR55 SWUP40 LR15 SWUP20',
                    //^ SW62cd/61ab - SW61cd/59ab - SW59cd/59ab
                    'M2290,500 LR55 SWUP20 LR15 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'DW_A',
                signalPos: { x: '2030', y: '400' },
                trainPos: { x: '2015', y: '400' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~1500 m
                    { distanceToSignal: 1000, x: 1880, y: 120 },
                    { distanceToSignal: 500, x: 2015, y: 400 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_B',
                signalPos: { x: '2030', y: '420' },
                trainPos: { x: '2015', y: '420' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~1500 m
                    { distanceToSignal: 1000, x: 1880, y: 140 },
                    { distanceToSignal: 500, x: 2015, y: 420 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_C',
                signalPos: { x: '2030', y: '460' },
                trainPos: { x: '2015', y: '460' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 2000, x: 1595, y: 420 },
                    { distanceToSignal: 1000, x: 1820, y: 420 },
                    { distanceToSignal: 500, x: 2015, y: 460 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_D',
                signalPos: { x: '2030', y: '480' },
                trainPos: { x: '2015', y: '480' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 2000, x: 1595, y: 480 },
                    { distanceToSignal: 1000, x: 1820, y: 480 },
                    { distanceToSignal: 500, x: 2015, y: 480 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'DW_F',
                signalPos: { x: '2110', y: '400' },
                trainPos: { x: '2125', y: '400' },
                trainPosDistance: [
                    { distanceToSignal: 680, x: 2205, y: 400 },
                    { distanceToSignal: 300, x: 2125, y: 400 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_G',
                signalPos: { x: '2110', y: '420' },
                trainPos: { x: '2125', y: '420' },
                trainPosDistance: [
                    { distanceToSignal: 600, x: 2205, y: 420 },
                    { distanceToSignal: 300, x: 2125, y: 420 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_H',
                signalPos: { x: '2150', y: '460' },
                trainPos: { x: '2165', y: '460' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_J',
                signalPos: { x: '2150', y: '480' },
                trainPos: { x: '2165', y: '480' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_K8',
                signalPos: { x: '2150', y: '500' },
                trainPos: { x: '2165', y: '500' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_K10',
                signalPos: { x: '2150', y: '520' },
                trainPos: { x: '2165', y: '520' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'DW_R',
                signalPos: { x: '2330', y: '400' },
                trainPos: { x: '2315', y: '400' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_P',
                signalPos: { x: '2330', y: '420' },
                trainPos: { x: '2315', y: '420' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_O',
                signalPos: { x: '2270', y: '460' },
                trainPos: { x: '2255', y: '460' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_N',
                signalPos: { x: '2270', y: '480' },
                trainPos: { x: '2255', y: '480' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_M8',
                signalPos: { x: '2270', y: '500' },
                trainPos: { x: '2255', y: '500' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_M10',
                signalPos: { x: '2270', y: '520' },
                trainPos: { x: '2255', y: '520' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'DW_T',
                signalPos: { x: '2430', y: '400' },
                trainPos: { x: '2445', y: '400' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3000 m
                    { distanceToSignal: 2000, x: 425, y: 870 },
                    { distanceToSignal: 1000, x: 2700, y: 400 },
                    { distanceToSignal: 500, x: 2445, y: 400 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_U',
                signalPos: { x: '2430', y: '420' },
                trainPos: { x: '2445', y: '420' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3000 m
                    { distanceToSignal: 2000, x: 425, y: 890 },
                    { distanceToSignal: 1000, x: 2700, y: 420 },
                    { distanceToSignal: 500, x: 2445, y: 420 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_W',
                signalPos: { x: '2430', y: '460' },
                trainPos: { x: '2445', y: '460' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5000 m
                    { distanceToSignal: 3600, x: 395, y: 710 },
                    { distanceToSignal: 1800, x: 2700, y: 340 },
                    { distanceToSignal: 500, x: 2445, y: 460 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DW_X',
                signalPos: { x: '2430', y: '480' },
                trainPos: { x: '2445', y: '480' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5000 m
                    { distanceToSignal: 3600, x: 395, y: 730 },
                    { distanceToSignal: 1800, x: 2700, y: 360 },
                    { distanceToSignal: 500, x: 2445, y: 480 },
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
                    pos: { x: 2235, y: 350 },
                    posFlipped: { x: 2235, y: 640 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 2035, y: 510 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 2210, y: 405 } },
                ],
                trackLabels: [
                    { text: '1', pos: { x: 2220, y: 400 } },
                    { text: '2', pos: { x: 2220, y: 420 } },
                    { text: '4', pos: { x: 2210, y: 460 } },
                    { text: '6', pos: { x: 2210, y: 480 } },
                    { text: '8', pos: { x: 2210, y: 500 } },
                    { text: '10', pos: { x: 2210, y: 520 } },
                    { text: '12', pos: { x: 2210, y: 540 } },
                    { text: '16', pos: { x: 2210, y: 560 } },
                    { text: '18', pos: { x: 2210, y: 580 } },
                ]
            },
        ]
    },
    "DABROWAGORNICZAWSCHODNIA_KOZIOL_SLAWKOW_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2440,400 LR100 TEND',
                    'M2440,420 LR100 TEND',
                    'M2440,460 LR100 TEND',
                    'M2440,480 LR100 TEND',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },



    "SMA_SOSNOWIECMACZKI": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    //^ T6
                    'M130,810 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    'M375,810 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    //^ T8
                    'M260,830 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR55 SWUP20',
                    //^ T10
                    'M260,850 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR35 SWUP20',
                    //^ T14
                    'M260,870 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR15 SWUP20',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // LEFT
                    'M20,770 DOT5-5-10',
                    'M15,790 DOT5-5-10',
                    // RIGHT
                    'M445,790 DOT5-5-10',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T6 - SW1/2
                    'M180,790 SWDN20 LR35 SPR10 LR100 SPR10 LR35 SWUP20 LR15 SWUP20 LR15 SWUP20',
                    // T4
                    'M120,790 LR100 SPR10 LR100 SPR10 LR100',
                    // T2
                    'M120,770 LR100 SPR10 LR100 SPR10 LR100',
                    // T1
                    'M200,770 SWUP20 LR15 SPR10 LR100 SPR10 LR100',
                    // ABOVE TRACK
                    'M180,770 SWUP40 LR35 SPR10 LR100',
                    // CROSS
                    'M140,770 CROSS',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'SMA_B2',
                signalPos: { x: '440', y: '770' },
                trainPos: { x: '455', y: '770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2200 m
                    { distanceToSignal: 1600, x: 915, y: 770 },
                    { distanceToSignal: 1000, x: 640, y: 770 },
                    { distanceToSignal: 500, x: 455, y: 770 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SMA_B',
                signalPos: { x: '440', y: '750' },
                trainPos: { x: '455', y: '750' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2200 m
                    { distanceToSignal: 1600, x: 915, y: 750 },
                    { distanceToSignal: 1000, x: 640, y: 750 },
                    { distanceToSignal: 500, x: 455, y: 750 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'SMA_J',
                signalPos: { x: '340', y: '810' },
                trainPos: { x: '325', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SMA_H',
                signalPos: { x: '340', y: '790' },
                trainPos: { x: '325', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SMA_G',
                signalPos: { x: '340', y: '770' },
                trainPos: { x: '325', y: '770' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'SMA_F',
                signalPos: { x: '340', y: '750' },
                trainPos: { x: '325', y: '750' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'SMA_M',
                signalPos: { x: '220', y: '810' },
                trainPos: { x: '235', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'SMA_N',
                signalPos: { x: '220', y: '790' },
                trainPos: { x: '235', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'sma_R',
                signalPos: { x: '220', y: '770' },
                trainPos: { x: '235', y: '770' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'sma_O',
                signalPos: { x: '220', y: '750' },
                trainPos: { x: '235', y: '750' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'sma_P',
                signalPos: { x: '220', y: '730' },
                trainPos: { x: '235', y: '730' },
                trainPosDistance: [
                    { distanceToSignal: 2500, x: 430, y: 550 },
                    { distanceToSignal: 500, x: 235, y: 730 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'sma_V',
                signalPos: { x: '120', y: '790' },
                trainPos: { x: '105', y: '790' },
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
                    pos: { x: 220, y: 710 },
                    posFlipped: { x: 280, y: 880 }
                },
                platforms: [
                    { label: 'Peron I', width: 60, height: 5, pos: { x: 250, y: 753 } },
                    { label: 'Peron II', width: 60, height: 5, pos: { x: 250, y: 761 } },
                ],
                trackLabels: [
                    { text: '1', pos: { x: 280, y: 750 } },
                    { text: '2', pos: { x: 280, y: 770 } },
                    { text: '4', pos: { x: 280, y: 790 } },
                    { text: '6', pos: { x: 280, y: 810 } },
                ]
            },
        ]
    },
    "SOSNOWIECMACZKI_DOROTA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M450,750 LR525 SPR15 LR130',
                    'M450,770 LR525 SPR15 LR130',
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
                    // start
                    'M330,730 LR100 LINE440,720',

                    // end
                    'M680,530 LINE690,520 LR100',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "Ju_JULIUSZ": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // SW6
                    'M790,660 SWDN20 LR40 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // SW3/4cd
                    'M750,700 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10 SWUP20 LR15 SWUP20',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 1W - T1
                    'M730,640 LR140',
                    // TOR 2W - T2
                    'M730,660 LR140',
                    // SW7/8 SW 1/2
                    'M750,640 SWDN20 LR95 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Ju_H',
                signalPos: { x: '730', y: '640' },
                trainPos: { x: '715', y: '640' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ju_G',
                signalPos: { x: '730', y: '660' },
                trainPos: { x: '715', y: '660' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Ju_A',
                signalPos: { x: '870', y: '640' },
                trainPos: { x: '885', y: '640' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4200 m
                    { distanceToSignal: 3000, x: 1465, y: 740 },
                    { distanceToSignal: 2000, x: 1210, y: 740 },
                    { distanceToSignal: 1000, x: 1060, y: 640 },
                    { distanceToSignal: 500, x: 885, y: 640 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Ju_B',
                signalPos: { x: '870', y: '660' },
                trainPos: { x: '885', y: '660' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4500 m
                    { distanceToSignal: 3000, x: 1465, y: 820 },
                    { distanceToSignal: 2000, x: 1210, y: 820 },
                    { distanceToSignal: 1000, x: 1060, y: 660 },
                    { distanceToSignal: 500, x: 885, y: 660 },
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
                    pos: { x: 800, y: 610 },
                    posFlipped: { x: 800, y: 730 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 755, y: 670 },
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
                    'M880,640 LR115 SWDN70 LR100',
                    'M880,660 LR100 SWDN130 LR115',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "Dra_DOROTA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // TOR 1J - TB
                    'M1005,730 DOT5-5-10 SPR10 LR50',
                    // SW28
                    'M1210,690 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10 SWDN40',
                    // SW9/10 SW15/16
                    'M1170,810 SWUP20',
                    'M1225,810 SWUP20',
                    'M1120,810 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR70 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R'
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 1S - JA
                    'M1110,710 LR115 SWDN20',
                    // TB - TOR 1W
                    'M1160,730 LR130',
                    // TOR 1M - TC - TOR 1P
                    'M1130,750 LR160',
                    // TOR 2M - TD - TOR 2P
                    'M1130,770 LR160',
                    // TOR 2S - TE - TOR 2W
                    'M1110,790 LR180',
                    // SW7/8 - SW11/12 - SW24/25
                    'M1150,710 SWDN20 LR35 SWDN20 LR50 SWUP20',
                    // SW14/13 - SW26/27
                    'M1190,790 SWUP20 LR50 SWDN20',
                    // CORSS
                    'M1210,750 CROSS',

                ]
            }
        ],
    "SIGNALS": [
        //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Dra_A',
                signalPos: { x: '1110', y: '710' },
                trainPos: { x: '1095', y: '710' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4200 m
                    { distanceToSignal: 3000, x: 515, y: 610 },
                    { distanceToSignal: 2000, x: 690, y: 610 },
                    { distanceToSignal: 1000, x: 840, y: 710 },
                    { distanceToSignal: 500, x: 1095, y: 710 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_B',
                signalPos: { x: '1110', y: '730' },
                trainPos: { x: '1095', y: '730' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_C',
                signalPos: { x: '1130', y: '750' },
                trainPos: { x: '1115', y: '750' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2200 m
                    { distanceToSignal: 1600, x: 655, y: 750 },
                    { distanceToSignal: 1000, x: 840, y: 750 },
                    { distanceToSignal: 500, x: 1115, y: 750 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_D',
                signalPos: { x: '1130', y: '770' },
                trainPos: { x: '1115', y: '770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2200 m
                    { distanceToSignal: 1600, x: 655, y: 770 },
                    { distanceToSignal: 1000, x: 840, y: 770 },
                    { distanceToSignal: 500, x: 1115, y: 770 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_E',
                signalPos: { x: '1110', y: '790' },
                trainPos: { x: '1095', y: '790' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4500 m
                    { distanceToSignal: 3000, x: 515, y: 630 },
                    { distanceToSignal: 2000, x: 690, y: 630 },
                    { distanceToSignal: 1000, x: 840, y: 790 },
                    { distanceToSignal: 500, x: 1095, y: 790 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
             //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Dra_M',
                signalPos: { x: '1290', y: '730' },
                trainPos: { x: '1305', y: '730' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 2000, x: 1725, y: 770 },
                    { distanceToSignal: 1000, x: 1530, y: 730 },
                    { distanceToSignal: 500, x: 1305, y: 730 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_L',
                signalPos: { x: '1290', y: '750' },
                trainPos: { x: '1305', y: '750' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1600, x: 1795, y: 470 },
                    { distanceToSignal: 800, x: 1530, y: 750 },
                    { distanceToSignal: 500, x: 1305, y: 750 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_K',
                signalPos: { x: '1290', y: '770' },
                trainPos: { x: '1305', y: '770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1600, x: 1795, y: 510 },
                    { distanceToSignal: 800, x: 1530, y: 770 },
                    { distanceToSignal: 500, x: 1305, y: 770 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Dra_J',
                signalPos: { x: '1290', y: '790' },
                trainPos: { x: '1305', y: '790' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 2000, x: 1725, y: 790 },
                    { distanceToSignal: 1000, x: 1530, y: 790 },
                    { distanceToSignal: 500, x: 1305, y: 790 },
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
                    pos: { x: 1200, y: 660 },
                    posFlipped: { x: 1200, y: 870 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 1210, y: 820 },
                    rotation: 0,
                },
            },
        ]
    },
    "DOROTA_DABROWAGORNICZAPOLUDNIOWA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1300,750 LR125 SWUP20 LR100 ',
                    'M1300,770 LR230 ',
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
                    // start
                    'M1300,730 LR100 LINE1410,720',
                    'M1300,790 LR100 LINE1410,780',

                    // end
                    'M1910,470 LINE1920,460 LR100',
                    'M1910,490 LINE1920,480 LR100',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "DP_DABROWAGORNICZAPOLUDNIOWA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T3 LEFT
                    'M1530,750 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    // T3 RIGHT
                    'M1815,750 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T4
                    'M1635,770 SWDN20 LR35 SPR10 LR100 SPR10 LR140 SWUP20',
                    // T6
                    'M1655,790 SWDN20 LR150 SWUP20',
                    // T8
                    'M1675,810 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // SW14
                    'M1755,810 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T4a
                    'M1935,790 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T1
                    'M1540,730 LR120 SPR10 LR100 SPR10 LR175 SWDN20 LR40',
                    // T2
                    'M1540,770 LR120 SPR10 LR100 SPR10 LR220',
                    // T3 - T2 SW near Peron on left
                    'M1580,730 SWDN20 LR75 SPR10 LR100 SPR10 LR35 SWDN20',
                    // SW on left T2 - T3 - T1
                    'M1595,770 SWUP20 LR35 SWUP20',
                    // SW on left T3 - T2
                    'M1615,750 SWDN20',
                    // SW near Peron on left
                    'M1795,750 SWUP20',
                    // SW near Peron on right
                    'M1965,770 LR10 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'DP1_M',
                signalPos: { x: '1540', y: '730' },
                trainPos: { x: '1525', y: '730' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1600, x: 1035, y: 1010 },
                    { distanceToSignal: 800, x: 1260, y: 1010 },
                    { distanceToSignal: 500, x: 1525, y: 730 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP1_K',
                signalPos: { x: '1540', y: '770' },
                trainPos: { x: '1525', y: '770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1600, x: 1035, y: 1030 },
                    { distanceToSignal: 800, x: 1260, y: 1030 },
                    { distanceToSignal: 500, x: 1525, y: 770 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'DP1_J',
                signalPos: { x: '1660', y: '730' },
                trainPos: { x: '1675', y: '730' },
                trainPosDistance: [
                    { distanceToSignal: 750, x: 1870, y: 730 },
                    { distanceToSignal: 300, x: 1675, y: 730 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP1_H3',
                signalPos: { x: '1660', y: '750' },
                trainPos: { x: '1675', y: '750' },
                trainPosDistance: [
                    { distanceToSignal: 750, x: 1870, y: 770 },
                    { distanceToSignal: 300, x: 1675, y: 770 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP1_H',
                signalPos: { x: '1660', y: '770' },
                trainPos: { x: '1675', y: '770' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP1_G',
                signalPos: { x: '1675', y: '790' },
                trainPos: { x: '1690', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'DP_B1',
                signalPos: { x: '1780', y: '730' },
                trainPos: { x: '1765', y: '730' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP_B3',
                signalPos: { x: '1780', y: '750' },
                trainPos: { x: '1765', y: '750' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP_C',
                signalPos: { x: '1780', y: '770' },
                trainPos: { x: '1765', y: '770' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DP_D',
                signalPos: { x: '1795', y: '790' },
                trainPos: { x: '1780', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            // DISTANCE TO MAIN SIGNAL: ~3500 m
            {
                signalName: 'DP_A',
                signalPos: { x: '2000', y: '750' },
                trainPos: { x: '2015', y: '750' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            // DISTANCE TO MAIN SIGNAL: ~3500 m
            {
                signalName: 'DP_L',
                signalPos: { x: '2000', y: '770' },
                trainPos: { x: '2015', y: '770' },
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
                    pos: { x: 1750, y: 690 },
                    posFlipped: { x: 1750, y: 860 }
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 30, pos: { x: 1872, y: 735 } },
                ],
                trackLabels: [
                    { text: '1', pos: { x: 1720, y: 730 } },
                    { text: '3', pos: { x: 1720, y: 750 } },
                    { text: '2', pos: { x: 1720, y: 770 } },
                    { text: '4', pos: { x: 1735, y: 790 } },
                    { text: '6', pos: { x: 1735, y: 810 } },
                ]
            },
        ]
    },
    "DABROWAGORNICZASTREMIESZYCE_DABROWAGORNICZAHUTAKATOWICE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // start
                    'M1250,410 LINE1260,400 LR100',

                    // end
                    'M2240,720 LINE2250,730 LR100'
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "DABROWAGORNICZAPOLUDNIOWA_DABROWAGORNICZAHUTAKATOWICE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2010,750 LR340',
                    'M2010,770 LR340',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "721_DGHK_DABROWAGORNICZAHUTAKATOWICE": {
        "TRACKS": [
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    'M2360,730 LR30 SWDN20 LR10 SWDN20',
                    'M2360,750 LR70',
                    'M2360,770 LR70',
                    'M2380,770 SWUP20'
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'DGHK_N',
                signalPos: { x: '2360', y: '730' },
                trainPos: { x: '2345', y: '730' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2500 m
                    { distanceToSignal: 2200, x: 910, y: 690, switchDirection: true },
                    { distanceToSignal: 1600, x: 1060, y: 590},
                    { distanceToSignal: 1200, x: 1580, y: 590 },
                    { distanceToSignal: 800, x: 2080, y: 590 },
                    { distanceToSignal: 500, x: 2345, y: 730 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DGHK_M',
                signalPos: { x: '2360', y: '750' },
                trainPos: { x: '2345', y: '750' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3500 m, peron 3000 m
                    { distanceToSignal: 3000, x: 2190, y: 730 },
                    { distanceToSignal: 500, x: 2345, y: 750 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DGHK_L',
                signalPos: { x: '2360', y: '770' },
                trainPos: { x: '2345', y: '770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3500 m, peron 3000 m
                    { distanceToSignal: 3000, x: 2190, y: 770 },
                    { distanceToSignal: 500, x: 2345, y: 770 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DGHK_G',
                signalPos: { x: '2430', y: '750' },
                trainPos: { x: '2445', y: '750' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DGHK_H',
                signalPos: { x: '2430', y: '770' },
                trainPos: { x: '2445', y: '770' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Dąbrowa Górnicza Huta Katowice',
                    prefix: 'DGHK',
                    nameToDisplay: 'D.G. Huta Katowice',
                    pos: { x: 2395, y: 705 },
                    posFlipped: { x: 2395, y: 820 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 2380, y: 780 },
                    rotation: 0,
                },
                platforms: [],
                trackLabels: []
            },
        ]
    },
    "DABROWAGORNICZAHUTAKATOWICE_DGZ": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2440,750 LR60 DOT5-5-4',
                    'M2440,770 LR60 DOT5-5-4',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'DZ_Y',
                invisibleSignal: true,
                signalPos: { x: '2545', y: '750' },
                trainPos: { x: '2530', y: '750' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DZ_Z',
                invisibleSignal: true,
                signalPos: { x: '2545', y: '770' },
                trainPos: { x: '2530', y: '770' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": []
    },



    "DABROWAGORNICZAWSCHODNIA_KOZIOL_SLAWKOW_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // Exchange positions with the previous track
                    'M10,1050 TSTART LR100',
                    'M10,1070 TSTART LR100',

                    'M10,1210 TSTART LR100',
                    'M10,1230 TSTART LR100',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "Kzl_KOZIOL": {
        "TRACKS": [
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T1
                    'M130,1060 LR80 SPR10',
                    // T2
                    'M130,1080 LR80 SPR10',
                    // SW8/10 - SW12
                    'M150,1060 SWDN20 LR35 SWDN20 LR15 SPR10',
                    // SW11/13
                    'M170,1080 SWUP20'

                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Kzl_B',
                signalPos: { x: '130', y: '1060' },
                trainPos: { x: '115', y: '1060' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5000 m
                    { distanceToSignal: 3600, x: 2165, y: 810 },
                    { distanceToSignal: 1800, x: 2420, y: 690 },
                    { distanceToSignal: 500, x: 115, y: 1060 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Kzl_C',
                signalPos: { x: '130', y: '1080' },
                trainPos: { x: '115', y: '1080' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~5000 m
                    { distanceToSignal: 3600, x: 2165, y: 830 },
                    { distanceToSignal: 1800, x: 2420, y: 710 },
                    { distanceToSignal: 500, x: 115, y: 1080 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Kzl_L',
                signalPos: { x: '210', y: '1060' },
                trainPos: { x: '225', y: '1060' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2400 m
                    { distanceToSignal: 1200, x: 365, y: 1000, switchDirection: true },
                    { distanceToSignal: 500, x: 225, y: 1060 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Kzl_J',
                signalPos: { x: '210', y: '1080' },
                trainPos: { x: '225', y: '1080' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3000 m
                    { distanceToSignal: 1500, x: 405, y: 1000},
                    { distanceToSignal: 500, x: 225, y: 1080 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Kzl_G',
                signalPos: { x: '210', y: '1100' },
                trainPos: { x: '225', y: '1100' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 1300, x: 365, y: 940, switchDirection: true },
                    { distanceToSignal: 500, x: 225, y: 1100 },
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
                    pos: { x: 170, y: 1030 },
                    posFlipped: { x: 170, y: 1130 }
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
                    'M220,1060 LR150 UTLU60 LL100',
                    'M220,1080 LR175 SWUP80 LR100',
                    'M220,1100 LR162.5 LINE385,1095 LU7.5 SPU15 LU85 SPU35 LU7.5 LINE382.5,940 LL112.5',
                ]
            },
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M525,1000 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T1
                    'M80,960 DOT5-5-10 SPR5 LR80 SPR10 LR230 SPR10 LR80',
                    // T2
                    'M75,980 DOT5-5-10 SPR10 LR80 SPR10 LR230 SPR10 LR80',
                    // SW13/14 - SW11/12
                    'M220,960 SWDN20 LR15 SWDN20',
                    // T6
                    'M80,1000 DOT5-5-10 SPR5 LR80',
                    // SW16
                    'M200,960 SWUP20 LR55',
                    // SW5/6 - SW3/4 - SW1/2
                    'M510,1000 LR15 SWUP20 LR15 SWUP20 LR15 SWDN20'
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'DTA_Z',
                signalPos: { x: '180', y: '980' },
                trainPos: { x: '165', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'DTA_E2',
                signalPos: { x: '260', y: '940' },
                trainPos: { x: '275', y: '940' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2600 m
                    { distanceToSignal: 1300, x: 315, y: 1100, switchDirection: true },
                    { distanceToSignal: 500, x: 275, y: 940 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DTA_F1',
                signalPos: { x: '260', y: '960' },
                trainPos: { x: '275', y: '960' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1000, x: 405, y: 960 },
                    { distanceToSignal: 500, x: 275, y: 960 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DTA_F2',
                signalPos: { x: '260', y: '980' },
                trainPos: { x: '275', y: '980' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1000, x: 405, y: 980 },
                    { distanceToSignal: 500, x: 275, y: 980 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DTA_E1',
                signalPos: { x: '260', y: '1000' },
                trainPos: { x: '275', y: '1000' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2400 m
                    { distanceToSignal: 1200, x: 315, y: 1060, switchDirection: true },
                    { distanceToSignal: 500, x: 275, y: 1000 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'DTA_C1',
                signalPos: { x: '510', y: '960' },
                trainPos: { x: '495', y: '960' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1000, x: 365, y: 960 },
                    { distanceToSignal: 500, x: 495, y: 960 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DTA_C2',
                signalPos: { x: '510', y: '980' },
                trainPos: { x: '495', y: '980' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2000 m
                    { distanceToSignal: 1000, x: 365, y: 980 },
                    { distanceToSignal: 500, x: 495, y: 980 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'DTA_D',
                signalPos: { x: '510', y: '1000' },
                trainPos: { x: '495', y: '1000' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3000 m
                    { distanceToSignal: 1500, x: 315, y: 1080 },
                    { distanceToSignal: 500, x: 495, y: 1000 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'DTA_B',
                signalPos: { x: '590', y: '960' },
                trainPos: { x: '605', y: '960' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6700 m
                    { distanceToSignal: 4800, x: 985, y: 960 },
                    { distanceToSignal: 3200, x: 859, y: 960 },
                    { distanceToSignal: 1600, x: 732, y: 960 },
                    { distanceToSignal: 500, x: 605, y: 960 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'DTA_A',
                signalPos: { x: '590', y: '980' },
                trainPos: { x: '605', y: '980' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6700 m
                    { distanceToSignal: 4800, x: 985, y: 980 },
                    { distanceToSignal: 3200, x: 859, y: 980 },
                    { distanceToSignal: 1600, x: 732, y: 980 },
                    { distanceToSignal: 500, x: 605, y: 980 },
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
                    pos: { x: 390, y: 910 },
                    posFlipped: { x: 260, y: 1030 }
                },
                trackLabels: [
                    { text: '1', pos: { x: 385, y: 960 } },
                    { text: '2', pos: { x: 385, y: 980 } },
                ]
            },
        ]
    },
    "DGTOWAROWA_PRZEMIARKI": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M600,960 LR280',
                    'M600,980 LR280',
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
                    'M890,960 LR50',
                    'M890,980 LR50',
                    'M900,980 SWUP20 LR20 SWDN20',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'Pmi_B',
                signalPos: { x: '940', y: '960' },
                trainPos: { x: '955', y: '960' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Pmi_A',
                signalPos: { x: '940', y: '980' },
                trainPos: { x: '955', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Pmi_C',
                signalPos: { x: '890', y: '960' },
                trainPos: { x: '875', y: '960' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6700 m
                    { distanceToSignal: 4800, x: 495, y: 960 },
                    { distanceToSignal: 3200, x: 622, y: 960 },
                    { distanceToSignal: 1600, x: 749, y: 960 },
                    { distanceToSignal: 500, x: 875, y: 960 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Pmi_D',
                signalPos: { x: '890', y: '980' },
                trainPos: { x: '875', y: '980' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6700 m
                    { distanceToSignal: 4800, x: 495, y: 980 },
                    { distanceToSignal: 3200, x: 622, y: 980 },
                    { distanceToSignal: 1600, x: 749, y: 980 },
                    { distanceToSignal: 500, x: 875, y: 980 },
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
                    prefix: 'Pr',
                    pos: { x: 915, y: 935 },
                    posFlipped: { x: 915, y: 1025 }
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
                    'M950,960 LR60 DOT5-5-4',
                    'M950,980 LR60 DOT5-5-4',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'LC_T',
                invisibleSignal: true,
                signalPos: { x: '1055', y: '960' },
                trainPos: { x: '1040', y: '960' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'LC_Z',
                invisibleSignal: true,
                signalPos: { x: '1055', y: '980' },
                trainPos: { x: '1040', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": []
    },


    "Sl_SLAWKOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T8
                    'M290,1280 SWDN20 LR15 LR120 LR15 SWUP20',
                    // T5
                    'M290,1200 SWUP20 LR15 LR140 LR15 SWDN20',
                    // T101
                    'M465,1280 LR10 DOT5-5-10',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 1W - T1
                    'M130,1220 LR100 SPR10 LR200 SPR10 LR100',
                    // TOR 2W - T2
                    'M130,1240 LR100 SPR10 LR200 SPR10 LR100',
                    // SW25cd - T4 - SW1/4d
                    'M190,1240 SWDN20 LR15 LR20 SPR10 LR200 SPR10 LR35 SWUP20',
                    // T6
                    'M270,1260 SWDN20 LR35 SPR10 LR100 SPR10 LR35 SWUP20',
                    // T3
                    'M190,1220 SWUP20 LR15 LR20 SPR10 LR200 SPR10 LR35 SWDN20',
                    // CROSS SW26/25ab SW27/24ab
                    'M150,1220 CROSS',
                    // CROSS SW2/3cd SW1/4cd
                    'M510,1220 CROSS'
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Sl_J',
                signalPos: { x: '130', y: '1220' },
                trainPos: { x: '115', y: '1220' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3000 m
                    { distanceToSignal: 2000, x: 2135, y: 750 },
                    { distanceToSignal: 1000, x: 2390, y: 750 },
                    { distanceToSignal: 500, x: 115, y: 1220 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_K',
                signalPos: { x: '130', y: '1240' },
                trainPos: { x: '115', y: '1240' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~3000 m
                    { distanceToSignal: 2000, x: 2135, y: 770 },
                    { distanceToSignal: 1000, x: 2390, y: 770 },
                    { distanceToSignal: 500, x: 115, y: 1240 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Sl_H3',
                signalPos: { x: '230', y: '1200' },
                trainPos: { x: '245', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_H1',
                signalPos: { x: '230', y: '1220' },
                trainPos: { x: '245', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_H2',
                signalPos: { x: '230', y: '1240' },
                trainPos: { x: '245', y: '1240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_H4',
                signalPos: { x: '230', y: '1260' },
                trainPos: { x: '245', y: '1260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_H6',
                signalPos: { x: '310', y: '1280' },
                trainPos: { x: '325', y: '1280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Sl_E3',
                signalPos: { x: '450', y: '1200' },
                trainPos: { x: '435', y: '1200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_E1',
                signalPos: { x: '450', y: '1220' },
                trainPos: { x: '435', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_E2',
                signalPos: { x: '450', y: '1240' },
                trainPos: { x: '435', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_E4',
                signalPos: { x: '450', y: '1260' },
                trainPos: { x: '435', y: '1260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_E6',
                signalPos: { x: '430', y: '1280' },
                trainPos: { x: '415', y: '1280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Sl_C',
                signalPos: { x: '550', y: '1220' },
                trainPos: { x: '565', y: '1220' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m, peron 2800 m
                    { distanceToSignal: 4500, x: 715, y: 1220 },
                    { distanceToSignal: 2800, x: 655, y: 1220 },
                    { distanceToSignal: 500, x: 565, y: 1220 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Sl_B',
                signalPos: { x: '550', y: '1240' },
                trainPos: { x: '565', y: '1240' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m, peron 2800 m
                    { distanceToSignal: 4500, x: 715, y: 1240 },
                    { distanceToSignal: 2800, x: 655, y: 1240 },
                    { distanceToSignal: 500, x: 565, y: 1240 },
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
                    pos: { x: 230, y: 1170 },
                    posFlipped: { x: 340, y: 1340 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 360, y: 1140 },
                    rotation: 180,
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 320, y: 1165 } },
                    { label: 'Peron II', width: 100, height: 10, pos: { x: 300, y: 1225 } },
                ],
                trackLabels: [
                    { text: '5', pos: { x: 380, y: 1180 } },
                    { text: '3', pos: { x: 340, y: 1200 } },
                    { text: '1', pos: { x: 340, y: 1220 } },
                    { text: '2', pos: { x: 340, y: 1240 } },
                    { text: '4', pos: { x: 340, y: 1260 } },
                    { text: '6', pos: { x: 370, y: 1280 } },
                    { text: '8', pos: { x: 370, y: 1300 } },
                ]
            },
        ]
    },
    "SLAWKOW_BUKOWNO": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M560,1220 LR250',
                    'M560,1240 LR250',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Bukowno Przymiarki',
                    pos: { x: 680, y: 1190 },
                    posFlipped: { x: 680, y: 1190 },
                    platforms: [
                        { pos: { x: 660, y: 1210 }, width: 50, height: 5 },
                        { pos: { x: 660, y: 1245 }, width: 50, height: 5 }
                    ]
                }
            },
        ]
    },
    "Bo_BUKOWNO": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T11
                    'M960,1140 SWUP20 LR35 SPR10 LR140 SPR10 LR15 SWDN20',
                    // TOR 1S - T5 - TOR 1S
                    'M960,1220 SWUP20 LR15 SWUP20 LR15 SPR10 LR120 SPR10 LR15 SWDN20 LR15 SWDN20',
                    // T3
                    'M930,1200 LR70 SPR10 LR120 SPR10 LR90',
                    // TOR 2B - T6
                    'M860,1280 LR120 SPR10 LR100 SPR10 LR20',
                    // T201
                    'M715,1120 DOT5-5-10 SPR10 LR120 SWUP20 LR35 SPR10 LR140 SPR10 LR75 SWDN40 LR60',
                    // T203
                    'M960,1100 SWUP20 LR15 SPR10 LR140 SPR10 LR15 SWDN20',
                    // T100 SW106ab/cd
                    'M1210,1180 LR25 SWUP20 LR15 SWUP60 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 1S - T1
                    'M820,1220 LR180 SPR10 LR120 SPR10 LR140',
                    // TOR 2S - T2
                    'M820,1240 LR160 SPR10 LR100 SPR10 LR180',
                    // TOR 1B - T4
                    'M820,1260 LR160 SPR10 LR100 SPR10 LR40',
                    // TOR 2B
                    'M820,1280 LR40',
                    // TOR 1B - T11 - TOR 2S
                    'M860,1280 SWUP20 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20 LR15 SWUP60 LR15 SPR220 LR15 SWDN40 LR15 SWDN20 LR15 SWDN20 LR15 SWDN20',
                    // SW42/41 - T8 - SW7/4
                    'M840,1220 SWDN20 LR75 M920,1240 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SPR10 LR100 SPR10 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20 LR35 SWUP20',
                    // T9
                    'M950,1140 LR50 SPR10 LR140 SPR10 LR20',
                    // T7
                    'M980,1140 SWDN20 LR15 SPR10 LR140 SPR10 LR15 SWDN20 LR20',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Bo_T',
                signalPos: { x: '820', y: '1120' },
                trainPos: { x: '805', y: '1120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_K',
                signalPos: { x: '820', y: '1220' },
                trainPos: { x: '805', y: '1220' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m, peron 2500 m
                    { distanceToSignal: 4500, x: 655, y: 1220 },
                    { distanceToSignal: 2500, x: 715, y: 1220 },
                    { distanceToSignal: 500, x: 805, y: 1220 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_L',
                signalPos: { x: '820', y: '1240' },
                trainPos: { x: '805', y: '1240' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m, peron 2500 m
                    { distanceToSignal: 4500, x: 655, y: 1240 },
                    { distanceToSignal: 2500, x: 715, y: 1240 },
                    { distanceToSignal: 500, x: 805, y: 1240 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_O',
                signalPos: { x: '820', y: '1260' },
                trainPos: { x: '805', y: '1260' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~9000 m
                    { distanceToSignal: 6800, x: 440, y: 1390 },
                    { distanceToSignal: 4600, x: 560, y: 1390 },
                    { distanceToSignal: 2400, x: 685, y: 1260 },
                    { distanceToSignal: 500, x: 805, y: 1260 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_P',
                signalPos: { x: '820', y: '1280' },
                trainPos: { x: '805', y: '1280' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~9000 m
                    { distanceToSignal: 6800, x: 440, y: 1410 },
                    { distanceToSignal: 4600, x: 560, y: 1410 },
                    { distanceToSignal: 2400, x: 685, y: 1280 },
                    { distanceToSignal: 500, x: 805, y: 1280 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Bo_S',
                signalPos: { x: '980', y: '1080' },
                trainPos: { x: '995', y: '1080' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_R',
                signalPos: { x: '980', y: '1100' },
                trainPos: { x: '995', y: '1100' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F11',
                signalPos: { x: '1000', y: '1120' },
                trainPos: { x: '1015', y: '1120' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F9',
                signalPos: { x: '1000', y: '1140' },
                trainPos: { x: '1015', y: '1140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F7',
                signalPos: { x: '1000', y: '1160' },
                trainPos: { x: '1015', y: '1160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F5',
                signalPos: { x: '1000', y: '1180' },
                trainPos: { x: '1015', y: '1180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F3',
                signalPos: { x: '1000', y: '1200' },
                trainPos: { x: '1015', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F1',
                signalPos: { x: '1000', y: '1220' },
                trainPos: { x: '1015', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F2',
                signalPos: { x: '980', y: '1240' },
                trainPos: { x: '995', y: '1240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F4',
                signalPos: { x: '980', y: '1260' },
                trainPos: { x: '995', y: '1260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F6',
                signalPos: { x: '980', y: '1280' },
                trainPos: { x: '995', y: '1280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_F8',
                signalPos: { x: '980', y: '1300' },
                trainPos: { x: '995', y: '1300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Bo_J',
                signalPos: { x: '1140', y: '1080' },
                trainPos: { x: '1125', y: '1080' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_H',
                signalPos: { x: '1140', y: '1100' },
                trainPos: { x: '1125', y: '1100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D11',
                signalPos: { x: '1160', y: '1120' },
                trainPos: { x: '1145', y: '1120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D9',
                signalPos: { x: '1160', y: '1140' },
                trainPos: { x: '1145', y: '1140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D7',
                signalPos: { x: '1160', y: '1160' },
                trainPos: { x: '1145', y: '1160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D5',
                signalPos: { x: '1140', y: '1180' },
                trainPos: { x: '1125', y: '1180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D3',
                signalPos: { x: '1140', y: '1200' },
                trainPos: { x: '1125', y: '1200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D1',
                signalPos: { x: '1140', y: '1220' },
                trainPos: { x: '1125', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D2',
                signalPos: { x: '1100', y: '1240' },
                trainPos: { x: '1085', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D4',
                signalPos: { x: '1100', y: '1260' },
                trainPos: { x: '1085', y: '1260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D6',
                signalPos: { x: '1100', y: '1280' },
                trainPos: { x: '1085', y: '1280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_D8',
                signalPos: { x: '1100', y: '1300' },
                trainPos: { x: '1085', y: '1300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Bo_G',
                signalPos: { x: '1280', y: '1140' },
                trainPos: { x: '1295', y: '1140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_B',
                signalPos: { x: '1280', y: '1220' },
                trainPos: { x: '1295', y: '1220' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m
                    { distanceToSignal: 3000, x: 1405, y: 1220 },
                    { distanceToSignal: 500, x: 1295, y: 1220 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Bo_A',
                signalPos: { x: '1280', y: '1240' },
                trainPos: { x: '1295', y: '1240' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m
                    { distanceToSignal: 3000, x: 1405, y: 1240 },
                    { distanceToSignal: 500, x: 1295, y: 1240 },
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
                    pos: { x: 1060, y: 1050 },
                    posFlipped: { x: 1040, y: 1340 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 925, y: 1290 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 1020, y: 1225 } },
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 1020, y: 1265 } },
                ],
                trackLabels: [
                    { text: '203', pos: { x: 1060, y: 1080 } },
                    { text: '201', pos: { x: 1060, y: 1100 } },
                    { text: '11', pos: { x: 1080, y: 1120 } },
                    { text: '9', pos: { x: 1080, y: 1140 } },
                    { text: '7', pos: { x: 1080, y: 1160 } },
                    { text: '5', pos: { x: 1070, y: 1180 } },
                    { text: '3', pos: { x: 1070, y: 1200 } },
                    { text: '1', pos: { x: 1070, y: 1220 } },
                    { text: '2', pos: { x: 1040, y: 1240 } },
                    { text: '4', pos: { x: 1040, y: 1260 } },
                    { text: '6', pos: { x: 1040, y: 1280 } },
                    { text: '8', pos: { x: 1040, y: 1300 } },
                ]
            },
        ]
    },
    "BUKOWNO_OLKUSZ": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1290,1140 LR110 SWDN40 LR105',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1290,1220 LR220',
                    'M1290,1240 LR210',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "O_OLKUSZ": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // TRACK ABOVE
                    'M1510,1180 LR350 DOT5-5-11',
                    // T3
                    'M1550,1220 SWUP20 LR35 SPR10 LR100 SPR10 LR15 SWDN20',
                    // BOTTOM TRACKS
                    'M1570,1260 SWDN20 LR210 SWUP20',
                    'M1520,1280 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR272 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    'M1675,1300 SWUP20 LR15 SWDN20 LR15 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    'M1622,1300 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR65 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    'M1820,1280 SWUP20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1880,1220 LR60 DOT5-5-4',
                    'M1880,1240 LR60 DOT5-5-4',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T1
                    'M1510,1220 LR80 SPR10 LR160 SPR10 LR100',
                    // T2
                    'M1510,1240 LR250 SPR10 LR110',
                    // T4
                    'M1530,1220 SWDN20 LR15 SWDN20 LR35 SPR10 LR160 SPR10 LR35 SWUP20',
                    // CROSS on Right
                    'M1830,1220 CROSS'
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'O1_H',
                signalPos: { x: '1510', y: '1240' },
                trainPos: { x: '1495', y: '1240' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~6000 m
                    { distanceToSignal: 3000, x: 1385, y: 1240 },
                    { distanceToSignal: 500, x: 1495, y: 1240 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'O1_G',
                signalPos: { x: '1590', y: '1200' },
                trainPos: { x: '1605', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'O1_F',
                signalPos: { x: '1590', y: '1220' },
                trainPos: { x: '1605', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'O1_E',
                signalPos: { x: '1590', y: '1260' },
                trainPos: { x: '1605', y: '1260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'O_B3',
                signalPos: { x: '1710', y: '1200' },
                trainPos: { x: '1695', y: '1200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'O_B',
                signalPos: { x: '1770', y: '1220' },
                trainPos: { x: '1755', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'O_C',
                signalPos: { x: '1770', y: '1240' },
                trainPos: { x: '1755', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'O_D',
                signalPos: { x: '1770', y: '1260' },
                trainPos: { x: '1755', y: '1260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'O_A',
                signalPos: { x: '1870', y: '1220' },
                trainPos: { x: '1885', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Olkusz',
                    prefix: 'O',
                    pos: { x: 1700, y: 1150 },
                    posFlipped: { x: 1700, y: 1340 }
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 1610, y: 1185 } },
                    { label: 'Peron II', width: 110, height: 10, pos: { x: 1610, y: 1225 } },
                ],
                trackLabels: [
                    { text: '3', pos: { x: 1650, y: 1200 } },
                    { text: '1', pos: { x: 1680, y: 1220 } },
                    { text: '2', pos: { x: 1680, y: 1240 } },
                    { text: '4', pos: { x: 1680, y: 1260 } },
                ]
            },
        ]
    },
    "OLKUSZ_TUNEL": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1880,1220 LR60 DOT5-5-4',
                    'M1880,1240 LR60 DOT5-5-4',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'JO_M',
                invisibleSignal: true,
                signalPos: { x: '1985', y: '1180' },
                trainPos: { x: '1970', y: '1180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'JO_SzN1',
                invisibleSignal: true,
                signalPos: { x: '1985', y: '1220' },
                trainPos: { x: '1970', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'JO_H',
                invisibleSignal: true,
                signalPos: { x: '1985', y: '1240' },
                trainPos: { x: '1970', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": []
    },
    "285_BG_BOROWAGORKA": {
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
                    'M200,1350 DOT5-5-11 LR45 SWDN40 LR15 SWDN20 LR15 SWUP20',
                    // T3 - SW6
                    'M200,1370 DOT5-5-11 LR10 SWDN20 LR15 SWDN20',
                    // T1
                    'M200,1390 DOT5-5-11 LR110',
                    // T2
                    'M200,1410 DOT5-5-10 SPR10 LR110',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: '285_BG_C',
                signalPos: { x: '305', y: '1410' },
                trainPos: { x: '290', y: '1410' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            // TODO Add signal prediction ~9km
            {
                signalName: '285_BG_B',
                signalPos: { x: '415', y: '1390' },
                trainPos: { x: '430', y: '1390' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~9000 m
                    { distanceToSignal: 6800, x: 795, y: 1260 },
                    { distanceToSignal: 4600, x: 675, y: 1260 },
                    { distanceToSignal: 2400, x: 550, y: 1390 },
                    { distanceToSignal: 500, x: 430, y: 1390 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '285_BG_A',
                signalPos: { x: '415', y: '1410' },
                trainPos: { x: '430', y: '1410' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~9000 m
                    { distanceToSignal: 6800, x: 795, y: 1280 },
                    { distanceToSignal: 4600, x: 675, y: 1280 },
                    { distanceToSignal: 2400, x: 550, y: 1410 },
                    { distanceToSignal: 500, x: 430, y: 1410 },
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
                    pos: { x: 340, y: 1330 },
                    posFlipped: { x: 340, y: 1440 }
                },
            },
        ]
    },
    "BOROWAGORKA_BUKOWNO": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M425,1390 LR180 SWUP130 LR200',
                    'M425,1410 LR200 SWUP130 LR180',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
}