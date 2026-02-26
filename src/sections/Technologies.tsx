import { technologies } from '../data/profile';

const Technologies = () => {
  return (
    <section id="technologies" className="relative bg-[#0a0a15]">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="section-title">Technologies & Tools</h2>
            <p className="section-subtitle">Tools and technologies I work with</p>
          </div>

          {/* Technologies Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {technologies.categories.map((category, index) => (
              <div
                key={index}
                className="card p-8 animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Category Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/50">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {category.name === 'Compliance Tools' && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    )}
                    {category.name === 'Technical Skills' && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    )}
                    {category.name === 'Regulatory Knowledge' && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    )}
                  </svg>
                </div>

                {/* Category Name */}
                <h3 className="text-2xl font-bold text-gray-100 mb-6">
                  {category.name}
                </h3>

                {/* Tools List */}
                <div className="flex flex-wrap gap-3">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="group relative"
                    >
                      <div className="px-4 py-2 bg-white/5 backdrop-blur-sm rounded-lg border border-gray-800 hover:border-indigo-500 hover:bg-white/10 transition-all duration-300 cursor-default">
                        <span className="text-gray-300 text-sm font-medium group-hover:text-indigo-400 transition-colors">
                          {item.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm">
              💡 This list is continuously updated as I learn and work with new technologies
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technologies;

// Made with Bob
