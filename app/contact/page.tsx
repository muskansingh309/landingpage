import Link from 'next/link';
import ContactUs from '../components/ContactUs';
import Footer from '../components/Footer';

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">O</span>
              </div>
              <span className="text-xl font-bold text-sky-900">Olymp Trade</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-gray-600 hover:text-sky-600 transition-colors font-medium">
                Home
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-sky-600 transition-colors font-medium">
                About
              </Link>
              <Link href="/services" className="text-gray-600 hover:text-sky-600 transition-colors font-medium">
                Services
              </Link>
              <Link href="/pricing" className="text-gray-600 hover:text-sky-600 transition-colors font-medium">
                Pricing
              </Link>
              <Link href="/contact" className="text-sky-600 font-semibold border-b-2 border-sky-600 pb-1">
                Contact
              </Link>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="px-6 py-2.5 text-sky-600 font-semibold hover:text-sky-700 transition-colors">
                Log In
              </button>
              <button className="px-6 py-2.5 bg-gradient-to-r from-sky-400 to-sky-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-sky-200 transition-all">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Main Content */}
      <main>
        <ContactUs />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
