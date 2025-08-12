import { ArrowLeft, MoreVertical, Share2, Heart, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import TabBar from "../components/TabBar"; // Added import for TabBar

export default function Comments() {
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Main Post Card */}
      <div className="relative overflow-hidden rounded-none border-0 shadow-none">
        {/* Background Image */}
        <div className="relative h-[500px] w-full">
          <img
            src="/images/profile13.jpg"
            alt="Sunset sky background"
            className="object-cover w-full h-full absolute inset-0"
            style={{ objectFit: "cover" }}
          />

          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/20" />

          {/* Header Controls */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
            <Link to={"/timeline"}>
              <div className="rounded-lg shadow-lg bg-white w-10 h-10 flex items-center justify-center">
                <ArrowLeft className="h-5 w-5 text-black" />
              </div>
            </Link>
            <MoreVertical className="h-5 w-5 text-white" />
          </div>

          {/* Social Actions */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white z-10">
            <div className="flex items-center gap-1">
              <Share2 className="h-5 w-5" />
              <span className="text-sm">8</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="h-5 w-5" />
              <span className="text-sm">186</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="h-5 w-5" />
              <span className="text-sm">38</span>
            </div>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="bg-white">
        {/* Daniel Abilawon Comment */}
        <div className="p-4 border-b border-[#eaeaea]">
          <div className="flex items-start gap-3">
            <img src="/images/profile1.jpeg" alt="profile 1" className="h-10 w-10 object-cover rounded-full" />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-[#1a1b23]">Daniel Abilawon</h4>
                  <span className="text-sm text-[#919191]">20 minutes ago</span>
                </div>
                <Heart className="h-5 w-5 text-[#919191]" />
              </div>
              <p className="text-[#919191] text-start text-sm leading-relaxed">
                Acts 20:24 reminds me to focus on God's purpose rather than worldly distractions. Paul's dedication is
                inspiring—I pray for the same unwavering commitment!
              </p>
            </div>
          </div>
        </div>

        {/* Emmanuel Agboyinu Comment */}
        <div className="p-4 border-b border-[#eaeaea]">
          <div className="flex items-start gap-3">
            <img src="/images/profile1.jpeg" alt="profile 1" className="h-10 w-10 object-cover rounded-full" />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-[#1a1b23]">Emmanuel Agboyinu</h4>
                  <span className="text-sm text-[#919191]">30 minutes ago</span>
                </div>
                <Heart className="h-5 w-5 text-[#919191]" />
              </div>
              <p className="text-[#919191] text-start text-sm leading-relaxed">
                Paul's dedication is so inspiring! May we all run our race with the same determination and faith. Let's
                keep pressing on!
              </p>
            </div>
          </div>
        </div>

        {/* Opemipo Adegoke Comment */}
        <div className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-full bg-[#eaeaea] flex items-center justify-center text-[#1a1b23] font-bold text-lg">OA</div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-[#1a1b23]">Opemipo Adegoke</h4>
                  <span className="text-sm text-[#919191]">52 minutes ago</span>
                </div>
                <Heart className="h-5 w-5 text-[#919191]" />
              </div>
              <p className="text-[#919191] text-sm leading-relaxed">
                Lord, help me live with purpose and boldness like Paul. May I stay faithful to my calling no matter
                what.
              </p>
            </div>
          </div>
        </div>
      </div>

      <TabBar /> {/* Added TabBar component */}
    </div>
  );
}