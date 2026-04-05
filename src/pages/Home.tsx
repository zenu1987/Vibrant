import React from 'react';
import HomeSection from '../components/HomeSection';
import { useAppContext } from '../lib/AppContext';

const Home: React.FC = () => {
  const { t } = useAppContext();
  const sections = [
    {
      title: <>{t('Regal', 'الزمرد')} <br /><span className="text-primary italic">{t('Emerald', 'الملكي')}</span></>,
      subtitle: t("Luxury redefined in timeless elegance", "تعريف جديد للفخامة بأناقة خالدة"),
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZXyIpHTNzUZ5BtbkiFzlHjZd0ehGqEFW77S2H087ClAvqubDEfNY7f2B387eU7Y9TKdOnl9STJYYQWViaHfILoQi1ceyWWLChg0XO63UV2Kf1M46Rvh6cqcD5BCSfjMpI_pfjK-_c2IBNi5HVeFFd-3mlly8czac1bS5ESP62Lx9x8LV0iYOy6gXb-r77Fg3IuUw2wwYh9fRu46hkK7pKCU-U5x5YsJEs5q7rn_cNAgdgu4traWJ5lOTOTU31G9LX0ISAQ4OFJqc",
      imageAlt: "Stunning model in a deep emerald green flowing silk dress",
      buttonText: t("Shop Collection", "تسوق المجموعة"),
      buttonLink: "/collection",
      bgColor: "bg-surface-container-low",
      isHero: true,
      buttonVariant: 'primary' as const,
    },
    {
      title: t("Fresh Florals", "الزهور المنعشة"),
      subtitle: t("Breezy styles for everyday grace", "تصاميم مريحة لأناقة يومية"),
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQRCgMll01qiDRX0kyn4wQiCuQRS1cvQWvUCVDlPuD7BxuD4YdpyZTzLtaOeBJnFAaBfO69WczPDLykIsbn9OWIfrRRZEsJDgDJgT-yfUi61KpsukjZcWxW1bGdsKJPYJiJvZ6g6Xzze7jXmW-0bS6D0OB5-pUo4K5tpC5xpJF1Hsw8lWbhh0yfOIs61n-9Pp6aYSuNmpuo9P2qGrgldQ1cwgr3p52q--BIee2ubV4TqFSRRMaL8Ye2X_DSZkTbCr7F1LrR-fD3uY",
      imageAlt: "Pakistani female model wearing pastel floral lawn dress",
      buttonText: t("Explore Dresses", "استكشف الفساتين"),
      buttonLink: "/collection/floral-collection",
      bgColor: "bg-white",
      buttonVariant: 'black' as const,
      overlay: 'bg-white/10'
    },
    {
      title: t("Modern Pret", "ملابس جاهزة عصرية"),
      subtitle: t("Effortless fashion for every day", "موضة سهلة لكل يوم"),
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA464ar4FNSsN0ZsdSCY753b3F8SrDBNlBgEAJ3YA24v7dZwxrSDQTZORSYwdjhLWIied2vWc3f6v87-7gqbV6rBoMKuNtoQpWNam0bfddOvAa14m51PynxbTwvUMuoDXGlWE73FNCdAlZF_0cQnAK-zyeNESjCtHzswY9WpyLJkV4ZtM8MCwNVJKKKCdK_zwLTwCJbQ-s0LzAmgnqTmIx3TrzNjCoYLPqrnxsKISyPMWAv7B7lVngI4-_9HQ5VL3ZqelTendkmCvs",
      imageAlt: "Pakistani female model in bright yellow pret outfit",
      buttonText: t("Shop Now", "تسوق الآن"),
      buttonLink: "/collection/modern-pret",
      bgColor: "bg-surface-container-low",
      buttonVariant: 'primary' as const,
    },
    {
      title: t("Eid Luxe", "عيد لوكس"),
      subtitle: t("Celebrate in refined sophistication", "احتفل برقي وفخامة"),
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuChLiZ-RrTbbkmGQqnq6tY91lowCrwcux5jEs_v7_jNoCqTBZ8Eon5OHAMgzNo0-qE8TTQERn4Nl7sLt9F0KJeVFsrM0_3dSySwujofUCLL7AcfOxGbE6_cJ8NvEIJpHrr05bAIrQFSjv1xnjRn02EPtJIMLz33oosuxEwmFHVCyd6Bi9pnuF2GiZK9dGy14iGJCHqPzxr4ERnJEDM9HwlxtVCFIE2o29xyvluvMIbrc4dHN9ZhMC8N9vXx-1hB___chcEZ0Fbkh00",
      imageAlt: "Pakistani female model wearing embroidered Eid luxury outfit",
      buttonText: t("View Collection", "عرض المجموعة"),
      buttonLink: "/collection/eid-luxe",
      bgColor: "bg-[#f8f5f2]",
      buttonVariant: 'outline' as const,
      overlay: 'bg-[#c0a080]/5'
    }
  ];

  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
      {sections.map((section, idx) => (
        <HomeSection key={idx} {...section} />
      ))}

      {/* Contextual FAB */}
      <button className="fixed bottom-32 right-12 w-10 h-10 bg-primary text-on-primary shadow-2xl flex items-center justify-center z-40 md:flex hidden hover:scale-105 transition-transform active:scale-90">
        <span className="material-symbols-outlined text-lg">chat</span>
      </button>
    </div>
  );
};

export default Home;
