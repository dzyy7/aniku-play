import React from "react";

const ReleaseBanner = () => {
  // Gambar dummy untuk grid background
  const bgImages = [
    "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1000",
    "https://i.pinimg.com/1200x/3a/7a/8c/3a7a8cb29509c88993c4415828253506.jpg",
    "https://i.pinimg.com/736x/28/86/e7/2886e7f2e3273105a2091f3f343c3f8c.jpg",
    "https://i.pinimg.com/736x/45/24/18/4524186b78c0727d60bec5fd0c309ebb.jpg",
    "https://i.pinimg.com/736x/ba/88/8a/ba888af25f69c11dd737784d15bd8aee.jpg",
    "https://images.unsplash.com/photo-1596727147705-062608c02052?q=80&w=1000",
    "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1000",
    "https://images.unsplash.com/photo-1616530940355-351fabd9524b?q=80&w=1000",
  ];

  return (
    // Tinggi ditingkatkan sedikit agar lebih megah
    <div className="relative w-full h-[70vh] min-h-[600px] max-h-[800px] overflow-hidden">
      {/* 1. Background Image Grid */}
      <div className="absolute inset-0 z-0">
        <div className="grid grid-cols-4 h-full w-full opacity-30 grayscale">
          {bgImages.map((src, index) => (
            <img key={index} src={src} className="w-full h-full object-cover" alt="background movie cover" />
          ))}
        </div>
      </div>

      {/* 2. Overlay Gradien untuk Blending (KUNCI UTAMA) */}
      {/* Gradien dari hitam pekat di atas, ke warna background di bawah */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/70 via-background/60 to-background" />

      {/* 3. Konten Teks */}
      {/* Menggunakan justify-end dan pb-32 untuk menaruh teks di bagian bawah banner */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-6 flex flex-col justify-end pb-32 items-start">
        {/* Judul Utama - Font diperbesar dan dipertebal */}
        <h1 className="text-5xl md:text-7xl font-black text-white leading-none uppercase tracking-tight drop-shadow-2xl">
          Schedule Release All <br />
          <span className="text-white">Movie Around The World</span>
        </h1>
        <p className="mt-6 text-text-secondary text-lg md:text-xl max-w-2xl font-medium drop-shadow-md">
          Get up to date to movie schedule release all around the world
        </p>
      </div>
    </div>
  );
};

export default ReleaseBanner;