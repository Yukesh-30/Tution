import { MapPin, Phone, MessageCircle, Mail } from 'lucide-react';

export default function Contact() {
  const whatsappNumber = "919876543210"; // Placeholder actual number
  const mapsUrl = "https://maps.google.com/?q=Perumal+Koil+St,+Tiruvallur,+Cholavaram,+Tamil+Nadu+600067";

  return (
    <footer id="contact" className="bg-text text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          
          {/* Brand & Address */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Sri Kalaivani</h2>
              <p className="text-accent font-medium">Hindi Tution Centre</p>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Empowering students with linguistic knowledge and academic excellence since our inception.
            </p>
            <div className="flex gap-4">
               <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center hover:bg-green-500 hover:text-white transition-colors">
                 <MessageCircle className="w-5 h-5" />
               </a>
               <a href="mailto:info@srikalaivani.com" className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white hover:text-text transition-colors">
                 <Mail className="w-5 h-5" />
               </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:m-auto">
            <h3 className="text-lg font-bold text-white mb-6 border-b border-gray-700 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-400 hover:text-accent transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-accent transition-colors">About Centre</a></li>
              <li><a href="#courses" className="text-gray-400 hover:text-accent transition-colors">Our Programs</a></li>
              <li><a href="#achievements" className="text-gray-400 hover:text-accent transition-colors">Wall of Fame</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 border-b border-gray-700 pb-2 inline-block">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
                <div>
                  <p className="text-gray-300">
                    Perumal Koil St, Tiruvallur,<br />
                    Cholavaram, Tamil Nadu 600067
                  </p>
                  <a href={mapsUrl} target="_blank" rel="noreferrer" className="inline-block mt-2 text-sm text-accent hover:underline">
                    Open in Google Maps
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-accent shrink-0" />
                <p className="text-gray-300">+91 98765 43210</p>
              </li>
            </ul>

            <div className="mt-8">
              <a 
                href={`https://wa.me/${whatsappNumber}`} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 bg-green-500 text-white px-6 py-3.5 rounded-lg font-bold hover:bg-green-600 transition-colors shadow-lg shadow-green-500/20"
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-6 h-6" />
                Message on WhatsApp
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Sri Kalaivani Hindi Tution Centre. All rights reserved.
          </p>
          <div className="text-gray-500 text-sm">
            Designed for Excellence
          </div>
        </div>
        
      </div>
    </footer>
  );
}
