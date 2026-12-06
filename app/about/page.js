// app/about/page.js
import Navbarpage from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <div className="bg-[#f8fafc] min-h-screen flex flex-col font-poppins">
      <Navbarpage />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-16">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-poppins">
            About <span className="text-blue-600">BlogVista</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-hind-siliguri">
            আমাদের লক্ষ্য হলো নতুন কিছু জানানো এবং নিজেকে আরও উন্নত করার পথে
            আপনাকে সাহায্য করা।
          </p>
        </div>

        {/* Content Section 1: Story */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              আমাদের গল্প (Our Story)
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4 font-hind-siliguri">
              BlogVista-র যাত্রা শুরু হয়েছিল একটি সহজ ভাবনা থেকে—জ্ঞান সবার জন্য
              উন্মুক্ত হওয়া উচিত। আমরা বিশ্বাস করি, সঠিক তথ্য এবং জ্ঞানই একজন
              মানুষকে সফলতার শিখরে পৌঁছে দিতে পারে।
            </p>
            <p className="text-gray-600 leading-relaxed font-hind-siliguri">
              আমরা প্রযুক্তি, লাইফস্টাইল, স্বাস্থ্য এবং শিক্ষা—এই চারটি মূল
              বিষয়ের উপর ফোকাস করে নিয়মিত ব্লগ প্রকাশ করি। আমাদের প্রতিটি লেখা
              যাচাইকৃত এবং পাঠকদের জন্য উপকারী।
            </p>
          </div>
          <div className="flex-1 w-full h-80 relative rounded-2xl overflow-hidden shadow-lg">
            {/* এখানে আপনার একটি টিম বা স্টাডি ছবি দিতে পারেন */}
            <Image
              src="/byke.jpg"
              alt="Our Team"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Content Section 2: Mission & Vision (Grid) */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                ></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              আমাদের মিশন (Our Mission)
            </h3>
            <p className="text-gray-600 font-hind-siliguri">
              বাংলা ভাষায় উচ্চমানের এবং নির্ভরযোগ্য কন্টেন্ট তৈরি করা, যাতে
              পাঠকরা সহজেই নতুন বিষয় শিখতে এবং তাদের দৈনন্দিন জীবনে তা প্রয়োগ
              করতে পারেন।
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                ></path>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                ></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              আমাদের ভিশন (Our Vision)
            </h3>
            <p className="text-gray-600 font-hind-siliguri">
              ডিজিটাল বাংলা কন্টেন্ট জগতে BlogVista-কে সবচেয়ে বিশ্বস্ত এবং
              জনপ্রিয় প্ল্যাটফর্ম হিসেবে প্রতিষ্ঠিত করা, যেখানে জ্ঞান অন্বেষণ
              হবে সহজ ও আনন্দদায়ক।
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-[#eef3fc] rounded-2xl p-10 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 font-hind-siliguri">
            আমাদের সাথে যুক্ত হতে চান?
          </h2>
          <p className="text-gray-600 mb-6 font-hind-siliguri">
            আমাদের সর্বশেষ ব্লগগুলো পড়ুন এবং নতুন কিছু শিখুন।
          </p>
          <Link
            href="/blogs"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
          >
            Explore Blogs
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
