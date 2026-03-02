import React from 'react';
import { FARM_TO_CUP_STEPS } from '../constants';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Sprout, Scissors, FlaskConical, Flame, Package2 } from 'lucide-react';

const STEP_ICONS = [
  <Sprout className="w-5 h-5" />,
  <Scissors className="w-5 h-5" />,
  <FlaskConical className="w-5 h-5" />,
  <Flame className="w-5 h-5" />,
  <Package2 className="w-5 h-5" />,
];

const FarmToCupSection: React.FC = () => {
  const headerReveal = useScrollReveal();
  const timelineReveal = useScrollReveal();

  return (
    <section id="farm-to-cup" className="py-16 sm:py-24 overflow-hidden" style={{ backgroundColor: '#EDE5D8' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div
          ref={headerReveal.ref}
          className={`text-center max-w-3xl mx-auto mb-14 sm:mb-20 ${headerReveal.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          <span className="text-brand-pink text-xs uppercase tracking-[0.4em] font-bold mb-3 sm:mb-4 block">
            Seed to Shipment
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-brand-dark mb-4 sm:mb-6">
            Farm to Cup.{' '}
            <span className="italic text-brand-gold">Every Step Traced.</span>
          </h2>
          <p className="text-neutral-500 font-light text-base sm:text-lg leading-relaxed">
            We control every stage of production — from the seed we plant to the bag on your doorstep. No blind spots. No middlemen.
          </p>
        </div>

        {/* Timeline — Desktop: 5 columns with connecting line. Mobile: vertical list */}
        <div
          ref={timelineReveal.ref}
          className={`${timelineReveal.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >

          {/* Desktop layout */}
          <div className="hidden lg:block relative">
            {/* Dashed connecting line */}
            <div
              className="absolute top-7 left-0 right-0 mx-auto"
              style={{ width: 'calc(100% - 112px)', left: '56px' }}
              aria-hidden="true"
            >
              <div
                className="h-px w-full"
                style={{
                  backgroundImage: 'repeating-linear-gradient(to right, #C9A227 0, #C9A227 12px, transparent 12px, transparent 24px)',
                }}
              />
            </div>

            <div className="grid grid-cols-5 gap-6">
              {FARM_TO_CUP_STEPS.map((step, idx) => (
                <div key={step.step} className="flex flex-col items-center text-center">
                  {/* Step circle */}
                  <div
                    className="relative z-10 w-14 h-14 rounded-full bg-brand-gold flex flex-col items-center justify-center shadow-lg mb-5 shrink-0"
                    aria-label={`Step ${step.step}`}
                  >
                    <span className="text-brand-dark font-serif font-bold text-lg leading-none">
                      {step.step}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="text-brand-gold mb-3" aria-hidden="true">
                    {STEP_ICONS[idx]}
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl text-brand-dark font-bold mb-1">
                    {step.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="text-brand-pink text-[10px] uppercase tracking-wider font-bold mb-3">
                    {step.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-neutral-500 text-sm font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile layout — vertical list */}
          <div className="lg:hidden flex flex-col gap-0">
            {FARM_TO_CUP_STEPS.map((step, idx) => (
              <div key={step.step} className="flex gap-5">
                {/* Left: circle + vertical line */}
                <div className="flex flex-col items-center shrink-0">
                  <div
                    className="w-12 h-12 rounded-full bg-brand-gold flex items-center justify-center shadow-md shrink-0"
                    aria-label={`Step ${step.step}`}
                  >
                    <span className="text-brand-dark font-serif font-bold text-base leading-none">
                      {step.step}
                    </span>
                  </div>
                  {idx < FARM_TO_CUP_STEPS.length - 1 && (
                    <div
                      className="flex-1 w-px mt-2"
                      style={{
                        backgroundImage: 'repeating-linear-gradient(to bottom, #C9A227 0, #C9A227 8px, transparent 8px, transparent 16px)',
                        minHeight: '40px',
                      }}
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Right: content */}
                <div className="pb-10 pt-1.5 flex-1">
                  <div className="flex items-center gap-2 mb-1 text-brand-gold">
                    {STEP_ICONS[idx]}
                  </div>
                  <h3 className="font-serif text-xl text-brand-dark font-bold mb-0.5">
                    {step.title}
                  </h3>
                  <p className="text-brand-pink text-[10px] uppercase tracking-wider font-bold mb-2">
                    {step.subtitle}
                  </p>
                  <p className="text-neutral-500 text-sm font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom accent */}
        <div className="mt-16 sm:mt-20 text-center">
          <div className="inline-flex items-center gap-3 bg-brand-gold/10 border border-brand-gold/20 px-6 py-3.5 rounded-2xl">
            <span className="text-brand-gold font-serif font-bold text-lg">5</span>
            <div className="w-px h-5 bg-brand-gold/30"></div>
            <span className="text-brand-dark text-xs font-bold uppercase tracking-wider">
              Steps · Zero Blind Spots · One Farm
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FarmToCupSection;
