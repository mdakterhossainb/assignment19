import BlogCard from "@/components/Blogs/BlogCard";
import { blogs, categories } from "@/components/Blogs/blogData";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Categories | BlogVista",
  description: "বিষয় অনুযায়ী BlogVista-এর ব্লগগুলো খুঁজে নিন।",
};

export default function CategoriesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc]">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-10 text-center">
          <p className="mb-2 font-poppins text-sm font-semibold uppercase tracking-wide text-blue-600">
            Explore by topic
          </p>
          <h1 className="mb-3 font-poppins text-4xl font-bold text-slate-900">
            Blog Categories
          </h1>
          <p className="mx-auto max-w-2xl font-hind-siliguri text-lg text-slate-600">
            আপনার পছন্দের বিষয় বেছে নিয়ে সেই বিষয়ের সব লেখা এক জায়গায় দেখুন।
          </p>
        </header>

        <nav
          aria-label="Blog categories"
          className="mb-12 flex flex-wrap justify-center gap-3"
        >
          {categories.map((category) => {
            const count = blogs.filter(
              (blog) => blog.category.toLowerCase() === category.name.toLowerCase(),
            ).length;

            return (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-blue-200 hover:text-blue-600"
              >
                {category.name}
                <span className="ml-2 text-slate-400">{count}</span>
              </a>
            );
          })}
        </nav>

        <div className="space-y-12">
          {categories.map((category) => {
            const categoryBlogs = blogs.filter(
              (blog) => blog.category.toLowerCase() === category.name.toLowerCase(),
            );

            if (categoryBlogs.length === 0) return null;

            return (
              <section
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-heading`}
                className="scroll-mt-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <h2
                    id={`${category.id}-heading`}
                    className="font-poppins text-2xl font-bold text-slate-900"
                  >
                    {category.name}
                  </h2>
                  <span className="text-sm text-slate-500">
                    {categoryBlogs.length}{" "}
                    {categoryBlogs.length === 1 ? "blog" : "blogs"}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {categoryBlogs.map((blog) => (
                    <BlogCard key={blog.id} {...blog} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
