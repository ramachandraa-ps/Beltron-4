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
    <section id="main-content" className="relative border-b-4 border-black pb-16 bg-[var(--bg-body)]" data-name="hero" data-file="components/HeroSearch.js">
      <div className="relative overflow-hidden border-b-4 border-black bg-[var(--accent)] mb-12">
        <div className="container mx-auto px-4 py-24 relative z-10 text-center max-w-5xl">
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-black tracking-tight uppercase leading-none">Empowering Bihar's Digital Future</h2>
          <p className="text-xl md:text-2xl text-black mb-0 font-bold max-w-3xl mx-auto border-4 border-black bg-white p-4 shadow-[8px_8px_0px_rgba(0,0,0,1)]">Access government IT services, tenders, and citizen resources instantly.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-20 -mt-24">
        <div className="max-w-3xl mx-auto">
          <div className="card p-6 bg-white border-4 border-black shadow-[12px_12px_0px_rgba(0,0,0,1)]">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-black">
                  <div className="icon-search text-xl"></div>
                </div>
                <input 
                  type="text" 
                  className="form-input pl-12"
                  placeholder="WHAT ARE YOU LOOKING FOR?"
                  value={query}
                  onChange={handleSearch}
                  aria-label="Search the portal"
                />
              </div>
              <button className="btn-primary whitespace-nowrap py-4 px-10 text-lg">
                Search
              </button>
            </div>

            {suggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-4 card overflow-hidden z-30 text-left border-4 border-black bg-white shadow-[8px_8px_0px_rgba(0,0,0,1)]">
                <ul className="py-2 divide-y-4 divide-black">
                  {suggestions.map((s, i) => (
                    <li key={i}>
                      <a href="#" className="block px-6 py-4 text-black hover:bg-[var(--secondary)] transition-colors flex items-center uppercase font-bold text-sm">
                        <div className="icon-arrow-right text-lg mr-3 text-[var(--primary)] font-black"></div>
                        {s}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-4 sm:gap-6 text-sm text-black font-black uppercase">
            <span className="bg-black text-white px-3 py-1">TRENDING:</span>
            <a href="#" className="bg-white border-2 border-black px-3 py-1 shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transition-all flex items-center"><div className="icon-trending-up text-base mr-2 text-[var(--primary)]"></div> Active Tenders</a>
            <a href="#" className="bg-white border-2 border-black px-3 py-1 shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transition-all flex items-center"><div className="icon-trending-up text-base mr-2 text-[var(--primary)]"></div> DEO Results</a>
            <a href="#" className="bg-white border-2 border-black px-3 py-1 shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transition-all flex items-center"><div className="icon-trending-up text-base mr-2 text-[var(--primary)]"></div> Empanelment Status</a>
          </div>
        </div>
      </div>
    </section>
  );
}