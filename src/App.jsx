import { useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBrands from "./components/TrustedBrands";
import TurnkeyProcess from "./components/TurnkeyProcess";
import SolutionsCatalog from "./components/SolutionsCatalog";
import UpsProtection from "./components/UpsProtection";
import CriticalSectors from "./components/CriticalSectors";
import TechAlliances from "./components/TechAlliances";
import FinancingBanner from "./components/FinancingBanner";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const quoteFormRef = useRef(null);
  const [quotePreset, setQuotePreset] = useState(null);

  const scrollToQuote = (preset = null) => {
    if (preset) {
      setQuotePreset({ ...preset });
    }
    quoteFormRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A1329]">
      <Navbar onQuoteClick={() => scrollToQuote()} />
      <main className="flex-1">
        <Hero formRef={quoteFormRef} quotePreset={quotePreset} />
        <TrustedBrands />
        <TurnkeyProcess onQuoteClick={() => scrollToQuote()} />
        <SolutionsCatalog
          onSelectSolution={(sol) => scrollToQuote({ solucion: sol })}
        />
        <UpsProtection
          onQuoteUps={() => scrollToQuote({ solucion: "UPS Industrial" })}
        />
        <CriticalSectors onSelectSector={(preset) => scrollToQuote(preset)} />
        <TechAlliances />
        <FinancingBanner onQuoteClick={() => scrollToQuote()} />
        <FAQ />
      </main>
      <Footer onQuoteClick={() => scrollToQuote()} />
      <WhatsAppButton />
    </div>
  );
}