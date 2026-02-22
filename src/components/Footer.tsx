import { motion } from "motion/react";
import { Facebook, Instagram, Linkedin, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-primary text-white pt-24 pb-12 px-6">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-20 mb-20">
          <div className="space-y-12">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-xl tracking-tighter">HEC</span>
              </div>
              <span className="text-2xl font-display font-bold tracking-tight">
                Houston <span className="text-brand-accent">Executive</span>
              </span>
            </div>

            <p className="text-lg text-white/70 font-body leading-relaxed max-w-md">
              The leading management consulting firm in Uganda, dedicated to empowering organizations through strategic HR, Tax, and Operational excellence.
            </p>

            <div className="flex gap-4">
              {[
                { Icon: Facebook, href: "https://web.facebook.com/heconsulting2" },
                { Icon: Twitter, href: "https://twitter.com/heconsulting1" },
                { Icon: Instagram, href: "https://www.instagram.com/heconsulting1" },
                { Icon: Linkedin, href: "https://www.linkedin.com/company/houston-executive-consulting" },
                { Icon: Youtube, href: "https://www.youtube.com/channel/UCNEM2f4-25NnynS_cd_u3TQ" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all"
                >
                  <social.Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-white/5 rounded-3xl p-10 space-y-8 backdrop-blur-sm border border-white/5">
            <h4 className="text-2xl font-display font-bold">Stay Updated</h4>
            <p className="text-lg text-white/70 font-body">
              Subscribe to our newsletter for management tips and industry updates straight to your inbox.
            </p>
            <form className="relative">
              <input
                type="email"
                placeholder="email@company.com"
                className="w-full bg-white/10 border border-white/10 rounded-full px-8 py-5 focus:outline-none focus:border-brand-accent transition-colors text-white placeholder:text-white/30"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-brand-accent text-white px-8 rounded-full font-bold hover:bg-white hover:text-brand-primary transition-all">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20 pt-20 border-t border-white/10">
          <div className="space-y-6">
            <h6 className="font-bold uppercase tracking-widest text-xs text-brand-accent">Services</h6>
            <ul className="space-y-4 text-white/70 font-body text-sm">
              <li><a href="#services" className="hover:text-white transition-colors">HR Consulting</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Tax Advisory</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Strategic Planning</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h6 className="font-bold uppercase tracking-widest text-xs text-brand-accent">Company</h6>
            <ul className="space-y-4 text-white/70 font-body text-sm">
              <li><a href="#about-us" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#our-team" className="hover:text-white transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Clients</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h6 className="font-bold uppercase tracking-widest text-xs text-brand-accent">Training</h6>
            <ul className="space-y-4 text-white/70 font-body text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Online Learning</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Certifications</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Workshops</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h6 className="font-bold uppercase tracking-widest text-xs text-brand-accent">Contact</h6>
            <ul className="space-y-4 text-white/70 font-body text-sm">
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-accent" /> Kampala, Uganda</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-accent" /> +256 700 801 771</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-brand-accent" /> info@heconsulting.us</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5 text-white/40 text-xs font-body">
          <p>© {new Date().getFullYear()} Houston Executive Consulting. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

