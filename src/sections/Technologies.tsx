import { technologies } from '../data/profile';

const Technologies = () => {
  return (
    <section id="technologies" className="bg-gray-50">
      <div className="container">
        <h2 className="section-title">Technologies and Tools</h2>
        <p className="text-center text-gray-600 text-lg mb-12 max-w-3xl mx-auto">
          Using a combination of industry-standard tools and best practices, I ensure
          comprehensive compliance and risk management across all operations.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.categories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="card p-6 animate-fadeInUp"
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
                {category.name}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {category.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-300"
                  >
                    <span className="text-3xl mb-2">{item.icon}</span>
                    <span className="text-sm text-gray-700 text-center font-medium">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Note about updating technologies */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm italic">
            * Technologies and tools list can be customized based on your specific experience
          </p>
        </div>
      </div>
    </section>
  );
};

export default Technologies;

// Made with Bob
