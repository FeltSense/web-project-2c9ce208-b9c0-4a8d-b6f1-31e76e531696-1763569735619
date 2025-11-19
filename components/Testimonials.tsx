import React from 'react';
import Image from 'next/image';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Michael Richardson",
      role: "CEO, Richardson Industries",
      image: "https://i.pravatar.cc/150?img=12",
      quote: "Prestige Legal Partners provided exceptional guidance through our complex merger. Their attention to detail and strategic thinking saved us millions and ensured a seamless transition.",
      rating: 5
    },
    {
      id: 2,
      name: "Sarah Chen",
      role: "Founder, TechVenture Capital",
      image: "https://i.pravatar.cc/150?img=45",
      quote: "When facing a critical intellectual property dispute, their team's expertise and tenacity were unmatched. They not only won our case but protected our company's future.",
      rating: 5
    },
    {
      id: 3,
      name: "David Thompson",
      role: "Real Estate Developer",
      image: "https://i.pravatar.cc/150?img=33",
      quote: "Their corporate law expertise is second to none. Professional, responsive, and always three steps ahead. I wouldn't trust anyone else with my business affairs.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trusted by industry leaders and businesses nationwide
          </p>
        </div>

        {/* Carousel-Style Layout: Center card larger with bigger avatar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-7xl mx-auto">
          {/* Left Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 lg:transform lg:scale-95">
            <div className="flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="mb-6">
                <Image
                  src={testimonials[0].image}
                  alt={testimonials[0].name}
                  width={80}
                  height={80}
                  className="rounded-full border-4 border-gray-100"
                />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[0].rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-2xl">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 italic text-lg mb-6 leading-relaxed">
                "{testimonials[0].quote}"
              </p>

              {/* Name & Role */}
              <div>
                <h4 className="font-bold text-gray-900 text-xl mb-1">
                  {testimonials[0].name}
                </h4>
                <p className="text-gray-600 text-sm">
                  {testimonials[0].role}
                </p>
              </div>
            </div>
          </div>

          {/* Center Card - FEATURED (Larger) */}
          <div className="bg-white rounded-2xl shadow-xl p-10 hover:shadow-2xl transition-all duration-300 lg:transform lg:scale-105 border-2 border-gray-900">
            <div className="flex flex-col items-center text-center">
              {/* Avatar - BIGGER */}
              <div className="mb-8">
                <Image
                  src={testimonials[1].image}
                  alt={testimonials[1].name}
                  width={100}
                  height={100}
                  className="rounded-full border-4 border-gray-900"
                />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-8">
                {[...Array(testimonials[1].rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-3xl">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 italic text-xl mb-8 leading-relaxed">
                "{testimonials[1].quote}"
              </p>

              {/* Name & Role */}
              <div>
                <h4 className="font-bold text-gray-900 text-2xl mb-2">
                  {testimonials[1].name}
                </h4>
                <p className="text-gray-600 text-base">
                  {testimonials[1].role}
                </p>
              </div>
            </div>
          </div>

          {/* Right Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 lg:transform lg:scale-95">
            <div className="flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="mb-6">
                <Image
                  src={testimonials[2].image}
                  alt={testimonials[2].name}
                  width={80}
                  height={80}
                  className="rounded-full border-4 border-gray-100"
                />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[2].rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-2xl">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 italic text-lg mb-6 leading-relaxed">
                "{testimonials[2].quote}"
              </p>

              {/* Name & Role */}
              <div>
                <h4 className="font-bold text-gray-900 text-xl mb-1">
                  {testimonials[2].name}
                </h4>
                <p className="text-gray-600 text-sm">
                  {testimonials[2].role}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 text-lg mb-6">
            Join hundreds of satisfied clients who trust Prestige Legal Partners
          </p>
          <button className="bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-xl">
            Schedule a Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
