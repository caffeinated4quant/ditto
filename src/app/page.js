import Navbar from "@/components/Navbar";
import HeroCalculator from "@/components/HeroCalculator";
import ChannelEconomics from "@/components/ChannelEconomics";
import PolicyholderCheckup from "@/components/PolicyholderCheckup";
import PartnerPortal from "@/components/PartnerPortal";
import AdvisoryStandard from "@/components/AdvisoryStandard";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-emerald-forest">
      <Navbar />
      <main className="flex-1">
        <HeroCalculator />
        <ChannelEconomics />
        <PolicyholderCheckup />
        <PartnerPortal />
        <AdvisoryStandard />
      </main>
      <Footer />
    </div>
  );
}
