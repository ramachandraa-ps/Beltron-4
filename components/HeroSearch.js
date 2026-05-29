function HeroSearch() {
  const [query, setQuery] = React.useState('');
  const [suggestions, setSuggestions] = React.useState([]);

  const mockSuggestions = [
    "New Vendor Registration",
    "Latest E-Procurement Tenders",
    "Data Entry Operator Recruitment",
    "IT Consultant Empanelment",
    "Digital Signature Certificate (DSC)"
  ];

  const handleSearch = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (val.length > 2) {
      setSuggestions(mockSuggestions.filter(s => s.toLowerCase().includes(val.toLowerCase())));
    } else {
      setSuggestions([]);
    }
  };

  return (
    <section id="main-content" className="relative border-b border-[var(--primary)] border-opacity-30 pb-16" data-name="hero" data-file="components/HeroSearch.js">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ 
          background: 'linear-gradient(180deg, rgba(0, 243, 255, 0.1) 0%, transparent 100%)' 
        }}></div>
        <div className="container mx-auto px-4 py-20 relative z-10 text-center max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[var(--primary)] tracking-widest drop-shadow-[0_0_10px_rgba(0,243,255,0.8)] uppercase">Empowering Bihar's Digital Future</h2>
          <p className="text-lg md:text-xl text-[var(--text-muted)] mb-0 font-light tracking-wide">Access government IT services, tenders, and citizen resources instantly.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-3xl mx-auto">
          <div className="card p-3 sm:p-4 relative bg-black/80 backdrop-blur-xl">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--primary)]">
                  <div className="icon-search text-lg opacity-70"></div>
                </div>
                <input 
                  type="text" 
                  className="form-input text-base pl-12 py-4"
                  placeholder="INITIALIZE SEARCH SEQUENCE..."
                  value={query}
                  onChange={handleSearch}
                  aria-label="Search the portal"
                />
              </div>
              <button className="btn-primary whitespace-nowrap py-4 px-10 text-base">
                Initialize
              </button>
            </div>

            {suggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-4 card overflow-hidden z-30 text-left border border-[var(--primary)] bg-black/95">
                <ul className="py-2 divide-y divide-[var(--primary)]/20">
                  {suggestions.map((s, i) => (
                    <li key={i}>
                      <a href="#" className="block px-6 py-4 text-[var(--text-main)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/10 transition-colors flex items-center tracking-widest uppercase text-sm font-medium">
                        <div className="icon-arrow-right text-sm mr-3 text-[var(--primary)]"></div>
                        {s}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          
          <div className="mt-6 flex flex-wrap justify-center gap-3 sm:gap-6 text-sm text-[var(--text-muted)] font-bold tracking-widest uppercase">
            <span className="text-gray-500">Trending Data:</span>
            <a href="#" className="hover:text-[var(--accent)] transition-colors flex items-center"><div className="icon-trending-up text-xs mr-1 text-[var(--accent)]"></div> Active Tenders</a>
            <a href="#" className="hover:text-[var(--accent)] transition-colors flex items-center"><div className="icon-trending-up text-xs mr-1 text-[var(--accent)]"></div> DEO Results</a>
            <a href="#" className="hover:text-[var(--accent)] transition-colors flex items-center"><div className="icon-trending-up text-xs mr-1 text-[var(--accent)]"></div> Empanelment Status</a>
          </div>
        </div>
      </div>
    </section>
  );
}