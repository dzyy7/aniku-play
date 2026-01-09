"use client";
import { ChevronLeft, ChevronRight, Play, Plus, Star } from "lucide-react";
import React, { useState, useEffect } from "react";

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      title: "Demon Slayer: Kimetsu no Yaiba",
      description:
        "Tanjiro Kamado bergabung dengan Demon Slayer Corps untuk menyelamatkan adiknya dan membalas dendam pada iblis yang membunuh keluarganya.",
      image:
        "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&h=600&fit=crop",
      rating: 4.8,
      year: 2024,
      season: "Season 4",
    },
    {
      title: "Jujutsu Kaisen",
      description:
        "Yuji Itadori terjun ke dunia kutukan dan sihir setelah menelan jari Sukuna untuk menyelamatkan teman-temannya.",
      image:
        "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1200&h=600&fit=crop",
      rating: 4.9,
      year: 2024,
      season: "Season 2",
    },
    {
      title: "Attack on Titan",
      description:
        "Manusia hidup di dalam tembok raksasa untuk melindungi diri dari Titan, makhluk pemakan manusia yang misterius.",
      image:
        "https://images.unsplash.com/photo-1601814933824-fd0b574dd592?w=1200&h=600&fit=crop",
      rating: 4.7,
      year: 2023,
      season: "Final Season",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  

  return (
    <div className="relative h-[600px] overflow-hidden">
      {banners.map((banner, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-bg-primary via-bg-primary/80 to-transparent z-10" />
          <img
            src={banner.image}
            alt={banner.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 z-20 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-xl">
                <div className="inline-block bg-primary text-text-primary text-sm px-3 py-1 rounded mb-4">
                  {banner.season}
                </div>
                <h1 className="text-5xl font-bold text-text-primary mb-4">
                  {banner.title}
                </h1>
                <p className="text-text-secondary text-lg mb-6 line-clamp-3">
                  {banner.description}
                </p>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    <Star
                      size={20}
                      className="text-yellow-400 fill-yellow-400"
                    />
                    <span className="text-text-primary font-semibold">
                      {banner.rating}
                    </span>
                  </div>
                  <span className="text-text-secondary">{banner.year}</span>
                </div>

                <div className="flex gap-4">
                  <button className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-text-primary px-6 py-3 rounded-lg font-semibold transition-colors">
                    <Play size={20} fill="white" />
                    Play Now
                  </button>
                  <button className="flex items-center gap-2 bg-bg-secondary hover:bg-bg-secondary/80 text-text-primary px-6 py-3 rounded-lg font-semibold transition-colors">
                    <Plus size={20} />
                    My List
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide ? "bg-primary w-8" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;
