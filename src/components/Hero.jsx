import React from "react";

const Hero = () => (
  <div className="relative h-screen">
    <video
  className="w-full h-full object-cover"
  autoPlay
  muted
  loop
  playsInline
  controls  // add this for now to test playback
>
  <source src="/intro.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>



    <div className="absolute inset-0 flex flex-col items-center justify-center text-white  bg-opacity-40">
      <h1 className="text-4xl font-bold mb-4">Discover Healthy & Delicious Recipes</h1>
      <div className="flex gap-4 mb-6">
        <button className="bg-green-500 px-4 py-2 rounded hover:bg-green-600">Learn More</button>
        <button className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">Contact Us</button>
      </div>
      <p className="text-lg max-w-2xl text-center">
        Explore our collection of nutritious recipes designed to fuel your body and delight your taste buds.
        Start your journey to a healthier lifestyle today!
      </p>
    </div>
  </div>
);

export default Hero;
