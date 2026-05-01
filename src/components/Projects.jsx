const Projects = () => {
  const projects = [
    {
      title: "WanderLust",
      desc: "Full-stack travel listing platform with Mapbox, Cloudinary, authentication & REST APIs.",
      link: "https://wanderlust-a-travelling-webapp.onrender.com/listings",
      image: "/WanderLust.PNG",
    },
    {
      title: "SocietyHomeChef",
      desc: "Hyperlocal food ordering platform using React, JWT, MongoDB.",
      link: "https://society-homechef-1.onrender.com/",
      image: "/homeChef.PNG",
    },
    {
      title: "TradeX",
      desc: "Modern stock trading UI built using React and component-based architecture.",
      link: "https://tradex-nut4.onrender.com/",
      image: "/tradeX.PNG",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-gray-300">
      <h2 className="text-5xl font-bold text-center mb-10 text-gray-800">Projects</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-gray-900 rounded-xl overflow-hidden shadow hover:scale-105 transition duration-300"
          >
            {/* IMAGE */}
            <img
              src={p.image}
              alt={p.title}
              className="w-full h-48 object-cover"
            />

            {/* CONTENT */}
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
              <p className="text-gray-400 mb-4">{p.desc}</p>

              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                Live Demo →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;