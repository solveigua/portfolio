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
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. In pharetra erat ac nisi viverra, in egestas sem euismod. Morbi vulputate mi pharetra, sollicitudin elit venenatis, convallis velit. Vestibulum rhoncus interdum pulvinar. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Ut cursus nisl et condimentum consectetur. Curabitur lectus sapien, posuere ac faucibus quis, pellentesque nec ex. Curabitur dignissim nunc at placerat lacinia.
    Nullam sagittis tristique gravida. Morbi at arcu consectetur, fermentum urna ac, ultricies arcu. Morbi urna mi, consectetur vel dui vitae, ultrices ullamcorper neque. Phasellus purus justo, fermentum nec ligula at, porttitor pellentesque lorem. Quisque eu blandit est. Integer posuere in orci vitae mollis. Sed imperdiet ante interdum nisl tincidunt sodales. Ut tortor lorem, ullamcorper quis molestie non, elementum quis risus. Integer pharetra tempus dignissim. Aliquam sollicitudin arcu et mauris luctus rhoncus eu eget dui.
      </p>
      </div>

      <Gallery />

      <div className="mx-auto max-w-5xl px-4 flex flex-col mb-12">
        <p className="font-mono text-lg">
          Other links
        </p>
        <div className="align-items-start">
            <a href="http://instagram.com/wonkysketch">@wonkysketch</a>
            <a href="http://example.com"> a link </a>
            <a href="http://example.com"> a link </a>

        </div>
      </div>
      <div className="justify-center align-center justify-items-center">
        <footer className="relative w-full h-32 bg-[#adb0bf] ">
          <p className="tracking-wide text-gray-800 italic pt-14 ">
            PSST! Follow me on instagram:{" "}
            <a href="http://instagram.com/wonkysketch">@wonkysketch</a>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default Home;
