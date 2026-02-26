import { about } from '../data/profile';

const About = () => {
  return (
    <section id="about" className="relative">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">Get to know me better</p>
          </div>

          {/* Content */}
          <div className="card p-8 md:p-12">
            <div className="space-y-6">
              {about.description.split('\n\n').map((paragraph, index) => (
                <p
                  key={index}
                  className="text-gray-300 text-lg leading-relaxed animate-fadeInUp"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Decorative element */}
            <div className="mt-12 pt-8 border-t border-gray-800">
              <div className="flex flex-wrap gap-4 justify-center">
                <div className="px-6 py-3 bg-indigo-500/10 rounded-full border border-indigo-500/20">
                  <span className="text-indigo-400 font-semibold">AML/KYC Expert</span>
                </div>
                <div className="px-6 py-3 bg-purple-500/10 rounded-full border border-purple-500/20">
                  <span className="text-purple-400 font-semibold">Compliance Professional</span>
                </div>
                <div className="px-6 py-3 bg-pink-500/10 rounded-full border border-pink-500/20">
                  <span className="text-pink-400 font-semibold">Quality Assurance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

// Made with Bob
