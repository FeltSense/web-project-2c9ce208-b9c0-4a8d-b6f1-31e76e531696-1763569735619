import React from 'react';
import { Scale, Briefcase, Home, Users, Globe, Lightbulb, Award, BookOpen, TrendingUp, Shield, FileText, Gavel } from 'lucide-react';

const Services = () => {
  const practiceAreas = [
    {
      title: "Corporate Law & M&A",
      description: "Strategic counsel for mergers, acquisitions, corporate governance, and complex business transactions. Our team has facilitated over $2B in successful deals.",
      icon: Briefcase,
      featured: true,
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
      stats: "150+ Transactions"
    },
    {
      title: "Complex Litigation",
      description: "Aggressive representation in high-stakes commercial disputes, class actions, and appellate matters with a 92% success rate.",
      icon: Gavel,
      featured: false,
      stats: "92% Win Rate"
    },
    {
      title: "Real Estate & Development",
      description: "Comprehensive legal services for commercial transactions, zoning, development projects, and property disputes.",
      icon: Home,
      featured: true,
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
      stats: "$500M+ Portfolio"
    },
    {
      title: "Intellectual Property",
      description: "Protection and enforcement of patents, trademarks, copyrights, and trade secrets for innovative companies.",
      icon: Lightbulb,
      featured: false,
      stats: "300+ Patents"
    },
    {
      title: "Immigration Law",
      description: "Expert guidance for employment-based visas, corporate relocations, and complex immigration matters.",
      icon: Globe,
      featured: false,
      stats: "1000+ Approvals"
    },
    {
      title: "Family Law",
      description: "Discreet, compassionate representation for high-net-worth divorces, custody disputes, and estate matters.",
      icon: Users,
      featured: false,
      stats: "Confidential"
    }
  ];

  const attorneys = [
    {
      name: "Michael J. Sterling",
      title: "Managing Partner, Corporate Law",
      credentials: "Harvard Law '98, Former SEC Attorney",
      barAdmissions: "NY, CA, DC",
      notableCase: "Led $450M tech acquisition for Fortune 500",
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&q=80"
    },
    {
      name: "Victoria Chen",
      title: "Senior Partner, Litigation",
      credentials: "Yale Law '02, DOJ Trial Attorney",
      barAdmissions: "NY, NJ, CT",
      notableCase: "Secured $87M verdict in securities fraud case",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"
    },
    {
      name: "David R. Patterson",
      title: "Partner, Real Estate",
      credentials: "Columbia Law '05, LEED Certified",
      barAdmissions: "NY, FL, TX",
      notableCase: "Negotiated landmark $200M development deal",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
    },
    {
      name: "Sarah L. Martinez",
      title: "Partner, Intellectual Property",
      credentials: "Stanford Law '07, Former Patent Examiner",
      barAdmissions: "CA, NY, USPTO",
      notableCase: "Defended $150M patent infringement claim",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&q=80"
    }
  ];

  const caseResults = [
    {
      category: "Corporate M&A",
      result: "$450M Technology Acquisition",
      description: "Successfully represented multinational corporation in complex cross-border acquisition.",
      year: "2024"
    },
    {
      category: "Commercial Litigation",
      result: "$87M Securities Verdict",
      description: "Secured substantial verdict for investors in federal securities fraud case.",
      year: "2023"
    },
    {
      category: "Real Estate",
      result: "$200M Development Agreement",
      description: "Negotiated landmark mixed-use development in Manhattan.",
      year: "2024"
    },
    {
      category: "IP Litigation",
      result: "Patent Defense Victory",
      description: "Defeated $150M patent infringement claim for tech client.",
      year: "2023"
    }
  ];

  const testimonials = [
    {
      quote: "Prestige Legal Partners delivered exceptional results in our $300M acquisition. Their strategic insight and attention to detail were invaluable.",
      client: "CEO, Tech Corporation",
      case: "Corporate M&A"
    },
    {
      quote: "The litigation team's aggressive yet sophisticated approach secured an outcome that exceeded our expectations. True legal excellence.",
      client: "CFO, Financial Services",
      case: "Commercial Litigation"
    },
    {
      quote: "Their real estate expertise saved us millions and accelerated our development timeline. Highly recommended for complex transactions.",
      client: "Principal, Development Firm",
      case: "Real Estate Law"
    }
  ];

  const blogPosts = [
    {
      title: "Navigating Corporate Compliance in 2024",
      category: "Corporate Law",
      excerpt: "Essential compliance strategies for public companies in evolving regulatory landscape.",
      readTime: "8 min read",
      date: "Mar 15, 2024"
    },
    {
      title: "IP Protection for Emerging Technologies",
      category: "Intellectual Property",
      excerpt: "How AI and blockchain innovators can safeguard their intellectual property rights.",
      readTime: "6 min read",
      date: "Mar 10, 2024"
    },
    {
      title: "Real Estate Investment Structures",
      category: "Real Estate",
      excerpt: "Tax-efficient strategies for commercial property acquisitions and development.",
      readTime: "10 min read",
      date: "Mar 5, 2024"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Practice Areas - Bento Grid Layout */}
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-50 px-4 py-2 rounded-full mb-4">
            <span className="text-blue-900 font-semibold text-sm tracking-wide uppercase">Practice Areas</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Comprehensive Legal Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sophisticated counsel across diverse practice areas, delivering strategic solutions for complex legal challenges
          </p>
        </div>

        {/* Bento Grid with Featured Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {practiceAreas.map((area, index) => {
            const Icon = area.icon;
            if (area.featured) {
              return (
                <div key={index} className="lg:col-span-2 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={area.image} 
                      alt={area.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="bg-blue-600 p-3 rounded-lg">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          {area.stats}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">{area.title}</h3>
                      <p className="text-gray-200 text-sm">{area.description}</p>
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 group">
                <div className="bg-blue-50 p-4 rounded-xl w-fit mb-6 group-hover:bg-blue-100 transition-colors">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">{area.title}</h3>
                  <span className="text-blue-600 text-sm font-semibold">{area.stats}</span>
                </div>
                <p className="text-gray-600 leading-relaxed">{area.description}</p>
              </div>
            );
          })}
        </div>

        {/* Attorney Profiles - Staggered Grid */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <div className="inline-block bg-blue-50 px-4 py-2 rounded-full mb-4">
              <span className="text-blue-900 font-semibold text-sm tracking-wide uppercase">Our Team</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Renowned Legal Professionals
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Elite attorneys with distinguished credentials and proven track records in high-stakes matters
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {attorneys.map((attorney, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={attorney.image} 
                    alt={attorney.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{attorney.name}</h3>
                  <p className="text-blue-600 font-semibold mb-4 text-sm">{attorney.title}</p>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-2">
                      <Award className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-600">{attorney.credentials}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Scale className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-600">Bar: {attorney.barAdmissions}</p>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1 font-semibold uppercase tracking-wide">Notable Case</p>
                    <p className="text-sm text-gray-700">{attorney.notableCase}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Case Results & Testimonials - Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
          {/* Case Results */}
          <div>
            <div className="mb-8">
              <div className="inline-block bg-blue-50 px-4 py-2 rounded-full mb-4">
                <span className="text-blue-900 font-semibold text-sm tracking-wide uppercase">Track Record</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                Proven Results
              </h2>
              <p className="text-lg text-gray-600">
                Representative matters demonstrating our commitment to excellence
              </p>
            </div>

            <div className="space-y-4">
              {caseResults.map((result, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border-l-4 border-blue-600">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-50 p-2 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                      </div>
                      <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{result.category}</span>
                    </div>
                    <span className="text-blue-600 text-sm font-bold">{result.year}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{result.result}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{result.description}</p>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500 italic">Past results do not guarantee future outcomes. Each case is unique.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Client Testimonials */}
          <div>
            <div className="mb-8">
              <div className="inline-block bg-blue-50 px-4 py-2 rounded-full mb-4">
                <span className="text-blue-900 font-semibold text-sm tracking-wide uppercase">Client Feedback</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                What Clients Say
              </h2>
              <p className="text-lg text-gray-600">
                Confidential testimonials from satisfied clients
              </p>
            </div>

            <div className="space-y-6">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="bg-blue-50 p-3 rounded-full flex-shrink-0">
                      <Shield className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-5 h-5 text-blue-600 fill-current" viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        ))}
                      </div>
                      <p className="text-gray-700 leading-relaxed mb-4 italic">"{testimonial.quote}"</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-gray-900">{testimonial.client}</p>
                          <p className="text-xs text-gray-500">{testimonial.case}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500">Client identity protected for confidentiality</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legal Resources Blog */}
        <div>
          <div className="text-center mb-12">
            <div className="inline-block bg-blue-50 px-4 py-2 rounded-full mb-4">
              <span className="text-blue-900 font-semibold text-sm tracking-wide uppercase">Resources</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Expert Legal Insights
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay informed with thought leadership and analysis from our attorneys
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 group cursor-pointer">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-50 p-3 rounded-lg group-hover:bg-blue-100 transition-colors">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-blue-600 text-sm font-semibold">{post.category}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-sm text-gray-500">{post.date}</span>
                  <span className="text-sm text-gray-500">{post.readTime}</span>
                </div>
                
                <div className="mt-6">
                  <button className="text-blue-600 font-semibold text-sm group-hover:gap-2 flex items-center gap-1 transition-all">
                    Read Article
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl inline-flex items-center gap-2">
              <FileText className="w-5 h-5" />
              View All Legal Resources
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-16 p-6 bg-gray-50 rounded-2xl border border-gray-200">
          <p className="text-xs text-gray-500 text-center leading-relaxed">
            <strong>Attorney Advertising.</strong> Prior results do not guarantee a similar outcome. The information on this website is for general information purposes only and does not constitute legal advice. Nothing on this site should be taken as creating an attorney-client relationship. Please contact us directly for a confidential consultation regarding your specific legal matter.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;