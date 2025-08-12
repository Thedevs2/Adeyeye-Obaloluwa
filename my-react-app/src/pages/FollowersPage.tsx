import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function FollowersPage() {
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center p-4 border-b border-[#eaeaea]">
        
          <Link to={"/onboardingScreen"}><div className="rounded-lg shadow-lg bg-white w-10 h-10 flex items-center justify-center">
              <ArrowLeft className="h-5 w-5 text-black" />
            </div></Link>

        <h1 className="text-2xl font-semibold text-center flex-1 mr-12">Followers (10.5K)</h1>
      </div>

      {/* Followers List */}
      <div className="divide-y divide-[#eaeaea]">
        {/* Adeitan Adeoluwa */}
        <div className="flex items-center justify-between p-4">
          <div className="flex gap-5 items-center">
            <img src="/images/image_1.jpg" alt="images1" className="w-[50px] h-[50px] object-cover rounded-full"  />
            <div>
              <h3 className="font-semibold text-lg">Adeitan Adeoluwa</h3>
              <p className="text-gray-500">@adeitanadeoluwa</p>
            </div>
          </div>
          <div>
          <button className="bg-[#3dc571] text-green-500 rounded-full px-6 py-2 font-medium">
            Follow
            </button>
          </div>
        </div>

         {/* Abegunde Adedeji 
        <div className="flex items-center justify-between p-4">
          <div className="flex gap-5 items-center">
             <img src="/images/image_1.jpg" alt="images1" className="w-[50px] h-[50px] object-cover rounded-full"  />
             <div>
               <h3 className="font-semibold text-lg">Abegunde Adedeji</h3>
               <p className="text-gray-500">@abegundeadedeji</p>
             </div>
           </div>
           <button className="border border-[#eaeaea] rounded-full px-6 py-2 font-medium text-[#1a1b23] bg-white">
             Following
           </button>
        </div>

        {/*Abilawon Daniel */}
        {/* <div className="flex items-center justify-between p-4">
             <div className="flex gap-5 items-center">
                <img src="/images/image_1.jpg" alt="images1" className="w-[50px] h-[50px] object-cover rounded-full"  />
                <div>
                  <h3 className="font-semibold text-lg">Abilawon Daniel</h3>
                  <p className="text-gray-500">@abilawondaniel</p>
                </div>
        
                <div className="bg-[#3dc571] hover: text-white rounded-full px-6 py-2 font-medium">
                  Follow
                </div>
              </div>
        </div> */}

        {/* Follower 4 */}
        {/* <div className="flex items-center justify-between p-4">
             <div className="flex gap-5 items-center">
            <img src="/images/image_1.jpg" alt="images1" className="w-[50px] h-[50px] object-cover rounded-full"  />
            <div>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Adegoke Wuraola</h3>
              <p className="text-gray-500">@adegokewuraola</p>
            </div>
          </div>
          <div>
          <div className="bg-[#3dc571] hover: text-white rounded-full px-6 py-2 font-medium">
            Follow
            </div>
            </div>
        </div> */}

        {/* Follower 5 */}
        {/* <div className="flex items-center justify-between p-4">
            <div className="flex gap-5 items-center">
            <img src="/images/image_1.jpg" alt="images1" className="w-[50px] h-[50px] object-cover rounded-full"  />
            <div>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Adeoye Oluwaseun</h3>
              <p className="text-gray-500">@adeoyeoluwaseun</p>
            </div>
          </div>
          <div>
          <div className="bg-[#3dc571] hover: text-white rounded-full px-6 py-2 font-medium">
            Follow
            </div>
            </div>
        </div> */}

        {/* Follower 6 */}
        {/* <div className="flex items-center justify-between p-4">
             <div className="flex gap-5 items-center">
            <img src="/images/image_1.jpg" alt="images1" className="w-[50px] h-[50px] object-cover rounded-full"  />
            <div>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Agboyinu Yemaren</h3>
              <p className="text-gray-500">@agboyinuyemaren</p>
            </div>
          </div>
          <button className="border border-[#eaeaea] rounded-full px-6 py-2 font-medium text-[#1a1b23] bg-white">
            Following
          </button>
        </div> */}

        
        {/* <div className="flex items-center justify-between p-4">
             <div className="flex gap-5 items-center">
            <img src="/images/image_1.jpg" alt="images1" className="w-[50px] h-[50px] object-cover rounded-full"  />
            <div>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Adeniran Israel</h3>
              <p className="text-gray-500">@adeniranisrael</p>
            </div>
          </div>
          <button className="border border-[#eaeaea] rounded-full px-6 py-2 font-medium text-[#1a1b23] bg-white">
            Following
          </button>
        </div> */}
      </div>
    </div>
  );
}