import React, { useState } from 'react';

export default function AppointmentModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: 'Morning (11:00 AM)',
    type: 'Virtual Consultation',
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-12 overflow-y-auto animate-fade-in-up">
      <div className="bg-[#0D0D0D] text-[#F9F6F0] w-full max-w-2xl relative border border-[#222222] shadow-2xl p-4 sm:p-8 lg:p-12 my-auto max-h-[92vh] overflow-y-auto">
        <button 
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          className="absolute top-3 right-3 sm:top-6 sm:right-6 text-[#C8C8C8] hover:text-[#F9F6F0] transition-colors p-1"
          title="Close Appointment Modal"
          aria-label="Close Appointment Modal"
        >
          <span className="material-symbols-outlined text-[24px] sm:text-[28px]">close</span>
        </button>

        {submitted ? (
          <div className="text-center py-12 flex flex-col items-center animate-fade-in-up">
            <span className="material-symbols-outlined text-[#D4AF37] text-5xl mb-6 font-light">verified</span>
            <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-[0.35em] block mb-3">APPOINTMENT REQUESTED</span>
            <h2 className="font-display-xl text-3xl md:text-4xl text-[#F9F6F0] mb-4">YOUR REQUEST HAS BEEN RECEIVED</h2>
            <p className="font-body-lg text-[#C8C8C8] text-sm max-w-md mx-auto mb-8 font-light leading-relaxed">
              Thank you, {formData.name}. A senior member of the Queens Collection atelier styling team will reach out to confirm your private consultation.
            </p>
            <button 
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-8 py-3 bg-[#D4AF37] text-black font-label-caps text-xs tracking-widest hover:bg-[#F9F6F0]"
            >
              RETURN TO SALON
            </button>
          </div>
        ) : (
          <div className="flex flex-col">
            <span className="font-label-caps text-[#D4AF37] text-[10px] tracking-[0.35em] block mb-2 uppercase">
              PRIVATE CLIENT SERVICE
            </span>
            <h2 className="font-display-xl text-2xl md:text-4xl text-[#F9F6F0] mb-2">Book a Private Consultation</h2>
            <p className="font-body-md text-[#A0A0A0] text-xs mb-8 font-light">
              Schedule a dedicated styling session with our master drapers and fine jewellery specialists.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-label-caps text-[10px] text-[#C8C8C8] block mb-2">FULL NAME *</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Lady / Gentleman"
                    className="w-full bg-[#141414] border border-[#2A2A2A] p-3 text-xs text-[#F9F6F0] outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="font-label-caps text-[10px] text-[#C8C8C8] block mb-2">EMAIL ADDRESS *</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="patron@domain.com"
                    className="w-full bg-[#141414] border border-[#2A2A2A] p-3 text-xs text-[#F9F6F0] outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-label-caps text-[10px] text-[#C8C8C8] block mb-2">PHONE / WHATSAPP *</label>
                  <input 
                    type="tel" 
                    required 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#141414] border border-[#2A2A2A] p-3 text-xs text-[#F9F6F0] outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="font-label-caps text-[10px] text-[#C8C8C8] block mb-2">APPOINTMENT TYPE</label>
                  <select 
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full bg-[#141414] border border-[#2A2A2A] p-3 text-xs text-[#F9F6F0] outline-none focus:border-[#D4AF37]"
                  >
                    <option value="Virtual Consultation">Virtual Styling Consultation (Global)</option>
                    <option value="Mumbai Flagship Salon">Mumbai Flagship Salon (In-Person)</option>
                    <option value="Delhi Atelier Salon">Delhi Atelier Salon (In-Person)</option>
                    <option value="Home Residence Visit">Residence Trunk Visit (Privé)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-label-caps text-[10px] text-[#C8C8C8] block mb-2">PREFERRED DATE</label>
                  <input 
                    type="date" 
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-[#141414] border border-[#2A2A2A] p-3 text-xs text-[#F9F6F0] outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="font-label-caps text-[10px] text-[#C8C8C8] block mb-2">PREFERRED TIME</label>
                  <select 
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-[#141414] border border-[#2A2A2A] p-3 text-xs text-[#F9F6F0] outline-none focus:border-[#D4AF37]"
                  >
                    <option value="Morning (11:00 AM)">Morning (11:00 AM)</option>
                    <option value="Afternoon (02:00 PM)">Afternoon (02:00 PM)</option>
                    <option value="Evening (05:00 PM)">Evening (05:00 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-label-caps text-[10px] text-[#C8C8C8] block mb-2">NOTES & INSPIRATION PREFERENCES</label>
                <textarea 
                  rows="3"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Share details regarding your occasion, dress code, or specific drapes of interest..."
                  className="w-full bg-[#141414] border border-[#2A2A2A] p-3 text-xs text-[#F9F6F0] outline-none focus:border-[#D4AF37] resize-none"
                />
              </div>

              <p className="font-body-md text-[10px] text-[#888888] font-light">
                Privacy Assurance: Your contact information is kept strictly confidential in accordance with Queens Collection Private Client privacy standards.
              </p>

              <button 
                type="submit"
                className="w-full py-4 bg-[#D4AF37] text-black font-label-caps text-xs tracking-widest hover:bg-[#F9F6F0] transition-colors mt-2"
              >
                REQUEST APPOINTMENT
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
