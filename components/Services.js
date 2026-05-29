function Services() {
  const pathways = [
    {
      title: "Citizens & Job Seekers",
      icon: "users",
      desc: "Access recruitment portals, training programs, and check application statuses.",
      color: "bg-[var(--primary)]",
      links: ["Current Openings", "Admit Cards & Results", "Skill Training Initiatives"]
    },
    {
      title: "MSMEs & Vendors",
      icon: "briefcase",
      desc: "Participate in e-procurement, track empanelment, and view active RFPs.",
      color: "bg-[var(--secondary)]",
      links: ["E-Procurement Portal", "Vendor Registration", "Tender Archieves"]
    },
    {
      title: "Government Departments",
      icon: "building",
      desc: "Request IT infrastructure, software solutions, and manpower deployment.",
      color: "bg-[var(--accent)]",
      links: ["Service Request Dashboard", "Project Tracking", "Resource Requisition"]
    }
  ];

  return (
    <section className="py-20 bg-[var(--bg-body)] border-b-4 border-black relative" data-name="services" data-file="components/Services.js">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 relative">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase">Dedicated Pathways</h2>
          <p className="text-black max-w-2xl mx-auto font-bold uppercase border-2 border-black inline-block px-4 py-2 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)]">Select your designated module</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pathways.map((path, idx) => (
            <div key={idx} className="card p-8 flex flex-col hover:-translate-y-2 hover:shadow-[12px_12px_0px_rgba(0,0,0,1)]">
              <div className={`w-20 h-20 border-4 border-black ${path.color} flex items-center justify-center mb-6 shadow-[4px_4px_0px_rgba(0,0,0,1)]`}>
                <div className={`icon-${path.icon} text-4xl text-black`}></div>
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase">{path.title}</h3>
              <p className="text-gray-900 font-bold mb-6 min-h-[3rem] text-base">{path.desc}</p>
              
              <ul className="space-y-3 mb-8 border-t-4 border-black pt-6">
                {path.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="flex items-center text-base text-black font-black uppercase hover:text-[var(--primary)] transition-all group">
                      <div className="icon-arrow-right text-xl mr-3 group-hover:translate-x-2 transition-transform"></div>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
              
              <button className="btn-outline w-full mt-auto flex items-center justify-between text-lg group">
                <span>Access Module</span>
                <div className="icon-arrow-right text-xl group-hover:translate-x-2 transition-transform"></div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}