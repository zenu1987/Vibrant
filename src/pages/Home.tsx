import React from 'react';
import Hero from '../components/Hero';
import CategoryNav from '../components/CategoryNav';
import SeasonalEssentials from '../components/SeasonalEssentials';
import ValueFashion from '../components/ValueFashion';
import TrendingNow from '../components/TrendingNow';

const Home: React.FC = () => {
  return (
    <main className="pt-20">
      <Hero />
      <CategoryNav />
      <SeasonalEssentials />
      <ValueFashion />
      <TrendingNow />
    </main>
  );
};

export default Home;
