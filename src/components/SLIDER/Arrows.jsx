import React from "react";

// make sure you change ur special characters for arror from $#10094; to &#10094;
function Arrors({prevSlide, nextSlide}) {
    return (
        <div className="arrows">
            <span className="prev" onClick={prevSlide}>&#10094;</span>
            <span className="next" onClick={nextSlide}>&#10095;</span>
        </div>
    )
}

export default Arrors;