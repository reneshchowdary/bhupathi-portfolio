import { name } from '../data/profile';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0a0a15] border-t border-gray-800">
      <div className="container py-12">
        <div className="max-w-6xl mx-auto">
          {/* Footer Content */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent mb-4">
                {'<'}{name.split(' ')[0].toLowerCase()}{'/>'}
              </h3>
              <p className="text-gray-400">
                AML/KYC Compliance Professional specializing in transaction monitoring and regulatory compliance.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-gray-100 font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#home" className="text-gray-400 hover:text-indigo-400 transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-gray-400 hover:text-indigo-400 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-gray-400 hover:text-indigo-400 transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#projects" className="text-gray-400 hover:text-indigo-400 transition-colors">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-gray-400 hover:text-indigo-400 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-gray-100 font-semibold mb-4">Connect</h4>
              <p className="text-gray-400 mb-4">
                Let's work together on your compliance needs.
              </p>
              <a
                href="#contact"
                className="inline-block px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full font-medium hover:from-indigo-600 hover:to-purple-700 transition-all"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              {/* Copyright */}
              <p className="text-gray-400 text-sm text-center md:text-left">
                © {currentYear} {name}. All rights reserved.
              </p>

              {/* Made with love */}
              <p className="text-gray-400 text-sm text-center md:text-right">
                Made with <span className="text-red-500 animate-pulse">❤</span> by {name}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

// Made with Bob
