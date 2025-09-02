import Image from "next/image";

export const CreateAutoBot = () => {
    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            paddingBottom: 36
        }}>
        <div style={{
            display: 'flex', 
            width: 220, 
            height: 64, 
            backgroundColor: "#114337",
            border: "1px solid #19ECB7", 
            borderRadius: 8, 
            alignContent: 'center', 
            alignItems: 'center', 
            justifyContent: "space-around",
            cursor: "pointer"
        }}>
            <div style={{
                display: 'flex'
            }}>
            <div style={{
                paddingRight: 16,
                fontSize: 16 
            }}>
                Create AutoBot
            </div>
            
             <Image
                width={18} height={16} src={"/smallBotIcon.svg"} alt={""}/>
        </div>
        </div>
         </div>
    )
}