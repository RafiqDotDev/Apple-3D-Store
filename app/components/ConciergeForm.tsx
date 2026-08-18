import { useState } from "react";

export function ConciergeForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    brandInterest: "Apple iPhone 16 Pro",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative py-24 px-5 md:px-12 bg-[#1c1b1b] text-white overflow-hidden my-16">
      {/* Background Image Overlay with Dark Blur */}
      <div className="absolute inset-0 z-0 opacity-25">
        <img
          src="https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1600&q=80"
          alt="Luxury Studio"
          className="w-full h-full object-cover filter brightness-50 contrast-125"
        />
      </div>

      <div className="max-w-4xl mx-auto z-10 relative glass-panel-dark p-8 md:p-16 rounded-2xl border border-white/10 shadow-2xl">
        <div className="text-center mb-12">
          <span className="font-label-caps text-[#ffddb1] text-xs block mb-2">
            VIP CONCIERGE & CUSTOMIZATION
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-white mb-4">
            Start Your Journey.
          </h2>
          <p className="font-sans text-base text-gray-300 font-light max-w-xl mx-auto">
            Precision begins with a conversation. Reserve a 1-on-1 consultation with our senior hardware advisors or arrange bespoke gold/titanium engraving.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-12 space-y-4 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-[#ffddb1] text-[#7e5714] flex items-center justify-center mx-auto shadow-md">
              <span className="material-symbols-outlined text-3xl">auto_awesome</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">
              Consultation Reserved
            </h3>
            <p className="text-xs text-gray-300 max-w-md mx-auto">
              Our VIP Advisor will contact you within 2 business hours via email or phone.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs text-[#ffddb1] underline font-semibold mt-2"
            >
              Book Another Meeting
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="font-label-caps text-[10px] text-[#ffddb1] block mb-1">
                YOUR NAME
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Eleanor Sterling"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white/10 text-xs text-white p-3 rounded border border-white/20 focus:outline-none focus:border-[#ffddb1]"
              />
            </div>

            <div>
              <label className="font-label-caps text-[10px] text-[#ffddb1] block mb-1">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                required
                placeholder="eleanor@atelier.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-white/10 text-xs text-white p-3 rounded border border-white/20 focus:outline-none focus:border-[#ffddb1]"
              />
            </div>

            <div>
              <label className="font-label-caps text-[10px] text-[#ffddb1] block mb-1">
                PHONE NUMBER
              </label>
              <input
                type="tel"
                placeholder="+1 (555) 019-2831"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-white/10 text-xs text-white p-3 rounded border border-white/20 focus:outline-none focus:border-[#ffddb1]"
              />
            </div>

            <div>
              <label className="font-label-caps text-[10px] text-[#ffddb1] block mb-1">
                PRIMARY BRAND INTEREST
              </label>
              <select
                value={formData.brandInterest}
                onChange={(e) => setFormData({ ...formData, brandInterest: e.target.value })}
                className="w-full bg-[#1c1b1b] text-xs text-white p-3 rounded border border-white/20 focus:outline-none focus:border-[#ffddb1]"
              >
                <option value="Apple iPhone 16 Pro">Apple iPhone 16 Pro Series</option>
                <option value="Samsung Galaxy S25 Ultra">Samsung Galaxy S25 Ultra</option>
                <option value="Oppo Find X8 Pro">Oppo Find X8 Pro Hasselblad</option>
                <option value="Google Pixel 9 Pro XL">Google Pixel 9 Pro XL</option>
                <option value="Bespoke Titanium Engraving">Bespoke Titanium Customization</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="font-label-caps text-[10px] text-[#ffddb1] block mb-1">
                BESPOKE REQUEST OR INQUIRY
              </label>
              <textarea
                rows={3}
                placeholder="Mention specific storage tiers, colorways, or trade-in bulk requests..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-white/10 text-xs text-white p-3 rounded border border-white/20 focus:outline-none focus:border-[#ffddb1]"
              />
            </div>

            <div className="md:col-span-2 text-center pt-4">
              <button
                type="submit"
                className="bg-[#7e5714] text-white font-semibold text-xs px-10 py-4 rounded hover:bg-[#ffddb1] hover:text-[#1c1b1b] transition-all shadow-lg inline-flex items-center gap-2"
              >
                <span>Request VIP Concierge Session</span>
                <span className="material-symbols-outlined text-sm">calendar_month</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
