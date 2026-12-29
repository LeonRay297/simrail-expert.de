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
                    'M635,140 LR150 SPR10 LR50 SPR10 LR220 SPR10 LR40 SPR10 LR100 SWUP40 LR135',
                    'M635,160 LR150 SPR10 LR50 SPR10 LR220 SPR10 LR40 SPR10 LR240',
                ]
            }
        ],
        "SIGNALS": [
            // GNIEWIECIN APO
            {
                signalName: 'Gn_A',
                signalPos: { x: '795', y: '140' },
                trainPos: { x: '780', y: '140' },
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Gn_B',
                signalPos: { x: '795', y: '160' },
                trainPos: { x: '780', y: '160' },
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Gn_D',
                signalPos: { x: '845', y: '140' },
                trainPos: { x: '860', y: '140' },
                // ~3800 m PERON ~1700 m
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 980, y: 140 },
                    { distanceToSignal: 1500, x: 910, y: 140 },
                    { distanceToSignal: 500, x: 860, y: 140 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Gn_C',
                signalPos: { x: '845', y: '160' },
                trainPos: { x: '860', y: '160' },
                // ~3800 m PERON ~1700 m
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 980, y: 160 },
                    { distanceToSignal: 1500, x: 910, y: 160 },
                    { distanceToSignal: 500, x: 860, y: 160 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
            // KIMONTOW APO
            {
                signalName: 'Kl_A',
                signalPos: { x: '1085', y: '140' },
                trainPos: { x: '1070', y: '140' },
                // ~3800 m PERON ~1800 m
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 950, y: 140 },
                    { distanceToSignal: 1500, x: 970, y: 140 },
                    { distanceToSignal: 500, x: 1070, y: 140 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kl_B',
                signalPos: { x: '1085', y: '160' },
                trainPos: { x: '1070', y: '160' },
                // ~3800 m PERON ~1800 m
                trainPosDistance: [
                    { distanceToSignal: 3000, x: 950, y: 160 },
                    { distanceToSignal: 1500, x: 970, y: 160 },
                    { distanceToSignal: 500, x: 1070, y: 160 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'right',
            },
            {
                signalName: 'Kl_D',
                signalPos: { x: '1125', y: '140' },
                trainPos: { x: '1140', y: '140' },
                trainPosDistance: [
                    // ~3600 m
                    { distanceToSignal: 2000, x: 1280, y: 100 },
                    { distanceToSignal: 500, x: 1140, y: 140 },
                ],
                signalType: 'apo_red-green',
                signalDirectionOnMap: 'left',
            },
            {
                signalName: 'Kl_C',
                signalPos: { x: '1125', y: '160' },
                trainPos: { x: '1140', y: '160' },
                trainPosDistance: [
                    // ~3600 m
                    { distanceToSignal: 2000, x: 1280, y: 160 },
                    { distanceToSignal: 500, x: 1140, y: 160 },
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
                    pos: { x: 940, y: 110 },
                    posFlipped: { x: 1185, y: 115 },
                    platforms: [
                        { pos: { x: 915, y: 125 }, width: 50, height: 10 },
                        { pos: { x: 915, y: 165 }, width: 50, height: 10 }
                    ]
                }
            },
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Gniewięcin APO',
                    prefix: 'Gn',
                    lcsControlledBy: 'Kozłów',
                    pos: { x: 820, y: 80 },
                    posFlipped: { x: 1305, y: 1600 }
                },
            },
            {
                annotationType: 'station',
                stationLabel: {
                    name: 'Klimontów APO',
                    prefix: 'Kl',
                    lcsControlledBy: 'Kozłów',
                    pos: { x: 1105, y: 80 },
                    posFlipped: { x: 1020, y: 1600 }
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