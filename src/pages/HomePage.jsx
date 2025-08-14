import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HomePageCard from '../components/HomePageCard';

const HomePage = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      
      {/* Navbar */}
      <header className="bg-gray-800 shadow-md z-10">
        <Navbar />
      </header>

      {/* Main Section */}
      <main className="flex-grow px-4 py-16 flex flex-col items-center justify-center gap-12">
        <HomePageCard />
      </main>

      {/* Footer */}
      <footer className="bg-[#0f2e23] text-white">
        <Footer />
      </footer>
    </div>
  );
};

export default HomePage;
