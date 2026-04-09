"use client";
import { useContext } from "react";
import Slider from "./components/slider";
import { SliderContext, useSliderContext } from "./components/SliderProvider";
import Page1 from "./components/Page1";
import Page2 from "./components/Page2";
import Page3 from "./components/Page3";

export default function Home() {
  const { active } = useSliderContext();
  console.log(active);
  return (
    <div>
      <Slider>
        <div key="slide 1" className="bg-amber-500 w-full h-full"></div>
        <div key="slide 2" className="bg-green-500 w-full h-full"></div>
        <div key="slide 3" className="bg-red-500 w-full h-full"></div>
      </Slider>

      {(() => {
        switch (active) {
          case "slide 1":
            return <Page1 />;
          case "slide 2":
            return <Page2 />;
          case "slide 3":
            return <Page3 />;
        }
      })()}
    </div>
  );
}
