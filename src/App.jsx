import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header1 from './components/1-Header/Header1';
import Header2 from './components/1-Header/Header2';
import Header3 from './components/1-Header/Header3';
import Hero from './components/2-Hero/Hero';
import HeroIcons from './components/2-Hero/HeroIcons';
import Main from './components/3-Main/Main';
import Footer from './components/4-Footer/Footer';
// import Header2 from './components/1-Header/Header2';
// import Header3 from './components/1-Header/Header3';


function App() {



  const [row, setRow] = useState(false)
  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 200 ? setRow(true) : setRow(false)
    })
  },[])
  return(
    <div className='App'>
      <a href='#up' style={{opacity: row ? 1 : 0 , transition: "1s"}}>
        <button className='icon-keyboard_arrow_up'/>
      </a>
        <Header1/>
        <div className='head'>
          <Header2/>
          <Header3/>
        </div>
        <div className='application'>
          <Hero/>
          <HeroIcons/>
          <Main/>
          <Footer/>
        </div>
    </div>
  )
}
export default App;
