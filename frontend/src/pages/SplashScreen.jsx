import React,{useEffect} from 'react';
import {motion} from 'framer-motion';
import {useNavigate} from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon=({name,...p})=>{const I=Icons?.[name]||Icons.HelpCircle;return<I {...p}/>};

export default function SplashScreen(){const nav=useNavigate();
useEffect(()=>{const t=setTimeout(()=>nav('/login'),2500);return()=>clearTimeout(t);},[nav]);
return(<div className="min-h-screen bg-[#050506] flex items-center justify-center overflow-hidden"><motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:0.8,ease:'easeOut'}} className="text-center"><motion.div animate={{rotate:360}} transition={{duration:2,repeat:Infinity,ease:'linear',repeatType:'loop'}} className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#5E6AD2] to-[#7B8BFF] flex items-center justify-center shadow-[0_0_40px_#5E6AD2]"><Icon name="Code" size={48} className="text-white"/></motion.div><motion.h1 initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.3,duration:0.8}} className="text-3xl md:text-5xl font-bold text-white mb-2">Softcode Hub+</motion.h1><motion.p initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.5,duration:0.8}} className="text-gray-400">Loading your experience...</motion.p></motion.div></div>);}