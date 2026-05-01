import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  return (
    <section className="py-20 flex items-center px-6 md:px-16 bg-gray-300">
      <div className="flex py-33 flex-col md:flex-row items-center justify-between w-full gap-10">
        {/* LEFT */}
        <div className="flex-1 text-center md:text-left pl-4 md:pl-12">
          {/* TYPEWRITER TEXT */}
          <h1 className="text-4xl md:text-6xl text-gray-800 font-bold mb-4">
            <TypeAnimation
              sequence={[
                "Hi, I'm Nikita Tripathi",
                2000,
                "Full Stack Developer",
                2000,
                "MERN Stack Developer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </h1>

          <p className="text-gray-700 text-lg mb-6">
            Full Stack Developer | Software Developer
          </p>

          <div className="flex gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="/nikita.pdf"
              className="px-6 py-2 border rounded-lg bg-white text-black hover:bg-gray-800 hover:text-white transition"
            >
              Resume
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex-1 flex justify-center">
          <img
            src="/profile.jpeg"
            alt="Nikita"
            className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-2 border-gray-900 shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
