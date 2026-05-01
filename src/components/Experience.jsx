const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6 bg-gray-300">
      <h2 className="text-5xl font-bold text-center mb-10 text-gray-800">
        Experience
      </h2>

      <div className="max-w-3xl mx-auto space-y-6">

        <div className="bg-gray-900 p-6 rounded-xl text-white
                        transition duration-300 ease-in-out
                        hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
          
          <h3 className="text-xl font-semibold mb-2">
            Research Intern – IIT BHU
          </h3>

          <p className="text-gray-400">
            Worked on deep learning model for cattle muzzle identification using image classification techniques.
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl text-white
                        transition duration-300 ease-in-out
                        hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
          
          <h3 className="text-xl font-semibold mb-2">
            Summer Trainee – BSNL
          </h3>

          <p className="text-gray-400">
            Gained hands-on experience in mobile communication technologies including GPRS, EDGE, and 3G.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Experience;