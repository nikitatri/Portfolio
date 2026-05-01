const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-2 px-6 color-white">
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left - Copyright */}
        <p className="text-white text-sm text-center md:text-left">
          © {new Date().getFullYear()} Nikita Tripathi. All rights reserved.
        </p>

        {/* Right - Social Links */}
        <div className="flex gap-6 text-sm">
          <a
            href="https://github.com/nikitatri"
            target="_blank"
            className="text-gray-400 hover:text-white transition"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/nikita-tripathi-1a00711bb"
            target="_blank"
            className="text-gray-400 hover:text-white transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:nikita.trip.work@gmail.com"
            className="text-gray-400 hover:text-white transition"
          >
            Email
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;