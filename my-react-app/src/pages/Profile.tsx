import { ArrowLeft, Heart, MessageSquare, Search } from "lucide-react";
import { Link } from "react-router-dom";
import TabBar from "../components/TabBar"; // Added import for TabBar

export default function ProfilePage() {
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-[#eaeaea]">
        <Link to={"/timeline"}>
          <div className="rounded-lg shadow-lg bg-white w-10 h-10 flex items-center justify-center">
            <ArrowLeft className="h-5 w-5 text-black" />
          </div>
        </Link>
        <h1 className="text-2xl font-semibold text-[#1a1b23]">Profile</h1>
        <div className="flex items-center gap-4">
          <button>
            <Heart className="w-6 h-6 text-[#626262]" />
          </button>
          <button>
            <Search className="w-6 h-6 text-[#626262]" />
          </button>
        </div>
      </header>

      {/* Profile Info */}
      <div className="flex flex-col items-center pt-8 pb-4">
        <div className="relative mb-4">
          <div className="absolute inset-0 rounded-full border-4 border-[#0f9804]"></div>
          <img
            src="/images/image_1.jpg"
            alt="Profile picture"
            width={120}
            height={120}
            className="rounded-full w-[100px] h-[100px] object-cover"
          />
        </div>
        <h2 className="text-2xl font-bold text-[#1a1b23] mb-1">Obaloluwa Adeyeye</h2>
        <p className="text-[#919191] mb-6">@Obaloluwaadeyeye</p>

        {/* Social Links */}
        <div className="flex gap-4 mb-6">
          {[1, 2, 3, 4].map((i) => (
            <button key={i} className="w-10 h-10 bg-[#eeeeee] rounded-full"></button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 w-full px-8 mb-8">
          <button className="flex-1 flex items-center justify-center gap-2 py-3 px-4 border border-[#eaeaea] rounded-full">
            <div className="relative">
              <div className="absolute -top-1 -left-1 w-2 h-2 bg-[#0f9804] rounded-full"></div>
              <MessageSquare className="w-5 h-5 text-[#626262]" />
            </div>
            <span className="text-[#626262] font-medium">Message</span>
          </button>
          <div>
            <div className="flex-1 py-3 px-4 bg-[#0f9804] text-white font-medium rounded-full">Follow</div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex w-full border-t border-[#eaeaea]">
          <div className="flex-1 flex flex-col items-center py-6 border-r border-[#eaeaea]">
            <p className="text-3xl font-bold text-[#1a1b23]">10.5k</p>
            <p className="text-[#919191]">Followers</p>
          </div>
          <div className="flex-1 flex flex-col items-center py-6 border-r border-[#eaeaea]">
            <p className="text-3xl font-bold text-[#1a1b23]">572</p>
            <p className="text-[#919191]">Post</p>
          </div>
          <div className="flex-1 flex flex-col items-center py-6">
            <p className="text-3xl font-bold text-[#1a1b23]">2.5k</p>
            <p className="text-[#919191]">Following</p>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-3 gap-1 mt-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="aspect-square">
            <img
              src="/images/profile16.jpg"
              alt={`Post ${i}`}
              width={200}
              height={200}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      <TabBar /> {/* Added TabBar component */}
    </div>
  );
}