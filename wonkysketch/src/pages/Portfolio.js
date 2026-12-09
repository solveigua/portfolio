import { useEffect } from "react";
import { portfolio } from "../data/portfolio";
// import Title from "../style";
// import { useScroll, useTransform } from "framer-motion";

function Portfolio() {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "auto";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // const { scrollXProgress } = useScroll();
  // const x = useTransform(scrollXProgress, [0, 1], [0, 600]);
  return (
    <>
    <div className="py-8 flex justify-center">
      <h1 className="text-2xl md:text-6xl font-bold ">Art portfolio</h1>
    </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 py-16">
        {portfolio.map((item) => (
          <li key={item.file} className="p-8">
            <div className="aspect-square overflow-hidden">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="mt-2 text-lg font-bold text-gray-800">{item.title}</h2>
            <p className="mt-2 text-sm text-gray-500">{item.technique}</p>
            <p className="mt-2 text-sm text-gray-800">{item.year}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Portfolio;