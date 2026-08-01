import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Courses', path: '/courses' },
  { label: 'Services', path: '/services' },
  { label: 'Placements', path: '/placements' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

const COURSES = [
  'Full Stack Java',
  'Full Stack Python',
  'MERN Stack',
  'DevOps Engineering',
  'Data Science',
  'Machine Learning',
  'Artificial Intelligence',
  'Cyber Security',
];

const SOCIAL = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <img src="/logo.png" alt="AuraLearns" className="w-12 h-12 object-contain" />
              <div>
                <div className="font-display font-bold text-xl text-white tracking-wide">
                  AURA<span className="text-primary-400">LEARNS</span>
                </div>
                <div className="text-xs text-gray-500 tracking-widest">SINCE 2026</div>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              AuraLearns is a professional training institute providing industry-oriented courses, corporate training, and software development services.
            </p>
            <div className="space-y-3">
              <a href="mailto:auralearns.tech@gmail.com" className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary-400 transition-colors">
                <Mail size={15} className="text-primary-500 shrink-0" />
                auralearns.tech@gmail.com
              </a>
              <a href="tel:+919999999999" className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary-400 transition-colors">
                <Phone size={15} className="text-primary-500 shrink-0" />
                +91 93600 15981
              </a>
              <div className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin size={15} className="text-primary-500 shrink-0 mt-0.5" />
                <span>AuraLearns Campus, Sholinghur, Tiruvallur, Tamil Nadu 631303</span>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              {SOCIAL.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-primary-600 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Our Courses</h3>
            <ul className="space-y-3">
              {COURSES.map(course => (
                <li key={course}>
                  <Link
                    to="/courses"
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {course}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Newsletter</h3>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe to get course updates, tech news, and career tips delivered to your inbox.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-primary-500 transition-colors"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold transition-colors"
              >
                Subscribe
              </button>
            </form>
            <div className="mt-6 p-4 rounded-xl bg-gray-800/60 border border-gray-700">
              <p className="text-xs text-gray-500 mb-1">Business Inquiries</p>
              <a href="mailto:auralearns.tech@gmail.com" className="text-sm text-primary-400 hover:text-primary-300 font-medium">
                auralearns.tech@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © 2026 AuraLearns. All Rights Reserved. | Designed with passion for learners.
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <Link to="#" className="hover:text-primary-400 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-primary-400 transition-colors">Terms of Service</Link>
            <Link to="#" className="hover:text-primary-400 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
