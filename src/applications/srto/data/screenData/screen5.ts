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