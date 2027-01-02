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
                    //? Jaszczów Bridge
                    'M2163,1490 DRD5-5 LD30 DLD5-5',
                    'M2182,1490 DLD5-5 LD30 DRD5-5',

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
                nodePos: { x: 1840, y: 330 },
                text: 'LK26 - Zajezierze koło Dęblina'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 140, y: 1265 },
                text: 'LK68 - Lublin Zemborzyce'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1650, y: 1248 },
                text: 'LK67'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1650, y: 1310 },
                text: 'LK930 - Lublin Tatary LTA'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1840, y: 1120 },
                text: 'LK30 - Zadębie'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1840, y: 1205 },
                text: 'LK561'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1970, y: 1290 },
                text: 'LK562 - Lublin Tatary LTB'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 10, y: 1590 },
                text: 'LK67 - Lublin Tatary LTB'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 2400, y: 1420 },
                text: 'LW Bogdanka' //? i dont know ...
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1470, y: 1875 },
                text: 'LK69 - Hrebenne'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 690, y: 2165 },
                text: 'LK63 - Zawadówka Naftobaza'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1915, y: 2080 },
                text: 'LK81 - Włodawa'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 2000, y: 2190 },
                text: 'LK7 - Chełm Wschodni'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1915, y: 2160 },
                text: 'LK748'
            },
            {
                annotationType: 'differentScreenMarker',
                nodePos: { x: 1915, y: 2285 },
                text: 'LK63 - Dorohusk'
            },


            {
                annotationType: 'trackBreakMarker',
                breakLetters: [
                    { first: { x: 2535, y: 125 }, second: { x: 20, y: 570 } },       // [A] Zarzeka <-> Puławy Azoty
                    { first: { x: 2450, y: 580 }, second: { x: 20, y: 760 } },       // [B] Puławy <-> Klementowice
                    { first: { x: 2430, y: 770 }, second: { x: 20, y: 950 } },       // [C] Nałęczów <-> Sadurki
                    { first: { x: 2460, y: 960 }, second: { x: 20, y: 1130 } },       // [D] Motycz <-> Lublin Rury
                    { first: { x: 2260, y: 1140 }, second: { x: 20, y: 1470 } },       // [E] Adampol <-> Świdnik
                    { first: { x: 2540, y: 1480 }, second: { x: 20, y: 1740 } },       // [F] Jaszczów <-> Trawniki
                    { first: { x: 2540, y: 1750 }, second: { x: 20, y: 2170 } },       // [G] Rejowiec <-> Zawadówka
                ]
            }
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
                    posFlipped: { x: 1020, y: 355 }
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
                    posFlipped: { x: 1790, y: 225 }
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
                    pos: { x: 1790, y: 215 },
                    posFlipped: { x: 1790, y: 345 }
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
                    pos: { x: 1900, y: 110 },
                    posFlipped: { x: 1900, y: 190 },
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
                    posFlipped: { x: 2115, y: 240 }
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
    "ZARZEKA_PULAWYAZOTY_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT ZARZEKA
                    'M2300,140 ABS100-20-2 SPR10 LR10 TEND',
                    'M2300,160 ABS100-20-2 SPR10 LR10 TEND',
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
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '1114', pos: { x: 2350, y: 140 } },
                    { text: '1101', pos: { x: 2350, y: 160 } },
                    { text: '1124', pos: { x: 2470, y: 140 } },
                    { text: '1115', pos: { x: 2470, y: 160 } },
                ]
            }
        ]
    },

    "ZARZEKA_PULAWYAZOTY_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT PULAWYAZOTY
                    'M10,590 TSTART LR10 SPR10 ABS100-20-4',
                    'M10,610 TSTART LR10 SPR10  ABS100-20-4',
                ]
            }
        ],
        "SIGNALS": [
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
                    pos: { x: 200, y: 570 },
                    posFlipped: { x: 200, y: 650 },
                    platforms: [
                        { pos: { x: 175, y: 585 }, width: 50, height: 10 },
                        { pos: { x: 175, y: 625 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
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
                    posFlipped: { x: 750, y: 715 }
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
//                withW22: true,
            },
            {
                signalName: 'L7_1235',
                signalPos: { x: '1430', y: '620' },
                trainPos: { x: '1415', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
//                withW22: true,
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
//                withW22: true,
            },
            {
                signalName: 'L7_1243',
                signalPos: { x: '1550', y: '620' },
                trainPos: { x: '1535', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
//                withW22: true,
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
                    pos: { x: 1150, y: 570 },
                    posFlipped: { x: 1150, y: 650 },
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
                    pos: { x: 1490, y: 570 },
                    posFlipped: { x: 1490, y: 650 },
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
                trainPosDistance: [
                    { distanceToSignal: 800, x: 2215, y: 600 },
                    { distanceToSignal: 500, x: 2105, y: 600 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3451_Pu_T',
                signalPos: { x: '2090', y: '620' },
                trainPos: { x: '2105', y: '620' },
                trainPosDistance: [
                    { distanceToSignal: 800, x: 2215, y: 620 },
                    { distanceToSignal: 500, x: 2105, y: 620 },
                ],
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
                    posFlipped: { x: 1830, y: 695 }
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
    "PULAWY_KLEMENTOWICE_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT PULAWY
                    'M2100,600 LR100 SPR10 ABS100-20-2 SPR10 LR10 TEND',
                    'M2100,620 LR100 SPR10 ABS100-20-2 SPR10 LR10 TEND',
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
                signalName: 'L7_1300N',
                signalPos: { x: '2320', y: '600' },
                trainPos: { x: '2305', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1301',
                signalPos: { x: '2320', y: '620' },
                trainPos: { x: '2305', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1298',
                signalPos: { x: '2320', y: '600' },
                trainPos: { x: '2335', y: '600' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1299N',
                signalPos: { x: '2320', y: '620' },
                trainPos: { x: '2335', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1310N',
                signalPos: { x: '2440', y: '600' },
                trainPos: { x: '2425', y: '600' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1311',
                signalPos: { x: '2440', y: '620' },
                trainPos: { x: '2425', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Końskowola',
                    pos: { x: 2275, y: 570 },
                    posFlipped: { x: 2275, y: 650 },
                    platforms: [
                        { pos: { x: 2250, y: 585 }, width: 50, height: 10 },
                        { pos: { x: 2250, y: 625 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '1298b', pos: { x: 2150, y: 600 } },
                    { text: '1287', pos: { x: 2150, y: 620 } },
                    { text: '1298a', pos: { x: 2260, y: 600 } },
                    { text: '1289', pos: { x: 2260, y: 620 } },
                    { text: '1308', pos: { x: 2380, y: 600 } },
                    { text: '1301', pos: { x: 2380, y: 620 } },
                ]
            }
        ]
    },


    "PULAWY_KLEMENTOWICE_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT KLEMENTOWICE
                    'M10,780 TSTART LR10 SPR10 ABS100-20-3 SPR10 LR100',
                    'M10,800 TSTART LR10 SPR10 ABS100-20-3 SPR10 LR100',
                ]
            }
        ],
        "SIGNALS": [
            // OUT KLEMENTOWICE
            {
                signalName: 'L7_1308',
                signalPos: { x: '30', y: '790' },
                trainPos: { x: '45', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1309N',
                signalPos: { x: '30', y: '810' },
                trainPos: { x: '45', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L7_1320N',
                signalPos: { x: '150', y: '790' },
                trainPos: { x: '135', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1321',
                signalPos: { x: '150', y: '810' },
                trainPos: { x: '135', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1318',
                signalPos: { x: '150', y: '790' },
                trainPos: { x: '165', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1319N',
                signalPos: { x: '150', y: '810' },
                trainPos: { x: '165', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1330N',
                signalPos: { x: '270', y: '790' },
                trainPos: { x: '255', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
//                withW22: true,
            },
            {
                signalName: 'L7_1331',
                signalPos: { x: '270', y: '810' },
                trainPos: { x: '255', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
//                withW22: true,
            },
            {
                signalName: 'L7_1328',
                signalPos: { x: '270', y: '790' },
                trainPos: { x: '285', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1329N',
                signalPos: { x: '270', y: '810' },
                trainPos: { x: '285', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1338',
                signalPos: { x: '380', y: '790' },
                trainPos: { x: '395', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1339N',
                signalPos: { x: '380', y: '810' },
                trainPos: { x: '395', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '1318', pos: { x: 90, y: 790 } },
                    { text: '1311', pos: { x: 90, y: 810 } },
                    { text: '1328', pos: { x: 210, y: 790 } },
                    { text: '1321', pos: { x: 210, y: 810 } },
                    { text: '1338', pos: { x: 330, y: 790 } },
                    { text: '1331a', pos: { x: 330, y: 810 } },
                    { text: '1342', pos: { x: 440, y: 790 } },
                    { text: '1331b', pos: { x: 440, y: 810 } },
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
                    'M500,790 LR100 SPR10 LR55 SPR10 LR100 SPR10 LR15',
                    // T1
                    'M500,810 LR100 SPR10 LR55 SPR10 LR100 SPR10 LR15',
                    // SW1/2 - SW3/4
                    'M625,810 SWUP20 LR15 SWDN20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE - 1
            {
                signalName: '1734_Kl_A',
                signalPos: { x: '500', y: '790' },
                trainPos: { x: '485', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1734_Kl_B',
                signalPos: { x: '500', y: '810' },
                trainPos: { x: '485', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS LEFT SIDE - 2
            {
                signalName: '1734_Kl_E',
                signalPos: { x: '610', y: '790' },
                trainPos: { x: '595', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1734_Kl_F',
                signalPos: { x: '610', y: '810' },
                trainPos: { x: '595', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '1734_Kl_H',
                signalPos: { x: '665', y: '790' },
                trainPos: { x: '680', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1734_Kl_G',
                signalPos: { x: '665', y: '810' },
                trainPos: { x: '680', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '1734_Kl_J',
                signalPos: { x: '785', y: '790' },
                trainPos: { x: '770', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1734_Kl_K',
                signalPos: { x: '785', y: '810' },
                trainPos: { x: '770', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '1734_Kl_M',
                signalPos: { x: '800', y: '790' },
                trainPos: { x: '815', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1734_Kl_L',
                signalPos: { x: '800', y: '810' },
                trainPos: { x: '815', y: '810' },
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
                    pos: { x: 645, y: 730 },
                    posFlipped: { x: 645, y: 855 }
                },
                platforms: [
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 680, y: 775 } },
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 710, y: 815 } },
                ],
                trackLabels: [
                    { text: '2a', pos: { x: 550, y: 790 } },
                    { text: '1a', pos: { x: 550, y: 810 } },
                    { text: '2', pos: { x: 725, y: 790 } },
                    { text: '1', pos: { x: 725, y: 810 } },
                ]
            },
        ]
    },
    "KLEMENTOWICE_NALECZOW": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M810,790 ABS100-20-6 SPR10 LR100',
                    'M810,810 ABS100-20-6 SPR10 LR100',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'L7_1374N',
                signalPos: { x: '920', y: '790' },
                trainPos: { x: '905', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1375',
                signalPos: { x: '920', y: '810' },
                trainPos: { x: '905', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1376',
                signalPos: { x: '920', y: '790' },
                trainPos: { x: '935', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1377N',
                signalPos: { x: '920', y: '810' },
                trainPos: { x: '935', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1388N',
                signalPos: { x: '1040', y: '790' },
                trainPos: { x: '1025', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1387',
                signalPos: { x: '1040', y: '810' },
                trainPos: { x: '1025', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1386',
                signalPos: { x: '1040', y: '790' },
                trainPos: { x: '1055', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1387N',
                signalPos: { x: '1040', y: '810' },
                trainPos: { x: '1055', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1398N',
                signalPos: { x: '1160', y: '790' },
                trainPos: { x: '1145', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1397',
                signalPos: { x: '1160', y: '810' },
                trainPos: { x: '1145', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1396',
                signalPos: { x: '1160', y: '790' },
                trainPos: { x: '1175', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1395N',
                signalPos: { x: '1160', y: '810' },
                trainPos: { x: '1175', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1406N',
                signalPos: { x: '1280', y: '790' },
                trainPos: { x: '1265', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1407',
                signalPos: { x: '1280', y: '810' },
                trainPos: { x: '1265', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1406',
                signalPos: { x: '1280', y: '790' },
                trainPos: { x: '1295', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1405N',
                signalPos: { x: '1280', y: '810' },
                trainPos: { x: '1295', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1416N',
                signalPos: { x: '1400', y: '790' },
                trainPos: { x: '1385', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1415',
                signalPos: { x: '1400', y: '810' },
                trainPos: { x: '1385', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1414',
                signalPos: { x: '1400', y: '790' },
                trainPos: { x: '1415', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1415N',
                signalPos: { x: '1400', y: '810' },
                trainPos: { x: '1415', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1424',
                signalPos: { x: '1510', y: '790' },
                trainPos: { x: '1525', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1425N',
                signalPos: { x: '1510', y: '810' },
                trainPos: { x: '1525', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Łopatki',
                    pos: { x: 1280, y: 760 },
                    posFlipped: { x: 1280, y: 840 },
                    platforms: [
                        { pos: { x: 1218, y: 775 }, width: 50, height: 10 },
                        { pos: { x: 1292, y: 815 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '1376b', pos: { x: 835, y: 790 } },
                    { text: '1376a', pos: { x: 885, y: 790 } },
                    { text: '1365', pos: { x: 860, y: 810 } },
                    { text: '1386', pos: { x: 980, y: 790 } },
                    { text: '1375a', pos: { x: 955, y: 810 } },
                    { text: 'it1375b', pos: { x: 1005, y: 810 } },
                    { text: '1396b', pos: { x: 1075, y: 790 } },
                    { text: '1396a', pos: { x: 1125, y: 790 } },
                    { text: '1387', pos: { x: 1100, y: 810 } },
                    { text: '1406', pos: { x: 1220, y: 790 } },
                    { text: '1397a', pos: { x: 1195, y: 810 } },
                    { text: '1397b', pos: { x: 1245, y: 810 } },
                    { text: '1414', pos: { x: 1340, y: 790 } },
                    { text: '1407', pos: { x: 1340, y: 810 } },
                    { text: '1424', pos: { x: 1460, y: 790 } },
                    { text: '1415a', pos: { x: 1460, y: 810 } },
                    { text: '1428', pos: { x: 1570, y: 790 } },
                    { text: '1415b', pos: { x: 1570, y: 810 } },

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
                    'M1825,770 SWUP20 LR10 DERAILER LR5 SSL LR2 SPR2 DOT4-2-13 SSR LR5 DERAILER LR10 SWDN20',
                    // Wk14 - T4
                    'M1758,770 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    // T4 RIGHT
                    'M2000,770 LR15 BUFF-R',
                    // T3 LEFT - Wk10
                    'M1728,830 BUFF-L SPR2 DOT4-2-3 SSR LR35 DERAILER LR10',
                    // T3 RIGHT
                    'M1980,830 LR15 BUFF-R',
                    // SW3/4ab - 14k
                    'M1765,830 SWDN20 LR15 SWDN20 LR76 SSL DOT4-2-8 SPR2 BUFF-R',
                    // 2k - 13k
                    'M1730,850 DOT4-2-3 SSR LR110 SSL DOT4-2-8 SPR2 BUFF-R',
                    // SW13/16 - SW17/19
                    'M1825,830 SWDN20 LR15 SWDN20',
                    'M1896,870 SWUP20',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW6/9 - T4 - SW39/40
                    'M1785,810 SWUP20 LR15 SWUP20 LR35 SPR10 LR100 SPR10 LR35 SWDN20 LR35 SWDN20',
                    // TOR 2K - T2 - TOR2S
                    'M1630,790 LR100 SPR10 LR105 SPR10 LR100 SPR10 LR95',
                    // TOR 1K - T1 - TOR1S
                    'M1630,810 LR100 SPR10 LR105 SPR10 LR100 SPR10 LR95',
                    // SW1/2 - T3 - SW36/38
                    'M1765,790 SWDN20 LR35 SWDN20 LR35 SPR10 LR100 SPR10 LR15 SWUP20 LR35 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE - 1
            {
                signalName: '2791_Na_A',
                signalPos: { x: '1630', y: '790' },
                trainPos: { x: '1615', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_B',
                signalPos: { x: '1630', y: '810' },
                trainPos: { x: '1615', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS LEFT SIDE - 2
            {
                signalName: '2791_Na_D',
                signalPos: { x: '1740', y: '790' },
                trainPos: { x: '1725', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_C',
                signalPos: { x: '1740', y: '810' },
                trainPos: { x: '1725', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '2791_Na_K',
                signalPos: { x: '1845', y: '770' },
                trainPos: { x: '1860', y: '770' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_J',
                signalPos: { x: '1845', y: '790' },
                trainPos: { x: '1860', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_H',
                signalPos: { x: '1845', y: '810' },
                trainPos: { x: '1860', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_G',
                signalPos: { x: '1845', y: '830' },
                trainPos: { x: '1860', y: '830' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '2791_Na_L',
                signalPos: { x: '1965', y: '770' },
                trainPos: { x: '1950', y: '770' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_M',
                signalPos: { x: '1965', y: '790' },
                trainPos: { x: '1950', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_N',
                signalPos: { x: '1965', y: '810' },
                trainPos: { x: '1950', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_O',
                signalPos: { x: '1965', y: '830' },
                trainPos: { x: '1950', y: '830' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '2791_Na_R',
                signalPos: { x: '2060', y: '790' },
                trainPos: { x: '2075', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2791_Na_P',
                signalPos: { x: '2060', y: '810' },
                trainPos: { x: '2075', y: '810' },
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
                    pos: { x: 1900, y: 710 },
                    posFlipped: { x: 1900, y: 900 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 1765, y: 740 },
                    rotation: 180,
                },
                platforms: [
                    { label: 'Peron II', width: 90, height: 10, pos: { x: 1860, y: 795 } },
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 1890, y: 835 } },
                ],
                trackLabels: [
                    { text: '2a', pos: { x: 1680, y: 790 } },
                    { text: '1a', pos: { x: 1680, y: 810 } },
                    { text: '6', pos: { x: 1905, y: 750 } },
                    { text: '4', pos: { x: 1905, y: 770 } },
                    { text: '2', pos: { x: 1905, y: 790 } },
                    { text: '1', pos: { x: 1905, y: 810 } },
                    { text: '3', pos: { x: 1905, y: 830 } },
                ]
            },
        ]
    },
    "NALECZOW_SADURKI_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT NALECZOW
                    'M2070,790 LR100 SPR10 ABS100-20-2 SPR10 LR10 TEND',
                    'M2070,810 LR100 SPR10 ABS100-20-2 SPR10 LR10 TEND',
                ]
            }
        ],
        "SIGNALS": [
            // OUT NALECZOW
            {
                signalName: 'L7_1468N',
                signalPos: { x: '2180', y: '790' },
                trainPos: { x: '2165', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1467',
                signalPos: { x: '2180', y: '810' },
                trainPos: { x: '2165', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1476N',
                signalPos: { x: '2290', y: '790' },
                trainPos: { x: '2275', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1477',
                signalPos: { x: '2290', y: '810' },
                trainPos: { x: '2275', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1476',
                signalPos: { x: '2290', y: '790' },
                trainPos: { x: '2305', y: '790' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1475N',
                signalPos: { x: '2290', y: '810' },
                trainPos: { x: '2305', y: '810' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1486N',
                signalPos: { x: '2410', y: '790' },
                trainPos: { x: '2395', y: '790' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1487',
                signalPos: { x: '2410', y: '810' },
                trainPos: { x: '2395', y: '810' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    {text: '1476b', pos: {x: 2120, y: 790}},
                    {text: '1453', pos: {x: 2120, y: 810}},
                    {text: '1476a', pos: {x: 2230, y: 790}},
                    {text: '1467', pos: {x: 2230, y: 810}},
                    {text: '1484', pos: {x: 2350, y: 790}},
                    {text: '1477', pos: {x: 2350, y: 810}},
                ]
            }
        ]
    },


    "NALECZOW_SADURKI_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT SADURKI
                    'M10,970 TSTART LR10 SPR10 LR100 SPR20 LR100 SPR10 LR100',
                    'M10,990 TSTART LR10 SPR10 LR100 SPR20 LR100 SPR10 LR100',
                ]
            }
        ],
        "SIGNALS": [
            // OUT SADURKI
            {
                signalName: 'L7_1484',
                signalPos: { x: '30', y: '980' },
                trainPos: { x: '45', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1485N',
                signalPos: { x: '30', y: '1000' },
                trainPos: { x: '45', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1496N',
                signalPos: { x: '150', y: '980' },
                trainPos: { x: '135', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1495',
                signalPos: { x: '150', y: '1000' },
                trainPos: { x: '135', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1494',
                signalPos: { x: '150', y: '980' },
                trainPos: { x: '165', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1493N',
                signalPos: { x: '150', y: '1000' },
                trainPos: { x: '165', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1502',
                signalPos: { x: '260', y: '980' },
                trainPos: { x: '275', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1501N',
                signalPos: { x: '260', y: '1000' },
                trainPos: { x: '275', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Czesławice',
                    pos: {x: 90, y: 950},
                    posFlipped: {x: 90, y: 1030},
                    platforms: [
                        {pos: {x: 65, y: 965}, width: 50, height: 10},
                        {pos: {x: 65, y: 1005}, width: 50, height: 10}
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    {text: '1494', pos: {x: 90, y: 980}},
                    {text: '1487', pos: {x: 90, y: 1000}},
                    {text: '1502', pos: {x: 210, y: 980}},
                    {text: '1495a', pos: {x: 210, y: 1000}},
                    {text: '1506', pos: {x: 320, y: 980}},
                    {text: '1495b', pos: {x: 320, y: 1000}},
                ]
            }
        ]
    },
    "3770_Sa_SADURKI": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // SW3 - Wk1 - SW11/12
                    'M435,960 SWUP20 LR10 DERAILER LR5 SSL DOT4-2-5 SSR LR15 SWDN20',
                    // 13k
                    'M525,940 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T4 LEFT
                    'M385,960 BUFF-L LR15',
                    // T4 RIGHT
                    'M590,960 LR15 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW1/2 - T4 - SW15/16 - SW17/18
                    'M395,980 SWUP20 LR15 SPR10 LR120 SPR10 LR35 SWDN20 LR15 SWDN20',
                    // TOR 2N - T2 - TOR 2M
                    'M380,980 LR35 SPR10 LR120 SPR10 LR75',
                    // TOR 1N - T1 - TOR 1M
                    'M380,1000 LR35 SPR10 LR120 SPR10 LR75',
                    // SW13/14
                    'M575,1000 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '3770_Sa_A',
                signalPos: { x: '380', y: '980' },
                trainPos: { x: '365', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3770_Sa_B',
                signalPos: { x: '380', y: '1000' },
                trainPos: { x: '365', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '3770_Sa_D4',
                signalPos: { x: '415', y: '960' },
                trainPos: { x: '430', y: '960' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3770_Sa_D2',
                signalPos: { x: '415', y: '980' },
                trainPos: { x: '430', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3770_Sa_D1',
                signalPos: { x: '415', y: '1000' },
                trainPos: { x: '430', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '3770_Sa_H4',
                signalPos: { x: '555', y: '960' },
                trainPos: { x: '540', y: '960' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3770_Sa_H2',
                signalPos: { x: '555', y: '980' },
                trainPos: { x: '540', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3770_Sa_H1',
                signalPos: { x: '555', y: '1000' },
                trainPos: { x: '540', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '3770_Sa_S',
                signalPos: { x: '630', y: '980' },
                trainPos: { x: '645', y: '980' },
                trainPosDistance: [
                    { distanceToSignal: 1000, x: 755, y: 980 },
                    { distanceToSignal: 500, x: 645, y: 980 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3770_Sa_R',
                signalPos: { x: '630', y: '1000' },
                trainPos: { x: '645', y: '1000' },
                trainPosDistance: [
                    { distanceToSignal: 1000, x: 755, y: 1000 },
                    { distanceToSignal: 500, x: 645, y: 1000 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Sadurki',
                    prefix: 'Sa',
                    lcsControlledBy: 'Nałęczów',
                    pos: { x: 495, y: 895 },
                    posFlipped: { x: 495, y: 1055 }
                },
                platforms: [
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 450, y: 965 } },
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 450, y: 1005 } },
                ],
                trackLabels: [
                    { text: '8', pos: { x: 485, y: 940 } },
                    { text: '4', pos: { x: 485, y: 960 } },
                    { text: '2', pos: { x: 485, y: 980 } },
                    { text: '1', pos: { x: 485, y: 1000 } },
                ]
            },
        ]
    },
    "SADURKI_MOTYCZ": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M640,980 LR100 SPR10 ABS100-20-9',
                    'M640,1000 LR100 SPR10 ABS100-20-9',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'L7_1542N',
                signalPos: { x: '750', y: '980' },
                trainPos: { x: '735', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1541',
                signalPos: { x: '750', y: '1000' },
                trainPos: { x: '735', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1550N',
                signalPos: { x: '860', y: '980' },
                trainPos: { x: '845', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1551',
                signalPos: { x: '860', y: '1000' },
                trainPos: { x: '845', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1550',
                signalPos: { x: '860', y: '980' },
                trainPos: { x: '875', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1549N',
                signalPos: { x: '860', y: '1000' },
                trainPos: { x: '875', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1560N',
                signalPos: { x: '980', y: '980' },
                trainPos: { x: '965', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1559',
                signalPos: { x: '980', y: '1000' },
                trainPos: { x: '965', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1558',
                signalPos: { x: '980', y: '980' },
                trainPos: { x: '995', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1559N',
                signalPos: { x: '980', y: '1000' },
                trainPos: { x: '995', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1570N',
                signalPos: { x: '1100', y: '980' },
                trainPos: { x: '1085', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1569',
                signalPos: { x: '1100', y: '1000' },
                trainPos: { x: '1085', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1568',
                signalPos: { x: '1100', y: '980' },
                trainPos: { x: '1115', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1569N',
                signalPos: { x: '1100', y: '1000' },
                trainPos: { x: '1115', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1580N',
                signalPos: { x: '1220', y: '980' },
                trainPos: { x: '1205', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1579',
                signalPos: { x: '1220', y: '1000' },
                trainPos: { x: '1205', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1578',
                signalPos: { x: '1220', y: '980' },
                trainPos: { x: '1235', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1577N',
                signalPos: { x: '1220', y: '1000' },
                trainPos: { x: '1235', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1590N',
                signalPos: { x: '1340', y: '980' },
                trainPos: { x: '1325', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
//                withW22: true,
            },
            {
                signalName: 'L7_1589',
                signalPos: { x: '1340', y: '1000' },
                trainPos: { x: '1325', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
//                withW22: true,
            },
            {
                signalName: 'L7_1588',
                signalPos: { x: '1340', y: '980' },
                trainPos: { x: '1355', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1587N',
                signalPos: { x: '1340', y: '1000' },
                trainPos: { x: '1355', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1598N',
                signalPos: { x: '1460', y: '980' },
                trainPos: { x: '1445', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1599',
                signalPos: { x: '1460', y: '1000' },
                trainPos: { x: '1445', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1596',
                signalPos: { x: '1460', y: '980' },
                trainPos: { x: '1475', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1597N',
                signalPos: { x: '1460', y: '1000' },
                trainPos: { x: '1475', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1608N',
                signalPos: { x: '1580', y: '980' },
                trainPos: { x: '1565', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1609',
                signalPos: { x: '1580', y: '1000' },
                trainPos: { x: '1565', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1606',
                signalPos: { x: '1580', y: '980' },
                trainPos: { x: '1595', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1607N',
                signalPos: { x: '1580', y: '1000' },
                trainPos: { x: '1595', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1618N',
                signalPos: { x: '1700', y: '980' },
                trainPos: { x: '1685', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1617',
                signalPos: { x: '1700', y: '1000' },
                trainPos: { x: '1685', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1616',
                signalPos: { x: '1700', y: '980' },
                trainPos: { x: '1715', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1615N',
                signalPos: { x: '1700', y: '1000' },
                trainPos: { x: '1715', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Miłocin Lubelski',
                    pos: {x: 800, y: 950},
                    posFlipped: {x: 800, y: 1030},
                    platforms: [
                        {pos: {x: 775, y: 965}, width: 50, height: 10},
                        {pos: {x: 775, y: 1005}, width: 50, height: 10}
                    ]
                }
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Motycz Leśny',
                    pos: {x: 1505, y: 950},
                    posFlipped: {x: 1505, y: 1030},
                    platforms: [
                        {pos: {x: 1480, y: 965}, width: 50, height: 10},
                        {pos: {x: 1480, y: 1005}, width: 50, height: 10}
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    {text: '1548a', pos: {x: 690, y: 980}},
                    {text: '1531', pos: {x: 690, y: 1000}},
                    {text: '1548b', pos: {x: 800, y: 980}},
                    {text: '1541', pos: {x: 800, y: 1000}},
                    {text: '1558', pos: {x: 920, y: 980}},
                    {text: '1551', pos: {x: 920, y: 1000}},
                    {text: '1568', pos: {x: 1040, y: 980}},
                    {text: '1559', pos: {x: 1040, y: 1000}},
                    {text: '1578', pos: {x: 1160, y: 980}},
                    {text: '1569', pos: {x: 1160, y: 1000}},
                    {text: '1588', pos: {x: 1280, y: 980}},
                    {text: '1579', pos: {x: 1280, y: 1000}},
                    {text: '1596', pos: {x: 1400, y: 980}},
                    {text: '1589', pos: {x: 1400, y: 1000}},
                    {text: '1606', pos: {x: 1520, y: 980}},
                    {text: '1599', pos: {x: 1520, y: 1000}},
                    {text: '1616', pos: {x: 1640, y: 980}},
                    {text: '1609', pos: {x: 1640, y: 1000}},
                    {text: '1630', pos: {x: 1760, y: 980}},
                    {text: '1617', pos: {x: 1760, y: 1000}},
                ]
            }
        ]
    },
    "2732_Mo_MOTYCZ": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // SW9 - Wk10
                    'M1970,960 SWUP20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T4 LEFT
                    'M1865,960 BUFF-L LR15',
                    // T4 RIGHT - Wk22
                    'M2030,960 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T3 LEFT
                    'M1865,1020 BUFF-L LR15',
                    // T3 RIGHT
                    'M2030,1020 LR15 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW1/2 - SW3/4 - T4 - SW18/19
                    'M1835,980 SWDN20 LR15 SWUP20 LR15 SWUP20 LR15 SPR10 LR100 SPR10 LR15 SWDN20 LR15 SWDN20 LR15 SWUP20',
                    // TOR 2S - T2 - TOR 2L
                    'M1820,980 LR75 SPR10 LR100 SPR10 LR75',
                    // TOR 1S - T1 - TOR 1L
                    'M1820,1000 LR75 SPR10 LR100 SPR10 LR75',
                    // SW6/8 T3 - SW13/14
                    'M1875,1000 SWDN20 LR15 SPR10 LR100 SPR10 LR15 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '2732_Mo_A',
                signalPos: { x: '1820', y: '980' },
                trainPos: { x: '1805', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2732_Mo_B',
                signalPos: { x: '1820', y: '1000' },
                trainPos: { x: '1805', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '2732_Mo_H',
                signalPos: { x: '1895', y: '960' },
                trainPos: { x: '1910', y: '960' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2732_Mo_G',
                signalPos: { x: '1895', y: '980' },
                trainPos: { x: '1910', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2732_Mo_F',
                signalPos: { x: '1895', y: '1000' },
                trainPos: { x: '1910', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2732_Mo_E',
                signalPos: { x: '1895', y: '1020' },
                trainPos: { x: '1910', y: '1020' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '2732_Mo_J',
                signalPos: { x: '2015', y: '960' },
                trainPos: { x: '2000', y: '960' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2732_Mo_K',
                signalPos: { x: '2015', y: '980' },
                trainPos: { x: '2000', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2732_Mo_L',
                signalPos: { x: '2015', y: '1000' },
                trainPos: { x: '2000', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2732_Mo_M',
                signalPos: { x: '2015', y: '1020' },
                trainPos: { x: '2000', y: '1020' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '2732_Mo_R',
                signalPos: { x: '2090', y: '980' },
                trainPos: { x: '2105', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2732_Mo_P',
                signalPos: { x: '2090', y: '1000' },
                trainPos: { x: '2105', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Motycz',
                    prefix: 'Mo',
                    pos: { x: 1955, y: 910 },
                    posFlipped: { x: 1955, y: 1060 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 1835, y: 930 },
                    rotation: 180,
                },
                platforms: [
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 1907, y: 945 } },
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 1920, y: 985 } },
                ],
                trackLabels: [
                    { text: '4a', pos: { x: 1930, y: 960 } },
                    { text: '4b', pos: { x: 1985, y: 960 } },
                    { text: '2', pos: { x: 1955, y: 980 } },
                    { text: '1', pos: { x: 1955, y: 1000 } },
                    { text: '3', pos: { x: 1955, y: 1020 } },
                ]
            },
        ]
    },

    "MOTYCZ_LUBLINRURY": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT MOTYCZ
                    'M2100,980 ABS100-20-3 SPR10 LR10 TEND',
                    'M2100,1000 ABS100-20-3 SPR10 LR10 TEND',
                    // OUT LUBLINRURY
                    'M10,1150 TSTART LR10 SPR10 LR100 SPR20 ABS100-10-2',
                    'M10,1170 TSTART LR10 SPR10 LR100 SPR20 ABS100-10-2',
                ]
            }
        ],
        "SIGNALS": [
            // OUT MOTYCZ
            {
                signalName: 'L7_1666N',
                signalPos: { x: '2210', y: '980' },
                trainPos: { x: '2195', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1667',
                signalPos: { x: '2210', y: '1000' },
                trainPos: { x: '2195', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1664',
                signalPos: { x: '2210', y: '980' },
                trainPos: { x: '2225', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1665N',
                signalPos: { x: '2210', y: '1000' },
                trainPos: { x: '2225', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L7_1676N',
                signalPos: { x: '2330', y: '980' },
                trainPos: { x: '2315', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1675',
                signalPos: { x: '2330', y: '1000' },
                trainPos: { x: '2315', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1674',
                signalPos: { x: '2330', y: '980' },
                trainPos: { x: '2345', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
//                withW22: true,
            },
            {
                signalName: 'L7_1673N',
                signalPos: { x: '2330', y: '1000' },
                trainPos: { x: '2345', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
//                withW22: true,
            },
            {
                signalName: 'L7_1688N',
                signalPos: { x: '2450', y: '980' },
                trainPos: { x: '2435', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1687',
                signalPos: { x: '2450', y: '1000' },
                trainPos: { x: '2435', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            // OUT LUBLINRURY
            {
                signalName: 'L7_1686',
                signalPos: { x: '30', y: '1160' },
                trainPos: { x: '45', y: '1160' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
//                withW22: true,
            },
            {
                signalName: 'L7_1685N',
                signalPos: { x: '30', y: '1180' },
                trainPos: { x: '45', y: '1180' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
//                withW22: true,
            },
            {
                signalName: 'L7_1696N',
                signalPos: { x: '150', y: '1160' },
                trainPos: { x: '135', y: '1160' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1697',
                signalPos: { x: '150', y: '1180' },
                trainPos: { x: '135', y: '1180' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1694',
                signalPos: { x: '150', y: '1160' },
                trainPos: { x: '165', y: '1160' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1695N',
                signalPos: { x: '150', y: '1180' },
                trainPos: { x: '165', y: '1180' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L7_1704',
                signalPos: { x: '260', y: '1160' },
                trainPos: { x: '275', y: '1160' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
//                withW22: true,
            },
            {
                signalName: 'L7_1705N',
                signalPos: { x: '260', y: '1180' },
                trainPos: { x: '275', y: '1180' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
//                withW22: true,
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Stasin Polny',
                    pos: {x: 2370, y: 950},
                    posFlipped: {x: 2370, y: 1030},
                    platforms: [
                        {pos: {x: 2345, y: 965}, width: 50, height: 10},
                        {pos: {x: 2345, y: 1005}, width: 50, height: 10}
                    ]
                }
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Lublin Zachodni',
                    pos: {x: 230, y: 1130},
                    posFlipped: {x: 230, y: 1210},
                    platforms: [
                        {pos: {x: 205, y: 1165}, width: 50, height: 10},
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    {text: '1664', pos: {x: 2150, y: 980}},
                    {text: '1653', pos: {x: 2150, y: 1000}},
                    {text: '1674', pos: {x: 2270, y: 980}},
                    {text: '1667', pos: {x: 2270, y: 1000}},
                    {text: '1686', pos: {x: 2390, y: 980}},
                    {text: '1675', pos: {x: 2390, y: 1000}},
                    {text: '1694', pos: {x: 90, y: 1160}},
                    {text: '1687', pos: {x: 90, y: 1180}},
                    {text: '1704', pos: {x: 210, y: 1160}},
                    {text: '1697a', pos: {x: 210, y: 1180}},
                    {text: '1708', pos: {x: 320, y: 1160}},
                    {text: '1697b', pos: {x: 320, y: 1180}},
                ]
            }
        ]
    },

    "2310_LR_LUBLINRURY": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M405,1200 BUFF-L LR15',
                    'M405,1260 BUFF-L LR15',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 2M - TOR 2R
                    'M380,1160 LR60',
                    // TOR 1M - TOR 2M
                    'M380,1180 LR60',
                    // TOR 1Z - TOR 3R
                    'M380,1280 LR60',
                    // TOR 2Z - TOR 4L
                    'M380,1300 LR60',
                    // SW1/2 - SIGNAL K
                    'M395,1160 SWDN20 LR15 SWDN20 LR20 SPR10 LR100 UTLD60 LL100',
                    // SW13/14 - SW12/13
                    'M395,1300 SWUP20 LR15 SWUP20 LR20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '2310_LR_A',
                signalPos: { x: '380', y: '1160' },
                trainPos: { x: '365', y: '1160' },
                // peron 730m
                trainPosDistance: [
                    { distanceToSignal: 730, x: 255, y: 1160 },
                    { distanceToSignal: 100, x: 365, y: 1160 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_LR_B',
                signalPos: { x: '380', y: '1180' },
                trainPos: { x: '365', y: '1180' },
                // peron 730m
                trainPosDistance: [
                    { distanceToSignal: 730, x: 255, y: 1180 },
                    { distanceToSignal: 100, x: 365, y: 1180 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_LR_R',
                signalPos: { x: '380', y: '1280' },
                trainPos: { x: '365', y: '1280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_LR_S',
                signalPos: { x: '380', y: '1300' },
                trainPos: { x: '365', y: '1300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '2310_LR_G',
                signalPos: { x: '440', y: '1160' },
                trainPos: { x: '455', y: '1160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_LR_F',
                signalPos: { x: '440', y: '1180' },
                trainPos: { x: '455', y: '1180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_LR_E',
                signalPos: { x: '440', y: '1200' },
                trainPos: { x: '455', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_LR_K',
                signalPos: { x: '440', y: '1260' },
                trainPos: { x: '455', y: '1260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_LR_M',
                signalPos: { x: '440', y: '1280' },
                trainPos: { x: '455', y: '1280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_LR_L',
                signalPos: { x: '440', y: '1300' },
                trainPos: { x: '455', y: '1300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Lublin Rury',
                    prefix: 'LR',
                    lcsControlledBy: 'Lublin Główny',
                    pos: { x: 410, y: 1115 },
                    posFlipped: { x: 410, y: 1345 }
                },
                trackLabels: [
                    { text: '3r', pos: { x: 500, y: 1200 } },
                ]
            },
        ]
    },
    "LUBLINRURY_LUBLINZEMBORZYCE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M275,1280 DOT5-5-10',
                    'M275,1300 DOT5-5-10',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: '2329_LZ_B',
                invisibleSignal: true,
                signalPos: { x: '260', y: '1280' },
                trainPos: { x: '275', y: '1280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2329_LZ_A',
                invisibleSignal: true,
                signalPos: { x: '260', y: '1300' },
                trainPos: { x: '275', y: '1300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": []
    },
    "LUBLINRURY_LUBLINGLOWNY": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M450,1160 LR100',
                    'M450,1180 LR100',
                    'M450,1280 LR100',
                    'M450,1300 LR100',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '2R', pos: { x: 500, y: 1160 } },
                    { text: '1R', pos: { x: 500, y: 1180 } },
                    { text: '3R', pos: { x: 500, y: 1280 } },
                    { text: '4R', pos: { x: 500, y: 1300 } },
                ]
            },
        ]
    },
    "2310_Lb_LUBLINGLOWNY": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // Wk23 - SW17
                    // 'M740,1080 DOT5-2-10 DERAILER LR5 SWDN40',
                    // 'M740,1090 DOT5-2-8 SWDN30',
                    // 'M740,1100 DOT5-2-6 SWDN20',
                    // 'M740,1110 DOT5-2-4 SWDN10',
                    // Wk18 - SW15ab
                    // 'M740,1120 DOT5-2-10 DERAILER LR20 UTLD20',
                    // 'M740,1070 DOT5-2-6 SWDN10',
                    // 'M740,1060 DOT5-2-12',
                    // 'M793,1060 SWDN20',
                    // T4 LEFT
                    'M755,1140 BUFF-L LR70',
                    // SW7/9
                    'M780,1140 SWDN20',
                    // SW29 - T10 - SW75
                    'M890,1120 SWUP20 LR165 SWDN20',
                    // SW22 - Wk31 - T8 - Wk74 - SW88
                    'M855,1140 SWUP20 LR10 DERAILER LR200 DERAILER LR10 SWDN20',
                    // SW41/44cd
                    'M1020,1260 BUFF-L LR25 DOT5-2-4',
                    'M1040,1260 SWDN20',
                    // SW46ab/49cd
                    'M1080,1300 SWDN20',
                    // SW56ab - Wk63
                    'M1135,1300 SWDN60 LR10 DERAILER LR5 SSL DOT4-2-3',
                    // Wk55 - SW86cd
                    'M1060,1320 DOT5-2-3 SPR2 LR19 DERAILER LR5 SWUP20',
                    // SW91cd
                    'M1115,1090 LD5 SPD2 LD5 SPD2 LD5 SPD2 LD5 SPD2 LD17 LINE1117,1140',
                    // SW99/104 - T59
                    'M1190,1220 SWDN40 LR10 SSL DOT5-2-3',
                    'M1175,1260 DOT5-2-3',
                    // SW128 - Wk111
                    'M1460,1340 UTRD20 LR10 DERAILER LR5 SSL DOT5-2-3',
                    // Wk59 - T99 - Wk130
                    'M1180,1280 LR10 DERAILER LR5 SSL DOT4-2-3',
                    // Wk77 - SW78cd
                    'M1010,1240 DOT4-2-3 SSR LR5 DERAILER LR10 SWUP20',

                    'M1420,1280 DOT5-2-3 SSR LR10',

                    // T13 LEFT
                    'M810,1240 BUFF-L LR15',
                    // T54 RIGHT
                    'M1455,1140 LR15 BUFF-R',
                    // T111 RIGHT
                    'M1605,1340 LR15 BUFF-R',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TRACKS

                    // SW12/15cd - T4 - T82
                    'M820,1160 SWUP20 LR80 SPR10 LR100 SPR10 LR195 SPR10 LR90 DERAILER',
                    // T54 - SW135/138
                    'M1330,1140 DERAILER LR90 SPR10 LR15 SWDN20',
                    // TOR 2L - T2 - T52 - TOR 2P
                    'M560,1160 LR140 SPR10 LR5 SPR10 LR180 SPR10 LR100 SPR10 LR195 SPR10 LR200 SPR10 LR170',
                    // TOR 1L - T1 - T51 - TOR 1P
                    'M560,1180 LR140 SPR10 LR5 SPR10 LR180 SPR10 LR100 SPR10 LR195 SPR10 LR200 SPR10 LR170',
                    // TOR 3L - T3 - T53 - SW137 - SW139/143
                    'M560,1280 LR15 SWUP80 LR120 SPR10 LR5 SPR10 LR180 SPR10 LR100 SPR10 LR195 SPR10 LR200 SPR10 LR15 SWUP20 LR35 SWUP20',
                    // TOR 4L - T5 - T55 - TOR 2T
                    'M560,1300 LR35 SWUP80 LR100 SPR10 LR5 SPR10 LR180 SPR10 LR100 SPR10 LR195 SPR10 LR200 SPR10 LR35 SWDN40 LR130',
                    // SW91ab - SW102 - T57 - SW131
                    'M1200,1220 SWDN20 LR15 SPR10 LR200 SPR10 LR15 SWUP20',
                    // SW9ab/11cd - T11 - SW57/61 - T103 - SW125
                    'M800,1160 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SWDN60 LR40 SPR10 LR100 SPR10 LR155 SWDN20 LR15 SWDN20 LR15 SPR10 LR140 SPR10 LR15 SWUP20',
                    // SW8/10cd - T13 - T101 - TOR 1T
                    'M780,1180 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SWDN60 LR60 SPR10 LR100 SPR10 LR195 SPR10 LR140 SPR10 LR75 SWUP20 LR150',
                    // SW58 - T105 - SW129
                    'M1165,1300 SWDN40 LR50 SPR10 LR140 SPR10 LR30 SWUP40',
                    // SW60 - T107 - T111 - SW141 - SW 151/154
                    'M1200,1340 SWDN20 LR15 SPR10 LR140 SPR10 LR60 SWUP20 LR30 SPR10 LR100 SPR10 LR10 UTLU20 LL85 UTRU40 LR15 SWUP20 LR12 SWUP80 LR32 SWUP20',


                    // SWITCHES

                    // SW3/6
                    'M740,1180 SWUP20',
                    // SW2/5
                    'M750,1200 SWUP20',
                    // SW1/4
                    'M760,1220 SWUP20',
                    // SW20/21
                    'M875,1300 SWUP20',
                    // SW44ab/46cd - SW48/50
                    'M1060,1280 SWDN20 LR35 SWUP20',
                    // SW71/72cd - SW16ab/79 - SW96ab/98
                    'M1040,1220 SWUP20 LR10 SWUP20 LR10 SWUP20 LR10 SWUP20 LR50',
                    // SW78ab/89cd - SW89ab/92
                    'M1085,1220 SWUP20 LR10 SWUP20',
                    // SW91ab/93cd - SW96ab/98
                    'M1130,1140 SWDN20 LR10 SWDN20 LR10 SWDN20 LR10 SWDN20',
                    // SW95/97
                    'M1180,1180 SWUP20',
                    // SW126/132
                    'M1425,1360 SWUP60',
                    // SW134ab/136 - SW140/142
                    'M1490,1280 SWUP20 LR15 SWUP80',
                    // SW144/146 - SW153/155
                    'M1535,1160 SWDN20 LR30 SWDN80 LR15 SWDN20',
                    // SW301/302
                    'M595,1200 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE - 1
            {
                signalName: '2310_Lb_A',
                signalPos: { x: '560', y: '1160' },
                trainPos: { x: '545', y: '1160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_B',
                signalPos: { x: '560', y: '1180' },
                trainPos: { x: '545', y: '1180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_C',
                signalPos: { x: '560', y: '1280' },
                trainPos: { x: '545', y: '1280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_D',
                signalPos: { x: '560', y: '1300' },
                trainPos: { x: '545', y: '1300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS LEFT SIDE - 2
            {
                signalName: '2310_Lb_E2',
                signalPos: { x: '710', y: '1160' },
                trainPos: { x: '695', y: '1160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_E1',
                signalPos: { x: '710', y: '1180' },
                trainPos: { x: '695', y: '1180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_E3',
                signalPos: { x: '710', y: '1200' },
                trainPos: { x: '695', y: '1200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_E5',
                signalPos: { x: '710', y: '1220' },
                trainPos: { x: '695', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS LEFT SIDE
            {
                signalName: '2310_Lb_F2',
                signalPos: { x: '715', y: '1160' },
                trainPos: { x: '730', y: '1160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_F1',
                signalPos: { x: '715', y: '1180' },
                trainPos: { x: '730', y: '1180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_F3',
                signalPos: { x: '715', y: '1200' },
                trainPos: { x: '730', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_F5',
                signalPos: { x: '715', y: '1220' },
                trainPos: { x: '730', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '2310_Lb_G4',
                signalPos: { x: '905', y: '1140' },
                trainPos: { x: '920', y: '1140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_G2',
                signalPos: { x: '905', y: '1160' },
                trainPos: { x: '920', y: '1160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_G1',
                signalPos: { x: '905', y: '1180' },
                trainPos: { x: '920', y: '1180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_G3',
                signalPos: { x: '905', y: '1200' },
                trainPos: { x: '920', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_G5',
                signalPos: { x: '905', y: '1220' },
                trainPos: { x: '920', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_G11',
                signalPos: { x: '905', y: '1280' },
                trainPos: { x: '920', y: '1280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_G13',
                signalPos: { x: '905', y: '1300' },
                trainPos: { x: '920', y: '1300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS MIDDLE
            {
                signalName: '2310_Lb_L4',
                signalPos: { x: '1025', y: '1140' },
                trainPos: { x: '1010', y: '1140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_L2',
                signalPos: { x: '1025', y: '1160' },
                trainPos: { x: '1010', y: '1160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_L1',
                signalPos: { x: '1025', y: '1180' },
                trainPos: { x: '1010', y: '1180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_L3',
                signalPos: { x: '1025', y: '1200' },
                trainPos: { x: '1010', y: '1200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_L5',
                signalPos: { x: '1025', y: '1220' },
                trainPos: { x: '1010', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_H11',
                signalPos: { x: '1025', y: '1280' },
                trainPos: { x: '1010', y: '1280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_H13',
                signalPos: { x: '1025', y: '1300' },
                trainPos: { x: '1010', y: '1300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS PERON TO THE LEFT
            {
                signalName: '2310_Lb_N82',
                signalPos: { x: '1220', y: '1140' },
                trainPos: { x: '1235', y: '1140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_N52',
                signalPos: { x: '1220', y: '1160' },
                trainPos: { x: '1235', y: '1160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_N51',
                signalPos: { x: '1220', y: '1180' },
                trainPos: { x: '1235', y: '1180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_N53',
                signalPos: { x: '1220', y: '1200' },
                trainPos: { x: '1235', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_N55',
                signalPos: { x: '1220', y: '1220' },
                trainPos: { x: '1235', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_N57',
                signalPos: { x: '1220', y: '1240' },
                trainPos: { x: '1235', y: '1240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_J101',
                signalPos: { x: '1220', y: '1300' },
                trainPos: { x: '1235', y: '1300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_J103',
                signalPos: { x: '1220', y: '1320' },
                trainPos: { x: '1235', y: '1320' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_J105',
                signalPos: { x: '1220', y: '1340' },
                trainPos: { x: '1235', y: '1340' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_J107',
                signalPos: { x: '1220', y: '1360' },
                trainPos: { x: '1235', y: '1360' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            // PERON MIDDLE SIGNALS
            {
                signalName: '2310_Lb_Z82',
                invisibleSignal: true,
                signalPos: { x: '1330', y: '1140' },
                trainPos: { x: '1315', y: '1140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_Z54',
                invisibleSignal: true,
                signalPos: { x: '1330', y: '1140' },
                trainPos: { x: '1345', y: '1140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS PERON TO THE RIGHT
            {
                signalName: '2310_Lb_S82',
                signalPos: { x: '1440', y: '1140' },
                trainPos: { x: '1425', y: '1140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_S52',
                signalPos: { x: '1440', y: '1160' },
                trainPos: { x: '1425', y: '1160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_S51',
                signalPos: { x: '1440', y: '1180' },
                trainPos: { x: '1425', y: '1180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_S53',
                signalPos: { x: '1440', y: '1200' },
                trainPos: { x: '1425', y: '1200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_S55',
                signalPos: { x: '1440', y: '1220' },
                trainPos: { x: '1425', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_S57',
                signalPos: { x: '1440', y: '1240' },
                trainPos: { x: '1425', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_S101',
                signalPos: { x: '1380', y: '1300' },
                trainPos: { x: '1365', y: '1300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_S103',
                signalPos: { x: '1380', y: '1320' },
                trainPos: { x: '1365', y: '1320' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_S105',
                signalPos: { x: '1380', y: '1340' },
                trainPos: { x: '1365', y: '1340' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_S107',
                signalPos: { x: '1380', y: '1360' },
                trainPos: { x: '1365', y: '1360' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            // T111 SIGNALS
            {
                signalName: '2310_Lb_J111',
                signalPos: { x: '1475', y: '1340' },
                trainPos: { x: '1490', y: '1340' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_S111',
                signalPos: { x: '1595', y: '1340' },
                trainPos: { x: '1580', y: '1340' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '2310_Lb_Y',
                signalPos: { x: '1610', y: '1160' },
                trainPos: { x: '1625', y: '1160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_X',
                signalPos: { x: '1610', y: '1180' },
                trainPos: { x: '1625', y: '1180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_W',
                signalPos: { x: '1610', y: '1260' },
                trainPos: { x: '1625', y: '1260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2310_Lb_U',
                signalPos: { x: '1610', y: '1280' },
                trainPos: { x: '1625', y: '1280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Lublin Główny',
                    prefix: 'Lb',
                    pos: { x: 1140, y: 1060 },
                    posFlipped: { x: 1140, y: 1400 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 1530, y: 1350 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron I', width: 180, height: 10, pos: { x: 1240, y: 1145 } },
                    { label: 'Peron II', width: 160, height: 10, pos: { x: 1250, y: 1185 } },
                    { label: 'Peron III', width: 120, height: 10, pos: { x: 1270, y: 1225 } },
                ],
                trackLabels: [
                    { text: '2a', pos: { x: 650, y: 1160 } },
                    { text: '1a', pos: { x: 650, y: 1180 } },
                    { text: '3a', pos: { x: 650, y: 1200 } },
                    { text: '5a', pos: { x: 650, y: 1220 } },

                    { text: '10', pos: { x: 965, y: 1100 } },
                    { text: '8', pos: { x: 965, y: 1120 } },
                    { text: '4', pos: { x: 965, y: 1140 } },
                    { text: '2', pos: { x: 965, y: 1160 } },
                    { text: '1', pos: { x: 965, y: 1180 } },
                    { text: '3', pos: { x: 965, y: 1200 } },
                    { text: '5', pos: { x: 965, y: 1220 } },
                    { text: '11', pos: { x: 965, y: 1280 } },
                    { text: '13', pos: { x: 965, y: 1300 } },


                    { text: '82', pos: { x: 1275, y: 1140 } },
                    { text: '54', pos: { x: 1385, y: 1140 } },
                    { text: '52', pos: { x: 1330, y: 1160 } },
                    { text: '51', pos: { x: 1330, y: 1180 } },
                    { text: '53', pos: { x: 1330, y: 1200 } },
                    { text: '55', pos: { x: 1330, y: 1220 } },
                    { text: '57', pos: { x: 1330, y: 1240 } },
                    // { text: '59', pos: { x: 1330, y: 1260 } },
                    // { text: '99', pos: { x: 1300, y: 1280 } },
                    { text: '101', pos: { x: 1300, y: 1300 } },
                    { text: '103', pos: { x: 1300, y: 1320 } },
                    { text: '105', pos: { x: 1300, y: 1340 } },
                    { text: '107a', pos: { x: 1300, y: 1360 } },

                    { text: '111b', pos: { x: 1535, y: 1340 } },
                ]
            },
        ]
    },
    "LUBLINGLOWNY_LUBLINTATARY": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1620,1260 DOT5-5-10',
                    'M1620,1280 DOT5-5-10',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: '2323_LTA_B',
                invisibleSignal: true,
                signalPos: { x: '1730', y: '1260' },
                trainPos: { x: '1715', y: '1260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2323_LTA_A',
                invisibleSignal: true,
                signalPos: { x: '1730', y: '1280' },
                trainPos: { x: '1715', y: '1280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": []
    },
    "LUBLINGLOWNY_LUBLINPOLNOCNY": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1620,1160 LR100',
                    'M1620,1180 LR100',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "2317_LPn_LUBLINPOLNOCNY": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1755,1140 BUFF-L LR15',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW11/12 - SW13/15 - TOR 1Z
                    'M1745,1180 SWUP20 LR15 SWUP20 LR35',
                    // TOR 2L - TOR 2A
                    'M1730,1160 LR75',
                    // TOR 1L - TOR 1W
                    'M1730,1180 LR75',

                    // SW14/16
                    'M1785,1160 SWDN20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '2317_LPn_A',
                signalPos: { x: '1730', y: '1160' },
                trainPos: { x: '1715', y: '1160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2317_LPn_B',
                signalPos: { x: '1730', y: '1180' },
                trainPos: { x: '1715', y: '1180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '2317_LPn_E',
                signalPos: { x: '1805', y: '1140' },
                trainPos: { x: '1820', y: '1140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2317_LPn_D',
                signalPos: { x: '1805', y: '1160' },
                trainPos: { x: '1820', y: '1160' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4150 m
                    { distanceToSignal: 2500, x: 1925, y: 1160 },
                    { distanceToSignal: 500, x: 1820, y: 1160 },
                ],
                trainPosDistance2: {
                    totalDistance: 4080,
                    lines: [
                        { startX: 1970, endX: 1820, y: 1160 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2317_LPn_C',
                signalPos: { x: '1805', y: '1180' },
                trainPos: { x: '1820', y: '1180' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4150 m
                    { distanceToSignal: 2500, x: 1925, y: 1180 },
                    { distanceToSignal: 500, x: 1820, y: 1180 },
                ],
                trainPosDistance2: {
                    totalDistance: 4080,
                    lines: [
                        { startX: 1970, endX: 1820, y: 1180 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Lublin Północny',
                    prefix: 'LPn',
                    lcsControlledBy: 'Adampol',
                    pos: { x: 1755, y: 1090 },
                    posFlipped: { x: 1755, y: 1225 }
                },
                platforms: [
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 1660, y: 1145 } },
                    { label: 'Peron III', width: 60, height: 10, pos: { x: 1660, y: 1185 } },
                ],
            },
        ]
    },
    "LUBLINPOLNOCNY_ZADEBIE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1815,1140 DOT5-5-10',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: '3523_Zd_C',
                invisibleSignal: true,
                signalPos: { x: '1925', y: '1140' },
                trainPos: { x: '1910', y: '1140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": []
    },
    "LUBLINPOLNOCNY_ADAMPOL": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1815,1160 LR205',
                    'M1815,1180 LR205',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "ZADEBIE_ADAMPOL": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1925,1200 DOT5-5-10',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: '3523_Zd_C',
                invisibleSignal: true,
                signalPos: { x: '1910', y: '1200' },
                trainPos: { x: '1925', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": []
    },
    "7_Al_ADAMPOL": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 2P - TOR 2S
                    'M2030,1160 LR90',
                    // TOR 1P - TOR 1S
                    'M2030,1180 LR90',
                    // TOR 1Zd - TOR 1J
                    'M2030,1200 LR90',

                    // SW3/4 - SW7/8
                    'M2060,1160 SWDN20 LR15 SWDN20',
                    // SW1/2 - SW10/11
                    'M2045,1200 SWUP20 LR50 SWUP20',

                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '7_Al_A',
                signalPos: { x: '2030', y: '1160' },
                trainPos: { x: '2015', y: '1160' },
                trainPosDistance: [
                    { distanceToSignal: 2500, x: 1910, y: 1160 },
                    { distanceToSignal: 500, x: 2015, y: 1160 },
                ],
                trainPosDistance2: {
                    totalDistance: 4080,
                    lines: [
                        { startX: 1860, endX: 2015, y: 1160 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '7_Al_B',
                signalPos: { x: '2030', y: '1180' },
                trainPos: { x: '2015', y: '1180' },
                trainPosDistance: [
                    { distanceToSignal: 2500, x: 1910, y: 1180 },
                    { distanceToSignal: 500, x: 2015, y: 1180 },
                ],
                trainPosDistance2: {
                    totalDistance: 4080,
                    lines: [
                        { startX: 1860, endX: 2015, y: 1180 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '7_Al_C',
                signalPos: { x: '2030', y: '1200' },
                trainPos: { x: '2015', y: '1200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '7_Al_G',
                signalPos: { x: '2120', y: '1160' },
                trainPos: { x: '2135', y: '1160' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2200 m
                    { distanceToSignal: 1600, x: 35, y: 1500 },
                    { distanceToSignal: 500, x: 2135, y: 1160 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '7_Al_F',
                signalPos: { x: '2120', y: '1180' },
                trainPos: { x: '2135', y: '1180' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2200 m
                    { distanceToSignal: 1600, x: 35, y: 1520 },
                    { distanceToSignal: 500, x: 2135, y: 1180 },
                ],
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '7_Al_E',
                signalPos: { x: '2120', y: '1200' },
                trainPos: { x: '2135', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Adampol',
                    prefix: 'Al',
                    pos: { x: 2078, y: 1100 },
                    posFlipped: { x: 2078, y: 1230 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 2070, y: 1130 },
                    rotation: 180,
                },
            },
        ]
    },
    "ADAMPOL_LUBLINTATARY": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2135,1260 DOT5-5-10 UTLU60 LL100',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: '2324_LTB_W',
                invisibleSignal: true,
                signalPos: { x: '2120', y: '1260' },
                trainPos: { x: '2135', y: '1260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": []
    },
    "ADAMPOL_SWIDNIK_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2130,1160 LR130 TEND',
                    'M2130,1180 LR130 TEND',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },


    "ADAMPOL_SWIDNIK_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M10,1490 TSTART LR10 LR100',
                    'M10,1510 TSTART LR10 LR100',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "LUBLINTATARY_SWIDNIK": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [

                    'M35,1540 DOT5-5-10',
                    'M35,1560 DOT5-5-10',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: '2324_LTB_U',
                invisibleSignal: true,
                signalPos: { x: '20', y: '1540' },
                trainPos: { x: '35', y: '1540' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2324_LTB_T',
                invisibleSignal: true,
                signalPos: { x: '20', y: '1560' },
                trainPos: { x: '35', y: '1560' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": []
    },
    "4400_Sn_SWIDNIK": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // Wk2 - T8 - Wk3
                    'M255,1460 SWUP20 LR10 DERAILER LR5 SSL DOT4-2-16 SSR LR5 DERAILER LR10 SWDN20',
                    // T4 LEFT
                    // 'M185,1480 DOT4-2-3 SSR LR10',
                    // Wk7
                    // 'M495,1540 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',

                    //
                    // NON PLAYBLE TRACKS START FROM PLAYABLE TRACKS
                    // SW3/4cd - T4 - T16
                    'M465,1480 LR195 SWUP80 LR15 SPR10 LR100 SPR10 LR100 DERAILER',
                    // TOR 1T - T5 - SW28ab/29
                    'M535,1500 SWUP20',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW7/8 - T6 - SW21/22
                    'M235,1480 SWUP20 LR35 SPR10 LR115 SPR10 LR35 SWDN20 LR15 SWDN20',
                    // SW3/4cd - T4 - T16
                    'M155,1560 SWUP20 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20 LR55 SPR10 LR115 SPR10 LR55',// LR165 SWUP40 LR15 SPR10 LR100 SPR10 LR100 DERAILER
                    // TOR 2L - T2 - TOR 2R
                    'M140,1500 LR150 SPR10 LR100 SPR10 LR160',
                    // TOR 1L - T1 - TOR 1R
                    'M140,1520 LR150 SPR10 LR100 SPR10 LR160',
                    // TOR 2T - T3 - SW24ab/25
                    'M140,1540 LR150 SPR10 LR135 SPR10 LR15 SWUP20 LR15 SWUP20',
                    // TOR 1T - T5 - SW28ab/29
                    'M140,1560 LR150 SPR10 LR135 SPR10 LR50 SWUP40 LR15 SWUP20', // LR15 SWUP20

                    // SW9/10ab - SW11
                    'M190,1560 SWUP20 LR15 SWUP20',
                    // SW12 - SW14ab/15
                    'M230,1500 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15',
                    // SW31/32
                    'M550,1500 SWDN20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '4400_Sn_A',
                signalPos: { x: '140', y: '1500' },
                trainPos: { x: '125', y: '1500' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2200 m
                    { distanceToSignal: 1600, x: 2225, y: 1160 },
                    { distanceToSignal: 500, x: 125, y: 1500 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_B',
                signalPos: { x: '140', y: '1520' },
                trainPos: { x: '125', y: '1520' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~2200 m
                    { distanceToSignal: 1600, x: 2225, y: 1180 },
                    { distanceToSignal: 500, x: 125, y: 1520 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_C',
                signalPos: { x: '140', y: '1540' },
                trainPos: { x: '125', y: '1540' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_D',
                signalPos: { x: '140', y: '1560' },
                trainPos: { x: '125', y: '1560' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '4400_Sn_K',
                signalPos: { x: '275', y: '1460' },
                trainPos: { x: '290', y: '1460' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_J',
                signalPos: { x: '275', y: '1480' },
                trainPos: { x: '290', y: '1480' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_H',
                signalPos: { x: '290', y: '1500' },
                trainPos: { x: '305', y: '1500' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_G',
                signalPos: { x: '290', y: '1520' },
                trainPos: { x: '305', y: '1520' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_F',
                signalPos: { x: '290', y: '1540' },
                trainPos: { x: '305', y: '1540' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_E',
                signalPos: { x: '290', y: '1560' },
                trainPos: { x: '305', y: '1560' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '4400_Sn_N',
                signalPos: { x: '410', y: '1460' },
                trainPos: { x: '395', y: '1460' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_O',
                signalPos: { x: '410', y: '1480' },
                trainPos: { x: '395', y: '1480' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_P',
                signalPos: { x: '410', y: '1500' },
                trainPos: { x: '395', y: '1500' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_R',
                signalPos: { x: '410', y: '1520' },
                trainPos: { x: '395', y: '1520' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_S',
                signalPos: { x: '445', y: '1540' },
                trainPos: { x: '430', y: '1540' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_T',
                signalPos: { x: '445', y: '1560' },
                trainPos: { x: '430', y: '1560' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '4400_Sn_W',
                signalPos: { x: '570', y: '1500' },
                trainPos: { x: '585', y: '1500' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4800 m PERON ~1300 m
                    { distanceToSignal: 3000, x: 825, y: 1500 },
                    { distanceToSignal: 1300, x: 685, y: 1500 },
                    { distanceToSignal: 500, x: 585, y: 1500 },
                ],
                trainPosDistance2: {
                    totalDistance: 4800,
                    lines: [
                        { startX: 870, endX: 585, y: 1500 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_U',
                signalPos: { x: '570', y: '1520' },
                trainPos: { x: '585', y: '1520' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4800 m  PERON ~1300 m
                    { distanceToSignal: 3000, x: 825, y: 1520 },
                    { distanceToSignal: 1300, x: 685, y: 1520 },
                    { distanceToSignal: 500, x: 585, y: 1520 },
                ],
                trainPosDistance2: {
                    totalDistance: 4800,
                    lines: [
                        { startX: 870, endX: 585, y: 1520 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            // Świdnik Port Lotniczy SIGNAL
            {
                signalName: '4400_Sn_Z',
                signalPos: { x: '680', y: '1400' },
                trainPos: { x: '695', y: '1400' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_L',
                signalPos: { x: '790', y: '1400' },
                trainPos: { x: '805', y: '1400' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4400_Sn_M',
                signalPos: { x: '910', y: '1400' },
                trainPos: { x: '895', y: '1400' },
                invisibleSignal: true,
                trainPosDistance: [
                    // PERON ~2200m
                    { distanceToSignal: 2200, x: 645, y: 1480 },
                    { distanceToSignal: 1800, x: 785, y: 1400 },
                    { distanceToSignal: 500, x: 895, y: 1400 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Świdnik',
                    prefix: 'Sn',
                    pos: { x: 345, y: 1400 },
                    posFlipped: { x: 345, y: 1600 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 510, y: 1530 },
                    rotation: 0,
                },
                trackLabels: [
                    { text: '8', pos: { x: 342.5, y: 1440 } },
                    { text: '6', pos: { x: 342.5, y: 1460 } },
                    { text: '4', pos: { x: 342.5, y: 1480 } },
                    { text: '2', pos: { x: 350, y: 1500 } },
                    { text: '1', pos: { x: 350, y: 1520 } },
                    { text: '3', pos: { x: 367.5, y: 1540 } },
                    { text: '5', pos: { x: 367.5, y: 1560 } },
                ]
            },
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Świdnik Port Lotniczy',
                    prefix: 'Sn',
                    lcsControlledBy: 'Świdnik',
                    pos: { x: 820, y: 1345 },
                    posFlipped: { x: 820, y: 1445 }
                },
                platforms: [
                    { label: '', width: 60, height: 10, pos: { x: 820, y: 1385 } },
                    { label: '', width: 60, height: 10, pos: { x: 820, y: 1405 } },
                ]
            },
        ]
    },
    "SWIDNIK_MINKOWICE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M580,1500 LR340',
                    'M580,1520 LR340',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Świdnik Miasto',
                    pos: { x: 605, y: 1470 },
                    posFlipped: { x: 605, y: 1550 },
                    platforms: [
                        { pos: { x: 580, y: 1485 }, width: 50, height: 10 },
                        { pos: { x: 580, y: 1505 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Świdnik Wschód',
                    pos: { x: 730, y: 1470 },
                    posFlipped: { x: 730, y: 1550 },
                    platforms: [
                        { pos: { x: 705, y: 1485 }, width: 50, height: 10 },
                        { pos: { x: 705, y: 1525 }, width: 50, height: 10 }
                    ]
                }
            },
        ]
    },
    "2660_Mn_MINKOWICE": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // Wk11
                    'M1065,1460 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10 SWDN20'
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW1/2 - T4 - T14/15
                    'M945,1520 SWUP20 LR15 SWUP20 LR15 SPR10 LR100 SPR10 LR35 SWDN20 LR15 SWDN20',
                    // TOR 2S - T2 - TOR 2J
                    'M930,1500 LR55 SPR10 LR100 SPR10 LR75',
                    // TOR 1S - T1 - TOR 1J
                    'M930,1520 LR55 SPR10 LR100 SPR10 LR75',
                    // SW4 - T3 - SW16
                    'M965,1520 SWDN20 LR15 SPR10 LR100 SPR10 LR35 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '2660_Mn_A',
                signalPos: { x: '930', y: '1500' },
                trainPos: { x: '915', y: '1500' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4800 m PERON ~2700 m
                    { distanceToSignal: 3400, x: 675, y: 1500 },
                    { distanceToSignal: 2000, x: 775, y: 1500 },
                    { distanceToSignal: 500, x: 915, y: 1500 },
                ],
                trainPosDistance2: {
                    totalDistance: 4800,
                    lines: [
                        { startX: 625, endX: 915, y: 1500 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2660_Mn_B',
                signalPos: { x: '930', y: '1520' },
                trainPos: { x: '915', y: '1520' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~4800 m PERON ~2700 m
                    { distanceToSignal: 3400, x: 675, y: 1520 },
                    { distanceToSignal: 2000, x: 775, y: 1520 },
                    { distanceToSignal: 500, x: 915, y: 1520 },
                ],
                trainPosDistance2: {
                    totalDistance: 4800,
                    lines: [
                        { startX: 625, endX: 915, y: 1520 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '2660_Mn_F4',
                signalPos: { x: '985', y: '1480' },
                trainPos: { x: '1000', y: '1480' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2660_Mn_F2',
                signalPos: { x: '985', y: '1500' },
                trainPos: { x: '1000', y: '1500' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2660_Mn_F1',
                signalPos: { x: '985', y: '1520' },
                trainPos: { x: '1000', y: '1520' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2660_Mn_F3',
                signalPos: { x: '985', y: '1540' },
                trainPos: { x: '1000', y: '1540' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '2660_Mn_R4',
                signalPos: { x: '1105', y: '1480' },
                trainPos: { x: '1090', y: '1480' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2660_Mn_R2',
                signalPos: { x: '1105', y: '1500' },
                trainPos: { x: '1090', y: '1500' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2660_Mn_R1',
                signalPos: { x: '1105', y: '1520' },
                trainPos: { x: '1090', y: '1520' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '2660_Mn_R3',
                signalPos: { x: '1105', y: '1540' },
                trainPos: { x: '1090', y: '1540' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '2660_Mn_W',
                signalPos: { x: '1180', y: '1500' },
                trainPos: { x: '1195', y: '1500' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~9000 m PO1 ~4700 m PO2 ~600 m
                    { distanceToSignal: 5000, x: 1595, y: 1500 },
                    { distanceToSignal: 3800, x: 1440, y: 1500 },
                    { distanceToSignal: 2200, x: 1320, y: 1500 },
                    { distanceToSignal: 500, x: 1195, y: 1500 },
                ],
                trainPosDistance2: {
                    totalDistance: 9800,
                    lines: [
                        { startX: 1640, endX: 1195, y: 1500 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '2660_Mn_U',
                signalPos: { x: '1180', y: '1520' },
                trainPos: { x: '1195', y: '1520' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~9000 m PO1 ~4700 m PO2 ~600 m
                    { distanceToSignal: 5000, x: 1595, y: 1520 },
                    { distanceToSignal: 3800, x: 1440, y: 1520 },
                    { distanceToSignal: 2200, x: 1320, y: 1520 },
                    { distanceToSignal: 500, x: 1195, y: 1520 },
                ],
                trainPosDistance2: {
                    totalDistance: 9800,
                    lines: [
                        { startX: 1640, endX: 1195, y: 1520 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Minkowice',
                    prefix: 'Mn',
                    pos: { x: 1055, y: 1425 },
                    posFlipped: { x: 1055, y: 1585 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 1152, y: 1473 },
                    rotation: 180,
                },
                platforms: [
                    { label: 'Peron I', width: 35, height: 10, pos: { x: 1005, y: 1465 } },
                    { label: 'Peron II', width: 80, height: 10, pos: { x: 1005, y: 1505 } },
                ],
                trackLabels: [
                    { text: '4', pos: { x: 1045, y: 1480 } },
                    { text: '2', pos: { x: 1045, y: 1500 } },
                    { text: '1', pos: { x: 1045, y: 1520 } },
                    { text: '3', pos: { x: 1045, y: 1540 } },
                ]
            },
        ]
    },
    "MINKOWICE_JASZCZOW": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1190,1500 LR500',
                    'M1190,1520 LR500',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Podzamcze',
                    pos: { x: 1235, y: 1470 },
                    posFlipped: { x: 1235, y: 1550 },
                    platforms: [
                        { pos: { x: 1210, y: 1485 }, width: 50, height: 10 },
                        { pos: { x: 1210, y: 1525 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Dominów',
                    pos: { x: 1490, y: 1470 },
                    posFlipped: { x: 1490, y: 1550 },
                    platforms: [
                        { pos: { x: 1465, y: 1485 }, width: 50, height: 10 },
                        { pos: { x: 1465, y: 1525 }, width: 50, height: 10 }
                    ]
                }
            },
        ]
    },
    "1459_Jw_JASZCZOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // Wk2 - T6
                    'M1730,1460 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    // Wk1 - T3
                    'M1710,1560 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    // T8 - Wk5
                    'M2080,1440 SWUP20 LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    'M2050,1440 LR10 DERAILER LR20 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T6 - Wk6
                    'M2070,1460 LR5 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',

                    'M2325,1420 LR15 BUFF-R',

                    // SW18 - Wk20 - T15 - Wk21 - SW22
                    'M1815,1660 SWDN20 LR10 DERAILER LR5 SSL SPR2.5 DOT5-5-8 SPR2.5 SSR LR5 DERAILER LR10 SWUP20',

                    //
                    // NON PLAYABLE TRACKS START FROM PLAYABLE TRACKS

                    // SW8 - T9 - SW29
                    'M2030,1600 LR20 SWUP40',
                    // SW3/5 - T3 - TOR 1Z
                    'M2010,1560 LR160 SWUP120 LR15 SPR10 LR100 SPR10 LR35',// LR160 SWUP120 LR15 SPR10 LR100 SPR10 LR35
                    // SW24/30 - SW39
                    'M2070,1520 SWDN40',
                    // SW1/2 - T4 - SW52
                    'M2110,1480 LR40 SWUP60 LR35 SPR10 LR100 SPR10 LR15 SWDN20',
                    // SW14 - T5 - SW43
                    'M2130,1500 SWUP20',


                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW15 - T10 - SW25cd
                    'M1815,1440 SWUP20 LR15 SPR10 LR160 SPR10 LR15 SWDN20',
                    // SW13 - T8 - SW31
                    'M1795,1460 SWUP20 LR35 SPR10 LR160 SPR10 LR35 SWDN20',
                    // SW7/11 - T6 - SW44
                    'M1775,1480 SWUP20 LR55 SPR10 LR160 SPR10 LR55 SWDN20 LR35 SWDN20 LR35 SWDN20',
                    // SW1/2 - T4 - SW52
                    'M1715,1520 SWUP20 LR35 SWUP20 LR40 SPR10 LR195 SPR10 LR95', // LR40 SWUP60 LR35 SPR10 LR100 SPR10 LR15 SWDN20
                    // TOR 2M - T2 - TOR 2T
                    'M1700,1500 LR100 SPR10 LR155 SPR10 LR190 SPR15 LR10',
                    // TOR 1M - T1 - TOR 1T
                    'M1700,1520 LR80 SWDN20 LR15 SPR10 LR155 SPR10 LR15 SWUP20 LR170 SPR15 LR10',
                    // SW3/5 - T3 - TOR 1Z
                    'M1735,1500 SWDN20 LR15 SWDN40 LR75 SPR10 LR100 SPR10 LR55',// LR160 SWUP120 LR15 SPR10 LR100 SPR10 LR35
                    // SW14 - T5 - SW43
                    'M1815,1560 SWDN20 LR15 SPR10 LR100 SPR10 LR35 SWUP20 LR15 SWUP20 LR35 SWUP20 LR35 SWUP20 LR35',// SWUP20
                    // SW10 - T7 - SW21
                    'M1795,1560 SWDN40 LR35 SPR10 LR100 SPR10 LR15 SWUP20',
                    // SW8 - T9 - SW29
                    'M1775,1560 SWDN60 LR55 SPR10 LR100 SPR10 LR35 SWUP20 LR35', // LR20 SWUP40
                    // SW12 - T11 - SW19
                    'M1815,1620 SWDN20 LR15 SPR10 LR100 SPR10 LR15 SWUP20',
                    // SW9 - T13 - SW28
                    'M1795,1620 SWDN40 LR35 SPR10 LR100 SPR10 LR55 SWUP60 LR15 SWUP60',
                    // SW24/30 - SW39
                    'M2030,1500 SWDN20 LR35', // SWDN40
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '1459_Jw_A',
                signalPos: { x: '1700', y: '1500' },
                trainPos: { x: '1685', y: '1500' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~9000 m PO2 ~3700 m
                    { distanceToSignal: 5000, x: 1285, y: 1500 },
                    { distanceToSignal: 4000, x: 1410, y: 1500 },
                    { distanceToSignal: 2700, x: 1530, y: 1500 },
                    { distanceToSignal: 500, x: 1685, y: 1500 },
                ],
                trainPosDistance2: {
                    totalDistance: 9800,
                    lines: [
                        { startX: 1235, endX: 1685, y: 1500 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_B',
                signalPos: { x: '1700', y: '1520' },
                trainPos: { x: '1685', y: '1520' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~9000 m PO2 ~3700 m
                    { distanceToSignal: 5000, x: 1285, y: 1520 },
                    { distanceToSignal: 4000, x: 1410, y: 1520 },
                    { distanceToSignal: 2700, x: 1530, y: 1520 },
                    { distanceToSignal: 500, x: 1685, y: 1520 },
                ],
                trainPosDistance2: {
                    totalDistance: 9800,
                    lines: [
                        { startX: 1235, endX: 1685, y: 1520 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '1459_Jw_C10',
                signalPos: { x: '1835', y: '1420' },
                trainPos: { x: '1850', y: '1420' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_C8',
                signalPos: { x: '1835', y: '1440' },
                trainPos: { x: '1850', y: '1440' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_C6',
                signalPos: { x: '1835', y: '1460' },
                trainPos: { x: '1850', y: '1460' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_C4',
                signalPos: { x: '1800', y: '1480' },
                trainPos: { x: '1815', y: '1480' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_C2',
                signalPos: { x: '1800', y: '1500' },
                trainPos: { x: '1815', y: '1500' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_C1',
                signalPos: { x: '1800', y: '1540' },
                trainPos: { x: '1815', y: '1540' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_C3',
                signalPos: { x: '1835', y: '1560' },
                trainPos: { x: '1850', y: '1560' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_C5',
                signalPos: { x: '1835', y: '1580' },
                trainPos: { x: '1850', y: '1580' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_C7',
                signalPos: { x: '1835', y: '1600' },
                trainPos: { x: '1850', y: '1600' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_C9',
                signalPos: { x: '1835', y: '1620' },
                trainPos: { x: '1850', y: '1620' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_C11',
                signalPos: { x: '1835', y: '1640' },
                trainPos: { x: '1850', y: '1640' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_C13',
                signalPos: { x: '1835', y: '1660' },
                trainPos: { x: '1850', y: '1660' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '1459_Jw_D10',
                signalPos: { x: '2015', y: '1420' },
                trainPos: { x: '2000', y: '1420' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_D8',
                signalPos: { x: '2015', y: '1440' },
                trainPos: { x: '2000', y: '1440' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_D6',
                signalPos: { x: '2015', y: '1460' },
                trainPos: { x: '2000', y: '1460' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_D4',
                signalPos: { x: '2015', y: '1480' },
                trainPos: { x: '2000', y: '1480' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_D2',
                signalPos: { x: '1975', y: '1500' },
                trainPos: { x: '1960', y: '1500' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_D1',
                signalPos: { x: '1975', y: '1540' },
                trainPos: { x: '1960', y: '1540' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_D3',
                signalPos: { x: '1955', y: '1560' },
                trainPos: { x: '1940', y: '1560' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_D5',
                signalPos: { x: '1955', y: '1580' },
                trainPos: { x: '1940', y: '1580' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_D7',
                signalPos: { x: '1955', y: '1600' },
                trainPos: { x: '1940', y: '1600' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_D9',
                signalPos: { x: '1955', y: '1620' },
                trainPos: { x: '1940', y: '1620' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_D11',
                signalPos: { x: '1955', y: '1640' },
                trainPos: { x: '1940', y: '1640' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_D13',
                signalPos: { x: '1955', y: '1660' },
                trainPos: { x: '1940', y: '1660' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ SIGNALS RIGHT
            {
                signalName: '1459_Jw_H',
                signalPos: { x: '2190', y: '1420' },
                trainPos: { x: '2205', y: '1420' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_E',
                signalPos: { x: '2190', y: '1440' },
                trainPos: { x: '2205', y: '1440' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_D7 (2)', // 1459_Jw_L4
                signalPos: { x: '2310', y: '1420' },
                trainPos: { x: '2295', y: '1420' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_L3',
                signalPos: { x: '2310', y: '1440' },
                trainPos: { x: '2295', y: '1440' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '1459_Jw_M',
                signalPos: { x: '2345', y: '1440' },
                trainPos: { x: '2360', y: '1440' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_G',
                signalPos: { x: '2190', y: '1500' },
                trainPos: { x: '2205', y: '1500' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m PO2 ~4200 m
                    { distanceToSignal: 5000, x: 25, y: 1770 },
                    { distanceToSignal: 3500, x: 2430, y: 1500 },
                    { distanceToSignal: 500, x: 2205, y: 1500 },
                ],
                trainPosDistance2: {
                    totalDistance: 8900,
                    lines: [
                        { startX: 80, endX: 25, y: 1770 },
                        { startX: 1435, endX: 2205, y: 1500 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '1459_Jw_F',
                signalPos: { x: '2190', y: '1520' },
                trainPos: { x: '2205', y: '1520' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m PO2 ~4200 m
                    { distanceToSignal: 5000, x: 25, y: 1790 },
                    { distanceToSignal: 3500, x: 2430, y: 1520 },
                    { distanceToSignal: 500, x: 2205, y: 1520 },
                ],
                trainPosDistance2: {
                    totalDistance: 8900,
                    lines: [
                        { startX: 80, endX: 25, y: 1790 },
                        { startX: 1435, endX: 2205, y: 1520 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Jaszczów',
                    prefix: 'Jw',
                    pos: { x: 1925, y: 1380 },
                    posFlipped: { x: 1925, y: 1720 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 2062, y: 1568 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron I', width: 130, height: 30, pos: { x: 1822.5, y: 1505 } },
                ],
                trackLabels: [
                    { text: '10', pos: { x: 1925, y: 1420 } },
                    { text: '8', pos: { x: 1925, y: 1440 } },
                    { text: '6', pos: { x: 1925, y: 1460 } },
                    { text: '4', pos: { x: 1907.5, y: 1480 } },
                    { text: '2', pos: { x: 1887.5, y: 1500 } },
                    { text: '1', pos: { x: 1887.5, y: 1540 } },
                    { text: '3', pos: { x: 1895, y: 1560 } },
                    { text: '5', pos: { x: 1895, y: 1580 } },
                    { text: '7', pos: { x: 1895, y: 1600 } },
                    { text: '9', pos: { x: 1895, y: 1620 } },
                    { text: '11', pos: { x: 1895, y: 1640 } },
                    { text: '13', pos: { x: 1895, y: 1660 } },
                    { text: '15', pos: { x: 1895, y: 1680 } },

                    { text: '4c', pos: { x: 2250, y: 1420 } },
                    { text: '3d', pos: { x: 2250, y: 1440 } },
                ]
            },
        ]
    },
    "JASZCZOW_LWBOGDANKA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M2355,1440 DOT5-5-10',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "JASZCZOW_TRAWNIKI_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT JASZCZOW
                    'M2200,1500 LR340 TEND',
                    'M2200,1520 LR340 TEND',

                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Biskupice',
                    pos: { x: 2465, y: 1470 },
                    posFlipped: { x: 2465, y: 1550 },
                    platforms: [
                        { pos: { x: 2440, y: 1485 }, width: 50, height: 10 },
                        { pos: { x: 2440, y: 1525 }, width: 50, height: 10 }
                    ]
                }
            },
        ]
    },


    "JASZCZOW_TRAWNIKI_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT TRAWNIKI
                    'M10,1760 TSTART LR100',
                    'M10,1780 TSTART LR100',

                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "4551_T_TRAWNIKI": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // Wk7 - T6
                    'M195,1710 BUFF-L LR15',
                    // T8
                    'M205,1730 SWUP20 LR5 DOT5-5-3 SSR LR5 DERAILER LR10 SWDN20',
                    // Wk7 - T6
                    'M140,1730 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    // T5
                    'M205,1810 SWDN20 LR10 DERAILER LR5 SSL SPR2 DOT5-5-8 SPR2 SSR LR5 DERAILER LR10 SWUP20',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW6/7 - T6 - SW21
                    'M185,1750 SWUP20 LR35 SPR10 LR100 SPR10 LR15 SWDN20',
                    // SW1/3 - T4 - SW22
                    'M145,1790 SWUP20 LR15 SWUP20 LR55 SPR10 LR100 SPR10 LR35 SWDN20',
                    // TOR 2J - T2 TOR 2K
                    'M130,1770 LR95 SPR10 LR100 SPR10 LR95',
                    // TOR 1J - T1 TOR 1K
                    'M130,1790 LR95 SPR10 LR100 SPR10 LR95',
                    // SW2 - T3 - SW23/24 - SW25/26
                    'M185,1790 SWDN20 LR35 SPR10 LR100 SPR10 LR35 SWUP20 LR15 SWUP20 LR15 SWDN20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '4551_T_A',
                signalPos: { x: '130', y: '1770' },
                trainPos: { x: '115', y: '1770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m PO2 ~3400 m
                    { distanceToSignal: 5000, x: 2295, y: 1500 },
                    { distanceToSignal: 2700, x: 2495, y: 1500 },
                    { distanceToSignal: 500, x: 115, y: 1770 },
                ],
                trainPosDistance2: {
                    totalDistance: 8900,
                    lines: [
                        { startX: 2245, endX: 2535, y: 1500 },
                        { startX: 100, endX: 115, y: 1770 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4551_T_B',
                signalPos: { x: '130', y: '1790' },
                trainPos: { x: '115', y: '1790' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m PO2 ~3400 m
                    { distanceToSignal: 5000, x: 2295, y: 1520 },
                    { distanceToSignal: 2700, x: 2495, y: 1520 },
                    { distanceToSignal: 500, x: 115, y: 1790 },
                ],
                trainPosDistance2: {
                    totalDistance: 8900,
                    lines: [
                        { startX: 2245, endX: 2535, y: 1520 },
                        { startX: 100, endX: 115, y: 1790 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '4551_T_C6',
                signalPos: { x: '225', y: '1730' },
                trainPos: { x: '240', y: '1730' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4551_T_C4',
                signalPos: { x: '225', y: '1750' },
                trainPos: { x: '240', y: '1750' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4551_T_C2',
                signalPos: { x: '225', y: '1770' },
                trainPos: { x: '240', y: '1770' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4551_T_C1',
                signalPos: { x: '225', y: '1790' },
                trainPos: { x: '240', y: '1790' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4551_T_C3',
                signalPos: { x: '225', y: '1810' },
                trainPos: { x: '240', y: '1810' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '4551_T_K6',
                signalPos: { x: '345', y: '1730' },
                trainPos: { x: '330', y: '1730' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4551_T_K4',
                signalPos: { x: '345', y: '1750' },
                trainPos: { x: '330', y: '1750' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4551_T_K2',
                signalPos: { x: '345', y: '1770' },
                trainPos: { x: '330', y: '1770' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4551_T_K1',
                signalPos: { x: '345', y: '1790' },
                trainPos: { x: '330', y: '1790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '4551_T_K3',
                signalPos: { x: '345', y: '1810' },
                trainPos: { x: '330', y: '1810' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '4551_T_M',
                signalPos: { x: '440', y: '1770' },
                trainPos: { x: '455', y: '1770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m PERON ~4450 m
                    { distanceToSignal: 5000, x: 705, y: 1770 },
                    { distanceToSignal: 4400, x: 600, y: 1770 },
                    { distanceToSignal: 2000, x: 530, y: 1770 },
                    { distanceToSignal: 500, x: 455, y: 1770 },
                ],
                trainPosDistance2: {
                    totalDistance: 7500,
                    lines: [
                        { startX: 750, endX: 455, y: 1770 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '4551_T_L',
                signalPos: { x: '440', y: '1790' },
                trainPos: { x: '455', y: '1790' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m PERON ~4450 m
                    { distanceToSignal: 5000, x: 705, y: 1790 },
                    { distanceToSignal: 4400, x: 600, y: 1790 },
                    { distanceToSignal: 2000, x: 530, y: 1790 },
                    { distanceToSignal: 500, x: 455, y: 1790 },
                ],
                trainPosDistance2: {
                    totalDistance: 7500,
                    lines: [
                        { startX: 750, endX: 455, y: 1790 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Trawniki',
                    prefix: 'T',
                    pos: { x: 285, y: 1670 },
                    posFlipped: { x: 285, y: 1870 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 391, y: 1798 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron I', width: 40, height: 10, pos: { x: 290, y: 1715 } },
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 255, y: 1775 } },
                ],
                trackLabels: [
                    { text: '6a', pos: { x: 255, y: 1730 } },
                    { text: '6b', pos: { x: 310, y: 1730 } },
                    { text: '4', pos: { x: 285, y: 1750 } },
                    { text: '2', pos: { x: 285, y: 1770 } },
                    { text: '1', pos: { x: 285, y: 1790 } },
                    { text: '3', pos: { x: 285, y: 1810 } },
                    { text: '5a', pos: { x: 265, y: 1830 } },
                    { text: '5b', pos: { x: 305, y: 1830 } },
                ]
            },
        ]
    },
    "TRAWNIKI_KANIE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M450,1770 LR600',
                    'M450,1790 LR600',

                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Wólka Kańska',
                    pos: { x: 785, y: 1740 },
                    posFlipped: { x: 815, y: 1820 },
                    platforms: [
                        { pos: { x: 760, y: 1755 }, width: 50, height: 10 },
                        { pos: { x: 760, y: 1795 }, width: 50, height: 10 }
                    ]
                }
            },
        ]
    },
    "5534_Ke_KANIE": {
        "TRACKS": [
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 2T - TOR 2R
                    'M1060,1770 LR60',
                    // TOR 1T - TOR 1R
                    'M1060,1790 LR60',
                    // SW1 - SW4
                    'M1075,1790 SWUP20 LR20 SWDN20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '5534_Ke_A',
                signalPos: { x: '1060', y: '1770' },
                trainPos: { x: '1045', y: '1770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m PERON ~1800 m
                    { distanceToSignal: 5000, x: 795, y: 1770 },
                    { distanceToSignal: 3500, x: 855, y: 1770 },
                    { distanceToSignal: 1700, x: 920, y: 1770 },
                    { distanceToSignal: 500, x: 1045, y: 1770 },
                ],
                trainPosDistance2: {
                    totalDistance: 7500,
                    lines: [
                        { startX: 500, endX: 1045, y: 1770 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '5534_Ke_B',
                signalPos: { x: '1060', y: '1790' },
                trainPos: { x: '1045', y: '1790' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m PERON ~1800 m
                    { distanceToSignal: 5000, x: 795, y: 1790 },
                    { distanceToSignal: 3500, x: 855, y: 1790 },
                    { distanceToSignal: 1800, x: 920, y: 1790 },
                    { distanceToSignal: 500, x: 1045, y: 1790 },
                ],
                trainPosDistance2: {
                    totalDistance: 7500,
                    lines: [
                        { startX: 500, endX: 1045, y: 1790 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '5534_Ke_D',
                signalPos: { x: '1120', y: '1770' },
                trainPos: { x: '1135', y: '1770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m PERON ~3500 m
                    { distanceToSignal: 5000, x: 1535, y: 1770 },
                    { distanceToSignal: 3500, x: 1395, y: 1770 },
                    { distanceToSignal: 2000, x: 1255, y: 1770 },
                    { distanceToSignal: 500, x: 1135, y: 1770 },
                ],
                trainPosDistance2: {
                    totalDistance: 6800,
                    lines: [
                        { startX: 1580, endX: 1135, y: 1770 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '5534_Ke_C',
                signalPos: { x: '1120', y: '1790' },
                trainPos: { x: '1135', y: '1790' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m PERON ~3500 m
                    { distanceToSignal: 5000, x: 1535, y: 1790 },
                    { distanceToSignal: 3500, x: 1395, y: 1790 },
                    { distanceToSignal: 2000, x: 1255, y: 1790 },
                    { distanceToSignal: 500, x: 1135, y: 1790 },
                ],
                trainPosDistance2: {
                    totalDistance: 6800,
                    lines: [
                        { startX: 1580, endX: 1135, y: 1790 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Kanie',
                    prefix: 'Ke',
                    lcsControlledBy: 'Rejowiec',
                    pos: { x: 1085, y: 1720 },
                    posFlipped: { x: 1085, y: 1840 }
                },
                platforms: [
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 985, y: 1775 } },
                ],
            },
        ]
    },
    "KANIE_REJOWIECZACHODNI": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1130,1770 LR500',
                    'M1130,1790 LR500',

                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Zalesie Krasieńskie',
                    pos: { x: 1425, y: 1740 },
                    posFlipped: { x: 1425, y: 1820 },
                    platforms: [
                        { pos: { x: 1400, y: 1755 }, width: 50, height: 10 },
                        { pos: { x: 1400, y: 1795 }, width: 50, height: 10 }
                    ]
                }
            },
        ]
    },
    "3573_RwZ_REJOWIECZACHODNI": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1665,1810 BUFF-L LR15',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 2K - T102b
                    'M1640,1770 LR165',
                    // TOR 1K - T101c
                    'M1640,1790 LR55 SPR10 LR100',
                    // SW101 - T501
                    'M1655,1770 SWDN20 LR15 SWDN20 LR15',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '3573_RwZ_D',
                signalPos: { x: '1640', y: '1770' },
                trainPos: { x: '1625', y: '1770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m PERON ~2000 m
                    { distanceToSignal: 5000, x: 1225, y: 1770 },
                    { distanceToSignal: 3500, x: 1345, y: 1770 },
                    { distanceToSignal: 2000, x: 1455, y: 1770 },
                    { distanceToSignal: 500, x: 1625, y: 1770 },
                ],
                trainPosDistance2: {
                    totalDistance: 6800,
                    lines: [
                        { startX: 1180, endX: 1625, y: 1770 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3573_RwZ_E',
                signalPos: { x: '1640', y: '1790' },
                trainPos: { x: '1625', y: '1790' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m PERON ~2000 m
                    { distanceToSignal: 5000, x: 1225, y: 1790 },
                    { distanceToSignal: 3500, x: 1345, y: 1790 },
                    { distanceToSignal: 2000, x: 1455, y: 1790 },
                    { distanceToSignal: 500, x: 1625, y: 1790 },
                ],
                trainPosDistance2: {
                    totalDistance: 6800,
                    lines: [
                        { startX: 1180, endX: 1625, y: 1790 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '3573_RwZ_H',
                signalPos: { x: '1805', y: '1770' },
                trainPos: { x: '1820', y: '1770' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3573_RwZ_F',
                signalPos: { x: '1695', y: '1790' },
                trainPos: { x: '1710', y: '1790' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3573_RwZ_J',
                signalPos: { x: '1695', y: '1810' },
                trainPos: { x: '1710', y: '1810' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '3573_RwZ_G',
                signalPos: { x: '1815', y: '1790' },
                trainPos: { x: '1800', y: '1790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Rejowiec Zachodni',
                    prefix: 'RwZ',
                    lcsControlledBy: 'Rejowiec',
                    pos: { x: 1730, y: 1730 },
                    posFlipped: { x: 1680, y: 1845 }
                },
                trackLabels: [
                    { text: '101a', pos: { x: 1755, y: 1790 } },
                ]
            },
        ]
    },
    "REJOWIECZACHODNI_REJOWIECPOLUDNIOWY": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1705,1810 LR100 UTLD60 LL100',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '501', pos: { x: 1755, y: 1870 } },
                ]
            },
        ]
    },
    "3573_RwP_REJOWIECPOLUDNIOWY": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1665,1870 BUFF-L LR15',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW201/502
                    'M1675,1890 SWUP20 LR15',
                    // TOR 1S - T201
                    'M1640,1890 LR55',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '3573_RwP_M',
                signalPos: { x: '1640', y: '1890' },
                trainPos: { x: '1625', y: '1890' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '3573_RwP_K',
                signalPos: { x: '1695', y: '1870' },
                trainPos: { x: '1710', y: '1870' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3573_RwP_L',
                signalPos: { x: '1695', y: '1890' },
                trainPos: { x: '1710', y: '1890' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Rejowiec Południowy',
                    prefix: 'RwP',
                    lcsControlledBy: 'Rejowiec',
                    pos: { x: 1670, y: 1835 },
                    posFlipped: { x: 1670, y: 1925 }
                },
            },
        ]
    },
    "HREBENNE_REJOWIECPOLUDNIOWY": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1535,1890 DOT5-5-10',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "REJOWIECZACHODNI_REJOWIEC": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1815,1770 LR105',
                    'M1815,1790 LR105',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '102b', pos: { x: 1867.5, y: 1770 } },
                    { text: '101c', pos: { x: 1867, y: 1790 } },
                ]
            },
        ]
    },
    "REJOWIECPOLUDNIOWY_REJOWIEC": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1705,1890 LR215',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '201', pos: { x: 1812.5, y: 1890 } },
                ]
            },
        ]
    },
    "3568_Rw_REJOWIEC": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // SW10 - T16 - SW21
                    // 'M2030,1750 SWUP100 LR10 SSL DOT4-2-12 SSR LR10',
                    // T14
                    // 'M2140,1670 SWUP20 LR20 SSL DOT4-2-9 SSR LR10 SWDN20',
                    // T12
                    'M2125,1690 SWUP20 LR15 DERAILER LR5 SSL DOT4-2-12 SSR LR5 DERAILER LR15 SWDN20',

                    // SW12 - T7 - SW24
                    'M2065,1830 SWDN20 LR5 DERAILER LR5 SSL DOT5-2-9 SSR LR5 SWUP20',
                    // T7 RIGHT
                    // 'M2175,1850 LR8 SSL DOT5-2-2 SPR2 BUFF-R',
                    // SW15 - T9
                    // 'M2095,1850 SWDN20 LR105 SSL DOT4-2-3',
                    // SW18 - T11 - SW27/26ab
                    // 'M2115,1870 SWDN20 LR55 SWUP20 LR10 SWUP40',
                    // T13
                    // 'M2135,1890 SWDN20 LR20 SWUP20',

                    // T4 LEFT
                    'M2000,1750 BUFF-L SPR2 DOT4-2-3 SSR LR23',
                    // Wk1 - T4
                    'M1985,1730 DOT5-2-3 SSR LR5 DERAILER LR5 SWDN20',
                    // T4 - Wk10
                    'M2360,1750 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T3 - Wk9
                    'M2360,1810 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T10
                    'M2105,1710 SWUP20 LR35 SPR10 LR100 SPR10 LR35 SWDN20',
                    // T8
                    'M2085,1730 SWUP20 LR55 SPR10 LR100 SPR10 LR55 SWDN20',
                    // T6
                    'M2065,1750 SWUP20 LR75 SPR10 LR100 SPR10 LR75 SWDN20',
                    // JTC - T4 - SW42
                    'M1930,1890 LR55 SWUP80 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20 LR95 SPR10 LR100 SPR10 LR95 SWDN20 LR15 SWDN20',
                    // JTA - T2 - TOR 2Z
                    'M1930,1770 LR215 SPR10 LR100 SPR10 LR155',
                    // JTB - T1 - TOR 1Z
                    'M1930,1790 LR215 SPR10 LR100 SPR10 LR155',
                    // SW1/2 - T3 - SW44
                    'M1945,1770 SWDN20 LR15 SWDN20 LR175 SPR10 LR100 SPR10 LR95 SWUP20 LR35 SWUP20',
                    // SW5 - T5 - SW35
                    'M2045,1810 SWDN20 LR95 SPR10 LR100 SPR10 LR75 SWUP20',

                    // SW11/16
                    'M2085,1790 SWDN20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '3568_Rw_A',
                signalPos: { x: '1930', y: '1770' },
                trainPos: { x: '1915', y: '1770' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_B',
                signalPos: { x: '1930', y: '1790' },
                trainPos: { x: '1915', y: '1790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_C',
                signalPos: { x: '1930', y: '1890' },
                trainPos: { x: '1915', y: '1890' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '3568_Rw_M',
                signalPos: { x: '2145', y: '1690' },
                trainPos: { x: '2160', y: '1690' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_L',
                signalPos: { x: '2145', y: '1710' },
                trainPos: { x: '2160', y: '1710' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_K',
                signalPos: { x: '2145', y: '1730' },
                trainPos: { x: '2160', y: '1730' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_J',
                signalPos: { x: '2145', y: '1750' },
                trainPos: { x: '2160', y: '1750' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_H',
                signalPos: { x: '2145', y: '1770' },
                trainPos: { x: '2160', y: '1770' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_G',
                signalPos: { x: '2145', y: '1790' },
                trainPos: { x: '2160', y: '1790' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_F',
                signalPos: { x: '2145', y: '1810' },
                trainPos: { x: '2160', y: '1810' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_E',
                signalPos: { x: '2145', y: '1830' },
                trainPos: { x: '2160', y: '1830' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '3568_Rw_P',
                signalPos: { x: '2265', y: '1690' },
                trainPos: { x: '2250', y: '1690' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_R',
                signalPos: { x: '2265', y: '1710' },
                trainPos: { x: '2250', y: '1710' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_S',
                signalPos: { x: '2265', y: '1730' },
                trainPos: { x: '2250', y: '1730' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_T',
                signalPos: { x: '2265', y: '1750' },
                trainPos: { x: '2250', y: '1750' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_X',
                signalPos: { x: '2265', y: '1770' },
                trainPos: { x: '2250', y: '1770' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_U',
                signalPos: { x: '2265', y: '1790' },
                trainPos: { x: '2250', y: '1790' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_W',
                signalPos: { x: '2265', y: '1810' },
                trainPos: { x: '2250', y: '1810' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_V',
                signalPos: { x: '2265', y: '1830' },
                trainPos: { x: '2250', y: '1830' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '3568_Rw_Z',
                signalPos: { x: '2420', y: '1770' },
                trainPos: { x: '2435', y: '1770' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m
                    { distanceToSignal: 5000, x: 30, y: 2200 },
                    { distanceToSignal: 2800, x: 175, y: 2200 },
                    { distanceToSignal: 500, x: 2435, y: 1770 },
                ],
                trainPosDistance2: {
                    totalDistance: 7900,
                    lines: [
                        { startX: 220, endX: 25, y: 2200 },
                        { startX: 2450, endX: 2435, y: 1770 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3568_Rw_Y',
                signalPos: { x: '2420', y: '1790' },
                trainPos: { x: '2435', y: '1790' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m
                    { distanceToSignal: 5000, x: 30, y: 2220 },
                    { distanceToSignal: 2800, x: 175, y: 2220 },
                    { distanceToSignal: 500, x: 2435, y: 1790 },
                ],
                trainPosDistance2: {
                    totalDistance: 7900,
                    lines: [
                        { startX: 220, endX: 25, y: 2220 },
                        { startX: 2450, endX: 2435, y: 1790 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Rejowiec',
                    prefix: 'Rw',
                    pos: { x: 2205, y: 1630 },
                    posFlipped: { x: 2205, y: 1950 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 2080, y: 1865 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 2190, y: 1775 } },
                    { label: 'Peron I', width: 40, height: 10, pos: { x: 2210, y: 1835 } },
                ],
                trackLabels: [
                    // { text: '16', pos: { x: 2090, y: 1650 } },
                    // { text: '14', pos: { x: 2205, y: 1650 } },
                    { text: '12', pos: { x: 2205, y: 1670 } },
                    { text: '10', pos: { x: 2205, y: 1690 } },
                    { text: '8', pos: { x: 2205, y: 1710 } },
                    { text: '6', pos: { x: 2205, y: 1730 } },
                    { text: '4', pos: { x: 2205, y: 1750 } },
                    { text: '2', pos: { x: 2205, y: 1770 } },
                    { text: '1', pos: { x: 2205, y: 1790 } },
                    { text: '3', pos: { x: 2205, y: 1810 } },
                    { text: '5', pos: { x: 2205, y: 1830 } },
                    { text: '7', pos: { x: 2130, y: 1850 } },
                    // { text: '9', pos: { x: 2150, y: 1870 } },
                    // { text: '11', pos: { x: 2150, y: 1890 } },
                    // { text: '13', pos: { x: 2150, y: 1910 } },
                ]
            },
        ]
    },
    "REJOWIEC_ZAWADOWKA_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    // OUT REJOWIEC
                    'M2430,1770 LR110 TEND',
                    'M2430,1790 LR110 TEND',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },


    "REJOWIEC_ZAWADOWKA_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    //OUT ZAWADOWKA
                    'M10,2190 TSTART LR250',
                    'M10,2210 TSTART LR250',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "5256_Z_ZAWADOWKA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // 1k - T4
                    'M235,2180 BUFF-L SPR2 DOT5-2-5 SSR LR75',
                    // SW1/3cd
                    'M295,2180 SWDN20',
                    // SW7ab - Wk1 - Wk2 - SW10
                    'M370,2180 SWUP40 LR20 DERAILER LR5 SSL DOT4-2-12 SSR LR5 DERAILER LR10 SWDN20',
                    // SW4 - 5k
                    'M322.5,2180 SWUP60 LR82.5 SSL DOT4-2-5',
                    // T4 - 13k
                    'M565,2180 LR10 DERAILER LR5 SSL DOT4-2-5',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW8 - T6 - SW11cd
                    'M390,2180 SWUP20 LR15 SPR10 LR125 SWDN20',
                    // SW5ab/7cd - T4 - CROSS
                    'M350,2200 SWUP20 LR55 SPR10 LR100 SPR10 LR35 SWDN20 LR15 CROSS',
                    // TOR 2R - T2 - TOR 2U
                    'M280,2200 LR130 SPR10 LR100 SPR10 LR90',
                    // TOR 1R - T1 - TOR 1U
                    'M280,2220 LR130 SPR10 LR100 SPR10 LR90',
                    // CROSS LEFT
                    'M315,2200 CROSS',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '5256_Z_A',
                signalPos: { x: '280', y: '2200' },
                trainPos: { x: '265', y: '2200' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m
                    { distanceToSignal: 5000, x: 2525, y: 1770 },
                    { distanceToSignal: 2800, x: 120, y: 2200 },
                    { distanceToSignal: 500, x: 265, y: 2200 },
                ],
                trainPosDistance2: {
                    totalDistance: 7900,
                    lines: [
                        { startX: 2480, endX: 2535, y: 1770 },
                        { startX: 100, endX: 265, y: 2200 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '5256_Z_B',
                signalPos: { x: '280', y: '2220' },
                trainPos: { x: '265', y: '2220' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m
                    { distanceToSignal: 5000, x: 2525, y: 1790 },
                    { distanceToSignal: 2800, x: 120, y: 2220  },
                    { distanceToSignal: 500, x: 265, y: 2220 },
                ],
                trainPosDistance2: {
                    totalDistance: 7900,
                    lines: [
                        { startX: 2480, endX: 2535, y: 1790 },
                        { startX: 100, endX: 265, y: 2220 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '5256_Z_E',
                signalPos: { x: '410', y: '2160' },
                trainPos: { x: '425', y: '2160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '5256_Z_D',
                signalPos: { x: '410', y: '2180' },
                trainPos: { x: '425', y: '2180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '5256_Z_C',
                signalPos: { x: '410', y: '2200' },
                trainPos: { x: '425', y: '2200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '5256_Z_F',
                signalPos: { x: '410', y: '2220' },
                trainPos: { x: '425', y: '2220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '5256_Z_H',
                signalPos: { x: '530', y: '2180' },
                trainPos: { x: '515', y: '2180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '5256_Z_G',
                signalPos: { x: '530', y: '2200' },
                trainPos: { x: '515', y: '2200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '5256_Z_J',
                signalPos: { x: '530', y: '2220' },
                trainPos: { x: '515', y: '2220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '5256_Z_N',
                signalPos: { x: '620', y: '2200' },
                trainPos: { x: '635', y: '2200' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m
                    { distanceToSignal: 5000, x: 895, y: 2200 },
                    { distanceToSignal: 2800, x: 760, y: 2200 },
                    { distanceToSignal: 500, x: 635, y: 2200 },
                ],
                trainPosDistance2: {
                    totalDistance: 7800,
                    lines: [
                        { startX: 940, endX: 635, y: 2200 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '5256_Z_M',
                signalPos: { x: '620', y: '2220' },
                trainPos: { x: '635', y: '2220' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m
                    { distanceToSignal: 5000, x: 895, y: 2220 },
                    { distanceToSignal: 2800, x: 760, y: 2220 },
                    { distanceToSignal: 500, x: 635, y: 2220 },
                ],
                trainPosDistance2: {
                    totalDistance: 7800,
                    lines: [
                        { startX: 940, endX: 635, y: 2220 },
                    ]
                },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Zawadówka',
                    prefix: 'Z',
                    pos: { x: 470, y: 2075 },
                    posFlipped: { x: 470, y: 2265 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 285, y: 2150 },
                    rotation: 180,
                },
                platforms: [
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 440, y: 2205 } },
                ],
                trackLabels: [
                    { text: '10', pos: { x: 432.5, y: 2120 } },
                    { text: '8', pos: { x: 455, y: 2140 } },
                    { text: '6', pos: { x: 470, y: 2160 } },
                    { text: '4', pos: { x: 470, y: 2180 } },
                    { text: '2', pos: { x: 470, y: 2200 } },
                    { text: '1', pos: { x: 470, y: 2220 } },
                    { text: '4a', pos: { x: 255, y: 2180 } },
                    { text: '4b', pos: { x: 612.5, y: 2180 } },
                ]
            },
        ]
    },
    "ZAWADOWKA_UHERKA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M630,2200 LR360',
                    'M630,2220 LR360',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Chełm Miasto',
                    pos: { x: 945, y: 2240 },
                    posFlipped: { x: 945, y: 2250 },
                    platforms: [
                        { pos: { x: 920, y: 2205 }, width: 50, height: 10 },
                    ]
                }
            },
        ]
    },
    "LEFT_UHERKA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M895,2120 DOT5-5-10',
                    'M895,2180 DOT5-5-10',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "3923_Uh_UHERKA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1075,2120 LR15 BUFF-R',

                    // SW803 - 4k
                    'M1195,2280 SWDN20 LR10 SSL DOT5-2-5 BUFF-R',
                    // SW802ab - 3k
                    'M1235,2260 SWUP20 LR60 SWDN60 LR10',

                    // SW400/401
                    'M1000,2120 LR75 SWDN80',
                    // T101 - T101b
                    'M1000,2180 LR20 SWDN80 LR35 SPR10 LR100 SPR10 LR75',
                    // SW801 - T103 - SW802cd
                    'M1040,2260 SWDN20 LR15 SPR10 LR100 SPR10 LR35 SWUP20',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 2Z - TOR 2C
                    'M1000,2200 LR170',
                    // TOR 1Z - TOR 1C
                    'M1000,2220 LR170',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '3923_Uh_A',
                signalPos: { x: '1000', y: '2120' },
                trainPos: { x: '985', y: '2120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3923_Uh_P',
                signalPos: { x: '1000', y: '2180' },
                trainPos: { x: '985', y: '2180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3923_Uh_B',
                signalPos: { x: '1000', y: '2200' },
                trainPos: { x: '985', y: '2200' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m
                    { distanceToSignal: 5000, x: 725, y: 2200 },
                    { distanceToSignal: 2800, x: 850, y: 2200 },
                    { distanceToSignal: 500, x: 985, y: 2200 },
                ],
                trainPosDistance2: {
                    totalDistance: 7800,
                    lines: [
                        { startX: 680, endX: 985, y: 2200 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3923_Uh_C',
                signalPos: { x: '1000', y: '2220' },
                trainPos: { x: '985', y: '2220' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: >5000 m
                    { distanceToSignal: 5000, x: 725, y: 2220 },
                    { distanceToSignal: 2800, x: 850, y: 2220 },
                    { distanceToSignal: 500, x: 985, y: 2220 },
                ],
                trainPosDistance2: {
                    totalDistance: 7800,
                    lines: [
                        { startX: 680, endX: 985, y: 2220 },
                    ]
                },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '3923_Uh_S',
                signalPos: { x: '1060', y: '2260' },
                trainPos: { x: '1075', y: '2260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3923_Uh_R',
                signalPos: { x: '1060', y: '2280' },
                trainPos: { x: '1075', y: '2280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '3923_Uh_T',
                signalPos: { x: '1180', y: '2260' },
                trainPos: { x: '1165', y: '2260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '3923_Uh_W',
                signalPos: { x: '1180', y: '2280' },
                trainPos: { x: '1165', y: '2280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '3923_Uh_F',
                signalPos: { x: '1170', y: '2200' },
                trainPos: { x: '1185', y: '2200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3923_Uh_E',
                signalPos: { x: '1170', y: '2220' },
                trainPos: { x: '1185', y: '2220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '3923_Uh_X',
                signalPos: { x: '1255', y: '2260' },
                trainPos: { x: '1290', y: '2320' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Uherka',
                    prefix: 'Uh',
                    lcsControlledBy: 'Chełm',
                    pos: { x: 1100, y: 2070 },
                    posFlipped: { x: 1100, y: 2330 }
                },
                trackLabels: [
                    { text: '101', pos: { x: 1120, y: 2260 } },
                    { text: '103', pos: { x: 1120, y: 2280 } },
                ]
            },
        ]
    },
    "UHERKA_CHELM": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1180,2200 LR120',
                    'M1180,2220 LR120',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "754_Cm_CHELM": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // SW55ab/58
                    'M1780,2100 LINE1800,2080',
                    // Wk74 - SW74
                    'M1267,2160 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR15 SWDN20',
                    // T4 LEFT
                    'M1205,2180 DOT5-5-10 SSR LR60',
                    // Wk3 - SW21
                    'M1300,2020 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    // SW25cd/26ab - SW26
                    'M1376,1970 DOT5-2-3 SSR LR5 SWDN10',
                    'M1376,1980 DOT5-2-3 SSR LR19 SWDN20 LR15 SWDN20 LR15 SWDN20',
                    // SW27ab/28 - SW28 - SW30/31
                    'M1435,1980 DOT5-2-2 SSR LR5 SWDN20 LR15 SWDN20 LR25 SWUP20',
                    // SW29
                    'M1470,1980 DOT5-2-2 SSR LR5 SWDN20',
                    // T22 - SW35
                    'M1376,1990 DOT5-2-3 SWDN10',
                    'M1376,2000 DOT5-2-5 SSR LR110 SSL DOT5-2-5 SSR LR10 SWDN20 LR15 SWDN20',
                    // T20 - Wk21
                    'M1345,2180 SWUP160 LR280 DERAILER LR50 BUFF-R',
                    // T16 RIGHT - Wk22
                    'M1760,2060 LR12 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T14 RIGHT
                    'M1780,2080 LR35 BUFF-R',
                    // T6 - SW52
                    'M1615,2160 BUFF-L DOT5-2-6 SPR10 LR40',
                    // SW46/47ab - Wk17 - T21
                    'M1680,2220 SWDN20 LR10 DERAILER LR5 SSL DOT4-2-6 SSR LR111',
                    // T3 RIGHT - Wk16 - T23 - SW81
                    'M1640,2260 LR10 DERAILER LR5 SSL SPR2 DOT4-2-13 SPR1 SSR LR10 SWUP20',
                    // T25 - SW83
                    'M1693,2280 BUFF-L SPR2 DOT4-2-10 SSR LR25 SWUP40',
                    // T27 - SW82
                    'M1693,2300 BUFF-L SPR2 DOT4-2-10 SSR LR10 SWUP20',
                    // Wk5 - T3
                    'M1352,2260 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR15',
                    // T5
                    'M1315,2300 LR155 SPR10 LR100 SPR10 LR70 SWDN20 LR115 SPR10 LR15 SWUP60 LR65',
                    // T7
                    'M1265,2260 LR15 SWDN60 LR140 SPR10 LR35 SPR10 LR160 SWUP20',
                    // T11
                    'M1540,2340 DOT5-2-3 SSR LR20 DERAILER LR20 SWUP20',
                    'M1580,2340 SWUP20 LR15 SWUP20 LR15 SWUP40',

                    // SW
                    'M1450,2300 SWDN20',

                    'M1652,2330 DOT5-2-3 SWDN10',
                    'M1652,2340 DOT5-2-5 SSR DOT5-2-3 LINE1717,2335 LU5 SPU2 LU5 SPU2 LU5 SPU2 LU5 SPU2 LU3 LINE1720,2300',
                    'M1730,2340 DOT5-2-3 SSR LR5 SWUP20',

                    // SW61 - LK81
                    'M1835,2120 SWUP20 LR35',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW 20 - T18 - SW56cd
                    'M1445,2060 SWUP20 LR35 SPR10 LR220 SPR10 LR15 SWDN20',
                    // SW 19 - T16 - SW57cd
                    'M1425,2080 SWUP20 LR55 SPR10 LR220 SPR10 LR35 SWDN20',
                    // SW 16 - T14 - SW57ab/59
                    'M1405,2120 SWUP40 LR75 SPR10 LR220 SPR10 LR55 LINE1800,2100',
                    // SW 18 - T12 - SW60
                    'M1445,2120 SWUP20 LR35 SPR10 LR220 SPR10 LR90 SWDN20',
                    // SW10 - T10 - TOR 4D
                    'M1385,2180 SWUP60 LR95 SPR10 LR200 SPR10 LR150 SWDN60 LR15',
                    // SW8 - T8 - SW53
                    'M1385,2220 SWUP20 LR15 SWUP20 LR35 SWUP40 LR35 SPR10 LR180 SPR10 LR40',
                    // SW1/2 - T4 - SW47ab/51
                    'M1325,2220 SWUP20 LR35 SWUP20 LR115 SPR10 LR140 SPR10 LR40',
                    // TOR 2R - T2 - TOR2D
                    'M1310,2200 LR175 SPR10 LR100 SPR10 LR270',
                    // TOR 1R - T1 - TOR1D
                    'M1310,2220 LR135 SWDN20 LR35 SPR10 LR100 SPR10 LR15 SWUP20 LR250',
                    // SW3 - T3 - SW55ab/58
                    'M1345,2200 SWDN20 LR55 SWDN40 LR75 SPR10 LR100 SPR10 LR35 SWUP40 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20 LR15 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //~ ENTRY SIGNALS LEFT SIDE
            {
                signalName: '754_Cm_A',
                signalPos: { x: '1310', y: '2200' },
                trainPos: { x: '1295', y: '2200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_B',
                signalPos: { x: '1310', y: '2220' },
                trainPos: { x: '1295', y: '2220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_C',
                signalPos: { x: '1435', y: '2320' },
                trainPos: { x: '1420', y: '2320' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE LEFT
            {
                signalName: '754_Cm_J18',
                signalPos: { x: '1485', y: '2040' },
                trainPos: { x: '1500', y: '2040' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_J16',
                signalPos: { x: '1485', y: '2060' },
                trainPos: { x: '1500', y: '2060' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_J14',
                signalPos: { x: '1485', y: '2080' },
                trainPos: { x: '1500', y: '2080' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_J12',
                signalPos: { x: '1485', y: '2100' },
                trainPos: { x: '1500', y: '2100' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_J10',
                signalPos: { x: '1485', y: '2120' },
                trainPos: { x: '1500', y: '2120' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_H8',
                signalPos: { x: '1485', y: '2140' },
                trainPos: { x: '1500', y: '2140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_H4',
                signalPos: { x: '1485', y: '2180' },
                trainPos: { x: '1500', y: '2180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_G',
                signalPos: { x: '1485', y: '2200' },
                trainPos: { x: '1500', y: '2200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_F1',
                signalPos: { x: '1485', y: '2240' },
                trainPos: { x: '1500', y: '2240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_F3',
                signalPos: { x: '1485', y: '2260' },
                trainPos: { x: '1500', y: '2260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_R',
                signalPos: { x: '1470', y: '2300' },
                trainPos: { x: '1485', y: '2300' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_E',
                signalPos: { x: '1470', y: '2320' },
                trainPos: { x: '1485', y: '2320' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            //~ EXIT SIGNALS TO THE RIGHT
            {
                signalName: '754_Cm_K18',
                signalPos: { x: '1725', y: '2040' },
                trainPos: { x: '1710', y: '2040' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_K16',
                signalPos: { x: '1725', y: '2060' },
                trainPos: { x: '1710', y: '2060' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_K14',
                signalPos: { x: '1725', y: '2080' },
                trainPos: { x: '1710', y: '2080' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_L',
                signalPos: { x: '1725', y: '2100' },
                trainPos: { x: '1710', y: '2100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_M10',
                signalPos: { x: '1705', y: '2120' },
                trainPos: { x: '1690', y: '2120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_M8',
                signalPos: { x: '1685', y: '2140' },
                trainPos: { x: '1670', y: '2140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_M6',
                signalPos: { x: '1665', y: '2160' },
                trainPos: { x: '1650', y: '2160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_M4',
                signalPos: { x: '1645', y: '2180' },
                trainPos: { x: '1630', y: '2180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_N',
                signalPos: { x: '1605', y: '2200' },
                trainPos: { x: '1590', y: '2200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_O',
                signalPos: { x: '1605', y: '2240' },
                trainPos: { x: '1590', y: '2240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_P3',
                signalPos: { x: '1605', y: '2260' },
                trainPos: { x: '1590', y: '2260' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_U',
                signalPos: { x: '1590', y: '2300' },
                trainPos: { x: '1575', y: '2300' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_S',
                signalPos: { x: '1790', y: '2320' },
                trainPos: { x: '1775', y: '2320' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            //~ ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '754_Cm_Z',
                signalPos: { x: '1875', y: '2100' },
                trainPos: { x: '1890', y: '2100' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_X',
                signalPos: { x: '1875', y: '2180' },
                trainPos: { x: '1890', y: '2180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_W',
                signalPos: { x: '1875', y: '2200' },
                trainPos: { x: '1890', y: '2200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_V',
                signalPos: { x: '1875', y: '2220' },
                trainPos: { x: '1890', y: '2220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
            {
                signalName: '754_Cm_T',
                invisibleSignal: true,
                signalPos: { x: '1875', y: '2260' },
                trainPos: { x: '1890', y: '2260' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Chełm',
                    prefix: 'Cm',
                    pos: { x: 1600, y: 1955 },
                    posFlipped: { x: 1600, y: 2385 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 1725, y: 2170 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron III', width: 80, height: 30, pos: { x: 1505, y: 2145 } },
                    { label: 'Peron II', width: 80, height: 30, pos: { x: 1505, y: 2205 } },
                    { label: 'Peron I', width: 80, height: 30, pos: { x: 1505, y: 2265 } },
                ],
                trackLabels: [
                    { text: '22', pos: { x: 1555, y: 2000 } },
                    { text: '20', pos: { x: 1555, y: 2020 } },
                    { text: '18a', pos: { x: 1555, y: 2040 } },
                    { text: '18b', pos: { x: 1670, y: 2040 } },
                    { text: '16', pos: { x: 1605, y: 2060 } },
                    { text: '14', pos: { x: 1605, y: 2080 } },
                    { text: '12', pos: { x: 1605, y: 2100 } },
                    { text: '10', pos: { x: 1595, y: 2120 } },
                    { text: '8', pos: { x: 1585, y: 2140 } },
                    { text: '6', pos: { x: 1637.5, y: 2160 } },
                    { text: '4', pos: { x: 1565, y: 2180 } },
                    { text: '2', pos: { x: 1545, y: 2200 } },
                    { text: '1', pos: { x: 1545, y: 2240 } },
                    { text: '3', pos: { x: 1545, y: 2260 } },
                    { text: '2s', pos: { x: 1530, y: 2300 } },
                    { text: '1sa', pos: { x: 1530, y: 2320 } },

                    { text: '102', pos: { x: 1360, y: 2300 } },

                    { text: '21', pos: { x: 1737, y: 2240 } },
                    { text: '23', pos: { x: 1715, y: 2260 } },
                    { text: '25', pos: { x: 1737, y: 2280 } },
                    { text: '27', pos: { x: 1737, y: 2300 } },
                ]
            },
        ]
    },
    "CHELM_WLODAWA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1885,2100 DOT5-5-10',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "CHELM_CHELMWSCHODNI": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1875,2240 DOT5-5-11',
                    'M1875,2260 DOT5-5-11',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1885,2180 DOT5-5-10',
                    'M1885,2200 DOT5-5-10',
                    'M1885,2220 DOT5-5-10',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: '457_CW_A',
                invisibleSignal: true,
                signalPos: { x: '1995', y: '2180' },
                trainPos: { x: '1980', y: '2180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '457_CW_B',
                invisibleSignal: true,
                signalPos: { x: '1995', y: '2200' },
                trainPos: { x: '1980', y: '2200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: '457_CW_C',
                invisibleSignal: true,
                signalPos: { x: '1995', y: '2220' },
                trainPos: { x: '1980', y: '2220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
        ],
        "ANNOTATIONS": []
    },

}