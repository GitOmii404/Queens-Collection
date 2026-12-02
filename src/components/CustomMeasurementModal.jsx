import React, { useState, useEffect } from 'react';
import { useShopify } from '../context/ShopifyContext';

export default function CustomMeasurementModal({ isOpen, onClose, onConfirm, mode = 'garment' }) {
  const { customerSession, saveMeasurements } = useShopify();
  const [form, setForm] = useState(customerSession.measurements);

  useEffect(() => {
    if (isOpen) {
      setForm(customerSession.measurements);
    }
  }, [isOpen, customerSession.measurements]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    saveMeasurements(form);
    if (onConfirm) onConfirm(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FCF9F8] text-primary max-w-lg w-full border border-[#D4AF37]/50 shadow-2xl p-5 sm:p-7 max-h-[90vh] overflow-y-auto animate-fade-in-up">
        <div className="flex justify-between items-start border-b border-outline-variant/25 pb-4 mb-5">
          <div>
            <span className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.25em] uppercase font-semibold">
              HOME ATELIER TAILORING
            </span>
            <h3 className="font-headline-md text-xl text-primary mt-0.5">
              {mode === 'blouse' ? 'Custom Saree Blouse Measurements' : 'Custom Fit Measurements'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-on-surface-variant hover:text-primary" aria-label="Close">
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-label-caps text-[10px] text-primary font-semibold block mb-1">BUST / CHEST (IN)</label>
              <input
                type="text"
                required
                value={form.bust}
                onChange={(e) => setForm({ ...form, bust: e.target.value })}
                className="w-full px-3 py-2 border border-outline-variant/40 bg-white focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="font-label-caps text-[10px] text-primary font-semibold block mb-1">WAIST (IN)</label>
              <input
                type="text"
                required
                value={form.waist}
                onChange={(e) => setForm({ ...form, waist: e.target.value })}
                className="w-full px-3 py-2 border border-outline-variant/40 bg-white focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="font-label-caps text-[10px] text-primary font-semibold block mb-1">SHOULDER (IN)</label>
              <input
                type="text"
                value={form.shoulder}
                onChange={(e) => setForm({ ...form, shoulder: e.target.value })}
                className="w-full px-3 py-2 border border-outline-variant/40 bg-white focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="font-label-caps text-[10px] text-primary font-semibold block mb-1">
                {mode === 'blouse' ? 'BLOUSE LENGTH (IN)' : 'GARMENT LENGTH (IN)'}
              </label>
              <input
                type="text"
                value={mode === 'blouse' ? form.blouseLength : form.kurtaLength}
                onChange={(e) =>
                  setForm({
                    ...form,
                    [mode === 'blouse' ? 'blouseLength' : 'kurtaLength']: e.target.value
                  })
                }
                className="w-full px-3 py-2 border border-outline-variant/40 bg-white focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-label-caps text-[10px] text-primary font-semibold block mb-1">SLEEVE LENGTH (IN)</label>
              <input
                type="text"
                value={form.sleeveLength}
                onChange={(e) => setForm({ ...form, sleeveLength: e.target.value })}
                className="w-full px-3 py-2 border border-outline-variant/40 bg-white focus:outline-none focus:border-primary"
              />
            </div>
            {mode === 'blouse' && (
              <div>
                <label className="font-label-caps text-[10px] text-primary font-semibold block mb-1">NECKLINE STYLE</label>
                <select
                  value={form.neckStyle}
                  onChange={(e) => setForm({ ...form, neckStyle: e.target.value })}
                  className="w-full px-3 py-2 border border-outline-variant/40 bg-white focus:outline-none focus:border-primary"
                >
                  <option value="Sweetheart / Boat Neck">Sweetheart / Boat Neck</option>
                  <option value="Classic Round Front & Deep U Back">Classic Round + Deep U Back</option>
                  <option value="Princess Cut Padded">Princess Cut Padded</option>
                  <option value="High Collar Heritage">High Collar Heritage</option>
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="font-label-caps text-[10px] text-primary font-semibold block mb-1">TAILORING NOTES</label>
            <textarea
              rows="2"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="e.g. Keep 1.5 inch side margin, padded cups, side zip..."
              className="w-full px-3 py-2 border border-outline-variant/40 bg-white focus:outline-none focus:border-primary"
            />
          </div>

          <p className="text-[11px] text-on-surface-variant font-light">
            Your measurements are saved to your Queens Patron profile for future orders.
          </p>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#121110] text-[#D4AF37] font-label-caps text-xs tracking-widest font-bold hover:bg-[#8B6508] hover:text-white transition-colors"
          >
            SAVE & APPLY MEASUREMENTS
          </button>
        </form>
      </div>
    </div>
  );
}
