"use client";

import { Check, Crown, Shield, Zap, Sparkles, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const handleCheckout = () => {
    window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00';
  };

  const features = [
    { icon: Crown, text: "Premium Legal Website Design" },
    { icon: Shield, text: "Mobile-Responsive Layout" },
    { icon: Zap, text: "Lightning-Fast Performance" },
    { icon: Sparkles, text: "Professional Contact Forms" },
    { icon: Check, text: "SEO-Optimized Structure" },
    { icon: Check, text: "Practice Area Showcases" },
    { icon: Check, text: "Attorney Profile Sections" },
    { icon: Check, text: "Client Testimonial Display" },
    { icon: Check, text: "Google Maps Integration" },
    { icon: Check, text: "Social Media Links" },
    { icon: Check, text: "Easy Content Updates" },
    { icon: Check, text: "Lifetime Access & Support" },
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-900 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-gray-50 px-4 py-2 rounded-full mb-6 border border-blue-100">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-gray-700">Limited Time Offer</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Professional Legal Website
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to establish a commanding online presence for your law firm
          </p>
        </div>

        {/* Main Pricing Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Best Value Badge */}
            <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-20">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-full shadow-lg flex items-center gap-2">
                <Crown className="w-4 h-4" />
                <span className="font-bold text-sm">BEST VALUE</span>
              </div>
            </div>

            {/* Pricing Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-gray-100 relative overflow-hidden">
              {/* Decorative Corner Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-50 to-transparent rounded-bl-full opacity-50"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-gray-50 to-transparent rounded-tr-full opacity-50"></div>

              <div className="relative z-10">
                {/* Price Section */}
                <div className="text-center mb-10 pb-10 border-b-2 border-gray-100">
                  <div className="mb-4">
                    <span className="text-gray-500 text-xl line-through">$299</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 mb-6">
                    <span className="text-2xl font-bold text-gray-900">$</span>
                    <span className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent">
                      29
                    </span>
                  </div>
                  <p className="text-lg text-gray-600 font-medium">One-time payment • Lifetime access</p>
                  <p className="text-sm text-gray-500 mt-2">No monthly fees • No hidden costs</p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 mb-10">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div key={index} className="flex items-start gap-3 group">
                        <div className="bg-blue-50 p-2 rounded-lg group-hover:bg-blue-100 transition-colors flex-shrink-0">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <span className="text-gray-700 font-medium">{feature.text}</span>
                      </div>
                    );
                  })}
                </div>

                {/* CTA Button */}
                <button
                  onClick={handleCheckout}
                  className="w-full bg-gradient-to-r from-gray-900 to-blue-900 text-white text-xl font-bold py-6 rounded-2xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 group hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Shield className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                  <span>Get Your Website - $29</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Trust Badges */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-blue-600" />
                    <span>Instant Access</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Crown className="w-4 h-4 text-gray-700" />
                    <span>Premium Quality</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Value Proposition */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 text-lg">
              Join <span className="font-bold text-gray-900">500+ law firms</span> who trust us with their online presence
            </p>
            <div className="flex items-center justify-center gap-1 mt-4">
              {[...Array(5)].map((_, i) => (
                <Sparkles key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              ))}
              <span className="ml-2 text-gray-700 font-semibold">4.9/5 from 200+ reviews</span>
            </div>
          </div>
        </div>

        {/* FAQ Quick Note */}
        <div className="mt-16 max-w-3xl mx-auto bg-gradient-to-r from-blue-50 to-gray-50 rounded-2xl p-8 border border-blue-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">What Happens After Purchase?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                <span className="text-blue-600 font-bold text-xl">1</span>
              </div>
              <p className="text-gray-700 font-medium">Complete secure checkout via Stripe</p>
            </div>
            <div className="text-center">
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                <span className="text-blue-600 font-bold text-xl">2</span>
              </div>
              <p className="text-gray-700 font-medium">Receive instant access to your website files</p>
            </div>
            <div className="text-center">
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                <span className="text-blue-600 font-bold text-xl">3</span>
              </div>
              <p className="text-gray-700 font-medium">Launch your professional site in minutes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
