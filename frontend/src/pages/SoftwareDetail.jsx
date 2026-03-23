import React,{useState} from 'react';
import {motion} from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from "@faker-js/faker";
import {useParams,useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SoftwareDetailMedia from '../components/SoftwareDetailMedia';

const fake={
  uuid:()=>faker.string?.uuid?.()||Math.random().toString(36).slice(2),
  productName:()=>faker.commerce?.productName?.()||"Sample Software",
  productDescription:()=>faker.commerce?.productDescription?.()||"A great product for everyday use.",
  paragraphs:(c=5)=>faker.lorem?.paragraphs?.(c)||"Lorem ipsum dolor sit amet.",
  recentDate:()=>faker.date?.recent?.()?.toISOString?.()||new Date().toISOString(),
  price:()=>parseFloat(faker.commerce?.price?.()||"29.99"),
  companyName:()=>faker.company?.name?.()||"Acme Inc.",
  amount:()=>faker.finance?.amount?.()||"99.99"
};

const Icon=({name,...p})=>{const I=Icons?.[name]||Icons.HelpCircle;return<I {...p}/>};

const generateSoftwareDetail=id=>({id,title:fake.productName(),description:fake.paragraphs(3),images:["https://images.pexels.com/photos/247791/pexels-photo-247791.png","https://images.pexels.com/photos/276452/pexels-photo-276452.jpeg","https://images.pexels.com/photos/247791/pexels-photo-247791.png"],video:"https://images.pexels.com/photos/1767783/pexels-photo-1767783.jpeg",price:fake.price(),company:fake.companyName(),downloadUrl:"https://example.com/download",fileSize:"24.5 MB",fileType:".exe",version:"v2.1.0",releasedAt:fake.recentDate()});

export default function SoftwareDetail(){const{id}=useParams();const nav=useNavigate();const[software]=useState(()=>generateSoftwareDetail(id));
const handleDownload=()=>{console.log('Downloading:',software.title);window.open(software.downloadUrl,'_blank')};
const handleLogout=()=>{console.log('Logout')};const user={id:1,name:"John Doe",email:"john@example.com",avatar:"https://placehold.co/32x32/e2e8f0/64748b?text=U",role:"user"};
return(<div className="min-h-screen bg-[#050506] text-white font-['Outfit']"><Header user={user} onLogout={handleLogout}/><div className="container mx-auto px-4 md:px-6 py-12 md:py-24"><motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="max-w-6xl mx-auto"><div className="grid lg:grid-cols-2 gap-12"><div><SoftwareDetailMedia images={software.images} video={software.video}/></div><div className="space-y-6"><div className="bg-[#222433] rounded-2xl p-8 shadow-[0_8px_32px_0_rgba(94,106,210,0.2)]"><h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{software.title}</h1><p className="text-gray-400 mb-4">by {software.company}</p><p className="text-gray-300 leading-relaxed mb-6">{software.description}</p><div className="space-y-3 mb-6"><div className="flex items-center justify-between"><span className="text-gray-400">Version</span><span className="text-white font-medium">{software.version}</span></div><div className="flex items-center justify-between"><span className="text-gray-400">File Size</span><span className="text-white font-medium">{software.fileSize}</span></div><div className="flex items-center justify-between"><span className="text-gray-400">File Type</span><span className="text-white font-medium">{software.fileType}</span></div><div className="flex items-center justify-between"><span className="text-gray-400">Released</span><span className="text-white font-medium">{new Date(software.releasedAt).toLocaleDateString()}</span></div></div><div className="flex items-center justify-between mb-6"><span className="text-2xl font-bold text-white">${software.price.toFixed(2)}</span><span className="text-green-400 text-sm">✓ Available</span></div><button onClick={handleDownload} className="w-full px-6 py-3 bg-[#5E6AD2] text-white rounded-2xl hover:bg-[#4a54c0] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"><Icon name="Download" size={20}/>Download Now</button></div><div className="bg-[#222433] rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-4">System Requirements</h3><ul className="space-y-2 text-gray-300"><li className="flex items-center gap-2"><Icon name="CheckCircle" size={16} className="text-green-400"/>Windows 10 or later</li><li className="flex items-center gap-2"><Icon name="CheckCircle" size={16} className="text-green-400"/>4 GB RAM minimum</li><li className="flex items-center gap-2"><Icon name="CheckCircle" size={16} className="text-green-400"/>500 MB free space</li><li className="flex items-center gap-2"><Icon name="CheckCircle" size={16} className="text-green-400"/>Internet connection</li></ul></div></div></div></motion.div></div><Footer/></div>);}