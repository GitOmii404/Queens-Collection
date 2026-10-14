import React, { useState } from 'react';

export default function StylingQuizPage({ onCompleteQuiz, setActivePage }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selections, setSelections] = useState({
    occasion: null,
    aesthetic: null,
    palette: null
  });

  const handleSelect = (field, val) => {
    const updated = { ...selections, [field]: val };
    setSelections(updated);

    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Finish Step 3 -> Show loader -> Pass to BespokeEditPage
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        onCompleteQuiz(updated);
        setActivePage('bespoke-edit');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 2200);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-background text-center px-margin-mobile">
        <div className="inline-block relative w-16 h-16 mb-8">
          <div className="absolute inset-0 border-t-2 border-primary rounded-full animate-spin" />
          <div 
            className="absolute inset-2 border-r-2 border-tertiary-fixed-dim rounded-full animate-spin" 
            style={{ animationDuration: '1.5s', animationDirection: 'reverse' }} 
          />
        </div>
        <h2 className="font-display-xl text-primary text-3xl md:text-4xl mb-4">Curating Your Bespoke Edit</h2>
        <p className="font-body-lg text-on-surface-variant text-base">Consulting the atelier archives for your personalized lookbook...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full relative min-h-[800px] bg-background overflow-hidden">
      {/* Progress Header */}
      <div className="w-full px-margin-mobile lg:px-margin-desktop py-8 border-b border-outline-variant/20 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="font-label-caps text-on-surface-variant text-[10px] tracking-[0.3em] uppercase">
              Personal Styling Consultation
            </span>
            {currentStep > 1 && (
              <button 
                onClick={handleBack}
                className="font-label-caps text-primary text-[10px] tracking-widest border-b border-primary hover:opacity-70 ml-4"
              >
                BACK
              </button>
            )}
          </div>
          <span className="font-label-caps text-primary text-[10px] tracking-[0.3em] uppercase">
            Step 0{currentStep} / 03
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-[2px] bg-outline-variant/20 relative">
          <div 
            className="absolute top-0 left-0 h-full bg-primary transition-all duration-700" 
            style={{ width: `${(currentStep / 3) * 100}%` }} 
          />
        </div>
      </div>

      {/* STEP 1: Occasion */}
      {currentStep === 1 && (
        <section className="w-full flex-1 flex flex-col justify-center px-4 sm:px-8 lg:px-[2.5cm] py-6 sm:py-12 animate-fade-in-up">
          <div className="max-w-[1400px] mx-auto w-full">
            <div className="text-center mb-6 sm:mb-12">
              <h2 className="font-display-xl text-primary text-2xl sm:text-4xl md:text-5xl mb-2 sm:mb-4">The Occasion</h2>
              <p className="font-body-lg text-on-surface-variant max-w-xl mx-auto text-xs sm:text-base">
                Select the nature of your celebration. This guides our curation towards the appropriate silhouette.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-8">
              {/* Option 1 */}
              <button 
                onClick={() => handleSelect('occasion', 'Bridal')}
                className="group relative flex flex-col items-center text-center overflow-hidden cursor-pointer"
              >
                <div className="w-full aspect-[3/4] relative overflow-hidden mb-2 sm:mb-6 bg-surface-container-low">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85')" }} 
                  />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <h3 className="font-headline-md text-primary text-base sm:text-2xl mb-0.5 sm:mb-1 group-hover:text-tertiary-fixed-dim transition-colors">Bridal</h3>
                <p className="font-body-md text-on-surface-variant text-[11px] sm:text-sm">The definitive trousseau</p>
              </button>

              {/* Option 2 */}
              <button 
                onClick={() => handleSelect('occasion', 'Festive')}
                className="group relative flex flex-col items-center text-center overflow-hidden cursor-pointer"
              >
                <div className="w-full aspect-[3/4] relative overflow-hidden mb-2 sm:mb-6 bg-surface-container-low">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=85')" }} 
                  />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <h3 className="font-headline-md text-primary text-base sm:text-2xl mb-0.5 sm:mb-1 group-hover:text-tertiary-fixed-dim transition-colors">Festive</h3>
                <p className="font-body-md text-on-surface-variant text-[11px] sm:text-sm">Joyous celebrations</p>
              </button>

              {/* Option 3 */}
              <button 
                onClick={() => handleSelect('occasion', 'Evening')}
                className="group relative flex flex-col items-center text-center overflow-hidden cursor-pointer"
              >
                <div className="w-full aspect-[3/4] relative overflow-hidden mb-2 sm:mb-6 bg-surface-container-low">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1200&q=85')" }} 
                  />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <h3 className="font-headline-md text-primary text-base sm:text-2xl mb-0.5 sm:mb-1 group-hover:text-tertiary-fixed-dim transition-colors">Evening</h3>
                <p className="font-body-md text-on-surface-variant text-[11px] sm:text-sm">Cocktails & galas</p>
              </button>

              {/* Option 4 */}
              <button 
                onClick={() => handleSelect('occasion', 'Intimate')}
                className="group relative flex flex-col items-center text-center overflow-hidden cursor-pointer"
              >
                <div className="w-full aspect-[3/4] relative overflow-hidden mb-2 sm:mb-6 bg-surface-container-low">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85')" }} 
                  />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <h3 className="font-headline-md text-primary text-base sm:text-2xl mb-0.5 sm:mb-1 group-hover:text-tertiary-fixed-dim transition-colors">Intimate</h3>
                <p className="font-body-md text-on-surface-variant text-[11px] sm:text-sm">Daytime gatherings</p>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* STEP 2: Aesthetic */}
      {currentStep === 2 && (
        <section className="w-full flex-1 flex flex-col justify-center px-4 sm:px-8 lg:px-[2.5cm] py-6 sm:py-12 animate-fade-in-up">
          <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 items-center">
            <div className="lg:col-span-5 text-left">
              <h2 className="font-display-xl text-primary text-2xl sm:text-4xl md:text-5xl mb-3 sm:mb-6">The Aesthetic</h2>
              <p className="font-body-lg text-on-surface-variant mb-6 sm:mb-12 max-w-md text-xs sm:text-base">
                Choose the stylistic language that resonates with your personal narrative.
              </p>
              
              <div className="flex flex-col gap-3 sm:gap-4">
                {[
                  { id: 'heritage', title: 'Heritage Classic', desc: 'Rooted in tradition, favoring heavy silks, rich brocades, and timeless motifs.' },
                  { id: 'modern', title: 'Modern Minimalist', desc: 'Clean lines, subtle embellishments, and focus on pure drape and silhouette.' },
                  { id: 'royal', title: 'Regal Opulence', desc: 'Unapologetic grandeur, intricate zardozi, and majestic layering.' }
                ].map(aes => (
                  <button 
                    key={aes.id}
                    onClick={() => handleSelect('aesthetic', aes.title)}
                    className="group text-left border-b border-outline-variant/30 pb-4 sm:pb-6 transition-all hover:pl-2 sm:hover:pl-4 cursor-pointer"
                  >
                    <h3 className="font-headline-md text-primary text-lg sm:text-2xl group-hover:text-tertiary-fixed-dim transition-colors">
                      {aes.title}
                    </h3>
                    <p className="font-body-md text-on-surface-variant text-[11px] sm:text-xs mt-1 sm:mt-2 leading-relaxed">
                      {aes.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-7 h-[500px] relative overflow-hidden bg-surface-container">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000" 
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1600&q=85')" }} 
              />
            </div>
          </div>
        </section>
      )}

      {/* STEP 3: Palette */}
      {currentStep === 3 && (
        <section className="w-full flex-1 flex flex-col justify-center px-margin-mobile lg:px-margin-desktop py-6 sm:py-12 animate-fade-in-up">
          <div className="max-w-4xl mx-auto w-full text-center">
            <h2 className="font-display-xl text-primary text-2xl sm:text-4xl md:text-5xl mb-3 sm:mb-6">The Palette</h2>
            <p className="font-body-lg text-on-surface-variant max-w-xl mx-auto mb-8 sm:mb-16 text-xs sm:text-base">
              Select the chromatic register that best complements your complexion and the season.
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
              {[
                { id: 'jewel', title: 'Jewel Tones', sub: 'Ruby, Emerald, Sapphire', bg: 'bg-[#4A0E2E]' },
                { id: 'earth', title: 'Warm Earth', sub: 'Ochre, Rust, Terracotta', bg: 'bg-[#8B5A2B]' },
                { id: 'pastels', title: 'Soft Pastels', sub: 'Blush, Mint, Lilac', bg: 'bg-[#E8D3D8]' },
                { id: 'ivory', title: 'Ivory & Gold', sub: 'Pristine Whites, Antique Gold', bg: 'bg-[#F5F5F0]' }
              ].map(pal => (
                <button 
                  key={pal.id}
                  onClick={() => handleSelect('palette', pal.title)}
                  className="group flex flex-col items-center cursor-pointer"
                >
                  <div className={`w-20 h-20 sm:w-32 sm:h-32 rounded-full mb-3 sm:mb-6 relative overflow-hidden ${pal.bg} shadow-xl group-hover:scale-110 transition-transform duration-500 flex items-center justify-center border border-outline-variant/30`}>
                    <span className="material-symbols-outlined text-primary/40 group-hover:text-primary text-2xl sm:text-3xl transition-colors">
                      auto_awesome
                    </span>
                  </div>
                  <h3 className="font-headline-md text-primary text-base sm:text-xl mb-0.5 sm:mb-1">{pal.title}</h3>
                  <p className="font-body-md text-on-surface-variant text-[11px] sm:text-xs">{pal.sub}</p>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
