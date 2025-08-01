import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-10">
        {/* Card Section */}
        <div className="bg-white rounded-2xl shadow-lg flex flex-col md:flex-row items-center p-6 gap-6">
          {/* Image */}
          <img
            src="https://via.placeholder.com/300x200"
            alt="Portfolio Preview"
            className="w-full md:w-1/2 rounded-lg object-cover"
          />

          {/* Text Content */}
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">Hi, I'm Hemant 👋</h2>
            <p className="text-gray-700 text-lg">
              Welcome to my portfolio! I’m a passionate developer and student with skills in C++, Java, and web technologies.
              Browse through my projects, experience, and academic background.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Home;
