import styles from './screen-panel.module.css'
import panels from '../panels.module.css'
import { Screen, UserOptions } from '../../../../types/types'
import { SetStateAction } from 'react'
import { SimRailDataTypes } from '../../../../types/simrail-api'
import { screenList, serverList } from '../../../../data/customData'
import { OpenPanel } from '../../header-new'

interface ISelfProps {
    userOptions: UserOptions,
    setUserOptions: React.Dispatch<SetStateAction<UserOptions>>
    serverData: SimRailDataTypes.ServerData[]
    openPanel: OpenPanel | null
    togglePanel: (panel: OpenPanel) => void
}

export function ScreenPanel({
    userOptions,
    setUserOptions,
    openPanel,
    togglePanel
}: ISelfProps) {

    const ScreenOptionObj = {
        userOptions,
        setUserOptions,
        togglePanel
    }

    return (
        <>
            <section className={`${panels.container} ${openPanel === 'screen' && panels.openPanel} ${styles.panel}`}>
                <div className={panels.hero}>
                    <h3 className={panels.title}>Select a Screen</h3>
                    <button className={panels.close} onClick={() => togglePanel('screen')}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                            <path d="M18 6L6 18M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                <div className={`${styles.screenList}`}>
                    <ScreenOption {...ScreenOptionObj}/>
                </div>
            </section >
        </>
    )
}

function ScreenOption({
    setUserOptions,
    userOptions,
    togglePanel,
}: {
    setUserOptions: React.Dispatch<SetStateAction<UserOptions>>
    userOptions: UserOptions
    togglePanel: (panel: OpenPanel) => void,
}) {
    const isLublin = serverList.find(server => server.ServerCode === userOptions.selectedServer)?.isLublin ?? false

    function setScreen(screen: Screen) {
        setUserOptions(prev => ({ ...prev, selectedScreen: screen }));
    }

    return(
        <>
            { screenList.map((screen) => {

                const { screenid, screenBadge, screenTitle, screenText, soonPlayable} = screen

                const nonPlayable = (isLublin && screenid !== 'screen7') || (!isLublin && screenid === 'screen7') || soonPlayable

                return(
                    <div
                        className={`${styles.screenOption} ${nonPlayable ? styles.nonPlayableOption : '' } ${userOptions.selectedScreen.screenid === screenid ? styles.active : ''}`}
                        onClick={ !nonPlayable ? () => {
                            setScreen(screen);
                            togglePanel('screen');
                        }: undefined}
                    >
                        <div className={styles.screenBadge}>{screenBadge}</div>
                        <div className={styles.screenTitle}>
                            <strong>{screenTitle} {soonPlayable && <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Soon</span>}</strong>
                            <span>{screenText}</span>
                            </div>
                    </div>
                )

            })}
        </>
    )
}