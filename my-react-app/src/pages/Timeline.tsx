import { Camera, Search, Share, Heart, MessageCircle, X } from "lucide-react";
import { Link } from "react-router-dom";
import TabBar from "../components/TabBar";
import { useState, useRef, useEffect } from "react";

export default function Timeline() {
  const [postInput, setPostInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [posts, setPosts] = useState([
    {
      username: "anbcoshogbo",
      time: "45 minute ago",
      image: "/images/profile12.png",
      content: "Drama Night is here again !!! Get ready for a great encounter in God's presence.",
      shares: 36,
      likes: 85,
      comments: 12,
      following: true,
      avatar: "/images/dramanight.jpg",
    },
    {
      username: "Rev'd Bola Okunola",
      time: "1 h ago",
      content:
        'For I know the plans I have for you," declares the LORD, "plans to prosper you and not to harm you, plans to give you hope and a future. <span className="text-[#0f393a] font-medium">Jeremiah 29:11-12 NIV</span>',
      shares: 14,
      likes: 42,
      comments: 6,
      following: false,
      avatar: "/images/profile1.jpeg",
    },
    {
      username: "anbcoshogbo",
      time: "45 minute ago",
      image: "/images/profile11.png",
      content: "Drama Night is here again !!! Get ready for a great encounter in God's presence.",
      shares: 36,
      likes: 85,
      comments: 12,
      following: true,
      avatar: "/images/dramanight.jpg",
    },
    {
      username: "Rev'd Bola Okunola",
      time: "1 h ago",
      content:
        'For I know the plans I have for you," declares the LORD, "plans to prosper you and not to harm you, plans to give you hope and a future. <span className="text-[#0f393a] font-medium">Jeremiah 29:11-12 NIV</span>',
      shares: 14,
      likes: 42,
      comments: 6,
      following: false,
      avatar: "/images/profile1.jpeg",
    },
    {
      username: "anbcoshogbo",
      time: "45 minute ago",
      image: "/images/dramanight.jpg",
      content: "Drama Night is here again !!! Get ready for a great encounter in God's presence.",
      shares: 36,
      likes: 85,
      comments: 12,
      following: true,
      avatar: "/images/anbc.png",
    },
    {
      username: "Rev'd Bola Okunola",
      time: "1 h ago",
      content:
        'For I know the plans I have for you," declares the LORD, "plans to prosper you and not to harm you, plans to give you hope and a future. <span className="text-[#0f393a] font-medium">Jeremiah 29:11-12 NIV</span>',
      shares: 14,
      likes: 42,
      comments: 6,
      following: false,
      avatar: "/images/profile1.jpeg",
    },
    {
      username: "anbcoshogbo",
      time: "45 minute ago",
      image: "/images/profile3.png",
      content: "Drama Night is here again !!! Get ready for a great encounter in God's presence.",
      shares: 36,
      likes: 85,
      comments: 12,
      following: true,
      avatar: "/images/anbc.png",
    },
    {
      username: "All Nations Baptist Church",
      time: "1 h ago",
      content:
        'For I know the plans I have for you," declares the LORD, "plans to prosper you and not to harm you, plans to give you hope and a future. <span className="text-[#0f393a] font-medium">Jeremiah 29:11-12 NIV</span>',
      shares: 14,
      likes: 42,
      comments: 6,
      following: false,
      avatar: "/images/anbc.png",
    },
  ]);

  // Start camera stream
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCameraActive(true);
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access the camera. Please ensure camera permissions are granted.");
    }
  };

  // Stop camera stream
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
    setCapturedImage(null);
  };

  // Capture photo
  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d");
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const imageData = canvasRef.current.toDataURL("image/jpeg");
        setCapturedImage(imageData);
      }
    }
  };

  // Handle post submission with image
  const handlePostSubmit = () => {
    if (!postInput.trim() && !capturedImage) return;
    console.log("New post:", { text: postInput, image: capturedImage });
    setPostInput("");
    setCapturedImage(null);
  };

  // Handle like action
  const handleLike = (postIndex: number) => {
    console.log(`Liked post ${postIndex}`);
    // Placeholder for API call to POST /posts/:postId/like
  };

  // Handle follow/unfollow action
  const handleFollow = (postIndex: number) => {
    setPosts((prev) =>
      prev.map((post, i) =>
        i === postIndex ? { ...post, following: !post.following } : post
      )
    );
    console.log(`Toggled follow for ${posts[postIndex].username}`);
    // Placeholder for API call to POST /users/:userId/follow
  };

  const filteredPosts = posts.filter(
    (post) =>
      post.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Clean up camera stream on component unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div className="max-w-md mx-auto bg-[#ffffff] min-h-screen flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#eaeaea]">
        <button onClick={startCamera}>
          <Camera className="w-6 h-6 text-[#1d1d20]" />
        </button>
        <h1 className="text-xl font-semibold text-[#1d1d20]">Timeline</h1>
        {isSearchActive ? (
          <div className="flex items-center space-x-2 w-1/2">
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search posts..."
              className="flex-1 border border-[#eaeaea] rounded-full px-4 py-1 text-sm placeholder:text-[#919191] focus:border-[#0f9804] focus:ring-[#0f9804]"
              autoFocus
            />
            <button onClick={() => { setIsSearchActive(false); setSearchQuery(""); }}>
              <X className="w-6 h-6 text-[#1d1d20]" />
            </button>
          </div>
        ) : (
          <button onClick={() => setIsSearchActive(true)}>
            <Search className="w-6 h-6 text-[#1d1d20]" />
          </button>
        )}
      </div>

      {/* Camera Modal */}
      {isCameraActive && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-[#1d1d20]">Capture Photo</h2>
              <button onClick={stopCamera}>
                <X className="w-6 h-6 text-[#1d1d20]" />
              </button>
            </div>
            {!capturedImage ? (
              <div className="relative">
                <video ref={videoRef} autoPlay className="w-full rounded-lg" />
                <button
                  onClick={capturePhoto}
                  className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-[#0f9804] hover:bg-[#0f9804]/90 text-white rounded-full w-12 h-12 flex items-center justify-center"
                >
                  <Camera className="w-6 h-6" />
                </button>
              </div>
            ) : (
              <div className="relative">
                <img src={capturedImage} alt="Captured" className="w-full rounded-lg" />
                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => setCapturedImage(null)}
                    className="bg-[#eaeaea] hover:bg-[#eeeeee] text-[#1d1d20] rounded-full px-4 py-2 text-sm"
                  >
                    Retake
                  </button>
                  <button
                    onClick={() => {
                      stopCamera();
                      setPostInput("Captured photo");
                    }}
                    className="bg-[#0f9804] hover:bg-[#0f9804]/90 text-white rounded-full px-4 py-2 text-sm"
                  >
                    Use Photo
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Timeline Posts */}
      <div className="flex-1 overflow-y-auto pb-24">
        {filteredPosts.map((post, index) => (
          <div key={index} className="p-4 border-b border-[#eaeaea]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img
                    src={post.avatar}
                    alt="Avatar"
                    className="w-10 h-10 rounded-full bg-[#eaeaea]"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#0f9804] rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#1d1d20]">{post.username}</h3>
                  <p className="text-sm text-[#919191]">{post.time}</p>
                </div>
              </div>
              <Link to="/followers" className="no-underline">
                <button
                  onClick={() => handleFollow(index)}
                  className={`rounded px-4 py-1 text-sm ${
                    post.following
                      ? "bg-[#f6f5ee] border border-[#eaeaea] text-[#1d1d20] hover:bg-[#eeeeee]"
                      : "bg-[#0f9804] text-black hover:bg-[#0f9804]/90 rounded-full"
                  }`}
                >
                  {post.following ? "Following" : "Follow"}
                </button>
              </Link>
            </div>
            {post.image && (
              <div className="mb-4">
                <img
                  src={post.image}
                  alt="Post image"
                  width={400}
                  height={300}
                  className="w-full rounded-lg object-cover"
                />
              </div>
            )}
            <p
              className="text-[#919191] mb-4"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            <div className="flex items-center justify-between text-[#919191]">
              <div className="flex items-center space-x-1">
                <Share className="w-4 h-4" />
                <span className="text-sm">{post.shares}</span>
              </div>
              <Link to="/notifications" className="no-underline">
                <div className="flex items-center space-x-1" onClick={() => handleLike(index)}>
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">{post.likes}</span>
                </div>
              </Link>
              <Link to="/comments" className="no-underline">
                <div className="flex items-center space-x-1">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{post.comments}</span>
                </div>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Create Post Bar */}
      <div className="bg-white px-4 py-3 border-t border-[#eaeaea] fixed bottom-12 w-full max-w-md z-10">
        <div className="flex items-center space-x-3">
          <input
            value={postInput}
            onChange={(e) => setPostInput(e.target.value)}
            placeholder={capturedImage ? "Add caption to your photo..." : "What's on your mind?"}
            className="flex-1 border border-[#eaeaea] rounded-full px-4 py-2 text-sm placeholder:text-[#919191] focus:border-[#0f9804] focus:ring-[#0f9804]"
          />
          <button
            onClick={handlePostSubmit}
            className="bg-[#0f9804] hover:bg-[#0f9804]/90 text-white rounded-full px-4 py-2 text-sm font-medium"
          >
            Post
          </button>
        </div>
        {capturedImage && (
          <div className="mt-2">
            <img src={capturedImage} alt="Preview" className="w-16 h-16 rounded-lg object-cover" />
          </div>
        )}
      </div>

      <TabBar />
    </div>
  );
}