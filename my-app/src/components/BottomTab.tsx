"use client"
import { TABS } from "@/constants/constants";

interface BottomTabProps {
    selectedTab: string;
    handleClick: (tab: string) => void
}

export const BottomTab = ({selectedTab, handleClick}:BottomTabProps) => {
    const getStyle = (tab: string) => {
        const style = {
            color: "#848687", 
            cursor: "pointer"
        }

        if (selectedTab === tab) {
            style.color = "white"
        }

        return style
    }

    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            zIndex: 2, 
        }}>
            <div style={{
                width: 210, 
                height: 48, 
               
                fontSize: 20,
                position: "relative"
            }}>
                <div style={{
                    position: "absolute",
                    zIndex: 2,
                    display: "flex", 
                    justifyContent: "space-between", 
                    width: 210, 
                }}>
                    {TABS.map((tab) => (
                                    <div onClick={() => handleClick(tab)} style={getStyle(tab)} key={tab}>{tab}</div>
                                ))}
                </div>


           
             </div>
        </div>
    )
}