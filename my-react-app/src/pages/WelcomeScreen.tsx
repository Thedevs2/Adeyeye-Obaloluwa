import { Link } from "react-router-dom"

export default function Component() {
  return (
    <div className=" bg-[#eeeeee] flex flex-col items-center justify-center px-8 py-12 w-full min-h-screen">
      {/* Logo */}
      <div className="bg-[#28cd56] rounded-2xl px-8 py-3 mb-16">
        <span className="text-white text-xl font-medium">Logo</span>
      </div>

      {/* Main Title */}
      <div className="text-center mb-8">
        <h1 className="text-black text-7xl md:text-8xl font-black tracking-tight mb-4">HOLY</h1>
        <h1 className="text-[#28cd56] text-7xl md:text-8xl font-black tracking-tight">CONNECT</h1>
      </div>

      {/* Subtitle */}
      <div className="text-center mb-32">
        <p className="text-3xl md:text-4xl font-medium">
          <span className="text-[#28cd56]">Christian</span> <span className="text-black">Social Media App</span>
        </p>
      </div>

      {/* Welcome Button */}
      <Link to={"/signin"}><button className="bg-[#28cd56] hover:bg-[#4dd969] transition-colors duration-200 rounded-2xl px-16 py-6 w-full max-w-md">
        <span className="text-black text-2xl font-medium decoration-2 underline-offset-4">Welcome</span>
      </button></Link>
    </div>
  )
}
