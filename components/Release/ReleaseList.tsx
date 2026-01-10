import React from "react";

// --- Interface Definisi (Tidak Berubah) ---
interface ReleaseItem {
  title: string;
  subtitle: string;
  image: string;
}
interface Schedule {
  [key: string]: ReleaseItem[];
}

// --- Data Dummy (Tidak Berubah, diringkas untuk contoh) ---
const releaseSchedule: Schedule = {
  MONDAY: [
    {
      title: "Weak Hero S1",
      subtitle: "Season 1 Episode3: Part One",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=100&h=150&fit=crop",
    },
    {
      title: "Satan's Slaves 2",
      subtitle: "Paramount Pictures",
      image:
        "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=100&h=150&fit=crop",
    },
    {
      title: "Enola Holmes 2",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=100&h=150&fit=crop",
    },
    {
      title: "Weak Hero S1",
      subtitle: "Season 1 Episode4: Part One",
      image:
        "https://images.unsplash.com/photo-1596727147705-062608c02052?w=100&h=150&fit=crop",
    },
  ],
  TUESDAY: [
    {
      title: "Smile",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=100&h=150&fit=crop",
    },
    {
      title: "Enola Holmes 2",
      subtitle: "Season 1 Episode2 : The eye of the world",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=100&h=150&fit=crop",
    },
    {
      title: "Weak Hero S1",
      subtitle: "Season 1 Episode5: Part One",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=100&h=150&fit=crop",
    },
    {
      title: "Weak Hero S1",
      subtitle: "Season 1 Episode6: Part One",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=100&h=150&fit=crop",
    },
    {
      title: "Weak Hero S1",
      subtitle: "Season 1 Episode6: Part One",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=100&h=150&fit=crop",
    },
    {
      title: "Weak Hero S1",
      subtitle: "Season 1 Episode6: Part One",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=100&h=150&fit=crop",
    },
  ],
  WEDNESDAY: [
    {
      title: "Weak Hero S1",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=100&h=150&fit=crop",
    },
    {
      title: "Enola Holmes 2",
      subtitle: "Season 1 Episode8 : The eye of the world",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=100&h=150&fit=crop",
    },
    {
      title: "OBI-WAN Kenobi",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=100&h=150&fit=crop",
    },
    {
      title: "Weak Hero S1",
      subtitle: "Season 1 Episode2: Part One",
      image:
        "https://images.unsplash.com/photo-1596727147705-062608c02052?w=100&h=150&fit=crop",
    },
  ],
  THURSDAY: [
    {
      title: "Weak Hero S1",
      subtitle: "Season 1 Episode3: Part One",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=100&h=150&fit=crop",
    },
    {
      title: "Satan's Slaves 2",
      subtitle: "Paramount Pictures",
      image:
        "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=100&h=150&fit=crop",
    },
    {
      title: "Enola Holmes 2",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=100&h=150&fit=crop",
    },
    {
      title: "OBI-WAN Kenobi",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1596727147705-062608c02052?w=100&h=150&fit=crop",
    },
  ],
  FRIDAY: [
    {
      title: "Man of Toronto",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=100&h=150&fit=crop",
    },
    {
      title: "Wheel of time",
      subtitle: "Season 1 Episode8 : The eye of the world",
      image:
        "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=100&h=150&fit=crop",
    },
    {
      title: "1899",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=100&h=150&fit=crop",
    },
    {
      title: "OBI-WAN Kenobi",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1596727147705-062608c02052?w=100&h=150&fit=crop",
    },
  ],
  SATURDAY: [
    {
      title: "Man of Toronto",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=100&h=150&fit=crop",
    },
    {
      title: "Wheel of time",
      subtitle: "Season 1 Episode8 : The eye of the world",
      image:
        "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=100&h=150&fit=crop",
    },
    {
      title: "1899",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=100&h=150&fit=crop",
    },
    {
      title: "OBI-WAN Kenobi",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1596727147705-062608c02052?w=100&h=150&fit=crop",
    },
  ],
  SUNDAY: [
    {
      title: "Man of Toronto",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=100&h=150&fit=crop",
    },
    {
      title: "Wheel of time",
      subtitle: "Season 1 Episode8 : The eye of the world",
      image:
        "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=100&h=150&fit=crop",
    },
    {
      title: "1899",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=100&h=150&fit=crop",
    },
    {
      title: "OBI-WAN Kenobi",
      subtitle: "Season 1 Episode1: Part One",
      image:
        "https://images.unsplash.com/photo-1596727147705-062608c02052?w=100&h=150&fit=crop",
    },
  ],
  // ... tambahkan hari lain jika perlu untuk testing
};

const ReleaseList = () => {
  return (
    // Menggunakan bg-background agar menyatu dengan gradien banner.
    // z-index 20 agar berada di atas ujung pudar banner jika ada overlap.
    <section className="pb-24 bg-background min-h-screen text-text-primary relative z-20">
      <div className="max-w-7xl mx-auto px-6 pt-10">
        {/* Header Section (UPCOMING RELEASE / Dropdowns) - Opsional, ditambahkan biar mirip ref */}
        <div className="flex justify-between items-center mb-16 border-b border-white/10 pb-6">
          <h3 className="text-2xl font-black uppercase tracking-widest">
            Upcoming Release
          </h3>
          {/* Contoh dropdown statis biar mirip ref */}
          
        </div>

        {Object.entries(releaseSchedule).map(([day, items]) => {
          const leftCol = items.slice(0, 5);
          const rightCol = items.slice(5);

          // Jika tidak ada item di kolom kanan, kolom kiri bisa melebar penuh
          const singleColumnLayout = rightCol.length === 0;

          return (
            <div key={day} className="mb-20">
              {/* Hari (e.g., AUGUST di ref, atau MONDAY di data kamu) */}
              <h2 className="text-3xl font-black mb-10 uppercase tracking-wider text-white">
                {day}
              </h2>

              <div
                className={`grid ${
                  singleColumnLayout
                    ? "grid-cols-1"
                    : "grid-cols-1 lg:grid-cols-2"
                } gap-x-24 gap-y-6`}
              >
                {/* KOLOM KIRI */}
                <div className="flex flex-col gap-6">
                  {leftCol.map((item, idx) => (
                    <CardItem key={idx} item={item} index={idx + 1} />
                  ))}
                </div>

                {/* KOLOM KANAN (Hanya render jika ada datanya) */}
                {!singleColumnLayout && (
                  <div className="flex flex-col gap-6">
                    {rightCol.map((item, idx) => (
                      <CardItem key={idx} item={item} index={idx + 6} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

// --- Sub-Komponen CardItem (Diperbarui Stylingnya) ---
interface CardItemProps {
  item: ReleaseItem;
  index: number;
}

const CardItem = ({ item, index }: CardItemProps) => (
  // Padding diperbesar, border bawah ditambahkan di container utama
  <div className="flex items-center gap-6 py-5 border-b border-white/10 group cursor-pointer hover:bg-white/5 transition-all px-3 rounded-xl">
    {/* Penomoran: Diubah menjadi lingkaran transparan dengan border putih tebal (mirip ref) */}
    <div className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center text-white font-black text-2xl border-[3px] border-white/30 group-hover:border-accent group-hover:text-accent transition-all duration-300">
      {String(index).padStart(2, "0")}
    </div>

    {/* Foto Thumbnail: Ukuran sedikit disesuaikan */}
    <div className="flex-shrink-0 overflow-hidden rounded-lg shadow-lg">
      <img
        src={item.image}
        alt={item.title}
        className="w-[75px] h-[110px] object-cover group-hover:scale-110 group-hover:brightness-110 transition-all duration-500"
      />
    </div>

    {/* Detail Teks */}
    <div className="flex-1 min-w-0 flex flex-col justify-center h-full space-y-1">
      {/* Judul: Font lebih besar dan tebal */}
      <h4 className="font-black text-2xl truncate group-hover:text-accent transition-colors">
        {item.title}
      </h4>
      {/* Subtitle: Warna abu-abu */}
      <p className="text-text-secondary text-base truncate font-medium">
        {item.subtitle}
      </p>
    </div>
  </div>
);

export default ReleaseList;
