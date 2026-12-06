// components/Footer.js
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1e293b] text-white pt-10 pb-6 w-full">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 lg:gap-4 pb-8">
          {/* 1. Logo & Tagline */}
          <div className="flex items-start gap-3">
            {/* Logo Icon (Pen) - SVG */}
            <div className="mt-1">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                  fill="#3b82f6"
                  fillOpacity="0.2"
                />
                <path
                  d="M16.5 7.5L13.5 10.5M12.9 8.1L8.7 12.3C8.4 12.6 8.2 12.9 8.1 13.2L7 17L10.8 15.9C11.1 15.8 11.4 15.6 11.7 15.3L15.9 11.1M12.9 8.1C13.5 7.5 14.5 7.5 15.1 8.1L15.9 8.9C16.5 9.5 16.5 10.5 15.9 11.1L12.9 8.1Z"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <Link href="/" className="text-2xl font-bold font-poppins">
                Blog<span className="text-blue-500">Vista</span>
              </Link>
              <p className="text-sm text-gray-400 mt-1 font-poppins">
                Read. Learn. Grow.
              </p>
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="flex flex-col text-sm mx-auto">
            <h3 className="text-lg font-semibold mb-4 font-poppins">
              Quick Links
            </h3>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-400 font-poppins">
              <li>
                <Link
                  href="/"
                  className="hover:text-blue-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-blue-400 transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="hover:text-blue-400 transition-colors"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="hover:text-blue-400 transition-colors"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-blue-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Follow Us */}
          <div className="flex flex-col mx-auto">
            <h3 className="text-lg font-semibold mb-4 font-poppins">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              {/* Facebook */}
              <Link
                href="#"
                className="w-8 h-8 rounded-full bg-[#1877F2] flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </Link>
              {/* YouTube */}
              <Link
                href="#"
                className="w-8 h-8 rounded-full bg-[#FF0000] flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </Link>
              {/* X (Twitter) */}
              <Link
                href="#"
                className="w-8 h-8 rounded-full bg-black flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <svg
                  className="w-3.5 h-3.5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Link>
              {/* LinkedIn */}
              <Link
                href="#"
                className="w-8 h-8 rounded-full bg-[#0A66C2] flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* 4. Copyright */}
          <div className="text-sm text-gray-400 font-poppins lg:ml-auto">
            <p>&copy; 2025 BlogVista. All rights reserved.</p>
          </div>
        </div>

        {/* Divider (Optional) */}
        <div className="border-t border-gray-700/50 pt-4 text-center lg:text-left text-xs text-gray-500 font-poppins">
          {/* চাইলে এখানে আরও কিছু লিখতে পারেন */}
        </div>
      </div>
    </footer>
  );
}
