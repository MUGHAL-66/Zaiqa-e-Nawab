import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#111111] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white mb-4">
              Zaiqa-e-<span className="text-[#F5F5DC]">Nawab</span>
            </h3>
            <p className="text-[#E5E7EB] mb-6 max-w-md">
              Experience the finest flavors of traditional and modern cuisine in an elegant atmosphere. 
              Where culinary artistry meets luxury dining.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-white hover:text-[#F5F5DC] transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="text-white hover:text-[#F5F5DC] transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="text-white hover:text-[#F5F5DC] transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[#F5F5DC] mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-[#FFD54F]" />
                <span className="text-[#E5E7EB]">123 Luxury Street, Downtown City</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#FFD54F]" />
                <span className="text-[#E5E7EB]">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#FFD54F]" />
                <span className="text-[#E5E7EB]">info@zaiqaenawab.com</span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-[#F5F5DC] mb-4">Opening Hours</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-[#FFD54F]" />
                <div className="text-[#E5E7EB]">
                  <div>Mon - Thu: 5:00 PM - 11:00 PM</div>
                  <div>Fri - Sat: 5:00 PM - 12:00 AM</div>
                  <div>Sunday: 4:00 PM - 10:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-[#E5E7EB]">
            © 2025 Zaiqa-e-Nawab. All rights reserved. | Crafted with passion for culinary excellence.
          </p>
        </div>
      </div>
    </footer>
  );
}