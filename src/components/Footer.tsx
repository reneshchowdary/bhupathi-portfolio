import { name } from '../data/profile';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container">
        <div className="text-center">
          <p className="text-lg">
            Made with <span className="text-red-500 animate-pulse">❤</span> by {name}
          </p>
          <p className="text-gray-400 text-sm mt-2">
            © {currentYear} {name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

// Made with Bob
