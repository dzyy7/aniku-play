"use client";
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Star, PlayCircle } from "lucide-react";

const CompletedAnime = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const movies = [
    {
      id: 1,
      title: "Top Gun: Maverick",
      rating: 9.6,
      genre: "Action",
      year: "2022",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=450&fit=crop",
    },
    {
      id: 2,
      title: "Spider-Man: ATSV",
      rating: 9.8,
      genre: "Animation",
      year: "2023",
      image:
        "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=800&h=450&fit=crop",
    },
    {
      id: 3,
      title: "Black Panther: WF",
      rating: 8.9,
      genre: "Action",
      year: "2022",
      image:
        "https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?w=800&h=450&fit=crop",
    },
    {
      id: 4,
      title: "The Batman",
      rating: 9.0,
      genre: "Crime",
      year: "2022",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800&h=450&fit=crop",
    },
    {
      id: 5,
      title: "Dune: Part Two",
      rating: 9.4,
      genre: "Sci-Fi",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=800&h=450&fit=crop",
    },
    {
      id: 6,
      title: "Dune: Part Two",
      rating: 9.4,
      genre: "Sci-Fi",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=800&h=450&fit=crop",
    },
    {
      id: 6,
      title: "Dune: Part Two",
      rating: 9.4,
      genre: "Sci-Fi",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=800&h=450&fit=crop",
    },
    {
      id: 6,
      title: "Dune: Part Two",
      rating: 9.4,
      genre: "Sci-Fi",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=800&h=450&fit=crop",
    },
  ];

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      // ADVISOR NOTE: Jangan pakai angka fix (500).
      // Gunakan clientWidth agar scroll sejauh lebar container yang terlihat.
      const { clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.75; // Scroll 75% dari lebar layar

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
    <section className="py-12 bg-bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Completed Anime</h2>
          <div className="flex gap-2">
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
              <ChevronLeft
                size={20}
                className="text-gray-400"
                onClick={() => scroll("left")}
              />
            </button>
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
              <ChevronRight
                size={20}
                className="text-white"
                onClick={() => scroll("right")}
              />
            </button>
          </div>
        </div>

        {/* ADVISOR NOTE: 
           'snap-x' dan 'snap-mandatory' di container, serta 'snap-start' di item
           adalah kunci agar scroll terasa "magnetik" dan tidak berhenti nanggung.
        */}
        <div className="relative group/slider">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {movies.map((movie) => (
              <div
                key={movie.id}
                className="shrink-0 snap-start w-[200px] md:w-[260px] cursor-pointer group/card"
              >
                {/* Image Container */}
                <div className="relative aspect-video rounded-xl overflow-hidden mb-3">
                  <div className="absolute inset-0 bg-black/20 group-hover/card:bg-black/40 transition-colors z-10" />

                  {/* Play Icon on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity z-20 scale-90 group-hover/card:scale-100 duration-300">
                    <PlayCircle
                      size={48}
                      className="fill-white/20 text-white backdrop-blur-sm rounded-full"
                    />
                  </div>

                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="w-full h-full object-cover transform group-hover/card:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="space-y-1">
                  <h3 className="font-bold text-lg leading-tight group-hover/card:text-green-400 transition-colors truncate">
                    {movie.title}
                  </h3>

                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>
                      {movie.year} • {movie.genre}
                    </span>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star size={14} fill="currentColor" />
                      <span className="font-bold text-white">{movie.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompletedAnime;
