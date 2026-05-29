function Services() {
  const pathways = [
    {
      title: "Citizens & Job Seekers",
      icon: "users",
      desc: "Access recruitment portals, training programs, and check application statuses.",
      color: "text-[var(--primary)]",
      links: ["Current Openings", "Admit Cards & Results", "Skill Training Initiatives"]
    },
    {
      title: "MSMEs & Vendors",
      icon: "briefcase",
      desc: "Participate in e-procurement, track empanelment, and view active RFPs.",
      color: "text-[var(--accent)]",
      links: ["E-Procurement Portal", "Vendor Registration", "Tender Archieves"]
    },
    {
      title: "Government Departments",
      icon: "building",
      desc: "Request IT infrastructure, software solutions, and manpower deployment.",
      color: "text-[var(--primary)]",
      links: ["Service Request Dashboard", "Project Tracking", "Resource Requisition"]
    }
  ];

  return (
    <section className="py-16 bg-transparent relative" data-name="services" data-file="components/Services.js">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 relative">
          <h2 className="text-3xl font-bold mb-4 text-[var(--text-main)] drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Dedicated Pathways</h2>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto tracking-widest uppercase text-sm">Access modules optimized for your entity type.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pathways.map((path, idx) => (
            <div key={idx} className="card p-8 group hover:-translate-y-2">
              <div className={`w-16 h-16 border border-[var(--primary)] bg-black/50 flex items-center justify-center mb-6 shadow-[var(--neon-glow)] ${path.color}`}>
                <div className={`icon-${path.icon} text-3xl`}></div>
              </div>
              <h3 className="text-lg font-bold mb-3 text-[var(--text-main)] tracking-widest uppercase">{path.title}</h3>
              <p className="text-[var(--text-muted)] mb-6 min-h-[3rem] text-sm">{path.desc}</p>
              
              <ul className="space-y-3 mb-8">
                {path.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="flex items-center text-sm text-[var(--text-main)] hover:text-[var(--primary)] transition-all font-medium uppercase tracking-wide">
                      <div className="icon-chevron-right text-[var(--accent)] mr-2 opacity-80 group-hover:translate-x-1 transition-transform"></div>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
              
              <button className="btn-outline w-full mt-auto flex items-center justify-center group">
                Access Module
                <div className="icon-arrow-right ml-2 text-[var(--primary)] group-hover:translate-x-1 transition-transform"></div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}