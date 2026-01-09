"use client";
import { ChevronLeft, ChevronRight, Star, Film } from "lucide-react"; // Tambah icon Film
import React from "react";

const PopularWeek = () => {
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  // Data dummy disesuaikan sedikit biar mirip struktur referensi
  const popularAnime = [
    {
      rank: 1,
      title: "The Last of Us", // Contoh sesuai gambar
      rating: 4.3,
      genre: "Horror • Thriller",
      pg: "PG-13",
      type: "Movie",
      image:
        "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=300&h=450&fit=crop",
    },
    {
      rank: 2,
      title: "Guardians of Galaxy 3",
      rating: 4.9,
      genre: "Superhero • Action",
      pg: "PG-13",
      type: "Movie",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=300&h=450&fit=crop",
    },
    {
      rank: 3,
      title: "The Flash",
      rating: 3.7,
      genre: "Comedy • Action",
      pg: "PG-13",
      type: "Movie",
      image:
        "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=300&h=450&fit=crop",
    },
    {
      rank: 4,
      title: "Oppenheimer",
      rating: 4.4,
      genre: "Drama • History",
      pg: "R",
      type: "Movie",
      image:
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=450&fit=crop",
    },
    {
      rank: 5,
      title: "One Piece",
      rating: 4.9,
      genre: "Adventure • Comedy",
      pg: "TV-14",
      type: "Anime",
      image:
        "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=300&h=450&fit=crop",
    },
  ];

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 500;
      const newScrollLeft =
        direction === "left"
          ? scrollContainerRef.current.scrollLeft - scrollAmount
          : scrollContainerRef.current.scrollLeft + scrollAmount;

      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    // Pastikan parent background gelap agar teks putih terlihat (bg-black / bg-gray-900)
    <section className="py-12 --bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-8 pl-2">Popular of the week</h2>

        <div className="relative group/section">
          {/* Tombol Navigasi Kiri */}
          <button
            onClick={() => scroll("left")}
            className="hidden md:flex absolute -left-8 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/80 p-2 rounded-full border border-white/10 opacity-0 group-hover/section:opacity-100 transition-all -translate-x-4"
          >
            <ChevronLeft className="text-white" size={24} />
          </button>

          {/* Tombol Navigasi Kanan */}
          <button
            onClick={() => scroll("right")}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/80 p-2 rounded-full border border-white/10 opacity-0 group-hover/section:opacity-100 transition-all translate-x-4"
          >
            <ChevronRight className="text-white" size={24} />
          </button>

          {/* Container Scroll */}
          <div
            ref={scrollContainerRef}
            className="overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            <div className="flex gap-8 pb-4">
              {popularAnime.map((item) => (
                // ITEM CARD WRAPPER
                <div
                  key={item.rank}
                  className="flex items-center gap-5 min-w-[380px] group cursor-pointer"
                >
                  {/* 1. RANK NUMBER (Angka Besar di Kiri) */}
                  <div className="text-7xl font-bold text-white tracking-tighter w-12 text-center">
                    {item.rank}
                  </div>

                  {/* Wrapper Gambar + Info */}
                  <div className="flex items-start gap-4">
                    {/* 2. POSTER IMAGE */}
                    <div className="relative shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-[110px] h-[160px] rounded-xl object-cover shadow-lg group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* 3. DETAILS INFO (Sebelah Kanan Poster) */}
                    <div className="flex flex-col pt-2">
                      {/* Badge PG-13 */}
                      <div className="mb-2">
                        <span className="border border-gray-600 text-gray-400 text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
                          {item.pg}
                        </span>
                      </div>

                      {/* Judul */}
                      <h3 className="text-white font-bold text-lg leading-tight mb-2 group-hover:text-yellow-400 transition-colors">
                        {item.title}
                      </h3>

                      {/* Genre + Icon */}
                      <div className="flex items-center text-gray-500 text-xs mb-3 gap-2">
                        <Film size={12} />
                        <span>{item.genre}</span>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-3 text-sm">
                        <div className="flex items-center gap-1 text-yellow-400">
                          <Star size={14} fill="currentColor" />
                          <span className="font-bold">{item.rating}</span>
                        </div>
                        <span className="text-gray-600">|</span>
                        <span className="text-gray-400 text-xs">
                          {item.type}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularWeek;
