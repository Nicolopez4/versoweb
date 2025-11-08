import React from "react";
import "./App.css";
import { Toaster } from "./components/ui/sonner";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ReportsSection } from "./components/ReportsSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { WorkshopSection } from "./components/WorkshopSection";
import { SupplierSection } from "./components/SupplierSection";
import { PlatformSection } from "./components/PlatformSection";
import { FAQSection } from "./components/FAQSection";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <HeroSection />
        <ReportsSection />
        <FeaturesSection />
        <WorkshopSection />
        <SupplierSection />
        <PlatformSection />
        <FAQSection />
      </main>
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
