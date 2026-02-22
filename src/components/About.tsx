import { motion } from "motion/react";
import { TrendingUp, ShieldCheck, Award, Briefcase, ArrowRight } from "lucide-react";

const features = [
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Specialized Expertise",
    desc: "We support organizations with strategic planning, HR management, and digital transformation.",
    num: "01"
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Compliance & Reliability",
    desc: "Ensuring your business meets all local tax, labor, and safety regulations in Uganda.",
    num: "02"
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Performance Driven",
    desc: "Data-led solutions to identify challenges and implement results-oriented strategies.",
    num: "03"
  }
];

export default function About() {
  return (
    <section id="about-us" className="section-padding bg-brand-bg">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-[1px] bg-brand-accent" />
              <span className="text-sm font-bold uppercase tracking-widest text-brand-primary">About HEC</span>
            </div>
            <h2 className="text-4xl md:text-5xl text-brand-primary leading-tight font-display">
              Unlocking Organizational <span className="text-brand-accent italic">Potential</span> through Strategic Consulting.
            </h2>
            <p className="text-lg text-brand-secondary font-body leading-relaxed">
              Based in Kampala, Houston Executive Consulting (HEC) is one of the leading management consultancy firms in Uganda. We assist organizations in improving performance through specialized expertise in HR, Finance, and Business Management.
            </p>
            <p className="text-lg text-brand-secondary font-body leading-relaxed">
              Founded on the pillars of competence and reliability, our team works closely with executives to solve complex problems and drive sustainable growth in the dynamic African market.
            </p>
            <button className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-brand-accent transition-all group">
              Our Origin Story
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <div className="space-y-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-8 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-brand-primary text-brand-accent rounded-full flex items-center justify-center font-display font-bold text-xl">
                    {f.num}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-primary mb-1">{f.title}</h4>
                    <p className="text-brand-secondary font-body text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Local Impact Section */}
        <div className="mt-32 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2069&auto=format&fit=crop"
                alt="Business collaboration in Uganda"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Achievement Badge */}
            <div className="absolute -bottom-6 -right-6 bg-brand-accent text-white p-6 rounded-2xl shadow-xl">
              <div className="text-3xl font-bold font-display">Top Tier</div>
              <div className="text-sm font-medium uppercase tracking-wider opacity-90">PPDA Provider</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-[1px] bg-brand-accent" />
              <span className="text-sm font-bold uppercase tracking-widest text-brand-primary">Our Impact</span>
            </div>
            <h2 className="text-4xl md:text-5xl text-brand-primary leading-tight font-display">
              Trusted by Leading <span className="text-brand-accent">Organizations</span> across East Africa
            </h2>
            <p className="text-lg text-brand-secondary font-body leading-relaxed">
              From nonprofits and startups to government agencies (PPDA registered), we deliver excellence that makes a real difference in organizational health and economic value.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <div className="text-4xl font-display font-bold text-brand-primary">12+</div>
                <div className="text-sm text-brand-secondary font-body mt-1 italic">Years of Excellence</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-brand-primary">500+</div>
                <div className="text-sm text-brand-secondary font-body mt-1 italic">Trainees Certified</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

