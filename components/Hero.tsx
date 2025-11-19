'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Navbar from './Navbar'

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center overflow-hidden">
      {/* Navbar */}
      <div className="w-full pt-4 sm:pt-6 lg:pt-8 relative z-20 flex justify-center">
        <Navbar />
      </div>
      {/* Background Image - Flipped Vertically */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/Demobackground.png"
          alt=""
          fill
          className="object-cover scale-y-[-1]"
          priority
          quality={90}
        />
      </div>
      
      {/* White Gradient Overlay - From bottom (100% white) to top/middle (0% white) */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          background: 'linear-gradient(to top, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.5) 50%, rgba(255, 255, 255, 0) 100%)'
        }}
      />
      
      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1920px] relative z-10 flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center justify-center text-center">
          {/* Hero content will go here */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6">
              Hero Section
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-gray-600 max-w-4xl mx-auto">
              Ready for your content
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

