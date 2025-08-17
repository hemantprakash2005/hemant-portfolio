import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HomePageCard from '../components/HomePageCard';
import Background from '../components/Background';

const HomePage = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col relative overflow-hidden">

      {/* Live background at page level */}
      <Background className="-z-10 absolute inset-0" />

      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-gray-800 shadow-md">
        <Navbar />
      </header>

      {/* Decorative gradient blobs */}
      <div className="absolute top-28 -left-32 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-pulse -z-20"></div>
      <div className="absolute bottom-28 -right-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse -z-20"></div>

      {/* Main Section */}
      <main className="flex-grow px-6 py-32 flex flex-col items-center justify-center gap-12 relative z-10">
        
        {/* Card wrapper with glow effect */}
        <div className="relative z-20">
          {/* Soft glowing ring behind */}
          <div className="absolute -inset-4 bg-gradient-to-r from-green-500/20 via-transparent to-green-500/20 rounded-3xl blur-xl opacity-30"></div>

          {/* Home page card */}
          <div className="relative rounded-3xl shadow-2xl transition-transform duration-300 hover:scale-105 hover:shadow-green-500/20">
            <HomePageCard />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0f2e23] text-white relative z-10">
        <Footer />
      </footer>
    </div>
  );
};

export default HomePage;
