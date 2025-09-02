import { BottomTab } from "@/components/BottomTab"
import { BottomTabsProgress } from "@/components/BottomTabProgress"
import { CreateAutoBot } from "@/components/CreateAutoBot"
import { Header } from "@/components/Header"
import { Title } from "@/components/Title"
import { VideoPlayer } from "@/components/VideoPlayer"
import { TABS } from "@/constants/constants"
import { useState } from "react"

interface MainScreenProps {
    selectedTab: string;
    handleClick: (value: string) => void
}

export const MainScreen = ({selectedTab, handleClick}: MainScreenProps) => {


    return (
        <>
            <Header />
                <Title />
                <CreateAutoBot />
                <VideoPlayer selectedTab={selectedTab} />
                <BottomTab handleClick={handleClick} selectedTab={selectedTab} />
                <BottomTabsProgress selectedTab={selectedTab} /></>
    )
}