function Header({ fontSize, setFontSize, highContrast, setHighContrast }) {
  const [lang, setLang] = React.useState('English');

  return (
    <header className="w-full bg-[var(--secondary)]/90 backdrop-blur-md sticky top-0 z-50 border-b border-[var(--primary)] shadow-[var(--neon-glow)]" data-name="header" data-file="components/Header.js">
      {/* Top Bar - Government Branding & Accessibility */}
      <div className="bg-black py-1.5 px-4 text-xs border-b border-gray-800">
        <div className="container mx-auto flex flex-wrap justify-between items-center">
          <div className="flex items-center space-x-4 text-gray-300">
            <span className="font-medium text-white tracking-wide uppercase">Government of Bihar</span>
            <span className="hidden sm:inline opacity-50">|</span>
            <a href="#main-content" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded px-1">Skip to Main Content</a>
          </div>
          
          <div className="flex items-center space-x-3 sm:space-x-4 mt-2 sm:mt-0">
            {/* Text Size Tools */}
            <div className="flex items-center space-x-1 border-r pr-3 border-gray-700">
              <button onClick={() => setFontSize('small')} className="accessibility-btn" aria-label="Decrease font size">A-</button>
              <button onClick={() => setFontSize('normal')} className="accessibility-btn font-semibold" aria-label="Normal font size">A</button>
              <button onClick={() => setFontSize('large')} className="accessibility-btn text-base" aria-label="Increase font size">A+</button>
            </div>
            
            {/* Contrast Toggle */}
            <button 
              onClick={() => setHighContrast(!highContrast)} 
              className="accessibility-btn flex items-center"
              aria-label="Toggle High Contrast"
            >
              <div className="icon-moon mr-1"></div>
              <span className="hidden sm:inline">Contrast</span>
            </button>

            {/* Language Selector */}
            <select 
              className="bg-gray-800 border-none rounded px-2 py-1 text-xs text-white focus:ring-2 focus:ring-white outline-none cursor-pointer"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              aria-label="Select Language"
            >
              <option value="English">English</option>
              <option value="Hindi">हिन्दी</option>
              <option value="Bhojpuri">भोजपुरी</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 py-3 md:py-4 bg-[var(--bg-body)]">
        <div className="flex justify-between items-center">
          <div className="flex items-center cursor-pointer gap-4 group">
            <div className="relative">
              <div className="absolute inset-0 bg-[var(--primary)] blur-md opacity-20 group-hover:opacity-60 transition-opacity"></div>
              <img 
                src="https://app.trickle.so/storage/public/images/usr_143a0d6be0000001/5c0fea3c-48d5-421c-acce-76077c926382.webp" 
                alt="BELTRON Logo" 
                className="h-14 md:h-16 object-contain relative z-10 filter brightness-200"
              />
            </div>
            <div className="hidden sm:block border-l border-[var(--primary)] pl-4">
              <h1 className="text-lg md:text-xl font-bold text-[var(--primary)] leading-tight m-0 tracking-widest">BELTRON</h1>
              <p className="text-xs font-medium text-[var(--text-muted)] m-0 tracking-wider">Bihar State Electronics Development Corporation Ltd.</p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-1 font-medium text-sm tracking-widest uppercase">
            <a href="#" className="px-3 py-2 text-black bg-[var(--primary)] transition-colors shadow-[var(--neon-glow)]">Home</a>
            <a href="#" className="px-3 py-2 text-[var(--text-main)] hover:text-[var(--primary)] transition-all">About Us</a>
            <a href="#" className="px-3 py-2 text-[var(--text-main)] hover:text-[var(--primary)] transition-all">Services</a>
            <a href="#" className="px-3 py-2 text-[var(--text-main)] hover:text-[var(--primary)] transition-all">Tenders</a>
            <a href="#" className="px-3 py-2 text-[var(--text-main)] hover:text-[var(--primary)] transition-all">Careers</a>
            <div className="pl-4 ml-2 border-l border-[var(--ux4g-border)]">
              <button className="btn-primary flex items-center">
                <div className="icon-user mr-2 text-base"></div>
                Citizen Login
              </button>
            </div>
          </nav>

          <button className="lg:hidden p-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] rounded">
            <div className="icon-menu text-2xl"></div>
          </button>
        </div>
      </div>
    </header>
  );
}