import Image from "next/image";

export const Title = () => {
    return (
        <div style={{
            zIndex: 1,
            marginTop: 40 + 76,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
        }}>
            <div style={{
                color: "#19ECB7", 
                fontSize: 24
            }}>Smart filters. Trusted sources.</div>
              <div style={{
                fontSize: 64
            }}>Let agents cut noise in</div>
             <div style={{
                fontSize: 64,
              //  flexDirection: "row",
                display: "flex",
                alignItems: 'center'
            }}>
                <div style={{ 
                    width: 80, 
                    height: 47, 
                    position: "relative",
                }}>
                    <Image 
                    style={{
                        objectFit: 'cover',
                    }} 
                    fill

                    src={"/botIcon.png"} 
                    alt={""}/> 
                </div>
                
                <div style={{
                    marginLeft: 9
                }}>Auto Trading!</div>
            </div>
        </div>
    )
}