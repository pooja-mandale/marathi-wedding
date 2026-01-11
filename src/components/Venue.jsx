import React from 'react'
import { motion } from 'framer-motion'

const Venue = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-white p-4 md:p-8 rounded-2xl my-8 shadow-xl border-t-4 border-amber-500 text-center"
    >
      <h2 className="text-3xl font-serif mb-4 text-red-800 font-bold">विवाह स्थळ</h2>
      <div className="bg-orange-50 p-4 md:p-6 rounded-xl inline-block w-full">
        <p className="text-2xl font-semibold text-stone-800 mb-2">श्री शिव छत्रपती हॉल</p>
        <p className="text-lg text-stone-600">नागपूर, महाराष्ट्र</p>
        <div className="mt-6 flex justify-center text-red-600 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
            <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
          </svg>
        </div>
        <p className="text-red-600 font-medium mt-1">येथे उपस्थित राहा</p>
        
        <a 
          href="https://maps.google.com" 
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition-colors shadow-lg"
        >
          नकाशा पहा (Map)
        </a>
      </div>
    </motion.div>
  )
}

export default Venue