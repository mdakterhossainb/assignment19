// import { Search, ChevronDown, Feather } from "lucide-react";

// export default function Navbar() {
//   return (
//     // Main Header Background (Sada color)
//     <header className="w-full bg-white shadow-sm py-4">
//       {/* Container: Max width diye center kora hoyeche */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
//         {/* 1. Logo Section */}
//         <div className="flex items-center gap-2 cursor-pointer">
//           {/* Feather icon ta ekhane logo hisebe use kora hoyeche */}
//           <Feather className="text-blue-600 w-7 h-7" />
//           <span className="text-xl font-bold text-slate-800">
//             Blog<span className="text-blue-600">Vista</span>
//           </span>
//         </div>

//         {/* 2. Navigation Menu (Center e) */}
//         <nav className="hidden md:flex items-center gap-1">
//           {/* Active Home Button */}
//           <a
//             href="#"
//             className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm font-medium"
//           >
//             Home
//           </a>

//           {/* Other Links */}
//           <a
//             href="#"
//             className="text-slate-600 hover:text-blue-600 px-4 py-2 text-sm font-medium"
//           >
//             About
//           </a>

//           {/* Dropdown Item 1 */}
//           <a
//             href="#"
//             className="text-slate-600 hover:text-blue-600 px-4 py-2 text-sm font-medium flex items-center gap-1"
//           >
//             Blogs <ChevronDown size={16} />
//           </a>

//           {/* Dropdown Item 2 */}
//           <a
//             href="#"
//             className="text-slate-600 hover:text-blue-600 px-4 py-2 text-sm font-medium flex items-center gap-1"
//           >
//             Categories <ChevronDown size={16} />
//           </a>

//           <a
//             href="#"
//             className="text-slate-600 hover:text-blue-600 px-4 py-2 text-sm font-medium"
//           >
//             Contact
//           </a>
//         </nav>

//         {/* 3. Right Side: Search & Subscribe */}
//         <div className="flex items-center gap-4">
//           {/* Search Bar */}
//           <div className="relative hidden sm:block">
//             <input
//               type="text"
//               placeholder="Search blogs..."
//               className="bg-slate-100 text-sm px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500 w-48 lg:w-56"
//             />
//             <Search
//               className="absolute right-3 top-2.5 text-slate-400"
//               size={18}
//             />
//           </div>

//           {/* Subscribe Button */}
//           <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md text-sm font-medium transition-colors">
//             Subscribe
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }
