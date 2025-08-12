import { ChevronRight } from "lucide-react";

export default function ProfilePages() {
  return (
    <div className="min-h-screen bg-[#ffffff] p-4 max-w-md mx-auto">
      {/* Profile Header */}
      <div className="flex items-center justify-between mb-8 py-4 border-b border-b-gray-200">
        <div className="flex items-center gap-4">
          <img src="/images/image_1.jpg" alt="" className="w-20 h-20 object-cover rounded-full border-4 border-green-500" />
          <div>
            <h1 className="text-lg text-[#1a1b23] font-bold">Obaloluwa Adeyeye</h1>
            <p className="text-gray-300">@obaloluwaddeyeye</p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-[#bfbfbf]" />
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="border border-[#eeeeee] rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-[#1a1b23]">572</div>
          <div className="text-sm text-[#919191]">Post</div>
        </div>
        <div className="border border-[#eeeeee] rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-[#1a1b23]">10.5k</div>
          <div className="text-sm text-[#919191]">Followers</div>
        </div>
        <div className="border border-[#eeeeee] rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-[#1a1b23]">2.5k</div>
          <div className="text-sm text-[#919191]">Following</div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="space-y-6">
        {/* Notification */}
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-medium text-[#1a1b23]">Notification</h3>
              <span className="bg-[#28cd56] text-white text-xs px-2 py-1 rounded-full">35</span>
            </div>
            <p className="text-sm text-[#919191] mt-1">See your recent activity</p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#bfbfbf]" />
        </div>

        {/* Friends */}
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-medium text-[#1a1b23]">Friends</h3>
            <p className="text-sm text-[#919191] mt-1">Friendlist totals</p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#bfbfbf]" />
        </div>

        {/* Messages */}
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-medium text-[#1a1b23]">Messages</h3>
              <span className="bg-[#28cd56] text-white text-xs px-2 py-1 rounded-full">2</span>
            </div>
            <p className="text-sm text-[#919191] mt-1">Message your friends</p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#bfbfbf]" />
        </div>

        {/* Albums */}
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-medium text-[#1a1b23]">Albums</h3>
            <p className="text-sm text-[#919191] mt-1">Save or post your albums</p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#bfbfbf]" />
        </div>

        {/* Favorites */}
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-medium text-[#1a1b23]">Favorites</h3>
            <p className="text-sm text-[#919191] mt-1">Friends you love</p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#bfbfbf]" />
        </div>

        {/* Privacy Policy */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex-1">
            <h3 className="text-lg font-medium text-[#1a1b23]">Privacy Policy</h3>
            <p className="text-sm text-[#919191] mt-1">Protect your privacy</p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#bfbfbf]" />
        </div>
      </div>

      {/* Log out Button */}
      <div className="mt-16 pt-8 border-t border-[#eeeeee]">
        <button className="w-full text-[#28cd56] hover:bg-[#f5fff8] text-lg font-medium py-6 rounded-lg bg-transparent">
          Log out
        </button>
      </div>
    </div>
  );
}