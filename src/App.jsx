import { useState, useEffect } from 'react';
import './App.css';
import Slideshow from './slideshow.jsx';

function App() {
  const [imageList, setImageList] = useState([]);
  useEffect(() => {
    async function fetchData() {
      const res = await fetch('https://dummyjson.com/products?limit=10');
      const resData = await res.json();
      setImageList(resData.products);
    }
    fetchData();
  }, []);

  return (
    <>
      <div className="container">
        <h1>Slideshow</h1>
        <Slideshow data={imageList} />
      </div>
    </>
  );
}

export default App;
