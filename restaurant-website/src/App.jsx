import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const navItems = [
  { name: "Home", id: "home" },
  { name: "Why Choose Us?", id: "why" },
  { name: "Explore Menu", id: "menu" },
  { name: "Delivery & Payment", id: "delivery" },
  { name: "Follow Us", id: "follow" }
];

const Section = ({ id, children, sectionRefs }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    sectionRefs.current[id] = ref;
  }, [id, sectionRefs]);

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.2 }}
      className="py-20 px-6 max-w-5xl mx-auto"
    >
      {children}
    </motion.section>
  );
};

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const sectionRefs = useRef({});

  const dishes = [
    { name: "Classic Burger", image: "https://images.unsplash.com/photo-1550547660-d9450f859349", price: "$10" },
    { name: "Milk Shakes", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e", price: "$6" }
  ];

  const handleScroll = () => {
    const scrollY = window.scrollY;
    let currentSection = "home";

    Object.entries(sectionRefs.current).forEach(([id, ref]) => {
      const offsetTop = ref.current?.offsetTop || 0;
      if (scrollY >= offsetTop - 200) {
        currentSection = id;
      }
    });

    setActiveSection(currentSection);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="font-sans bg-white text-gray-800">
      <header className="sticky top-0 z-50 bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-red-600">TastyBites</h1>
        <nav className="space-x-4">
          {navItems.map((item, i) => (
            <button
              key={i}
              onClick={() => scrollTo(item.id)}
              className={`font-medium ${
                activeSection === item.id ? "text-red-600" : "text-gray-700 hover:text-red-500"
              }`}
            >
              {item.name}
            </button>
          ))}
        </nav>
      </header>

      <Section id="home" sectionRefs={sectionRefs}>
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
          alt="Restaurant Hero"
          className="rounded-xl mx-auto shadow-lg object-cover h-[500px] w-full"
        />
        <h2 className="text-4xl font-bold mt-6 text-center">Welcome to TastyBites</h2>
        <p className="text-gray-600 max-w-xl mx-auto text-center mt-2">
          Experience the best of cuisine with handpicked dishes, cozy ambiance, and premium service.
        </p>
      </Section>

      <Section id="why" sectionRefs={sectionRefs}>
        <h2 className="text-3xl font-semibold mb-4 text-center">Why Choose Us?</h2>
        <ul className="list-disc pl-8 space-y-2 text-gray-700">
          <li>Fresh, locally-sourced ingredients</li>
          <li>Skilled chefs crafting innovative dishes</li>
          <li>Cozy and family-friendly ambiance</li>
          <li>Fast delivery and secure payments</li>
        </ul>
      </Section>

      <Section id="menu" sectionRefs={sectionRefs}>
        <h2 className="text-3xl font-semibold text-center mb-6">Explore Menu</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {dishes.map((dish, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="rounded-xl overflow-hidden shadow-lg"
            >
              <img src={dish.image} alt={dish.name} className="w-full h-60 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold">{dish.name}</h3>
                <p className="text-red-600 font-semibold">{dish.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="delivery" sectionRefs={sectionRefs}>
        <h2 className="text-3xl font-semibold mb-4 text-center">Delivery & Payment</h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto">
          We offer fast and reliable delivery to your doorstep. Payments accepted via online banking, UPI, or cash on delivery.
        </p>
        <div className="flex justify-center gap-6 mt-6">
          {[ 
            { src: "https://img.icons8.com/fluency/96/bank-card-back-side.png", alt: "Online Banking" },
            { src: "https://img.icons8.com/fluency/96/mobile-payment.png", alt: "UPI" },
            { src: "https://img.icons8.com/fluency/96/cash.png", alt: "Cash on Delivery" }
          ].map((icon, i) => (
            <motion.img
              key={i}
              src={icon.src}
              alt={icon.alt}
              className="h-20 cursor-pointer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              transition={{ type: "spring", stiffness: 200 }}
            />
          ))}
        </div>
      </Section>

      <Section id="follow" sectionRefs={sectionRefs}>
        <h2 className="text-3xl font-semibold text-center mb-4">Follow Us</h2>
        <p className="text-gray-600 text-center">Stay connected through our social media channels for the latest updates and offers.</p>
        <div className="flex justify-center gap-6 mt-4">
          <a href="#" className="text-blue-500 hover:underline">Instagram</a>
          <a href="#" className="text-blue-600 hover:underline">Facebook</a>
          <a href="#" className="text-blue-400 hover:underline">Twitter</a>
        </div>
      </Section>

      <footer className="text-center text-sm text-gray-500 py-10">© 2025 TastyBites. All rights reserved.</footer>
    </div>
  );
}
