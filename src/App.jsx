import React, { useState, useEffect } from "react";

const details = {
  heading: "Slide",
  prompt: "design",
  paragraph:
    "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Deleniti illum quo distinctio repudiandae, laboriosam debitis ullam dignissimos cumque labore? Provident quos maxime reiciendis cupiditate delectus amet, magni mollitia facere veniam.",
};

const images = [
  {
    link: "https://4kwallpapers.com/images/wallpapers/anime-girl-3440x1440-10029.jpg",
    pos: "center"
  },
  {
    link: "https://cdn.wallpapersafari.com/45/62/nRtU1e.jpg",
    pos: "center"
  },
  {
    link: "https://cdn.prod.website-files.com/638ce069c239de599bcc0f9b/67eaf92216aa5bbc216a8000_Ani-BG%20(1).png",
    pos: "right"
  },
];

function App() {
  const [position, setPosition] = useState(0);

  const increasePosition = () => {
    setPosition(prev => (prev + 1) % images.length);
  };

  const decreasePositon = () => {
    setPosition(prev => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const autoSlider = setInterval(() => {
      increasePosition();
    }, 3000);
    return () => clearInterval(autoSlider);
  }, [position]);

  const { heading, prompt, paragraph } = details;

  return (
    <div>
      <div className="btn-section">
        <button onClick={decreasePositon}>Decrease</button>
        <button onClick={increasePosition}>Increase</button>
      </div>

      <div className="pannel-no">Panel: {position}</div>

      <div className="wrapper">
        {images.map((el, index) => (
          <div key={index} className={`item ${position === index ? "active" : ""}`}>
            <img style={{ "--i": 1, objectPosition: el.pos }} src={el.link} alt="slide" />
            <div className="details">
              <h1 style={{ "--i": 2 }}>
                {heading} {index + 1 < 10 ? `0${index + 1}` : index + 1}
              </h1>
              <p style={{ "--i": 3 }}>{prompt}</p>
              <p style={{ "--i": 4 }}>{paragraph}</p>
              <div className="btn-container">
                <button style={{ "--i": 5 }}>Get Started</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
