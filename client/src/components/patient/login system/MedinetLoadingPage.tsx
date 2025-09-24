// import React, { useEffect, useState, useRef } from 'react';

// const MedinetLoadingPage: React.FC = () => {
//   const [progress, setProgress] = useState(0);
//   const [redirecting, setRedirecting] = useState(false);
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const animationRef = useRef<number>();

//   useEffect(() => {
//     // Progress animation - 10 seconds
//     const progressTimer = setInterval(() => {
//       setProgress((prev) => {
//         if (prev >= 100) {
//           clearInterval(progressTimer);
//           // Start redirecting after animation completes
//           setTimeout(() => {
//             setRedirecting(true);
//             // Redirect to Medinet homepage
//             window.location.href = '/home'; 
//           }, 500);
//           return 100;
//         }
//         return prev + 1;
//       });
//     }, 100);

//     // Background animation
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext('2d');
//     if (!ctx) return;

//     // Set canvas size
//     const resizeCanvas = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };
    
//     resizeCanvas();
//     window.addEventListener('resize', resizeCanvas);

//     // Animation variables
//     const particles: Particle[] = [];
//     const particleCount = 50;
    
//     // Particle class
//     class Particle {
//       x: number;
//       y: number;
//       size: number;
//       speedX: number;
//       speedY: number;
//       color: string;
      
//       constructor() {
//         this.x = Math.random() * canvas.width;
//         this.y = Math.random() * canvas.height;
//         this.size = Math.random() * 3 + 1;
//         this.speedX = Math.random() * 1 - 0.5;
//         this.speedY = Math.random() * 1 - 0.5;
//         this.color = `rgba(26, 115, 232, ${Math.random() * 0.5 + 0.2})`;
//       }
      
//       update() {
//         this.x += this.speedX;
//         this.y += this.speedY;
        
//         if (this.x > canvas.width) this.x = 0;
//         else if (this.x < 0) this.x = canvas.width;
        
//         if (this.y > canvas.height) this.y = 0;
//         else if (this.y < 0) this.y = canvas.height;
//       }
      
//       draw() {
//         if (!ctx) return;
//         ctx.fillStyle = this.color;
//         ctx.beginPath();
//         ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
//         ctx.fill();
//       }
//     }

//     // Create particles
//     for (let i = 0; i < particleCount; i++) {
//       particles.push(new Particle());
//     }

//     // Animation loop
//     const animate = () => {
//       if (!ctx || !canvas) return;
      
//       // Clear canvas with semi-transparent background for trail effect
//       ctx.fillStyle = 'rgba(240, 247, 255, 0.05)';
//       ctx.fillRect(0, 0, canvas.width, canvas.height);
      
//       // Update and draw particles
//       particles.forEach(particle => {
//         particle.update();
//         particle.draw();
//       });
      
//       // Draw connecting lines between nearby particles
//       for (let i = 0; i < particles.length; i++) {
//         for (let j = i + 1; j < particles.length; j++) {
//           const dx = particles[i].x - particles[j].x;
//           const dy = particles[i].y - particles[j].y;
//           const distance = Math.sqrt(dx * dx + dy * dy);
          
//           if (distance < 100) {
//             ctx.beginPath();
//             ctx.strokeStyle = `rgba(26, 115, 232, ${0.2 * (1 - distance/100)})`;
//             ctx.lineWidth = 0.5;
//             ctx.moveTo(particles[i].x, particles[i].y);
//             ctx.lineTo(particles[j].x, particles[j].y);
//             ctx.stroke();
//           }
//         }
//       }
      
//       animationRef.current = requestAnimationFrame(animate);
//     };
    
//     animate();

//     return () => {
//       clearInterval(progressTimer);
//       window.removeEventListener('resize', resizeCanvas);
//       if (animationRef.current) {
//         cancelAnimationFrame(animationRef.current);
//       }
//     };
//   }, []);

//   return (
//     <div className="relative min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 overflow-hidden">
//       {/* Animated background canvas */}
//       <canvas 
//         ref={canvasRef} 
//         className="absolute inset-0 w-full h-full"
//       />
      
//       {/* Main content */}
//       <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
//         {/* Logo and tagline */}
//         <div className="text-center mb-12">
//           <h1 className="text-5xl md:text-7xl font-bold text-blue-600 mb-4">
//             Medinet
//           </h1>
//           <p className="text-xl md:text-2xl text-gray-600 font-light">
//             Your Health, Our Priority
//           </p>
//         </div>
        
//         {/* Animated medical icon */}
//         <div className="relative mb-12">
//           <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center shadow-lg">
//             {/* Pulse animation */}
//             <div className="absolute inset-0 border-4 border-blue-300 rounded-full animate-ping opacity-75"></div>
//             <div className="absolute inset-4 border-4 border-blue-400 rounded-full animate-pulse"></div>
            
//             {/* Medical cross */}
//             <div className="relative w-16 h-16">
//               <div className="absolute top-1/2 left-0 w-full h-4 bg-blue-600 transform -translate-y-1/2 rounded"></div>
//               <div className="absolute left-1/2 top-0 h-full w-4 bg-blue-600 transform -translate-x-1/2 rounded"></div>
//             </div>
//           </div>
//         </div>
        
//         {/* Progress section */}
//         <div className="w-full max-w-md">
//           {/* Progress bar */}
//           <div className="bg-white rounded-full shadow-lg p-1 mb-4">
//             <div 
//               className="h-4 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-100 ease-linear shadow-md"
//               style={{ width: `${progress}%` }}
//             ></div>
//           </div>
          
//           {/* Progress text */}
//           <div className="flex justify-between items-center mb-2">
//             <span className="text-gray-600 font-medium">Loading your medical portal...</span>
//             <span className="text-blue-600 font-bold">{progress}%</span>
//           </div>
          
//           {/* Loading message */}
//           <div className="text-center">
//             <p className="text-lg text-gray-700">
//               {redirecting ? 'Redirecting to Medinet...' : 'Securing your health data...'}
//             </p>
//           </div>
//         </div>
        
//         {/* Decorative elements */}
//         <div className="absolute bottom-8 right-8 flex space-x-4 opacity-60">
//           <div className="w-10 h-10 border-4 border-blue-300 rounded-lg transform rotate-45"></div>
//           <div className="w-8 h-8 border-4 border-blue-400 rounded-full"></div>
//         </div>
        
//         <div className="absolute top-8 left-8 opacity-40">
//           <div className="w-16 h-16 border-4 border-blue-200 rounded-full"></div>
//         </div>
        
//         {/* Animated heartbeat line */}
//         <div className="absolute bottom-16 left-16 w-24 h-12 opacity-70">
//           <svg viewBox="0 0 100 40" className="w-full h-full">
//             <path 
//               d="M10,20 L30,5 L50,20 L70,5 L90,20" 
//               fill="none" 
//               stroke="#1a73e8" 
//               strokeWidth="3"
//               className="animate-heartbeat"
//             />
//           </svg>
//         </div>
//       </div>
      
//       {/* Custom styles for animations */}
//       <style>{`
//         @keyframes heartbeat {
//           0% { transform: scale(1); }
//           50% { transform: scale(1.1); }
//           100% { transform: scale(1); }
//         }
//         .animate-heartbeat {
//           animation: heartbeat 1.5s infinite;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default MedinetLoadingPage;











import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Heart, Activity, Shield, Zap } from "lucide-react";

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [redirecting, setRedirecting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  const loadingTexts = [
    "Initializing MediNet...",
    "Loading healthcare services...",
    "Connecting to hospitals...",
    "Setting up your health profile...",
    "Securing your health data..."
  ];

  useEffect(() => {
    // Progress animation - 4 seconds
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setRedirecting(true);
            window.location.href = '/home';
          }, 500);
          return 100;
        }
        return prev + 1.5;
      });
    }, 60);

    // Typing effect
    const textInterval = setInterval(() => {
      setCurrentText(prev => {
        const currentFullText = loadingTexts[textIndex];
        if (prev.length < currentFullText.length) {
          return currentFullText.slice(0, prev.length + 1);
        } else {
          setTimeout(() => {
            setTextIndex(prev => (prev + 1) % loadingTexts.length);
            setCurrentText("");
          }, 600);
          return prev;
        }
      });
    }, 80);

    // Canvas particle animation
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: Particle[] = [];
    const particleCount = 60; // Increased for better effect

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 1;
        this.speedX = Math.random() * 0.8 - 0.4;
        this.speedY = Math.random() * 0.8 - 0.4;
        this.color = `rgba(255, 255, 255, ${Math.random() * 0.4 + 0.3})`;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        else if (this.x < 0) this.x = canvas.width;

        if (this.y > canvas.height) this.y = 0;
        else if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      if (!ctx || !canvas) return;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.03)'; // Softer trail effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.15 * (1 - distance/120)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [textIndex]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-gradient-to-br from-blue-700 via-indigo-600 to-purple-600 flex items-center justify-center overflow-hidden"
    >
      {/* Animated background canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center space-y-8 px-4 max-w-md w-full">
        {/* Logo container */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "backOut" }}
          className="relative"
        >
          {/* Pulsing background circles */}
          <motion.div
            className="absolute inset-0 bg-white/20 rounded-full"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
          <motion.div
            className="absolute inset-4 bg-white/10 rounded-full"
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          {/* Medical cross logo */}
          <div className="relative w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl">
            <div className="relative w-12 h-12">
              <motion.div
                className="absolute top-1/2 left-0 w-full h-4 bg-blue-600 transform -translate-y-1/2 rounded"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <motion.div
                className="absolute left-1/2 top-0 h-full w-4 bg-blue-600 transform -translate-x-1/2 rounded"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
          </div>
        </motion.div>

        {/* App name */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-center"
        >
          <h1 className="text-5xl font-bold text-white mb-2">MediNet</h1>
          <p className="text-white/80 text-lg font-light">Your Health, Our Priority</p>
        </motion.div>

        {/* Loading text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="text-center"
        >
          <div className="text-white text-base font-medium min-h-[24px]">
            {redirecting ? 'Redirecting to MediNet...' : currentText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.7, repeat: Infinity }}
              className="ml-1"
            >
              |
            </motion.span>
          </div>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "280px" }}
          transition={{ delay: 1.3, duration: 0.5 }}
          className="w-[280px] bg-white/20 rounded-full h-2 overflow-hidden shadow-md"
        >
          <motion.div
            className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </motion.div>

        {/* Progress percentage */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.5 }}
          className="text-white/80 text-sm font-medium"
        >
          {Math.round(progress)}%
        </motion.div>

        {/* Animated icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.5 }}
          className="flex space-x-6"
        >
          <motion.div
            animate={{ y: [0, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0 }}
            className="text-white/70"
          >
            <Heart className="w-6 h-6" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="text-white/70"
          >
            <Activity className="w-6 h-6" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            className="text-white/70"
          >
            <Shield className="w-6 h-6" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
            className="text-white/70"
          >
            <Zap className="w-6 h-6" />
          </motion.div>
        </motion.div>

        {/* Animated heartbeat line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 2.1, duration: 0.5 }}
          className="absolute bottom-20 left-20 w-28 h-14"
        >
          <svg viewBox="0 0 100 40" className="w-full h-full">
            <path
              d="M10,20 L30,5 L50,20 L70,5 L90,20"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3.5"
              className="animate-[heartbeat_1.3s_infinite]"
            />
          </svg>
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 2.2, duration: 0.5 }}
          className="absolute bottom-8 right-8 flex space-x-4"
        >
          <motion.div
            className="w-10 h-10 border-4 border-white/40 rounded-lg transform rotate-45"
            animate={{ rotate: [45, 50, 45] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="w-8 h-8 border-4 border-white/50 rounded-full"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* Custom styles */}
      <style>{`
        @keyframes heartbeat {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1); }
        }
      `}</style>
    </motion.div>
  );
};

export default LoadingScreen;