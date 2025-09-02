import Image from "next/image";

export const Header = () => {
    return (
        <>
        <div style={{
                    height: 76,
                    backgroundColor: "#0A0A0A",
                    position: 'fixed',
                    zIndex: 2,
                    top: 0,
                    left: 200,
                    right: 200
                }}></div>
        <div style={{
            position: 'fixed',
            left: 16, 
            right: 16,
            zIndex: 2,
            top: 0,
            height: 76, 
            display: 'flex',
            justifyContent: 'center',
            flexDirection: 'column',
            borderBottom: "1px solid #141519", 
         
        }}>
            <div>
                <div style={{
                    flex: "1",
                    fontSize: "24px",
                    flexDirection: "row",
                    display: "flex"
                }}>
                    <div style={{
                        paddingTop: 2,
                        paddingRight: 5
                    }}>
                <Image
                    width={18} height={24} src={"/headerIcon.svg"} alt={""}/>
                    </div>
                    All Bots
                </div>
            </div>
            </div>
            </>
    )
}