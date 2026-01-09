const Footer = () => {
  return (
    <footer className="bg-bg-tertiary border-t border-bg-secondary py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex-1 flex items-center">
                 <div className="w-14 h-14 ml-4 md:w-16 md:h-16 flex items-center justify-center">
                  <img
                    src="/icon.svg"
                    alt="Logo"
                    className="absolute w-30 h-30 md:w-36 md:h-36 ml-2 max-w-none transition-transform duration-300 hover:scale-110 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                  />
                </div>
             </div>
            <p className="text-text-secondary text-sm">Your ultimate destination for streaming the latest and greatest anime series.</p>
          </div>
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-secondary hover:text-primary text-sm transition-colors">Home</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary text-sm transition-colors">Discover</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary text-sm transition-colors">Release</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary text-sm transition-colors">AnimeList</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-secondary hover:text-primary text-sm transition-colors">Help Center</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary text-sm transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary text-sm transition-colors">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-secondary hover:text-primary text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary text-sm transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary text-sm transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-bg-secondary pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-text-secondary text-sm">© 2024 AnimeStream. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-text-secondary hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="text-text-secondary hover:text-primary transition-colors">Discord</a>
            <a href="#" className="text-text-secondary hover:text-primary transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;