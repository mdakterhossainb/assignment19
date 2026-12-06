// components/Blogs/LatestBlogs.js
import BlogCard from "./BlogCard";
import Link from "next/link";
import { blogs } from "./blogData";

export default function LatestBlogs() {
  return (
    <section id="latest" className="w-full max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 font-poppins">
          <span className="w-1.5 h-6 bg-blue-600 rounded-full inline-block"></span>
          Latest Blogs
        </h2>
        <Link
          href="/blogs"
          className="text-blue-600 font-medium text-sm hover:underline flex items-center gap-1 font-poppins"
        >
          View All Blogs &rarr;
        </Link>
      </div>

      {/* Grid Container (3 columns on desktop, 2 on tablet, 1 on mobile) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} {...blog} />
        ))}
      </div>
    </section>
  );
}
