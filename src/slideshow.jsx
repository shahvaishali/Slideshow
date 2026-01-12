import React, { useState, useEffect } from 'react';

function Slideshow({ data }) {
  //which image is currently shown
  const [index, setIndex] = useState(0);
  //array of image URLs extracted from the API data
  const [images, setImages] = useState([]);

  useEffect(() => {
    if (data.length > 0) {
      const urls = data.map((item) => item.images);
      setImages(urls);
    }
  }, [data]);

  //If you're on the first image → go to the last
  const prev = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  //If you're on the last image → go back to the first
  const next = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  if (images.length === 0) {
    return <p>Loading slideshow...</p>;
  }

  return (
    <>
      <div className="slideshowWrapper">
        <img
          src={images[index]}
          crossOrigin="anonymous"
          alt="slide"
          className="image"
        />
        <button className="navButton prev" onClick={prev}>
          Prev
        </button>
        <button className="navButton next" onClick={next}>
          Next
        </button>
      </div>
      <div className="pageButtons">
        {images.map((_, i) => (
          <button
            key={i}
            className={`pageDot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </>
  );
}

export default Slideshow;
