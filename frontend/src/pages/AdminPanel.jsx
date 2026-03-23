import React,{useState} from 'react';
import {motion,AnimatePresence} from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from "@faker-js/faker";
import UsersTable from '../components/UsersTable';
import SoftwareUploadForm from '../components/SoftwareUploadForm';
import NewsEditor from '../components/NewsEditor';
import NotificationPanel from '../components/NotificationPanel';

const fake={
  uuid:()=>faker.string?.uuid?.()||Math.random().toString(36).slice(2),
  fullName:()=>faker.person?.fullName?.()||"Admin User",
  email:()=>faker.internet?.email?.()||"admin@example.com",
  phone:()=>faker.phone?.number?.()||"+1 000 000 0000",
  recentDate:()=>faker.date?.recent?.()?.toISOString?.()||new Date().toISOString(),
  sentence:()=>faker.lorem?.sentence?.()||"System notification received.",
  amount:()=>parseFloat(faker.finance?.amount?.()||"99.99"),
  productName:()=>faker.commerce?.productName?.()||"Sample Software",
  productDescription:()=>faker.commerce?.productDescription?.()||"A great product for everyday use.",
  price:()=>parseFloat(faker.commerce?.price?.()||"29.99"),
  companyName:()=>faker.company?.name?.()||"Acme Inc.",
  catchPhrase:()=>faker.company?.catchPhrase?.()||"Innovative solutions for modern problems.",
  paragraph:()=>faker.lorem?.paragraph?.()||"Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  paragraphs:(c=3)=>faker.lorem?.paragraphs?.(c)||"Lorem ipsum dolor sit amet.",
  int:(o={min:1,max:1000})=>faker.number?.int?.(o)||Math.floor(Math.random()*1000),
  avatar:()=>"https://placehold.co/150x150/e2e8f0/64748b?text=User"
};

const Icon=({name,...p})=>{const I=Icons?.[name]||Icons.HelpCircle;return<I {...p}/>};

const generateUsers=(c=10)=>Array.from({length:c},()=>({id:fake.uuid(),fullName:fake.fullName(),email:fake.email(),phone:fake.phone(),role:['admin','vendor','user'][Math.floor(Math.random()*3)],avatar:fake.avatar(),createdAt:fake.recentDate()}));
const generateNotifications=(c=5)=>Array.from({length:c},()=>({id:fake.uuid(),type:['registration','payment','message'][Math.floor(Math.random()*3)],title:fake.sentence(),message:fake.sentence(),timestamp:fake.recentDate(),read:Math.random()>0.5}));

export default function AdminPanel(){const[tab,setTab]=useState('users');const[users,setUsers]=useState(()=>generateUsers(10));const[notifications,setNotifications]=useState(()=>generateNotifications(5));
const handleManageUser=(id,action)=>{if(action==='delete')setUsers(p=>p.filter(u=>u.id!==id));};
const handleUploadSoftware=(d)=>{console.log('Software uploaded:',d);};
const handlePostNews=(d)=>{console.log('News posted:',d);};
const handleMarkRead=(id)=>{setNotifications(p=>p.map(n=>n.id===id?{...n,read:true}:n));};
const tabs=[{id:'users',label:'Users',icon:'Users'},{id:'software',label:'Software',icon:'Package'},{id:'news',label:'News',icon:'FileText'},{id:'notifications',label:'Notifications',icon:'Bell'}];
return(<div className="min-h-screen bg-[#050506] text-white font-['Outfit']"><div className="container mx-auto px-4 md:px-6 py-12"><motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="max-w-7xl mx-auto"><div className="flex items-center justify-between mb-8"><h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-[#5E6AD2] bg-clip-text text-transparent">Admin Dashboard</h1><div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"/><span className="text-sm text-gray-300">Live</span></div></div><div className="flex flex-wrap gap-2 mb-8">{tabs.map(t=>(<button key={t.id} onClick={()=>setTab(t.id)} className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-all duration-300 ${tab===t.id?'bg-[#5E6AD2] text-white':'bg-[#222433] hover:bg-[#333544]'}`}><Icon name={t.icon} size={16}/>{t.label}</button>))}</div><AnimatePresence mode="wait">{tab==='users'&&<motion.div key="users" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}><UsersTable users={users} onManageUser={handleManageUser}/></motion.div>}{tab==='software'&&<motion.div key="software" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}><SoftwareUploadForm onSubmit={handleUploadSoftware}/></motion.div>}{tab==='news'&&<motion.div key="news" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}><NewsEditor onSubmit={handlePostNews}/></motion.div>}{tab==='notifications'&&<motion.div key="notifications" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}><NotificationPanel notifications={notifications} onMarkRead={handleMarkRead}/></motion.div>}</AnimatePresence></motion.div></div></div>);}