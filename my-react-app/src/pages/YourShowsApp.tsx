import { Search, Grid3X3 } from "lucide-react";

export default function YourShowsApp() {
  const artists = [
    {
      name: "Ada Ehi",
      image: "/images/profile20.jpeg",
    },
    {
      name: "Pelumi Deborah",
      image: "/images/profile22.jpeg",
    },
    {
      name: "Dunsin Oyekan",
      image: "/images/profile21.jpeg",
    },
    {
      name: "Ebuka Songs",
      image: "/images/profile19.jpeg",
    },
  ];

  const recents = [
    {
      title: "Joy in my account",
      artist: "@lawrenceoyor",
      image: "/images/profile23.jpg",
    },
    {
      title: "Birth of revival",
      artist: "@dunsinoyekan",
      image: "/images/profile24.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-[#ffffff] max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-12">
        <div className="w-12 h-12 bg-[#28cd56] rounded-xl flex items-center justify-center">
          <Grid3X3 className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-medium text-[#1a1b23]">Your shows</h1>
        <button className="bg-transparent border-none text-[#585858] rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#f3f3f3]">
          <Search className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center px-4 mt-8 mb-8">
        <div className="flex space-x-8">
          <button className="text-[#9a9a9a] font-medium">ALL</button>
          <button className="text-[#28cd56] font-medium border-b-2 border-[#28cd56] pb-2">SONGS</button>
          <button className="text-[#9a9a9a] font-medium">PRAYER</button>
          <button className="text-[#9a9a9a] font-medium">SERMON</button>
          <button className="text-[#9a9a9a] font-medium">DEVOTION</button>
        </div>
      </div>

      {/* Artists Section */}
      <div className="px-4 mb-8">
        <h2 className="text-lg font-medium text-[#1a1b23] mb-6">Artists you like</h2>
        <div className="bg-[#fcfdff] rounded-2xl p-6">
          <div className="grid grid-cols-2 gap-8">
            {artists.map((artist, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="relative">
                  <img
                    src={artist.image || "/placeholder.svg"}
                    alt={artist.name}
                    width={80}
                    height={80}
                    className="rounded-full object-cover"
                  />
                  <div className="absolute inset-0 rounded-full border-4 border-[#28cd56] pointer-events-none"></div>
                </div>
                <p className="text-[#1a1b23] font-medium mt-3 text-center">{artist.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recents Section */}
      <div className="px-4">
        <h2 className="text-lg font-medium text-[#1a1b23] mb-6">Recents</h2>
        <div className="bg-[#fcfdff] rounded-2xl p-6">
          <div className="grid grid-cols-2 gap-8">
            {recents.map((item, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="relative">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    width={80}
                    height={80}
                    className="rounded-full object-cover"
                  />
                  <div className="absolute inset-0 rounded-full border-4 border-[#28cd56] pointer-events-none"></div>
                </div>
                <div className="mt-3 text-center">
                  <p className="text-[#1a1b23] font-medium text-sm">{item.title}</p>
                  <p className="text-[#9a9a9a] text-sm mt-1">{item.artist}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
