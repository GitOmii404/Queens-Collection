import React, { useState } from 'react';

const WOMEN_ROWS = [
  { size: 'XS', bust: 34, waist: 28, hip: 37, length: 44 },
  { size: 'S', bust: 36, waist: 30, hip: 39, length: 44 },
  { size: 'M', bust: 38, waist: 32, hip: 41, length: 45 },
  { size: 'L', bust: 40, waist: 34, hip: 43, length: 45 },
  { size: 'XL', bust: 42, waist: 36, hip: 45, length: 46 },
  { size: 'XXL', bust: 44, waist: 38, hip: 47, length: 46 }
];

const MEN_ROWS = [
  { size: 'S (36)', chest: 38, shoulder: 17, length: 39, sleeve: 24 },
  { size: 'M (38)', chest: 40, shoulder: 17.5, length: 40, sleeve: 24.5 },
  { size: 'L (40)', chest: 42, shoulder: 18.2, length: 41, sleeve: 25 },
  { size: 'XL (42)', chest: 44, shoulder: 19, length: 42, sleeve: 25.5 },
  { size: 'XXL (44)', chest: 46, shoulder: 19.8, length: 43, sleeve: 26 }
];

export default function SizeGuideModal({ isOpen, onClose, defaultTab = 'women' }) {
  const [tab, setTab] = useState(defaultTab);
  const [unit, setUnit] = useState('in');

  if (!isOpen) return null;

  const convert = (inches) => (unit === 'in' ? `${inches}"` : `${Math.round(inches * 2.54)} cm`);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FCF9F8] text-primary max-w-2xl w-full border border-[#D4AF37]/40 shadow-2xl p-5 sm:p-8 max-h-[90vh] overflow-y-auto animate-fade-in-up">
        <div className="flex justify-between items-start border-b border-outline-variant/25 pb-4 mb-5">
          <div>
            <span className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.25em] uppercase font-semibold block">
              ATELIER FIT REFERENCE
            </span>
            <h2 className="font-headline-md text-xl sm:text-2xl text-primary mt-0.5">
              Size & Measurement Guide
            </h2>
          </div>
          <button onClick={onClose} className="p-1 text-on-surface-variant hover:text-primary" aria-label="Close size guide">
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
          <div className="flex gap-2">
            <button
              onClick={() => setTab('women')}
              className={`px-3.5 py-1.5 font-label-caps text-[10px] tracking-wider border ${
                tab === 'women' ? 'bg-[#121110] text-[#D4AF37] border-[#121110] font-semibold' : 'bg-white border-outline-variant/30 text-on-surface-variant'
              }`}
            >
              WOMEN'S KURTIS & BLOUSES
            </button>
            <button
              onClick={() => setTab('men')}
              className={`px-3.5 py-1.5 font-label-caps text-[10px] tracking-wider border ${
                tab === 'men' ? 'bg-[#121110] text-[#D4AF37] border-[#121110] font-semibold' : 'bg-white border-outline-variant/30 text-on-surface-variant'
              }`}
            >
              MEN'S KURTAS
            </button>
          </div>

          <div className="flex border border-outline-variant/30 bg-white">
            <button
              onClick={() => setUnit('in')}
              className={`px-3 py-1 font-label-caps text-[10px] ${unit === 'in' ? 'bg-primary text-on-primary font-bold' : 'text-on-surface-variant'}`}
            >
              INCHES
            </button>
            <button
              onClick={() => setUnit('cm')}
              className={`px-3 py-1 font-label-caps text-[10px] ${unit === 'cm' ? 'bg-primary text-on-primary font-bold' : 'text-on-surface-variant'}`}
            >
              CM
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-outline-variant/25 bg-white mb-5">
          {tab === 'women' ? (
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F4] border-b border-outline-variant/25 font-label-caps text-[10px] text-[#8B6508]">
                <tr>
                  <th className="py-3 px-3">SIZE</th>
                  <th className="py-3 px-3">BUST</th>
                  <th className="py-3 px-3">WAIST</th>
                  <th className="py-3 px-3">HIP</th>
                  <th className="py-3 px-3">KURTI LENGTH</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/15">
                {WOMEN_ROWS.map((r) => (
                  <tr key={r.size} className="hover:bg-[#FAF7F4]">
                    <td className="py-2.5 px-3 font-semibold">{r.size}</td>
                    <td className="py-2.5 px-3">{convert(r.bust)}</td>
                    <td className="py-2.5 px-3">{convert(r.waist)}</td>
                    <td className="py-2.5 px-3">{convert(r.hip)}</td>
                    <td className="py-2.5 px-3">{convert(r.length)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F4] border-b border-outline-variant/25 font-label-caps text-[10px] text-[#8B6508]">
                <tr>
                  <th className="py-3 px-3">SIZE</th>
                  <th className="py-3 px-3">GARMENT CHEST</th>
                  <th className="py-3 px-3">SHOULDER</th>
                  <th className="py-3 px-3">KURTA LENGTH</th>
                  <th className="py-3 px-3">SLEEVE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/15">
                {MEN_ROWS.map((r) => (
                  <tr key={r.size} className="hover:bg-[#FAF7F4]">
                    <td className="py-2.5 px-3 font-semibold">{r.size}</td>
                    <td className="py-2.5 px-3">{convert(r.chest)}</td>
                    <td className="py-2.5 px-3">{convert(r.shoulder)}</td>
                    <td className="py-2.5 px-3">{convert(r.length)}</td>
                    <td className="py-2.5 px-3">{convert(r.sleeve)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="bg-[#FAF7F4] p-4 border border-outline-variant/20 text-xs text-on-surface-variant space-y-1.5 font-light">
          <p className="font-semibold text-primary font-label-caps text-[10px] tracking-wider">ATELIER FIT NOTES</p>
          <p>• Model Reference: Women's studio model is 5'7" wearing Size M. Men's studio model is 6'0" wearing Size L (40).</p>
          <p>• Pure cottons are pre-washed and pre-shrunk, with a generous 1.5" inner margin for easy future alterations.</p>
          <p>• Between sizes? Choose <strong>CUSTOM FIT</strong> on the product page to enter your exact measurements at no extra cost for kurtis & kurtas.</p>
        </div>
      </div>
    </div>
  );
}
