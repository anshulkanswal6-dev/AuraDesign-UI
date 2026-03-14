const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-slate-400 text-sm">
          © 2026 AuraDesign AI. All rights reserved.
        </div>
        <div className="flex gap-6 text-slate-400 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
