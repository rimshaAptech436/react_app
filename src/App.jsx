import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './Home.jsx'
import Navbar from './Navbar.jsx'
import { Fragment } from 'react'
import Carousal from './components/Carousal.jsx'
import Services from './pages/Services.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
  <>
  
      <Navbar />

      <Carousal />

      <div className="d-flex justify-content-around">
  <Home img={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeXTexTQ5Ck_t272UFpgfrpoqBKYvpWywgiK0g4IpxfA&s=10'} name='Nike Shoes' />
  <Home img={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHfFj4_eNV8oR-5u9ilFFigIb-ld6bxI-JbtXteqw-XQ&s=10'} name='Bata Shoes'/>
  <Home img={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0oPD60_FB9FCS77W888D-ZqM7_1yQDRgxqBlFb8KrKQ&s=10'} name='Shoes'/>
  </div>
  
    <div className="d-flex justify-content-around">
<Services icon={<i class="fa-solid fa-truck-fast"></i>} title='Fast Delievery' desc='Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat consequatur animi adipisci corporis impedit fugit similique obcaecati est cum cupiditate sapiente, unde at aut molestiae, aspernatur quasi dolore illum? Magnam.' />
<Services icon={<i class="fa-solid fa-truck-fast"></i>} title='Fast Delievery' desc='Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat consequatur animi adipisci corporis impedit fugit similique obcaecati est cum cupiditate sapiente, unde at aut molestiae, aspernatur quasi dolore illum? Magnam.' />
<Services icon={<i class="fa-solid fa-truck-fast"></i>} title='Fast Delievery' desc='Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat consequatur animi adipisci corporis impedit fugit similique obcaecati est cum cupiditate sapiente, unde at aut molestiae, aspernatur quasi dolore illum? Magnam.' />
</div>
  </>
  )
}

export default App
