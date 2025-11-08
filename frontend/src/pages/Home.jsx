import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { ReportsSection } from '../components/ReportsSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { WorkshopSection } from '../components/WorkshopSection';
import { SupplierSection } from '../components/SupplierSection';
import { PlatformSection } from '../components/PlatformSection';

export const Home = () => {
  return (
    <>
      <HeroSection />
      <ReportsSection />
      <FeaturesSection />
      <WorkshopSection />
      <SupplierSection />
      <PlatformSection />
    </>
  );
};