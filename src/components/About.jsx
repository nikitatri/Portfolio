const About = () => {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-gray-300"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">

        {/* RIGHT SIDE (HEADING) */}
        <div className="flex-1 order-1 md:order-2 md:text-right pr-0 md:pr-40">
          <h2 className="text-5xl font-bold text-gray-800 text-center md:text-right">
            About Me
          </h2>
        </div>

        {/* LEFT SIDE (TEXT WITH BORDER) */}
        <div className="flex-1 order-2 md:order-1">
          
          <div className="bg-gray-800 backdrop-blur-md border border-gray-400 rounded-xl p-6 md:p-8   transition duration-300 ease-in-out
                        hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
            
            <p className="text-white text-lg leading-relaxed text-center md:text-left">
              I am a full-stack web developer with hands-on experience in
              frontend technologies and backend technologies. I hold a
              Gold badge in C++ on HackerRank and have solved over 300+ problems on
              LeetCode, demonstrating strong problem-solving skills and a solid grasp
              of data structures and algorithms. I am passionate about building
              scalable, user-friendly applications and am actively seeking software
              development opportunities where I can contribute meaningfully while
              continuing to grow my technical expertise.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;