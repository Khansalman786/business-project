import React from "react";
import HeroSectionVideo from "../assets/video/Brulon-Banner-Animation.mp4";

const HeroSection = () => {
  return (
    <div className="w-100 bg-white">
      <video
        className="w-100"
        src={HeroSectionVideo}
        autoPlay
        loop
        muted
        playsInline
        type="video/mp4"
      />
    </div>
  );
};

export default HeroSection;
