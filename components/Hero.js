// components/Hero.js
import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full bg-[#f4f7fb] flex items-center justify-center p-4 md:p-8">
      {/* Main Banner Container */}
      <div className="w-full max-w-7xl bg-[#eef3fc] rounded-2xl shadow-sm p-8 md:p-12 lg:p-16 overflow-hidden">
        {/* Flex Container: Mobile e column-reverse, Desktop e row */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-8">
          {/* Left Side: Text Content */}
          <div className="flex-1 max-w-xl text-center md:text-left">
            <span className="inline-block bg-[#dbeafe] text-[#1e3a8a] font-medium font-poppins text-sm px-4 py-1.5 rounded-full mb-6">
              Welcome to BlogVista
            </span>

            <h1 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4">
              Read. Learn. <span className="text-[#2563eb]">Grow.</span>
            </h1>

            <p className="font-hind-siliguri text-lg md:text-xl text-gray-600 font-medium mb-8">
              নতুন কিছু জানুন, নিজেকে আরও উন্নত করুন।
            </p>

            <a
              href="#"
              className="inline-flex items-center justify-center bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-poppins font-medium text-base px-8 py-3 rounded-lg transition-colors duration-300"
            >
              Explore Blogs <span className="ml-2">&rarr;</span>
            </a>
          </div>

          {/* Right Side: Illustration Image */}
          <div className="flex-1 flex justify-center md:justify-end w-full">
            <div className="relative w-full max-w-[350px] md:max-w-[500px]">
              {/* 
                এখানে আপনার আসল ছবিটি ব্যবহার করুন। 
                ছবিটি public ফোল্ডারে রেখে src="/your-image.png" এভাবে দিতে পারেন।
              */}
              <Image
                src="/hero.png"
                alt="BlogVista Illustration"
                width={500}
                height={400}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
