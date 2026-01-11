import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const backgroundImages = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
  "https://plus.unsplash.com/premium_photo-1682092597591-81f59c80d9ec?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?q=80&w=874&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
];

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center text-center bg-orange-50 px-4 py-10 overflow-hidden">
      
      {/* Sliding Background Images */}
      <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
        <AnimatePresence mode='wait'>
          <motion.img 
            key={currentImageIndex}
            src={backgroundImages[currentImageIndex]} 
            alt="background" 
            className="w-full h-full object-cover absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          />
        </AnimatePresence>
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center gap-6 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* God Image (Ganpati) */}
        {/* <div className="flex justify-center">
            <img 
                src="https://images.unsplash.com/photo-1598090216740-eb040d8c3f82?q=80&w=364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Shree Ganeshay Namah" 
                className="w-16 md:w-20 h-auto rounded-2xl drop-shadow-xl hover:scale-110 transition-transform duration-500"
                onError={(e) => {e.target.style.display='none'}} 
            />
        </div> */}

        <h2 className="text-2xl md:text-3xl text-red-900 font-bold tracking-wider">|| श्री गणेशाय नमः ||</h2>
        
        <div id="couple" className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-16 my-2 scroll-mt-24">
          {/* Groom Image */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="text-center"
          >
            <div className="w-28 h-28 md:w-44 md:h-44 rounded-full border-4 border-amber-400 p-1 shadow-xl bg-white mx-auto overflow-hidden">
               <img src="https://images.unsplash.com/photo-1670296047577-36c2c1281a85?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Groom" className="w-full h-full object-cover rounded-full" />
            </div>
            <p className="text-xl md:text-2xl font-bold text-red-900 mt-3">सुयश</p>
          </motion.div>

          <div className="text-3xl md:text-6xl text-amber-600 font-serif">&</div>

          {/* Bride Image */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="text-center"
          >
            <div className="w-28 h-28 md:w-44 md:h-44 rounded-full border-4 border-amber-400 p-1 shadow-xl bg-white mx-auto overflow-hidden">
               <img src="https://images.unsplash.com/photo-1574397188309-e83dfe918ecb?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Bride" className="w-full h-full object-cover rounded-full" />
            </div>
            <p className="text-xl md:text-2xl font-bold text-red-900 mt-3">प्राची</p>
          </motion.div>
        </div>

        <h1 className="text-3xl md:text-5xl font-serif text-red-800 drop-shadow-sm font-bold leading-tight">
          आमच्या लग्नाला आपले स्वागत आहे ❤️
        </h1>
        
        <div className="inline-block bg-white/80 backdrop-blur-md border border-red-200 px-8 py-4 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300">
          <p className="text-xl md:text-2xl text-red-800 font-bold">रविवार, २१ फेब्रुवारी २०२६</p>
          <p className="text-lg text-stone-600 mt-1 font-medium">सकाळी ११:३० वाजता</p>
        </div>
      </motion.div>
    </div>
  )
}

export default Hero