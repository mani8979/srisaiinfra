import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Maximize2,
  MessageCircle,
  PhoneCall,
  Sparkles
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SERVICE_PAGES_DATA } from '../data/servicePagesData';
import {
  ScrollFadeSection,
  ScrollReveal,
  StaggerContainer,
  StaggerItem
} from '../components/animation';

export default function ServiceDetailPage({ serviceId, onSelectProject }) {
  const pageData = SERVICE_PAGES_DATA[serviceId] || SERVICE_PAGES_DATA.elevations;

  const handlePreview = (item) => {
    if (onSelectProject) {
      onSelectProject(item, pageData.items);
    }
  };

  return (
    <div className="space-y-0">
      {/* 1. HERO SECTION */}
      <ScrollFadeSection
        as="section"
        isHero={true}
        className="relative bg-brand-navy text-white py-20 sm:py-28 lg:py-32 overflow-hidden border-b border-white/10"
      >
        {/* Background Architectural Image & Contrast Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={pageData.heroImage}
            alt={pageData.heroAlt}
            className="w-full h-full object-cover object-center scale-105 opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-navy-dark/90 via-brand-navy/80 to-brand-navy-dark/95" />
          <div className="absolute inset-0 bg-grid-pattern-dark opacity-30" />
          <div className="absolute top-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 max-w-full bg-brand-green/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 max-w-full bg-brand-gold/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <ScrollReveal direction="down" delay={0.05}>
            <span className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 mb-5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{pageData.badge}</span>
            </span>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-heading text-white tracking-tight leading-[1.12] max-w-4xl mx-auto">
              {pageData.headingPrefix}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-200">
                {pageData.headingAccent}
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.16}>
            <p className="text-lg sm:text-2xl font-semibold text-amber-300 font-heading mt-4 tracking-tight">
              {pageData.subtitle}
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.22}>
            <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto mt-4 leading-relaxed">
              {pageData.intro}
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.28}>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href="#service-gallery"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-brand-green-dark to-brand-green-emerald hover:from-brand-green hover:to-emerald-500 rounded-xl shadow-lg hover:shadow-glow-green transition-all duration-300 border border-emerald-400/30"
              >
                <span>{pageData.primaryCtaText}</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>

              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl backdrop-blur-md transition-all"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </ScrollFadeSection>

      {/* 2. DESIGN GALLERY */}
      <ScrollFadeSection
        as="section"
        id="service-gallery"
        className="py-16 sm:py-20 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" once={true} amount={0.05} className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-md">
              {pageData.galleryEyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 font-heading mt-3">
              {pageData.galleryTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              {pageData.galleryDesc}
            </p>
          </ScrollReveal>

          <StaggerContainer
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            staggerDelay={0.08}
            amount={0.02}
            once={true}
          >
            {pageData.items.map((item) => (
              <StaggerItem
                key={item.id}
                scale={true}
                className="flex flex-col"
              >
                <article
                  role="button"
                  tabIndex={0}
                  onClick={() => handlePreview(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handlePreview(item);
                    }
                  }}
                  aria-label={`Preview ${item.title}`}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-500/40 transition-all duration-300 flex flex-col group cursor-pointer card-hover-lift h-full focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {/* Image Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-70 group-hover:opacity-85 transition-opacity" />

                    {/* Subtle Expand Cue */}
                    <span className="absolute top-3 right-3 inline-flex items-center space-x-1 text-[11px] font-medium text-white bg-black/55 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/15 opacity-90 group-hover:bg-emerald-600/90 group-hover:border-emerald-400/50 transition-all">
                      <Maximize2 className="w-3 h-3" />
                      <span>Preview</span>
                    </span>
                  </div>

                  {/* Card Details */}
                  <div className="p-5 sm:p-6 flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-heading group-hover:text-emerald-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </ScrollFadeSection>

      {/* 3. CONTACT / ENQUIRY SECTION */}
      <ScrollFadeSection
        as="section"
        fadeExit={false}
        className="py-16 sm:py-20 bg-slate-100 border-t border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" scale={true} once={true} amount={0.05}>
            <div className="bg-brand-navy text-white rounded-2xl p-8 sm:p-12 shadow-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-grid-pattern-dark opacity-30" />
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-brand-green/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl" />
              </div>

              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
                <div className="space-y-3 max-w-2xl">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    {pageData.ctaEyebrow}
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-white leading-tight">
                    {pageData.ctaHeading}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {pageData.ctaDesc}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-gradient-to-r from-brand-green-dark to-brand-green-emerald hover:from-brand-green hover:to-emerald-500 text-white text-sm sm:text-base font-semibold shadow-lg hover:shadow-glow-green transition-all border border-emerald-400/30"
                  >
                    <span>Contact Us</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>

                  <div className="flex items-center justify-center gap-2.5">
                    <a
                      href={`tel:${COMPANY_INFO.phoneRaw}`}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
                      <span>{COMPANY_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={COMPANY_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-emerald-950/80 hover:bg-emerald-900/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </ScrollFadeSection>
    </div>
  );
}
