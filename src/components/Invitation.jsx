import React from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import Schedule from './Schedule'
import Venue from './Venue'
import Details from './Details'
import Footer from './Footer'
// import Navbar from './Navbar'
// import Hero from './Hero'
// import Schedule from './Schedule'
// import Venue from './Venue'
// import Details from './Details'
// import Footer from './Footer'

const Invitation = () => {
  return (
    <div className="font-serif min-h-screen bg-orange-50 text-stone-900 overflow-x-hidden pt-16">
       <Navbar />
       <div id="home"><Hero /></div>
       <div className="max-w-4xl mx-auto px-4 -mt-10 relative z-10">
         <Schedule />
         <div id="venue" className="scroll-mt-24"><Venue /></div>
         <Details />
       </div>
       <Footer />
     </div>
  )
}

export default Invitation
