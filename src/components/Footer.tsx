import { FiGithub, FiTwitter, FiLinkedin, FiMail } from "react-icons/fi";
import logo from '../assets/icons/Aura Logo.png';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-24 pb-12 px-6 border-t border-zinc-800" data-theme="dark">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Logo and Tagline */}
          <div className="col-span-1 md:col-span-1">
            <img src={logo} alt="Aura Logo" className="h-20 w-auto mb-6" />
            <p className="text-zinc-400 text-sm leading-relaxed">
              Design smarter, not harder. AuraDesign AI brings cinematic quality and AI-powered precision to your web projects.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg mb-2">Product</h4>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Features</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Design System</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Integrations</a>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg mb-2">Company</h4>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">About Us</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Careers</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Blog</a>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-lg mb-2">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-zinc-900 rounded-xl hover:bg-[#f04107ff] transition-all duration-300">
                <FiGithub size={20} />
              </a>
              <a href="#" className="p-3 bg-zinc-900 rounded-xl hover:bg-[#f04107ff] transition-all duration-300">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="p-3 bg-zinc-900 rounded-xl hover:bg-[#f04107ff] transition-all duration-300">
                <FiLinkedin size={20} />
              </a>
              <a href="#" className="p-3 bg-zinc-900 rounded-xl hover:bg-[#f04107ff] transition-all duration-300">
                <FiMail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-500 text-xs">
          <p>© 2026 AuraDesign AI. Built with ❤️ for the future of web design.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
