import BlogCard from "@/components/Blogs/BlogCard";
import { blogs } from "@/components/Blogs/blogData";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Blogs | BlogVista",
  description: "BlogVista-এর সব ব্লগ পড়ুন এবং নতুন কিছু শিখুন।",
};

export default function BlogsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc]">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-10 text-center">
          <p className="mb-2 font-poppins text-sm font-semibold uppercase tracking-wide text-blue-600">
            BlogVista
          </p>
          <h1 className="mb-3 font-poppins text-4xl font-bold text-slate-900">
            All Blogs
          </h1>
          <p className="mx-auto max-w-2xl font-hind-siliguri text-lg text-slate-600">
            প্রযুক্তি, জীবনযাপন, স্বাস্থ্য ও আরও নানা বিষয়ে আমাদের সর্বশেষ
            লেখাগুলো পড়ুন।
          </p>
        </header>

        <section
          id="latest"
          aria-label="All blog posts"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {blogs.map((blog) => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
