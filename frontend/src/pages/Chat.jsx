import React,{useState,useEffect}from'react';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';

const fake={
  uuid:()=>faker.string?.uuid?.()||Math.random().toString(36).slice(2),
  fullName:()=>faker.person?.fullName?.()||'Admin User',
  email:()=>faker.internet?.email?.()||'user@example.com',
  recentDate:()=>faker.date?.recent?.()?.toISOString?.()||new Date().toISOString(),
  sentence:()=>faker.lorem?.sentence?.()||'Hello there',
  paragraph:()=>faker.lorem?.paragraph?.()||'How can I help you today?',
  avatar:()=>'https://placehold.co/32x32/e2e8f0/64748b?text=U'
};

const generateMockMessages=(count=20)=>Array.from({length:count},(_,i)=>({
  id:fake.uuid(),
  senderId:i%3===0?1:2,
  receiverId:i%3===0?2:1,
  messageType:i%4===0?'image':i%5===0?'video':'text',
  message:fake.sentence(),
  fileUrl:i%4===0?'https://images.pexels.com/photos/6214965/pexels-photo-6214965.jpeg':i%5===0?'https://images.pexels.com/photos/6193572/pexels-photo-6193572.jpeg':null,
  timestamp:fake.recentDate()
}));

const Icon=({name,...props})=>{
  const LucideIcon=Icons?.[name]||Icons.HelpCircle;
  return<LucideIcon {...props}/>;
};

export default function Chat(){
  const [messages,setMessages]=useState(()=>generateMockMessages(20));
  const [user,setUser]=useState({id:1,name:'You',avatar:fake.avatar()});
  const [admin,setAdmin]=useState({id:2,name:fake.fullName(),avatar:fake.avatar(),status:'Online'});

  const handleSendMessage=({text,attachments,timestamp})=>{
    const newMsg={
      id:fake.uuid(),
      senderId:user.id,
      receiverId:admin.id,
      messageType:attachments?.length?'file':'text',
      message:text,
      fileUrl:attachments?.[0]?.url||null,
      timestamp
    };
    setMessages(prev=>[...prev,newMsg]);
    setTimeout(()=>{
      const reply={
        id:fake.uuid(),
        senderId:admin.id,
        receiverId:user.id,
        messageType:'text',
        message:fake.paragraph(),
        fileUrl:null,
        timestamp:new Date().toISOString()
      };
      setMessages(prev=>[...prev,reply]);
    },1200);
  };

  const handleLogout=()=>{
    setUser(null);
    window.location.href='/login';
  };

  return(
    <div className="min-h-screen bg-[#050506] text-white font-['Outfit']">
      <Header user={user} onLogout={handleLogout}/>
      <main className="container mx-auto px-4 md:px-6 py-8 h-[calc(100vh-160px)]">
        <div className="max-w-4xl mx-auto h-full">
          <motion.div
            initial={{opacity:0,y:20}}
            animate={{opacity:1,y:0}}
            className="bg-[#222433] rounded-2xl shadow-[0_0_40px_-10px_#5E6AD2] h-full overflow-hidden"
          >
            <ChatWidget
              messages={messages}
              onSendMessage={handleSendMessage}
              user={user}
              otherUser={admin}
            />
          </motion.div>
        </div>
      </main>
      <Footer/>
    </div>
  );
}