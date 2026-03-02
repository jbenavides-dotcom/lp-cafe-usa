import React from 'react';
import { COFFEES, WHY_US } from '../constants';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRight, Globe, ShoppingBag, Clock } from 'lucide-react';

const ProductsSection: React.FC = () => {
  const whyReveal = useScrollReveal();
  const gridReveal = useScrollReveal();
  const ctaReveal = useScrollReveal();

  return (
    <section id="products" className="py-16 sm:py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <span className="text-brand-pink text-xs uppercase tracking-[0.4em] font-bold mb-3 sm:mb-4 block">
            Single-Origin Specialty Lots
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-brand-dark mb-4 sm:mb-6">
            Six Varieties. One Extraordinary Farm.
          </h2>
          <p className="text-neutral-500 font-light text-base sm:text-lg leading-relaxed">
            Each lot is a reflection of terroir, innovation, and obsession with quality.
          </p>
        </div>

        {/* Why Us Cards */}
        <div
          ref={whyReveal.ref}
          className={`relative mb-16 sm:mb-20 ${whyReveal.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          <div className="absolute top-0 left-0 w-64 h-64 bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-pink/5 blur-[120px] rounded-full pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {WHY_US.map((item, idx) => (
              <div
                key={idx}
                className="group bg-white border border-brand-beige/30 p-6 sm:p-7 rounded-2xl hover:bg-brand-gold/5 hover:border-brand-gold/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-4 group-hover:bg-brand-gold group-hover:text-white transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-brand-dark font-bold text-sm sm:text-base mb-1.5">{item.title}</h3>
                <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div
          ref={gridReveal.ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 ${gridReveal.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          {COFFEES.map((coffee) => (
            <article
              key={coffee.id}
              className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
            >
              {/* Card Header - Gradient */}
              <div
                className="relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${coffee.gradientFrom}, ${coffee.gradientTo})`,
                  minHeight: '220px',
                }}
              >
                {/* Process badge - top right */}
                <span
                  className="absolute top-4 right-4 px-3 py-1 rounded-full text-white text-[9px] font-bold uppercase tracking-wider z-10"
                  style={{ backgroundColor: coffee.processColor }}
                >
                  {coffee.process}
                </span>

                {/* Featured badge - top left */}
                {coffee.featured && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-gold text-brand-dark text-[9px] font-bold uppercase tracking-wider z-10">
                    Featured
                  </span>
                )}

                {/* Watermark - first letter */}
                <div
                  className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
                  aria-hidden="true"
                >
                  <span
                    className="text-[10rem] font-serif font-bold text-white leading-none"
                    style={{ opacity: 0.05 }}
                  >
                    {coffee.name.charAt(0)}
                  </span>
                </div>

                {/* Name + SCA score at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-white drop-shadow-sm">
                    {coffee.name}
                  </h3>
                  {/* SCA score badge — gold background, prominent */}
                  {coffee.scaScore && (
                    <span className="inline-flex items-center gap-1 mt-2 bg-brand-gold text-brand-dark text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md">
                      SCA&nbsp;
                      <span className="text-[12px] font-extrabold">{coffee.scaScore}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-8">
                {/* Variety chip */}
                <span className="inline-block px-3 py-1 bg-brand-gold/10 text-brand-gold text-[10px] font-bold uppercase tracking-wider rounded-full mb-4 border border-brand-gold/20">
                  {coffee.variety}
                </span>

                {/* Tasting notes as chips */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {coffee.tastingNoteChips?.map((note) => (
                    <span
                      key={note}
                      className="inline-block px-2.5 py-1 bg-brand-beige/40 text-neutral-600 text-[10px] font-semibold rounded-full border border-brand-beige/60"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="text-neutral-700 text-sm leading-relaxed mb-6">
                  {coffee.description}
                </p>

                {/* Price + Order CTA */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="text-neutral-300 text-[9px] font-bold uppercase tracking-widest">Price</span>
                    <span className="text-neutral-500 text-xs font-medium">Coming soon</span>
                  </div>
                  <a
                    href="#order"
                    className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange/80 text-white px-4 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all active:scale-95"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    Order Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mid-section CTA */}
        <div
          ref={ctaReveal.ref}
          className={`mt-14 sm:mt-20 text-center ${ctaReveal.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-8 bg-white px-8 sm:px-12 py-5 sm:py-6 rounded-2xl shadow-sm border border-brand-beige/30">
            <div className="flex items-center gap-2 text-neutral-600 text-xs sm:text-sm font-medium">
              <Globe className="w-4 h-4 text-brand-gold" />
              Direct farm shipping worldwide
            </div>
            <div className="w-px h-5 bg-brand-beige/50 hidden sm:block"></div>
            <div className="flex items-center gap-2 text-neutral-600 text-xs sm:text-sm font-medium">
              <ShoppingBag className="w-4 h-4 text-brand-gold" />
              Roasted to order
            </div>
            <div className="w-px h-5 bg-brand-beige/50 hidden sm:block"></div>
            <div className="flex items-center gap-2 text-neutral-600 text-xs sm:text-sm font-medium">
              <Clock className="w-4 h-4 text-brand-gold" />
              Ships within 48h
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProductsSection;
