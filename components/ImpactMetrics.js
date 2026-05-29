function ImpactMetrics() {
  const chartRef = React.useRef(null);
  const chartInstance = React.useRef(null);

  React.useEffect(() => {
    if (chartRef.current && window.Chart) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const ctx = chartRef.current.getContext('2d');
      chartInstance.current = new window.Chart(ctx, {
        type: 'line',
        data: {
          labels: ['2022', '2023', '2024', '2025', '2026'],
          datasets: [{
            label: 'Departments Digitized',
            data: [12, 19, 35, 48, 62],
            borderColor: '#0f4c81',
            backgroundColor: 'rgba(15, 76, 129, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: { beginAtZero: true, grid: { borderDash: [5, 5] } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  const metrics = [
    { label: "Active Projects", value: "140+", icon: "laptop" },
    { label: "IT Professionals Deployed", value: "15,000+", icon: "users" },
    { label: "Tenders Processed (YTD)", value: "342", icon: "file-text" },
    { label: "Citizen Transactions", value: "2.5M+", icon: "activity" }
  ];

  return (
    <section className="py-16 bg-[var(--bg-body)]" data-name="metrics" data-file="components/ImpactMetrics.js">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Driving E-Governance at Scale</h2>
            <p className="text-gray-700 mb-8">
              BELTRON serves as the nodal agency for implementing transparent, efficient, and secure IT infrastructure across the State of Bihar, ensuring digital empowerment for every citizen.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {metrics.map((m, i) => (
                <div key={i} className="card p-6 border-none">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-[inset_3px_3px_6px_rgba(163,177,198,0.6),inset_-3px_-3px_6px_rgba(255,255,255,0.8)]`}>
                    <div className={`icon-${m.icon} text-2xl text-[var(--accent)]`}></div>
                  </div>
                  <div className="text-3xl font-bold text-[var(--primary)] mb-1">{m.value}</div>
                  <div className="text-sm text-gray-700 font-medium">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="card p-6 h-[400px] flex flex-col">
              <h3 className="text-lg font-bold mb-4 border-b pb-2">Digital Adoption Trend</h3>
              <div className="flex-grow relative w-full h-full">
                <canvas ref={chartRef}></canvas>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}