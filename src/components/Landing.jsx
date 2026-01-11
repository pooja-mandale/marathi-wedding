import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Landing = () => {
  return (
    <div className="h-screen w-full bg-stone-900 relative flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-50 bg-cover bg-center"
        style={{ backgroundImage: "url('https://plus.unsplash.com/premium_photo-1670524465634-93cf255ffa8b?q=80&w=854&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
      ></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center text-white p-8 max-w-2xl"
      >
        <p className="text-xl md:text-2xl mb-4 font-light tracking-[0.2em] uppercase text-orange-100">The Wedding Celebration of</p>
        <h1 className="text-4xl md:text-7xl font-serif mb-6 text-amber-400 drop-shadow-lg">
          सुयश <span className="text-3xl align-middle">&</span> प्राची
        </h1>
        <p className="text-lg md:text-xl mb-10 text-stone-200 font-light">
          We invite you to celebrate our special day with us.
        </p>
        
        <Link to="/invite">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-red-700 to-red-900 text-white px-8 py-3 md:px-10 md:py-4 rounded-full text-lg md:text-xl font-serif shadow-2xl border border-red-500 hover:border-amber-400 transition-all"
          >
            Open Invitation 💌
          </motion.button>
        </Link>
      </motion.div>
    </div>
  )
}

export default Landing
