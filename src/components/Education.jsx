const Education = () => {
  const education = [
    {
      degree: "M.Tech in Computer Science & Engineering",
      college: "MMMUT, Gorakhpur",
      year: "2025 – Present",
      score: "GPA: 8.06",
    },
    {
      degree: "B.E. in Electronics & Communication",
      college: "Punjab University",
      year: "2020 – 2024",
      score: "GPA: 7.33",
    },
    {
      degree: "Higher Secondary Education",
      college: "Prakash Genius English Public School",
      year: "2018 – 2019",
      score: "GPA: 7.67",
    },
    {
      degree: "High School",
      college: "Prakash Genius English Public School",
      year: "2017 – 2018",
      score: "GPA: 10",
    },
  ];

  return (
    <section id="education" className="py-20 px-6 bg-gray-300">
      <h2 className="text-5xl font-bold text-center mb-12 text-gray-800">
        Education
      </h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {education.map((edu, i) => (
          <div
            key={i}
            className="bg-gray-900 p-6 rounded-xl shadow hover:scale-105 transition duration-300"
          >
            {/* Degree */}
            <h3 className="text-xl font-semibold text-white mb-1">
              {edu.degree}
            </h3>

            {/* College */}
            <p className="text-gray-400">{edu.college}</p>

            {/* Year + GPA */}
            <div className="flex justify-between items-center mt-4 text-sm text-gray-400">
              <span>{edu.year}</span>
              <span>{edu.score}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;