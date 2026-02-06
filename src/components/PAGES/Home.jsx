


import Slider from '../SLIDER/Slider';
// importing imagees
import frame1 from '../image-folders/Rectangle.png';
import frame2 from '../image-folders/Rectangle 7.png';
import frame3 from '../image-folders/Rectangle 8 (2).png';
// importing for images on the righ side
import frame4 from '../image-folders/Rectangle 8.png';
import frame5 from '../image-folders/switspot.jpg';
import frame6 from '../image-folders/robot-assistant.png';
import frame7 from '../image-folders/person.jpg';
import Map from '../GLOBE/Map';

const sectionContainer = "flex flex-col sm:w-full md:flex-row items-center justify-between gap-8 px-4 py-10 mx-auto";

const Home = () => {
  return (
    <div className="w-full min-h-screen bg-white overflow-x-hidden">
      <Slider/>
      {/* max-w-7xl */}
      <section className={sectionContainer}>
        {/* Left: Text and buttons */}
        <div className=" flex-1 flex flex-col gap-6 items-center md:items-start ml-6">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 text-center md:text-left leading-tight">
            Streamlined Cargo Delivery Solution
          </h1>
          <p className="text-base md:text-lg text-gray-600 text-center md:text-left max-w-xl">
            Operating across the globe, we ensure efficient delivery of your cargo to any destination.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center md:justify-start">
            <button className="bg-green-700 hover:bg-green-800 text-white font-semibold py-2 px-6 rounded-xl transition-all w-full sm:w-auto">Get Started</button>
            {/* <button className="bg-gray-200 hover:bg-gray-300 text-green-800 font-semibold py-2 px-6 rounded-full transition-all w-full sm:w-auto">About Us</button> */}
          </div>



          {/* Images row */}
          {/* <div className="flex gap-3 mt-4 justify-center md:justify-start"> */}
       {/* <div className="grid grid-cols-2 grid-rows-2 gap-1 mt-4 justify-center md:justify-start">
           <div className="">
            <img src={frame1} alt="frame1" className=" w-1/3 h-16 md:w-3 md:h-10 rounded-lg object-cover" />
            <img src={frame2} alt="frame2" className="w-20 h-16 md:w-2/3 md:h-10 rounded-lg object-cover" />
            
          </div>
          <div className="">
            {/* duplicate frame 2 and later need to be replaced 
             <img src={frame7} alt="frame7" className="w-2/3 h-16 md:w-20 md:h-10 rounded-lg object-cover" />
            <img src={frame3} alt="frame3" className="w-1/3 h-16 md:w-w-40 md:h-10 rounded-lg object-cover" />
          </div>
       </div> */}

          {/* Test run a flex on diff sizes */}
          {/* <div className="flex items-stretch bg-gray100 p-4 h-45 flex-wrap w-2xl md:w-fit md:overflow-hidden md:shadow-2xl" >
        
            <div className="w-2/3 md:w-2/3 md:h-20 bg-white p-2">
                  <div className="md:flex flex-row"> */}
                    {/* check the error and correct it  */}
                    {/* <img src={frame2} alt="frame2" className="rounded-lg object-cover" />
                   <img src={frame1} alt="frame1" className=" mr-2 rounded-lg object-cover" />
                   <img src={frame2} alt="frame2" className="rounded-lg object-cover" />
                  </div>
            </div>
             <div className="w-1/3 md:w-1/3 md:h-20 bg-white p-2">
                  <img src={frame1} alt="frame1" className="  rounded-lg object-cover" />
            </div>

            <div className="w-2/3 md:w-2/3 md:h-20 bg-white p-2">
                   <img src={frame2} alt="frame2" className=" rounded-lg object-cover" />
            </div>
             <div className="w-1/3 md:w-1/3 md:h-20 bg-white p-2">
                  <img src={frame1} alt="frame1" className="  rounded-lg object-cover" />
            </div>
          </div>



      {/* Sub-section: Two rows of images */}
      <div className="w-full max-w-4xl mx-auto mt-10">
        {/* First row: 3 images, then 1 with ml-2 */}
        <div className="flex flex-row flex-wrap justify-around md:items-stretch mb-4 md:[nth-child(-n+3)]:bg-gray-700">
          <img src={frame1} alt="img1" className="w-24 h-24 md:w-45 md:h-24 object-cover md:bg-gray-500 py-2 rounded-lg" />
          <img src={frame2} alt="img2" className="w-24 h-24 md:w-45 md:h-24 object-cover  rounded-lg ml-2" />
          <img src={frame3} alt="img3" className="w-24 h-24 md:w-45 md:h-24 mr-3 object-cover rounded-lg ml-2" />
          <img src={frame4} alt="img4" className="w-24 h-24 md:w-32 md:h-24  object-cover rounded-lg ml-2" />
        </div>
        {/* Second row: two fraction-sized images */}
        <div className="flex flex-row gap-4">
          <img src={frame5} alt="img5" className="flex-1 h-28 md:h-40 object-cover rounded-lg" />
          <img src={frame6} alt="img6" className="flex-1 h-28 md:h-40 object-cover rounded-lg" />
        </div>
      </div>

        </div>

        {/* Right: Decorative images (hidden on small screens) */}
        <div className="flex mt-4 md:flex flex-1 flex-col gap-4 items-center shadow bg-white rounded-2xl">
          <img src={frame4} alt="frame4" className="w-full h-80 rounded-xl object-cover" />
          <div className="md:flex gap-3 ">
            <img src={frame5} alt="frame5" className="w-6xl h-40 rounded-xl object-cover" />
          <img src={frame6} alt="frame6" className="w-6xl h-40 rounded-xl object-cover" />
          </div>
          
        </div>
      </section>

        {/* our service */}
      <section>
        <div className="">
          <div className="">
            <h2 className="font-bold text-3xl underline mx-5 mt-5 "> Our Services</h2>
          </div>
          {/* explanation of service */}
          <div className="mt-6 font-semibold mx-5 ">
            <p className="">
              We Are Providing Best Services
            </p>
          </div>
          {/* images in the Services */}
          <div className="flex flex-col md:flex md:flex-row justify-center gap-3 md:w-full">
            <div className="">
              <img src={frame7} alt="frame7" className="w-60 h-60 md:w-full md:h-75 rounded-lg object-cover mx-" />
              <p className="mt-4 text-center bg-gray-700 text-2xl text-white py-3 rounded-2xl">Door To Door Freight</p>
            </div>
            <div className="">
              <img src={frame7} alt="frame7" className="w-60 h-60 md:w-full md:h-75 rounded-lg object-cover mx-3" />
              <p className="mt-4 text-center bg-gray-700 text-2xl text-white py-3 rounded-2xl ">Air Freight</p>
            </div>
            <div className="">
              <img src={frame7} alt="frame7" className="w-60 h-60 md:w-full md:h-75  rounded-lg object-cover mx-3" />
              <p className="mt-4 text-center bg-gray-700 text-2xl text-white py-3 rounded-2xl">International Cargo</p>
            </div>
          </div>
          <div className="flex justify-center ">
              <button className="md:text-3xl text-center rounded-3xl text-white bg-gray-700 p-3 my-3 mx-5"> View More</button>
            </div>
        </div>
      </section>
      <section>
        <div className="">
          
        </div>
      </section>
      {/* map section */}
      <section>
        <Map/>
      </section>
      
    </div>
  )
}

export default Home