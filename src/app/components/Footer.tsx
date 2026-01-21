import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
// import logo from 'figma:asset/nexa.png';
// import logo from "../../assets/nexa.png";


const footerLinks = {
  services: [
    'Web Design & Development',
    'E-commerce Solutions',
    'Digital Marketing',
    'SEO Services',
  ],
  company: ['About Us', 'Contact', 'Portfolio', 'Blog'],
  legal: ['Privacy Policy', 'Terms & Conditions', 'Refund Policy'],
};

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand Info */}
          <div>
            <div className="flex items-center mb-6">
              {/* <img 
                src={logo} 
                alt="NexaWorks Logo" 
                className="h-16 w-auto"
              /> */}
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Transforming ideas into exceptional digital experiences. We build innovative solutions that help businesses thrive online.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Mail className="text-indigo-400 flex-shrink-0 mt-1" size={18} />
                <a href="mailto:hellonexaworks@gmail.com" className="hover:text-white transition-colors">
                  hellonexaworks@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-indigo-400 flex-shrink-0 mt-1" size={18} />
                <a href="tel:+918130462335" className="hover:text-white transition-colors">
                  +91 8130462335
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-indigo-400 flex-shrink-0 mt-1" size={18} />
                <span>
                  GGSIPU EDC Vishwas Nagar Extension, Vishwas Nagar
                  <br />
                  Shahdara, New Delhi, Delhi, 110032, India
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Newsletter */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Legal</h3>
            <ul className="space-y-3 mb-8">
              {footerLinks.legal.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-indigo-600 flex items-center justify-center transition-colors"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-indigo-600 flex items-center justify-center transition-colors"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-indigo-600 flex items-center justify-center transition-colors"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="https://www.instagram.com/nexaworks.in?igsh=ZmJnenpwYXdpbmh1"
                  className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-indigo-600 flex items-center justify-center transition-colors"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2025 NexaWorks. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}