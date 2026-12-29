import { ScreenData } from '../../types/mapdata-types'

/* ==================================================================================================
    SCREEN 5 = KRAKOW GLOWNY - ZASTOW - NIEDZWIEDZ - SLOMNIKI - MIECHOW - TUNEL - KOZLOW - SEDZISZOW
   ================================================================================================== */

const STATION_TRACK_COLOR = 'rgb(255, 255, 255)';
const OUT_OF_STATION_TRACK_COLOR = 'rgb(120, 120, 120)'
const NON_PLAYABLE_TRACKS_COLOR = 'rgb(60, 60, 60)'

export const SCREEN5_DATA: ScreenData.ScreenDataProps = {
    "ADDITIONAL_ELEMENTS": {
        "TRACKS": [
            {
                color: 'orange',
                commands: [
                    //? Koziol / DTA Bridge
                    // 'M740,720 DRD5-5 LR20 DRU5-5',
                    // 'M740,760 DRU5-5 LR20 DRD5-5',
                    //? LK65 TUNEL - KOZLOW Bridge
                    // 'M266,1485 DRD5-5 LD40 DLD5-5',
                    // 'M284,1485 DLD5-5 LD40 DRD5-5',


                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": [
            // {
            //     annotationType: 'differentScreenMarker',
            //     nodePos: { x: 300, y: 85 },
            //     text: 'LK142 - Tychy'
            // },
            {
                annotationType: 'trackBreakMarker',
                breakLetters: [
                    // { first: { x: 1750, y: 145 }, second: { x: 20, y: 575 } },       // [A]  <->
                    // { first: { x: 1905, y: 260 }, second: { x: 1435, y: 510 } },       // [B]  <->
                    // { first: { x: 1385, y: 540 }, second: { x: 1800, y: 340 } },       // [C]  <->
                    // { first: { x: 2180, y: 520 }, second: { x: 370, y: 800 } },       // [D]  <->
                    // { first: { x: 2180, y: 650 }, second: { x: 20, y: 990 } },       // [E]  <->
                ]
            }
        ]
    },

    "3795_Sd_SEDZISZOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [

                    // T4 RIGHT
                    'M565,120 LR10 DERAILER LR15 BUFF-R',
                    // T4 LEFT
                    'M395,120 BUFF-L LR15',
                    'M385,110 BUFF-L LR45 BUFF-R',
                    'M375,100 BUFF-L LR25 SWDN10 LR10 SWDN10',
                    'M365,90 BUFF-L LR20 SWDN10',
                    // T206 RIGHT
                    'M360,120 LR15 BUFF-R',
                    // T3 RIGHT
                    'M590,180 LR40 BUFF-R',
                    // T3 BUTTOM
                    'M408,180 SWUP10 LR25 BUFF-R',
                    // SW115 - T13
                    'M400,260 SWDN20 LR105 SSR LR30 SWUP40 LR25 SWUP40 LR10 SWUP20 LR10 SWDN20 LR10 DOT5-2-3',
                    // T19
                    'M420,280 SWDN20 LR105 SWUP20',
                    // T1S
                    'M10,100 DOT5-5-4 LR15 SWUP40 LR350 SWDN20 LR200 SWDN40 LR5',
                    // T5 RIGHT
                    'M575,200 LR10',
                    // SW47 - T57
                    'M10,240  DOT5-5-3 SPR10 LR120 SSR LR55 SWUP60 LR45',
                    // T55
                    'M10,220 DOT5-5-3 SPR10 LR120 SSR LR15 SWDN20',
                    // T53
                    'M10,200 DOT5-5-3 SPR10 LR120 SSR LR35 SWDN40',
                    // T51
                    'M10,180 DOT5-5-3 SPR10 LR120 SSR LR15 SWDN20',
                    // T204
                    'M80,120 SWUP20 LR10 SSL LR50 SSR LR10 SWDN20',
                    // T206
                    'M215,100 SWDN20 LR10 SPR10 LR70 SSR LR40 SWDN20',
                    // T208 - T202
                    'M10,120 DOT5-5-3 SPR10 LR15 SSR LR25 SSL LR50 SSR LR25 SWUP20 LR35 SSL LR70 SPR10 LR25 SWDN20',
                    // T210
                    'M205,100 SWUP20 LR20 SSL LR70 SSR LR10 SWDN20',
                    // SW30
                    'M255,180 SWUP20',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T1
                    'M10,160 DOT5-5-3 SPR10 LR175 SPR10 LR300 SPR10 LR85',
                    // T2
                    'M10,140 DOT5-5-3 SPR10 LR375 SPR10 LR195',
                    // T11
                    'M385,240 SWDN20 LR120 SPR10 LR10 SWUP20',
                    // T9 - SW33
                    'M290,140 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SWDN20 LR135 SPR10 LR25 SWUP20',
                    // T7
                    'M370,220 LR50 SPR10 LR100 SPR10 LR20 SWUP20',
                    // T5
                    'M350,200 LR70 SPR10 LR145 SWUP20',
                    // T3 - SW36
                    'M360,160 SWDN40 LR30 SWUP20 LR20 SPR10 LR100 SPR10 LR50 SWUP20',
                    // T4
                    'M405,140 SWUP20 LR20 SPR10 LR100 SPR10 LR15 SWDN20 LR35 SWDN20',


                    // SW34 - SW31
                    'M275,160 SWDN20 LR35',
                    // SW84 - SW71
                    'M515,220 SWUP20 LR30 SWUP20 LR10 SWUP20 LR10 SWUP20',

                    // CROSS T1 - T2
                    'M375,140 CROSS',
                ]
            },

        ],
        "SIGNALS": [
            // EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Sd1_C200',
                signalPos: { x: '35', y: '120' },
                trainPos: { x: '50', y: '120' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd1_B2',
                signalPos: { x: '35', y: '140' },
                trainPos: { x: '50', y: '140' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd1_B1',
                signalPos: { x: '35', y: '160' },
                trainPos: { x: '50', y: '160' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd1_C51',
                signalPos: { x: '35', y: '180' },
                trainPos: { x: '50', y: '180' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd1_C53',
                signalPos: { x: '35', y: '200' },
                trainPos: { x: '50', y: '200' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd1_C55',
                signalPos: { x: '35', y: '220' },
                trainPos: { x: '50', y: '220' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd1_C57',
                signalPos: { x: '35', y: '240' },
                trainPos: { x: '50', y: '240' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            //& SIGNALS CENTER LEFT SIDE
            {
                signalName: 'Sd_L',
                signalPos: { x: '320', y: '100' },
                trainPos: { x: '305', y: '100' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd_K',
                signalPos: { x: '230', y: '120' },
                trainPos: { x: '245', y: '120' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd_E',
                signalPos: { x: '230', y: '160' },
                trainPos: { x: '215', y: '160' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            //& EXIT SIGNALS TO LEFT
            {
                signalName: 'Sd_G4',
                signalPos: { x: '430', y: '120' },
                trainPos: { x: '445', y: '120' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd_G2',
                signalPos: { x: '420', y: '140' },
                trainPos: { x: '435', y: '140' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd_F3',
                signalPos: { x: '420', y: '180' },
                trainPos: { x: '435', y: '180' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd_F5',
                signalPos: { x: '420', y: '200' },
                trainPos: { x: '435', y: '200' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd_F7',
                signalPos: { x: '420', y: '220' },
                trainPos: { x: '435', y: '220' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Sd3_H4',
                signalPos: { x: '550', y: '120' },
                trainPos: { x: '535', y: '120' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd3_H1',
                signalPos: { x: '540', y: '160' },
                trainPos: { x: '525', y: '160' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd3_H3',
                signalPos: { x: '540', y: '180' },
                trainPos: { x: '525', y: '180' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd3_H7',
                signalPos: { x: '540', y: '220' },
                trainPos: { x: '525', y: '220' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd3_H9',
                signalPos: { x: '520', y: '240' },
                trainPos: { x: '505', y: '240' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd3_H11',
                signalPos: { x: '520', y: '260' },
                trainPos: { x: '505', y: '260' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Sd3_J1',
                signalPos: { x: '625', y: '160' },
                trainPos: { x: '640', y: '160' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd3_J2',
                signalPos: { x: '625', y: '140' },
                trainPos: { x: '640', y: '140' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },

        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Sędziszów',
                    prefix: 'Sd',
                    pos: { x: 360, y: 30 },
                    posFlipped: { x: 310, y: 270 }
                },
                platforms: [
                    { label: 'Peron II', width: 80, height: 10, pos: { x: 445, y: 145 } },
                    { label: 'Peron I', width: 70, height: 30, pos: { x: 445, y: 85} },
                ],
                trackLabels: [
                    { text: '1s', pos: { x: 480, y: 80 } },
                    { text: '4', pos: { x: 480, y: 120 } },
                    { text: '2', pos: { x: 480, y: 140 } },
                    { text: '1', pos: { x: 480, y: 160 } },
                    { text: '3', pos: { x: 480, y: 180 } },
                    { text: '5', pos: { x: 480, y: 200 } },
                    { text: '7', pos: { x: 480, y: 220 } },
                    { text: '9', pos: { x: 480, y: 240 } },
                    { text: '11', pos: { x: 480, y: 260 } },
                    { text: '13', pos: { x: 480, y: 280 } },
                    { text: '19', pos: { x: 480, y: 300 } },

                    { text: '1s', pos: { x: 105, y: 60 } },
                    { text: '2', pos: { x: 105, y: 140 } },
                    { text: '1', pos: { x: 105, y: 160 } },
                    { text: '51', pos: { x: 105, y: 180 } },
                    { text: '53', pos: { x: 105, y: 200 } },
                    { text: '55', pos: { x: 105, y: 220 } },
                    { text: '57', pos: { x: 105, y: 240 } },

                    { text: '210', pos: { x: 275, y: 80 } },
                    { text: '208', pos: { x: 275, y: 100 } },
                    { text: '206', pos: { x: 275, y: 120 } },

                    { text: '204', pos: { x: 130, y: 100 } },
                    { text: '202', pos: { x: 130, y: 120 } },
                ]
            },
        ]
    },
    "SEDZISZOW_KOZLOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // LK65
                    'M630,120 DOT5-5-10',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M635,140 LR100 SPR10 LR35 SPR10 LR220 SPR10 LR35 SPR10 LR100 SWUP40 LR125',
                    'M635,160 LR100 SPR10 LR35 SPR10 LR220 SPR10 LR35 SPR10 LR230',
                ]
            }
        ],
        "SIGNALS": [
            // GNIEWIECIN APO
            {
                signalName: 'Gn_A',
                signalPos: { x: '745', y: '140' },
                trainPos: { x: '730', y: '140' },
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Gn_B',
                signalPos: { x: '745', y: '160' },
                trainPos: { x: '730', y: '160' },
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Gn_D',
                signalPos: { x: '780', y: '140' },
                trainPos: { x: '795', y: '140' },
                // ~3800 m PERON ~1700 m
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 915, y: 140 },
                    { distanceToSignal: 1500, x: 845, y: 140 },
                    { distanceToSignal: 500, x: 795, y: 140 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Gn_C',
                signalPos: { x: '780', y: '160' },
                trainPos: { x: '795', y: '160' },
                // ~3800 m PERON ~1700 m
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 915, y: 160 },
                    { distanceToSignal: 1500, x: 845, y: 160 },
                    { distanceToSignal: 500, x: 795, y: 160 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
            // KIMONTOW APO
            {
                signalName: 'Kl_A',
                signalPos: { x: '1020', y: '140' },
                trainPos: { x: '1005', y: '140' },
                // ~3800 m PERON ~1800 m
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 885, y: 140 },
                    { distanceToSignal: 1500, x: 905, y: 140 },
                    { distanceToSignal: 500, x: 1005, y: 140 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kl_B',
                signalPos: { x: '1020', y: '160' },
                trainPos: { x: '1005', y: '160' },
                // ~3800 m PERON ~1800 m
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 885, y: 160 },
                    { distanceToSignal: 1500, x: 905, y: 160 },
                    { distanceToSignal: 500, x: 1005, y: 160 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kl_D',
                signalPos: { x: '1055', y: '140' },
                trainPos: { x: '1070', y: '140' },
                trainPosDistance: [
                    // ~3600 m
                    { distanceToSignal: 2000, x: 1200, y: 100 },
                    { distanceToSignal: 500, x: 1070, y: 140 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kl_C',
                signalPos: { x: '1055', y: '160' },
                trainPos: { x: '1070', y: '160' },
                trainPosDistance: [
                    // ~3600 m
                    { distanceToSignal: 2000, x: 1200, y: 160 },
                    { distanceToSignal: 500, x: 1070, y: 160 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Klimontów',
                    pos: { x: 875, y: 110 },
                    posFlipped: { x: 875, y: 115 },
                    platforms: [
                        { pos: { x: 850, y: 125 }, width: 50, height: 10 },
                        { pos: { x: 850, y: 165 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Gniewięcin APO',
                    prefix: 'Gn',
                    lcsControlledBy: 'Kozłów',
                    pos: { x: 750, y: 80 },
                    posFlipped: { x: 1235, y: 1600 }
                },
            },
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Klimontów APO',
                    prefix: 'Kl',
                    lcsControlledBy: 'Kozłów',
                    pos: { x: 1035, y: 80 },
                    posFlipped: { x: 950, y: 1600 }
                },
            },

        ]
    },
    "1917_Kz_KOZLOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T5 RIGHT
                    'M1580,200 LR12 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T5 LEFT
                    'M1336,200 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    // T3 RIGHT
                    'M1595,160 LR12 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T4 RIGHT
                    'M1595,100 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1185,120 DOT5-5-3 SPR5 LR80',
                    'M1185,140 DOT5-5-3 SPR5 LR80',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 2S - SW11/13 - T4a - SW24/28
                    'M1305,100 LR80 SWUP20 LR35 SPR10 LR100 SPR10 LR35 SWDN20 LR10 SWDN20',
                    //~ TOR 1Sp - T2a - TOR 2T
                    'M1305,120 LR90 SWUP20 LR25 SPR10 LR100 SPR10 LR25 SWDN20 LR70',
                    //~ TOR 2Sp - T1a - TOR 1T
                    'M1305,140 LR120 SPR10 LR100 SPR10 LR100',
                    //~ TOR 1S - T3 - SW26/27
                    'M1305,160 LR120 SPR10 LR100 SPR10 LR50 SWUP20',

                    //^ SW13 - T6a - SW24
                    'M1400,80 SWUP40 LR20 SPR10 LR100 SPR10 LR20 SWDN40',

                    //^ SW14/15 - T5 - SW22/23
                    'M1385,160 SWDN40 LR35 SPR10 LR100 SPR10 LR35 SWUP40',
                    //^ SW15/16 - T7 - SW12/22
                    'M1400,200 SWDN20 LR20 SPR10 LR100 SPR10 LR20 SWUP20',

                    //? SWITCHES

                    //? 1/3 - 9/11
                    'M1325,100 SWDN20 LR40 SWUP20',
                    //? CROSS 5/6/7/8
                    'M1340,120 CROSS',
                    //? 2/4 - 10/12
                    'M1325,160 SWUP20 LR40 SWDN20',

                    //? CROSS 30/31/32/33
                    'M1610,120 CROSS',
                ]
            },
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Kz_A',
                signalPos: { x: '1305', y: '100' },
                trainPos: { x: '1290', y: '100' },
                trainPosDistance: [
                    // ~3600 m
                    { distanceToSignal: 2000, x: 1160, y: 140 },
                    { distanceToSignal: 500, x: 1290, y: 100 },
                ],
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_B',
                signalPos: { x: '1305', y: '120' },
                trainPos: { x: '1290', y: '120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: 'Kz_C',
                signalPos: { x: '1305', y: '140' },
                trainPos: { x: '1290', y: '140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: 'Kz_D',
                signalPos: { x: '1305', y: '160' },
                trainPos: { x: '1290', y: '160' },
                trainPosDistance: [
                    // ~3600 m
                    { distanceToSignal: 2000, x: 1160, y: 160 },
                    { distanceToSignal: 500, x: 1290, y: 160 },
                ],
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Kz_G6',
                signalPos: { x: '1425', y: '40' },
                trainPos: { x: '1440', y: '40' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_G4',
                signalPos: { x: '1425', y: '80' },
                trainPos: { x: '1440', y: '80' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_G2',
                signalPos: { x: '1425', y: '100' },
                trainPos: { x: '1440', y: '100' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_F1',
                signalPos: { x: '1425', y: '140' },
                trainPos: { x: '1440', y: '140' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_F3',
                signalPos: { x: '1425', y: '160' },
                trainPos: { x: '1440', y: '160' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_F5',
                signalPos: { x: '1425', y: '200' },
                trainPos: { x: '1440', y: '200' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_F7',
                signalPos: { x: '1425', y: '220' },
                trainPos: { x: '1440', y: '220' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },

            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Kz_R6',
                signalPos: { x: '1545', y: '40' },
                trainPos: { x: '1530', y: '40' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_R4',
                signalPos: { x: '1545', y: '80' },
                trainPos: { x: '1530', y: '80' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_R2',
                signalPos: { x: '1545', y: '100' },
                trainPos: { x: '1530', y: '100' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_S1',
                signalPos: { x: '1545', y: '140' },
                trainPos: { x: '1530', y: '140' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_S3',
                signalPos: { x: '1545', y: '160' },
                trainPos: { x: '1530', y: '160' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_S5',
                signalPos: { x: '1545', y: '200' },
                trainPos: { x: '1530', y: '200' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_S7',
                signalPos: { x: '1545', y: '220' },
                trainPos: { x: '1530', y: '220' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Kz_X',
                signalPos: { x: '1645', y: '120' },
                trainPos: { x: '1660', y: '120' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_Y',
                signalPos: { x: '1645', y: '140' },
                trainPos: { x: '1660', y: '140' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Kozłów',
                    prefix: 'Kz',
                    pos: { x: 1485, y: 15 },
                    posFlipped: { x: 1485, y: 250 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 1355, y: 50 },
                    rotation: 180,
                },
                platforms: [
                    { label: 'Peron I', width: 82.5, height: 25, pos: { x: 1450, y: 47.5 } },
                    { label: 'Peron II', width: 82.5, height: 25, pos: { x: 1450, y: 107.5 } },
                    { label: 'Peron III', width: 82.5, height: 25, pos: { x: 1450, y: 167.5 } },
                ],
                trackLabels: [
                    { text: '6a', pos: { x: 1485, y: 40 } },
                    { text: '4a', pos: { x: 1485, y: 80 } },
                    { text: '2a', pos: { x: 1485, y: 100 } },
                    { text: '1a', pos: { x: 1485, y: 140 } },
                    { text: '3', pos: { x: 1485, y: 160 } },
                    { text: '5', pos: { x: 1485, y: 200 } },
                    { text: '7', pos: { x: 1485, y: 220 } },
                ]
            },
        ]
    },
    "KOZLOW_TUNEL_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1655,120 ABS100-20-4',
                    'M1655,140 ABS100-20-4',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'L62_2640N',
                signalPos: { x: '1765', y: '120' },
                trainPos: { x: '1750', y: '120' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
                withW22: true,
            },
            {
                signalName: 'L62_2639',
                signalPos: { x: '1765', y: '140' },
                trainPos: { x: '1750', y: '140' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
                withW22: true,
            },
            {
                signalName: 'L62_2646',
                signalPos: { x: '1765', y: '120' },
                trainPos: { x: '1780', y: '120' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'L62_2645N',
                signalPos: { x: '1765', y: '140' },
                trainPos: { x: '1780', y: '140' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
            },

            {
                signalName: 'L62_2650N',
                signalPos: { x: '1885', y: '120' },
                trainPos: { x: '1870', y: '120' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
                withW22: true,
            },
            {
                signalName: 'L62_2649',
                signalPos: { x: '1885', y: '140' },
                trainPos: { x: '1870', y: '140' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
                withW22: true,
            },
            {
                signalName: 'L62_2656',
                signalPos: { x: '1885', y: '120' },
                trainPos: { x: '1900', y: '120' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'L62_2655N',
                signalPos: { x: '1885', y: '140' },
                trainPos: { x: '1900', y: '140' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
            },

            {
                signalName: 'L62_2664N',
                signalPos: { x: '2005', y: '120' },
                trainPos: { x: '1990', y: '120' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'right',
                withW22: true,
            },
            {
                signalName: 'L62_2663',
                signalPos: { x: '2005', y: '140' },
                trainPos: { x: '1990', y: '140' },
                signalType: 'abs_last',
                signalDirectionOnMap: 'right',
                withW22: true,
            },
            {
                signalName: 'L62_2666',
                signalPos: { x: '2005', y: '120' },
                trainPos: { x: '2020', y: '120' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'L62_2665N',
                signalPos: { x: '2005', y: '140' },
                trainPos: { x: '2020', y: '140' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '2646', pos: { x: 1705, y: 120 } },
                    { text: '2631', pos: { x: 1705, y: 140 } },
                    { text: '2656', pos: { x: 1825, y: 120 } },
                    { text: '2639', pos: { x: 1825, y: 140 } },
                    { text: '2666', pos: { x: 1945, y: 120 } },
                    { text: '2649', pos: { x: 1945, y: 140 } },
                    { text: '2676', pos: { x: 2065, y: 120 } },
                    { text: '2663', pos: { x: 2065, y: 140 } },
                ]
            },
        ]
    },
    "4595_Tl_TUNEL": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // BUFFER LEFT TRACK 4
                    'M2150,100 LL15 BUFF-L',
                    // BUFFER RIGHT TRACK 4
                    'M2340,100 LR15 BUFF-R',

                    // T11
                    'M2275,220 BUFF-L SPR2 LR30 SSR SPR2 LR6 DERAILER LR15',

                    // EOT
                    'M2395,180 BUFF-L SPR2 LR10 SWDN20',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 2K - 2a/2b - TOR 2M
                    'M2125,120 LR40 SPR10 LR140 SPR10 LR110',
                    //~ TOR 1K - 1a/1b - TOR 1M
                    'M2125,140 LR40 SPR10 LR140 SPR10 LR110',

                    //^ SW1/2 - 4a/4b - SW11/12 - SW14/16 - SW22/23
                    'M2145,120 SWUP20 LR15 SPR10 LR140 SPR10 LR15 SWDN20 LR20 SWDN20 LR20 SWUP20',

                    //~ SW13/15 - TOR 1C
                    'M2345,140 SWDN80 LR85',
                    //~ SW21 - TOR 2C
                    'M2380,140 SWDN60 LR50',
                    //? SW24/25
                    'M2395,200 SWDN20',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2445,120 LR80 SPR5 DOT5-5-3',
                    'M2445,140 LR80 SPR5 DOT5-5-3',

                    'M2445,200 LR80 SPR5 DOT5-5-3',
                    'M2445,220 LR80 SPR5 DOT5-5-3',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'Tl_A',
                signalPos: { x: '2125', y: '120' },
                trainPos: { x: '2110', y: '120' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Tl_B',
                signalPos: { x: '2125', y: '140' },
                trainPos: { x: '2110', y: '140' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

            {
                signalName: 'Tl_E',
                signalPos: { x: '2165', y: '100' },
                trainPos: { x: '2180', y: '100' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_D',
                signalPos: { x: '2165', y: '120' },
                trainPos: { x: '2180', y: '120' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_C',
                signalPos: { x: '2165', y: '140' },
                trainPos: { x: '2180', y: '140' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },

            {
                signalName: 'Tl_G',
                signalPos: { x: '2325', y: '100' },
                trainPos: { x: '2310', y: '100' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Tl_H',
                signalPos: { x: '2325', y: '120' },
                trainPos: { x: '2310', y: '120' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Tl_J',
                signalPos: { x: '2325', y: '140' },
                trainPos: { x: '2310', y: '140' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

            {
                signalName: 'Tl_S',
                signalPos: { x: '2435', y: '120' },
                trainPos: { x: '2450', y: '120' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_R',
                signalPos: { x: '2435', y: '140' },
                trainPos: { x: '2450', y: '140' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_N',
                signalPos: { x: '2435', y: '200' },
                trainPos: { x: '2450', y: '200' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_M',
                signalPos: { x: '2435', y: '220' },
                trainPos: { x: '2450', y: '220' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },

            //? ABS signals towards Miechow
            {
                signalName: 'L8_2704N',
                invisibleSignal: true,
                signalPos: { x: '2560', y: '120' },
                trainPos: { x: '2540', y: '120' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'L8_2699',
                invisibleSignal: true,
                signalPos: { x: '2560', y: '140' },
                trainPos: { x: '2540', y: '140' },
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
            },

            //? Entry-Signals Charsznica
            {
                signalName: 'Ch_X',
                invisibleSignal: true,
                signalPos: { x: '2560', y: '200' },
                trainPos: { x: '2540', y: '200' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Ch_A',
                invisibleSignal: true,
                signalPos: { x: '2560', y: '220' },
                trainPos: { x: '2540', y: '220' },
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Tunel',
                    prefix: 'Tl',
                    pos: { x: 2270, y: 70 },
                    posFlipped: { x: 2270, y: 250 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 2265, y: 160 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron I', width: 80, height: 10, pos: { x: 2177, y: 125 } },
                ],
                trackLabels: [
                    { text: '4a', pos: { x: 2210, y: 100 } },
                    { text: '2a', pos: { x: 2210, y: 120 } },
                    { text: '1a', pos: { x: 2210, y: 140 } },
                    { text: '4b', pos: { x: 2280, y: 100 } },
                    { text: '2b', pos: { x: 2280, y: 120 } },
                    { text: '1b', pos: { x: 2280, y: 140 } },
                ]
            },
        ]
    },
    /*"__": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [

                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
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
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: '_',
                signalPos: { x: '0', y: '0' },
                trainPos: { x: '0', y: '0' },
                trainPosDistance: [
                    // DISTANCE TO MAIN SIGNAL: ~000 m
                    { distanceToSignal: 0, x: 0, y: 0 },
                    { distanceToSignal: 0, x: 0, y: 0 },
                ],
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            //& EXIT SIGNALS RIGHT SIDE
            //& ENTRY SIGNALS RIGHT SIDE

        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: '',
                    prefix: '',
                    pos: { x: 0, y: 0 },
                    posFlipped: { x: 0, y: 0 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 0, y: 0 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 0, y: 0 } },
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 0, y: 0 } },
                ],
                trackLabels: [
                    { text: '1', pos: { x: 0, y: 0 } },
                ]
            },
        ]
    },*/
    /*"_": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [

                ]
            },
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [

                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: '_',
                signalPos: { x: '0', y: '0' },
                trainPos: { x: '0', y: '0' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: '',
                    pos: { x: 0, y: 0 },
                    posFlipped: { x: 0, y: 0 },
                    platforms: [
                        { pos: { x: 0, y: 0 }, width: 50, height: 10 },
                        { pos: { x: 0, y: 0 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    { text: '1', pos: { x: 0, y: 0 } },
                    { text: '2', pos: { x: 0, y: 0 } },
                ]
            }
        ]
    },*/
}