import React from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */
  
  /* You will need to hanle the click on left and right button */
 
  /* You will need to manage the cases when we are on the last image or first image*/
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

   function onLeftClick() {
    setCurrentImageIndex(currentImageIndex - 1);
    if ( currentImageIndex === 0 ) {
      setCurrentImageIndex(images.length - 1);
    }
  }

  function onRightClick() {
      setCurrentImageIndex(currentImageIndex + 1);
      if ( currentImageIndex === images.length - 1 ) {
        setCurrentImageIndex(0);
      }
    }

  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" onClick={onLeftClick}/>

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[currentImageIndex].src} alt={images[currentImageIndex].alt} className="slide" />

      <BsArrowRightCircleFill className="arrow arrow-right" onClick={onRightClick}/>
    </div>
  );
};
