function DynamicSections() {
  const [activeTab, setActiveTab] = React.useState('tenders');

  const tabs = [
    { id: 'tenders', label: 'Tenders & RFPs', icon: 'file-text' },
    { id: 'circulars', label: 'Circulars & Notices', icon: 'bell' },
    { id: 'careers', label: 'Recruitment', icon: 'graduation-cap' }
  ];

  const data = {
    tenders: [
      { date: "May 25, 2026", title: "RFP for Selection of System Integrator for Bihar Cloud Services", ref: "BEL/IT/26/045", status: "Active" },
      { date: "May 20, 2026", title: "Empanelment of Agencies for Supply of IT Hardware", ref: "BEL/HW/26/042", status: "Active" },
      { date: "May 15, 2026", title: "Corrigendum: Maintenance of SWAN Network", ref: "BEL/NW/26/039", status: "Closed" }
    ],
    circulars: [
      { date: "May 27, 2026", title: "Holiday Declaration for State Government IT Offices", ref: "CIR/26/102", status: "New" },
      { date: "May 22, 2026", title: "Guidelines for implementing Cyber Security Framework", ref: "CIR/26/101", status: "Info" }
    ],
    careers: [
      { date: "May 26, 2026", title: "Admit Card Download: Data Entry Operator (DEO) Exam 2026", ref: "REC/26/DEO", status: "Important" },
      { date: "May 10, 2026", title: "Final Merit List: Project Manager IT", ref: "REC/26/PM", status: "Result" }
    ]
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': case 'New': return 'bg-green-100 text-green-800';
      case 'Closed': return 'bg-gray-100 text-gray-800';
      case 'Important': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <section className="py-16 bg-[var(--secondary)]" data-name="dynamic-sections" data-file="components/DynamicSections.js">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">Updates & Notifications</h2>
        </div>

        <div className="card">
          {/* Tabs Header */}
          <div className="flex border-b-4 border-black overflow-x-auto bg-gray-100">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[150px] py-4 px-6 flex items-center justify-center font-black text-sm uppercase transition-all border-r-4 border-black last:border-r-0
                  ${activeTab === tab.id 
                    ? 'bg-[var(--secondary)] text-black border-b-4 border-black' 
                    : 'bg-white text-black hover:bg-gray-200 border-b-4 border-transparent'}`}
              >
                <div className={`icon-${tab.icon} mr-2 text-xl`}></div>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-white">
            <ul className="divide-y-4 divide-black">
              {data[activeTab].map((item, idx) => (
                <li key={idx} className="p-6 hover:bg-[var(--accent)] transition-colors flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-bold text-black border-2 border-black flex items-center bg-white px-2 py-1 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <div className="icon-calendar text-base mr-1.5"></div>
                        {item.date}
                      </span>
                      <span className={`text-xs px-2 py-1 font-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                    <a href="#" className="text-xl font-black text-black hover:underline transition-colors line-clamp-2 mt-2">
                      {item.title}
                    </a>
                    <div className="text-sm font-bold text-black mt-3 flex items-center">
                      <div className="icon-file-text text-base mr-1.5"></div>
                      Reference No: <span className="bg-black text-white px-2 ml-2">{item.ref}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 w-full sm:w-auto mt-4 sm:mt-0">
                    <button className="btn-outline flex-1 sm:flex-none flex items-center justify-center px-4 py-2 text-sm">
                      <div className="icon-eye mr-2"></div>
                      View
                    </button>
                    <button className="btn-primary flex-1 sm:flex-none flex items-center justify-center px-4 py-2 text-sm">
                      <div className="icon-download mr-2"></div>
                      PDF
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gray-100 p-6 border-t-4 border-black text-center">
            <a href="#" className="inline-flex items-center justify-center text-black font-black uppercase hover:underline hover:text-[var(--primary)] transition-colors text-lg">
              View All {tabs.find(t => t.id === activeTab).label}
              <div className="icon-arrow-right ml-2 text-xl"></div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}