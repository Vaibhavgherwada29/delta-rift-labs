import React,{useState} from 'react';
import {motion} from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from "@faker-js/faker";
import Header from '../components/Header';
import Footer from '../components/Footer';

const fake={
  uuid:()=>faker.string?.uuid?.()||Math.random().toString(36).slice(2),
  productName:()=>faker.commerce?.productName?.()||"Sample Software",
  productDescription:()=>faker.commerce?.productDescription?.()||"A great product.",
  recentDate:()=>faker.date?.recent?.()?.toISOString?.()||new Date().toISOString(),
  price:()=>parseFloat(faker.commerce?.price?.()||"29.99"),
  avatar:()=>"https://placehold.co/150x150/e2e8f0/64748b?text=User"
};

const Icon=({name,...p})=>{const I=Icons?.[name]||Icons.HelpCircle;return<I {...p}/>};

const generateDownloads=(c=6)=>Array.from({length:c},()=>({id:fake.uuid(),name:fake.productName(),description:fake.productDescription(),downloadedAt:fake.recentDate(),price:fake.price(),image:"https://images.pexels.com/photos/240566/pexels-photo-240566.jpeg"}));

export default function UserProfile(){const[downloads,setDownloads]=useState(()=>generateDownloads(6));
const handleLogout=()=>{console.log('Logout')};const user={id:1,name:"John Doe",email:"john@example.com",phone:"+1 234 567 8900",avatar:fake.avatar(),role:"user"};
return(<div className="min-h-screen bg-[#050506] text-white font-['Outfit']"><Header user={user} onLogout={handleLogout}/><div className="container mx-auto px-4 md:px-6 py-12 md:py-24"><motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="max-w-4xl mx-auto"><div className="bg-[#222433] rounded-2xl p-8 mb-12 shadow-[0_8px_32px_0_rgba(94,106,210,0.2)]"><div className="flex items-center gap-6 mb-6"><img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full object-cover" onError={(e)=>(e.target.src='https://placehold.co/96x96/e2e8f0/64748b?text=U')}/><div><h1 className="text-3xl font-bold text-white">{user.name}</h1><p className="text-gray-400">{user.email}</p><p className="text-gray-500 text-sm">{user.phone}</p></div></div><button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-red-900/30 text-red-300 border border-red-700 hover:bg-red-800/40 active:scale-95 transition-all duration-300"><Icon name="LogOut" size={16}/>Logout</button></div><div><h2 className="text-2xl font-bold mb-6">Your Downloads</h2>{downloads.length===0?(<p className="text-gray-400">No downloads yet.</p>):(<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{downloads.map(d=>(<motion.div key={d.id} whileHover={{scale:1.02}} className="bg-[#222433] rounded-2xl p-6 border border-transparent hover:border-[#5E6AD2] transition-all duration-300"><img src={d.image} alt={d.name} className="w-full h-32 object-cover rounded-2xl mb-4" onError={(e)=>(e.target.src='https://placehold.co/400x300/222433/eaeaea?text=Software')}/><h3 className="text-lg font-semibold text-white mb-2">{d.name}</h3><p className="text-gray-400 text-sm mb-4 line-clamp-2">{d.description}</p><div className="flex items-center justify-between text-sm text-gray-500"><span>{new Date(d.downloadedAt).toLocaleDateString()}</span><span>${d.price.toFixed(2)}</span></div></motion.div>))}</div>)}</div></motion.div></div><Footer/></div>);}