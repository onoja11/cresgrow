import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import CresGrowLanding from './CresgrowHero'
import CresgrowNavbar from './CresgrowNavbar'
import CresgrowAbout from './CresgrowAbout'
import CresgrowServices from './CresgrowServices'
import CresgrowWhyUs from './CresgrowWhyUs'
import CresgrowProcess from './CresgrowProcess'
import CresgrowIndustries from './CresgrowIndustries'
import CresgrowCTA from './CresgrowCTA'
import CresgrowContact from './CresgrowContact'
import CresgrowFooter from './CresgrowFooter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <CresgrowNavbar/>
    <CresGrowLanding/>
    <CresgrowAbout/>
    <CresgrowServices/>
    <CresgrowWhyUs/>
    <CresgrowProcess/>
    <CresgrowIndustries/>
    <CresgrowCTA/>
    <CresgrowContact/>
    <CresgrowFooter/>
    </>
  )
}

export default App
