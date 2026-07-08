import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Reservations() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", date: "", time: "", guests: 2 });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.date || !form.time) return;
    navigate("/reservation/confirmation", { state: { ...form } });
  };

  return (
    <section id="reservations" className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="border-b border-outline-variant/30 pb-4 mb-12"
      >
        <h2 className="font-headline text-headline-lg text-primary">RESERVATIONS</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="max-w-2xl mx-auto"
      >
        <form onSubmit={handleSubmit} className="bg-surface/80 backdrop-blur-[12px] border border-outline-variant/30 rounded-xl p-8 md:p-12 glow-sm">
          <p className="font-body text-body-lg text-on-surface-variant text-center mb-10">
            Book your table and experience the future of dining.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block font-label text-label-caps text-primary mb-2">NAME</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-surface-container text-on-surface px-4 py-3 rounded border-b-2 border-outline-variant focus:border-primary focus:outline-none transition-colors font-body text-body-md"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="block font-label text-label-caps text-primary mb-2">EMAIL</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-surface-container text-on-surface px-4 py-3 rounded border-b-2 border-outline-variant focus:border-primary focus:outline-none transition-colors font-body text-body-md"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="block font-label text-label-caps text-primary mb-2">DATE</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full bg-surface-container text-on-surface px-4 py-3 rounded border-b-2 border-outline-variant focus:border-primary focus:outline-none transition-colors font-body text-body-md"
                required
              />
            </div>
            <div>
              <label className="block font-label text-label-caps text-primary mb-2">TIME</label>
              <input
                type="time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full bg-surface-container text-on-surface px-4 py-3 rounded border-b-2 border-outline-variant focus:border-primary focus:outline-none transition-colors font-body text-body-md"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block font-label text-label-caps text-primary mb-2">GUESTS</label>
              <select
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
                className="w-full bg-surface-container text-on-surface px-4 py-3 rounded border-b-2 border-outline-variant focus:border-primary focus:outline-none transition-colors font-body text-body-md"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                ))}
              </select>
            </div>
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(255,95,0,0.5)" }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 w-full bg-primary-container text-black py-4 rounded font-label text-label-caps glow-sm"
          >
            BOOK NOW
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
}
