import { useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBrands from "./components/TrustedBrands";
import TurnkeyProcess from "./components/TurnkeyProcess";
import SolutionsCatalog from "./components/SolutionsCatalog";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const quoteFormRef = useRef(null);
  const [selectedSolution, setSelectedSolution] = useState("");

  const scrollToQuote = (solution = "") => {
    if (solution) {
      setSelectedSolution(solution);
    }
    quoteFormRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A1329]">
      <Navbar onQuoteClick={() => scrollToQuote()} />
      <main className="flex-1">
        <Hero formRef={quoteFormRef} selectedSolution={selectedSolution} />
        <TrustedBrands />
        <TurnkeyProcess onQuoteClick={() => scrollToQuote()} />
        <SolutionsCatalog onSelectSolution={(sol) => scrollToQuote(sol)} />
      </main>
      <Footer onQuoteClick={() => scrollToQuote()} />
      <WhatsAppButton />
    </div>
  );
}