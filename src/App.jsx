import { useEffect, useRef, useState } from "react";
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
import Gracias from "./components/Gracias";

export default function App() {
  const quoteFormRef = useRef(null);
  const [quotePreset, setQuotePreset] = useState(null);
  const [lastLead, setLastLead] = useState(null);
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateTo = (path) => {
    window.history.pushState({}, "", path);
    setPathname(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToQuote = (preset = null) => {
    if (pathname !== "/") {
      navigateTo("/");
      setTimeout(() => {
        if (preset) setQuotePreset({ ...preset });
        quoteFormRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
      return;
    }
    if (preset) {
      setQuotePreset({ ...preset });
    }
    quoteFormRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleQuoteSuccess = (payload) => {
    setLastLead(payload);
    navigateTo("/gracias");
  };

  if (pathname === "/gracias") {
    return (
      <div className="min-h-screen flex flex-col bg-[#0A1329]">
        <Gracias leadData={lastLead} onBackHome={() => navigateTo("/")} />
        <WhatsAppButton />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0A1329]">
      <Navbar onQuoteClick={() => scrollToQuote()} />
      <main className="flex-1">
        <Hero
          formRef={quoteFormRef}
          quotePreset={quotePreset}
          onQuoteSuccess={handleQuoteSuccess}
        />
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