import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductsSection from './components/ProductsSection';
import ProcessSection from './components/ProcessSection';
import FarmToCupSection from './components/FarmToCupSection';
import PriceTransparencySection from './components/PriceTransparencySection';
import { ASSETS, WHATSAPP_URL, SHOPIFY_URL, CONTACT_INFO, STATS } from './constants';
import { MessageCircle, ShoppingBag, Mail, Leaf, Award, ArrowRight } from 'lucide-react';
import { trackWhatsAppClick, trackEmailClick, trackSocialClick, initScrollTracking } from './hooks/useAnalytics';
import { useScrollReveal } from './hooks/useScrollReveal';

// Stats Bar Component (inline)
const StatsBar: React.FC = () => (
  <section className="bg-brand-navy py-10 sm:py-12 lg:py-14 border-y border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {STATS.map((stat, idx) => (
          <div key={idx} className="text-center">
            <div className="mb-1">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-brand-gold">
                {stat.value}
              </span>
              {stat.suffix && (
                <span className="text-xl sm:text-2xl font-bold text-brand-gold/70 ml-0.5">
                  {stat.suffix}
                </span>
              )}
            </div>
            <p className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider mb-0.5">
              {stat.label}
            </p>
            <p className="text-white/40 text-[10px] sm:text-xs font-light">
              {stat.sublabel}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Story Section Component (inline)
const StorySection: React.FC = () => {
  const reveal1 = useScrollReveal();
  const reveal2 = useScrollReveal();

  return (
    <section id="story" className="py-16 sm:py-24 lg:py-32 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div
          ref={reveal1.ref}
          className={`max-w-4xl mx-auto text-center mb-16 sm:mb-20 ${reveal1.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          <span className="text-brand-pink text-xs uppercase tracking-[0.4em] font-bold mb-3 sm:mb-4 block">
            Our Story
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-brand-dark mb-6 sm:mb-8 leading-tight">
            Not just coffee.{' '}
            <span className="italic text-brand-pink">A philosophy.</span>
          </h2>
          <p className="text-neutral-500 font-light text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            In 2012, we made a decision that changed everything — zero chemicals, regenerative farming, and an obsessive commitment to producing the world's finest coffee.
          </p>
        </div>

        {/* Story Content */}
        <div
          ref={reveal2.ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center ${reveal2.isVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
              <img
                src={ASSETS.CAFETALES}
                alt="La Palma & El Tucán coffee farm - regenerative agriculture"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
            {/* Award badge overlay */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-white p-4 sm:p-6 rounded-2xl shadow-xl border border-brand-beige/30 hidden sm:block">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-brand-gold" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-brand-dark">World Record</p>
                  <p className="text-xs text-neutral-500 italic">$303 USD per pound</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <div className="space-y-5 sm:space-y-6 text-neutral-600 font-light leading-relaxed text-base sm:text-lg">
              <p>
                Nestled in the cloud forest of <strong className="text-brand-dark font-semibold">Zipacón, Cundinamarca</strong> at 1,800 meters above sea level, La Palma & El Tucán was founded with one conviction: the most exceptional coffee in the world grows in Colombia.
              </p>
              <p>
                Since 2012, we've farmed without a single chemical input. We practice regenerative agriculture with 27 plant species per hectare, creating a living ecosystem that produces coffee of incomparable complexity.
              </p>
              <p>
                Our work has been recognized globally. In 2019, world barista champion <strong className="text-brand-dark font-semibold">Jooyeon Jeon</strong> won the World Barista Championship in Boston using our Sidra variety. Our lots have reached the record price of <strong className="text-brand-dark font-semibold">$303 USD per pound</strong> — the highest ever paid for Colombian coffee.
              </p>
              <p>
                Every bag we ship carries this story. Every cup connects you to the mountain, the people, and the philosophy behind it.
              </p>
            </div>

            {/* Milestones */}
            <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-4 sm:gap-5">
              {[
                { year: '2012', text: 'Farm founded. Zero chemicals from day one.' },
                { year: '2019', text: 'WBC Champion used our Sidra variety.' },
                { year: '$303', text: 'Record price per pound — Colombian history.' },
                { year: '30+', text: 'Countries receive our coffee directly.' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-4 sm:p-5 rounded-2xl border border-brand-beige/30 shadow-sm">
                  <p className="text-brand-gold font-serif font-bold text-xl sm:text-2xl mb-1">{item.year}</p>
                  <p className="text-neutral-500 text-xs sm:text-sm leading-snug">{item.text}</p>
                </div>
              ))}
            </div>

            {/* Organic badge */}
            <div className="mt-8 sm:mt-10 inline-flex items-center gap-3 bg-brand-green/10 border border-brand-green/20 text-brand-green px-5 py-3 rounded-xl">
              <Leaf className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">100% Organic · Certified · Since 2012</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main App
const App: React.FC = () => {
  useEffect(() => { initScrollTracking(); }, []);

  return (
    <div className="min-h-screen bg-brand-light selection:bg-brand-pink selection:text-white">
      <Navbar />

      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Stats Bar */}
        <StatsBar />

        {/* 3. Products Section */}
        <ProductsSection />

        {/* 4. Farm to Cup Section (NEW) */}
        <FarmToCupSection />

        {/* 5. Process Section */}
        <ProcessSection />

        {/* 6. Price Transparency Section (NEW) */}
        <PriceTransparencySection />

        {/* 7. Story Section */}
        <StorySection />

        {/* 8. Final CTA - Order Section */}
        <section id="order" className="relative py-20 sm:py-28 lg:py-40 overflow-hidden bg-brand-dark">
          {/* Background image */}
          <div className="absolute inset-0 z-0">
            <img
              src={ASSETS.CAFETALES}
              className="w-full h-full object-cover opacity-25"
              alt="Order La Palma & El Tucán specialty coffee"
              loading="lazy"
              width="800"
              height="600"
            />
            <div className="absolute inset-0 bg-brand-navy/70 mix-blend-multiply"></div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="inline-block bg-brand-gold/20 text-brand-gold px-5 py-2 rounded-full text-xs uppercase tracking-wider font-bold mb-6 border border-brand-gold/20">
              Limited Lots Available
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-6 sm:mb-8 text-white leading-tight">
              Order the World's Most <br className="hidden sm:block" />
              <span className="italic text-brand-beige">Awarded Coffee</span>
            </h2>

            <p className="text-white/70 mb-8 sm:mb-10 max-w-2xl mx-auto text-base sm:text-lg font-light leading-relaxed">
              Roasted to order in Zipacón, Colombia. Direct from the farm that set world records. Ships to the USA in 5–10 business days.
            </p>

            {/* Shipping note */}
            <div className="inline-block bg-white/8 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/15 mb-10">
              <span className="text-white/50 text-xs uppercase tracking-wider">Free shipping on orders over</span>
              <span className="text-white text-2xl font-serif font-bold mx-2">$80</span>
              <span className="text-white/50 text-xs uppercase tracking-wider">USD</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {/* Shopify / Shop */}
              <a
                href={SHOPIFY_URL}
                className="bg-brand-orange hover:bg-brand-orange/80 text-white px-8 sm:px-12 py-5 sm:py-6 font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-3 transition-all shadow-2xl active:scale-95 w-full sm:w-auto rounded-xl hover:scale-105"
                aria-label="Shop specialty coffee"
              >
                <ArrowRight className="w-5 h-5" />
                Shop Now
              </a>

              {/* WhatsApp */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 sm:px-12 py-5 sm:py-6 font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-3 transition-all shadow-2xl active:scale-95 w-full sm:w-auto rounded-xl"
                aria-label="Order via WhatsApp"
                onClick={() => trackWhatsAppClick('cta_final')}
              >
                <MessageCircle className="w-5 h-5" />
                Order via WhatsApp
              </a>

              {/* Email */}
              <a
                href={`mailto:${CONTACT_INFO.email}?subject=Specialty%20Coffee%20Order%20Inquiry`}
                className="border-2 border-white/30 text-white hover:border-white hover:bg-white/10 px-8 sm:px-12 py-5 sm:py-6 font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95 w-full sm:w-auto rounded-xl"
                aria-label="Order via email"
                onClick={() => trackEmailClick('cta_final')}
              >
                <Mail className="w-5 h-5" />
                Email Us
              </a>
            </div>

            <p className="mt-6 text-white/40 text-xs">
              Immediate response · We speak English · Roasted to order
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="footer" className="bg-brand-dark py-16 sm:py-24 lg:py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-20">

          {/* Brand */}
          <div className="col-span-1 sm:col-span-2">
            <div className="flex flex-col mb-6 sm:mb-8 lg:mb-10">
              <span className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold tracking-tight mb-1">
                <span className="text-brand-gold">LA PALMA</span>
                <span className="text-brand-pink mx-1">&amp;</span>
                <span className="text-brand-gold">EL TUCÁN</span>
              </span>
              <span className="text-brand-pink font-serif text-sm sm:text-base lg:text-lg italic">
                Specialty Coffee · Roasters
              </span>
            </div>
            <p className="text-white/50 max-w-sm leading-relaxed mb-6 sm:mb-8 text-sm font-light">
              Located in Zipacón, Cundinamarca, Colombia — in the cloud forest at 1,800m above sea level. Shipping world-record specialty coffee to 30+ countries.
            </p>
            <div className="flex flex-wrap gap-6 sm:gap-8 lg:gap-10 text-white/40 font-bold text-[10px] uppercase tracking-widest">
              <a
                href={CONTACT_INFO.instagram_coffee}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-pink transition-colors"
                onClick={() => trackSocialClick('instagram_coffee')}
              >
                Instagram (Coffee)
              </a>
              <a
                href={CONTACT_INFO.instagram_hotel}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-pink transition-colors"
                onClick={() => trackSocialClick('instagram_hotel')}
              >
                Instagram (Hotel)
              </a>
              <a
                href={CONTACT_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-pink transition-colors"
                onClick={() => trackSocialClick('website')}
              >
                Hotel Website
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h5 className="text-brand-pink font-bold uppercase tracking-[0.3em] text-[10px] mb-6 sm:mb-8 lg:mb-10">
              Explore
            </h5>
            <ul className="space-y-3 sm:space-y-4 lg:space-y-5 text-xs text-white/50 font-medium">
              <li><a href="#hero" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Our Coffee</a></li>
              <li><a href="#farm-to-cup" className="hover:text-white transition-colors">Farm to Cup</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">Our Process</a></li>
              <li><a href="#transparency" className="hover:text-white transition-colors">Price Transparency</a></li>
              <li><a href="#story" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#order" className="hover:text-white transition-colors">Order</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-brand-pink font-bold uppercase tracking-[0.3em] text-[10px] mb-6 sm:mb-8 lg:mb-10">
              Contact
            </h5>
            <div className="text-white/50 text-xs leading-loose font-medium flex flex-col gap-2">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="hover:text-white transition-colors break-all sm:break-normal"
                onClick={() => trackEmailClick('footer')}
              >
                {CONTACT_INFO.email}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                onClick={() => trackWhatsAppClick('footer')}
              >
                {CONTACT_INFO.whatsapp}
              </a>
              <p className="text-white/30">Zipacón, Cundinamarca, Colombia</p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 sm:mt-24 pt-8 sm:pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
          <div className="text-white/20 text-[8px] sm:text-[9px] uppercase tracking-[0.3em] sm:tracking-[0.4em] font-bold text-center md:text-left">
            &copy; {new Date().getFullYear()} La Palma &amp; El Tucán. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            <span className="text-white/20 text-[8px] sm:text-[9px] uppercase tracking-[0.3em] sm:tracking-[0.4em] font-bold italic">
              WBC 2019 — Jooyeon Jeon
            </span>
            <div className="w-px h-3 sm:h-4 bg-white/10 hidden sm:block"></div>
            <span className="text-white/20 text-[8px] sm:text-[9px] uppercase tracking-[0.3em] sm:tracking-[0.4em] font-bold">
              $303 / lb World Record
            </span>
            <div className="w-px h-3 sm:h-4 bg-white/10 hidden sm:block"></div>
            <span className="text-white/20 text-[8px] sm:text-[9px] uppercase tracking-[0.3em] sm:tracking-[0.4em] font-bold">
              100% Organic Since 2012
            </span>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 hover:bg-[#128C7E] active:scale-95 transition-all duration-300"
        aria-label="Contact us via WhatsApp"
        onClick={() => trackWhatsAppClick('floating_button')}
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
      </a>
    </div>
  );
};

export default App;
