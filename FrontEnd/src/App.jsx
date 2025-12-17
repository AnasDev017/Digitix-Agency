import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  Palette,
  Megaphone,
  ShoppingBag,
  Camera,
  ArrowRight,
  Menu,
  X,
  Instagram,
  Linkedin,
  Twitter,
  Settings,
  Zap,
  Layers,
  Monitor,
  Feather,
  Video,
  Smartphone,
} from "lucide-react";

// --- MAIN APP COMPONENT containing all data and components ---
export default function App() {
  // --- DATA ---
  const services = [
    {
      id: 1,
      title: "Custom Website Building",
      description:
        "Creating high-speed, tailored digital platforms using modern technology like React and Next.js, built precisely for your needs.",
      icon: <Code size={32} />,
    },
    {
      id: 2,
      title: "Professional Brand Design",
      description:
        "Developing unique logos, full brand guidelines, and visual systems that help your company stand out in the market.",
      icon: <Palette size={32} />,
    },
    {
      id: 3,
      title: "Effective Growth Strategy",
      description:
        "Data-driven digital marketing and SEO strategies designed to increase your reach and deliver measurable returns.",
      icon: <Megaphone size={32} />,
    },
    {
      id: 4,
      title: "High-Performance E-Commerce",
      description:
        "Building custom Shopify and headless commerce solutions optimized to maximize your sales and customer experience.",
      icon: <ShoppingBag size={32} />,
    },
    {
      id: 5,
      title: "Quality Content Production",
      description:
        "Professional photography and video creation services, perfectly capturing your brand's story and message.",
      icon: <Camera size={32} />,
    },
    // NEW SERVICE ADDED
    {
      id: 6,
      title: "Mobile App Development",
      description:
        "Designing and building high-quality native and cross-platform mobile applications for iOS and Android.",
      icon: <Smartphone size={32} />,
    },
  ];

  const allProjects = [
    // Graphic Design (3 projects)
    {
      id: 4,
      category: "Graphic Design",
      title: "Brand Identity Redesign",
      image:
        "https://res.cloudinary.com/djsz4wyji/image/upload/v1765972488/IMG_1778_izurbl.jpg",
    },
    {
      id: 5,
      category: "Graphic Design",
      title: "Print Ad Campaign",
      image:
        "https://res.cloudinary.com/djsz4wyji/image/upload/v1765972504/IMG_1777_a6hlh3.jpg",
    },
    {
      id: 6,
      category: "Graphic Design",
      title: "Packaging Concepts",
      image:
        "https://res.cloudinary.com/djsz4wyji/image/upload/v1765972496/IMG_1775_zcea1h.jpg",
    },
    // Video Editing (3 projects) - UPDATED WITH VIDEO URLS
    {
      id: 7,
      category: "Video Editing",
      title: "Corporate Story Reel",
      video:
        "https://res.cloudinary.com/djsz4wyji/video/upload/v1765973806/WhatsApp_Video_2025-12-17_at_5.10.43_PM_zcef30.mp4", // New Video URL
      image:
        "https://images.unsplash.com/photo-1485846685360-fbcc08cfc14d?q=80&w=2070&auto=format&fit=crop", // Fallback image/placeholder
    },
    {
      id: 8,
      category: "Video Editing",
      title: "Product Showcase Video",
      video:
        "https://res.cloudinary.com/djsz4wyji/video/upload/v1765973829/WhatsApp_Video_2025-12-17_at_5.14.09_PM_kfiwau.mp4", // New Video URL
      image:
        "https://images.unsplash.com/photo-1517336714730-bc66046e729a?q=80&w=2070&auto=format&fit=crop", // Fallback image/placeholder
    },
    {
      id: 9,
      category: "Video Editing",
      title: "Social Media Series",
      video:
        "https://res.cloudinary.com/djsz4wyji/video/upload/v1765973645/WhatsApp_Video_2025-12-17_at_5.10.41_PM_b67uex.mp4", // New Video URL
      image:
        "https://images.unsplash.com/photo-1521737711883-93721752b115?q=80&w=2070&auto=format&fit=crop", // Fallback image/placeholder
    },
  ];

  const processSteps = [
    {
      number: 1,
      title: "Planning & Strategy",
      icon: <Settings />,
      description:
        "We carefully analyze your needs and market to build a clear, comprehensive digital plan before any work begins.",
    },
    {
      number: 2,
      title: "Design & Building",
      icon: <Code />,
      description:
        "Our expert designers and developers execute the plan with precise, high-quality attention to every detail.",
    },
    {
      number: 3,
      title: "Launch & Monitoring",
      icon: <Zap />,
      description:
        "A smooth, successful deployment, followed by continuous monitoring and adjustments for lasting success.",
    },
  ];

  // --- COMPONENTS DEFINED INSIDE APP ---

  const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    // Updated navItems to remove the "Web Dev" link
    const navItems = [
      { name: "Services", href: "#services" },
      { name: "Design", href: "#work-design" },
      { name: "Video", href: "#work-video" },
      { name: "Process", href: "#process" },
      { name: "About", href: "#about" },
      { name: "Contact", href: "#contact" },
    ];

    return (
      // Navbar with a fixed, semi-transparent black background
      <nav className="fixed w-full z-50 text-white top-0 px-6 py-4 flex justify-between items-center backdrop-blur-sm bg-black/90">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-black tracking-tighter"
        >
          DIGITIX.
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 lg:space-x-8 text-sm font-medium tracking-widest uppercase">
          {navItems.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="hover:text-gray-400 transition-colors cursor-pointer"
            >
              {item.name}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden z-[60] cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-0 left-0 w-full h-screen bg-black border-b border-gray-800 pt-20 px-6 pb-6 flex flex-col space-y-4 md:hidden z-50"
            >
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-xl font-semibold p-2 hover:bg-gray-900 transition-colors rounded-lg uppercase text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    );
  };

  const Hero = () => {
    return (
      <section className="h-screen flex flex-col justify-center items-center px-6 relative overflow-hidden bg-black text-white">
        <div className="absolute inset-0 bg-black" />

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl xs:text-6xl sm:text-7xl md:text-9xl font-extrabold tracking-tighter text-center z-10 leading-none"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400">
            DIGITAL
          </span>
          <br />
          EXCELLENCE.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-8 text-gray-500 text-center max-w-xs sm:max-w-md md:max-w-2xl z-10 text-lg sm:text-xl font-light tracking-wide"
        >
          We build bespoke websites, define powerful brands, and execute
          high-impact strategies for discerning clients worldwide.
        </motion.p>
      </section>
    );
  };

  const ProjectCategory = ({ categoryTitle, anchorId, icon: Icon }) => {
    const filteredProjects = allProjects.filter(
      (p) => p.category === categoryTitle
    );
    const featuredProject = filteredProjects[0];
    const otherProjects = filteredProjects.slice(1);

    // Determines if the content is a video
    const isVideoCategory = categoryTitle === "Video Editing";

    // Component to render the media (Image or Video)
    const MediaRenderer = ({ project, className, isFeatured = false }) => {
      // Use project.video if it exists and it's a video category, otherwise use project.image
      const mediaSource = isVideoCategory ? project.video : project.image;
      
      // If no media source is found, do not render this component
      if (!mediaSource) return null; 

      if (isVideoCategory && project.video) {
        return (
          <video
            src={project.video}
            alt={project.title}
            // Use project.image as a poster if available, or a dynamic placeholder
            poster={project.image || `https://placehold.co/${isFeatured ? '800x600' : '400x300'}/1f2937/ffffff?text=${encodeURIComponent(project.title.toUpperCase())}&font=inter`}
            loop
            muted
            autoPlay // Autoplay for subtle background movement
            playsInline
            className={`${className} object-cover w-full h-full grayscale-[50%] group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105`}
          >
             <source src={project.video} type="video/mp4" />
             Your browser does not support the video tag.
          </video>
        );
      } else {
        return (
          <img
            src={project.image}
            alt={project.title}
            className={`${className} object-cover w-full h-full grayscale-[50%] group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105`}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://placehold.co/${isFeatured ? '800x600' : '400x300'}/1f2937/ffffff?text=${encodeURIComponent(
                project.title.toUpperCase()
              )}&font=inter`;
            }}
          />
        );
      }
    };

    // Only render the section if there are projects in the category
    if (filteredProjects.length === 0) {
      return null;
    }

    return (
      <section
        id={anchorId}
        className="py-24 px-6 bg-black text-white border-t border-gray-900"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-12 border-b border-gray-800 pb-4 flex items-center justify-between"
          >
            <div>
              <h2 className="text-4xl font-black tracking-tighter flex items-center gap-3">
                <Icon className="text-gray-500" size={32} />
                {categoryTitle} Showcase
              </h2>
              <p className="text-xl font-light text-gray-500 mt-2">
                See our best work in {categoryTitle.toLowerCase()}.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Main featured project (larger, spans two columns) */}
            {featuredProject && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
                className="relative group overflow-hidden cursor-pointer rounded-xl shadow-2xl transition-all duration-300 md:col-span-2 aspect-[4/3] lg:aspect-[3/2]"
              >
                {/* Use MediaRenderer */}
                <MediaRenderer project={featuredProject} isFeatured={true} />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8">
                  <p className="text-sm tracking-widest uppercase text-gray-300 transition-transform duration-300 group-hover:-translate-y-1">
                    {featuredProject.category}
                  </p>
                  <h3 className="text-4xl font-black tracking-tighter text-white transition-transform duration-300 group-hover:-translate-y-1">
                    {featuredProject.title}
                  </h3>
                </div>
              </motion.div>
            )}

            {/* Remaining projects (standard size) */}
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
                className="relative group overflow-hidden cursor-pointer rounded-xl shadow-2xl transition-all duration-300 aspect-[4/3]"
              >
                {/* Use MediaRenderer */}
                <MediaRenderer project={project} isFeatured={false} />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6">
                  <p className="text-xs tracking-widest uppercase text-gray-300 transition-transform duration-300 group-hover:-translate-y-1">
                    {project.category}
                  </p>
                  <h3 className="text-2xl font-bold tracking-tighter text-white transition-transform duration-300 group-hover:-translate-y-1">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const AboutUs = () => {
    return (
      <section id="about" className="py-24 px-6 bg-neutral-950 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.5 }}
          >
            <p className="text-sm font-medium tracking-widest uppercase text-gray-500 mb-4 border-b border-gray-800 pb-2 inline-block">
              Our Ethos
            </p>
            <h2 className="text-5xl font-black tracking-tighter mb-8 leading-snug">
              Quality and Excellence in Every Project.
            </h2>
            <p className="text-gray-400 text-xl font-light leading-relaxed mb-6">
              DIGITIX is a dedicated team of expert engineers and designers. We
              focus on turning ambitious ideas into top-tier digital products,
              working closely with clients who value quality and precise
              execution in their online presence.
            </p>
            <p className="text-gray-500 text-lg leading-relaxed">
              We are committed to performance, clean design, and delivering
              projects that make a significant impact in competitive global
              markets.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true, amount: 0.5 }}
            className="relative p-12 bg-neutral-900 border border-gray-800 rounded-xl shadow-2xl"
          >
            <Layers size={40} className="text-gray-600 mb-4" />
            <h3 className="text-3xl font-bold mb-4">The DIGITIX Difference</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <ArrowRight
                  size={20}
                  className="text-gray-500 mt-1 mr-3 flex-shrink-0"
                />
                <span>
                  Bespoke solutions, never based on pre-made templates.
                </span>
              </li>
              <li className="flex items-start">
                <ArrowRight
                  size={20}
                  className="text-gray-500 mt-1 mr-3 flex-shrink-0"
                />
                <span>
                  Direct management from dedicated senior project leaders.
                </span>
              </li>
              <li className="flex items-start">
                <ArrowRight
                  size={20}
                  className="text-gray-500 mt-1 mr-3 flex-shrink-0"
                />
                <span>
                  A commitment to using the latest, most reliable technology.
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>
    );
  };

  const Process = () => {
    return (
      <section
        id="process"
        className="py-24 px-6 bg-neutral-950 text-white border-t border-gray-900"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.5 }}
            className="mb-16 text-center"
          >
            <h2 className="text-4xl font-black tracking-tighter mb-4">
              OUR SIMPLE, FOCUSED PROCESS
            </h2>
            <p className="text-xl font-light text-gray-500">
              The measured journey from concept to digital masterpiece.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true, amount: 0.5 }}
                className="text-center p-6 border-t border-gray-800 hover:border-white transition-colors duration-300"
              >
                <div className="flex justify-center mb-6">
                  <span className="text-5xl font-extrabold text-gray-700 leading-none">{`0${step.number}`}</span>
                </div>
                <div className="flex justify-center mb-4 text-gray-400">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 uppercase tracking-wider">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const Services = () => {
    return (
      <section
        id="services"
        className="py-24 px-6 bg-black text-white border-t border-gray-900"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.5 }}
            className="mb-16 border-b border-gray-800 pb-4"
          >
            <h2 className="text-4xl font-black tracking-tighter">
              THE CORE OFFERINGS
            </h2>
            <p className="text-xl font-light text-gray-500 mt-2">
              Where craftsmanship meets code.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.5 }}
                // Updated whileHover for a more professional look: subtle vertical lift and blue border highlight
                whileHover={{ y: -5, borderColor: "#3b82f6" }}
                className="p-8 border border-gray-800 transition-all duration-300 group rounded-xl bg-neutral-900 shadow-2xl hover:shadow-blue-500/20"
              >
                <div className="mb-6 text-gray-400 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                {/* Changed text-gray-500 to text-gray-400 for better contrast */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const Footer = () => {
    return (
      <footer
        id="contact"
        className="py-20 px-6 bg-black text-white border-t border-gray-800"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start">
          {/* Left Side: Brand and Mission */}
          <div className="mb-10 md:mb-0 md:w-1/3">
            {/* CHANGE 1: Changed text-blue-400 to text-white */}
            <h2 className="text-4xl font-black tracking-tighter mb-4 text-white">
              DIGITIX.
            </h2>
            <p className="text-gray-400 max-w-sm text-lg font-light">
              Elevating brands through modern technology and clean design for a
              competitive digital presence.
            </p>
          </div>

          {/* Right Side: Contact and Socials */}
          <div className="w-full md:w-2/3 md:text-right">
            {/* Adjusted heading size for better mobile scale */}
            <h3 className="text-xl md:text-2xl font-black mb-4 uppercase tracking-wider text-gray-300">
              Let's build something extraordinary.
            </h3>

            <a
              href="mailto:digitix.business@gmail.com"
              // CHANGE 2: Reduced mobile size from text-4xl to text-3xl, keeping sm:text-5xl for larger screens
              className="text-3xl sm:text-5xl font-extrabold hover:text-gray-400 transition-colors tracking-tighter block mt-4 mb-2"
            >
              digitix.business@gmail.com
            </a>

            <p className="text-gray-400 text-lg mb-6">+92 (313) 3510186</p>

            {/* Social Icons with white hover effect */}
            <div className="flex space-x-6 justify-start md:justify-end mb-10 border-t border-gray-800 pt-6">
              <a href="https://www.instagram.com/digitix_agency_official/reels" aria-label="Instagram">
                <Instagram
                  size={24}
                  className="cursor-pointer text-gray-400 hover:text-white transition-colors"
                />
              </a>
              <a href="#" aria-label="LinkedIn">
                <Linkedin
                  size={24}
                  className="cursor-pointer text-gray-400 hover:text-white transition-colors"
                />
              </a>
              <a href="#" aria-label="Twitter">
                <Twitter
                  size={24}
                  className="cursor-pointer text-gray-400 hover:text-white transition-colors"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-8 border-t border-gray-800 text-center text-gray-600 text-sm">
          &copy; {new Date().getFullYear()} Digitix Agency. All rights reserved.
          Built with React and Tailwind.
        </div>
      </footer>
    );
  };

  return (
    <div className="bg-black min-h-screen text-white scroll-smooth">
      <Navbar />
      <Hero />
      <Services />
      <Process />
      {/* Removed Web Development showcase section */}
      <ProjectCategory
        categoryTitle="Graphic Design"
        anchorId="work-design"
        icon={Feather}
      />
      <ProjectCategory
        categoryTitle="Video Editing"
        anchorId="work-video"
        icon={Video}
      />
      <AboutUs />
      <Footer />
    </div>
  );
}