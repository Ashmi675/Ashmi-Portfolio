import React from "react";
import { ReactTyped } from "react-typed";
import "./Hero.css"

export default function Hero() {
  return (
    <div className="box-container">
      <h1 className="text-container">
        I am{" "}
        <ReactTyped
          strings={[  
            "<span class='text-style'>A Backend Developer</span>",
            "<span class='text-style'>An AI Engineer</span>",
            "<span class='text-style'>A Python Developer</span>",
            "<span class='text-style'>A Problem Solver</span>"
          ]}
          typeSpeed={50}
          backSpeed={30}
          loop
        />
      </h1>
    </div>
  );
}
