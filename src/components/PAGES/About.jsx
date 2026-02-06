import React from 'react'
import frame1 from '../PAGES/image-folders/founder-grey.jpg';
import frame2 from '../PAGES/image-folders/founder-linda.jpg';
const About = () => {
  return (
    <section className="bg-white text-gray-800 py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 border-b-2 border-black inline-block">About Us</h2>
        <p className="text-lg leading-7 mb-4">
          
         <div className="flex flex-col md:flex md:flex-row justify-center gap-3 md:w-full">
                    <div className="">
                      <img src={frame1} alt="frame1" className="w-60 h-60 md:w-full md:h-75  object-cover mx-" />
                     <div> <p className="mt-4 text-center bg-gray-700 text-2xl text-white py-1  ps-6">FOUNDER GREY LAWSON</p>
                    </div>
                    <div className="">
                      <img src={frame2} alt="frame2" className="w-60 h-60 md:w-full md:h-75  object-cover mx-3" />
                      <p className="mt-4 text-center bg-gray-700 text-2xl text-white py-1 ps-6">FOUNDER LINDA LAWSON </p>
                    </div>
                    </div>
          </div>
          </p>
        <p className="text-lg leading-7">
          Whether it’s last-mile delivery or bulk logistics, our mission is to connect businesses and individuals through seamless transportation.
        </p>
      </div>
    </section>
  );
};

export default About;