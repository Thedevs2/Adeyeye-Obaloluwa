import { Search, Check } from "lucide-react";
import TabBar from "../components/TabBar"; // Added import for TabBar

export default function NotificationScreen() {
  const notifications = [
    {
      id: 1,
      user: "Opemipo Adegoke",
      action: "Shared your post",
      time: "52 min ago",
      avatar: "/images/profile15.jpeg",
      hasReadButton: false,
    },
    {
      id: 2,
      user: "Yemaren",
      action: "Liked your profile photo",
      time: "1 h ago",
      avatar: "/images/profile6.jpeg",
      hasReadButton: true,
    },
    {
      id: 3,
      user: "Lawrence Oladele",
      action: "Liked your photo",
      time: "2 h ago",
      avatar: "/images/profile14.jpeg",
      hasReadButton: false,
    },
    {
      id: 4,
      user: "Daniel Abilawon",
      action: "Commend your post",
      time: "3 h ago",
      avatar: "/images/profile4.png",
      hasReadButton: false,
    },
    {
      id: 5,
      user: "Adeoluwa Adeitan",
      action: "added photo in group",
      time: "4 h ago",
      avatar: "/images/profile9.jpeg",
      hasReadButton: false,
    },
    {
      id: 6,
      user: "Adedeji Abegunde",
      action: "Liked your post",
      time: "5 h ago",
      avatar: "/images/profile8.jpeg",
      hasReadButton: false,
    },
    {
      id: 7,
      user: "Seun Adeoye",
      action: "Liked your comments",
      time: "6 h ago",
      avatar: "/images/profile5.jpeg",
      hasReadButton: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#ffffff] max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pb-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-[#28cd56] rounded-full overflow-hidden flex items-center justify-center bg-[#eeeeee]">
              <img
                src="/images/image_1.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-[#1a1b23]">Notification</h1>
            <span className="bg-[#28cd56] text-white rounded-full px-2 py-1 text-sm font-medium">35</span>
          </div>
        </div>
        <button className="bg-transparent border-none text-[#1a1b23] p-2 rounded-full hover:bg-[#eeeeee]">
          <Search className="w-6 h-6" />
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center px-4 pb-4">
        <button className="bg-transparent border-none text-[#919191] font-medium px-2 py-1 rounded hover:bg-[#eeeeee]">
          Show all
        </button>
        <button className="bg-transparent border-none text-[#919191] font-medium px-2 py-1 rounded hover:bg-[#eeeeee]">
          Mark all as read
        </button>
      </div>

      {/* Notifications List */}
      <div className="px-4 space-y-3">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="border border-[#eeeeee] shadow-sm rounded-lg bg-white"
          >
            <div className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-[#eeeeee] text-[#676767] font-bold text-lg">
                  {notification.avatar ? (
                    <img
                      src={notification.avatar}
                      alt={notification.user}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    notification.user.charAt(0)
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-[#1a1b23] font-medium text-sm">{notification.user}</p>
                      <p className="text-[#8b8b8b] text-sm mt-1">{notification.action}</p>
                      <p className="text-[#b4b4b4] text-xs mt-1">{notification.time}</p>
                    </div>
                    {notification.hasReadButton && (
                      <div>
                        <div className="bg-[#28cd56] hover:bg-[#28cd56]/90 text-white px-4 py-2 rounded-lg ml-3 flex items-center">
                          <Check className="w-4 h-4 mr-1" />
                          Read
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <TabBar /> {/* Added TabBar component */}
    </div>
  );
}