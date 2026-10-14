import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { calculateRecommendations } from '../utils/recommendationEngine';

export default function ConciergePage({ setActivePage, onOpenAppointment, onOpenFindYourLook }) {
  const [activeTab, setActiveTab] = useState('styling'); // 'styling' | 'gift' | 'fit' | 'appointment'

  // Gift Concierge State
  const [giftRecipient, setGiftRecipient] = useState('Mother');
  const [giftOccasion, setGiftOccasion] = useState('Wedding');
  const [giftBudget, setGiftBudget] = useState('₹50,000 - ₹1,00,000');
  const [giftNote, setGiftNote] = useState('');
  const [giftSaved, setGiftSaved] = useState(false);

  // Sizing State
  const [usualSize, setUsualSize] = useState('M');
  const [height, setHeight] = useState("5'6\"");
  const [fitPreference, setFitPreference] = useState('Classic Tailored');

  // Gift Filtering
  const giftRecommendations = PRODUCTS.filter(p => {
    if (giftBudget === 'Under ₹50,000') return p.price < 50000;
    if (giftBudget === '₹50,000 - ₹1,00,000') return p.price >= 50000 && p.price <= 100000;
    return p.price > 100000;
  }).slice(0, 4);

  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {/* 1. CONCIERGE SALON HERO */}
      <section className="w-full bg-[#0D0D0D] text-[#F9F6F0] py-24 px-margin-mobile lg:px-margin-desktop border-b border-[#222222] relative overflow-hidden text-center">
        <div className="max-w-4xl mx-auto relative z-10 animate-fade-in-up">
          <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-[0.4em] uppercase block mb-4">
            PRIVATE CLIENT SALON
          </span>
          <h1 className="font-display-xl text-4xl md:text-6xl lg:text-7xl text-[#F9F6F0] mb-6 leading-tight">
            QUEENS CONCIERGE
          </h1>
          <p className="font-body-lg text-[#C8C8C8] text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Consider it your private invitation to discover the right piece, the right look and the right moment.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
            <button 
              onClick={() => setActiveTab('styling')}
              className="w-full sm:w-auto px-10 py-4 bg-[#D4AF37] text-black font-label-caps tracking-[0.2em] text-xs hover:bg-[#F9F6F0] transition-colors"
            >
              START YOUR CONSULTATION
            </button>
            <button 
              onClick={() => {
                setActivePage('sarees');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-10 py-4 border border-[#F9F6F0] text-[#F9F6F0] font-label-caps tracking-[0.2em] text-xs hover:bg-[#F9F6F0] hover:text-black transition-colors"
            >
              EXPLORE THE COLLECTION
            </button>
          </div>
        </div>
      </section>

      {/* 2. CONSULTATION TRACKS NAVIGATION */}
      <div className="w-full bg-surface-container-low border-b border-outline-variant/30 sticky top-[112px] z-30">
        <div className="max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm] flex justify-center overflow-x-auto gap-8 py-4">
          <button 
            onClick={() => setActiveTab('styling')}
            className={`font-label-caps text-xs tracking-widest py-2 transition-colors whitespace-nowrap ${
              activeTab === 'styling' ? 'text-primary font-bold border-b-2 border-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            PERSONAL STYLING
          </button>
          <button 
            onClick={() => setActiveTab('gift')}
            className={`font-label-caps text-xs tracking-widest py-2 transition-colors whitespace-nowrap ${
              activeTab === 'gift' ? 'text-primary font-bold border-b-2 border-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            GIFT CONCIERGE
          </button>
          <button 
            onClick={() => setActiveTab('fit')}
            className={`font-label-caps text-xs tracking-widest py-2 transition-colors whitespace-nowrap ${
              activeTab === 'fit' ? 'text-primary font-bold border-b-2 border-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            SIZE & FIT ASSISTANCE
          </button>
          <button 
            onClick={() => setActiveTab('appointment')}
            className={`font-label-caps text-xs tracking-widest py-2 transition-colors whitespace-nowrap ${
              activeTab === 'appointment' ? 'text-primary font-bold border-b-2 border-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            PRIVATE APPOINTMENT
          </button>
        </div>
      </div>

      {/* 3. TRACK CONTENT BODY */}
      <section className="w-full px-4 sm:px-8 lg:px-[2.5cm] py-16 flex-1">
        <div className="max-w-[1840px] mx-auto">
          
          {/* TRACK A: PERSONAL STYLING */}
          {activeTab === 'styling' && (
            <div className="flex flex-col items-center text-center animate-fade-in-up">
              <span className="font-label-caps text-tertiary-fixed-dim text-xs tracking-widest mb-3 block">AI-GUIDED PERSONAL DISCOVERY</span>
              <h2 className="font-display-xl text-primary text-3xl md:text-5xl mb-6">Personal Styling Appointment</h2>
              <p className="font-body-lg text-on-surface-variant font-light max-w-2xl mx-auto mb-10 leading-relaxed text-base">
                Let our intelligent styling engine curate a bespoke collection based on your occasion, mood, and colour preferences.
              </p>
              <button 
                onClick={onOpenFindYourLook}
                className="px-12 py-4 bg-primary text-on-primary font-label-caps tracking-[0.2em] text-xs hover:bg-surface-tint transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                LAUNCH STYLING JOURNEY
              </button>
            </div>
          )}

          {/* TRACK B: GIFT CONCIERGE */}
          {activeTab === 'gift' && (
            <div className="flex flex-col gap-12 animate-fade-in-up">
              <div className="text-center max-w-2xl mx-auto">
                <span className="font-label-caps text-tertiary-fixed-dim text-xs tracking-widest mb-2 block">CURATED GIFTING</span>
                <h2 className="font-display-xl text-primary text-3xl md:text-5xl mb-4">Find the Perfect Gift</h2>
                <p className="font-body-md text-on-surface-variant font-light text-sm">
                  Select the recipient and budget to reveal heirlooms that express timeless affection.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-surface-container-low p-8 lg:p-12 border border-outline-variant/30">
                <div className="lg:col-span-5 flex flex-col gap-6">
                  <div>
                    <label className="font-label-caps text-xs text-primary block mb-2">WHO IS IT FOR?</label>
                    <select 
                      value={giftRecipient} 
                      onChange={(e) => setGiftRecipient(e.target.value)}
                      className="w-full bg-surface border border-outline-variant/30 p-3 font-label-caps text-xs text-primary outline-none"
                    >
                      {['Mother', 'Wife', 'Sister', 'Daughter', 'Bride', 'Friend', 'Someone Special'].map(rec => (
                        <option key={rec} value={rec}>{rec}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-label-caps text-xs text-primary block mb-2">OCCASION</label>
                    <select 
                      value={giftOccasion} 
                      onChange={(e) => setGiftOccasion(e.target.value)}
                      className="w-full bg-surface border border-outline-variant/30 p-3 font-label-caps text-xs text-primary outline-none"
                    >
                      {['Wedding', 'Anniversary', 'Birthday', 'Festive', 'Milestone', 'Just Because'].map(occ => (
                        <option key={occ} value={occ}>{occ}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-label-caps text-xs text-primary block mb-2">BUDGET RANGE</label>
                    <select 
                      value={giftBudget} 
                      onChange={(e) => setGiftBudget(e.target.value)}
                      className="w-full bg-surface border border-outline-variant/30 p-3 font-label-caps text-xs text-primary outline-none"
                    >
                      <option value="Under ₹50,000">Under ₹50,000</option>
                      <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
                      <option value="Above ₹1,00,000">Above ₹1,00,000 (Royal High-Jewellery)</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-label-caps text-xs text-primary block mb-2">ADD COMPLIMENTARY GIFT NOTE</label>
                    <textarea 
                      rows="3"
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Write a message to be printed on handmade wax-sealed parchment..."
                      className="w-full bg-surface border border-outline-variant/30 p-3 text-xs text-primary outline-none resize-none"
                    />
                    {giftNote && (
                      <p className="font-body-md text-[10px] text-tertiary-fixed-dim mt-1 font-light">
                        ✓ Gift note attached for wax-sealed presentation box.
                      </p>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-6">
                  <h3 className="font-headline-md text-primary text-xl border-b border-outline-variant/20 pb-3">
                    RECOMMENDED GIFTS FOR YOUR {giftRecipient.toUpperCase()}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {giftRecommendations.map((item) => (
                      <div key={item.id} className="bg-surface p-4 border border-outline-variant/20 flex flex-col">
                        <img src={item.image} alt={item.name} className="w-full aspect-[4/5] object-cover mb-3" />
                        <span className="font-label-caps text-[9px] text-tertiary-fixed-dim">{item.category}</span>
                        <h4 className="font-body-md text-primary text-sm font-medium truncate">{item.name}</h4>
                        <span className="font-price-lg text-primary text-sm font-bold mt-1">₹{item.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TRACK C: SIZE & FIT ASSISTANCE */}
          {activeTab === 'fit' && (
            <div className="flex flex-col gap-12 animate-fade-in-up">
              <div className="text-center max-w-2xl mx-auto">
                <span className="font-label-caps text-tertiary-fixed-dim text-xs tracking-widest mb-2 block">ATELIER GUIDANCE</span>
                <h2 className="font-display-xl text-primary text-3xl md:text-5xl mb-4">Size & Fit Assistance</h2>
                <p className="font-body-md text-on-surface-variant font-light text-sm">
                  Receive personalized drape and blouse tailoring recommendations from our master drapers.
                </p>
              </div>

              <div className="max-w-3xl mx-auto w-full bg-surface-container-low p-8 lg:p-12 border border-outline-variant/30 flex flex-col gap-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="font-label-caps text-xs text-primary block mb-2">USUAL APPAREL SIZE</label>
                    <select 
                      value={usualSize}
                      onChange={(e) => setUsualSize(e.target.value)}
                      className="w-full bg-surface border border-outline-variant/30 p-3 font-label-caps text-xs text-primary outline-none"
                    >
                      {['XS', 'S', 'M', 'L', 'XL', 'Custom Bespoke'].map(sz => (
                        <option key={sz} value={sz}>{sz}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-label-caps text-xs text-primary block mb-2">APPROX. HEIGHT</label>
                    <select 
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="w-full bg-surface border border-outline-variant/30 p-3 font-label-caps text-xs text-primary outline-none"
                    >
                      {["5'2\"", "5'4\"", "5'6\"", "5'8\"", "5'10\"+"].map(h => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-label-caps text-xs text-primary block mb-2">FIT PREFERENCE</label>
                    <select 
                      value={fitPreference}
                      onChange={(e) => setFitPreference(e.target.value)}
                      className="w-full bg-surface border border-outline-variant/30 p-3 font-label-caps text-xs text-primary outline-none"
                    >
                      <option value="Classic Tailored">Classic Tailored</option>
                      <option value="Relaxed Drape">Relaxed Drape</option>
                      <option value="Fitted Couture">Fitted Couture</option>
                    </select>
                  </div>
                </div>

                <div className="bg-surface p-6 border border-outline-variant/20 flex flex-col gap-3">
                  <h4 className="font-headline-md text-primary text-lg">ATELIER FIT ESTIMATE</h4>
                  <p className="font-body-md text-on-surface-variant text-xs leading-relaxed font-light">
                    For your estimated height of {height} and preferred {fitPreference} fit, our standard 5.5-meter sarees with 0.8m unstitched silk blouse fabric will drape flawlessly. Custom blouse measurements can be submitted post-checkout to our Concierge drapers.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TRACK D: PRIVATE APPOINTMENT */}
          {activeTab === 'appointment' && (
            <div className="flex flex-col items-center text-center animate-fade-in-up">
              <span className="font-label-caps text-tertiary-fixed-dim text-xs tracking-widest mb-3 block">PRIVATE SALON CONSULTATION</span>
              <h2 className="font-display-xl text-primary text-3xl md:text-5xl mb-6">Book a Private Appointment</h2>
              <p className="font-body-lg text-on-surface-variant font-light max-w-2xl mx-auto mb-10 leading-relaxed text-base">
                Schedule an exclusive session with our master drapers in Mumbai, Delhi, or via global virtual appointment.
              </p>
              <button 
                onClick={onOpenAppointment}
                className="px-12 py-4 bg-primary text-on-primary font-label-caps tracking-[0.2em] text-xs hover:bg-surface-tint transition-colors"
              >
                OPEN APPOINTMENT FORM
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. HUMAN STYLIST OPTION */}
      <section className="w-full bg-surface-container-low py-16 border-t border-outline-variant/30 text-center">
        <div className="max-w-3xl mx-auto px-margin-mobile">
          <span className="font-label-caps text-tertiary-fixed-dim text-[10px] tracking-[0.3em] block mb-3 uppercase">DIRECT ATELIER ACCESS</span>
          <h3 className="font-headline-md text-primary text-2xl md:text-3xl mb-3">SPEAK WITH A QUEENS STYLIST</h3>
          <p className="font-body-md text-on-surface-variant text-sm mb-8 font-light leading-relaxed">
            Prefer a personal recommendation? Our styling team can curate your edit personally.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={onOpenAppointment}
              className="px-8 py-3.5 bg-primary text-on-primary font-label-caps text-xs tracking-widest hover:bg-surface-tint transition-colors"
            >
              REQUEST A STYLIST
            </button>
            <button 
              onClick={onOpenAppointment}
              className="px-8 py-3.5 border border-primary text-primary font-label-caps text-xs tracking-widest hover:bg-primary hover:text-on-primary transition-colors"
            >
              BOOK A PRIVATE APPOINTMENT
            </button>
          </div>
        </div>
      </section>

      {/* 5. QUEENS PRIVÉ CONNECTION */}
      <section className="w-full bg-[#0A0A0A] text-[#F9F6F0] py-20 border-t border-[#222222] text-center">
        <div className="max-w-2xl mx-auto px-margin-mobile">
          <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-[0.35em] block mb-3 uppercase">BY PRIVATE INVITATION</span>
          <h3 className="font-display-xl text-3xl md:text-4xl text-[#F9F6F0] mb-4">QUEENS PRIVÉ</h3>
          <p className="font-body-lg text-[#C8C8C8] text-sm font-light mb-8 leading-relaxed">
            For those who seek a more personal relationship with Queens Collection.
          </p>
          <button 
            onClick={() => {
              setActivePage('prive');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-10 py-4 bg-[#D4AF37] text-black font-label-caps text-xs tracking-[0.2em] hover:bg-[#F9F6F0] transition-colors"
          >
            DISCOVER QUEENS PRIVÉ
          </button>
        </div>
      </section>
    </div>
  );
}
