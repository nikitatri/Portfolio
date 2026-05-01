import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);

    setStatus("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-20 px-6 bg-gray-300">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-gray-800">
            Contact Me
          </h2>

          <p className="text-gray-700">
            Feel free to reach out for opportunities, collaborations or just a friendly hello 👋
          </p>

          {/* SOCIAL LINKS */}
          <div className="space-y-4">

            <a
              href="https://linkedin.com/in/nikita-tripathi-1a00711bb"
              target="_blank"
              className="flex items-center gap-3 text-gray-800 hover:text-blue-600 transition"
            >
              <FaLinkedin size={22} />
              LinkedIn
            </a>

            <a
              href="https://github.com/nikitatri"
              target="_blank"
              className="flex items-center gap-3 text-gray-800 hover:text-black transition"
            >
              <FaGithub size={22} />
              GitHub
            </a>

            <a
              href="mailto:nikita.trip.work@gmail.com"
              className="flex items-center gap-3 text-gray-800 hover:text-red-500 transition"
            >
              <FaEnvelope size={22} />
              Email
            </a>

          </div>
        </div>

        {/* RIGHT SIDE (FORM) */}
        <div className="w-full bg-gray-800 p-8 rounded-2xl shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full p-4 rounded-lg text-black bg-gray-300 border border-gray-700 focus:outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full p-4 rounded-lg text-black bg-gray-300 border border-gray-700 focus:outline-none"
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
              className="w-full p-4 rounded-lg text-black bg-gray-300 border border-gray-700 focus:outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full py-4 bg-gray-700 text-white rounded-lg hover:scale-105 transition"
            >
              Send Message
            </button>

          </form>

          {status && (
            <p className="text-green-400 mt-4 text-center">{status}</p>
          )}
        </div>

      </div>
    </section>
  );
};

export default Contact;