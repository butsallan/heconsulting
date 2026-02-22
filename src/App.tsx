import { motion } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />

        {/* Team Section */}
        <section id="our-team" className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-20 items-end mb-20">
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-[1px] bg-brand-accent" />
                  <span className="text-sm font-bold uppercase tracking-widest text-brand-primary">Our Experts</span>
                </div>
                <h2 className="text-4xl md:text-5xl text-brand-primary leading-tight font-display">
                  Trusted consultants dedicated to your <span className="text-brand-accent">growth</span>
                </h2>
              </div>
              <div className="flex justify-lg-end">
                <button className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-brand-accent transition-all group">
                  Meet All Experts
                  <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                    →
                  </motion.span>
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Dr. Alfred Wamurubu (Ph.D.)", role: "Managing Partner & Lead Consultant", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&h=800&fit=crop" },
                { name: "Robert Mwesige", role: "HR & Business Management Consultant", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&h=800&fit=crop" },
                { name: "Richard Kanyesigye", role: "Microsoft Excel Training Facilitator", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&h=800&fit=crop" }
              ].map((member, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/5] shadow-lg">
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h4 className="text-2xl font-bold text-brand-primary mb-1 font-display">{member.name}</h4>
                  <p className="text-brand-secondary font-body italic">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="section-padding bg-brand-bg relative overflow-hidden">
          <div className="container-custom relative z-10">
            <div className="text-center mb-20 space-y-4">
              <span className="text-sm font-bold uppercase tracking-widest text-brand-accent">Testimonials</span>
              <h2 className="text-4xl md:text-6xl text-brand-primary font-display font-bold">What Our <span className="italic">Clients</span> Say</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  text: "Training on Advanced Microsoft Excel With Huston Executive Consulting Has Been Impactfully And Mind Opening. Please Try Them Out, You Won't Regret!!",
                  author: "Edward Bukenya",
                  org: "URBRA"
                },
                {
                  text: "Training on Tax Operation and Compliance Was Fantastic. Knowledgeable Trainer, Good Venue and Meals, Well Managed Logistics.",
                  author: "Livingston Oburu",
                  org: "NSSF"
                },
                {
                  text: "The training was excellently carried out and special thanks go out to Mr. Robert Mwesige and the whole Houston Executive Consulting Team.",
                  author: "Ms. Tinah Kaggwa",
                  org: "PIBID"
                }
              ].map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between"
                >
                  <p className="text-brand-secondary font-body italic leading-relaxed mb-8">"{t.text}"</p>
                  <div>
                    <h5 className="font-bold text-brand-primary">{t.author}</h5>
                    <p className="text-sm text-brand-accent font-medium">{t.org}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing can be optional or kept as placeholder for now, often consulting is custom */}
        {/* <Pricing /> */}

        {/* CTA Section */}
        <section className="section-padding bg-brand-primary relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(var(--color-brand-accent) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          </div>
          <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <div className="flex items-center justify-center gap-4">
                <div className="w-10 h-[1px] bg-brand-accent" />
                <span className="text-sm font-bold uppercase tracking-widest text-brand-accent">Get started today</span>
                <div className="w-10 h-[1px] bg-brand-accent" />
              </div>
              <h2 className="text-5xl md:text-7xl text-white leading-tight font-display font-bold">
                Take control of your <span className="text-brand-accent">organizational</span> future
              </h2>
              <p className="text-xl text-white/70 font-body leading-relaxed max-w-2xl mx-auto">
                Partner with the leading experts in Uganda who understand your goals and help you achieve lasting success. Let's build a strategy tailored to your needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-6">
                <button className="bg-brand-accent text-white px-12 py-6 rounded-full text-xl font-bold hover:bg-white hover:text-brand-primary transition-all shadow-2xl shadow-black/20">
                  Book a Consultation
                </button>
                <button className="border-2 border-white/30 text-white px-12 py-6 rounded-full text-xl font-bold hover:bg-white/10 transition-all">
                  Contact Support
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

