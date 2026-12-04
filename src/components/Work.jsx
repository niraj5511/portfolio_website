import React, { useEffect, useRef, useState } from "react";
import "./Work.css";
import VanillaTilt from "vanilla-tilt";
import { Link } from "react-router-dom";
import { isTouchDevice } from "../utils/pointer.js";

import secureShieldImg from "../assets/secureshield.png";
// import nepseImg from "../assets/nepse-predictor.png";
import cgpaImg from "../assets/cgpa-calculator.png";
import mcqImg from "../assets/mcq-practice.png";

const projects = [
    {
      name: "SecureShield",
      desc: "Built the React frontend for a team's phishing URL and SMS scam detector. 1st place, NCIT FYP Expo 2083.",
      image: secureShieldImg,
      links: {
        view: "https://secureshhield.netlify.app",
        code: "https://github.com/niraj5511/secureshield-frontend", 
      },
    },
  //   {
  //     name: "NEPSE Share Price Predictor",
  //     desc: "A React web app that predicts NEPSE share prices using ridge regression with walk-forward backtesting and an interactive SVG chart.",
  //     image: nepseImg,
  //     links: {
  //       view: "#",
  //       code: "https://github.com/niraj5511",
  //     },
  //   },
  {
    name: "CGPA Calculator",
    desc: "Calculate your CGPA semester by semester with subjects, credits and grades. Save and share via link.",
    image: cgpaImg,
    links: {
      view: "/cgpacalculator",
      code: "https://github.com/niraj5511/CGPA-Calculator",
    },
  },
  {
    name: "MCQ Practice",
    desc: "A digital OMR sheet for timed MCQ exam practice. Paste the answer key to get your score and progress.",
    image: mcqImg,
    links: {
      view: "/mcq-practice",
      code: "https://github.com/niraj5511/portfolio_website/tree/main/src/pages/mcq-practice",
    },
  },
];

const Work = () => {
  const containerRef = useRef(null);
  // Which card is open on touch. Null means all closed. Hover handles this on
  // pointer devices, so the tap handler is only wired up where hover never
  // fires — otherwise a desktop click would leave a card stuck open.
  const [revealed, setRevealed] = useState(null);
  const [touch] = useState(isTouchDevice);

  // tilt-on-hover effect for every project card.
  // Skipped on touch: there is no hover to respond to, and vanilla-tilt's
  // gyroscope option defaults to TRUE, so the cards tilted with the phone's
  // orientation sensor and fought the tap-to-reveal below.
  useEffect(() => {
    if (touch) return;
    const tiltElements = containerRef.current.querySelectorAll(".tilt");
    VanillaTilt.init(tiltElements, { max: 10, gyroscope: false });
    return () =>
      tiltElements.forEach((el) => el.vanillaTilt && el.vanillaTilt.destroy());
  }, [touch]);

  return (
    <section className="work" id="work">
      <h2 className="heading">
        <i className="fas fa-briefcase"></i> My <span>Projects</span>
      </h2>
      <p className="quote">Some of the things I've built.</p>

      <div className="box-container" ref={containerRef}>
        {projects.map((project) => (
          <div
            className={`box tilt ${revealed === project.name ? "is-revealed" : ""}`}
            key={project.name}
            onClick={
              touch
                ? () =>
                    setRevealed((current) =>
                      current === project.name ? null : project.name,
                    )
                : undefined
            }
          >
            <img draggable="false" src={project.image} alt={project.name} />
            <div className="content">
              <div className="tag">
                <h3>{project.name}</h3>
              </div>
              <div className="desc">
                <p>{project.desc}</p>
                <div className="btns">
                  <a
                    href={project.links.view}
                    className="btn"
                    target="_blank"
                    rel="noreferrer"
                    /* without this the tap bubbles to the card and collapses it
                       out from under the link that was just pressed */
                    onClick={(e) => e.stopPropagation()}
                  >
                    <i className="fas fa-eye"></i> View
                  </a>
                  <a
                    href={project.links.code}
                    className="btn"
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Code <i className="fas fa-code"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="viewall">
        <Link to="/projects" className="btn">
          <span>View All Projects</span>
          <i className="fas fa-arrow-circle-right"></i>
        </Link>
      </div>
    </section>
  );
};

export default Work;