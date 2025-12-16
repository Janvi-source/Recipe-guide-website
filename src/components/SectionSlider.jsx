import React from "react";

const SectionSlider = ({ title, items }) => (
  <div className="my-6 px-4">
    <h2 className="text-center text-2xl font-bold mb-4">{title}</h2>
    <div className="flex overflow-x-scroll gap-4 pb-4 scrollbar-hide">
      {items.map((item, idx) => (
        <div key={idx} className="slider-item min-w-[200px] relative">
          {item.link ? (
            <a href={item.link}>
              <img src={item.src} alt={item.text} className="w-full h-40 object-cover rounded" />
            </a>
          ) : (
            <img src={item.src} alt={item.text} className="w-full h-40 object-cover rounded" />
          )}
          <div className="overlay-text absolute bottom-2 left-2 bg-black bg-opacity-60 text-white p-1 text-sm rounded">
            {item.text}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default SectionSlider;
