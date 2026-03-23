import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { formatDistance } from 'date-fns';
import { faker } from '@faker-js/faker';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'Admin User',
  email: () => faker.internet?.email?.() || 'user@example.com',
  recentDate: () => faker.date?.recent?.({ days: 7 })?.toISOString?.() || new Date().toISOString(),
  sentence: () => faker.lorem?.sentence?.() || 'System notification received.',
  amount: () => parseFloat(faker.finance?.amount?.() || '99.99'),
  companyName: () => faker.company?.name?.() || 'TechCorp Inc.',
  productName: () => faker.commerce?.productName?.() || 'Premium Software',
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function NotificationPanel({ notifications = [], onMarkRead }) {
  const [filter, setFilter] = useState('all');

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'read') return n.read;
    return true;
  });

  const getIcon = (type) => {
    switch (type) {
      case 'registration': return 'UserPlus';
      case 'payment': return 'CreditCard';
      case 'message': return 'MessageSquare';
      case 'purchase': return 'ShoppingBag';
      default: return 'Bell';
    }
  };

  const getColor = (type) => {
    switch (type) {
      case 'registration': return 'text-green-400';
      case 'payment': return 'text-yellow-400';
      case 'message': return 'text-blue-400';
      case 'purchase': return 'text-purple-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-[#050506] text-white rounded-2xl shadow-[0_0_40px_rgba(94,106,210,0.2)] backdrop-blur-xl border border-[#222433]">
      <div className="flex items-center justify-between p-6 border-b border-[#222433]">
        <h2 className="text-xl font-semibold tracking-tight">Notifications</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 text-sm rounded-full transition-colors duration-300 ${filter === 'all' ? 'bg-[#5E6AD2] text-white' : 'bg-[#222433] hover:bg-[#333544]'}`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-3 py-1 text-sm rounded-full transition-colors duration-300 ${filter === 'unread' ? 'bg-[#5E6AD2] text-white' : 'bg-[#222433] hover:bg-[#333544]'}`}
          >
            Unread
          </button>
          <button
            onClick={() => setFilter('read')}
            className={`px-3 py-1 text-sm rounded-full transition-colors duration-300 ${filter === 'read' ? 'bg-[#5E6AD2] text-white' : 'bg-[#222433] hover:bg-[#333544]'}`}
          >
            Read
          </button>
        </div>
      </div>

      <div className="max-h-[60vh] overflow-y-auto">
        <AnimatePresence>
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="p-12 text-center text-gray-400"
            >
              <Icon name="Inbox" className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-sm">No notifications</p>
            </motion.div>
          ) : (
            filtered.map((n, i) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`flex items-start gap-4 p-4 border-b border-[#222433] hover:bg-[#111114] transition-colors duration-300 cursor-pointer ${!n.read ? 'bg-[#0A0A0C]' : ''}`}
                onClick={() => onMarkRead(n.id)}
              >
                <div className={`mt-1 ${getColor(n.type)}`}>
                  <Icon name={getIcon(n.type)} className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{n.title}</p>
                  <p className="text-xs text-gray-400 mt-1">{n.message}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {formatDistance(new Date(n.timestamp), new Date(), { addSuffix: true })}
                  </p>
                </div>
                {!n.read && (
                  <div className="w-2 h-2 bg-[#5E6AD2] rounded-full animate-pulse" />
                )}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 border-t border-[#222433]">
        <button
          onClick={() => notifications.forEach(n => onMarkRead(n.id))}
          className="w-full py-2 text-sm text-center text-gray-400 hover:text-white transition-colors duration-300"
        >
          Mark all as read
        </button>
      </div>
    </div>
  );
}