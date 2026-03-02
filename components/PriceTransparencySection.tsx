import React from 'react';
import { PRICE_TRANSPARENCY } from '../constants';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Eye, ArrowRight } from 'lucide-react';

const PriceTransparencySection: React.FC = () => {
  const headerReveal = useScrollReveal();
  const cardsReveal = useScrollReveal();
  const noteReveal = useScrollReveal();

  return (
    <section id="transparency" className="py-16 sm:py-24 bg-brand-navy overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div
          ref={headerReveal.ref}
          className={`text-center max-w-3xl mx-auto mb-14 sm:mb-20 ${headerReveal.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-brand-gold px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
            <Eye className="w-3.5 h-3.5" />
            Radical Transparency
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-4 sm:mb-6">
            What We Pay.{' '}
            <span className="italic text-brand-gold">Where Every Dollar Goes.</span>
          </h2>
          <p className="text-white/50 font-light text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Most coffee brands hide their margins. We believe you deserve to know exactly what you're paying for — and why it's worth it.
          </p>
        </div>

        {/* Price Cards */}
        <div
          ref={cardsReveal.ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 ${cardsReveal.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          {PRICE_TRANSPARENCY.map((item, idx) => (
            <div
              key={idx}
              className="relative bg-white/5 border border-white/10 rounded-2xl p-7 sm:p-8 flex flex-col hover:bg-white/8 hover:border-white/20 transition-all duration-300 group"
              style={{ borderTop: `4px solid ${item.color}` }}
            >
              {/* Label */}
              <span
                className="text-[10px] font-bold uppercase tracking-widest mb-5 block"
                style={{ color: item.color }}
              >
                {item.label}
              </span>

              {/* Amount */}
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl sm:text-5xl font-serif font-bold text-white leading-none">
                  {item.amount}
                </span>
                {item.amount !== 'TBD' && (
                  <span className="text-white/30 text-sm font-medium">
                    {item.per}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-white/50 text-sm font-light leading-relaxed flex-1">
                {item.description}
              </p>

              {/* Bottom accent line that grows on hover */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>

        {/* Separator */}
        <div className="mt-12 sm:mt-16 flex items-center gap-6" aria-hidden="true">
          <div className="flex-1 h-px bg-white/5"></div>
          <div className="w-2 h-2 rounded-full bg-brand-gold/30"></div>
          <div className="flex-1 h-px bg-white/5"></div>
        </div>

        {/* Bottom note */}
        <div
          ref={noteReveal.ref}
          className={`mt-12 sm:mt-16 text-center ${noteReveal.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          <p className="text-white/40 font-light text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8">
            When prices are set, you'll know exactly where every dollar goes. We'll publish the full breakdown — farmer share, export costs, roasting, and our margin — right here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <a
              href="#order"
              className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange/80 text-white px-8 py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all active:scale-95 hover:scale-105"
            >
              <ArrowRight className="w-4 h-4" />
              Get Notified When We Launch
            </a>
            <span className="text-white/25 text-[10px] font-medium uppercase tracking-wider hidden sm:block">
              or
            </span>
            <a
              href="#products"
              className="text-white/40 hover:text-white text-xs font-medium uppercase tracking-wider transition-colors"
            >
              Browse our coffees
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceTransparencySection;
