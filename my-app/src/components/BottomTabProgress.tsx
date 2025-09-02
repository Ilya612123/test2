import { TABS } from "@/constants/constants"
import { useEffect, useState } from "react"

interface BottomTabsProgressProps {
    selectedTab: string
}

const MAX_WIDTH = 210

export const BottomTabsProgress = ({selectedTab}: BottomTabsProgressProps) => {
    const [progress, setProgress] = useState(20)

    useEffect(() => {
        getProgress()
    }, [selectedTab])

    const getProgress = () => {
        let progress = MAX_WIDTH * 0.2

        if (TABS[1] === selectedTab) {
            progress = MAX_WIDTH * 0.6
        }

        if (TABS[2] === selectedTab) {
            progress = MAX_WIDTH
        } 

        setProgress(progress)
    }

    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            paddingBottom: 100
        }}>
            <div style={{
                height: 3,
                width: 210, 
                backgroundColor: "#222728", 
                position: "relative"

            }}>
                <div style={{
                height: 3,
                width: progress, 
                backgroundColor: "#19ECB7", 
                position: "absolute",
                transition: "width 0.6s"
                }}></div>
            </div>
        </div>
    )
}