import React, { useContext } from "react";
import { ThemeContext } from "../themeProvider";
import { motion } from "framer-motion";

const Projects = () => {
  const theme = useContext(ThemeContext);
  const darkMode = theme.state.darkMode;

  const highlights = [
    {
      title: "Data Migration Project",
      desc: "Part of ANZ's biggest data migration project, migrating close to 2.3 decades of data from old KYC application to new Global application in 3 stages, complying with regulators without breaching customer data policy.",
      tags: ["Data Migration", "Compliance", "KYC"]
    },
    {
      title: "Process Automation",
      desc: "Supported Automation Function in ANZ which saved 2 FTE's, improving operational efficiency and reducing manual workload.",
      tags: ["Automation", "Process Improvement", "Efficiency"]
    },
    {
      title: "Cloud Platform Implementation",
      desc: "Supported Process Implementation in ANZ which helped process in migrating from traditional Excel tracking to Cloud platform, enhancing data management and accessibility.",
      tags: ["Cloud Migration", "Digital Transformation", "Process Optimization"]
    }
  ];

  return (
    <div
      id="projects"
      className={darkMode ? "bg-white text-black" : "bg-gray-900 text-white"}
    >
      <div className="max-w-7xl mx-auto x-4 sm:px-6 lg:px-8 px-4  pt-24 pb-12">
        <h2 className="text-5xl font-bold px-4 md:px-0 text-center">
          Projects & Highlights
        </h2>
        <h4 className="mt-16 text-3xl font-semibold text-blue-600">
          Key Achievements
        </h4>
        <div className="mt-8 flex justify-between items-stretch flex-wrap">
          {highlights.map((project, index) => (
            <motion.div
              key={index}
              initial={"hidden"}
              whileInView={"visible"}
              variants={{
                visible: { opacity: 1 },
                hidden: { opacity: 0 },
              }}
              className="max-w-xl bg-white rounded-lg border border-gray-200 shadow-lg dark:bg-gray-800 dark:border-gray-700 my-8"
            >
              <div className="p-5">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {project.title}
                </h5>
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-sm font-medium text-blue-600 bg-blue-100 rounded-full dark:bg-blue-900 dark:text-blue-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <h4 className="text-2xl font-semibold text-blue-600 mb-4">Additional Achievements</h4>
          <ul className={darkMode ? "text-gray-700 text-lg space-y-2" : "text-gray-300 text-lg space-y-2"}>
            <li>✓ Best Quality Certified Checker Award</li>
            <li>✓ Conducted KYC trainings for new joiners</li>
            <li>✓ Prepared SOPs and Training Documents</li>
            <li>✓ Multiple appreciation recognitions from Department Heads</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Projects;

// Made with Bob
