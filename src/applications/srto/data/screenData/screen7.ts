import { ScreenData } from '../../types/mapdata-types'

/* =========================================================================
    SCREEN 7 = DEBLIN - PULAWY - LUBLIN GLOWNY - SWIDNIK - REJOWIEC - CHELM
   ========================================================================= */

const STATION_TRACK_COLOR = 'rgb(255, 255, 255)';
const OUT_OF_STATION_TRACK_COLOR = 'rgb(120, 120, 120)'
const NON_PLAYABLE_TRACKS_COLOR = 'rgb(60, 60, 60)'

export const SCREEN7_DATA: ScreenData.ScreenDataProps = {
    "ADDITIONAL_ELEMENTS": {
        "TRACKS": [
            {
                color: 'orange',
                commands: [
                    //? Dęblin Bridge
                    'M558,130 DRD5-5 LD50 DLD5-5',
                    'M577,130 DLD5-5 LD50 DRD5-5',
                    //? Koziol / DTA Bridge
                    // 'M370,950 DRD5-5 LR20 DRU5-5',
                    // 'M370,990 DRU5-5 LR20 DRD5-5',

                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 10, y: 125 },
                text: 'LK7 - Warszawa Wschodnia'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 330, y: 45 },
                text: 'LK26 - Stawy'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1260, y: 85 },
                text: 'LK579 - Stawy'
            },
/*            {
                annotationType: 'trackBreakMarker',
                breakLetters: [
                    { first: { x: 2535, y: 200 }, second: { x: 20, y: 410 } },       // [A] Sosnowiec Południowy <-> Sosnowiec Dańdówka
                    { first: { x: 1863, y: 305 }, second: { x: 20, y: 515 } },       // [B] Stawiska <-> Sosnowiec Dańdówka
                    { first: { x: 1245, y: 380 }, second: { x: 2230, y: 700 } },       // [C] Dąbrowa Górnicza Strzemieszyce <-> Dąbrowa Górnicza Huta Katowice
                    { first: { x: 713, y: 463 }, second: { x: 610, y: 600 } },       // [D] Sosnowiec Dańdówka <-> Juliusz
                ]
            }*/
        ]
    },
    "STAWY_DEBLIN": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // LEFT
                    'M375,60 DOT5-5-10',
                    'M375,80 DOT5-5-10',

                    // RIGHT
                    'M1250,100 DOT5-5-10',
                ]
            }
        ],
        "SIGNALS": [
            // LEFT SIGNALS
            {
                signalName: '4108_Sw_R',
                invisibleSignal: true,
                signalPos: { x: '360', y: '60' },
                trainPos: { x: '375', y: '60' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '4108_Sw_P',
                invisibleSignal: true,
                signalPos: { x: '360', y: '80' },
                trainPos: { x: '375', y: '80' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            // RIGHT SIGNAL
            {
                signalName: '4108_Sw_S',
                invisibleSignal: true,
                signalPos: { x: '1360', y: '100' },
                trainPos: { x: '1345', y: '100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },

        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '972', pos: { x: 60, y: 140 } },
                    { text: '961', pos: { x: 60, y: 160 } },
                    { text: '986', pos: { x: 180, y: 140 } },
                    { text: '989', pos: { x: 180, y: 160 } },
                    { text: '1000', pos: { x: 300, y: 140 } },
                    { text: '975', pos: { x: 300, y: 160 } },
                    { text: '1014', pos: { x: 420, y: 140 } },
                    { text: '1001', pos: { x: 420, y: 160 } },
                ]
            }
        ]
    },
    "ZYCZYN_DEBLIN": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M15,140 DOT5-5-10',
                    'M15,160 DOT5-5-10',
                    'M130,140 ABS100-20-3',
                    'M130,160 ABS100-20-3',
                ]
            }
        ],
        "SIGNALS": [
             {
                signalName: '5429_Zc_T',
                invisibleSignal: true,
                signalPos: { x: '0', y: '140' },
                trainPos: { x: '15', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '5429_Zc_S',
                invisibleSignal: true,
                signalPos: { x: '0', y: '160' },
                trainPos: { x: '15', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'L7_974N',
                signalPos: { x: '120', y: '140' },
                trainPos: { x: '105', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_975',
                signalPos: { x: '120', y: '160' },
                trainPos: { x: '105', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_972',
                signalPos: { x: '120', y: '140' },
                trainPos: { x: '135', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_973N',
                signalPos: { x: '120', y: '160' },
                trainPos: { x: '135', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_988N',
                signalPos: { x: '240', y: '140' },
                trainPos: { x: '225', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_989',
                signalPos: { x: '240', y: '160' },
                trainPos: { x: '225', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_986',
                signalPos: { x: '240', y: '140' },
                trainPos: { x: '255', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_987N',
                signalPos: { x: '240', y: '160' },
                trainPos: { x: '255', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1002N',
                signalPos: { x: '360', y: '140' },
                trainPos: { x: '345', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1001',
                signalPos: { x: '360', y: '160' },
                trainPos: { x: '345', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1000',
                signalPos: { x: '360', y: '140' },
                trainPos: { x: '375', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1001N',
                signalPos: { x: '360', y: '160' },
                trainPos: { x: '375', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '972', pos: { x: 60, y: 140 } },
                    { text: '961', pos: { x: 60, y: 160 } },
                    { text: '986', pos: { x: 180, y: 140 } },
                    { text: '989', pos: { x: 180, y: 160 } },
                    { text: '1000', pos: { x: 300, y: 140 } },
                    { text: '975', pos: { x: 300, y: 160 } },
                    { text: '1014', pos: { x: 420, y: 140 } },
                    { text: '1001', pos: { x: 420, y: 160 } },
                ]
            }
        ]
    },
    "770_Db_DEBLIN": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // SW27 - Wk11
                    'M720,120 SWUP60 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2',
                    // Wk - SW41/42
                    'M950,60 DOT4-2-3 SSR LR5 LR10 SWDN20',
                    'M990,60 LR15 BUFF-R',
                    // SW47 - Wk23
                    'M1075,100 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2',
                    // SW451 - Wk401
                    'M1160,100 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2',
                    // T13 - Wk1
                    'M510,180 BUFF-L LR15 SPR90 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2',
                    // SW 100 - Wk12
                    'M640,220 UTRD20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2',
                    // SW37 - Wk21 - Wk13
                    'M760,220 DOT4-2-3 SSR LR5 DERAILER LR50 DERAILER LR20 SWUP20',
                    // SW36 - Wk22
                    'M820,240 DOT4-2-3 SSR LR5 DERAILER LR5 SWUP20',
                    // Wk24 - SW134
                    'M1060,320 DOT4-2-3 SSR LR5 DERAILER LR10 SWUP20',
                    // Wk31 - Wk32
                    'M1110,220 DOT4-2-3 SSR LR5 DERAILER LR50 DERAILER LR5 SSL DOT4-2-3 SPR2',
                    // Wk201 - SW258/260 - SW261a/262
                    'M1443,260 DOT4-2-3 SSR LR5 DERAILER LR20 SWDN20 LR35 SWUP20',
                    // Wk - SW606
                    'M1350,220 DOT4-2-3 SSR LR5 LR20 BUFF-R',
                    // Wk - SW501
                    'M1525,120 BUFF-L LR20 LR5 SSL DOT4-2-3',
                    // Wk - SW261
                    'M1545,280 LR10 SSL DOT4-2-3',
                    // Wk - SW259
                    'M1510,280 LL15 UTRD20 LR30 SSL DOT4-2-3',
                    // Wk - SW255cd/259 - SW255ab
                    'M1510,300 SWDN20 LR15 SWDN20 LR10 SSL DOT4-2-3',
                    // WK - SW255cd - SW255ab
                    'M1480,320 DOT4-2-3 SSR LR40 SSL DOT4-2-3',

                    // SWITCHES

                    // SW32/33 - SW34/35
                    'M810,200 SWDN20 LR15 SWUP20',
                    // SW201/606
                    'M1390,220 SWDN20',
                    // SW274/501
                    'M1535,140 SWUP20',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TRACKS

                    // SW31 - T8 - SW43 - SW45/46 - SW48/50
                    'M780,100 SWUP20 LR15 SPR10 LR160 SPR10 LR35 SWDN20 LR35 SWDN40 SPR15 SWDN20',
                    // SW21/22 - T6 - TOR3S
                    'M680,160 SWUP20 LR55 SWUP20 LR15 SWUP20 LR35 SPR10 LR180 SPR10 LR240',
                    // TOR 2S - T4 - SW44
                    'M480,60 LR60 SPR10 LR100 SWDN60 LR15 SPR10 LR100 SPR10 LR100 SPR20 LR100 SPR10 LR15 SWUP20',
                    // TOR 2Zy - T2 - TOR 2E
                    'M480,140 LR60 SPR10 LR10 SPR15 LR75 SPR10 LR120 SPR10 LR220 SPR10 LR220 SPR10 LR220 SPR10 LR90',
                    // TOR 1Zy - T1 - TOR 1E
                    'M480,160 LR60 SPR10 LR10 SPR15 LR75 SPR10 LR120 SPR10 LR220 SPR10 LR220 SPR10 LR220 SPR10 LR90',
                    // SW23/24cd - T3 - TOR 2K
                    'M700,120 SWDN20 LR15 SWDN20 LR15 SWDN20 LR35 SPR10 LR100 SPR20 LR100 SPR10 LR220 SPR10 LR220 SPR10 LR90',
                    // SW28 - T5 - TOR 1K
                    'M760,180 SWDN20 LR15 SPR10 LR110 SPR10 LR100 SPR10 LR220 SPR10 LR220 SPR10 LR90',
                    // SW101 - T11 - SW130
                    'M720,280 SWUP20 LR55 SPR10 LR220 SPR10 LR15 SWDN20',
                    // SW1/2 - SW5 - T13 - SW131
                    'M500,140 SWDN20 LR15 SWDN20 LR15 SPR10 LR10 SPR15 LR105 UTLD40 LL90 UTRD60 LR100 SPR10 LR80 SPR10 LR220 SPR10 LR35 SWDN20',
                    // TOR 1S - T15 - T43 - SW271cd
                    'M480,80 LR60 SPR10 LR15 SWDN220 LR120 SPR10 LR80 SPR10 LR220 SPR10 LR130 SWUP60 LR105 SPR10 LR140 SPR10 LR75 SWUP60 LR15 SWUP40',
                    // SW168 - T45 - T218
                    'M1230,240 SWDN20 LR25 SPR10 LR100 SPR10 LR55 SWUP20',
                    // SW52/53ab - T47 - SW203
                    'M1120,160 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SWDN40 LR55 SPR10 LR100 SPR10 LR15 SWUP20',
                    // SW170 - T49 - SW205
                    'M1240,280 SWDN20 LR15 SPR10 LR100 SPR10 LR35 SWUP40',
                    // SW167 - T51 - SW202
                    'M1220,280 SWDN40 LR35 SPR10 LR100 SPR10 LR15 SWUP20',


                    // SWITCHES

                    // SW11/12 - SW13/14
                    'M495,80 SWUP20 LR20 SWDN20',
                    // SW49/51 - SW58/59
                    'M1075,200 SWUP20 LR80 SWUP20 LR15 SWUP20',
                    // SW102/103 - SW104/105
                    'M735,300 SWUP20 LR15 SWDN20',
                    // SW256/257 - SW258/260 - SW261/262
                    'M1485,240 SWDN20 LR75 UTLU40 LL45 UTRU20 LR15 SWUP40',




                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY STATION SIGNALS LEFT SIDE
            {
                signalName: '770_Db_B2',
                signalPos: { x: '480', y: '60' },
                trainPos: { x: '465', y: '60' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_B1',
                signalPos: { x: '480', y: '80' },
                trainPos: { x: '465', y: '80' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_A2',
                signalPos: { x: '480', y: '140' },
                trainPos: { x: '465', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_A1',
                signalPos: { x: '480', y: '160' },
                trainPos: { x: '465', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: '770_Db_D2',
                signalPos: { x: '540', y: '60' },
                trainPos: { x: '555', y: '60' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_D1',
                signalPos: { x: '540', y: '80' },
                trainPos: { x: '575', y: '300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_C2',
                signalPos: { x: '540', y: '140' },
                trainPos: { x: '555', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_C1',
                signalPos: { x: '540', y: '160' },
                trainPos: { x: '555', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_C13',
                signalPos: { x: '540', y: '180' },
                trainPos: { x: '555', y: '180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& ENTRY PERON SIGNALS LEFT SIDE
            {
                signalName: '770_Db_E4',
                signalPos: { x: '680', y: '120' },
                trainPos: { x: '645', y: '60' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_E2',
                signalPos: { x: '660', y: '140' },
                trainPos: { x: '645', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_E1',
                signalPos: { x: '660', y: '160' },
                trainPos: { x: '645', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_F13',
                signalPos: { x: '700', y: '280' },
                trainPos: { x: '685', y: '280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_F15',
                signalPos: { x: '700', y: '300' },
                trainPos: { x: '685', y: '300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT PERON SIGNALS LEFT SIDE
            {
                signalName: '770_Db_G8',
                signalPos: { x: '800', y: '80' },
                trainPos: { x: '815', y: '80' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_G6',
                signalPos: { x: '800', y: '100' },
                trainPos: { x: '815', y: '100' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_G4',
                signalPos: { x: '780', y: '120' },
                trainPos: { x: '795', y: '120' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_G2',
                signalPos: { x: '780', y: '140' },
                trainPos: { x: '795', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_G1',
                signalPos: { x: '780', y: '160' },
                trainPos: { x: '795', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_G3',
                signalPos: { x: '780', y: '180' },
                trainPos: { x: '795', y: '180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_G5',
                signalPos: { x: '780', y: '200' },
                trainPos: { x: '795', y: '200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_H11',
                signalPos: { x: '780', y: '260' },
                trainPos: { x: '795', y: '260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_H13',
                signalPos: { x: '780', y: '280' },
                trainPos: { x: '795', y: '280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_H15',
                signalPos: { x: '780', y: '300' },
                trainPos: { x: '795', y: '300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& PERON MIDDLE SIGNALS
            {
                signalName: '770_Db_J4',
                signalPos: { x: '900', y: '120' },
                trainPos: { x: '885', y: '120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_J3',
                signalPos: { x: '900', y: '180' },
                trainPos: { x: '885', y: '180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_K4',
                signalPos: { x: '900', y: '120' },
                trainPos: { x: '915', y: '120' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_K3',
                signalPos: { x: '900', y: '180' },
                trainPos: { x: '915', y: '180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_K5',
                signalPos: { x: '900', y: '200' },
                trainPos: { x: '915', y: '200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT PERON SIGNALS RIGHT SIDE
            {
                signalName: '770_Db_L8',
                signalPos: { x: '980', y: '80' },
                trainPos: { x: '965', y: '80' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_L6',
                signalPos: { x: '1000', y: '100' },
                trainPos: { x: '985', y: '100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_L4',
                signalPos: { x: '1020', y: '120' },
                trainPos: { x: '1005', y: '120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_L2',
                signalPos: { x: '1020', y: '140' },
                trainPos: { x: '1005', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_L1',
                signalPos: { x: '1020', y: '160' },
                trainPos: { x: '1005', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_L3',
                signalPos: { x: '1020', y: '180' },
                trainPos: { x: '1005', y: '180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_L5',
                signalPos: { x: '1020', y: '200' },
                trainPos: { x: '1005', y: '200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_L11',
                signalPos: { x: '1020', y: '260' },
                trainPos: { x: '1005', y: '260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_L13',
                signalPos: { x: '1020', y: '280' },
                trainPos: { x: '1005', y: '280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_L15',
                signalPos: { x: '1020', y: '300' },
                trainPos: { x: '1005', y: '300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY PERON SIGNALS RIGHT SIDE
            {
                signalName: '770_Db_P2',
                signalPos: { x: '1240', y: '140' },
                trainPos: { x: '1255', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_P1',
                signalPos: { x: '1240', y: '160' },
                trainPos: { x: '1255', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_P3',
                signalPos: { x: '1240', y: '180' },
                trainPos: { x: '1255', y: '180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_P5',
                signalPos: { x: '1240', y: '200' },
                trainPos: { x: '1255', y: '200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_M43',
                signalPos: { x: '1260', y: '240' },
                trainPos: { x: '1275', y: '240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_M45',
                signalPos: { x: '1260', y: '260' },
                trainPos: { x: '1275', y: '260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_M47',
                signalPos: { x: '1260', y: '280' },
                trainPos: { x: '1275', y: '280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_M49',
                signalPos: { x: '1260', y: '300' },
                trainPos: { x: '1275', y: '300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_M51',
                signalPos: { x: '1260', y: '320' },
                trainPos: { x: '1275', y: '320' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT STATION SIGNALS RIGHT SIDE
            {
                signalName: '770_Db_T2',
                signalPos: { x: '1480', y: '140' },
                trainPos: { x: '1465', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_T1',
                signalPos: { x: '1480', y: '160' },
                trainPos: { x: '1465', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_U3',
                signalPos: { x: '1480', y: '180' },
                trainPos: { x: '1465', y: '180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_U5',
                signalPos: { x: '1480', y: '200' },
                trainPos: { x: '1465', y: '200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_S43',
                signalPos: { x: '1420', y: '240' },
                trainPos: { x: '1405', y: '240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_S45',
                signalPos: { x: '1380', y: '260' },
                trainPos: { x: '1365', y: '260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_S47',
                signalPos: { x: '1380', y: '280' },
                trainPos: { x: '1365', y: '280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_S49',
                signalPos: { x: '1380', y: '300' },
                trainPos: { x: '1365', y: '300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_S51',
                signalPos: { x: '1380', y: '320' },
                trainPos: { x: '1365', y: '320' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY STATION SIGNALS RIGHT SIDE
            {
                signalName: '770_Db_R',
                signalPos: { x: '1240', y: '100' },
                trainPos: { x: '1255', y: '100' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_Z2',
                signalPos: { x: '1570', y: '140' },
                trainPos: { x: '1585', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_Z1',
                signalPos: { x: '1570', y: '160' },
                trainPos: { x: '1585', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_Y2',
                signalPos: { x: '1570', y: '180' },
                trainPos: { x: '1620', y: '280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_Y1',
                signalPos: { x: '1570', y: '200' },
                trainPos: { x: '1605', y: '300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Dęblin',
                    prefix: 'Db',
                    pos: { x: 1020, y: 25 },
                    posFlipped: { x: 690, y: 640 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 1065, y: 70 },
                    rotation: 180,
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 920, y: 205 } },
                    { label: 'Peron II', width: 200, height: 10, pos: { x: 800, y: 165 } },
                    { label: 'Peron III', width: 200, height: 10, pos: { x: 800, y: 125 } },
                ],
                trackLabels: [
                    { text: '4a', pos: { x: 600, y: 60 } },
                    { text: '2a', pos: { x: 600, y: 140 } },
                    { text: '1a', pos: { x: 600, y: 160 } },
                    { text: '13a', pos: { x: 595, y: 180 } },
                    { text: '13c', pos: { x: 640, y: 280 } },
                    { text: '15', pos: { x: 635, y: 300 } },
                    { text: '8', pos: { x: 890, y: 80 } },
                    { text: '6', pos: { x: 900, y: 100 } },
                    { text: '4b', pos: { x: 840, y: 120 } },
                    { text: '4c', pos: { x: 960, y: 120 } },
                    { text: '2', pos: { x: 900, y: 140 } },
                    { text: '1', pos: { x: 900, y: 160 } },
                    { text: '3a', pos: { x: 840, y: 180 } },
                    { text: '3b', pos: { x: 960, y: 180 } },
                    { text: '5a', pos: { x: 840, y: 200 } },
                    { text: '5c', pos: { x: 960, y: 200 } },
                    { text: '11', pos: { x: 900, y: 260 } },
                    { text: '13', pos: { x: 900, y: 280 } },
                    { text: '15', pos: { x: 900, y: 300 } },
                    { text: '2r', pos: { x: 1360, y: 140 } },
                    { text: '1r', pos: { x: 1360, y: 160 } },
                    { text: '3r', pos: { x: 1360, y: 180 } },
                    { text: '5r', pos: { x: 1360, y: 200 } },
                    { text: '43', pos: { x: 1320, y: 240 } },
                    { text: '45', pos: { x: 1320, y: 260 } },
                    { text: '47', pos: { x: 1320, y: 280 } },
                    { text: '49', pos: { x: 1320, y: 300 } },
                    { text: '51', pos: { x: 1320, y: 320 } },
                ]
            },
        ]
    },
    "DEBLIN_WIEPRZ_WISLA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // TO WIEPRZ
                    'M1580,140 LR170',
                    'M1580,160 LR170',

                    // TO WISLA
                    'M1580,180 LR30 SWDN100 LR135',
                    'M1580,200 LR15 SWDN100 LR150',

                    // WIEPRZ - WISLA
                    'M1750,180 LL115 UTRD80 LR115',
                    'M1750,200 LL100 UTRD40 LR100',
                ]
            }
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '2E', pos: { x: 1665, y: 140 } },
                    { text: '2E', pos: { x: 1665, y: 140 } },
                    { text: '1E', pos: { x: 1665, y: 160 } },
                    { text: '2Wa', pos: { x: 1700, y: 240 } },
                    { text: '1Wa', pos: { x: 1695, y: 260 } },
                    { text: '2K', pos: { x: 1680, y: 280 } },
                    { text: '1K', pos: { x: 1675, y: 300 } },
                ]
            }
        ]
    },
    "4911_Wi_WIEPRZ": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '',
                signalPos: { x: '1910', y: '100' },
                trainPos: { x: '1895', y: '100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            //~ EXIT SIGNALS TO THE RIGHT
            //~ ENTRY SIGNALS RIGHT SIDE
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: '',
                    prefix: '',
                    pos: { x: 2030, y: 50 },
                    posFlipped: { x: 2200, y: 175 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 1980, y: 130 },
                    rotation: 0,
                },
            },
        ]
    },



/*    "__": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '',
                signalPos: { x: '1910', y: '100' },
                trainPos: { x: '1895', y: '100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            //~ EXIT SIGNALS TO THE RIGHT
            //~ ENTRY SIGNALS RIGHT SIDE
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: '',
                    prefix: '',
                    pos: { x: 2030, y: 50 },
                    posFlipped: { x: 2200, y: 175 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 1980, y: 130 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron II', width: 95, height: 10, pos: { x: 2182, y: 105 } },
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 2162, y: 145 } },
                ],
                trackLabels: [
                    { text: '1c', pos: { x: 2010, y: 100 } },
                    { text: '2c', pos: { x: 2010, y: 120 } },
                    { text: '9', pos: { x: 2250, y: 20 } },
                    { text: '7', pos: { x: 2250, y: 40 } },
                ]
            },
        ]
    },*/

}