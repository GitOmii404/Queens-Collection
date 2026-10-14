import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SectionJharokha from '../components/SectionJharokha';

export default function CustomStitchingPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: 'blouse-stitching',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col w-full bg-[#FAF7F4] text-primary min-h-screen">
      {/* 1. HERO */}
      <section className="w-full px-margin-mobile lg:px-margin-desktop pt-8 sm:pt-12 pb-8 sm:pb-14 border-b border-outline-variant/20 relative overflow-hidden bg-background">
        <SectionJharokha variant="concierge" opacity={0.25} />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center animate-fade-in-up">
          <div className="flex items-center gap-2 text-xs text-on-surface-variant font-label-caps tracking-widest mb-3 overflow-x-auto no-scrollbar whitespace-nowrap max-w-full">
            <Link to="/" className="hover:text-black transition-colors">HOME</Link>
            <span>/</span>
            <span className="text-[#8B6508] font-semibold">CUSTOM STITCHING</span>
          </div>

          <span className="font-label-caps text-[#8B6508] tracking-[0.3em] text-[10px] mb-2 block uppercase font-semibold">
            FRIENDLY HOME ATELIER SERVICE
          </span>
          <h1 className="font-display-xl text-primary text-2xl sm:text-3xl md:text-5xl mb-3 sm:mb-4">
            Custom Sizing & Atelier Tailoring
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed text-xs sm:text-sm md:text-base font-light">
            Every body is unique. We provide custom blouse tailoring, kurta alterations, sleeve adjustments, and matching accessories directly from our home studio.
          </p>
        </div>
      </section>

      {/* 2. SERVICES GRID */}
      <section className="w-full max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm] py-8 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 mb-8 sm:mb-16">
          <div className="bg-white p-5 sm:p-8 border border-outline-variant/20 shadow-sm flex flex-col">
            <span className="text-3xl mb-3">🪡</span>
            <h3 className="font-cinzel text-lg sm:text-xl text-primary mb-2">Blouse Tailoring</h3>
            <p className="font-body-md text-on-surface-variant text-xs sm:text-sm font-light mb-4 leading-relaxed">
              Padded, backless, boat neck, elbow sleeve, or traditional styles stitched to your exact measurements.
            </p>
            <span className="text-[#8B6508] font-label-caps text-xs font-semibold mt-auto">FROM ₹650</span>
          </div>

          <div className="bg-white p-5 sm:p-8 border border-outline-variant/20 shadow-sm flex flex-col">
            <span className="text-3xl mb-3">✂️</span>
            <h3 className="font-cinzel text-lg sm:text-xl text-primary mb-2">Kurta & Kurti Alterations</h3>
            <p className="font-body-md text-on-surface-variant text-xs sm:text-sm font-light mb-4 leading-relaxed">
              Custom sleeve lengths, chest fitting, side slits adjustment, and custom pant length hemmed for you.
            </p>
            <span className="text-[#8B6508] font-label-caps text-xs font-semibold mt-auto">COMPLIMENTARY ON PREPAID</span>
          </div>

          <div className="bg-white p-5 sm:p-8 border border-outline-variant/20 shadow-sm flex flex-col">
            <span className="text-3xl mb-3">💬</span>
            <h3 className="font-cinzel text-lg sm:text-xl text-primary mb-2">Direct WhatsApp Fitting</h3>
            <p className="font-body-md text-on-surface-variant text-xs sm:text-sm font-light mb-4 leading-relaxed">
              Send your reference pictures or measurements directly on WhatsApp for personal boutique consultation.
            </p>
            <a 
              href="https://wa.me/?text=Hello%20Queens%20Collection,%20I%20would%20like%20to%20discuss%20custom%20stitching%20and%20sizing." 
              target="_blank" 
              rel="noreferrer"
              className="text-[#8B6508] font-label-caps text-xs font-semibold mt-auto hover:underline"
            >
              CHAT WITH ATELIER →
            </a>
          </div>
        </div>

        {/* 3. REQUEST FORM */}
        <div className="max-w-2xl mx-auto bg-white p-5 sm:p-8 md:p-12 border border-outline-variant/25 shadow-lg">
          <div className="text-center mb-8">
            <span className="font-label-caps text-[#8B6508] text-[10px] tracking-widest uppercase block mb-1 font-semibold">
              EASY REQUEST
            </span>
            <h2 className="font-display-xl text-2xl md:text-3xl text-primary">
              Send Tailoring Details
            </h2>
          </div>

          {submitted ? (
            <div className="text-center py-8">
              <span className="text-4xl block mb-3">✨</span>
              <h3 className="font-cinzel text-xl text-primary mb-2">Thank You!</h3>
              <p className="font-body-md text-on-surface-variant text-sm mb-6">
                Our home atelier will connect with you via WhatsApp or call within 2 hours to confirm your custom measurements.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 bg-primary text-on-primary font-label-caps text-xs tracking-widest"
              >
                SUBMIT ANOTHER
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="font-label-caps text-xs text-primary block mb-2 font-semibold">YOUR FULL NAME</label>
                <input 
                  type="text" 
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Ananya Sharma"
                  className="w-full px-4 py-3 border border-outline-variant/40 bg-surface text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="font-label-caps text-xs text-primary block mb-2 font-semibold">WHATSAPP / PHONE NUMBER</label>
                <input 
                  type="tel" 
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 border border-outline-variant/40 bg-surface text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="font-label-caps text-xs text-primary block mb-2 font-semibold">SERVICE NEEDED</label>
                <select 
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3 border border-outline-variant/40 bg-surface text-sm focus:outline-none focus:border-primary"
                >
                  <option value="blouse-stitching">Saree Blouse Custom Stitching</option>
                  <option value="kurta-sizing">Men's Kurta Custom Sizing / Length</option>
                  <option value="kurti-fitting">Women's Kurti Alterations</option>
                  <option value="festive-ensemble">Complete Family Festive Ensemble</option>
                </select>
              </div>

              <div>
                <label className="font-label-caps text-xs text-primary block mb-2 font-semibold">MEASUREMENTS OR SPECIAL NOTES</label>
                <textarea 
                  rows="3"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Provide your bust/chest size, waist, preferred length, or style preference."
                  className="w-full px-4 py-3 border border-outline-variant/40 bg-surface text-sm focus:outline-none focus:border-primary"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-[#121110] text-[#D4AF37] font-label-caps text-xs tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors font-bold shadow-md"
              >
                SUBMIT CUSTOM STITCHING REQUEST
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
