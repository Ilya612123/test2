"use client"
import { TABS } from "@/constants/constants";
import { MainScreen } from "@/screens/MainScreen";
import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [selectedTab, setSelectedTab] = useState(TABS[0])
    
  const handleClick = (tab: string) => {
      setSelectedTab(tab)
  }

  const getOpacity = () => {
    if (TABS[0] === selectedTab) {
      return 1
    }

    return 0
  }

  const Wrapper = ({children}: {children: React.ReactNode}) => {
    if (selectedTab === TABS[0]) {
      return (
        <div style={{
          backgroundImage: "url(/sprite.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100%",
          opacity: getOpacity(),
          transition: "opacity 0,8s"
          }}>
        {children}
      </div>
      )
    }

    return <>{children}</>
  }

  return (
    <div style={{
    backgroundImage: "url(/background.png)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100%",
    position: "relative"
    }}>
      <div style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
        height: "100%",
        zIndex: 1,
        opacity: getOpacity(),
        transition: "opacity 0.8s"
      }}>
        <Image
          src={"/sprite.png"} 
          alt={""}
          style={{
            objectFit: "cover"
          }}
          fill />
      </div>
        
        <MainScreen handleClick={handleClick} selectedTab={selectedTab} />

    </div>
  );
}
