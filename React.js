import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let current = "home";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id");
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["home", "about", "projects", "contact"];

  return (
    <div className="font-[Poppins] text-gray-800 scroll-smooth">
      {/* Header */}
      <header className="bg-gradient-to-r from-lime-600 to-blue-600 text-white sticky top-0 z-50 shadow-md">
        <div className="container mx-auto flex justify-between items-center px-6 py-4">
          <div className="text-2xl font-bold">Rahul Ojha</div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6">
            {navItems.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`font-semibold transition-colors duration-300 ${activeSection===id ? "text-pink-400" : "hover:text-pink-400"}`}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </nav>

          {/* Mobile Nav Toggle */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-blue-700 px-6 py-4 space-y-4">
            {navItems.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`block font-semibold ${activeSection===id ? "text-pink-400" : "text-white hover:text-pink-400"}`}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="container mx-auto flex flex-col md:flex-row items-center justify-between py-20 px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }} 
          className="text-center md:text-left"
        >
          <h1 className="text-4xl font-bold mb-4">Hello, I'm <span className="text-pink-500">Rahul</span></h1>
          <p className="text-lg">Web Developer | UI/UX Designer | Programmer</p>
          <a href="#projects" className="inline-block mt-6 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg shadow-md">See My Work</a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          whileInView={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.8 }} 
          className="mt-8 md:mt-0"
        >
          <img src="img2.png.jpeg" alt="Profile" className="w-48 h-48 rounded-full mx-auto md:mx-0 shadow-lg" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-blue-600 mb-6">About Me</h2>
          <p className="max-w-2xl mx-auto mb-4">Hello! I'm a passionate web developer specializing in creating beautiful and functional websites. I enjoy coding and solving real-world problems through technology.</p>
          <p className="font-semibold">Skills: HTML, CSS, JavaScript, React, Node.js</p>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-blue-600 text-center mb-10">Projects</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: "Weather App", desc: "A web app providing real-time weather updates using APIs." },
              { title: "Portfolio Website", desc: "A clean and responsive portfolio website design." },
              { title: "Land Optimization", desc: "Optimized land usage using ML to recommend ideal business environments based on demographics and topography." }
            ].map((project, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="bg-white p-6 rounded-2xl shadow-lg text-center border"
              >
                <h3 className="text-xl font-bold text-blue-600 mb-2">{project.title}</h3>
                <p className="mb-4">{project.desc}</p>
                <a href="#" className="text-pink-500 font-semibold hover:underline">View Project</a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-blue-600 mb-6">Contact Me</h2>
          <p className="mb-8">If you'd like to work together or have any questions, feel free to reach out!</p>
          <form className="max-w-lg mx-auto space-y-4">
            <input type="text" placeholder="Your Name" required className="w-full p-3 border rounded-lg" />
            <input type="email" placeholder="Your Email" required className="w-full p-3 border rounded-lg" />
            <textarea placeholder="Your Message" required className="w-full p-3 border rounded-lg h-32"></textarea>
            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 text-center">
        <p>&copy; 2025 Rahul Ojha. All rights reserved.</p>
      </footer>
    </div>
  );
}
