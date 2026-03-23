import React,{useState} from 'react';
import {motion} from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from "@faker-js/faker";
import Header from '../components/Header';
import Footer from '../components/Footer';
import PaymentUpload from '../components/PaymentUpload';

const fake={
  uuid:()=>faker.string?.uuid?.()||Math.random().toString(36).slice(2),
  recentDate:()=>faker.date?.recent?.()?.toISOString?.()||new Date().toISOString(),
  amount:()=>parseFloat(faker.finance?.amount?.()||"99.99")
};

const Icon=({name,...p})=>{const I=Icons?.[name]||Icons.HelpCircle;return<I {...p}/>};

const generateUploads=(c=3)=>Array.from({length:c},()=>({id:fake.uuid(),url:"https://images.pexels.com/photos/6214459/pexels-photo-6214459.jpeg",timestamp:fake.recentDate(),amount:fake.amount(),status:['pending','approved','rejected'][Math.floor(Math.random()*3)]}));

export default function Payment(){const[uploads,setUploads]=useState(()=>generateUploads(3));
const handleUploadProof=file=>{const newUpload={id:fake.uuid(),url:URL.createObjectURL(file),timestamp:new Date().toISOString(),amount:99.99,status:'pending'};setUploads(p=>[newUpload,...p]);console.log('Uploading proof:',file)};
const handleLogout=()=>{console.log('Logout')};const user={id:1,name:"John Doe",email:"john@example.com",avatar:"https://placehold.co/32x32/e2e8f0/64748b?text=U",role:"user"};
return(<div className="min-h-screen bg-[#050506] text-white font-['Outfit']"><Header user={user} onLogout={handleLogout}/><PaymentUpload uploads={uploads} onUploadProof={handleUploadProof}/><Footer/></div>);}