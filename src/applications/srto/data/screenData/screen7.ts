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
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1840, y: 263 },
                text: 'LK26 - Zajezierze koło Dęblina'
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
                signalName: '770_Db_N3',
                signalPos: { x: '1240', y: '180' },
                trainPos: { x: '1255', y: '180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '770_Db_N5',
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
                color: STATION_TRACK_COLOR,
                commands: [
                    'M1760,140 LR60',
                    'M1760,160 LR60',

                    'M1760,180 LR20 SWUP40',
                    'M1760,200 LR35 SWUP40',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '4911_Wi_A',
                signalPos: { x: '1760', y: '140' },
                trainPos: { x: '1745', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4911_Wi_B',
                signalPos: { x: '1760', y: '160' },
                trainPos: { x: '1745', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4911_Wi_E',
                signalPos: { x: '1760', y: '180' },
                trainPos: { x: '1745', y: '180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4911_Wi_F',
                signalPos: { x: '1760', y: '200' },
                trainPos: { x: '1745', y: '200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '4911_Wi_D',
                signalPos: { x: '1820', y: '140' },
                trainPos: { x: '1835', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4911_Wi_C',
                signalPos: { x: '1820', y: '160' },
                trainPos: { x: '1835', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Wieprz',
                    prefix: 'Wi',
                    lcsControlledBy: 'Dęblin',
                    pos: { x: 1790, y: 105 },
                    posFlipped: { x: 2200, y: 175 }
                },
            },
        ]
    },
    "4911_Wi_WISLA": {
        "TRACKS": [
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    'M1760,240 LR35 SWDN40',
                    'M1760,260 LR20 SWDN40',

                    'M1760,280 LR60',
                    'M1760,300 LR60',


                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '4955_Wi_L',
                signalPos: { x: '1760', y: '240' },
                trainPos: { x: '1745', y: '240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4955_Wi_M',
                signalPos: { x: '1760', y: '260' },
                trainPos: { x: '1745', y: '260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4955_Wi_G',
                signalPos: { x: '1760', y: '280' },
                trainPos: { x: '1745', y: '280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4955_Wi_H',
                signalPos: { x: '1760', y: '300' },
                trainPos: { x: '1745', y: '300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '4955_Wi_K',
                signalPos: { x: '1820', y: '280' },
                trainPos: { x: '1835', y: '280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4955_Wi_J',
                signalPos: { x: '1820', y: '300' },
                trainPos: { x: '1835', y: '300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Wisła',
                    prefix: 'Wi',
                    lcsControlledBy: 'Dęblin',
                    pos: { x: 1810, y: 215 },
                    posFlipped: { x: 2200, y: 175 }
                },
            },
        ]
    },
    "WIEPRZ_ZARZEKA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1830,140 LR100',
                    'M1830,160 LR100',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Skoki-Borowa',
                    pos: { x: 1900, y: 105 },
                    posFlipped: { x: 1755, y: 150 },
                    platforms: [
                        { pos: { x: 1875, y: 125 }, width: 50, height: 10 },
                        { pos: { x: 1875, y: 165 }, width: 50, height: 10 }
                    ]
                }
            },
        ]
    },
    "WISLA_ZAHEZIERZEKOLODEBLINA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1830,280 DOT5-5-10',
                    'M1830,300 DOT5-5-10',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: '5216_Za_A',
                invisibleSignal: true,
                signalPos: { x: '1940', y: '280' },
                trainPos: { x: '1925', y: '280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '5216_Za_B',
                invisibleSignal: true,
                signalPos: { x: '1940', y: '300' },
                trainPos: { x: '1925', y: '300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": []
    },
    "5247_Za_ZARZEKA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T4
                    'M1985,120 BUFF-L LR15',
                    'M2230,120 LR15 BUFF-R',
                    // T6
                    'M1985,180 BUFF-L LR15',
                    'M2230,180 LR15 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW10 - T8 - SW21
                    'M2035,100 SWUP20 LR15 SPR10 LR100 SPR10 LR15 SWDN20',
                    // SW8 - T6 - SW22
                    'M2015,120 SWUP20 LR35 SPR10 LR100 SPR10 LR35 SWDN20',
                    // SW4/7 - T4 - SW23/26 - SW29/31 - SW32/33
                    'M1995,140 SWUP20 LR55 SPR10 LR100 SPR10 LR55 SWDN20 LR15 SWDN20 LR15 SWUP20',
                    // TOR 2W - T2 - TOR 2P
                    'M1940,140 LR115 SPR10 LR100 SPR10 LR115',
                    // TOR 1W - T1 - TOR 1P
                    'M1940,160 LR115 SPR10 LR100 SPR10 LR115',
                    // SW1/2 - SW3/5 - SW6/9 - T3 - SW25/30
                    'M1955,160 SWUP20 LR15 SWDN20 LR15 SWDN20 LR55 SPR10 LR100 SPR10 LR55 SWUP20',
                    // SW11 - T5 - SW24
                    'M2025,180 SWDN20 LR25 SPR10 LR100 SPR10 LR25 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '5247_Za_A',
                signalPos: { x: '1940', y: '140' },
                trainPos: { x: '1925', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_B',
                signalPos: { x: '1940', y: '160' },
                trainPos: { x: '1925', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '5247_Za_F8',
                signalPos: { x: '2055', y: '80' },
                trainPos: { x: '2070', y: '80' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_F6',
                signalPos: { x: '2055', y: '100' },
                trainPos: { x: '2070', y: '100' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_F4',
                signalPos: { x: '2055', y: '120' },
                trainPos: { x: '2070', y: '120' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_F2',
                signalPos: { x: '2055', y: '140' },
                trainPos: { x: '2070', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_F1',
                signalPos: { x: '2055', y: '160' },
                trainPos: { x: '2070', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_F3',
                signalPos: { x: '2055', y: '180' },
                trainPos: { x: '2070', y: '180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_F5',
                signalPos: { x: '2055', y: '200' },
                trainPos: { x: '2070', y: '200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '5247_Za_R8',
                signalPos: { x: '2175', y: '80' },
                trainPos: { x: '2160', y: '80' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_R6',
                signalPos: { x: '2175', y: '100' },
                trainPos: { x: '2160', y: '100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_R4',
                signalPos: { x: '2175', y: '120' },
                trainPos: { x: '2160', y: '120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_R2',
                signalPos: { x: '2175', y: '140' },
                trainPos: { x: '2160', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_R1',
                signalPos: { x: '2175', y: '160' },
                trainPos: { x: '2160', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_R3',
                signalPos: { x: '2175', y: '180' },
                trainPos: { x: '2160', y: '180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_R5',
                signalPos: { x: '2175', y: '200' },
                trainPos: { x: '2160', y: '200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '5247_Za_W',
                signalPos: { x: '2290', y: '140' },
                trainPos: { x: '2305', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '5247_Za_U',
                signalPos: { x: '2290', y: '160' },
                trainPos: { x: '2305', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Zarzeka',
                    prefix: 'Za',
                    lcsControlledBy: 'Puławy Azoty',
                    pos: { x: 2115, y: 40 },
                    posFlipped: { x: 2200, y: 175 }
                },
                trackLabels: [
                    { text: '8', pos: { x: 2115, y: 80 } },
                    { text: '6', pos: { x: 2115, y: 100 } },
                    { text: '4', pos: { x: 2115, y: 120 } },
                    { text: '2', pos: { x: 2115, y: 140 } },
                    { text: '1', pos: { x: 2115, y: 160 } },
                    { text: '3', pos: { x: 2115, y: 180 } },
                    { text: '5', pos: { x: 2115, y: 200 } },
                ]
            },
        ]
    },
    "ZARZEKA_PULAWYAZOTY": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT ZARZEKA
                    'M2300,140 ABS100-20-2 SPR10 LR10 TEND',
                    'M2300,160 ABS100-20-2 SPR10 LR10 TEND',

                    // OUT PULAWYAZOTY
                    'M10,590 TSTART LR10 SPR10 ABS100-20-4',
                    'M10,610 TSTART LR10 SPR10  ABS100-20-4',
                ]
            }
        ],
        "SIGNALS": [
            // OUT ZARZEKA
            {
                signalName: 'L7_1116N',
                signalPos: { x: '2410', y: '140' },
                trainPos: { x: '2395', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1115',
                signalPos: { x: '2410', y: '160' },
                trainPos: { x: '2395', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1114',
                signalPos: { x: '2410', y: '140' },
                trainPos: { x: '2425', y: '140' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1113N',
                signalPos: { x: '2410', y: '160' },
                trainPos: { x: '2425', y: '160' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1124N',
                signalPos: { x: '2530', y: '140' },
                trainPos: { x: '2515', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1125',
                signalPos: { x: '2530', y: '160' },
                trainPos: { x: '2515', y: '160' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },

            // OUT PULAWYAZOTY
            {
                signalName: 'L7_1124',
                signalPos: { x: '30', y: '600' },
                trainPos: { x: '45', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1123N',
                signalPos: { x: '30', y: '620' },
                trainPos: { x: '45', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1134N',
                signalPos: { x: '150', y: '600' },
                trainPos: { x: '135', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1135',
                signalPos: { x: '150', y: '620' },
                trainPos: { x: '135', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1132',
                signalPos: { x: '150', y: '600' },
                trainPos: { x: '165', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1333N', //? In-game error
                signalPos: { x: '150', y: '620' },
                trainPos: { x: '165', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1144N',
                signalPos: { x: '270', y: '600' },
                trainPos: { x: '255', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1143',
                signalPos: { x: '270', y: '620' },
                trainPos: { x: '255', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1142',
                signalPos: { x: '270', y: '600' },
                trainPos: { x: '285', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1143N',
                signalPos: { x: '270', y: '620' },
                trainPos: { x: '285', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1154N',
                signalPos: { x: '390', y: '600' },
                trainPos: { x: '375', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1153',
                signalPos: { x: '390', y: '620' },
                trainPos: { x: '375', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1152',
                signalPos: { x: '390', y: '600' },
                trainPos: { x: '405', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1153N',
                signalPos: { x: '390', y: '620' },
                trainPos: { x: '405', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Gołąb',
                    pos: { x: 200, y: 560 },
                    posFlipped: { x: 1755, y: 150 },
                    platforms: [
                        { pos: { x: 175, y: 585 }, width: 50, height: 10 },
                        { pos: { x: 175, y: 625 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '1114', pos: { x: 2350, y: 140 } },
                    { text: '1101', pos: { x: 2350, y: 160 } },
                    { text: '1124', pos: { x: 2470, y: 140 } },
                    { text: '1115', pos: { x: 2470, y: 160 } },
                    { text: '1132', pos: { x: 90, y: 600 } },
                    { text: '1125', pos: { x: 90, y: 620 } },
                    { text: '1142', pos: { x: 210, y: 600 } },
                    { text: '1135', pos: { x: 210, y: 620 } },
                    { text: '1152', pos: { x: 330, y: 600 } },
                    { text: '1143', pos: { x: 330, y: 620 } },
                    { text: '1166', pos: { x: 450, y: 600 } },
                    { text: '1153', pos: { x: 450, y: 620 } },
                ]
            }
        ]
    },


    "3452_PA_PULAWYAZOTY": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // SW10
                    'M625,420 SWUP20 LR10 SSL DOT4-2-3',
                    // SW13/19
                    'M635,460 SWUP40',
                    // SW8 - Wk2 - Wk21 - SW52
                    'M590,580 SWUP160 LR10 DERAILER LR170 DERAILER LR15 SWDN20',
                    // T18 RIGHT SW56
                    'M845,480 LR15 SWDN40',
                    // SW64 - 31k
                    'M980,420 SWUP20 LR5 DERAILER LR5 SSL DOT4-2-3',
                    // SW57 - 32k
                    'M895,520 SWUP100 LR105 SSL DOT4-2-3',
                    // SW58 - 33k
                    'M910,520 SWUP80 LR90 SSL DOT4-2-3',
                    // SW59 - SW60
                    'M925,560 SWUP120',
                    // SW61cd - 32k
                    'M960,520 SWUP60 LR40 SSL DOT4-2-3',
                    // SW62 - 35k
                    'M975,520 SWUP40 LR25 SSL DOT4-2-3',
                    // SW63 - 36k
                    'M990,520 SWUP20 LR10 SSL DOT4-2-3',
                    // T14 RIGHT - Wk52 - 37k
                    'M830,520 LR40 DERAILER LR125 SSL DOT4-2-3',
                    // T4 LEFT
                    'M527,580 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    // T4 RIGHT
                    'M890,580 LR10 SSL DOT4-2-3 SPR2 BUFF-R',
                    // SW33 - SW61ab
                    'M850,580 SWUP20 LR85 SWUP40',
                    // Wk11
                    'M605,580 LR10 DERAILER LR10',
                    // SW43/44
                    'M930,620 SWDN20',
                    // T3 LEFT
                    'M600,640 BUFF-L LR15',
                    // T3 RIGHT - Wk3 - Wk41
                    'M825,640 LR10 DERAILER LR100 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW17 - T22 - SW54ab
                    'M650,460 SWUP20 LR15 SPR10 LR100 SPR10 LR35 SWDN40',
                    // SW12 - T20 - SW51
                    'M620,520 SWUP60 LR45 SPR10 LR100 SPR10 LR15 SWDN20',
                    // SW14 - T18 - SW54cd/55
                    'M635,520 SWUP40 LR30 SPR10 LR100 SPR10 LR55 SWDN60',
                    // SW18 - T16 - SW50
                    'M650,480 SWDN20 LR15 SPR10 LR100 SPR10 LR15 SWDN20',
                    // SW11 - T14 - SW39ab - SW39cd/40 - SW14/42
                    'M605,580 SWUP60 LR60 SPR10 LR100 SPR10 LR40 SWDN20 LR35 SWDN40 LR15 SWDN20 LR15 SWDN20',
                    // SW20 - T12 - SW53ab
                    'M650,520 SWDN20 LR15 SPR10 LR100 SPR10 LR25 SWUP20',
                    // SW15cd/21 - T6 - SW31
                    'M630,600 SWUP20 LR15 SWUP20 LR15 SPR10 LR100 SPR10 LR15 SWDN20',
                    // SW1/2 - T4 - SW41/42
                    'M535,620 SWUP20 LR35 SWUP20 LR26 SPR34 LR30 SPR10 LR100 SPR10 LR85',
                    // TOR 2Z - T2 - TOR 2P
                    'M510,600 LR160 SPR10 LR100 SPR10 LR160',
                    // TOR 1Z - T1 - TOR 1P
                    'M510,620 LR160 SPR10 LR100 SPR10 LR160',
                    // SW3/5 - T3 - SW36/38
                    'M555,600 SWDN20 LR50 SWDN20 LR55 SPR10 LR100 SPR10 LR35 SWUP20 LR15 SWUP20',
                    // SW16 - T5 - SW30
                    'M635,640 SWDN20 LR30 SPR10 LR100 SPR10 LR15 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '3452_PA_A',
                signalPos: { x: '510', y: '600' },
                trainPos: { x: '495', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_B',
                signalPos: { x: '510', y: '620' },
                trainPos: { x: '495', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '3452_PA_K22',
                signalPos: { x: '670', y: '440' },
                trainPos: { x: '685', y: '440' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_K20',
                signalPos: { x: '670', y: '460' },
                trainPos: { x: '685', y: '460' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_K18',
                signalPos: { x: '670', y: '480' },
                trainPos: { x: '685', y: '480' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_K16',
                signalPos: { x: '670', y: '500' },
                trainPos: { x: '685', y: '500' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_K14',
                signalPos: { x: '670', y: '520' },
                trainPos: { x: '685', y: '520' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_K12',
                signalPos: { x: '670', y: '540' },
                trainPos: { x: '685', y: '540' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_J',
                signalPos: { x: '670', y: '560' },
                trainPos: { x: '685', y: '560' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_H',
                signalPos: { x: '670', y: '580' },
                trainPos: { x: '685', y: '580' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_G',
                signalPos: { x: '670', y: '600' },
                trainPos: { x: '685', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_F',
                signalPos: { x: '670', y: '620' },
                trainPos: { x: '685', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_E',
                signalPos: { x: '670', y: '640' },
                trainPos: { x: '685', y: '640' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_D',
                signalPos: { x: '670', y: '660' },
                trainPos: { x: '685', y: '660' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '3452_PA_L22',
                signalPos: { x: '790', y: '440' },
                trainPos: { x: '775', y: '440' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_L20',
                signalPos: { x: '790', y: '460' },
                trainPos: { x: '775', y: '460' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_L18',
                signalPos: { x: '790', y: '480' },
                trainPos: { x: '775', y: '480' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_L16',
                signalPos: { x: '790', y: '500' },
                trainPos: { x: '775', y: '500' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_L14',
                signalPos: { x: '790', y: '520' },
                trainPos: { x: '775', y: '520' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_L12',
                signalPos: { x: '790', y: '540' },
                trainPos: { x: '775', y: '540' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_M',
                signalPos: { x: '790', y: '560' },
                trainPos: { x: '775', y: '560' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_N',
                signalPos: { x: '790', y: '580' },
                trainPos: { x: '775', y: '580' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_P',
                signalPos: { x: '790', y: '600' },
                trainPos: { x: '775', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_R',
                signalPos: { x: '790', y: '620' },
                trainPos: { x: '775', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_S',
                signalPos: { x: '790', y: '640' },
                trainPos: { x: '775', y: '640' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_T',
                signalPos: { x: '790', y: '660' },
                trainPos: { x: '775', y: '660' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '3452_PA_W',
                signalPos: { x: '950', y: '600' },
                trainPos: { x: '965', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3452_PA_U',
                signalPos: { x: '950', y: '620' },
                trainPos: { x: '965', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Puławy Azoty',
                    prefix: 'PA',
                    pos: { x: 750, y: 370 },
                    posFlipped: { x: 2200, y: 175 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 600, y: 650 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 710, y: 665 } },
                ],
                trackLabels: [
                    { text: '22', pos: { x: 730, y: 440 } },
                    { text: '20', pos: { x: 730, y: 460 } },
                    { text: '18', pos: { x: 730, y: 480 } },
                    { text: '16', pos: { x: 730, y: 500 } },
                    { text: '14', pos: { x: 730, y: 520 } },
                    { text: '12', pos: { x: 730, y: 540 } },
                    { text: '6', pos: { x: 730, y: 560 } },
                    { text: '4', pos: { x: 730, y: 580 } },
                    { text: '2', pos: { x: 730, y: 600 } },
                    { text: '1', pos: { x: 730, y: 620 } },
                    { text: '3', pos: { x: 730, y: 640 } },
                    { text: '5', pos: { x: 730, y: 660 } },
                ]
            },
        ]
    },
    "PULAWYAZOTY_PULAWY": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT ZARZEKA
                    'M960,600 ABS100-20-6',
                    'M960,620 ABS100-20-6',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'L7_1206N',
                signalPos: { x: '1070', y: '600' },
                trainPos: { x: '1055', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1207',
                signalPos: { x: '1070', y: '620' },
                trainPos: { x: '1055', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1204',
                signalPos: { x: '1070', y: '600' },
                trainPos: { x: '1085', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1205N',
                signalPos: { x: '1070', y: '620' },
                trainPos: { x: '1085', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1218N',
                signalPos: { x: '1190', y: '600' },
                trainPos: { x: '1175', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1217',
                signalPos: { x: '1190', y: '620' },
                trainPos: { x: '1175', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1216',
                signalPos: { x: '1190', y: '600' },
                trainPos: { x: '1205', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1215N',
                signalPos: { x: '1190', y: '620' },
                trainPos: { x: '1205', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1228N',
                signalPos: { x: '1310', y: '600' },
                trainPos: { x: '1295', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1227',
                signalPos: { x: '1310', y: '620' },
                trainPos: { x: '1295', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1226',
                signalPos: { x: '1310', y: '600' },
                trainPos: { x: '1325', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1225N',
                signalPos: { x: '1310', y: '620' },
                trainPos: { x: '1325', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1234N',
                signalPos: { x: '1430', y: '600' },
                trainPos: { x: '1415', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1235',
                signalPos: { x: '1430', y: '620' },
                trainPos: { x: '1415', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1234',
                signalPos: { x: '1430', y: '600' },
                trainPos: { x: '1445', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1233N',
                signalPos: { x: '1430', y: '620' },
                trainPos: { x: '1445', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1244N',
                signalPos: { x: '1550', y: '600' },
                trainPos: { x: '1535', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1243',
                signalPos: { x: '1550', y: '620' },
                trainPos: { x: '1535', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1242',
                signalPos: { x: '1550', y: '600' },
                trainPos: { x: '1565', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1241N',
                signalPos: { x: '1550', y: '620' },
                trainPos: { x: '1565', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Puławy Chemia',
                    pos: { x: 1150, y: 560 },
                    posFlipped: { x: 1755, y: 150 },
                    platforms: [
                        { pos: { x: 1125, y: 585 }, width: 50, height: 10 },
                        { pos: { x: 1125, y: 625 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Puławy Miasto',
                    pos: { x: 1490, y: 560 },
                    posFlipped: { x: 1755, y: 150 },
                    platforms: [
                        { pos: { x: 1465, y: 605 }, width: 50, height: 10 },
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '1204', pos: { x: 1010, y: 600 } },
                    { text: '1193', pos: { x: 1010, y: 620 } },
                    { text: '1216', pos: { x: 1130, y: 600 } },
                    { text: '1207', pos: { x: 1130, y: 620 } },
                    { text: '1226', pos: { x: 1250, y: 600 } },
                    { text: '1217', pos: { x: 1250, y: 620 } },
                    { text: '1232', pos: { x: 1370, y: 600 } },
                    { text: '1227', pos: { x: 1370, y: 620 } },
                    { text: '1242', pos: { x: 1490, y: 600 } },
                    { text: '1235', pos: { x: 1490, y: 620 } },
                    { text: '1254', pos: { x: 1610, y: 600 } },
                    { text: '1243', pos: { x: 1610, y: 620 } },
                ]
            }
        ]
    },
    "3451_Pu_PULAWY": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [

                    'M1836,540 DOT4-2-5 SWDN20',
                    // SW13 - Wk14 - Wk23 - SW25
                    'M1810,580 SWUP20 LR10 DERAILER LR5 SSL DOT4-2-6 SSR LR5 DERAILER LR10 SWDN20',
                    // Wk7 - T4
                    'M1675,580 SPR2 DOT4-2-3 SSR LR5 DERAILER LR15',
                    // T4 RIGHT
                    'M1940,580 LR15 BUFF-R',
                    // Wk8 - T3
                    'M1675,640 SPR2 DOT4-2-3 SSR LR5 DERAILER LR15',
                    // T3 RIGHT
                    'M1900,640 LR15 BUFF-R',
                    // SW11 - Wk12
                    'M1745,640 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-10 SPR2 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW6/9 - T4 - SW29/30
                    'M1705,620 SWUP20 LR15 SWUP20 LR35 SPR10 LR100 SPR10 LR55 SWDN20 LR15 SWDN20',
                    // TOR 2P - T2 - TOR 2K
                    'M1670,600 LR95 SPR10 LR100 SPR10 LR95 SPR10 LR100',
                    // TOR 1P - T1 - TOR 1K
                    'M1670,620 LR95 SPR10 LR100 SPR10 LR95 SPR10 LR100',
                    // SW1/2 - T3 - SW24/27
                    'M1685,600 SWDN20 LR35 SWDN20 LR35 SPR10 LR100 SPR10 LR15 SWUP20 LR15 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '3451_Pu_A',
                signalPos: { x: '1670', y: '600' },
                trainPos: { x: '1655', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3451_Pu_B',
                signalPos: { x: '1670', y: '620' },
                trainPos: { x: '1655', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '3451_Pu_F',
                signalPos: { x: '1765', y: '580' },
                trainPos: { x: '1780', y: '580' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3451_Pu_E',
                signalPos: { x: '1765', y: '600' },
                trainPos: { x: '1780', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3451_Pu_D',
                signalPos: { x: '1765', y: '620' },
                trainPos: { x: '1780', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3451_Pu_C',
                signalPos: { x: '1765', y: '640' },
                trainPos: { x: '1780', y: '640' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '3451_Pu_J',
                signalPos: { x: '1885', y: '580' },
                trainPos: { x: '1870', y: '580' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3451_Pu_K',
                signalPos: { x: '1885', y: '600' },
                trainPos: { x: '1870', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3451_Pu_L',
                signalPos: { x: '1885', y: '620' },
                trainPos: { x: '1870', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3451_Pu_M',
                signalPos: { x: '1885', y: '640' },
                trainPos: { x: '1870', y: '640' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE - 2
            {
                signalName: '3451_Pu_P',
                signalPos: { x: '1980', y: '600' },
                trainPos: { x: '1995', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3451_Pu_O',
                signalPos: { x: '1980', y: '620' },
                trainPos: { x: '1995', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE - 1
            {
                signalName: '3451_Pu_U',
                signalPos: { x: '2090', y: '600' },
                trainPos: { x: '2105', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3451_Pu_T',
                signalPos: { x: '2090', y: '620' },
                trainPos: { x: '2105', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Puławy',
                    prefix: 'Pu',
                    pos: { x: 1830, y: 510 },
                    posFlipped: { x: 2200, y: 175 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 1660, y: 650 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 1795, y: 605 } },
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 1795, y: 645 } },
                ],
                trackLabels: [
                    { text: '4a', pos: { x: 1792, y: 580 } },
                    { text: '4', pos: { x: 1845, y: 580 } },
                    { text: '2', pos: { x: 1825, y: 600 } },
                    { text: '1', pos: { x: 1800, y: 620 } },
                    { text: '1c', pos: { x: 1850, y: 620 } },
                    { text: '3b', pos: { x: 1800, y: 640 } },
                    { text: '3d', pos: { x: 1850, y: 640 } },
                    { text: 'jtu', pos: { x: 2040, y: 600 } },
                    { text: 'jtt', pos: { x: 2040, y: 620 } },
                ]
            },
        ]
    },
    "PULAWY_KLEMENTOWICE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT PULAWY
                    'M2100,600 ABS100-20-3 SPR10 LR10 TEND',
                    'M2100,620 ABS100-20-3 SPR10 LR10 TEND',

                    // OUT KLEMENTOWICE
                    'M10,830 TSTART LR10 SPR10 ABS100-20-3',
                    'M10,850 TSTART LR10 SPR10 ABS100-20-3',
                ]
            }
        ],
        "SIGNALS": [
            // OUT PULAWY
            {
                signalName: 'L7_1290N',
                signalPos: { x: '2210', y: '600' },
                trainPos: { x: '2195', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1289',
                signalPos: { x: '2210', y: '620' },
                trainPos: { x: '2195', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1298',
                signalPos: { x: '2210', y: '600' },
                trainPos: { x: '2225', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1299N',
                signalPos: { x: '2210', y: '620' },
                trainPos: { x: '2225', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1300N',
                signalPos: { x: '2330', y: '600' },
                trainPos: { x: '2315', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1301',
                signalPos: { x: '2330', y: '620' },
                trainPos: { x: '2315', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1308',
                signalPos: { x: '2330', y: '600' },
                trainPos: { x: '2345', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1309N',
                signalPos: { x: '2330', y: '620' },
                trainPos: { x: '2345', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1310N',
                signalPos: { x: '2450', y: '600' },
                trainPos: { x: '2435', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1311',
                signalPos: { x: '2450', y: '620' },
                trainPos: { x: '2435', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            // OUT KLEMENTOWICE
            {
                signalName: 'L7_1318',
                signalPos: { x: '30', y: '840' },
                trainPos: { x: '45', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1319N',
                signalPos: { x: '30', y: '860' },
                trainPos: { x: '45', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1320N',
                signalPos: { x: '150', y: '840' },
                trainPos: { x: '135', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1321',
                signalPos: { x: '150', y: '860' },
                trainPos: { x: '135', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1328',
                signalPos: { x: '150', y: '840' },
                trainPos: { x: '165', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1329N',
                signalPos: { x: '150', y: '860' },
                trainPos: { x: '165', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1330N',
                signalPos: { x: '270', y: '840' },
                trainPos: { x: '255', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1331',
                signalPos: { x: '270', y: '860' },
                trainPos: { x: '255', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1338',
                signalPos: { x: '270', y: '840' },
                trainPos: { x: '285', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1339N',
                signalPos: { x: '270', y: '860' },
                trainPos: { x: '285', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Końskowola',
                    pos: { x: 2285, y: 560 },
                    posFlipped: { x: 1755, y: 150 },
                    platforms: [
                        { pos: { x: 2260, y: 585 }, width: 50, height: 10 },
                        { pos: { x: 2260, y: 625 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '1298b', pos: { x: 2125, y: 600 } },
                    { text: '1298a', pos: { x: 2175, y: 600 } },
                    { text: '1287', pos: { x: 2150, y: 620 } },
                    { text: '1308', pos: { x: 2270, y: 600 } },
                    { text: '1289', pos: { x: 2270, y: 620 } },
                    { text: '1318', pos: { x: 2390, y: 600 } },
                    { text: '1301', pos: { x: 2390, y: 620 } },
                    { text: '1328', pos: { x: 90, y: 840 } },
                    { text: '1311', pos: { x: 90, y: 860 } },
                    { text: '1338', pos: { x: 210, y: 840 } },
                    { text: '1321', pos: { x: 210, y: 860 } },
                    { text: '1342', pos: { x: 330, y: 840 } },
                    { text: '1331a', pos: { x: 305, y: 860 } },
                    { text: '1331b', pos: { x: 355, y: 860 } },
                ]
            }
        ]
    },


    "1734_Kl_KLEMENTOWICE": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T2
                    'M390,840 LR100 SPR10 LR55 SPR10 LR100 SPR10 LR15',
                    // T1
                    'M390,860 LR100 SPR10 LR55 SPR10 LR100 SPR10 LR15',
                    // SW1/2 - SW3/4
                    'M515,860 SWUP20 LR15 SWDN20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE - 1
            {
                signalName: '1734_Kl_A',
                signalPos: { x: '390', y: '840' },
                trainPos: { x: '375', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1734_Kl_B',
                signalPos: { x: '390', y: '860' },
                trainPos: { x: '375', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS LEFT SIDE - 2
            {
                signalName: '1734_Kl_E',
                signalPos: { x: '500', y: '840' },
                trainPos: { x: '485', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1734_Kl_F',
                signalPos: { x: '500', y: '860' },
                trainPos: { x: '485', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '1734_Kl_H',
                signalPos: { x: '555', y: '840' },
                trainPos: { x: '570', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1734_Kl_G',
                signalPos: { x: '555', y: '860' },
                trainPos: { x: '570', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '1734_Kl_J',
                signalPos: { x: '675', y: '840' },
                trainPos: { x: '660', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1734_Kl_K',
                signalPos: { x: '675', y: '860' },
                trainPos: { x: '660', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '1734_Kl_M',
                signalPos: { x: '690', y: '840' },
                trainPos: { x: '705', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1734_Kl_L',
                signalPos: { x: '690', y: '860' },
                trainPos: { x: '705', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [

            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Klementowice',
                    prefix: 'Kl',
                    lcsControlledBy: 'Puławy',
                    pos: { x: 535, y: 780 },
                    posFlipped: { x: 2200, y: 175 }
                },
                platforms: [
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 570, y: 825 } },
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 600, y: 865 } },
                ],
                trackLabels: [
                    { text: '2a', pos: { x: 440, y: 840 } },
                    { text: '1a', pos: { x: 440, y: 860 } },
                    { text: '2', pos: { x: 615, y: 840 } },
                    { text: '1', pos: { x: 615, y: 860 } },
                ]
            },
        ]
    },
    "KLEMENTOWICE_NALECZOW": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M700,840 ABS100-20-6 SPR10 LR100',
                    'M700,860 ABS100-20-6 SPR10 LR100',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'L7_1374N',
                signalPos: { x: '810', y: '840' },
                trainPos: { x: '795', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1375',
                signalPos: { x: '810', y: '860' },
                trainPos: { x: '795', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1376',
                signalPos: { x: '810', y: '840' },
                trainPos: { x: '825', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1377N',
                signalPos: { x: '810', y: '860' },
                trainPos: { x: '825', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1388N',
                signalPos: { x: '930', y: '840' },
                trainPos: { x: '915', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1387',
                signalPos: { x: '930', y: '860' },
                trainPos: { x: '915', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1386',
                signalPos: { x: '930', y: '840' },
                trainPos: { x: '945', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1387N',
                signalPos: { x: '930', y: '860' },
                trainPos: { x: '945', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1398N',
                signalPos: { x: '1050', y: '840' },
                trainPos: { x: '1035', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1397',
                signalPos: { x: '1050', y: '860' },
                trainPos: { x: '1035', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1396',
                signalPos: { x: '1050', y: '840' },
                trainPos: { x: '1065', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1395N',
                signalPos: { x: '1050', y: '860' },
                trainPos: { x: '1065', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1406N',
                signalPos: { x: '1170', y: '840' },
                trainPos: { x: '1155', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1407',
                signalPos: { x: '1170', y: '860' },
                trainPos: { x: '1155', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1406',
                signalPos: { x: '1170', y: '840' },
                trainPos: { x: '1185', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1405N',
                signalPos: { x: '1170', y: '860' },
                trainPos: { x: '1185', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1416N',
                signalPos: { x: '1290', y: '840' },
                trainPos: { x: '1275', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1415',
                signalPos: { x: '1290', y: '860' },
                trainPos: { x: '1275', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1414',
                signalPos: { x: '1290', y: '840' },
                trainPos: { x: '1305', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1415N',
                signalPos: { x: '1290', y: '860' },
                trainPos: { x: '1305', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1424',
                signalPos: { x: '1400', y: '840' },
                trainPos: { x: '1415', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1425N',
                signalPos: { x: '1400', y: '860' },
                trainPos: { x: '1415', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Łopatki',
                    pos: { x: 1170, y: 800 },
                    posFlipped: { x: 1755, y: 150 },
                    platforms: [
                        { pos: { x: 1108, y: 825 }, width: 50, height: 10 },
                        { pos: { x: 1182, y: 865 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '1376b', pos: { x: 725, y: 840 } },
                    { text: '1376a', pos: { x: 775, y: 840 } },
                    { text: '1365', pos: { x: 750, y: 860 } },
                    { text: '1386', pos: { x: 870, y: 840 } },
                    { text: '1375a', pos: { x: 845, y: 860 } },
                    { text: 'it1375b', pos: { x: 895, y: 860 } },
                    { text: '1396b', pos: { x: 965, y: 840 } },
                    { text: '1396a', pos: { x: 1015, y: 840 } },
                    { text: '1387', pos: { x: 990, y: 860 } },
                    { text: '1406', pos: { x: 1110, y: 840 } },
                    { text: '1397a', pos: { x: 1085, y: 860 } },
                    { text: '1397b', pos: { x: 1135, y: 860 } },
                    { text: '1414', pos: { x: 1230, y: 840 } },
                    { text: '1407', pos: { x: 1230, y: 860 } },
                    //? maybe in-game error
                    { text: '1424', pos: { x: 1350, y: 840 } },
                    { text: '1415a', pos: { x: 1350, y: 860 } },
                    { text: '1415b', pos: { x: 1460, y: 840 } },
                    { text: '1428', pos: { x: 1460, y: 860 } },

                ]
            }
        ]
    },
    "2791_Na_NALECZOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // SW18 - Wk20 - Wk33 - SW34
                    'M1715,820 SWUP20 LR10 DERAILER LR5 SSL LR2 SPR2 DOT4-2-13 SSR LR5 DERAILER LR10 SWDN20',
                    // Wk14 - T4
                    'M1648,820 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    // T4 RIGHT
                    'M1890,820 LR15 BUFF-R',
                    // T3 LEFT - Wk10
                    'M1618,880 BUFF-L SPR2 DOT4-2-3 SSR LR35 DERAILER LR10',
                    // T3 RIGHT
                    'M1870,880 LR15 BUFF-R',
                    // SW3/4ab - 14k
                    'M1655,880 SWDN20 LR15 SWDN20 LR76 SSL DOT4-2-8 SPR2 BUFF-R',
                    // 2k - 13k
                    'M1620,900 DOT4-2-3 SSR LR110 SSL DOT4-2-8 SPR2 BUFF-R',
                    // SW13/16 - SW17/19
                    'M1715,880 SWDN20 LR15 SWDN20',
                    'M1786,920 SWUP20',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW6/9 - T4 - SW39/40
                    'M1675,860 SWUP20 LR15 SWUP20 LR35 SPR10 LR100 SPR10 LR35 SWDN20 LR35 SWDN20',
                    // TOR 2K - T2 - TOR2S
                    'M1520,840 LR100 SPR10 LR105 SPR10 LR100 SPR10 LR95',
                    // TOR 1K - T1 - TOR1S
                    'M1520,860 LR100 SPR10 LR105 SPR10 LR100 SPR10 LR95',
                    // SW1/2 - T3 - SW36/38
                    'M1655,840 SWDN20 LR35 SWDN20 LR35 SPR10 LR100 SPR10 LR15 SWUP20 LR35 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE - 1
            {
                signalName: '2791_Na_A',
                signalPos: { x: '1520', y: '840' },
                trainPos: { x: '1505', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_B',
                signalPos: { x: '1520', y: '860' },
                trainPos: { x: '1505', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS LEFT SIDE - 2
            {
                signalName: '2791_Na_D',
                signalPos: { x: '1630', y: '840' },
                trainPos: { x: '1615', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_C',
                signalPos: { x: '1630', y: '860' },
                trainPos: { x: '1615', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '2791_Na_K',
                signalPos: { x: '1735', y: '820' },
                trainPos: { x: '1750', y: '820' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_J',
                signalPos: { x: '1735', y: '840' },
                trainPos: { x: '1750', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_H',
                signalPos: { x: '1735', y: '860' },
                trainPos: { x: '1750', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_G',
                signalPos: { x: '1735', y: '880' },
                trainPos: { x: '1750', y: '880' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '2791_Na_L',
                signalPos: { x: '1855', y: '820' },
                trainPos: { x: '1840', y: '820' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_M',
                signalPos: { x: '1855', y: '840' },
                trainPos: { x: '1840', y: '840' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_N',
                signalPos: { x: '1855', y: '860' },
                trainPos: { x: '1840', y: '860' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_O',
                signalPos: { x: '1855', y: '880' },
                trainPos: { x: '1840', y: '880' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '2791_Na_R',
                signalPos: { x: '1950', y: '840' },
                trainPos: { x: '1965', y: '840' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_P',
                signalPos: { x: '1950', y: '860' },
                trainPos: { x: '1965', y: '860' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Nałęczów',
                    prefix: 'Na',
                    pos: { x: 1790, y: 760 },
                    posFlipped: { x: 2200, y: 175 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 1655, y: 790 },
                    rotation: 180,
                },
                platforms: [
                    { label: 'Peron II', width: 90, height: 10, pos: { x: 1750, y: 845 } },
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 1780, y: 885 } },
                ],
                trackLabels: [
                    { text: '2a', pos: { x: 1570, y: 840 } },
                    { text: '1a', pos: { x: 1570, y: 860 } },
                    { text: '4', pos: { x: 1795, y: 820 } },
                    { text: '2', pos: { x: 1795, y: 840 } },
                    { text: '1', pos: { x: 1795, y: 860 } },
                    { text: '3', pos: { x: 1795, y: 880 } },
                ]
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
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'K. Szopienice Płd.',
                    pos: { x: 1755, y: 70 },
                    posFlipped: { x: 1755, y: 150 },
                    platforms: [
                        { pos: { x: 1728, y: 105 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'station',
                stationLabel: {
                    name: '',
                    prefix: '',
                    lcsControlledBy: '',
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