import { motion } from "motion/react";
import { ArrowRight, BadgeCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[850px] flex items-center pt-48 pb-20 overflow-hidden bg-brand-primary">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
          alt="Modern Business District representing Kampala Growth"
          className="w-full h-full object-cover opacity-40 brightness-[0.7]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/95 via-brand-primary/80 to-brand-primary" />
      </div>

      <div className="container-custom relative z-10 px-6">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="flex items-center gap-2 bg-brand-accent/20 border border-brand-accent/30 px-4 py-2 rounded-full">
              <BadgeCheck className="w-5 h-5 text-brand-accent" />
              <span className="text-brand-accent font-bold text-sm tracking-widest uppercase">Founded on Competence and Reliability</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-[1.1] mb-8 tracking-tight"
          >
            Leading <span className="text-brand-accent italic">Business Management</span> & HR Consultants in Uganda
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-white/80 mb-12 max-w-2xl font-body leading-relaxed"
          >
            Empowering organizations in Kampala and beyond with strategic advisory, talent management, and operational excellence. We solve your most complex organizational challenges.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <button className="w-full sm:w-auto bg-brand-accent text-white px-10 py-5 rounded-full text-lg font-bold flex items-center justify-center gap-3 hover:scale-105 transition-transform shadow-lg shadow-brand-accent/20 group">
              Speak with a Consultant
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto border-2 border-white/30 text-white px-10 py-5 rounded-full text-lg font-semibold hover:bg-white/10 transition-all backdrop-blur-sm">
              Explore Our Services
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10"
          >
            {[
              { label: "Founded", value: "2013" },
              { label: "Consultants", value: "20+" },
              { label: "Clients Served", value: "100+" },
              { label: "Niches", value: "15+" }
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <div className="text-brand-accent text-3xl font-bold font-display">{stat.value}</div>
                <div className="text-white/60 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Decorative glass element */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl"
      />
    </section>
  );
}

