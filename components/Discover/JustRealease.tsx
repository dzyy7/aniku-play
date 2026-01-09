"use client";

import { Play, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const JustRelease = () => {
  const releases = [
    { title: "The Apothecary Diaries", rating: 4.6, genre: "Mystery • Historical", episode: "EP 12", image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&h=400&fit=crop" },
    { title: "Mashle: Magic and Muscles", rating: 4.5, genre: "Comedy • Action", episode: "EP 8", image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=300&h=400&fit=crop" },
    { title: "Undead Unluck", rating: 4.4, genre: "Action • Supernatural", episode: "EP 10", image: "https://images.unsplash.com/photo-1601814933824-fd0b574dd592?w=300&h=400&fit=crop" },
    { title: "A Sign of Affection", rating: 4.7, genre: "Romance • Shoujo", episode: "EP 6", image: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=300&h=400&fit=crop" },
    { title: "Solo Leveling", rating: 4.9, genre: "Action • Fantasy", episode: "EP 5", image: "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=300&h=400&fit=crop" },
    { title: "Dungeon Meshi", rating: 4.6, genre: "Adventure • Comedy", episode: "EP 9", image: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=300&h=400&fit=crop" },
    { title: "More Anime", rating: 4.2, genre: "Fantasy", episode: "EP 1", image: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=300&h=400&fit=crop" }
  ];

  return (
    <section className="py-12 bg-bg-tertiary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-text-primary">Just Release</h2>
          
          <div className="flex gap-2">
            <button className="swiper-prev p-2 rounded-full bg-primary/20 hover:bg-primary text-text-primary transition-colors">
              <ChevronLeft size={24} />
            </button>
            <button className="swiper-next p-2 rounded-full bg-primary/20 hover:bg-primary text-text-primary transition-colors">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={20} 
          slidesPerView={2}
          navigation={{
            prevEl: ".swiper-prev",
            nextEl: ".swiper-next",
          }}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 }, // Tablet: 4 items
            1280: { slidesPerView: 5 }, // Large Desktop: 6 items
          }}
          className="mySwiper !pb-10" // Padding bottom optional jika ada shadow yang kepotong
        >
          {releases.map((anime, index) => (
            <SwiperSlide key={index}>
              {/* PERUBAHAN UTAMA DISINI: aspect-[2/3] menggantikan h-[380px] */}
              <div className="group cursor-pointer relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-gray-900">
                
                {/* Image */}
                <img 
                  src={anime.image} 
                  alt={anime.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />

                {/* Hover Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 bg-black/30">
                  <div className="bg-primary/90 rounded-full p-4 backdrop-blur-sm transform scale-0 group-hover:scale-100 transition-transform duration-300 shadow-xl">
                     <Play size={32} className="text-white ml-1" fill="white" />
                  </div>
                </div>

                {/* Episode Tag */}
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded z-10 border border-white/10 uppercase tracking-wider">
                  {anime.episode}
                </div>

                {/* Content Info */}
                <div className="absolute bottom-0 left-0 w-full p-4 z-10 flex flex-col justify-end">
                  <h3 className="text-white font-bold text-base leading-snug mb-2 line-clamp-2 drop-shadow-md group-hover:text-primary transition-colors">
                    {anime.title}
                  </h3>
                  
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 text-yellow-400">
                      <Star size={14} fill="currentColor" />
                      <span className="font-bold text-white">{anime.rating}</span>
                    </div>
                    <p className="text-gray-300 truncate max-w-[60%] text-right">
                      {anime.genre.split("•")[0].trim()} {/* Ambil genre pertama saja biar rapi */}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export { JustRelease };