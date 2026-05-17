import { FiHeart } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-dark/50 backdrop-blur-lg pt-12 pb-8">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center">
        <a href="#home" className="text-2xl font-display font-bold tracking-tighter mb-6">
          Port<span className="text-primary">folio</span>.
        </a>
        
        <div className="flex space-x-6 mb-8">
          {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-slate-400 hover:text-primary transition-colors text-sm font-medium">
              {item}
            </a>
          ))}
        </div>
        
        <p className="text-slate-500 text-sm flex items-center gap-2 mb-2">
          Designed & Built with <FiHeart className="text-red-500" /> by Abinaya Reddy
        </p>
        <p className="text-slate-600 text-xs">
          &copy; {new Date().getFullYear()} All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
