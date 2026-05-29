function Header({ fontSize, setFontSize, highContrast, setHighContrast }) {
  const [lang, setLang] = React.useState('English');

  return (
    <header className="w-full bg-white sticky top-0 z-50 border-b-4 border-black" data-name="header" data-file="components/Header.js">
      {/* Top Bar - Government Branding & Accessibility */}
      <div className="bg-black py-2 px-4 text-sm font-bold border-b-4 border-black">
        <div className="container mx-auto flex flex-wrap justify-between items-center">
          <div className="flex items-center space-x-4 text-white">
            <span className="uppercase">Government of Bihar</span>
            <span className="hidden sm:inline">|</span>
            <a href="#main-content" className="hover:text-[var(--secondary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--secondary)] px-1">Skip to Main Content</a>
          </div>
          
          <div className="flex items-center space-x-3 sm:space-x-4 mt-2 sm:mt-0">
            {/* Text Size Tools */}
            <div className="flex items-center space-x-2 border-r-2 pr-4 border-gray-600">
              <button onClick={() => setFontSize('small')} className="accessibility-btn" aria-label="Decrease font size">A-</button>
              <button onClick={() => setFontSize('normal')} className="accessibility-btn" aria-label="Normal font size">A</button>
              <button onClick={() => setFontSize('large')} className="accessibility-btn" aria-label="Increase font size">A+</button>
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
              className="bg-white text-black font-bold border-2 border-black rounded-none px-2 py-1 focus:ring-0 focus:outline-none cursor-pointer shadow-[2px_2px_0px_rgba(0,0,0,1)]"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              aria-label="Select Language"
            >
              <option value="English">ENGLISH</option>
              <option value="Hindi">हिन्दी</option>
              <option value="Bhojpuri">भोजपुरी</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 py-3 md:py-4 bg-white">
        <div className="flex justify-between items-center">
          <div className="flex items-center cursor-pointer gap-4 group">
            <div className="relative border-4 border-black p-1 shadow-[4px_4px_0px_rgba(0,0,0,1)] bg-[var(--secondary)]">
              <img 
                src="https://app.trickle.so/storage/public/images/usr_143a0d6be0000001/5c0fea3c-48d5-421c-acce-76077c926382.webp" 
                alt="BELTRON Logo" 
                className="h-10 md:h-12 object-contain"
              />
            </div>
            <div className="hidden sm:block border-l-4 border-black pl-4 ml-2">
              <h1 className="text-xl md:text-2xl font-black text-black leading-none m-0 uppercase tracking-tighter">BELTRON</h1>
              <p className="text-sm font-bold text-gray-800 m-0 leading-none">Bihar State Electronics Development Corporation Ltd.</p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-2 font-black text-sm uppercase">
            <a href="#" className="px-4 py-2 text-black bg-[var(--secondary)] border-2 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transition-all">Home</a>
            <a href="#" className="px-4 py-2 text-black hover:bg-[var(--accent)] hover:border-2 hover:border-black hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-all border-2 border-transparent">About Us</a>
            <a href="#" className="px-4 py-2 text-black hover:bg-[var(--accent)] hover:border-2 hover:border-black hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-all border-2 border-transparent">Services</a>
            <a href="#" className="px-4 py-2 text-black hover:bg-[var(--accent)] hover:border-2 hover:border-black hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-all border-2 border-transparent">Tenders</a>
            <a href="#" className="px-4 py-2 text-black hover:bg-[var(--accent)] hover:border-2 hover:border-black hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-all border-2 border-transparent">Careers</a>
            <div className="pl-4 ml-2">
              <button className="btn-primary flex items-center">
                <div className="icon-user mr-2 text-base"></div>
                Citizen Login
              </button>
            </div>
          </nav>

          <button className="lg:hidden p-2 bg-[var(--secondary)] border-2 border-black text-black shadow-[4px_4px_0px_rgba(0,0,0,1)] focus:outline-none">
            <div className="icon-menu text-2xl"></div>
          </button>
        </div>
      </div>
    </header>
  );
}