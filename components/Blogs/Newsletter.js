// components/Blogs/Newsletter.js
export default function Newsletter() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 pb-12">
      <div className="bg-[#f0f4fc] border border-blue-100 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side: Text & Icon */}
        <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
          <div className="text-blue-600">
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"></path>
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 font-poppins">
              Subscribe to Our Newsletter
            </h3>
            <p className="text-sm text-gray-500 font-hind-siliguri">
              সর্বশেষ আপডেট পেতে আপনার ইমেইলটি সাবস্ক্রাইব করুন।
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <form className="flex w-full md:w-auto gap-3 flex-col sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email address"
            className="px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-72 bg-white"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors font-poppins"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}
