


// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../ui/card';
// import { Button } from '../../../ui/button';
// import { User, UserRound, Settings, Heart, Stethoscope, Sparkles, Brain, Activity, Shield } from 'lucide-react';

// const Login = () => {
//   const navigate = useNavigate();
//   const [activeParticles, setActiveParticles] = useState([]);

//   // Create floating particles for background effect
//   useEffect(() => {
//     const particles = [];
//     for (let i = 0; i < 20; i++) {
//       particles.push({
//         id: i,
//         x: Math.random() * 100,
//         y: Math.random() * 100,
//         size: Math.random() * 3 + 1,
//         duration: Math.random() * 15 + 15,
//         delay: Math.random() * 3,
//       });
//     }
//     setActiveParticles(particles);
//   }, []);

//   // Animation variants
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         delayChildren: 0.3,
//         staggerChildren: 0.2
//       }
//     }
//   };

//   const itemVariants = {
//     hidden: { y: 20, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         type: "spring",
//         stiffness: 120,
//         damping: 10
//       }
//     }
//   };

//   const buttonVariants = {
//     rest: { scale: 1 },
//     hover: { 
//       scale: 1.05,
//       transition: {
//         type: "spring",
//         stiffness: 400,
//         damping: 10
//       }
//     },
//     tap: { scale: 0.98 }
//   };

//   const iconVariants = {
//     rest: { rotate: 0 },
//     hover: { rotate: 10 }
//   };

//   // Pulse animation for medical icons
//   const pulseIcon = {
//     rest: { scale: 1 },
//     pulse: { 
//       scale: [1, 1.1, 1],
//       transition: { 
//         duration: 2, 
//         repeat: Infinity,
//         repeatDelay: 1
//       } 
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#1a3a5f] to-[#0d1f33] relative overflow-hidden">
//       {/* Animated background particles - more subtle medical theme */}
//       <div className="absolute inset-0 overflow-hidden">
//         {activeParticles.map(particle => (
//           <motion.div
//             key={particle.id}
//             className="absolute rounded-full bg-white/5"
//             style={{
//               width: particle.size,
//               height: particle.size,
//               left: `${particle.x}%`,
//               top: `${particle.y}%`,
//             }}
//             animate={{
//               y: [0, -40, 0],
//               x: [0, 15, 0],
//               opacity: [0.2, 0.5, 0.2],
//             }}
//             transition={{
//               duration: particle.duration,
//               repeat: Infinity,
//               delay: particle.delay,
//               ease: "easeInOut"
//             }}
//           />
//         ))}
//       </div>

//       {/* Floating medical icons with more professional animation */}
//       <motion.div 
//         className="absolute top-1/4 left-1/4 text-blue-300/30"
//         variants={pulseIcon}
//         initial="rest"
//         animate="pulse"
//       >
//         <Heart size={36} />
//       </motion.div>
      
//       <motion.div 
//         className="absolute bottom-1/3 right-1/4 text-teal-300/30"
//         variants={pulseIcon}
//         initial="rest"
//         animate="pulse"
//         transition={{ delay: 0.5 }}
//       >
//         <Stethoscope size={36} />
//       </motion.div>

//       <motion.div 
//         className="absolute top-1/3 right-1/3 text-green-300/30"
//         variants={pulseIcon}
//         initial="rest"
//         animate="pulse"
//         transition={{ delay: 1 }}
//       >
//         <Activity size={36} />
//       </motion.div>

//       <motion.div 
//         className="absolute bottom-1/4 left-1/3 text-purple-300/30"
//         variants={pulseIcon}
//         initial="rest"
//         animate="pulse"
//         transition={{ delay: 1.5 }}
//       >
//         <Brain size={36} />
//       </motion.div>

//       <div className="container mx-auto px-4 py-24 relative z-10">
//         <motion.div
//           className="max-w-md mx-auto"
//           initial="hidden"
//           animate="visible"
//           variants={containerVariants}
//         >
//           <motion.div variants={itemVariants} className="flex justify-center mb-6">
//             <motion.div
//               animate={{
//                 scale: [1, 1.05, 1],
//                 rotate: [0, 5, 0],
//               }}
//               transition={{
//                 duration: 4,
//                 repeat: Infinity,
//                 ease: "easeInOut"
//               }}
//               className="p-3 bg-white/10 backdrop-blur-sm rounded-full"
//             >
//               <Shield className="h-10 w-10 text-blue-400" fill="currentColor" />
//             </motion.div>
//           </motion.div>

//           <Card className="border-blue-200/30 bg-white/95 shadow-2xl overflow-hidden backdrop-blur-sm">
//             <motion.div
//               className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg blur opacity-15"
//               animate={{
//                 opacity: [0.1, 0.15, 0.1],
//                 scale: [1, 1.01, 1],
//               }}
//               transition={{
//                 duration: 4,
//                 repeat: Infinity,
//                 ease: "easeInOut"
//               }}
//             />
            
//             <div className="relative">
//               <CardHeader className="text-center pb-6">
//                 <motion.div variants={itemVariants}>
//                   <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
//                     Medinet+
//                   </CardTitle>
//                 </motion.div>
//                 <motion.div variants={itemVariants}>
//                   <CardDescription className="text-gray-600 mt-2 text-base">
//                     Secure Healthcare Portal
//                   </CardDescription>
//                 </motion.div>
//               </CardHeader>
              
//               <CardContent className="space-y-5 pb-8">
//                 <motion.div variants={itemVariants}>
//                   <motion.div
//                     variants={buttonVariants}
//                     initial="rest"
//                     whileHover="hover"
//                     whileTap="tap"
//                   >
//                     <Button 
//                       onClick={() => navigate('/patient/login')}
//                       className="w-full flex items-center justify-center py-6 bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium relative overflow-hidden group"
//                     >
//                       <motion.span 
//                         className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-200"
//                         transition={{ duration: 0.6 }}
//                       />
//                       <motion.div variants={iconVariants}>
//                         <User className="mr-3 h-6 w-6" />
//                       </motion.div>
//                       Patient Portal
//                     </Button>
//                   </motion.div>
//                 </motion.div>
                
//                 <motion.div variants={itemVariants}>
//                   <motion.div
//                     variants={buttonVariants}
//                     initial="rest"
//                     whileHover="hover"
//                     whileTap="tap"
//                   >
//                     <Button 
//                       onClick={() => navigate('/doctor/login')}
//                       className="w-full flex items-center justify-center py-6 bg-teal-600 hover:bg-teal-700 text-white text-lg font-medium relative overflow-hidden group"
//                     >
//                       <motion.span 
//                         className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-200"
//                         transition={{ duration: 0.6 }}
//                       />
//                       <motion.div variants={iconVariants}>
//                         <UserRound className="mr-3 h-6 w-6" />
//                       </motion.div>
//                       Medical Professional
//                     </Button>
//                   </motion.div>
//                 </motion.div>
//               </CardContent>
//             </div>
//           </Card>

//           <motion.div 
//             className="text-center mt-8 text-white/80 text-sm"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 1 }}
//           >
//             <p>HIPAA-compliant secure access to healthcare services</p>
//           </motion.div>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default Login;










import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../ui/card';
import { Button } from '../../../ui/button';
import { 
  User, 
  UserRound, 
  Heart, 
  Stethoscope, 
  Shield, 
  Activity, 
  Brain, 
  Pill,
  Syringe,
  Eye,
  Bone,
  Microscope,
  Thermometer,
  Bandage,
  AlertCircle,
  Ambulance
} from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [particles, setParticles] = useState([]);
  const canvasRef = useRef(null);
  const requestRef = useRef<number | undefined>(undefined);

  // Create floating particles for background effect
  useEffect(() => {
    const newParticles = [];
    const shapes = ['circle', 'cross', 'square', 'heart'];
    const colors = ['rgba(103, 176, 209, 0.6)', 'rgba(143, 202, 181, 0.6)', 'rgba(200, 230, 255, 0.6)', 'rgba(255, 255, 255, 0.6)'];
    
    for (let i = 0; i < 30; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 5 + 2,
        speed: Math.random() * 0.5 + 0.2,
        direction: Math.random() * Math.PI * 2,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.3,
      });
    }
    setParticles(newParticles);
  }, []);

  // Canvas animation for medical particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const drawParticle = (particle) => {
      ctx.beginPath();
      ctx.globalAlpha = particle.opacity;
      ctx.fillStyle = particle.color;
      
      switch(particle.shape) {
        case 'circle':
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
          break;
        case 'cross':
          ctx.rect(particle.x - particle.size/2, particle.y - particle.size/6, particle.size, particle.size/3);
          ctx.rect(particle.x - particle.size/6, particle.y - particle.size/2, particle.size/3, particle.size);
          ctx.fill();
          break;
        case 'square':
          ctx.rect(particle.x - particle.size/2, particle.y - particle.size/2, particle.size, particle.size);
          ctx.fill();
          break;
        case 'heart':
          ctx.moveTo(particle.x, particle.y);
          ctx.bezierCurveTo(
            particle.x, particle.y - particle.size/2,
            particle.x - particle.size, particle.y - particle.size/2,
            particle.x - particle.size, particle.y
          );
          ctx.bezierCurveTo(
            particle.x - particle.size, particle.y + particle.size/2,
            particle.x, particle.y + particle.size,
            particle.x, particle.y + particle.size
          );
          ctx.bezierCurveTo(
            particle.x, particle.y + particle.size,
            particle.x + particle.size, particle.y + particle.size/2,
            particle.x + particle.size, particle.y
          );
          ctx.bezierCurveTo(
            particle.x + particle.size, particle.y - particle.size/2,
            particle.x, particle.y - particle.size/2,
            particle.x, particle.y
          );
          ctx.fill();
          break;
      }
    };
    
    const updateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      setParticles(prevParticles => {
        return prevParticles.map(particle => {
          // Update position
          const newX = particle.x + Math.cos(particle.direction) * particle.speed;
          const newY = particle.y + Math.sin(particle.direction) * particle.speed;
          
          // Bounce off edges
          let newDirection = particle.direction;
          if (newX < 0 || newX > canvas.width) {
            newDirection = Math.PI - particle.direction;
          }
          if (newY < 0 || newY > canvas.height) {
            newDirection = -particle.direction;
          }
          
          // Draw particle
          drawParticle({
            ...particle,
            x: newX,
            y: newY,
            direction: newDirection
          });
          
          return {
            ...particle,
            x: newX,
            y: newY,
            direction: newDirection
          };
        });
      });
      
      requestRef.current = requestAnimationFrame(updateParticles);
    };
    
    updateParticles();
    
    return () => {
      cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 10
      }
    }
  };

  const buttonVariants = {
    rest: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: { scale: 0.98 }
  };

  const iconVariants = {
    rest: { rotate: 0 },
    hover: { rotate: 10 }
  };

  // Pulse animation for medical icons
  const pulseIcon = {
    rest: { scale: 1 },
    pulse: { 
      scale: [1, 1.1, 1],
      transition: { 
        duration: 2, 
        repeat: Infinity,
        repeatDelay: 1
      } 
    }
  };

  // Heartbeat animation
  const heartbeat = {
    rest: { scale: 1 },
    beat: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 0.8,
        repeat: Infinity,
        repeatDelay: 2
      }
    }
  };

  // Floating animation for icons
  const floatingIcon = {
    rest: { y: 0 },
    float: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // Rotating animation for icons
  const rotatingIcon = {
    rest: { rotate: 0 },
    rotate: {
      rotate: 360,
      transition: {
        duration: 15,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a3a5f] via-[#0d2b4d] to-[#051a30] relative overflow-hidden">
      {/* Animated gradient background */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-teal-800/10 to-indigo-900/20"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear"
        }}
        style={{
          backgroundSize: '200% 200%'
        }}
      />
      
      {/* Canvas for medical particle animation */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 opacity-30"
      />
      
      {/* Floating medical icons with varied animations */}
      <motion.div 
        className="absolute top-1/4 left-1/4 text-blue-300/40"
        variants={pulseIcon}
        initial="rest"
        animate="pulse"
      >
        <Heart size={36} />
      </motion.div>
      
      <motion.div 
        className="absolute bottom-1/3 right-1/4 text-teal-300/40"
        variants={pulseIcon}
        initial="rest"
        animate="pulse"
        transition={{ delay: 0.5 }}
      >
        <Stethoscope size={36} />
      </motion.div>

      <motion.div 
        className="absolute top-1/3 right-1/3 text-green-300/40"
        variants={pulseIcon}
        initial="rest"
        animate="pulse"
        transition={{ delay: 1 }}
      >
        <Activity size={36} />
      </motion.div>

      <motion.div 
        className="absolute bottom-1/4 left-1/3 text-purple-300/40"
        variants={pulseIcon}
        initial="rest"
        animate="pulse"
        transition={{ delay: 1.5 }}
      >
        <Brain size={36} />
      </motion.div>
      
      <motion.div 
        className="absolute top-1/2 right-1/2 text-cyan-300/40"
        variants={heartbeat}
        initial="rest"
        animate="beat"
      >
        <Pill size={36} />
      </motion.div>

      {/* Additional floating medical icons */}
      <motion.div 
        className="absolute top-1/5 right-1/5 text-red-300/30"
        variants={floatingIcon}
        initial="rest"
        animate="float"
        transition={{ delay: 0.2, duration: 5 }}
      >
        <Syringe size={32} />
      </motion.div>

      <motion.div 
        className="absolute bottom-1/5 left-1/5 text-yellow-300/30"
        variants={floatingIcon}
        initial="rest"
        animate="float"
        transition={{ delay: 0.7, duration: 6 }}
      >
        <Eye size={32} />
      </motion.div>

      <motion.div 
        className="absolute top-3/4 right-1/6 text-orange-300/30"
        variants={floatingIcon}
        initial="rest"
        animate="float"
        transition={{ delay: 1.2, duration: 7 }}
      >
        <Bone size={32} />
      </motion.div>

      <motion.div 
        className="absolute bottom-2/3 left-1/6 text-pink-300/30"
        variants={floatingIcon}
        initial="rest"
        animate="float"
        transition={{ delay: 0.5, duration: 5.5 }}
      >
        <Microscope size={32} />
      </motion.div>

      <motion.div 
        className="absolute top-1/6 right-1/3 text-lime-300/30"
        variants={floatingIcon}
        initial="rest"
        animate="float"
        transition={{ delay: 1.5, duration: 6.5 }}
      >
        <Thermometer size={32} />
      </motion.div>

      <motion.div 
        className="absolute bottom-1/6 right-1/4 text-amber-300/30"
        variants={floatingIcon}
        initial="rest"
        animate="float"
        transition={{ delay: 0.8, duration: 7.5 }}
      >
        <Bandage size={32} />
      </motion.div>

      <motion.div 
        className="absolute top-2/3 left-1/4 text-emerald-300/30"
        variants={floatingIcon}
        initial="rest"
        animate="float"
        transition={{ delay: 1.1, duration: 5.8 }}
      >
        <AlertCircle size={32} />
      </motion.div>

      <motion.div 
        className="absolute bottom-1/4 right-1/5 text-rose-300/30"
        variants={rotatingIcon}
        initial="rest"
        animate="rotate"
        transition={{ delay: 0.3 }}
      >
        <Ambulance size={32} />
      </motion.div>

      <div className="container mx-auto px-4 py-24 relative z-10">
        <motion.div
          className="max-w-md mx-auto"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="flex justify-center mb-6">
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="p-3 bg-white/10 backdrop-blur-sm rounded-full"
            >
              <Shield className="h-10 w-10 text-blue-400" fill="currentColor" />
            </motion.div>
          </motion.div>

          <Card className="border-blue-200/30 bg-white/95 shadow-2xl overflow-hidden backdrop-blur-sm">
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg blur opacity-15"
              animate={{
                opacity: [0.1, 0.15, 0.1],
                scale: [1, 1.01, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <div className="relative">
              <CardHeader className="text-center pb-6">
                <motion.div variants={itemVariants}>
                  <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    Medinet+
                  </CardTitle>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <CardDescription className="text-gray-600 mt-2 text-base">
                    Secure Healthcare Portal
                  </CardDescription>
                </motion.div>
              </CardHeader>
              
              <CardContent className="space-y-5 pb-8">
                <motion.div variants={itemVariants}>
                  <motion.div
                    variants={buttonVariants}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <Button 
                      onClick={() => navigate('/patient/login')}
                      className="w-full flex items-center justify-center py-6 bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium relative overflow-hidden group"
                    >
                      <motion.span 
                        className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-200"
                        transition={{ duration: 0.6 }}
                      />
                      <motion.div variants={iconVariants}>
                        <User className="mr-3 h-6 w-6" />
                      </motion.div>
                      Patient Portal
                    </Button>
                  </motion.div>
                </motion.div>
                
                <motion.div variants={itemVariants}>
                  <motion.div
                    variants={buttonVariants}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <Button 
                      onClick={() => navigate('/doctor/login')}
                      className="w-full flex items-center justify-center py-6 bg-teal-600 hover:bg-teal-700 text-white text-lg font-medium relative overflow-hidden group"
                    >
                      <motion.span 
                        className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-200"
                        transition={{ duration: 0.6 }}
                      />
                      <motion.div variants={iconVariants}>
                        <UserRound className="mr-3 h-6 w-6" />
                      </motion.div>
                      Medical Professional
                    </Button>
                  </motion.div>
                </motion.div>
              </CardContent>
            </div>
          </Card>

          <motion.div 
            className="text-center mt-8 text-white/80 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p>HIPAA-compliant secure access to healthcare services</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;