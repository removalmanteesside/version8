import React, { useState } from "react";
import { HashRouter as Router, Routes, Route, Link } from "react-router-dom";

const Layout = ({ children }) => (
  <div className="bg-white text-green-700 min-h-screen font-sans">
    <header className="p-4 shadow-md flex justify-between items-center">
      <div className="flex items-center gap-3">
        <img src="/logo.png" alt="logo" className="w-10 h-10 object-contain" />
        <h1 className="text-2xl font-bold">Removal Man Teesside</h1>
      </div>

      <nav className="flex gap-4 text-sm flex-wrap">
        <Link to="/">Home</Link>
        <Link to="/man-van">Man & Van</Link>
        <Link to="/removals">Removals</Link>
        <Link to="/waste">Waste</Link>
        <Link to="/handyman">Handyman</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/faqs">FAQs</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <a href="https://wa.me/447349508296" className="bg-green-600 text-white px-4 py-2 rounded-2xl shadow-lg">
        WhatsApp
      </a>
    </header>

    <main className="p-6">{children}</main>

    <footer className="p-4 text-center text-sm">
      © {new Date().getFullYear()} Removal Man Teesside
    </footer>
  </div>
);

const Home = () => (
  <Layout>
    <h2 className="text-3xl font-bold mb-4">Removals Middlesbrough & Teesside</h2>
    <p className="mb-6">Man & Van • House Moves • Waste Collection • Handyman Services</p>

    <div className="bg-green-50 p-6 rounded-2xl shadow-md max-w-lg">
      <h3 className="text-xl font-semibold mb-3">Get a Free Quote</h3>
      <form action="https://formspree.io/f/yourformid" method="POST" className="grid gap-3">
        <input name="name" required placeholder="Name" className="border p-2" />
        <input name="phone" required placeholder="Phone" className="border p-2" />
        <input name="service" placeholder="Service Needed" className="border p-2" />
        <textarea name="details" placeholder="Job details" className="border p-2" />
        <button className="bg-green-600 text-white p-2 rounded">Send Quote Request</button>
      </form>
    </div>

    <h3 className="text-xl font-semibold mt-10">Google Reviews</h3>
    <iframe src="https://www.google.com/maps?q=Removal+Man+Teesside&output=embed" width="100%" height="300"></iframe>
  </Layout>
);

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
}
