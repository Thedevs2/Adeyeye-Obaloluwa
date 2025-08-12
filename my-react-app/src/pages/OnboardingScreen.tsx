import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function OnboardingScreen() {

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Image section with back button */}
      <div className="relative h-[55vh] bg-blue-400">
        {/* Back button */}
        <div className="absolute top-6 left-6 z-10">
    
            <Link to={"/timeline"}><div className="rounded-lg shadow-lg bg-white w-10 h-10 flex items-center justify-center">
              <ArrowLeft className="h-5 w-5 text-black" />
            </div></Link>
         
        </div>

        {/* Background image */}
        <img
          src="/images/image_1.jpg"
          alt="Person smiling"
          className="object-cover absolute inset-0 w-full h-full"
          style={{ objectFit: "cover" }}
        />

        {/* Wave divider */}
        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 500 150" preserveAspectRatio="none" className="w-full h-24 fill-white">
            <path
              d="M0,150 L0,100 Q125,130 250,100 Q375,70 500,100 L500,150 Z"
              stroke="#4dd969"
              strokeWidth="2"
              fill="white"
            />
          </svg>
        </div>
      </div>

      {/* Content section */}
      <div className="flex flex-col flex-1 px-8 pt-6 pb-12">
        {/* Heading */}
        <h1 className="text-[#1a1b23] text-5xl font-bold leading-tight mb-6">
          <span className="border-b-2 border-[#1a1b23]">Let's connect</span>
          <br />
          <span className="border-b-2 border-[#1a1b23]">with each other</span>
        </h1>

        {/* Subtext */}
        <p className="text-[#919191] text-lg mb-8">
          <span className="border-b border-[#919191]">Connecting believers all over the world.</span>
          <br />
          <span className="border-b border-[#919191]">Gospel for all.</span>
        </p>

        {/* Pagination dots */}
        <div className="flex justify-center items-center gap-2 mb-auto">
          <div className="w-8 h-2 rounded-full bg-[#392a4f]"></div>
          <div className="w-2 h-2 rounded-full bg-[#919191]"></div>
          <div className="w-2 h-2 rounded-full bg-[#919191]"></div>
        </div>

        {/* Get started button */}
        <button className="w-full py-6 text-xl font-medium rounded-xl bg-[#4dd969] hover:bg-[#4dd969]/90 text-white">
          Get started
        </button>
      </div>
    </div>
  );
}