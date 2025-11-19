'use client'

import Image from 'next/image'

export default function Navbar() {
  return (
    <nav 
      className="relative mx-auto"
      style={{
        width: 'clamp(320px, 66.67vw, 1280px)',
        height: 'clamp(60px, 4.06vw, 78px)',
        paddingLeft: 'clamp(16px, 1.25vw, 24px)',
        paddingTop: 'clamp(10px, 0.73vw, 14px)',
        paddingRight: 'clamp(10px, 0.73vw, 14px)',
        paddingBottom: 'clamp(10px, 0.73vw, 14px)',
        borderRadius: 'clamp(40px, 4.17vw, 80px)',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        boxShadow: `
          0 0 0 rgba(207, 226, 255, 0.25),
          0 -0.5px 0 rgba(255, 255, 255, 0.8),
          0 7px 15px rgba(0, 0, 0, 0.2)
        `,
      }}
    >
      <div className="flex items-center justify-between h-full">
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/logo.png"
            alt="FixNow Logo"
            width={120}
            height={40}
            className="h-auto w-auto max-h-[40px]"
            priority
          />
        </div>

        {/* Right side - Sign In + Button */}
        <div className="flex items-center" style={{ gap: 'clamp(16px, 1.04vw, 20px)' }}>
          {/* Sign In Button */}
          <button
            className="text-white font-normal hidden sm:block bg-transparent border-none cursor-pointer hover:opacity-80 transition-opacity"
            style={{ fontSize: 'clamp(14px, 0.83vw, 16px)' }}
          >
            Sign In
          </button>

          {/* Start Diagnosis Button with Gradient Blue Style */}
          <button
            className="gradient-blue-button group relative"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'clamp(4px, 0.31vw, 6px)',
              paddingLeft: 'clamp(16px, 1.04vw, 20px)',
              paddingRight: 'clamp(16px, 1.04vw, 20px)',
              paddingTop: 'clamp(8px, 0.52vw, 10px)',
              paddingBottom: 'clamp(8px, 0.52vw, 10px)',
              height: '100%',
              borderRadius: 'clamp(24px, 1.67vw, 32px)',
              background: 'radial-gradient(circle at center, #0EA0E7 0%, #0EA0E7 50%, #6EC7F1 100%)',
              boxShadow: `
                0 40px 16px 0 rgba(12, 57, 237, 0.03),
                inset -3px -3px 4px 0 rgba(191, 229, 251, 0.4),
                inset 4px 4px 4px 0 rgba(19, 26, 228, 0.1)
              `,
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            {/* Icon */}
            <Image
              src="/analyze-icon.svg"
              alt=""
              width={28}
              height={28}
              style={{
                width: 'clamp(20px, 1.46vw, 28px)',
                height: 'clamp(20px, 1.46vw, 28px)',
              }}
            />
            
            {/* Text */}
            <span 
              className="text-white font-medium whitespace-nowrap"
              style={{ fontSize: 'clamp(14px, 0.83vw, 16px)' }}
            >
              Start Diagnosis
            </span>
          </button>
        </div>
      </div>
    </nav>
  )
}

