const Skills = () => {
  const skills = [
    "C++", "JavaScript", "Python", "SQL",
    "React", "Node.js", "Express", "MongoDB",
    "DSA", "DBMS", "Operating Systems", "Git"
  ];

  return (
    <section id="skills" className="py-20 bg-gray-300 overflow-hidden">
      <h2 className="text-5xl font-bold text-center mb-10 text-gray-800">
        Skills
      </h2>

      <div className="relative w-full overflow-hidden">
        <div className="flex gap-6 animate-scroll whitespace-nowrap">

          {/* Duplicate for infinite loop */}
          {[...skills, ...skills].map((skill, i) => (
            <span
              key={i}
              className="px-6 py-3 bg-gray-900 text-white rounded-full border border-gray-700"
            >
              {skill}
            </span>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;