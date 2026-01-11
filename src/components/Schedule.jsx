import React from 'react'
import { motion } from 'framer-motion'

const Schedule = () => {
  const events = [
    { 
      time: '१२:००', 
      title: 'स्वागत', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-red-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
        </svg>
      )
    },
    { 
      time: '१२:३०', 
      title: 'मंगलसूत्र दान', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-red-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
      )
    },
    { 
      time: '०२:००', 
      title: 'जेवण', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-red-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
        </svg>
      )
    },
  ]

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      id="events"
      className="bg-white p-4 md:p-8 my-8 rounded-2xl shadow-xl border-t-4 border-red-600 scroll-mt-24"
    >
      <h2 className="text-2xl md:text-3xl font-serif mb-8 text-center text-red-800 font-bold">कार्यक्रम वेळापत्रक</h2>
      <div className="space-y-6">
        {events.map((item, index) => (
          <div key={index} className="flex items-center gap-4 md:gap-6 p-3 md:p-4 bg-orange-50 rounded-xl border border-orange-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <div className="bg-white w-12 h-12 md:w-14 md:h-14 flex-shrink-0 flex items-center justify-center rounded-full shadow-md border border-red-100">
              {item.icon}
            </div>
            <div>
              <p className="text-lg font-bold text-red-700 font-serif">{item.time}</p>
              <p className="text-xl md:text-2xl text-stone-800 font-medium">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default Schedule