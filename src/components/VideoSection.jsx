import React from "react";

const VideoSection = () => (
  <div className="flex flex-col md:flex-row items-center p-6 bg-gray-100">
    <video className="w-full md:w-1/2 rounded" autoPlay muted loop>
      <source src="/video1.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
    <div className="md:w-1/2 p-4">
      <h2 className="text-xl font-semibold mb-2">🤔 Why Healthy Eating Matters? 🤔</h2>
      <p>
        A balanced diet fuels your body, improves your mood, and enhances overall health.
        Make the right choices today for a better tomorrow!
      </p>
    </div>
  </div>
);

export default VideoSection;
