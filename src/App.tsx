import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from '@/sections/Navbar';
import { Hero } from '@/sections/Hero';
import { TrustBar } from '@/sections/TrustBar';
import { OriginStory } from '@/sections/OriginStory';
import { HowWeWork } from '@/sections/HowWeWork';
import { ClientOutcomes } from '@/sections/ClientOutcomes';
import { CaseStudies } from '@/sections/CaseStudies';
import { Testimonials } from '@/sections/Testimonials';
import { Community } from '@/sections/Community';
import { FinalCTA } from '@/sections/FinalCTA';
import { Newsletter } from '@/sections/Newsletter';
import { Footer } from '@/sections/Footer';
import AIBasecamp from '@/pages/AIBasecamp';
import AIAudit from '@/pages/AIAudit';
import CaseStudiesPage from '@/pages/CaseStudiesPage';
import CaseStudyDetail from '@/pages/CaseStudyDetail';

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <OriginStory />
      <HowWeWork />
      <ClientOutcomes />
      <CaseStudies />
      <Testimonials />
      <Community />
      <FinalCTA />
      <Newsletter />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ai-audit" element={<AIAudit />} />
        <Route path="/ai-basecamp" element={<AIBasecamp />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/case-studies/:id" element={<CaseStudyDetail />} />
      </Routes>
    </BrowserRouter>
  );
}