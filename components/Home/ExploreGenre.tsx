// Explore Genre Component
const ExploreGenre = () => {
  const genres = [
    { name: "Action", image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=250&fit=crop" },
    { name: "Romance", image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&h=250&fit=crop" },
    { name: "Comedy", image: "https://images.unsplash.com/photo-1601814933824-fd0b574dd592?w=400&h=250&fit=crop" },
    { name: "Fantasy", image: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&h=250&fit=crop" },
    { name: "Sci-Fi", image: "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=400&h=250&fit=crop" },
    { name: "Horror", image: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400&h=250&fit=crop" },
    { name: "Sports", image: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=400&h=250&fit=crop" }
  ];

  return (
    <section className="py-12 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-text-primary mb-8">Explore by Genre</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {genres.map((genre, index) => (
            <div key={index} className="relative overflow-hidden rounded-lg h-32 cursor-pointer group">
              <img src={genre.image} alt={genre.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-center">
                <h3 className="text-text-primary text-2xl font-bold">{genre.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { ExploreGenre };