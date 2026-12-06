// components/Blogs/BlogCard.js
import Image from "next/image";
import Link from "next/link";

export default function BlogCard({
  image,
  category,
  title,
  excerpt,
  date,
  views,
  categoryColor,
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col transition-transform hover:-translate-y-1 hover:shadow-md duration-300">
      {/* Image & Category */}
      <div className="relative h-48 w-full">
        <Image src={image} alt={title} fill className="object-cover" />
        <span
          className={`absolute bottom-2 left-2 text-white text-xs font-semibold px-2.5 py-1 rounded-md ${categoryColor}`}
        >
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-hind-siliguri text-lg font-bold text-gray-900 leading-snug mb-2 line-clamp-2">
            {title}
          </h3>
          <p className="font-hind-siliguri text-sm text-gray-500 line-clamp-2 mb-4">
            {excerpt}
          </p>
        </div>

        {/* Footer (Date, Views, Arrow) */}
        <div className="flex items-center justify-between text-xs text-gray-400 mt-auto pt-3 border-t border-gray-50">
          <div className="flex items-center gap-3 font-poppins">
            <span className="flex items-center gap-1">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                ></path>
              </svg>
              {date}
            </span>
            <span className="flex items-center gap-1">
              <svg
                className="w-3.5 h-3.5"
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
              {views}
            </span>
          </div>
          <Link
            href="#"
            className="text-blue-600 hover:text-blue-800 bg-blue-50 p-1.5 rounded-full"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              ></path>
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
