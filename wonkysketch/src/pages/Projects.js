import pokemon_page from "../images/dev/pokemon_page.png";
import { ArrowDownIcon } from "@heroicons/react/24/outline";

import Title from "../style";



const devwork = [
  {
    key: 1,
    title: "Pokemon Index",
    subtitle: "Personal Project",
    imageSrc: pokemon_page,
    imageAlt: "Pokemon page",
    href: "https://pokemon-ee8l.onrender.com/",
  },
];
function Projects() {
  document.body.style.overflow = "auto";
  return (
    <div className="flex flex-col  max-w-4xl mx-auto gap-4">
     <h1 className="text-2xl md:text-6xl font-bold">Projects</h1>
      <a className="font-mono py-2 text-teal-700 hover:bg-teal-500 hover:text-white" href="https://www.github.com/solveigua" target="_blank" rel="noopener noreferrer">GitHub profile</a>
      


        <div className="col-span-2">
          {devwork.map((dev) => (
            <div className="p-2">
              <img
                key={dev.key}
                src={dev.imageSrc}
                alt={dev.imageAlt}
                className="object-cover object-center h-full w-full"
              />
              <a href={dev.href} className="font-bold text-lg text-gray-800 hover:underline">
                {dev.title}
              </a>
              <p className="mt-2 text-sm text-gray-500"> {dev.subtitle}</p>
            </div>
          ))}
        </div>

    </div>
  );
}

export default Projects;
