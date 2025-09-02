import Image from "next/image";

export const Title = () => {
    return (
       <div style={{
          display: 'flex',
            justifyContent: 'center',
            flexDirection: 'column',
            marginBottom: 25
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
                display: "flex",
                alignItems: 'center',
                justifyContent: 'center',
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