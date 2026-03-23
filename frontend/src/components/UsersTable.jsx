import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function UsersTable({ users = [], onManageUser }) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('createdAt');
  const [sortDir, setSortDir] = useState('desc');
  const [selected, setSelected] = useState([]);

  const filtered = users
    .filter(u =>
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (sortDir === 'asc') return valA > valB ? 1 : -1;
      return valA < valB ? 1 : -1;
    });

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const toggleSelect = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this user?')) onManageUser(id, 'delete');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full bg-[#050506] text-white font-['Outfit']"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="relative w-full md:w-96">
          <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-[#222433] border border-transparent rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5E6AD2] transition duration-300"
          />
        </div>
        <div className="flex items-center gap-3">
          {selected.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm(`Delete ${selected.length} users?`)) {
                  selected.forEach(id => onManageUser(id, 'delete'));
                  setSelected([]);
                }
              }}
              className="px-4 py-2 bg-red-600 hover:bg-red-500 active:scale-95 rounded-2xl transition duration-300"
            >
              Delete ({selected.length})
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl shadow-[0_8px_32px_0_rgba(94,106,210,0.2)]">
        <table className="min-w-full bg-[#222433] rounded-2xl">
          <thead className="border-b border-gray-800">
            <tr>
              <th className="p-4 text-left">
                <input
                  type="checkbox"
                  checked={selected.length === filtered.length && filtered.length > 0}
                  onChange={e => setSelected(e.target.checked ? filtered.map(u => u.id) : [])}
                  className="w-5 h-5 rounded border-gray-600 text-[#5E6AD2] focus:ring-[#5E6AD2]"
                />
              </th>
              <th
                className="p-4 text-left font-semibold cursor-pointer select-none"
                onClick={() => toggleSort('fullName')}
              >
                <div className="flex items-center gap-2">
                  Name
                  <Icon name={sortKey === 'fullName' && sortDir === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-4 h-4" />
                </div>
              </th>
              <th
                className="p-4 text-left font-semibold cursor-pointer select-none"
                onClick={() => toggleSort('email')}
              >
                <div className="flex items-center gap-2">
                  Email
                  <Icon name={sortKey === 'email' && sortDir === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-4 h-4" />
                </div>
              </th>
              <th
                className="p-4 text-left font-semibold cursor-pointer select-none"
                onClick={() => toggleSort('role')}
              >
                <div className="flex items-center gap-2">
                  Role
                  <Icon name={sortKey === 'role' && sortDir === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-4 h-4" />
                </div>
              </th>
              <th
                className="p-4 text-left font-semibold cursor-pointer select-none"
                onClick={() => toggleSort('createdAt')}
              >
                <div className="flex items-center gap-2">
                  Joined
                  <Icon name={sortKey === 'createdAt' && sortDir === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-4 h-4" />
                </div>
              </th>
              <th className="p-4 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filtered.map(u => (
                <motion.tr
                  key={u.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="border-b border-gray-800 hover:bg-[#2a2d42] transition duration-300"
                >
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={selected.includes(u.id)}
                      onChange={() => toggleSelect(u.id)}
                      className="w-5 h-5 rounded border-gray-600 text-[#5E6AD2] focus:ring-[#5E6AD2]"
                    />
                  </td>
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={u.avatar}
                      alt={u.fullName}
                      className="w-10 h-10 rounded-full object-cover"
                      onError={e => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/40x40/e2e8f0/64748b?text=U';
                      }}
                    />
                    <span className="font-medium">{u.fullName}</span>
                  </td>
                  <td className="p-4 text-gray-300">{u.email}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      u.role === 'admin' ? 'bg-red-900/30 text-red-300 border border-red-700' :
                      u.role === 'vendor' ? 'bg-blue-900/30 text-blue-300 border border-blue-700' :
                      'bg-green-900/30 text-green-300 border border-green-700'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4 text-gray-400 text-sm">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onManageUser(u.id, 'view')}
                        className="p-2 bg-[#5E6AD2]/20 hover:bg-[#5E6AD2]/30 active:scale-95 rounded-xl transition duration-300"
                        title="View"
                      >
                        <Icon name="Eye" className="w-5 h-5 text-[#5E6AD2]" />
                      </button>
                      <button
                        onClick={() => onManageUser(u.id, 'edit')}
                        className="p-2 bg-gray-700/50 hover:bg-gray-600/50 active:scale-95 rounded-xl transition duration-300"
                        title="Edit"
                      >
                        <Icon name="Edit" className="w-5 h-5 text-gray-300" />
                      </button>
                      <button
                        onClick={() => handleDelete(u.id)}
                        className="p-2 bg-red-900/30 hover:bg-red-800/40 active:scale-95 rounded-xl transition duration-300"
                        title="Delete"
                      >
                        <Icon name="Trash2" className="w-5 h-5 text-red-400" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 text-gray-400"
        >
          <Icon name="Users" className="w-12 h-12 mx-auto mb-4 text-gray-600" />
          <p>No users found.</p>
        </motion.div>
      )}
    </motion.div>
  );
}