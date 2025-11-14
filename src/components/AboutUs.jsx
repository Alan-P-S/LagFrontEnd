import React from "react";
import "./AboutUs.css";
const AboutUs = () => {
  return (
    <div id="aboutuscontainer">
      <div id="aboutustitlecontainer">
        <p id="aboutustitle">
          <span id="red">//</span>About <span id="red">US</span>
        </p>
      </div>
      <div id="contentcontainer">
        <p className="aboutuscontent">
          Lag MTI is the first game development club at the Maharaja's
          Technological Institute. We are a group of students brought together
          by a shared love for games, combining creativity, technology, and
          storytelling.
        </p>
        <p className="aboutuscontent">
          We code with passion, create with purpose, and grow together by
          solving challenges as a team.
        </p>
        <p className="aboutuscontent">
          From design and development to art, sound, and story, we explore every
          part of what makes a game come to life. Whether you're just getting
          started or already experienced, you'll find a space here to learn,
          build, and belong.
        </p>
        <p className="aboutuscontent">
          Let’s build games. Let’s build the future.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
