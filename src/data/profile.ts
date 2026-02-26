// Single source of truth for all portfolio content
// Edit this file to update your portfolio information

export const profile = {
  // Personal Information
  name: "Bhupathi Y",
  role: "AML/KYC Compliance Professional",
  email: "bhupathi.y@example.com", // TODO: Update with actual email from CV
  phone: "+91-XXXXXXXXXX", // TODO: Update with actual phone from CV
  location: "Hyderabad, India", // TODO: Update with actual location from CV
  
  // Hero Section
  hero: {
    greeting: "Hi, I am Bhupathi",
    role: "AML/KYC Compliance Professional",
    description: "Experienced compliance professional specializing in Anti-Money Laundering (AML), Know Your Customer (KYC), and regulatory compliance. Dedicated to ensuring financial integrity and regulatory adherence through meticulous transaction monitoring and risk assessment.",
  },

  // About Me Section
  about: {
    title: "A bit about me",
    description: `I am a dedicated compliance professional with extensive experience in AML/KYC operations, transaction monitoring, and regulatory compliance. My expertise lies in identifying suspicious activities, conducting thorough customer due diligence, and ensuring adherence to financial regulations.

I have a proven track record of implementing effective compliance frameworks, conducting risk assessments, and maintaining high standards of quality assurance. I am passionate about protecting financial institutions from financial crimes while ensuring seamless customer experiences.

Currently, I focus on enhancing compliance processes, reducing false positives, and contributing to a robust risk management culture.`,
  },

  // Technologies & Tools
  technologies: {
    categories: [
      {
        name: "Compliance Tools",
        items: [
          { name: "AML Software", icon: "🛡️" },
          { name: "KYC Platforms", icon: "✓" },
          { name: "Transaction Monitoring", icon: "📊" },
          { name: "Risk Assessment Tools", icon: "⚠️" },
        ],
      },
      {
        name: "Technical Skills",
        items: [
          { name: "Excel", icon: "📊" },
          { name: "SQL", icon: "🗄️" },
          { name: "Data Analysis", icon: "📈" },
          { name: "Reporting Tools", icon: "📋" },
        ],
      },
      {
        name: "Regulatory Knowledge",
        items: [
          { name: "AML Regulations", icon: "📜" },
          { name: "KYC Guidelines", icon: "📝" },
          { name: "FATF Standards", icon: "🌐" },
          { name: "Compliance Frameworks", icon: "⚖️" },
        ],
      },
    ],
  },

  // Services / What I Provide
  services: [
    {
      title: "AML/KYC Compliance",
      description: "Comprehensive Anti-Money Laundering and Know Your Customer compliance services including customer due diligence, enhanced due diligence, and ongoing monitoring to ensure regulatory adherence.",
      icon: "🛡️",
    },
    {
      title: "Transaction Monitoring",
      description: "Advanced transaction monitoring and analysis to identify suspicious activities, unusual patterns, and potential financial crimes. Expertise in reducing false positives while maintaining high detection rates.",
      icon: "📊",
    },
    {
      title: "Risk Assessment",
      description: "Thorough risk assessment and management services to evaluate customer risk profiles, transaction risks, and overall compliance risk exposure. Implementation of risk-based approaches to compliance.",
      icon: "⚠️",
    },
    {
      title: "Quality Assurance",
      description: "Comprehensive quality assurance programs to ensure accuracy and consistency in compliance operations. Regular audits, process reviews, and continuous improvement initiatives.",
      icon: "✓",
    },
    {
      title: "Regulatory Reporting",
      description: "Accurate and timely regulatory reporting including Suspicious Activity Reports (SARs), Currency Transaction Reports (CTRs), and other compliance-related documentation.",
      icon: "📋",
    },
    {
      title: "Process Improvement",
      description: "Identification and implementation of process improvements to enhance compliance efficiency, reduce operational costs, and improve overall effectiveness of compliance programs.",
      icon: "🔄",
    },
  ],

  // Projects / Case Studies
  // Note: Since CV may not have specific projects, these are placeholders
  projects: [
    {
      title: "AML Process Enhancement Initiative",
      description: "Led initiative to streamline AML processes, resulting in improved efficiency and reduced false positive rates. Implemented new monitoring rules and enhanced investigation procedures.",
      tags: ["AML", "Process Improvement", "Efficiency"],
      link: "#", // TODO: Add actual project link or remove
    },
    {
      title: "KYC Compliance Framework Implementation",
      description: "Developed and implemented comprehensive KYC compliance framework ensuring adherence to regulatory requirements. Conducted training sessions and created standard operating procedures.",
      tags: ["KYC", "Compliance", "Training"],
      link: "#", // TODO: Add actual project link or remove
    },
    {
      title: "Transaction Monitoring Optimization",
      description: "Optimized transaction monitoring system to improve detection capabilities while reducing false alerts. Collaborated with IT team to fine-tune monitoring rules and thresholds.",
      tags: ["Transaction Monitoring", "Optimization", "Risk Management"],
      link: "#", // TODO: Add actual project link or remove
    },
  ],

  // Social Links
  social: {
    linkedin: "https://linkedin.com/in/bhupathi-y", // TODO: Update with actual LinkedIn
    github: "", // Optional: Add if applicable
    twitter: "", // Optional: Add if applicable
    email: "mailto:bhupathi.y@example.com", // TODO: Update with actual email
  },

  // Resume
  resumeUrl: "/Bhupathi_Updated Resume.pdf",

  // Contact
  contact: {
    title: "Connect with me",
    description: "If you want to know more about me or my work, or if you would just like to say hello, send me a message. I'd love to hear from you.",
  },
};

// Export individual sections for easier imports
export const { name, role, email, phone, location, hero, about, technologies, services, projects, social, resumeUrl, contact } = profile;

// Made with Bob
