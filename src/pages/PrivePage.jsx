import React, { useState } from 'react';

export default function PrivePage() {
  const [requested, setRequested] = useState(false);
  const [code, setCode] = useState('');

  const handleApply = (e) => {
    e.preventDefault();
    if (code) {
      setRequested(true);
    }
  };

  return (
    <div className="flex flex-col w-full bg-[#0D0D0D] text-[#F9F6F0] min-h-screen">
      {/* Hero */}
      <section className="w-full min-h-[60vh] sm:min-h-[70vh] flex flex-col justify-center items-center px-margin-mobile lg:px-margin-desktop py-10 sm:py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-radial from-[#1A1A1A] to-[#0D0D0D] opacity-60 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center animate-fade-in-up">
          <span className="font-label-caps text-[#D4AF37] tracking-[0.35em] sm:tracking-[0.4em] text-[10px] sm:text-xs mb-4 sm:mb-8 block uppercase">
            BY PRIVATE INVITATION ONLY
          </span>
          <h1 className="font-display-xl text-[#F9F6F0] text-3xl sm:text-4xl md:text-7xl mb-4 sm:mb-8 leading-tight">
            Queens Privé
          </h1>
          <p className="font-body-lg text-[#C8C8C8] max-w-2xl mx-auto font-light leading-relaxed text-xs sm:text-base md:text-lg mb-8 sm:mb-12">
            An exclusive sanctuary reserved for our most distinguished patrons. Access confidential trunk shows, vault previews of high-jewellery, and dedicated master stylists.
          </p>

          <div className="w-full max-w-md bg-[#181818] p-5 sm:p-8 border border-[#333333] shadow-2xl">
            <h3 className="font-headline-md text-lg sm:text-xl mb-3 sm:mb-4 text-[#D4AF37]">Enter Privé Passcode</h3>
            {requested ? (
              <p className="font-label-caps text-xs text-[#D4AF37] tracking-widest py-3">
                INVITATION VERIFIED. A SENIOR PRIVÉ CONCIERGE WILL ACCESS YOUR ACCOUNT.
              </p>
            ) : (
              <form onSubmit={handleApply} className="flex flex-col gap-3 sm:gap-4">
                <input 
                  type="text" 
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="ENTER PRIVÉ ACCESS CODE"
                  className="w-full bg-[#0D0D0D] border border-[#333333] p-3 text-center font-label-caps text-xs text-[#F9F6F0] tracking-widest outline-none focus:border-[#D4AF37]"
                />
                <button 
                  type="submit" 
                  className="w-full py-3.5 bg-[#D4AF37] text-black font-label-caps text-xs tracking-widest hover:bg-[#F9F6F0] transition-colors font-semibold"
                >
                  REQUEST PRIVÉ ACCESS
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Privé Salon Privileges */}
      <section className="w-full bg-[#141414] py-10 sm:py-20 border-t border-[#222222]">
        <div className="max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-[2.5cm]">
          <div className="text-center mb-16">
            <span className="font-label-caps text-[#D4AF37] text-xs tracking-widest block mb-2">PRIVÉ SALON PRIVILEGES</span>
            <h2 className="font-headline-lg text-3xl md:text-4xl">Exclusivity Defined</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-[#1A1A1A] border border-[#2A2A2A] flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-[#D4AF37] text-4xl mb-4">vpn_key</span>
              <h3 className="font-headline-md text-xl mb-3">Vault High-Jewellery</h3>
              <p className="font-body-md text-[#A0A0A0] text-xs leading-relaxed">
                First right of refusal on rare one-of-a-kind emerald, ruby, and uncut diamond masterworks before public release.
              </p>
            </div>

            <div className="p-8 bg-[#1A1A1A] border border-[#2A2A2A] flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-[#D4AF37] text-4xl mb-4">room_service</span>
              <h3 className="font-headline-md text-xl mb-3">Home Atelier Visits</h3>
              <p className="font-body-md text-[#A0A0A0] text-xs leading-relaxed">
                Our master drapers and personal stylists travel directly to your residence with curated trunk selections.
              </p>
            </div>

            <div className="p-8 bg-[#1A1A1A] border border-[#2A2A2A] flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-[#D4AF37] text-4xl mb-4">lock_clock</span>
              <h3 className="font-headline-md text-xl mb-3">Bespoke Weaving Slates</h3>
              <p className="font-body-md text-[#A0A0A0] text-xs leading-relaxed">
                Commission custom gold zari weaves directly with master weavers in Kanchipuram & Varanasi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
