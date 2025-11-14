import React from "react";
import "./ScrollText.css";
const ScrollText = (prop) => {
  return (
    <div id="scrolltextcontainer">
      <p id="scrolltext" scrollamount="30" loop="-1" className="fill">
        {prop.name}
        <span id="red">{prop.highlight}</span>
      </p>
      <p id="scrolltext" scrollamount="30" loop="-1" className="fill">
        {prop.name}
        <span id="red">{prop.highlight}</span>
      </p>
      <p id="scrolltext" scrollamount="30" loop="-1" className="fill">
        {prop.name}
        <span id="red">{prop.highlight}</span>
      </p>
      <p id="scrolltext" scrollamount="30" loop="-1" className="fill">
        {prop.name}
        <span id="red">{prop.highlight}</span>
      </p>
    </div>
  );
};

export default ScrollText;
