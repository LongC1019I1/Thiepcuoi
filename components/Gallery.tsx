
import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section className="py-24 bg-white px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-6xl text-[#8B1E1E] mb-6">Khoảnh Khắc Hạnh Phúc</h2>
          <div className="h-1 w-20 bg-[#D4AF37] mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div className="col-span-2 row-span-2 overflow-hidden rounded-lg shadow-md aspect-[4/5]">
            <img src={GALLERY_IMAGES[0]} alt="Gallery 1" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
          </div>
          <div className="overflow-hidden rounded-lg shadow-md aspect-square">
            <img src={GALLERY_IMAGES[1]} alt="Gallery 2" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
          </div>
          <div className="overflow-hidden rounded-lg shadow-md aspect-square">
            <img src={GALLERY_IMAGES[2]} alt="Gallery 3" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
          </div>
          <div className="col-span-2 overflow-hidden rounded-lg shadow-md h-64">
            <img src={GALLERY_IMAGES[3]} alt="Gallery 4" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
          </div>
          <div className="overflow-hidden rounded-lg shadow-md aspect-square">
            <img src={GALLERY_IMAGES[4]} alt="Gallery 5" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
          </div>
          <div className="overflow-hidden rounded-lg shadow-md aspect-square">
            <img src={GALLERY_IMAGES[5]} alt="Gallery 6" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
