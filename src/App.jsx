import { useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
// import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const quoteFormRef = useRef(null);

  const scrollToQuote = () => {
    quoteFormRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onQuoteClick={scrollToQuote} />
      <main className="flex-1">
        <Hero formRef={quoteFormRef} />
      </main>
      {/* <Footer /> */}
      <WhatsAppButton />
    </div>
  );
}