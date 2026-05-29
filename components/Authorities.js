function Authorities() {
  const leaders = [
    {
      name: "Samrat Choudhary",
      role: "Hon’ble Chief Minister, Bihar",
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Nitish Mishra",
      role: "Hon'ble I.T Minister, Bihar",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Kaushal Kishore , I.A.S",
      role: "Managing Director, B.S.E.D.C - BELTRON, Bihar",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <section className="py-16 bg-white border-b border-gray-100" data-name="authorities" data-file="components/Authorities.js">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[var(--primary)]">Our Esteemed Heads and Authorities</h2>
          <div className="w-24 h-1 bg-[var(--accent)] mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 lg:gap-16">
          {leaders.map((leader, idx) => (
            <div key={idx} className="w-full sm:w-64 text-center group">
              <div className="relative w-40 h-40 md:w-48 md:h-48 mx-auto mb-6 overflow-hidden rounded-full border-4 border-gray-50 shadow-lg group-hover:border-[var(--primary)] group-hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-2">
                <img 
                  src={leader.image} 
                  alt={leader.name} 
                  className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500" 
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{leader.name}</h3>
              <p className="text-sm font-medium text-[var(--primary)] leading-snug px-2">{leader.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}