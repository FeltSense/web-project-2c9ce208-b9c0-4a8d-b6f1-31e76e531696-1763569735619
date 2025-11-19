import React from 'react';
import { Scale, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scale className="h-6 w-6 text-yellow-500" />
              <span className="text-xl font-bold">Prestige Legal</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Excellence in legal representation. Trusted by clients nationwide for over 25 years.
            </p>
          </div>

          {/* Services Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="#corporate" className="text-gray-400 hover:text-white transition-colors">
                  Corporate Law
                </a>
              </li>
              <li>
                <a href="#litigation" className="text-gray-400 hover:text-white transition-colors">
                  Litigation
                </a>
              </li>
              <li>
                <a href="#intellectual" className="text-gray-400 hover:text-white transition-colors">
                  Intellectual Property
                </a>
              </li>
              <li>
                <a href="#estate" className="text-gray-400 hover:text-white transition-colors">
                  Estate Planning
                </a>
              </li>
              <li>
                <a href="#real-estate" className="text-gray-400 hover:text-white transition-colors">
                  Real Estate Law
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#attorneys" className="text-gray-400 hover:text-white transition-colors">
                  Our Attorneys
                </a>
              </li>
              <li>
                <a href="#blog" className="text-gray-400 hover:text-white transition-colors">
                  Legal Blog
                </a>
              </li>
              <li>
                <a href="#case-studies" className="text-gray-400 hover:text-white transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#faqs" className="text-gray-400 hover:text-white transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  123 Legal Boulevard<br />New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                <a href="tel:+12125551234" className="text-gray-400 hover:text-white transition-colors text-sm">
                  (212) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                <a href="mailto:info@prestigelegal.com" className="text-gray-400 hover:text-white transition-colors text-sm">
                  info@prestigelegal.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          © 2024 Prestige Legal Partners. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
