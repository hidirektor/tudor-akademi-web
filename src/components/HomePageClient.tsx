"use client";

import React, { useState } from "react";
import Header from "@/components/sections/Header";
import HeroSection from "@/components/sections/HeroSection";
import PackagesSection from "@/components/sections/PackagesSection";
import ValueBarSection from "@/components/sections/ValueBarSection";
import AboutSection from "@/components/sections/AboutSection";
import ReferencesSection from "@/components/sections/ReferencesSection";
import ShopierSection from "@/components/sections/ShopierSection";
import ProcessAndCtaSection from "@/components/sections/ProcessAndCtaSection";
import Footer from "@/components/sections/Footer";
import ConsultationModal from "@/components/widgets/ConsultationModal";
import PreferencesSideWidget from "@/components/widgets/PreferencesSideWidget";
import ShopierSideWidget from "@/components/widgets/ShopierSideWidget";
import ScrollToTopButton from "@/components/widgets/ScrollToTopButton";
import type { ShopierStoreData } from "@/types";

interface HomePageClientProps {
  storeData: ShopierStoreData;
}

export default function HomePageClient({ storeData }: HomePageClientProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [defaultProgramIndex, setDefaultProgramIndex] = useState(0);

  const handleOpenConsultation = (programIndex = 0) => {
    setDefaultProgramIndex(programIndex);
    setModalOpen(true);
  };

  return (
    <>
      <div
        id="app-scroll-container"
        className="h-dvh w-full overflow-y-auto overflow-x-hidden motion-safe:scroll-smooth flex flex-col bg-canvas text-ink"
      >
        <Header onOpenConsultation={handleOpenConsultation} />

        <main id="main-content" className="flex-1">
          <HeroSection
            storeData={storeData}
            onOpenConsultation={handleOpenConsultation}
          />
          <PackagesSection
            storeData={storeData}
            onOpenConsultation={handleOpenConsultation}
          />
          <ValueBarSection />
          <AboutSection onOpenConsultation={handleOpenConsultation} />
          <ReferencesSection />
          <ShopierSection storeData={storeData} />
          <ProcessAndCtaSection onOpenConsultation={handleOpenConsultation} />
        </main>

        <Footer />
      </div>

      {/* Left-Edge Docked Shopier Store Widget (opens constants URL in new tab) */}
      <ShopierSideWidget />

      {/* Right-Edge Docked Language, Theme & High Contrast Widget */}
      <PreferencesSideWidget />

      {/* Floating Scroll-to-Top Indicator */}
      <ScrollToTopButton />

      <ConsultationModal
        key={defaultProgramIndex}
        isOpen={modalOpen}
        defaultProgramIndex={defaultProgramIndex}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
