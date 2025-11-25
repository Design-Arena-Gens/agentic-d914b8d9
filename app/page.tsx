import { Hero } from "./components/Hero";
import { RealityStack } from "./components/RealityStack";
import { FoundationalWorlds } from "./components/FoundationalWorlds";
import { TokenEconomy } from "./components/TokenEconomy";
import { ConsciousProgression } from "./components/ConsciousProgression";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <Hero />
      <RealityStack />
      <FoundationalWorlds />
      <TokenEconomy />
      <ConsciousProgression />
      <Footer />
    </div>
  );
}
