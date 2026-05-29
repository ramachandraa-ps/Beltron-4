function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300" data-name="footer" data-file="components/Footer.js">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div>
            <div className="mb-6 bg-white p-3 rounded-lg inline-block">
              <img 
                src="https://app.trickle.so/storage/public/images/usr_143a0d6be0000001/5c0fea3c-48d5-421c-acce-76077c926382.webp" 
                alt="BELTRON Logo" 
                className="h-10 object-contain"
              />
            </div>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              Bihar State Electronics Development Corporation Ltd. is the nodal agency for promoting IT and e-Governance in the State of Bihar.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter"><div className="icon-twitter text-xl"></div></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook"><div className="icon-facebook text-xl"></div></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn"><div className="icon-linkedin text-xl"></div></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white hover:underline transition-all">About Corporation</a></li>
              <li><a href="#" className="hover:text-white hover:underline transition-all">Board of Directors</a></li>
              <li><a href="#" className="hover:text-white hover:underline transition-all">Right to Information (RTI)</a></li>
              <li><a href="#" className="hover:text-white hover:underline transition-all">Contact Directory</a></li>
              <li><a href="#" className="hover:text-white hover:underline transition-all">Feedback & Grievance</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Policies</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white hover:underline transition-all">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white hover:underline transition-all">Terms of Use</a></li>
              <li><a href="#" className="hover:text-white hover:underline transition-all">Copyright Policy</a></li>
              <li><a href="#" className="hover:text-white hover:underline transition-all">Hyperlinking Policy</a></li>
              <li><a href="#" className="hover:text-white hover:underline transition-all">Accessibility Statement</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <div className="icon-map-pin mt-1 mr-3 text-gray-500"></div>
                <span>BELTRON Bhawan, Shastri Nagar,<br/>Patna - 800023, Bihar, India</span>
              </li>
              <li className="flex items-center">
                <div className="icon-phone mr-3 text-gray-500"></div>
                <span>+91 612 2281814</span>
              </li>
              <li className="flex items-center">
                <div className="icon-mail mr-3 text-gray-500"></div>
                <span>info@beltron.in</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      <div className="bg-black py-4 border-t border-gray-800">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2026 Bihar State Electronics Development Corporation Ltd. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-2 md:mt-0">
            <span>Last Updated: 28 May 2026</span>
            <span>Visitors: 1,245,890</span>
          </div>
        </div>
      </div>
    </footer>
  );
}