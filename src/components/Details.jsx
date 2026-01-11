import React from 'react'
import { motion } from 'framer-motion'

const Details = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-br from-red-50 to-orange-50 p-6 md:p-8 rounded-2xl shadow-lg text-center border border-red-100 my-8"
    >
      <h2 className="text-3xl font-serif mb-4 text-red-800 font-bold">स्नेह निमंत्रण</h2>
      <p className="text-xl text-stone-700 mb-4 leading-relaxed">
        आम्ही आनंदाने आमच्या लग्नात आपले स्वागत करतो.
      </p>
      <p className="mt-2 text-lg text-stone-600 italic">
        "कृपया आपल्या कुटुंबासोबत येण्याची कृपा करा आणि वधू-वरांना आशीर्वाद द्या."
      </p>
      <div className="mt-8 pt-6 border-t border-red-200">
        <p className="text-red-900 font-bold text-lg">निमंत्रक: समस्त परिवार</p>
      </div>
    </motion.div>
  )
}

export default Details
