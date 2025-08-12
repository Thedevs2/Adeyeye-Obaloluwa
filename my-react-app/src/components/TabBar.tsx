// components/TabBar.jsx
import { Camera, Search, Heart, MessageCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function TabBar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-md flex justify-around items-center h-14 z-50">
      <Link to="/timeline" className="flex flex-col items-center text-xs">
        <Camera className={`w-5 h-5 ${isActive("/timeline") ? "text-[#0f9804]" : "text-[#1d1d20]"}`} />
        <span className={`${isActive("/timeline") ? "text-[#0f9804]" : "text-[#1d1d20]"}`}>Home</span>
      </Link>

      <Link to="/notifications" className="flex flex-col items-center text-xs">
        <Search className={`w-5 h-5 ${isActive("/notifications") ? "text-[#0f9804]" : "text-[#1d1d20]"}`} />
        <span className={`${isActive("/explore") ? "text-[#0f9804]" : "text-[#1d1d20]"}`}>Notifications</span>
      </Link>

      <Link to="/comments" className="flex flex-col items-center text-xs">
        <Heart className={`w-5 h-5 ${isActive("/comments") ? "text-[#0f9804]" : "text-[#1d1d20]"}`} />
        <span className={`${isActive("/comments") ? "text-[#0f9804]" : "text-[#1d1d20]"}`}>Comments</span>
      </Link>

      <Link to="/chat" className="flex flex-col items-center text-xs">
        <MessageCircle className={`w-5 h-5 ${isActive("/chat") ? "text-[#0f9804]" : "text-[#1d1d20]"}`} />
        <span className={`${isActive("/chat") ? "text-[#0f9804]" : "text-[#1d1d20]"}`}>Chat</span>
      </Link>

      <Link to="/profile" className="flex flex-col items-center text-xs">
        <img
          src="/images/profile1.jpeg"
          alt="Profile"
          className="w-5 h-5 rounded-full object-cover border border-gray-300"
        />
        <span className={`${isActive("/profile") ? "text-[#0f9804]" : "text-[#1d1d20]"}`}>Profile</span>
      </Link>
    </div>
  );
}
