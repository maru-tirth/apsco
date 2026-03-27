import React from 'react';

const reasons = [
  {
    title: 'Two Decades of Expertise',
    description: 'Over 20 years of hands-on experience in mechanical engineering and industrial services across refineries and petrochemical plants.',
  },
  {
    title: 'Skilled & Certified Workforce',
    description: 'Our team of engineers, supervisors, and technicians are highly trained and certified for hazardous and high-pressure environments.',
  },
  {
    title: 'End-to-End Project Management',
    description: 'We handle every phase — planning, fabrication, erection, testing, and commissioning — under one roof for seamless execution.',
  },
  {
    title: 'Safety-First Culture',
    description: 'Rigorous HSE standards, regular safety training, and zero-compromise policies ensure safe operations at every job site.',
  },
  {
    title: 'Fast Turnaround Capability',
    description: 'Our experienced shutdown teams and resource availability enable aggressive timelines without compromising quality.',
  },
  {
    title: 'Trusted by Major Refineries',
    description: 'Long-standing relationships with leading refineries and petrochemical companies in Mumbai and across Maharashtra.',
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: text */}
          <div className="lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              <div className="w-8 h-0.5 bg-primary" />
              Why APSCO
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-6">
              Why Choose<br />
              <span className="text-primary">APSCO Industries?</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              When you choose APSCO, you get more than a contractor — you get a partner committed to the success and safety of your industrial operations.
            </p>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 btn-primary"
            >
              Start a Project
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Right: reasons */}
          <div className="space-y-4">
            {reasons.map((reason, idx) => (
              <div
                key={reason.title}
                className="flex gap-4 p-5 rounded-xl border border-gray-100 hover:border-primary/30 hover:bg-primary-50 transition-all duration-200 group"
              >
                <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-200">
                  <svg className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-200" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{reason.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
