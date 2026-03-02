import React from 'react';
import { PROCESS_STEPS, ASSETS, CONTACT_INFO } from '../constants';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRight } from 'lucide-react';

const ProcessSection: React.FC = () => {
  const headerReveal = useScrollReveal();
  const stepsReveal = useScrollReveal();
  const ctaReveal = useScrollReveal();

  return (
    <section id="process" className="relative py-16 sm:py-24 lg:py-32 bg-brand-dark overflow-hidden">
      {/* Background image with very low opacity */}
      <div className="absolute inset-0 z-0">
        <img
          src={ASSETS.PROCESSING}
          alt="La Palma & El Tucán processing station"
          className="w-full h-full object-cover opacity-10"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-brand-dark/60"></div>
      </div>

      {/* Decorative blurs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-gold/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-brand-pink/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div
          ref={headerReveal.ref}
          className={`text-center max-w-3xl mx-auto mb-14 sm:mb-20 ${headerReveal.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          <span className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold mb-3 sm:mb-4 block">
            The Science Behind the Cup
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-4 sm:mb-6">
            Three Processes That Changed Coffee
          </h2>
          <p className="text-white/60 font-light text-base sm:text-lg leading-relaxed">
            Our obsession with fermentation science has produced world-record results and set new standards for specialty coffee globally.
          </p>
        </div>

        {/* Process Steps - 3 columns */}
        <div
          ref={stepsReveal.ref}
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 ${stepsReveal.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="relative group bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-10 hover:bg-white/8 hover:border-brand-gold/30 transition-all duration-500"
            >
              {/* Watermark number */}
              <div
                className="absolute top-6 right-8 font-serif font-bold text-white leading-none select-none pointer-events-none"
                style={{ fontSize: '6rem', opacity: 0.04 }}
                aria-hidden="true"
              >
                {step.number}
              </div>

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-brand-dark group-hover:border-brand-gold transition-all duration-300">
                {step.icon}
              </div>

              {/* Step number label */}
              <span className="text-brand-gold text-[10px] uppercase tracking-[0.4em] font-bold mb-2 block">
                Step {step.number}
              </span>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-serif text-white mb-1">
                {step.title}
              </h3>

              {/* Subtitle */}
              <p className="text-brand-pink text-xs uppercase tracking-wider font-bold mb-4">
                {step.subtitle}
              </p>

              {/* Duration badge */}
              <div className="inline-flex items-center gap-1.5 bg-brand-gold/10 border border-brand-gold/20 text-brand-gold px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-5">
                {step.duration}
              </div>

              {/* Description */}
              <p className="text-white/60 text-sm leading-relaxed font-light">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          ref={ctaReveal.ref}
          className={`mt-16 sm:mt-20 text-center ${ctaReveal.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          <p className="text-white/50 text-sm mb-5 font-light">
            Want to see these processes in person?
          </p>
          <a
            href={CONTACT_INFO.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-brand-gold font-bold uppercase text-[10px] sm:text-xs tracking-widest border-b-2 border-brand-gold pb-1.5 hover:gap-4 transition-all duration-300"
          >
            Visit the Farm
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
