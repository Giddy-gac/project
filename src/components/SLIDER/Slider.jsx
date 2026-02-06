import { useState, useEffect } from "react"
import Arrows from './Arrows'
import Dots from './Dots'
import SliderContent from './SliderContent'
import SliderImage from './SliderImage'
import './Slider.css'

const len = SliderImage.length - 1;


const Slider = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() =>{
        const interval = setInterval(()=>{
            setActiveIndex(activeIndex === lens ? 0 : activeIndex + 1);
        }, 5000);
        return () => clearInterval(interval);
    }, [activeIndex]);

    return (
        <div className="slider-container">
            <SliderContent activeIndex={activeIndex} SliderImage={SliderImage}/>
            <Arrows
            prevSlide={() =>
                setActiveIndex(activeIndex < 1 ? len : activeIndex - 1)
            }
            nextSlide={() =>
                setActiveIndex(activeIndex === lens ? 0 : activeIndex + 1)
            }
            />
            
            <Dots
                activeIndex={activeIndex}
                SliderImage={SliderImage}
                onClick={(activeIndex) => setActiveIndex(activeIndex)}
            />
        </div>
    );
}

export default Slider