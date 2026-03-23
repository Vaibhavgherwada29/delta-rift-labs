import React,{useState} from 'react';
import {motion} from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from "@faker-js/faker";
import {useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SoftwareCard from '../components/SoftwareCard';

const fake={
  uuid:()=>faker.string?.uuid?.()||Math.random().toString(36).slice(2),
  productName:()=>faker.commerce?.productName?.()||"Sample Software",
  productDescription:()=>faker.commerce?.productDescription?.()||"A great product for everyday use.",
  recentDate:()=>faker.date?.recent?.()?.toISOString?.()||new Date().toISOString(),
  price:()=>parseFloat(faker.commerce?.price?.()||"29.99"),
  companyName:()=>faker.company?.name?.()||"Acme Inc."
};

const Icon=({name,...p})=>{const I=Icons?.[name]||Icons.HelpCircle;return<I {...p}/>};

const generateSoftware=(c=12)=>Array.from({length:c},()=>({id:fake.uuid(),title:fake.productName(),description:fake.productDescription(),images:["https://images.pexels.com/photos/240566/pexels-photo-240566.jpeg"],video:Math.random()>0.3?"https://images.pexels.com/photos/1767783/pexels-photo-1767783.jpeg":null,price:fake.price(),company:fake.companyName(),createdAt:fake.recentDate()}));

export default function Marketplace(){const nav=useNavigate();const[software,setSoftware]=useState(()=>generateSoftware(12));
const handleCardClick=id=>nav(`/marketplace/${id}`);
const handleLogout=()=>{console.log('Logout')};const user={id:1,name:"John Doe",email:"john@example.com",avatar:"https://placehold.co/32x32/e2e8f0/64748b?text=U",role:"user"};
return(<div className="min-h-screen bg-[#050506] text-white font-['Outfit']"><Header user={user} onLogout={handleLogout}/><div className="container mx-auto px-4 md:px-6 py-12 md:py-24"><motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="max-w-7xl mx-auto"><div className="text-center mb-12"><h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white to-[#5E6AD2] bg-clip-text text-transparent mb-4">Software Marketplace</h1><p className="text-gray-400 text-lg max-w-2xl mx-auto">Discover and download premium software from trusted vendors</p></div><div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">{software.map(s=>(<motion.div key={s.id} whileHover={{y:-4}}><SoftwareCard {...s} onClick={()=>handleCardClick(s.id)}/></motion.div>))}</div></motion.div></div><Footer/></div>);}