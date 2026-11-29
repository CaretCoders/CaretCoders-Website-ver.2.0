import React, { useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { NavigationPage, HomeSection } from '../types';
import { ChevronRight, ArrowUpRight } from 'lucide-react';
import { BirdFlockCanvas } from './BirdFlockCanvas';

interface HeroSectionProps {
  onNavigatePage: (page: NavigationPage) => void;
  onScrollSection: (sectionId: HomeSection) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigatePage,
  onScrollSection
}) => {
  const [activeTab, setActiveTab] = useState<'agritech' | 'inksquirel' | 'detailmint'>('agritech');
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  // Multi-plane scroll parallax transforms (compositor-only)
  const bgY = useTransform(smoothProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(smoothProgress, [0, 1], [1.04, 1.18]);
  const bgOpacity = useTransform(smoothProgress, [0, 0.85, 1], [1, 0.92, 0.72]);

  const headerY = useTransform(smoothProgress, [0, 1], [0, -32]);
  const headerOpacity = useTransform(smoothProgress, [0, 0.65, 1], [1, 0.85, 0.25]);
  const specCardY = useTransform(smoothProgress, [0, 1], [0, 18]);

  const productsPreview: Record<'agritech' | 'inksquirel' | 'detailmint', {
    name: string;
    badge: string;
    tagline: string;
    url?: string;
    description: string;
    stats: { label: string; value: string }[];
    accent: string;
  }> = {
    agritech: {
      name: 'Vashudha',
      badge: 'Machine Learning & IoT',
      tagline: 'Cultivating Tomorrow with Telemetry',
      url: 'https://vashudha.in/',
      description: 'Combining custom IoT mesh sensors with machine learning to help agricultural producers achieve identical yields with over 60% reduced chemical inputs.',
      stats: [
        { label: 'Technology', value: 'IoT Mesh + PyTorch' },
        { label: 'Target', value: '60%+ Less Chemical Inputs' },
        { label: 'Status', value: 'Experimental 2027-28' }
      ],
      accent: '#2D6A4F'
    },
    inksquirel: {
      name: 'InkSquirel',
      badge: 'Creator Protection Platform',
      tagline: 'Where Ideas Find Ink',
      url: '/inksquirrel.html',
      description: 'Affordable web platform enabling independent creators to anchor immutable proof of creation, organize project vaults, and share controlled pitch decks securely.',
      stats: [
        { label: 'Platform', value: 'Web Application' },
        { label: 'Core Mechanism', value: 'Proof of Creation' },
        { label: 'Status', value: '2028 - 2029' }
      ],
      accent: '#C25E38'
    },
    detailmint: {
      name: 'Detail mint',
      badge: 'Multi-Location Platform',
      tagline: 'Because Every Detailer Needs Detailing',
      description: 'Streamlined multi-platform operations for automotive care businesses: automated employee scheduling, material processing, and real-time multi-branch revenue tracking.',
      stats: [
        { label: 'Architecture', value: 'Multi-Platform App' },
        { label: 'Scope', value: 'Multi-Location Operations' },
        { label: 'Status', value: '2027 Planned' }
      ],
      accent: '#1D1D1F'
    }
  };

  const currentPreview = productsPreview[activeTab];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative pt-16 pb-20 sm:pt-24 sm:pb-32 overflow-hidden bg-[#EBEFEE] border-b border-[#DED8D0]"
    >
      {/* Parallax Workspace Background Image Layer */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden"
        style={
          prefersReducedMotion
            ? undefined
            : { y: bgY, scale: bgScale, opacity: bgOpacity, willChange: 'transform, opacity' }
        }
      >
        <img
          src="/assets/aistudio/ux-store-jJT2r2n7lYA-unsplash_16d4452e.jpg"
          alt=""
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Subtle Warm-Dark Photo Tint for Crisp White Text Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-[#1C1613]/62 via-[#1C1613]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_at_50%_26%,rgba(24,18,15,0.44)_0%,rgba(24,18,15,0.18)_55%,rgba(24,18,15,0)_100%)]"
      />
      {/* Minimal Bottom Edge Blend into Canvas */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 sm:h-36 z-[1] pointer-events-none bg-gradient-to-t from-[#EBEFEE] via-[#EBEFEE]/65 to-transparent"
      />

      {/* Subdued Ambient Murmuration Canvas Texture */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <BirdFlockCanvas />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Centered Keynote-Grade Hero Introduction */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: headerY, opacity: headerOpacity, willChange: 'transform, opacity' }
          }
          className="text-center max-w-4xl mx-auto space-y-6"
        >

          {/* Crisp White Display Headline directly over tinted photo */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] text-white leading-[1.12] select-none text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]"
          >
            <span className="block">The Point Is</span>
            <span className="block">
              <span className="text-[#E09B72]">^</span> What&apos;s Possible.
            </span>
          </motion.h1>

          {/* Subheading - Crisp Ivory Prose with Optical Contrast Compensation */}
          <p className="text-base sm:text-lg md:text-xl text-[#F5F2EE] font-normal max-w-2xl mx-auto leading-relaxed tracking-[0.005em] text-balance drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)]">
            CaretCoders is a software research and venture engineering studio. We build mission-critical systems across precision agriculture, creator rights, and operational intelligence.
          </p>

          {/* Action Buttons - High-Contrast Single-Line Controls */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-sm font-medium">
            <button
              onClick={() => document.getElementById('hero-systems')?.scrollIntoView({ behavior: 'smooth' })}
              className="studio-btn-primary px-5 py-2.5 text-sm shadow-[0_4px_16px_rgba(0,0,0,0.28)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Systems</span>
              <ChevronRight className="w-4 h-4 ml-1 opacity-85" />
            </button>

            <button
              onClick={() => onNavigatePage('blog')}
              className="px-5 py-2.5 text-sm font-medium rounded-md bg-black/30 hover:bg-black/45 text-white border border-white/35 backdrop-blur-sm transition-all duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <span>Read Publications</span>
            </button>

            <button
              onClick={() => onNavigatePage('docs')}
              className="inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium text-white/95 hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-md"
            >
              <span>API Reference</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>

        {/* Interactive Engineering Spec Surface */}
        <motion.div
          id="hero-systems"
          style={prefersReducedMotion ? undefined : { y: specCardY, willChange: 'transform' }}
          className="mt-14 sm:mt-18 max-w-4xl mx-auto"
        >
          {/* Segmented Control Bar */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex p-1 rounded-md bg-[#F3EFEA]/95 backdrop-blur-sm border border-[#DED8D0] shadow-sm">
              {(['agritech', 'inksquirel', 'detailmint'] as const).map((key) => {
                const isSelected = activeTab === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`px-4 sm:px-5 py-1.5 text-xs sm:text-[13px] font-medium rounded transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-white text-[#4A413C] shadow-sm border border-[#DED8D0]'
                        : 'text-[#746860] hover:text-[#4A413C]'
                    }`}
                  >
                    {productsPreview[key].name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Studio Spec Surface */}
          <div className="studio-surface rounded-lg p-6 sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#4A413C]">
                    {currentPreview.name}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-[#746860]">
                    {currentPreview.tagline}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#746860] leading-relaxed">
                  {currentPreview.description}
                </p>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#DED8D0]">
                  {currentPreview.stats.map((stat, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <span className="text-[11px] text-[#948880] block">{stat.label}</span>
                      <span className="text-xs sm:text-sm font-semibold text-[#4A413C] block tabular-nums">{stat.value}</span>
                    </div>
                  ))}
                </div>

                {currentPreview.url ? (
                  <div className="pt-2 flex items-center space-x-4">
                    <a
                      href={currentPreview.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="studio-btn-primary px-4 py-2 text-xs inline-flex items-center space-x-1.5"
                    >
                      <span>Launch Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Three Value Pillars Summary Strip */}
        <div className="mt-16 sm:mt-20 p-6 sm:p-8 rounded-lg bg-[#F8F6F3]/95 backdrop-blur-sm border border-[#DED8D0] grid grid-cols-1 md:grid-cols-3 gap-8 shadow-sm">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4A413C] block">Multi-Location Mesh</span>
            <p className="text-xs sm:text-sm text-[#5A504B] leading-relaxed">
              Unified resource telemetry, employee scheduling, and revenue synchronization for distributed enterprise locations.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4A413C] block">Agritech Sensing</span>
            <p className="text-xs sm:text-sm text-[#5A504B] leading-relaxed">
              Continuous soil microbiome monitoring with computer vision to drastically reduce agricultural chemical inputs.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4A413C] block">Provenance & Rights</span>
            <p className="text-xs sm:text-sm text-[#5A504B] leading-relaxed">
              Immutable cryptographic proof of creation and access-controlled deck sharing engineered for creators.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
