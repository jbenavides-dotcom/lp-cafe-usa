import React from 'react';
import { ASSETS } from '../constants';
import { ArrowRight, Coffee as CoffeeIcon, Star, Truck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={ASSETS.HERO_BG}
          className="w-full h-full object-cover"
          alt="La Palma & El Tucán coffee farm aerial view - Zipacón, Colombia"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-black/20 to-transparent"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 pt-32 sm:pt-28 pb-24">
        <div className="max-w-3xl">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 rounded-full bg-brand-gold text-brand-dark text-[9px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] font-bold mb-6 sm:mb-8 animate-fade-in">
            <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-brand-dark" />
            World Barista Championship 2019
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-4 sm:mb-6 leading-[1.12] text-white">
            Colombia's Most Awarded Coffee,{' '}
            <br className="hidden sm:block" />
            <span className="italic text-brand-beige">Roasted for the World</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-white/90 mb-4 sm:mb-6 max-w-2xl font-light leading-relaxed">
            From Zipacón's cloud forest at 1,800m — ultra-rare varieties that have set world records.
          </p>

          {/* Price placeholder */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 sm:mb-10">
            <div className="bg-white/10 backdrop-blur-sm px-5 sm:px-6 py-3 rounded-xl border border-white/20">
              <span className="text-white/60 text-[10px] uppercase tracking-wider block mb-0.5">Starting from</span>
              <span className="text-2xl sm:text-3xl font-bold text-white font-serif">From $TBD</span>
              <span className="text-white/70 text-xs ml-1">/ 250g</span>
            </div>
            <div className="flex items-center gap-2 text-white/80 text-xs sm:text-sm">
              <CoffeeIcon className="w-4 h-4 text-brand-gold" />
              <span>Roasted to order · Ships within 48h</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#products"
              className="bg-brand-gold text-brand-dark px-6 sm:px-8 py-4 sm:py-5 font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-3 hover:scale-105 hover:bg-brand-gold/80 transition-all shadow-2xl rounded-lg active:scale-95"
            >
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#story"
              className="glass-morphism text-white px-6 sm:px-8 py-4 sm:py-5 font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-3 hover:bg-white/10 transition-all rounded-lg active:scale-95"
            >
              Our Story
            </a>
          </div>

          {/* Floating badge */}
          <div className="mt-8 sm:mt-10 inline-flex items-center gap-2 bg-brand-green/80 backdrop-blur-sm text-white px-4 py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider border border-white/10">
            <Truck className="w-3.5 h-3.5" />
            Free worldwide shipping over $80
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
