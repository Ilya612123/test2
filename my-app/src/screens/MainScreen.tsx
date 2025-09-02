import { BottomTab } from "@/components/BottomTab"
import { BottomTabsProgress } from "@/components/BottomTabProgress"
import { CreateAutoBot } from "@/components/CreateAutoBot"
import { Header } from "@/components/Header"
import { Title } from "@/components/Title"
import { VideoPlayer } from "@/components/VideoPlayer"
import { useEffect, useState } from "react"

interface MainScreenProps {
    selectedTab: string;
    handleClick: (value: string) => void
}

export const MainScreen = ({selectedTab, handleClick}: MainScreenProps) => {
    const [scrollPosition, setScrollPosition] = useState(0)

    useEffect(() => {
        window.addEventListener('scroll', onScroll)

        return () => {
            window.removeEventListener("scroll", onScroll)
        }
    }, [])

    const onScroll = () => {
        setScrollPosition(window.scrollY)
    }

    const getTranslateY = () => {
        return -scrollPosition + 200 / 10;
    }

    return (
        <>
            <Header />
              <div style={{
            zIndex: 1,
            marginTop: 96,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            paddingBottom: 20,
            transform: `translateY(${getTranslateY()}px)`,
        }}>
                <Title />
                <CreateAutoBot />
                </div>
                <VideoPlayer selectedTab={selectedTab} />
                <BottomTab handleClick={handleClick} selectedTab={selectedTab} />
                <BottomTabsProgress selectedTab={selectedTab} /></>
    )
}