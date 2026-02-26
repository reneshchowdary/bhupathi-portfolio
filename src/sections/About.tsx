import { about } from '../data/profile';

const About = () => {
  return (
    <section id="about" className="bg-white">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title">About Me</h2>
          <h3 className="section-subtitle">{about.title}</h3>
          
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            {about.description.split('\n\n').map((paragraph, index) => (
              <p key={index} className="animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

// Made with Bob
