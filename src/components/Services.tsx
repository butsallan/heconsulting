import { motion } from "motion/react";
import { Users, FileText, Target, GraduationCap, ShieldAlert, Search, ArrowRight, ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "HR Consultancy & EOR",
    icon: <Users className="w-8 h-8" />,
    desc: "Talent recruitment, payroll management, and Employer of Record services in Uganda."
  },
  {
    title: "Tax Advisory Services",
    icon: <FileText className="w-8 h-8" />,
    desc: "Helping businesses with URA compliance, TIN registration, and return filings."
  },
  {
    title: "Strategic Planning",
    icon: <Target className="w-8 h-8" />,
    desc: "Analyzing your company to define budgets, goals, and mission-critical roadmaps."
  },
  {
    title: "Training & Development",
    icon: <GraduationCap className="w-8 h-8" />,
    desc: "Industry-recognized certifications and tailor-made corporate training programs."
  },
  {
    title: "OSH Advisory",
    icon: <ShieldAlert className="w-8 h-8" />,
    desc: "Occupational Safety & Health programs to ensure workplace safety and compliance."
  },
  {
    title: "Research & Evaluation",
    icon: <Search className="w-8 h-8" />,
    desc: "Monitoring, Evaluation (M&E), and data collection for informed decision making."
  }
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-bg -z-0 rounded-l-[100px] hidden lg:block" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-[1px] bg-brand-accent" />
                <span className="text-sm font-bold uppercase tracking-widest text-brand-primary">Corporate Solutions</span>
              </div>
              <h2 className="text-4xl md:text-5xl text-brand-primary leading-tight font-display">
                Comprehensive Expert <br /> <span className="text-brand-accent italic">Advisory</span> Services
              </h2>
              <p className="text-lg text-brand-secondary font-body leading-relaxed max-w-md">
                We empower organizations with the tools and strategies needed to excel in Uganda's evolving business landscape.
              </p>
            </div>

            <div className="relative group overflow-hidden rounded-3xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
                alt="Business Advisory"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-primary/20 group-hover:bg-brand-primary/10 transition-colors" />
            </div>

            <button className="bg-brand-primary text-white px-10 py-5 rounded-full font-bold flex items-center gap-3 hover:bg-brand-accent transition-all group">
              View All Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-2">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-6 border-b border-gray-100 flex items-center justify-between hover:bg-white hover:shadow-xl hover:rounded-2xl hover:border-transparent transition-all cursor-pointer"
              >
                <div className="flex items-center gap-8">
                  <div className="text-brand-accent group-hover:scale-110 transition-transform">
                    {s.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-primary mb-1">{s.title}</h4>
                    <p className="text-brand-secondary font-body text-sm max-w-sm">{s.desc}</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center group-hover:bg-brand-accent group-hover:text-white transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

