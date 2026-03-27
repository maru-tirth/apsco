import React from 'react';

const stats = [
  { value: '20+', label: 'Years in Business' },
  { value: '500+', label: 'Projects Completed' },
  { value: '100+', label: 'Clients Served' },
  { value: '60+', label: 'Skilled Team Members' },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              <div className="w-8 h-0.5 bg-primary" />
              About APSCO Industries
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-6">
              Engineering Excellence,<br />
              <span className="text-primary">Delivered On-Site</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              APSCO Industries is a leading engineering and contracting firm headquartered in Chembur, Mumbai. We specialize in mechanical engineering services for refineries, petrochemical plants, and heavy industrial facilities across India.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Operating as a partnership-based organization, APSCO brings together seasoned engineers and skilled technicians to deliver end-to-end industrial solutions — from initial fabrication to complete plant turnaround services. Our commitment is to precision, safety, and on-time delivery.
            </p>

            <div className="flex flex-wrap gap-3">
              {['ISO Compliant', 'Safety First', 'On-Time Delivery', 'Turnkey Solutions'].map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1.5 bg-primary-light text-primary text-sm font-medium px-4 py-1.5 rounded-full">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100 hover:border-primary/30 hover:shadow-md transition-all duration-300"
              >
                <div className="text-5xl font-black text-primary mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
