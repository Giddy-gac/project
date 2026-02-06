import React from 'react'

const SliderContent = ({ activeIndex, SliderImage }) => {
    return (
        <section>
            {SliderImage.map((slide, index) => (
                <div 
                key={index}
                className= {`slides ${index === activeIndex ?  'active' : 'inactive'}`}
                >
                    <img className="slides-image" src={slide.urls} alt="slider-images" />
                    <h2 className="slide-title">{slide.link}</h2>
                </div>
            ))}
        </section>
    )
}

export default SliderContent;