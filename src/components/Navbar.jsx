import { useState } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', href: '/', isHash: false },
    { name: 'About', href: '#about', isHash: true },
    { name: 'Courses', href: '#courses', isHash: true },
    { name: 'Achievements', href: '#achievements', isHash: true },
    { name: 'Gallery', href: '/gallery', isHash: false },
    { name: 'Contact', href: '#contact', isHash: false }, // Handled globally
  ];

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setIsOpen(false);

    // Specific logic for Gallery page routing
    if (link.href === '/gallery') {
      navigate('/gallery');
      window.scrollTo(0, 0);
      return;
    }

    // Specific logic for Home routing
    if (link.href === '/') {
      if (location.pathname !== '/') {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // For hash links
    if (location.pathname !== '/' && link.isHash) {
      // If we are not on home page and want to go to a hash section, navigate to home with hash
      navigate('/' + link.href);
      return;
    }

    // Standard smooth scroll for same-page hash targets
    const element = document.getElementById(link.href.substring(1));
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" onClick={(e) => { if(location.pathname === '/') { e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'}); } }} className="flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-primary" />
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-tight text-primary">Sri Kalaivani</span>
                <span className="text-sm font-medium text-accent">Hindi Tution Centre</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.isHash && location.pathname !== '/' ? '/' + link.href : link.href}
                onClick={(e) => handleNavClick(e, link)}
                className="text-text hover:text-primary font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={(e) => handleNavClick(e, {href: '#contact'})}
              className="bg-primary text-white px-5 py-2.5 rounded-md font-medium hover:bg-primary/90 transition"
            >
              Enroll Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-text hover:text-primary focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.isHash && location.pathname !== '/' ? '/' + link.href : link.href}
                onClick={(e) => handleNavClick(e, link)}
                className="block px-3 py-2 text-base font-medium text-text hover:text-primary hover:bg-gray-50 rounded-md"
              >
                {link.name}
              </a>
            ))}
            <div className="px-3 pt-2">
               <a 
                href="#contact" 
                onClick={(e) => handleNavClick(e, {href: '#contact'})}
                className="block w-full text-center bg-primary text-white px-5 py-2.5 rounded-md font-medium"
              >
                Enroll Now
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
