import { Search, ChevronDown, Feather, Menu, X } from "lucide-react";
import Link from "next/link";
import { categories } from "@/components/Blogs/blogData";

export default function Navbar() {
  return (
    // Main Header Background (Sada color)
    <header className="w-full bg-white shadow-sm py-4">
      {/* Container: Max width diye center kora hoyeche */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between">
        {/* 1. Logo Section */}
        <div className="flex items-center gap-2 cursor-pointer">
          <Feather className="text-blue-600 w-7 h-7" />
          <span className="text-xl font-bold text-slate-800">
            Blog<span className="text-blue-600">Vista</span>
          </span>
        </div>

        {/* 2. Navigation Menu (Center e) - Desktop */}
        <nav className="hidden items-center gap-1 lg:flex mx-auto">
          <Link
            href="/"
            className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm font-medium"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-slate-600 hover:text-blue-600 px-4 py-2 text-sm font-medium"
          >
            About
          </Link>
          {/* ... (Desktop Blogs & Categories same as before) ... */}
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 rounded-md px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600">
              Blogs
              <ChevronDown
                size={16}
                className="transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="absolute left-0 top-full z-50 mt-1 min-w-44 rounded-lg border border-slate-100 bg-white p-2 shadow-lg">
              <Link
                href="/blogs"
                className="block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
              >
                All blogs
              </Link>
              <Link
                href="/blogs#latest"
                className="block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
              >
                Latest blogs
              </Link>
            </div>
          </details>
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 rounded-md px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600">
              Categories
              <ChevronDown
                size={16}
                className="transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="absolute left-0 top-full z-50 mt-1 min-w-48 rounded-lg border border-slate-100 bg-white p-2 shadow-lg">
              <Link
                href="/categories"
                className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
              >
                All categories
              </Link>
              {categories?.map((category) => (
                <Link
                  key={category.id}
                  href={`/categories#${category.id}`}
                  className="block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </details>
          <Link
            href="/contact"
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600"
          >
            Contact
          </Link>
        </nav>

        {/* 3. Right Side: Search, Subscribe & Mobile Menu */}
        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          {/* Search Bar */}
          <div className="relative hidden xl:block">
            <input
              type="text"
              placeholder="Search blogs..."
              className="bg-slate-100 text-slate-700 text-sm px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500 w-48 lg:w-56"
            />
            <Search
              className="absolute right-3 top-2.5 text-slate-400"
              size={18}
            />
          </div>

          {/* Subscribe Button */}
          <button className="rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700 sm:px-5 sm:text-sm">
            Subscribe
          </button>

          {/* ====== মোবাইল মেনু এখানে ঠিক করা হয়েছে ====== */}
          <details className="group relative lg:hidden">
            <summary
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <Menu size={21} className="group-open:hidden" />
              <X size={21} className="hidden group-open:block" />
            </summary>

            {/* মোবাইল নেভিগেশন মেনু */}
            <nav
              aria-label="Mobile navigation"
              className="absolute right-0 top-full z-50 mt-3 w-[calc(100vw-2rem)] max-w-xs overflow-y-auto rounded-xl border border-slate-100 bg-white p-3 shadow-xl"
            >
              <Link
                href="/"
                className="block rounded-md bg-blue-50 px-3 py-2.5 text-sm font-medium text-blue-700"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="mt-1 block rounded-md px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600"
              >
                About
              </Link>

              {/* Blogs Dropdown */}
              <details className="group mt-1">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600">
                  Blogs
                  <ChevronDown
                    size={16}
                    className="transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="space-y-1 pb-1 pl-3">
                  <Link
                    href="/blogs"
                    className="block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  >
                    All blogs
                  </Link>
                  <Link
                    href="/blogs#latest"
                    className="block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  >
                    Latest blogs
                  </Link>
                </div>
              </details>

              {/* Categories Dropdown */}
              <details className="group mt-1">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600">
                  Categories
                  <ChevronDown
                    size={16}
                    className="transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="space-y-1 pb-1 pl-3">
                  <Link
                    href="/categories"
                    className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                  >
                    All categories
                  </Link>
                  {categories?.map((category) => (
                    <Link
                      key={category.id}
                      href={`/categories#${category.id}`}
                      className="block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </details>

              <Link
                href="/contact"
                className="mt-1 block rounded-md px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600"
              >
                Contact
              </Link>
            </nav>
          </details>
          {/* ========================================= */}
        </div>
      </div>
    </header>
  );
}
