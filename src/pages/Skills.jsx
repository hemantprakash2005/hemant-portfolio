import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Skills = () => {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold mb-4">Skills</h2>
        <p className="text-gray-700">Your skills will be listed here.</p>
      </main>
      <Footer />
    </>
  );
};

export default Skills;
