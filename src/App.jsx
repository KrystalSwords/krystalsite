import { useState, useEffect, useRef } from 'react'
import './App.css'
import VerticalBar from './components/VerticalBar'
import ContentArea from './components/ContentArea'
import HorizBar from './components/HorizBar'
import logo from './assets/kswordslogovert.png';

function App() {
  const [imageHeight, setImageHeight] = useState(0);
  const imageRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!imageRef.current) return;

    const observer = new ResizeObserver(entries => {
      const height = entries[0].contentRect.height;
      setImageHeight(height);
      console.log(height);
      
      // Update CSS variable on the container
      if (containerRef.current) {
        containerRef.current.style.setProperty('--image-height', `${height}px`);
      }
    });

    observer.observe(imageRef.current);
    return () => observer.disconnect();
  }, []);

  window.addEventListener('load', function() {
            document.body.classList.add('showbg');
  });

  return (
    <div className='outercontainer' ref={containerRef} >
      <div class="bglayer bglayer0"></div>
      <div class="bglayer bglayer1"></div>
      <div class="bglayer bglayer2"></div>
      <div class="bglayer bglayer3"></div>
      <div className='firstrow'>
        <VerticalBar className="vertbar" />
        <ContentArea className='contentarea' />
      </div>
      <div className='secondrow'>
        <img src={logo} className='klogo' ref={imageRef} />
        <HorizBar className='horizbar' />
      </div>
      <div className='thirdrow'>
        <VerticalBar className="bottomvertbar" />
      </div>
    </div>
  )
}

export default App
