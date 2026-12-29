import { ScreenData } from '../../types/mapdata-types'

/* ==================================================================================================
    SCREEN 5 = KRAKOW GLOWNY - ZASTOW - NIEDZWIEDZ - SLOMNIKI - MIECHOW - TUNEL - KOZLOW - SEDZISZOW
   ================================================================================================== */

const STATION_TRACK_COLOR = 'rgb(255, 255, 255)';
const OUT_OF_STATION_TRACK_COLOR = 'rgb(120, 120, 120)'
const NON_PLAYABLE_TRACKS_COLOR = 'rgb(60, 60, 60)'

export let SCREEN5_DATA: ScreenData.ScreenDataProps;
SCREEN5_DATA = {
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
                    'M565,140 LR10 DERAILER LR15 BUFF-R',
                    // T4 LEFT
                    'M395,140 BUFF-L LR15',
                    'M385,130 BUFF-L LR45 BUFF-R',
                    'M375,120 BUFF-L LR25 SWDN10 LR10 SWDN10',
                    'M365,110 BUFF-L LR20 SWDN10',
                    // T206 RIGHT
                    'M360,140 LR15 BUFF-R',
                    // T3 RIGHT
                    'M590,200 LR40 BUFF-R',
                    // T3 BUTTOM
                    'M408,200 SWUP10 LR25 BUFF-R',
                    // SW115 - T13
                    'M400,280 SWDN20 LR105 SSR LR30 SWUP40 LR25 SWUP40 LR10 SWUP20 LR10 SWDN20 LR10 DOT5-2-3',
                    // T19
                    'M420,300 SWDN20 LR105 SWUP20',
                    // T1S
                    'M10,120 DOT5-5-4 LR15 SWUP40 LR350 SWDN20 LR200 SWDN40 LR5',
                    // T5 RIGHT
                    'M575,220 LR10',
                    // SW47 - T57
                    'M10,260  DOT5-5-3 SPR10 LR120 SSR LR55 SWUP60 LR45',
                    // T55
                    'M10,240 DOT5-5-3 SPR10 LR120 SSR LR15 SWDN20',
                    // T53
                    'M10,220 DOT5-5-3 SPR10 LR120 SSR LR35 SWDN40',
                    // T51
                    'M10,200 DOT5-5-3 SPR10 LR120 SSR LR15 SWDN20',
                    // T204
                    'M80,140 SWUP20 LR10 SSL LR50 SSR LR10 SWDN20',
                    // T206
                    'M215,120 SWDN20 LR10 SPR10 LR70 SSR LR40 SWDN20',
                    // T208 - T202
                    'M10,140 DOT5-5-3 SPR10 LR15 SSR LR25 SSL LR50 SSR LR25 SWUP20 LR35 SSL LR70 SPR10 LR25 SWDN20',
                    // T210
                    'M205,120 SWUP20 LR20 SSL LR70 SSR LR10 SWDN20',
                    // SW30
                    'M255,200 SWUP20',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // T1
                    'M10,180 DOT5-5-3 SPR10 LR175 SPR10 LR300 SPR10 LR85',
                    // T2
                    'M10,160 DOT5-5-3 SPR10 LR375 SPR10 LR195',
                    // T11
                    'M385,260 SWDN20 LR120 SPR10 LR10 SWUP20',
                    // T9 - SW33
                    'M290,160 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SWDN20 LR15 SWDN20 LR135 SPR10 LR25 SWUP20',
                    // T7
                    'M370,240 LR50 SPR10 LR100 SPR10 LR20 SWUP20',
                    // T5
                    'M350,220 LR70 SPR10 LR145 SWUP20',
                    // T3 - SW36
                    'M360,180 SWDN40 LR30 SWUP20 LR20 SPR10 LR100 SPR10 LR50 SWUP20',
                    // T4
                    'M405,160 SWUP20 LR20 SPR10 LR100 SPR10 LR15 SWDN20 LR35 SWDN20',


                    // SW34 - SW31
                    'M275,180 SWDN20 LR35',
                    // SW84 - SW71
                    'M515,240 SWUP20 LR30 SWUP20 LR10 SWUP20 LR10 SWUP20',

                    // CROSS T1 - T2
                    'M375,160 CROSS',
                ]
            },

        ],
        "SIGNALS": [
            // EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Sd1_C200',
                signalPos: {x: '35', y: '140'},
                trainPos: {x: '50', y: '140'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd1_B2',
                signalPos: {x: '35', y: '160'},
                trainPos: {x: '50', y: '160'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd1_B1',
                signalPos: {x: '35', y: '180'},
                trainPos: {x: '50', y: '180'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd1_C51',
                signalPos: {x: '35', y: '200'},
                trainPos: {x: '50', y: '200'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd1_C53',
                signalPos: {x: '35', y: '220'},
                trainPos: {x: '50', y: '220'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd1_C55',
                signalPos: {x: '35', y: '240'},
                trainPos: {x: '50', y: '240'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd1_C57',
                signalPos: {x: '35', y: '260'},
                trainPos: {x: '50', y: '260'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            //& SIGNALS CENTER LEFT SIDE
            {
                signalName: 'Sd_L',
                signalPos: {x: '320', y: '120'},
                trainPos: {x: '305', y: '120'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd_K',
                signalPos: {x: '230', y: '140'},
                trainPos: {x: '245', y: '140'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd_E',
                signalPos: {x: '230', y: '180'},
                trainPos: {x: '215', y: '180'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            //& EXIT SIGNALS TO LEFT
            {
                signalName: 'Sd_G4',
                signalPos: {x: '430', y: '140'},
                trainPos: {x: '445', y: '140'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd_G2',
                signalPos: {x: '420', y: '160'},
                trainPos: {x: '435', y: '160'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd_F3',
                signalPos: {x: '420', y: '200'},
                trainPos: {x: '435', y: '200'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd_F5',
                signalPos: {x: '420', y: '220'},
                trainPos: {x: '435', y: '220'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd_F7',
                signalPos: {x: '420', y: '240'},
                trainPos: {x: '435', y: '240'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Sd3_H4',
                signalPos: {x: '550', y: '140'},
                trainPos: {x: '535', y: '140'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd3_H1',
                signalPos: {x: '540', y: '180'},
                trainPos: {x: '525', y: '180'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd3_H3',
                signalPos: {x: '540', y: '200'},
                trainPos: {x: '525', y: '200'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd3_H7',
                signalPos: {x: '540', y: '240'},
                trainPos: {x: '525', y: '240'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd3_H9',
                signalPos: {x: '520', y: '260'},
                trainPos: {x: '505', y: '260'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Sd3_H11',
                signalPos: {x: '520', y: '280'},
                trainPos: {x: '505', y: '280'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Sd3_J1',
                signalPos: {x: '625', y: '180'},
                trainPos: {x: '640', y: '180'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Sd3_J2',
                signalPos: {x: '625', y: '160'},
                trainPos: {x: '640', y: '160'},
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
                    pos: {x: 360, y: 50},
                    posFlipped: {x: 310, y: 290}
                },
                platforms: [
                    {label: 'Peron II', width: 80, height: 10, pos: {x: 445, y: 165}},
                    {label: 'Peron I', width: 70, height: 30, pos: {x: 445, y: 105}},
                ],
                trackLabels: [
                    {text: '1s', pos: {x: 480, y: 100}},
                    {text: '4', pos: {x: 480, y: 140}},
                    {text: '2', pos: {x: 480, y: 160}},
                    {text: '1', pos: {x: 480, y: 180}},
                    {text: '3', pos: {x: 480, y: 200}},
                    {text: '5', pos: {x: 480, y: 220}},
                    {text: '7', pos: {x: 480, y: 240}},
                    {text: '9', pos: {x: 480, y: 260}},
                    {text: '11', pos: {x: 480, y: 280}},
                    {text: '13', pos: {x: 480, y: 300}},
                    {text: '19', pos: {x: 480, y: 320}},

                    {text: '1s', pos: {x: 105, y: 80}},
                    {text: '2', pos: {x: 105, y: 160}},
                    {text: '1', pos: {x: 105, y: 180}},
                    {text: '51', pos: {x: 105, y: 200}},
                    {text: '53', pos: {x: 105, y: 220}},
                    {text: '55', pos: {x: 105, y: 240}},
                    {text: '57', pos: {x: 105, y: 260}},

                    {text: '210', pos: {x: 275, y: 100}},
                    {text: '208', pos: {x: 275, y: 120}},
                    {text: '206', pos: {x: 275, y: 140}},

                    {text: '204', pos: {x: 130, y: 120}},
                    {text: '202', pos: {x: 130, y: 140}},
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
                    'M630,140 DOT5-5-10',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M635,160 LR100 SPR10 LR25 SPR10 LR220 SPR10 LR25 SPR10 LR100 SWUP40 LR125',
                    'M635,180 LR100 SPR10 LR25 SPR10 LR220 SPR10 LR25 SPR10 LR230',
                ]
            }
        ],
        "SIGNALS": [
            // GNIEWIECIN APO
            {
                signalName: 'Gn_A',
                signalPos: {x: '745', y: '160'},
                trainPos: {x: '730', y: '160'},
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Gn_B',
                signalPos: {x: '745', y: '180'},
                trainPos: {x: '730', y: '180'},
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Gn_D',
                signalPos: {x: '770', y: '160'},
                trainPos: {x: '785', y: '160'},
                // ~3800 m PERON ~1700 m
                trainPosDistance: [
                    {distanceToSignal: 3000, x: 905, y: 160},
                    {distanceToSignal: 1500, x: 835, y: 160},
                    {distanceToSignal: 500, x: 785, y: 160},
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Gn_C',
                signalPos: {x: '770', y: '180'},
                trainPos: {x: '785', y: '180'},
                // ~3800 m PERON ~1700 m
                trainPosDistance: [
                    {distanceToSignal: 3000, x: 905, y: 180},
                    {distanceToSignal: 1500, x: 835, y: 180},
                    {distanceToSignal: 500, x: 785, y: 180},
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
            // KIMONTOW APO
            {
                signalName: 'Kl_A',
                signalPos: {x: '1010', y: '160'},
                trainPos: {x: '995', y: '160'},
                // ~3800 m PERON ~1800 m
                trainPosDistance: [
                    {distanceToSignal: 3000, x: 875, y: 160},
                    {distanceToSignal: 1500, x: 895, y: 160},
                    {distanceToSignal: 500, x: 995, y: 160},
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kl_B',
                signalPos: {x: '1010', y: '180'},
                trainPos: {x: '995', y: '180'},
                // ~3800 m PERON ~1800 m
                trainPosDistance: [
                    {distanceToSignal: 3000, x: 875, y: 180},
                    {distanceToSignal: 1500, x: 895, y: 180},
                    {distanceToSignal: 500, x: 995, y: 180},
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kl_D',
                signalPos: {x: '1035', y: '160'},
                trainPos: {x: '1050', y: '160'},
                trainPosDistance: [
                    // ~3600 m
                    {distanceToSignal: 2000, x: 1180, y: 120},
                    {distanceToSignal: 500, x: 1050, y: 160},
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kl_C',
                signalPos: {x: '1035', y: '180'},
                trainPos: {x: '1050', y: '180'},
                trainPosDistance: [
                    // ~3600 m
                    {distanceToSignal: 2000, x: 1180, y: 180},
                    {distanceToSignal: 500, x: 1050, y: 180},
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
                    pos: {x: 865, y: 130},
                    posFlipped: {x: 865, y: 135},
                    platforms: [
                        {pos: {x: 840, y: 145}, width: 50, height: 10},
                        {pos: {x: 840, y: 185}, width: 50, height: 10}
                    ]
                }
            },
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Gniewięcin APO',
                    prefix: 'Gn',
                    lcsControlledBy: 'Kozłów',
                    pos: {x: 757.5, y: 100},
                    posFlipped: {x: 757.5, y: 120}
                },
            },
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Klimontów APO',
                    prefix: 'Kl',
                    lcsControlledBy: 'Kozłów',
                    pos: {x: 1022.5, y: 100},
                    posFlipped: {x: 1022.5, y: 120}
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
                    'M1560,220 LR12 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T5 LEFT
                    'M1316,220 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    // T3 RIGHT
                    'M1575,180 LR12 SSL DOT4-2-3 SPR2 BUFF-R',
                    // T4 RIGHT
                    'M1575,120 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1165,140 DOT5-5-3 SPR5 LR80',
                    'M1165,160 DOT5-5-3 SPR5 LR80',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 2S - SW11/13 - T4a - SW24/28
                    'M1285,120 LR80 SWUP20 LR35 SPR10 LR100 SPR10 LR35 SWDN20 LR10 SWDN20',
                    //~ TOR 1Sp - T2a - TOR 2T
                    'M1285,140 LR90 SWUP20 LR25 SPR10 LR100 SPR10 LR25 SWDN20 LR70',
                    //~ TOR 2Sp - T1a - TOR 1T
                    'M1285,160 LR120 SPR10 LR100 SPR10 LR100',
                    //~ TOR 1S - T3 - SW26/27
                    'M1285,180 LR120 SPR10 LR100 SPR10 LR50 SWUP20',

                    //^ SW13 - T6a - SW24
                    'M1380,100 SWUP40 LR20 SPR10 LR100 SPR10 LR20 SWDN40',

                    //^ SW14/15 - T5 - SW22/23
                    'M1365,180 SWDN40 LR35 SPR10 LR100 SPR10 LR35 SWUP40',
                    //^ SW15/16 - T7 - SW12/22
                    'M1380,220 SWDN20 LR20 SPR10 LR100 SPR10 LR20 SWUP20',

                    //? SWITCHES

                    //? 1/3 - 9/11
                    'M1305,120 SWDN20 LR40 SWUP20',
                    //? CROSS 5/6/7/8
                    'M1320,140 CROSS',
                    //? 2/4 - 10/12
                    'M1305,180 SWUP20 LR40 SWDN20',

                    //? CROSS 30/31/32/33
                    'M1590,140 CROSS',
                ]
            },
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Kz_A',
                signalPos: {x: '1285', y: '120'},
                trainPos: {x: '1270', y: '120'},
                trainPosDistance: [
                    // ~3600 m
                    {distanceToSignal: 2000, x: 1140, y: 160},
                    {distanceToSignal: 500, x: 1270, y: 120},
                ],
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_B',
                signalPos: {x: '1285', y: '140'},
                trainPos: {x: '1270', y: '140'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: 'Kz_C',
                signalPos: {x: '1285', y: '160'},
                trainPos: {x: '1270', y: '160'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard'
            },
            {
                signalName: 'Kz_D',
                signalPos: {x: '1285', y: '180'},
                trainPos: {x: '1270', y: '180'},
                trainPosDistance: [
                    // ~3600 m
                    {distanceToSignal: 2000, x: 1140, y: 180},
                    {distanceToSignal: 500, x: 1270, y: 180},
                ],
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Kz_G6',
                signalPos: {x: '1405', y: '60'},
                trainPos: {x: '1420', y: '60'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_G4',
                signalPos: {x: '1405', y: '100'},
                trainPos: {x: '1420', y: '100'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_G2',
                signalPos: {x: '1405', y: '120'},
                trainPos: {x: '1420', y: '120'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_F1',
                signalPos: {x: '1405', y: '160'},
                trainPos: {x: '1420', y: '160'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_F3',
                signalPos: {x: '1405', y: '180'},
                trainPos: {x: '1420', y: '180'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_F5',
                signalPos: {x: '1405', y: '220'},
                trainPos: {x: '1420', y: '220'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_F7',
                signalPos: {x: '1405', y: '240'},
                trainPos: {x: '1420', y: '240'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },

            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Kz_R6',
                signalPos: {x: '1525', y: '60'},
                trainPos: {x: '1510', y: '60'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_R4',
                signalPos: {x: '1525', y: '100'},
                trainPos: {x: '1510', y: '100'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_R2',
                signalPos: {x: '1525', y: '120'},
                trainPos: {x: '1510', y: '120'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_S1',
                signalPos: {x: '1525', y: '160'},
                trainPos: {x: '1510', y: '160'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_S3',
                signalPos: {x: '1525', y: '180'},
                trainPos: {x: '1510', y: '180'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_S5',
                signalPos: {x: '1525', y: '220'},
                trainPos: {x: '1510', y: '220'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kz_S7',
                signalPos: {x: '1525', y: '240'},
                trainPos: {x: '1510', y: '240'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Kz_X',
                signalPos: {x: '1625', y: '140'},
                trainPos: {x: '1640', y: '140'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kz_Y',
                signalPos: {x: '1625', y: '160'},
                trainPos: {x: '1640', y: '160'},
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
                    pos: {x: 1465, y: 30},
                    posFlipped: {x: 1465, y: 270}
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: {x: 1335, y: 70},
                    rotation: 180,
                },
                platforms: [
                    {label: 'Peron I', width: 82.5, height: 25, pos: {x: 1430, y: 67.5}},
                    {label: 'Peron II', width: 82.5, height: 25, pos: {x: 1430, y: 127.5}},
                    {label: 'Peron III', width: 82.5, height: 25, pos: {x: 1430, y: 187.5}},
                ],
                trackLabels: [
                    {text: '6a', pos: {x: 1465, y: 60}},
                    {text: '4a', pos: {x: 1465, y: 100}},
                    {text: '2a', pos: {x: 1465, y: 120}},
                    {text: '1a', pos: {x: 1465, y: 160}},
                    {text: '3', pos: {x: 1465, y: 180}},
                    {text: '5', pos: {x: 1465, y: 220}},
                    {text: '7', pos: {x: 1465, y: 240}},
                ]
            },
        ]
    },
    "KOZLOW_TUNEL_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1635,140 ABS100-20-4',
                    'M1635,160 ABS100-20-4',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'L62_2640N',
                signalPos: {x: '1745', y: '140'},
                trainPos: {x: '1730', y: '140'},
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
                withW22: true,
            },
            {
                signalName: 'L62_2639',
                signalPos: {x: '1745', y: '160'},
                trainPos: {x: '1730', y: '160'},
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
                withW22: true,
            },
            {
                signalName: 'L62_2646',
                signalPos: {x: '1745', y: '140'},
                trainPos: {x: '1760', y: '140'},
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'L62_2645N',
                signalPos: {x: '1745', y: '160'},
                trainPos: {x: '1760', y: '160'},
                signalType: 'abs_last',
                signalDirectionOnMap: 'left',
            },

            {
                signalName: 'L62_2650N',
                signalPos: {x: '1865', y: '140'},
                trainPos: {x: '1850', y: '140'},
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
                withW22: true,
            },
            {
                signalName: 'L62_2649',
                signalPos: {x: '1865', y: '160'},
                trainPos: {x: '1850', y: '160'},
                signalType: 'abs_standard',
                signalDirectionOnMap: 'right',
                withW22: true,
            },
            {
                signalName: 'L62_2656',
                signalPos: {x: '1865', y: '140'},
                trainPos: {x: '1880', y: '140'},
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'L62_2655N',
                signalPos: {x: '1865', y: '160'},
                trainPos: {x: '1880', y: '160'},
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
            },

            {
                signalName: 'L62_2664N',
                signalPos: {x: '1985', y: '140'},
                trainPos: {x: '1970', y: '140'},
                signalType: 'abs_last',
                signalDirectionOnMap: 'right',
                withW22: true,
            },
            {
                signalName: 'L62_2663',
                signalPos: {x: '1985', y: '160'},
                trainPos: {x: '1970', y: '160'},
                signalType: 'abs_last',
                signalDirectionOnMap: 'right',
                withW22: true,
            },
            {
                signalName: 'L62_2666',
                signalPos: {x: '1985', y: '140'},
                trainPos: {x: '2000', y: '140'},
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'L62_2665N',
                signalPos: {x: '1985', y: '160'},
                trainPos: {x: '2000', y: '160'},
                signalType: 'abs_standard',
                signalDirectionOnMap: 'left',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    {text: '2646', pos: {x: 1685, y: 140}},
                    {text: '2631', pos: {x: 1685, y: 160}},
                    {text: '2656', pos: {x: 1805, y: 140}},
                    {text: '2639', pos: {x: 1805, y: 160}},
                    {text: '2666', pos: {x: 1925, y: 140}},
                    {text: '2649', pos: {x: 1925, y: 160}},
                    {text: '2676', pos: {x: 2045, y: 140}},
                    {text: '2663', pos: {x: 2045, y: 160}},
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
                    'M2130,120 LL15 BUFF-L',
                    // BUFFER RIGHT TRACK 4
                    'M2320,120 LR15 BUFF-R',

                    // T11
                    'M2255,240 BUFF-L SPR2 LR30 SSR SPR2 LR6 DERAILER LR15',

                    // EOT
                    'M2375,200 BUFF-L SPR2 LR10 SWDN20',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    //~ TOR 2K - 2a/2b - TOR 2M
                    'M2105,140 LR40 SPR10 LR140 SPR10 LR105',
                    //~ TOR 1K - 1a/1b - TOR 1M
                    'M2105,160 LR40 SPR10 LR140 SPR10 LR105',

                    //^ SW1/2 - 4a/4b - SW11/12 - SW14/16 - SW22/23
                    'M2125,140 SWUP20 LR15 SPR10 LR140 SPR10 LR15 SWDN20 LR20 SWDN20 LR20 SWUP20',

                    //~ SW13/15 - TOR 1C
                    'M2325,160 SWDN80 LR80',
                    //~ SW21 - TOR 2C
                    'M2360,160 SWDN60 LR45',
                    //? SW24/25
                    'M2375,220 SWDN20',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2420,220 LR80 SPR5 DOT5-5-3',
                    'M2420,240 LR80 SPR5 DOT5-5-3',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'Tl_A',
                signalPos: {x: '2105', y: '140'},
                trainPos: {x: '2090', y: '140'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Tl_B',
                signalPos: {x: '2105', y: '160'},
                trainPos: {x: '2090', y: '160'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

            {
                signalName: 'Tl_E',
                signalPos: {x: '2145', y: '120'},
                trainPos: {x: '2160', y: '120'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_D',
                signalPos: {x: '2145', y: '140'},
                trainPos: {x: '2160', y: '140'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_C',
                signalPos: {x: '2145', y: '160'},
                trainPos: {x: '2160', y: '160'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },

            {
                signalName: 'Tl_G',
                signalPos: {x: '2305', y: '120'},
                trainPos: {x: '2290', y: '120'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Tl_H',
                signalPos: {x: '2305', y: '140'},
                trainPos: {x: '2290', y: '140'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Tl_J',
                signalPos: {x: '2305', y: '160'},
                trainPos: {x: '2290', y: '160'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },

            {
                signalName: 'Tl_S',
                signalPos: {x: '2410', y: '140'},
                trainPos: {x: '2425', y: '140'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_R',
                signalPos: {x: '2410', y: '160'},
                trainPos: {x: '2425', y: '160'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_N',
                signalPos: {x: '2410', y: '220'},
                trainPos: {x: '2425', y: '220'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Tl_M',
                signalPos: {x: '2410', y: '240'},
                trainPos: {x: '2425', y: '240'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'left',
            },

            //? Entry-Signals Charsznica
            {
                signalName: 'Ch_X',
                invisibleSignal: true,
                signalPos: {x: '2535', y: '220'},
                trainPos: {x: '2515', y: '220'},
                signalType: 'station_standard',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Ch_A',
                invisibleSignal: true,
                signalPos: {x: '2535', y: '240'},
                trainPos: {x: '2515', y: '240'},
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
                    pos: {x: 2250, y: 90},
                    posFlipped: {x: 2250, y: 270}
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: {x: 2245, y: 180},
                    rotation: 0,
                },
                platforms: [
                    {label: 'Peron I', width: 80, height: 10, pos: {x: 2157, y: 145}},
                ],
                trackLabels: [
                    {text: '4a', pos: {x: 2190, y: 120}},
                    {text: '2a', pos: {x: 2190, y: 140}},
                    {text: '1a', pos: {x: 2190, y: 160}},
                    {text: '4b', pos: {x: 2260, y: 120}},
                    {text: '2b', pos: {x: 2260, y: 140}},
                    {text: '1b', pos: {x: 2260, y: 160}},
                ]
            },
        ]
    },
    "TUNEL_MIECHOW_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2420,140 LR100 SPR10 LR10 TEND',
                    'M2420,160 LR100 SPR10 LR10 TEND',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'L8_2700N',
                signalPos: {x: '2530', y: '140'},
                trainPos: {x: '2515', y: '140'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2699',
                signalPos: {x: '2530', y: '160'},
                trainPos: {x: '2515', y: '160'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    {text: '2704', pos: {x: 2470, y: 140}},
                    {text: '2693', pos: {x: 2470, y: 160}},
                ]
            }
        ]
    },


    "TUNEL_MIECHOW_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M10,450 TSTART LR10 SPR10 ABS100-20-5',
                    'M10,470 TSTART LR10 SPR10 ABS100-20-5',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'L8_2704',
                signalPos: {x: '30', y: '460'},
                trainPos: {x: '45', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L8_2703N',
                signalPos: {x: '30', y: '480'},
                trainPos: {x: '45', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },

            {
                signalName: 'L8_2720N',
                signalPos: {x: '150', y: '460'},
                trainPos: {x: '135', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2719',
                signalPos: {x: '150', y: '480'},
                trainPos: {x: '135', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2722',
                signalPos: {x: '150', y: '460'},
                trainPos: {x: '165', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2721N',
                signalPos: {x: '150', y: '480'},
                trainPos: {x: '165', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_2730N',
                signalPos: {x: '270', y: '460'},
                trainPos: {x: '255', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2731',
                signalPos: {x: '270', y: '480'},
                trainPos: {x: '255', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2734',
                signalPos: {x: '270', y: '460'},
                trainPos: {x: '285', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2733N',
                signalPos: {x: '270', y: '480'},
                trainPos: {x: '285', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_2744N',
                signalPos: {x: '390', y: '460'},
                trainPos: {x: '375', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2745',
                signalPos: {x: '390', y: '480'},
                trainPos: {x: '375', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2744',
                signalPos: {x: '390', y: '460'},
                trainPos: {x: '405', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2745N',
                signalPos: {x: '390', y: '480'},
                trainPos: {x: '405', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_2756N',
                signalPos: {x: '510', y: '460'},
                trainPos: {x: '495', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L8_2757',
                signalPos: {x: '510', y: '480'},
                trainPos: {x: '495', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L8_2756',
                signalPos: {x: '510', y: '460'},
                trainPos: {x: '525', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2757N',
                signalPos: {x: '510', y: '480'},
                trainPos: {x: '525', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Dziadówki',
                    pos: {x: 190, y: 430},
                    posFlipped: {x: 195, y: 430},
                    platforms: [
                        {pos: {x: 165, y: 445}, width: 50, height: 10},
                        {pos: {x: 165, y: 485}, width: 50, height: 10}
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    {text: '2722', pos: {x: 90, y: 460}},
                    {text: '2699', pos: {x: 90, y: 480}},
                    {text: '2734', pos: {x: 210, y: 460}},
                    {text: '2719', pos: {x: 210, y: 480}},
                    {text: '2744', pos: {x: 330, y: 460}},
                    {text: '2731', pos: {x: 330, y: 480}},
                    {text: '2756', pos: {x: 450, y: 460}},
                    {text: '2745', pos: {x: 450, y: 480}},
                    {text: '2766', pos: {x: 570, y: 460}},
                    {text: '2757', pos: {x: 570, y: 480}},
                ]
            }
        ]
    },
    "2592_Mi_MIECHOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T4 LEFT
                    'M620,440 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10',
                    // SW6ab - Wk2
                    'M685,440 SWUP20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // Wk3 - SW13cd
                    'M777,420 BUFF-L SPR2 DOT4-2-3 SSR LR15 DERAILER LR10 SWDN20',
                    'M777,400 BUFF-L SPR2 DOT4-2-3 SSR LR5 SWDN20',
                    // T4 RIGHT
                    'M860,440 LR35 SSL DOT5-2-3 SPR2 BUFF-R',
                    'M860,420 BUFF-L LR10 SWDN20',
                    'M885,440 SWUP20 LR5 SSL DOT5-2-3 SPR2 BUFF-R',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW1 - T4 - SW16
                    'M645,480 SWUP20 LR15 SWUP20 LR35 SPR10 LR100 SPR10 LR35 SWDN20',
                    // TOR 2T - T2 - TOR 2S
                    'M630,460 LR75 SPR10 LR100 SPR10 LR90',
                    // TOR 1T - T1 - TOR 1S
                    'M630,480 LR75 SPR10 LR100 SPR10 LR90',
                    // SW7 - T3 - SW18
                    'M665,480 SWDN20 LR35 SPR10 LR100 SPR10 LR15 SWUP20',
                    // CROSS
                    'M880,460 CROSS',

                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: 'Mi_A',
                signalPos: {x: '630', y: '460'},
                trainPos: {x: '615', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Mi_B',
                signalPos: {x: '630', y: '480'},
                trainPos: {x: '615', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: 'Mi_F',
                signalPos: {x: '705', y: '440'},
                trainPos: {x: '720', y: '440'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Mi_E',
                signalPos: {x: '705', y: '460'},
                trainPos: {x: '720', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Mi_D',
                signalPos: {x: '705', y: '480'},
                trainPos: {x: '720', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Mi_C',
                signalPos: {x: '705', y: '500'},
                trainPos: {x: '720', y: '500'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'Mi_J',
                signalPos: {x: '825', y: '440'},
                trainPos: {x: '810', y: '440'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Mi_K',
                signalPos: {x: '825', y: '460'},
                trainPos: {x: '810', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Mi_L',
                signalPos: {x: '825', y: '480'},
                trainPos: {x: '810', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: 'Mi_M',
                signalPos: {x: '825', y: '500'},
                trainPos: {x: '810', y: '500'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: 'Mi_O',
                signalPos: {x: '915', y: '460'},
                trainPos: {x: '930', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: 'Mi_N',
                signalPos: {x: '915', y: '480'},
                trainPos: {x: '930', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },

        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Miechów',
                    prefix: 'Mi',
                    pos: {x: 770, y: 350},
                    posFlipped: {x: 770, y: 350}
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: {x: 725, y: 390},
                    rotation: 180,
                },
                platforms: [
                    {label: 'Peron II', width: 60, height: 10, pos: {x: 725, y: 425}},
                    {label: 'Peron I', width: 80, height: 10, pos: {x: 725, y: 465}},
                ],
                trackLabels: [
                    {text: '4', pos: {x: 765, y: 440}},
                    {text: '2', pos: {x: 765, y: 460}},
                    {text: '1', pos: {x: 765, y: 480}},
                    {text: '3', pos: {x: 765, y: 500}},
                ]
            },
        ]
    },
    "MIECHOW_SLOMNIKI": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M925,460 ABS100-20-8',
                    'M925,480 ABS100-20-8',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'L8_2798N',
                signalPos: {x: '1035', y: '460'},
                trainPos: {x: '1020', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2799',
                signalPos: {x: '1035', y: '480'},
                trainPos: {x: '1020', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2798',
                signalPos: {x: '1035', y: '460'},
                trainPos: {x: '1050', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L8_2799N',
                signalPos: {x: '1035', y: '480'},
                trainPos: {x: '1050', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },

            {
                signalName: 'L8_2812N',
                signalPos: {x: '1155', y: '460'},
                trainPos: {x: '1140', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2811',
                signalPos: {x: '1155', y: '480'},
                trainPos: {x: '1140', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2812',
                signalPos: {x: '1155', y: '460'},
                trainPos: {x: '1170', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2811N',
                signalPos: {x: '1155', y: '480'},
                trainPos: {x: '1170', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_2828N',
                signalPos: {x: '1275', y: '460'},
                trainPos: {x: '1260', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2827',
                signalPos: {x: '1275', y: '480'},
                trainPos: {x: '1260', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2828',
                signalPos: {x: '1275', y: '460'},
                trainPos: {x: '1290', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2827N',
                signalPos: {x: '1275', y: '480'},
                trainPos: {x: '1290', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_2842N',
                signalPos: {x: '1395', y: '460'},
                trainPos: {x: '1380', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2843',
                signalPos: {x: '1395', y: '480'},
                trainPos: {x: '1380', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2842',
                signalPos: {x: '1395', y: '460'},
                trainPos: {x: '1410', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2843N',
                signalPos: {x: '1395', y: '480'},
                trainPos: {x: '1410', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_2858N',
                signalPos: {x: '1515', y: '460'},
                trainPos: {x: '1500', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2857',
                signalPos: {x: '1515', y: '480'},
                trainPos: {x: '1500', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2858',
                signalPos: {x: '1515', y: '460'},
                trainPos: {x: '1530', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2857N',
                signalPos: {x: '1515', y: '480'},
                trainPos: {x: '1530', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_2868N',
                signalPos: {x: '1635', y: '460'},
                trainPos: {x: '1620', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2869',
                signalPos: {x: '1635', y: '480'},
                trainPos: {x: '1620', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2868',
                signalPos: {x: '1635', y: '460'},
                trainPos: {x: '1650', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2869N',
                signalPos: {x: '1635', y: '480'},
                trainPos: {x: '1650', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_2882N',
                signalPos: {x: '1755', y: '460'},
                trainPos: {x: '1740', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L8_2883',
                signalPos: {x: '1755', y: '480'},
                trainPos: {x: '1740', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L8_2882',
                signalPos: {x: '1755', y: '460'},
                trainPos: {x: '1770', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2883N',
                signalPos: {x: '1755', y: '480'},
                trainPos: {x: '1770', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Kamieńczyce',
                    pos: {x: 1095, y: 430},
                    posFlipped: {x: 1095, y: 430},
                    platforms: [
                        {pos: {x: 1070, y: 445}, width: 50, height: 10},
                        {pos: {x: 1070, y: 485}, width: 50, height: 10}
                    ]
                }
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Szczepanowice',
                    pos: {x: 1335, y: 430},
                    posFlipped: {x: 1335, y: 430},
                    platforms: [
                        {pos: {x: 1310, y: 445}, width: 50, height: 10},
                        {pos: {x: 1310, y: 485}, width: 50, height: 10}
                    ]
                }
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Smroków',
                    pos: {x: 1695, y: 430},
                    posFlipped: {x: 1680, y: 430},
                    platforms: [
                        {pos: {x: 1670, y: 445}, width: 50, height: 10},
                        {pos: {x: 1670, y: 485}, width: 50, height: 10}
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    {text: '2798', pos: {x: 975, y: 460}},
                    {text: '2783', pos: {x: 975, y: 480}},
                    {text: '2812', pos: {x: 1095, y: 460}},
                    {text: '2799', pos: {x: 1095, y: 480}},
                    {text: '2828', pos: {x: 1215, y: 460}},
                    {text: '2811', pos: {x: 1215, y: 480}},
                    {text: '2842', pos: {x: 1335, y: 460}},
                    {text: '2827', pos: {x: 1335, y: 480}},
                    {text: '2858', pos: {x: 1455, y: 460}},
                    {text: '2843', pos: {x: 1455, y: 480}},
                    {text: '2868', pos: {x: 1575, y: 460}},
                    {text: '2857', pos: {x: 1575, y: 480}},
                    {text: '2882', pos: {x: 1695, y: 460}},
                    {text: '2869', pos: {x: 1695, y: 480}},
                    {text: '2898', pos: {x: 1815, y: 460}},
                    {text: '2883', pos: {x: 1815, y: 480}},
                ]
            }
        ]
    },
    "3923_Sm_SLOMNIKI": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // SW9/10 - T6
                    'M1945,440 SWUP20 LR10 SWUP20 LR10 SSL DOT5-2-3 SPR2 BUFF-R',

                    'M1910,420 BUFF-L SPR2 DOT5-2-3 SSR LR10',
                    'M1925,400 BUFF-L SPR2 DOT5-2-3 SSR LR10',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW7 - T4 - SW15cd
                    'M1925,460 SWUP20 LR35 SPR10 LR100 SPR10 LR15 SWDN20',
                    // TOR 2M - T2 - TOR 2N
                    'M1875,460 LR90 SPR10 LR100 SPR10 LR70',
                    // TOR 1M - T1 - TOR 1N
                    'M1875,480 LR90 SPR10 LR100 SPR10 LR70',
                    // SW8 - T3 - SW16cd
                    'M1925,480 SWDN20 LR35 SPR10 LR100 SPR10 LR15 SWUP20',

                    // CROSS LEFT
                    'M1890,460 CROSS',
                    // CROSS RIGHT
                    'M2120,460 CROSS',

                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: '3923_Sm_A',
                signalPos: {x: '1875', y: '460'},
                trainPos: {x: '1860', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '3923_Sm_B',
                signalPos: {x: '1875', y: '480'},
                trainPos: {x: '1860', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: '3923_Sm_F',
                signalPos: {x: '1965', y: '440'},
                trainPos: {x: '1980', y: '440'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '3923_Sm_E',
                signalPos: {x: '1965', y: '460'},
                trainPos: {x: '1980', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '3923_Sm_D',
                signalPos: {x: '1965', y: '480'},
                trainPos: {x: '1980', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '3923_Sm_C',
                signalPos: {x: '1965', y: '500'},
                trainPos: {x: '1980', y: '500'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: '3923_Sm_G',
                signalPos: {x: '2085', y: '440'},
                trainPos: {x: '2070', y: '440'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '3923_Sm_H',
                signalPos: {x: '2085', y: '460'},
                trainPos: {x: '2070', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '3923_Sm_J',
                signalPos: {x: '2085', y: '480'},
                trainPos: {x: '2070', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '3923_Sm_K',
                signalPos: {x: '2085', y: '500'},
                trainPos: {x: '2070', y: '500'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '3923_Sm_M',
                signalPos: {x: '2155', y: '460'},
                trainPos: {x: '2170', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '3923_Sm_L',
                signalPos: {x: '2155', y: '480'},
                trainPos: {x: '2170', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },

        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Słomniki',
                    prefix: 'Sm',
                    pos: {x: 2020, y: 365},
                    posFlipped: {x: 2020, y: 365}
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: {x: 2055, y: 398},
                    rotation: 180,
                },
                platforms: [
                    {label: 'Peron II', width: 60, height: 10, pos: {x: 1995, y: 425}},
                    {label: 'Peron I', width: 60, height: 10, pos: {x: 1995, y: 465}},
                ],
                trackLabels: [
                    {text: '4', pos: {x: 2025, y: 440}},
                    {text: '2', pos: {x: 2025, y: 460}},
                    {text: '1', pos: {x: 2025, y: 480}},
                    {text: '3', pos: {x: 2025, y: 500}},
                ]
            },
        ]
    },
    "SLOMNIKI_NIEDZWIEDZ_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2165,460 ABS100-20-2 SPR10 LR10 TEND',
                    'M2165,480 ABS100-20-2 SPR10 LR10 TEND',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'L8_2924N',
                signalPos: {x: '2275', y: '460'},
                trainPos: {x: '2260', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2925',
                signalPos: {x: '2275', y: '480'},
                trainPos: {x: '2260', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2924',
                signalPos: {x: '2275', y: '460'},
                trainPos: {x: '2290', y: '460'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2925N',
                signalPos: {x: '2275', y: '480'},
                trainPos: {x: '2290', y: '480'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_2936N',
                signalPos: {x: '2395', y: '460'},
                trainPos: {x: '2380', y: '460'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2935',
                signalPos: {x: '2395', y: '480'},
                trainPos: {x: '2380', y: '480'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Słomniki Miasto',
                    pos: {x: 2235, y: 430},
                    posFlipped: {x: 2235, y: 430},
                    platforms: [
                        {pos: {x: 2210, y: 445}, width: 50, height: 10},
                        {pos: {x: 2210, y: 485}, width: 50, height: 10}
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    {text: '2924', pos: {x: 2215, y: 460}},
                    {text: '2911', pos: {x: 2215, y: 480}},
                    {text: '2936', pos: {x: 2335, y: 460}},
                    {text: '2925', pos: {x: 2335, y: 480}},
                ]
            }
        ]
    },


    "SLOMNIKI_NIEDZWIEDZ_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M10,710 TSTART LR10 SPR10 LR100',
                    'M10,730 TSTART LR10 SPR10 LR100',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'L8_2936',
                signalPos: {x: '30', y: '720'},
                trainPos: {x: '45', y: '720'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2935N',
                signalPos: {x: '30', y: '740'},
                trainPos: {x: '45', y: '740'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    {text: '2948', pos: {x: 90, y: 720}},
                    {text: '2935', pos: {x: 90, y: 740}},
                ]
            }
        ]
    },
    "2820_Nd_NIEDZWIEDZ": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T7
                    'M225,780 SWDN20 LR10 DERAILER LR5 SSL SPR2 DOT5-2-11 SPR2 SSR LR5 DERAILER LR10 SWUP20',
                    // T5 LEFT
                    'M130,780 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR20 DERAILER LR6',
                    'M180,780 SWDN40 LR5 DERAILER LR5 SSL DOT5-2-3',
                    // T5 RIGHT
                    'M400,780 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',

                    'M220,720 SWUP20 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 2S - T2 - TOR 2Z
                    'M150,720 LR95 SPR10 LR100 SPR10 LR115',
                    // TOR 1S - T1 - TOR 1Z
                    'M150,740 LR95 SPR10 LR100 SPR10 LR115',
                    // SW1 - T3 - SW25/27
                    'M165,720 SWDN20 LR15 SWDN20 LR55 SPR10 LR100 SPR10 LR55 SWUP20 LR15 SWUP20 LR15 SWDN20',
                    // SW9 - T5 - SW21ab/22
                    'M205,760 SWDN20 LR35 SPR10 LR100 SPR10 LR35 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: '2820_Nd_A',
                signalPos: {x: '150', y: '720'},
                trainPos: {x: '135', y: '720'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '2820_Nd_B',
                signalPos: {x: '150', y: '740'},
                trainPos: {x: '135', y: '740'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: '2820_Nd_G',
                signalPos: {x: '245', y: '720'},
                trainPos: {x: '260', y: '720'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '2820_Nd_F',
                signalPos: {x: '245', y: '740'},
                trainPos: {x: '260', y: '740'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '2820_Nd_E',
                signalPos: {x: '245', y: '760'},
                trainPos: {x: '260', y: '760'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '2820_Nd_D',
                signalPos: {x: '245', y: '780'},
                trainPos: {x: '260', y: '780'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: '2820_Nd_K',
                signalPos: {x: '365', y: '720'},
                trainPos: {x: '350', y: '720'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '2820_Nd_L',
                signalPos: {x: '365', y: '740'},
                trainPos: {x: '350', y: '740'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '2820_Nd_M',
                signalPos: {x: '365', y: '760'},
                trainPos: {x: '350', y: '760'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '2820_Nd_N',
                signalPos: {x: '365', y: '780'},
                trainPos: {x: '350', y: '780'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '2820_Nd_R',
                signalPos: {x: '480', y: '720'},
                trainPos: {x: '495', y: '720'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '2820_Nd_P',
                signalPos: {x: '480', y: '740'},
                trainPos: {x: '495', y: '740'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Niedźwiedź',
                    prefix: 'Nd',
                    pos: {x: 305, y: 670},
                    posFlipped: {x: 305, y: 670}
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: {x: 190, y: 790},
                    rotation: 0,
                },
                platforms: [
                    {label: 'Peron I', width: 60, height: 10, pos: {x: 285, y: 725}},
                ],
                trackLabels: [
                    {text: '2', pos: {x: 305, y: 720}},
                    {text: '1', pos: {x: 305, y: 740}},
                    {text: '3', pos: {x: 305, y: 760}},
                    {text: '5', pos: {x: 305, y: 780}},
                    {text: '7', pos: {x: 305, y: 800}},
                ]
            },
        ]
    },
    "NIEDZWIEDZ_ZASTOW": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M490,720 ABS100-20-8',
                    'M490,740 ABS100-20-8',
                ]
            }
        ],
        "SIGNALS": [
            {
                signalName: 'L8_2982N',
                signalPos: {x: '600', y: '720'},
                trainPos: {x: '585', y: '720'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2981',
                signalPos: {x: '600', y: '740'},
                trainPos: {x: '585', y: '740'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2984',
                signalPos: {x: '600', y: '720'},
                trainPos: {x: '615', y: '720'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2983N',
                signalPos: {x: '600', y: '740'},
                trainPos: {x: '615', y: '740'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_2994N',
                signalPos: {x: '720', y: '720'},
                trainPos: {x: '705', y: '720'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2993',
                signalPos: {x: '720', y: '740'},
                trainPos: {x: '705', y: '740'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2994',
                signalPos: {x: '720', y: '720'},
                trainPos: {x: '735', y: '720'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2993N',
                signalPos: {x: '720', y: '740'},
                trainPos: {x: '735', y: '740'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_3008N',
                signalPos: {x: '840', y: '720'},
                trainPos: {x: '825', y: '720'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3007',
                signalPos: {x: '840', y: '740'},
                trainPos: {x: '825', y: '740'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3008',
                signalPos: {x: '840', y: '720'},
                trainPos: {x: '855', y: '720'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3007N',
                signalPos: {x: '840', y: '740'},
                trainPos: {x: '855', y: '740'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_3018N',
                signalPos: {x: '960', y: '720'},
                trainPos: {x: '945', y: '720'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3017',
                signalPos: {x: '960', y: '740'},
                trainPos: {x: '945', y: '740'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3018',
                signalPos: {x: '960', y: '720'},
                trainPos: {x: '975', y: '720'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3017N',
                signalPos: {x: '960', y: '740'},
                trainPos: {x: '975', y: '740'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_3028', // in-game error
                signalPos: {x: '1080', y: '720'},
                trainPos: {x: '1065', y: '720'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3029',
                signalPos: {x: '1080', y: '740'},
                trainPos: {x: '1065', y: '740'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3032',
                signalPos: {x: '1080', y: '720'},
                trainPos: {x: '1095', y: '720'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3031N',
                signalPos: {x: '1080', y: '740'},
                trainPos: {x: '1095', y: '740'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_3044N',
                signalPos: {x: '1200', y: '720'},
                trainPos: {x: '1185', y: '720'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3043',
                signalPos: {x: '1200', y: '740'},
                trainPos: {x: '1185', y: '740'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3044',
                signalPos: {x: '1200', y: '720'},
                trainPos: {x: '1215', y: '720'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3043N',
                signalPos: {x: '1200', y: '740'},
                trainPos: {x: '1215', y: '740'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: 'L8_3058N',
                signalPos: {x: '1320', y: '720'},
                trainPos: {x: '1305', y: '720'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3057',
                signalPos: {x: '1320', y: '740'},
                trainPos: {x: '1305', y: '740'},
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3058',
                signalPos: {x: '1320', y: '720'},
                trainPos: {x: '1335', y: '720'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_3057N',
                signalPos: {x: '1320', y: '740'},
                trainPos: {x: '1335', y: '740'},
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Goszcza',
                    pos: {x: 660, y: 690},
                    posFlipped: {x: 660, y: 690},
                    platforms: [
                        {pos: {x: 635, y: 725}, width: 50, height: 10},
                    ]
                }
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Łuczyce',
                    pos: {x: 900, y: 690},
                    posFlipped: {x: 900, y: 690},
                    platforms: [
                        {pos: {x: 875, y: 705}, width: 50, height: 10},
                        {pos: {x: 875, y: 745}, width: 50, height: 10},
                    ]
                }
            },
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Baranówka',
                    pos: {x: 1160, y: 690},
                    posFlipped: {x: 1160, y: 690},
                    platforms: [
                        {pos: {x: 1135, y: 725}, width: 50, height: 10},
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    {text: '2984', pos: {x: 540, y: 720}},
                    {text: '2971', pos: {x: 540, y: 740}},
                    {text: '2994', pos: {x: 660, y: 720}},
                    {text: '2981', pos: {x: 660, y: 740}},
                    {text: '3008', pos: {x: 780, y: 720}},
                    {text: '2993', pos: {x: 780, y: 740}},
                    {text: '3018', pos: {x: 900, y: 720}},
                    {text: '3007', pos: {x: 900, y: 740}},
                    {text: '3032', pos: {x: 1020, y: 720}},
                    {text: '3017', pos: {x: 1020, y: 740}},
                    {text: '3044', pos: {x: 1140, y: 720}},
                    {text: '3029', pos: {x: 1140, y: 740}},
                    {text: '3058', pos: {x: 1260, y: 720}},
                    {text: '3034', pos: {x: 1260, y: 740}},
                    {text: '3068', pos: {x: 1380, y: 720}},
                    {text: '3057', pos: {x: 1380, y: 740}},
                ]
            }
        ]
    },
    "5251_Zs_ZASTOW": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T4 RIGHT
                    'M1650,700 LR15 BUFF-R',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW6 - T4 - SW11
                    'M1495,720 SWUP20 LR15 SPR10 LR100 SPR10 LR15 SWDN20',
                    // TOR 2N - T2 - TOR 2R
                    'M1440,720 LR75 SPR10 LR100 SPR10 LR70',
                    // TOR 1N - T1 - TOR 1R
                    'M1440,740 LR75 SPR10 LR100 SPR10 LR70',
                    // SW1/2 - T3 - SW12
                    'M1455,740 SWUP20 LR15 SWDN20 LR15 SWDN20 LR15 SPR10 LR100 SPR10 LR15 SWUP20',
                    // CROSS
                    'M1670,720 CROSS',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: '5251_Zs_A',
                signalPos: {x: '1440', y: '720'},
                trainPos: {x: '1425', y: '720'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '5251_Zs_B',
                signalPos: {x: '1440', y: '740'},
                trainPos: {x: '1425', y: '740'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: '5251_Zs_F',
                signalPos: {x: '1515', y: '700'},
                trainPos: {x: '1530', y: '700'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '5251_Zs_E',
                signalPos: {x: '1515', y: '720'},
                trainPos: {x: '1530', y: '720'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '5251_Zs_D',
                signalPos: {x: '1515', y: '740'},
                trainPos: {x: '1530', y: '740'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '5251_Zs_C',
                signalPos: {x: '1515', y: '760'},
                trainPos: {x: '1530', y: '760'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: '5251_Zs_H',
                signalPos: {x: '1635', y: '700'},
                trainPos: {x: '1620', y: '700'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '5251_Zs_J',
                signalPos: {x: '1635', y: '720'},
                trainPos: {x: '1620', y: '720'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '5251_Zs_K',
                signalPos: {x: '1635', y: '740'},
                trainPos: {x: '1620', y: '740'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '5251_Zs_L',
                signalPos: {x: '1635', y: '760'},
                trainPos: {x: '1620', y: '760'},
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '5251_Zs_R',
                signalPos: {x: '1705', y: '720'},
                trainPos: {x: '1720', y: '720'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '5251_Zs_P',
                signalPos: {x: '1705', y: '740'},
                trainPos: {x: '1720', y: '740'},
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Zastów',
                    prefix: 'Zs',
                    pos: {x: 1575, y: 665},
                    posFlipped: {x: 1575, y: 665}
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: {x: 1663, y: 750},
                    rotation: 0,
                },
                platforms: [
                    {label: 'Peron I', width: 60, height: 10, pos: {x: 1545, y: 725}},
                ],
                trackLabels: [
                    {text: '4', pos: {x: 1575, y: 700}},
                    {text: '2', pos: {x: 1575, y: 720}},
                    {text: '1', pos: {x: 1575, y: 740}},
                    {text: '3', pos: {x: 1575, y: 760}},
                ]
            },
        ]
    },
    "ZASTOW_RACIBOROWICE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1715,720 LR100',
                    'M1715,740 LR100',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "3475_Rc_RACIBOROWICE": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1850,700 BUFF-L LR15',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW3/4 - TOR1D
                    'M1840,740 SWUP20 LR15 SWUP20 LR15',
                    // TOR 2Z - TOR 2K
                    'M1825,720 LR55',
                    // TOR 1Z - TOR 1K
                    'M1825,740 LR55',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: '3475_Rc_A',
                signalPos: { x: '1825', y: '720' },
                trainPos: { x: '1810', y: '720' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '3475_Rc_B',
                signalPos: { x: '1825', y: '740' },
                trainPos: { x: '1810', y: '740' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '3475_Rc_E',
                signalPos: { x: '1880', y: '700' },
                trainPos: { x: '1895', y: '700' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '3475_Rc_D',
                signalPos: { x: '1880', y: '720' },
                trainPos: { x: '1895', y: '720' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '3475_Rc_C',
                signalPos: { x: '1880', y: '740' },
                trainPos: { x: '1895', y: '740' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Raciborowice',
                    prefix: 'Rc',
                    pos: { x: 1835, y: 678 },
                    posFlipped: { x: 1835, y: 678 }
                },
                dispatchingPost: {
                    type: 'relay',
                    pos: { x: 1825, y: 750 },
                    rotation: 0,
                },
            },
        ]
    },
    "RACIBOROWICE_DLUBNIA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1890,700 LR100 UTLU40 LL100',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: '783_Dl_C',
                signalPos: { x: '1880', y: '660' },
                trainPos: { x: '1895', y: '660' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": []
    },
    "783_Dl_DLUBNIA": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M1850,660 BUFF-L LR15',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1720,620 DOT5-5-10',
                    'M1720,640 DOT5-5-10',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    'M1840,620 SWDN20 LR15 SWDN20 LR15',
                    'M1825,620 LR55',
                    // TOR 1Z - TOR 1K
                    'M1825,640 LR55',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: '783_Dl_A',
                signalPos: { x: '1825', y: '620' },
                trainPos: { x: '1810', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '783_Dl_B',
                signalPos: { x: '1825', y: '640' },
                trainPos: { x: '1810', y: '640' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '783_Dl_E',
                signalPos: { x: '1880', y: '620' },
                trainPos: { x: '1895', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '783_Dl_D',
                signalPos: { x: '1880', y: '640' },
                trainPos: { x: '1895', y: '640' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '783_Dl_C',
                signalPos: { x: '1880', y: '660' },
                trainPos: { x: '1895', y: '660' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Dłubnia',
                    prefix: 'Dł',
                    pos: { x: 1855, y: 590 },
                    posFlipped: { x: 1855, y: 590 }
                },
            },
        ]
    },
    "DLUBNIA_KRAKOWBATOWICE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1890,620 LR100',
                    'M1890,640 LR100',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "RACIBOROWICE_KRAKOWBATOWICE": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M1890,720 LR100',
                    'M1890,740 LR100'
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "1937_BT_KRAKOWBATOWICE": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // T3 RIGHT
                    'M2260,760 LR15 BUFF-R',
                    // SW9 - Wk1
                    'M2105,760 SWDN20 LR10 DERAILER LR5 SSL DOT5-2-3',
                    // Wk2 - SW41
                    'M2219,600 DOT5-2-4 DERAILER LR5 SWDN20',

                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2380,620 DOT5-5-11',
                    'M2380,640 DOT5-5-11',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // TOR 1D - T8 - TOR1M
                    'M2000,620 LR125 SPR10 LR100 SPR10 LR115',
                    // TOR 2D - T6 - TOR2M
                    'M2010,640 LR115 SPR10 LR100 SPR10 LR125',
                    // SW12 - T4 - SW24
                    'M2105,720 SWUP20 LR15 SPR10 LR100 SPR10 LR15 SWDN20',
                    // TOR 2R - T2 - TOR 2P
                    'M2000,720 LR125 SPR10 LR100 SPR10 LR125',
                    // TOR 1R - T1 - TOR 1P
                    'M2000,740 LR125 SPR10 LR100 SPR10 LR125',
                    // SW101 - T3 - SW56
                    'M2025,740 SWUP20 LR35 SWDN20 LR15 SWDN20 LR35 SPR10 LR100 SPR10 LR15 SWUP20 LR15 SWUP20 LR35 SWUP80 LR15 SWUP20',

                    // SW43 - SW54
                    'M2280,620 SWDN20 LR15 SWDN80 LR35 SWDN20',
                    // SW2 - sW6cd
                    'M2025,620 SWDN20 LR15 SWDN80',
                    // SW6 - SW8
                    'M2065,640 SWUP20',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: '1937_BT_X',
                signalPos: { x: '2000', y: '620' },
                trainPos: { x: '1985', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_A',
                signalPos: { x: '2000', y: '640' },
                trainPos: { x: '1985', y: '640' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_B2',
                signalPos: { x: '2000', y: '720' },
                trainPos: { x: '1985', y: '720' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_B',
                signalPos: { x: '2000', y: '740' },
                trainPos: { x: '1985', y: '740' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: '1937_BT_J',
                signalPos: { x: '2000', y: '640' },
                trainPos: { x: '2015', y: '640' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },

            {
                signalName: '1937_BT_G',
                signalPos: { x: '2125', y: '620' },
                trainPos: { x: '2140', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_H',
                signalPos: { x: '2125', y: '640' },
                trainPos: { x: '2140', y: '640' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_E',
                signalPos: { x: '2125', y: '700' },
                trainPos: { x: '2140', y: '700' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_D',
                signalPos: { x: '2125', y: '720' },
                trainPos: { x: '2140', y: '720' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_F',
                signalPos: { x: '2125', y: '740' },
                trainPos: { x: '2140', y: '740' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_C',
                signalPos: { x: '2125', y: '760' },
                trainPos: { x: '2140', y: '760' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: '1937_BT_L',
                signalPos: { x: '2245', y: '620' },
                trainPos: { x: '2230', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_M',
                signalPos: { x: '2245', y: '640' },
                trainPos: { x: '2230', y: '640' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_N',
                signalPos: { x: '2245', y: '700' },
                trainPos: { x: '2230', y: '700' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_R',
                signalPos: { x: '2245', y: '720' },
                trainPos: { x: '2230', y: '720' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_O',
                signalPos: { x: '2245', y: '740' },
                trainPos: { x: '2230', y: '740' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_P',
                signalPos: { x: '2245', y: '760' },
                trainPos: { x: '2230', y: '760' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },

            {
                signalName: '1937_BT_Z1',
                signalPos: { x: '2370', y: '620' },
                trainPos: { x: '2355', y: '620' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '1937_BT_Z',
                signalPos: { x: '2370', y: '620' },
                trainPos: { x: '2385', y: '620' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_V',
                signalPos: { x: '2370', y: '640' },
                trainPos: { x: '2385', y: '640' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_W',
                signalPos: { x: '2370', y: '720' },
                trainPos: { x: '2385', y: '720' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1937_BT_Y',
                signalPos: { x: '2370', y: '740' },
                trainPos: { x: '2385', y: '740' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Kraków Batowice',
                    prefix: 'BT',
                    pos: { x: 2185, y: 570 },
                    posFlipped: { x: 2185, y: 570 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 2285, y: 748 },
                    rotation: 0,
                },
                platforms: [
                    { label: 'Peron II', width: 60, height: 10, pos: { x: 2140, y: 725 } },
                    { label: 'Peron I', width: 60, height: 10, pos: { x: 2155, y: 765 } },
                ],
                trackLabels: [
                    { text: '8', pos: { x: 2185, y: 620 } },
                    { text: '6', pos: { x: 2185, y: 640 } },
                    { text: '4', pos: { x: 2185, y: 700 } },
                    { text: '2', pos: { x: 2185, y: 720 } },
                    { text: '1', pos: { x: 2185, y: 740 } },
                    { text: '3', pos: { x: 2185, y: 760 } },
                ]
            },
        ]
    },
    "KRAKOWBATOWICE_KRAKOWPRZEDMIESCIE_1": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M2380,720 LR120 TEND',
                    'M2380,740 LR120 TEND',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },


    "KRAKOWBATOWICE_KRAKOWPRZEDMIESCIE_2": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M10,990 TSTART LR120',
                    'M10,1010 TSTART LR120',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "2020_KPm_KRAKOWPRZEDMIESCIE": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    'M215,1040 BUFF-L LR15',
                ]
            },
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M255,980 DOT5-5-11',
                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW1 - TOR 1O
                    'M165,1020 SWUP20 LR15 SWUP20 LR55',
                    // TOR 1P - TOR 2K
                    'M150,1000 LR95',
                    // TOR 1B - TOR 1K
                    'M150,1020 LR95',
                    // SW4 - TOR 3K
                    'M205,1000 SWDN20 LR15 SWDN20 LR15',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: '2020_KPm_A',
                signalPos: { x: '150', y: '1000' },
                trainPos: { x: '135', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '2020_KPm_B',
                signalPos: { x: '150', y: '1020' },
                trainPos: { x: '135', y: '1020' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '2020_KPm_G',
                signalPos: { x: '245', y: '980' },
                trainPos: { x: '260', y: '980' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '2020_KPm_F',
                signalPos: { x: '245', y: '1000' },
                trainPos: { x: '260', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '2020_KPm_E',
                signalPos: { x: '245', y: '1020' },
                trainPos: { x: '260', y: '1020' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '2020_KPm_D',
                signalPos: { x: '245', y: '1040' },
                trainPos: { x: '260', y: '1040' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            // to Krakow Olsza
            {
                signalName: '1998_KO_M4',
                invisibleSignal: true,
                signalPos: { x: '365', y: '980' },
                trainPos: { x: '350', y: '980' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Kraków Przedmieście',
                    prefix: 'KPm',
                    pos: { x: 195, y: 945 },
                    posFlipped: { x: 195, y: 945 }
                },
                dispatchingPost: {
                    type: 'computer',
                    pos: { x: 173, y: 1030 },
                    rotation: 0,
                },
            },
        ]
    },
    "KRAKOWPRZEDMIESCIE_KRAKOWGLOWNY": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M255,1000 LR105',
                    'M255,1020 LR105',
                ]
            },
        ],
        "SIGNALS": [],
        "ANNOTATIONS": []
    },
    "KRAKOWPRZEDMIESCIE_KRAKOWGLOWNYKGA": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M255,1040 LR100 UTLD40 LL10',
                    'M240,1080 DOT5-5-11'
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: '5465_KGA_M',
                invisibleSignal: true,
                signalPos: { x: '245', y: '1080' },
                trainPos: { x: '260', y: '1080' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": []
    },
    "KRAKOWGLOWNYKGA_KRAKOWGLOWNY": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M180,1100 DOT5-5-11',
                    'M180,1120 DOT5-5-11',
                    'M180,1140 DOT5-5-11',
                    'M180,1160 DOT5-5-11',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: '5465_KGA_L',
                invisibleSignal: true,
                signalPos: { x: '175', y: '1100' },
                trainPos: { x: '190', y: '1100' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '5465_KGA_H102',
                invisibleSignal: true,
                signalPos: { x: '175', y: '1120' },
                trainPos: { x: '190', y: '1120' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '5465_KGA_H103',
                invisibleSignal: true,
                signalPos: { x: '175', y: '1140' },
                trainPos: { x: '190', y: '1140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": []
    },
    "1952_KG_KRAKOWGLOWNY": {
        "TRACKS": [
            {
                color: NON_PLAYABLE_TRACKS_COLOR,
                commands: [
                    // SW314 LEFT
                    'M375,1040 BUFF-L LR15',
                    // SW324 - Wk304
                    'M425,1000 SWUP40 LR10 DERAILER LR5 SSL DOT4-2-3 SPR2 BUFF-R',
                    // SW327 - Wk305
                    'M445,1000 SWUP20 LR5 DERAILER LR5 SSL DOT4-2-3',
                    // T11 LEFT
                    'M370,1180 BUFF-L SPR2 DOT4-2-3 SSR LR5 DERAILER LR10 SWUP20',
                    'M265,1180 DOT4-2-3 SSR LR5 DERAILER LR5 SWUP20',

                ]
            },
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    // SW334 - T12 - SW403
                    'M525,1000 SWUP40 LR35 SPR10 LR100 SPR10 LR15 SWDN40',
                    // T10 - SW404
                    'M370,1000 LR195 SPR10 LR100 SPR10 LR35 SWDN20',
                    // SW343 - T8 - SW406
                    'M545,1040 SWUP20 LR15 SPR10 LR100 SPR10 LR55 SWDN60',
                    // SW340 - T6 - SW405
                    'M525,1080 SWUP40 LR35 SPR10 LR100 SPR10 LR35 SWDN40',
                    // T4
                    'M370,1020 LR135 SWDN60 LR55 SPR10 LR100 SPR10 LR135 SWDN100 LR135',
                    // T2 - SW413
                    'M295,1100 LR270 SPR10 LR100 SPR10 LR95 SWDN40',
                    // T1 - SW414
                    'M295,1120 LR250 SWDN20 LR15 SPR10 LR100 SPR10 LR115 SWDN60',
                    // T3 - SW412
                    'M295,1140 LR230 SWDN20 LR35 SPR10 LR100 SPR10 LR75 SWDN40',
                    // SW335 - T5
                    'M505,1140 SWDN60 LR55 SPR10 LR100 SPR10 LR275',
                    // SW334 - T7
                    'M545,1200 SWDN20 LR15 SPR10 LR100 SPR10 LR275',
                    // SW331 - T9
                    'M485,1140 SWDN100 LR75 SPR10 LR100 SPR10 LR275',
                    // T11 - SW409
                    'M295,1160 LR170 SWDN120 LR95 SPR10 LR100 SPR10 LR15 SWUP40',



                    // SWITCHES
                    // SW302 - SW303
                    'M330,1160 SWUP20',
                    // SW304 - SW305
                    'M385,1120 SWUP20',
                    // SW306 - SW307
                    'M330,1100 SWDN20',
                    // SW308 - SW309
                    'M385,1140 SWDN20',
                    // SW311 - SW319 - SW331
                    'M405,1000 SWDN20 LR15 SWDN80 LR15 SWDN20 LR15 SWDN20',
                    // SW313 - SW314
                    'M385,1020 SWDN20 LR15 SWDN60',
                    // SW315 - SW316
                    'M425,1140 SWUP20',
                    // SW321 - SW322
                    'M445,1160 SWUP20',
                    // SW325 - SW333
                    'M465,1100 SWUP80 LR15 SWUP20',
                    // SW328 - SW339
                    'M485,1100 SWDN20 LR15 SWUP20',
                    // SW336 - SW337
                    'M505,1240 SWDN40',
                    // SW341 - SW342
                    'M545,1080 SWDN20',
                    // SW401 - SW402 - SW411
                    'M700,1080 SWDN20 LR55 SWUP20',
                    // SW407 - SW408
                    'M740,1200 SWDN20',
                    // SW415 - SW416
                    'M840,1240 SWUP20',
                    // SW417 - SW422 - SW428
                    'M840,1180 SWDN20 LR15 SWDN20 LR15 SWDN20 LR25 SWUP20',
                    // SW419 - SW424
                    'M870,1180 SWDN20 LR15 SWUP20',
                    // SW425 - SW430
                    'M900,1220 SWUP20 LR20 SWDN20',
                    // SW431 - SW432
                    'M940,1200 SWUP20',

                    // CROSS
                    'M350,1120 CROSS',

                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            // Przedmiescie
            {
                signalName: '1952_KG_R12',
                signalPos: { x: '370', y: '1000' },
                trainPos: { x: '355', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_R11',
                signalPos: { x: '370', y: '1020' },
                trainPos: { x: '355', y: '1020' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            // KGA
            {
                signalName: '1952_KG_P104',
                signalPos: { x: '295', y: '1100' },
                trainPos: { x: '280', y: '1100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_P102',
                signalPos: { x: '295', y: '1120' },
                trainPos: { x: '280', y: '1120' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_P101',
                signalPos: { x: '295', y: '1140' },
                trainPos: { x: '280', y: '1140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_P103',
                signalPos: { x: '295', y: '1160' },
                trainPos: { x: '280', y: '1160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: '1952_KG_T12',
                signalPos: { x: '565', y: '960' },
                trainPos: { x: '580', y: '960' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_T10',
                signalPos: { x: '565', y: '1000' },
                trainPos: { x: '580', y: '1000' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_T8',
                signalPos: { x: '565', y: '1020' },
                trainPos: { x: '580', y: '1020' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_T6',
                signalPos: { x: '565', y: '1040' },
                trainPos: { x: '580', y: '1040' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_T4',
                signalPos: { x: '565', y: '1080' },
                trainPos: { x: '580', y: '1080' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_T2',
                signalPos: { x: '565', y: '1100' },
                trainPos: { x: '580', y: '1100' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_T1',
                signalPos: { x: '565', y: '1140' },
                trainPos: { x: '580', y: '1140' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_T3',
                signalPos: { x: '565', y: '1160' },
                trainPos: { x: '580', y: '1160' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_T5',
                signalPos: { x: '565', y: '1200' },
                trainPos: { x: '580', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_T7',
                signalPos: { x: '565', y: '1220' },
                trainPos: { x: '580', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_T9',
                signalPos: { x: '565', y: '1240' },
                trainPos: { x: '580', y: '1240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_T11',
                signalPos: { x: '565', y: '1280' },
                trainPos: { x: '580', y: '1280' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: '1952_KG_U12',
                signalPos: { x: '685', y: '960' },
                trainPos: { x: '670', y: '960' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_U10',
                signalPos: { x: '685', y: '1000' },
                trainPos: { x: '670', y: '1000' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_U8',
                signalPos: { x: '685', y: '1020' },
                trainPos: { x: '670', y: '1020' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_U6',
                signalPos: { x: '685', y: '1040' },
                trainPos: { x: '670', y: '1040' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_U4',
                signalPos: { x: '685', y: '1080' },
                trainPos: { x: '670', y: '1080' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_U2',
                signalPos: { x: '685', y: '1100' },
                trainPos: { x: '670', y: '1100' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_U1',
                signalPos: { x: '685', y: '1140' },
                trainPos: { x: '670', y: '1140' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_U3',
                signalPos: { x: '685', y: '1160' },
                trainPos: { x: '670', y: '1160' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_U5',
                signalPos: { x: '685', y: '1200' },
                trainPos: { x: '670', y: '1200' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_U7',
                signalPos: { x: '685', y: '1220' },
                trainPos: { x: '670', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_U9',
                signalPos: { x: '685', y: '1240' },
                trainPos: { x: '670', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_U11',
                signalPos: { x: '685', y: '1280' },
                trainPos: { x: '670', y: '1280' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& ENTRY SIGNALS RIGHT SIDE
            {
                signalName: '1952_KG_Z4',
                signalPos: { x: '960', y: '1180' },
                trainPos: { x: '975', y: '1180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_Z2',
                signalPos: { x: '960', y: '1200' },
                trainPos: { x: '975', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_Z1',
                signalPos: { x: '960', y: '1220' },
                trainPos: { x: '975', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '1952_KG_Z3',
                signalPos: { x: '960', y: '1240' },
                trainPos: { x: '975', y: '1240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Kraków Główny',
                    prefix: 'KG',
                    pos: { x: 625, y: 915 },
                    posFlipped: { x: 625, y: 915 }
                },
                platforms: [
                    { label: 'Peron V', width: 90, height: 30, pos: { x: 580, y: 965 } },
                    { label: 'Peron IV', width: 90, height: 30, pos: { x: 580, y: 1045 } },
                    { label: 'Peron III', width: 90, height: 30, pos: { x: 580, y: 1105 } },
                    { label: 'Peron II', width: 90, height: 30, pos: { x: 580, y: 1165 } },
                    { label: 'Peron I', width: 90, height: 30, pos: { x: 580, y: 1245 } },
                ],
                trackLabels: [
                    { text: '12', pos: { x: 625, y: 960 } },
                    { text: '10', pos: { x: 625, y: 1000 } },
                    { text: '8', pos: { x: 625, y: 1020 } },
                    { text: '6', pos: { x: 625, y: 1040 } },
                    { text: '4', pos: { x: 625, y: 1080 } },
                    { text: '2', pos: { x: 625, y: 1100 } },
                    { text: '1', pos: { x: 625, y: 1140 } },
                    { text: '3', pos: { x: 625, y: 1160 } },
                    { text: '5', pos: { x: 625, y: 1200 } },
                    { text: '7', pos: { x: 625, y: 1220 } },
                    { text: '9', pos: { x: 625, y: 1240 } },
                    { text: '11', pos: { x: 625, y: 1280 } },
                ]
            },
        ]
    },
    "KRAKOWGLOWNY_PLASZOW": {
        "TRACKS": [
            {
                color: OUT_OF_STATION_TRACK_COLOR,
                commands: [
                    'M970,1180 ABS100-10-3',
                    'M970,1200 ABS100-10-4',
                    'M970,1220 ABS100-10-4',
                    'M970,1240 ABS100-10-3',

                    'M1410,1200 DOT5-5-11',
                    'M1410,1220 DOT5-5-11',
                ]
            },
        ],
        "SIGNALS": [
            {
                signalName: 'L629_8AN',
                signalPos: { x: '1080', y: '1180' },
                trainPos: { x: '1065', y: '1180' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L91_8N',
                signalPos: { x: '1080', y: '1200' },
                trainPos: { x: '1065', y: '1200' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L91_7',
                signalPos: { x: '1080', y: '1220' },
                trainPos: { x: '1065', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L629_7A',
                signalPos: { x: '1080', y: '1240' },
                trainPos: { x: '1065', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },

            {
                signalName: 'L629_14A',
                signalPos: { x: '1180', y: '1180' },
                trainPos: { x: '1195', y: '1180' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L91_14',
                signalPos: { x: '1180', y: '1200' },
                trainPos: { x: '1195', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L91_13N',
                signalPos: { x: '1180', y: '1220' },
                trainPos: { x: '1195', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },
            {
                signalName: 'L91_13AN',
                signalPos: { x: '1180', y: '1240' },
                trainPos: { x: '1195', y: '1240' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_last',
            },

            {
                signalName: 'L91_18N',
                signalPos: { x: '1300', y: '1200' },
                trainPos: { x: '1285', y: '1200' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: 'L91_17',
                signalPos: { x: '1300', y: '1220' },
                trainPos: { x: '1285', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },

            {
                signalName: 'L91_20',
                signalPos: { x: '1400', y: '1200' },
                trainPos: { x: '1415', y: '1200' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L91_19N',
                signalPos: { x: '1400', y: '1220' },
                trainPos: { x: '1415', y: '1220' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },

            {
                signalName: '2030_KZ_Z2',
                invisibleSignal: true,
                signalPos: { x: '1520', y: '1200' },
                trainPos: { x: '1505', y: '1200' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
            {
                signalName: '2030_KZ_Z1',
                invisibleSignal: true,
                signalPos: { x: '1520', y: '1220' },
                trainPos: { x: '1505', y: '1220' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_last',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'poStop',
                poPlatforms: {
                    poName: 'Kraków Grzegórzki',
                    pos: { x: 1130, y: 1150 },
                    posFlipped: { x: 1130, y: 1150 },
                    platforms: [
                        { pos: { x: 1105, y: 1165 }, width: 50, height: 10 },
                        { pos: { x: 1105, y: 1245 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'trackLabels',
                trackLabels: [
                    // { text: '1', pos: { x: 0, y: 0 } },
                    // { text: '2', pos: { x: 0, y: 0 } },
                ]
            }
        ]
    },
    "2030_KZ_KRAKOWZABLOCIE": {
        "TRACKS": [
            {
                color: STATION_TRACK_COLOR,
                commands: [
                    'M1300,1180 LR100 SPR10 DOT5-5-11',
                    'M1300,1240 LR100 SPR10 DOT5-5-11',
                ]
            }
        ],
        "SIGNALS": [
            //& ENTRY SIGNALS LEFT SIDE
            {
                signalName: '2030_KZ_A',
                signalPos: { x: '1300', y: '1180' },
                trainPos: { x: '1285', y: '1180' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            {
                signalName: '2030_KZ_B',
                signalPos: { x: '1300', y: '1240' },
                trainPos: { x: '1285', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS LEFT SIDE
            {
                signalName: '2030_KZ_A1',
                signalPos: { x: '1400', y: '1180' },
                trainPos: { x: '1415', y: '1180' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            {
                signalName: '2030_KZ_B1',
                signalPos: { x: '1400', y: '1240' },
                trainPos: { x: '1415', y: '1240' },
                signalDirectionOnMap: 'left',
                signalType: 'station_standard',
            },
            //& EXIT SIGNALS RIGHT SIDE
            {
                signalName: 'KZ_FAKE',
                invisibleSignal: true,
                signalPos: { x: '1520', y: '1240' },
                trainPos: { x: '1505', y: '1240' },
                signalDirectionOnMap: 'right',
                signalType: 'station_standard',
            },
        ],
        "ANNOTATIONS": [
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Kraków Zabłocie',
                    prefix: 'KZ',
                    pos: { x: 1405, y: 1140 },
                    posFlipped: { x: 1405, y: 1140 }
                },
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
                signalName: 'L8_2720N',
                signalPos: { x: '150', y: '460' },
                trainPos: { x: '135', y: '460' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2719',
                signalPos: { x: '150', y: '480' },
                trainPos: { x: '135', y: '480' },
                signalDirectionOnMap: 'right',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2722',
                signalPos: { x: '150', y: '460' },
                trainPos: { x: '165', y: '460' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
            },
            {
                signalName: 'L8_2721N',
                signalPos: { x: '150', y: '480' },
                trainPos: { x: '165', y: '480' },
                signalDirectionOnMap: 'left',
                signalType: 'abs_standard',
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
};