"use client";
import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";

const navItems = [
  { name: "Home", id: "home" },
  { name: "Why Choose Us?", id: "why" },
  { name: "Explore Menu", id: "menu" },
  { name: "Delivery", id: "delivery" },
];

const Section = ({ id, children, aosType = "fade-up" }) => (
  <section
    id={id}
    data-aos={aosType}
    className="py-20 px-4 sm:px-6 md:px-10 max-w-6xl mx-auto"
  >
    {children}
  </section>
);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-in-out", once: true });
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="font-sans bg-white text-gray-900 scroll-smooth">
      {/* ✅ Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-red-200 p-4 flex justify-between items-center">
        <h1
          onClick={() => scrollTo("home")}
          className="text-2xl font-extrabold text-red-600 cursor-pointer"
        >
          🍔 TastyBites
        </h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-gray-700 hover:text-red-600 transition font-medium"
            >
              {item.name}
            </button>
          ))}

          <Link
            to="/profile"
            className="text-gray-700 hover:text-red-600 transition font-medium"
          >
            Profile
          </Link>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`w-6 h-[2px] bg-red-600 transition ${
              menuOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          />
          <span
            className={`w-6 h-[2px] bg-red-600 transition ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-6 h-[2px] bg-red-600 transition ${
              menuOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          />
        </button>
      </header>

      {/* ✅ Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-red-200 text-center space-y-4 py-4"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="block w-full text-gray-700 hover:text-red-600 font-medium"
            >
              {item.name}
            </button>
          ))}

          <Link
            to="/profile"
            onClick={() => setMenuOpen(false)}
            className="block text-gray-700 hover:text-red-600 font-medium"
          >
            Profile
          </Link>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </motion.div>
      )}

      {/* ✅ Hero Section */}
      <Section id="home" aosType="fade-zoom-in">
        <div className="text-center">
          <motion.img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="Restaurant Hero"
            className="rounded-2xl shadow-xl mx-auto object-cover h-[300px] sm:h-[400px] md:h-[500px] w-full"
            whileHover={{ scale: 1.02 }}
          />
          <h2 className="text-4xl md:text-5xl font-extrabold mt-6 text-red-600">
            Welcome to TastyBites
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-3 text-base sm:text-lg">
            Experience culinary perfection — handcrafted dishes, cozy ambiance,
            and premium service.
          </p>
        </div>
      </Section>

      {/* ✅ Why Choose Us */}
      <Section id="why">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-red-600 mb-10">
          Why Choose <span className="text-gray-900">Us?</span>
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              title: "Fresh Ingredients",
              desc: "Locally sourced organic produce & meats.",
              icon: "🥬",
            },
            {
              title: "Expert Chefs",
              desc: "Every dish crafted with precision & passion.",
              icon: "👨‍🍳",
            },
            {
              title: "Lightning Fast Delivery",
              desc: "Your food hot and fresh, right on time.",
              icon: "⚡",
            },
            {
              title: "Secure Payments",
              desc: "We value your safety with trusted gateways.",
              icon: "💳",
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              className="p-6 bg-white rounded-2xl shadow-md border border-red-100 hover:shadow-red-300 transition"
              whileHover={{ scale: 1.05, rotate: 1 }}
              data-aos="flip-up"
              data-aos-delay={i * 100}
            >
              <div className="text-4xl mb-4">{card.icon}</div>
              <h3 className="text-xl font-semibold text-red-600 mb-2">
                {card.title}
              </h3>
              <p className="text-gray-700">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ✅ Menu Section */}
      <Section id="menu">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-red-600 mb-10">
          Explore Our Menu
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            {
              name: "Classic Burger",
              image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
              price: "$10",
            },
            {
              name: "Milk Shake",
              image: "https://images.unsplash.com/photo-1497534446932-c925b458314e",
              price: "$6",
            },
          ].map((dish, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="rounded-xl overflow-hidden border border-red-100 shadow-md"
              data-aos="zoom-in"
              data-aos-delay={i * 100}
            >
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold text-red-600">{dish.name}</h3>
                <p className="text-gray-800">{dish.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ✅ Delivery Section */}
      <Section id="delivery">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-red-600 mb-6">
          Fast Delivery & Secure Payment
        </h2>
        <p className="text-center text-gray-700 max-w-xl mx-auto mb-8">
          We deliver your favorite meals to your doorstep, quickly and safely.
        </p>
        <div className="flex justify-center flex-wrap gap-6">
          {[
            "https://img.icons8.com/fluency/96/bank-card-back-side.png",
            "https://img.icons8.com/fluency/96/mobile-payment.png",
            "https://img.icons8.com/fluency/96/cash.png",
          ].map((src, i) => (
            <motion.img
              key={i}
              src={src}
              alt="payment"
              className="h-20 w-20 object-contain"
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 200 }}
              data-aos="zoom-in"
            />
          ))}
        </div>
      </Section>

      <footer className="bg-red-600 text-white text-center py-6">
        <p>© 2025 TastyBites — Made with ❤️ by Shashank</p>
      </footer>
    </div>
  );
}
