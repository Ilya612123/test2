import { TABS } from '@/constants/constants'
import ReactPlayer from 'react-player'
import Image from "next/image";

interface VideoPlayerProps {
    selectedTab: string
}

export const VideoPlayer = ({ selectedTab }: VideoPlayerProps) => {
    const getVideoUrl = () => {
        const defaultVideo = `/${TABS[0].toLowerCase()}Video.mp4`

        if (TABS[0] === selectedTab) {
            return defaultVideo
        }

        if (TABS[1] === selectedTab) {
            return `/${TABS[1].toLowerCase()}Video.mp4`
        }

        if (TABS[2] === selectedTab) {
            return `/${TABS[2].toLowerCase()}Video.mp4`
        }

        return defaultVideo
    }

    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            position: 'relative'
        }}>

        <div style={{
            width: 306, 
            height: 306, 
            overflow: "hidden", 
            borderRadius: "50%", 
            position: "relative", 
            zIndex: 2,
        }}>
            <ReactPlayer autoPlay style={{
                width: 306, 
                height: 306, 
                position: 'absolute', 
                zIndex: 1,
                top: -9
            }} playing muted loop src={getVideoUrl()}/>
        </div>

        <div style={{
            position: "absolute", 
            top: 12,
            zIndex: 1

        }}>
            <Image
                width={528} height={391} src={"/playerBlur.png"} alt={""}/>
        </div>

         </div>
    )
}