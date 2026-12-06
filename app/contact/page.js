// app/contact/page.js
import Navbarpage from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-[#f8fafc] min-h-screen flex flex-col font-poppins">
      <Navbarpage />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-16">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-poppins">
            Contact <span className="text-blue-600">Us</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-hind-siliguri">
            আপনার কোনো প্রশ্ন, পরামর্শ বা অভিযোগ থাকলে আমাদের জানান। আমরা শীঘ্রই
            আপনার সাথে যোগাযোগ করব।
          </p>
        </div>

        {/* Contact Form & Info Grid */}
        <div className="grid lg:grid-cols-2 gap-10 mb-20">
          {/* 1. Contact Information (Left Side) */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 font-poppins">
              Get in Touch
            </h2>
            <p className="text-gray-600 mb-8 font-hind-siliguri">
              আমাদের সাথে যোগাযোগের জন্য নিচের যেকোনো একটি মাধ্যম বেছে নিতে
              পারেন। আমাদের টিম সর্বদা আপনার সাহায্যের জন্য প্রস্তুত।
            </p>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 font-poppins">
                    Email Us
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    hello@blogvista.com
                  </p>
                  <p className="text-gray-500 text-sm">support@blogvista.com</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 font-poppins">
                    Call Us
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    +880 1234 567 890
                  </p>
                  <p className="text-gray-500 text-sm">+880 9876 543 210</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 font-poppins">
                    Location
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    123 Innovation Street,
                    <br />
                    Dhaka, Bangladesh - 1200
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Contact Form (Right Side) */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 font-poppins">
              Send us a Message
            </h2>

            <form className="space-y-5 text-cyan-900">
              <div className="grid md:grid-cols-2 gap-5 text-blue-800">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 font-poppins">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 font-poppins">
                    Your Email
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 font-poppins">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="How can we help you?"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 font-poppins">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Map Section (Optional) */}
        <div className="w-full h-80 bg-gray-200 rounded-2xl overflow-hidden relative border border-gray-100">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902580257963!2d90.39120731543125!3d23.750854094665345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhaka!5e0!3m2!1sen!2sbd!4v1624454891234!5m2!1sen!2sbd"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Our Location"
          ></iframe>
        </div>
      </main>

      <Footer />
    </div>
  );
}
