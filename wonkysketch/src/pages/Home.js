import background from "../images/background.jpg";

import "./Home.css";

import Gallery from "../components/Gallery";

function Home() {


  return (
    <div className="Home">
      <header className="Home-header">
       <img src={background} className="Home-logo" alt="logo" /> 
      </header>
      <div className="mx-auto max-w-5xl px-4 flex flex-col ">
      <p className="font-light text-align-left">
      Welcome to my web page! Check out my art and projects below.
      The shop is currently out of order, but I can be reached on instagram or email regarding orders or customs. </p>
      </div>
      <p className="font-light text-gray-800 italic py-8 ">
            pssst...Follow me on instagram:{" "}
            <a className="text-teal-700 hover:bg-teal-500 hover:text-white" href="http://instagram.com/wonkysketch">@wonkysketch</a>
          </p>
      <Gallery />

      <div className="mx-auto max-w-5xl px-4 flex flex-col mb-12">
        <p className="font-mono text-lg">
          Other links
        </p>
        <div className="align-items-start">
            <a className="text-teal-700 hover:bg-teal-500 hover:text-white" href="http://instagram.com/wonkysketch">@wonkysketch</a>
            <a className="text-teal-700 hover:bg-teal-500 hover:text-white" href="https://www.tk.no/solveig-fra-kristiansund-stiller-ut-unikt-maleri-et-veldig-morsomt-og-spennende-prosjekt/s/5-51-1725042"> a link </a>
            <a className="text-teal-700 hover:bg-teal-500 hover:text-white" href="http://tise.com"> a link </a>

        </div>
      </div>

    </div>
  );
}

export default Home;
