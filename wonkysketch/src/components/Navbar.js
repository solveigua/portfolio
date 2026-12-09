import { Disclosure } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navigation = [
  { name: "★", href: "/", highlight: true },
  { name: "About", href: "/about", highlight: false },
  { name: "Art Portfolio", href: "/portfolio", highlight: false },
  { name: "Resume", href: "/resume", highlight: false },
  { name: "Projects", href: "/projects", highlight: false },
  /* { name: "Shop", href: "#", highlight: false }, */
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Navbar() {
  return (
    <Disclosure as="nav" className="bg-white">
  {({ open }) => (
    <>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <p className="font-mono text-lg">solveig aune</p>

          {/* Desktop links */}
          <div className="hidden sm:flex sm:space-x-4">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={classNames(
                  item.highlight
                    ? "bg-purple-200"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
                  "rounded-md px-3 py-2 text-base font-bold"
                )}
                aria-current={item.highlight ? "page" : undefined}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <Disclosure.Button className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-300 sm:hidden">
            <span className="sr-only">Open main menu</span>
            {open ? (
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            )}
          </Disclosure.Button>
        </div>
      </div>

      {/* Mobile links */}
      <Disclosure.Panel className="border-t border-gray-100 sm:hidden">
        <div className="space-y-1 px-4 pb-3 pt-2">
          {navigation.map((item) => (
            <Disclosure.Button
              key={item.name}
              as="a"
              href={item.href}
              className={classNames(
                item.highlight
                  ? "bg-purple-200 text-purple-900"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
                "block rounded-md px-3 py-2 text-base font-bold"
              )}
              aria-current={item.highlight ? "page" : undefined}
            >
              {item.name}
            </Disclosure.Button>
          ))}
        </div>
      </Disclosure.Panel>
    </>
  )}
</Disclosure>
  );
}
/*
export default function Navbar() {
  return (
    <Disclosure as="nav" className="white">
      <>
        <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
          <div className="relative flex h-16 items-center justify-between">
            <p className="font-mono text-l py-2">solveig aune</p>
            <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
              <div className="flex flex-shrink-0 items-center"></div>
              <div className="hidden sm:ml-6 sm:block">
                <div className="flex space-x-4">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className={classNames(
                        item.highlight
                          ? "bg-purple-200 text-white "
                          : "text-gray-300 hover:bg-gray-700 hover:text-white",
                        "rounded-md ma-0 px-3 py-2 text-md font-bold "
                      )}
                      aria-current={item.highlight ? "page" : undefined}
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    </Disclosure> 
  );
}
*/