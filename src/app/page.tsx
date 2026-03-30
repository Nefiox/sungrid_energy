import Hero from "@/components/sections/Hero";
import ImpactStats from "@/components/sections/ImpactStats";
import CoreSectors from "@/components/sections/CoreSectors";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <Hero />
      <ImpactStats />
      <CoreSectors />
    </div>
  );
}
