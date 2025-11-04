import React from 'react';

const FoundingStory: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-gray-dark">
          Our Founding Story
        </h2>
        <p className="mt-6 text-lg text-brand-gray">
          BeanHealth was born from a simple observation — CKD patients don’t fail because of treatment, but because of disconnected care. With a foundation in biotechnology and clinical insight, we’re building a platform where every report, reading, and recommendation is part of a continuous, intelligent care loop.
        </p>
      </div>
    </section>
  );
};

export default FoundingStory;