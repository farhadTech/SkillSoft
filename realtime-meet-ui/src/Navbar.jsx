import Rakib from "./assets/Rakib.jpeg";

export default function Navbar () {
  return (
    <div className="w-full h-16 bg-[#070B1A] border-b border-white/10 flex items-center justify-between px-6 text-white">

      {/* Left - Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center font-bold">
          S
        </div>
        <h1 className="text-xl font-bold tracking-wide bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          SkillSwap
        </h1>
      </div>

      {/* Center - Navigation */}
      <div className="hidden md:flex items-center gap-8 text-gray-300">
        <button className="hover:text-white transition">Home</button>
        <button className="hover:text-white transition">Meetings</button>
        <button className="hover:text-white transition">Messages</button>
        <button className="hover:text-white transition">Whiteboard</button>
      </div>

      {/* Right - Actions */}
      <div className="flex items-center gap-4">
        <button className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition">
          Profile
        </button>

        <img
          src= {Rakib}
          alt="user"
          className="w-10 h-10 rounded-xl object-cover border border-white/20"
        />
      </div>
    </div>
  );
}