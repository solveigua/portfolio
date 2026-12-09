import disco from "../images/disco.JPG";
import frog from "../images/frog.JPG";
import scan5 from "../images/scan5.JPG";
import cowgirl from "../images/cowgirl.png";

const callouts = [
  {
    name: "Sketches",

    imageSrc: disco,
    imageAlt: "disco ball",
    href: "/art",
  },
    {
    name: "Portfolio",
    imageSrc: scan5,
    imageAlt: "scan 5",
    href: "/portfolio",
  },
    {
    name: "Shop (coming soon!)",
    imageSrc: frog,
    imageAlt: "frog",
    href: "#",
  },

  
/*   {
    name: "Blog (coming soon)",
    imageSrc: cowgirl,
    imageAlt: "Cowgirl wonkysketch",
    href: "#",
  }, */
];

export default function Gallery() {
  return (
    <div className="text-align-center">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl py-16 sm:py-24 lg:max-w-none lg:py-32">
          <h2 className="text-2xl font-medium text-gray-800">Stuff</h2>

          <div className="mt-6 space-y-12 lg:grid lg:grid-cols-4 lg:gap-x-6 lg:space-y-0">
            {callouts.map((callout) => (
              <div key={callout.name} className="group relative col-span-2 ">
                <div className="relative h-10 w-full overflow-hidden rounded-md bg-white sm:aspect-h-1 sm:aspect-w-2 lg:aspect-h-1 lg:aspect-w-1 group-hover:opacity-75 sm:h-64">
                  <img
                    src={callout.imageSrc}
                    alt={callout.imageAlt}
                    className="h-full w-full object-contain object-center"
                  />
                </div>
                <h3 className="mt-6 text-sm text-gray-500 font-mono ">
                  <a href={callout.href} >
                    <span className="absolute inset-0"/>
                    {callout.name}
                  </a>
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
