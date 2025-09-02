import { Header } from "@/components/Header";
import { Title } from "@/components/Title";
import { CreateAutoBot } from "@/components/CreateAutoBot";

export default function Home() {
  return (
    <div>
        <div style={{
          position: "absolute",
          zIndex: -1,
          top: 0, 
          left: 0, 
          right: 0,
          bottom: 0,
          backgroundImage: "url(/background.png)",
          backgroundSize: "cover", 
          backgroundPosition: "center"
      }}>
      </div>
        <Header />
        <Title />
        <CreateAutoBot />
    
    </div>
  );
}
