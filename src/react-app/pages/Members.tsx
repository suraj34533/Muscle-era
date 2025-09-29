import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { useAPI } from '../hooks/useAPI';
import { 
  Users, 
  Search, 
  Calendar, 
  CreditCard,
  Phone,
  Mail,
  Crown,
  Shield,
  User,
  TrendingUp
} from 'lucide-react';

interface Member {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  membership_type: string;
  start_date: string;
  end_date: string;
  payment_status: string;
  created_at: string;
}

const getRoleIcon = (role: string) => {
  switch (role) {
    case 'owner': return Crown;
    case 'manager': return Shield;
    case 'employee': return User;
    default: return User;
  }
};

const getRoleColor = (role: string, theme: string) => {
  const colors = {
    owner: theme === 'dark' ? 'text-yellow-400 bg-yellow-400/20' : 'text-yellow-600 bg-yellow-100',
    manager: theme === 'dark' ? 'text-purple-400 bg-purple-400/20' : 'text-purple-600 bg-purple-100',
    employee: theme === 'dark' ? 'text-blue-400 bg-blue-400/20' : 'text-blue-600 bg-blue-100',
    member: theme === 'dark' ? 'text-green-400 bg-green-400/20' : 'text-green-600 bg-green-100',
  };
  return colors[role as keyof typeof colors] || colors.member;
};

const getStatusColor = (status: string, theme: string) => {
  switch (status) {
    case 'active':
      return theme === 'dark' ? 'text-green-400 bg-green-400/20' : 'text-green-600 bg-green-100';
    case 'expired':
      return theme === 'dark' ? 'text-red-400 bg-red-400/20' : 'text-red-600 bg-red-100';
    case 'pending':
      return theme === 'dark' ? 'text-yellow-400 bg-yellow-400/20' : 'text-yellow-600 bg-yellow-100';
    default:
      return theme === 'dark' ? 'text-gray-400 bg-gray-400/20' : 'text-gray-600 bg-gray-100';
  }
};

export default function Members() {
  const { theme } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const { data: members, loading, error } = useAPI<Member[]>('/api/members');
  const { data: memberCount } = useAPI<{ count: number }>('/api/members/count');

  const filteredMembers = members?.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || member.role === filterRole;
    const matchesStatus = filterStatus === 'all' || member.payment_status === filterStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className={`text-4xl md:text-6xl font-luxury font-bold mb-4 ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent'
            : 'bg-gradient-to-r from-orange-500 via-red-500 to-yellow-600 bg-clip-text text-transparent'
        }`} 
        style={{
          textShadow: theme === 'dark' 
            ? '0 0 40px rgba(6, 182, 212, 0.6)'
            : '0 0 40px rgba(251, 146, 60, 0.6)',
          transform: 'perspective(800px) rotateX(15deg)',
          filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3))',
        }}>
          MEMBER MANAGEMENT
        </h1>
        <p className={`text-xl font-elegant ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Total Members: {memberCount?.count || 0}
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { 
            title: 'Active Members', 
            value: filteredMembers?.filter(m => m.payment_status === 'active').length || 0,
            icon: Users,
            color: theme === 'dark' ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-green-500 to-teal-500'
          },
          { 
            title: 'New This Month', 
            value: filteredMembers?.filter(m => {
              const created = new Date(m.created_at);
              const thisMonth = new Date().getMonth();
              return created.getMonth() === thisMonth;
            }).length || 0,
            icon: TrendingUp,
            color: theme === 'dark' ? 'bg-gradient-to-r from-blue-500 to-cyan-600' : 'bg-gradient-to-r from-blue-500 to-indigo-500'
          },
          { 
            title: 'Premium Members', 
            value: filteredMembers?.filter(m => m.membership_type === 'premium').length || 0,
            icon: Crown,
            color: theme === 'dark' ? 'bg-gradient-to-r from-yellow-500 to-orange-600' : 'bg-gradient-to-r from-yellow-500 to-red-500'
          },
          { 
            title: 'Staff Members', 
            value: filteredMembers?.filter(m => ['employee', 'manager', 'owner'].includes(m.role)).length || 0,
            icon: Shield,
            color: theme === 'dark' ? 'bg-gradient-to-r from-purple-500 to-pink-600' : 'bg-gradient-to-r from-purple-500 to-indigo-500'
          },
        ].map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className={`p-6 rounded-2xl backdrop-blur-lg transition-all duration-300 hover:scale-105 ${
              theme === 'dark'
                ? 'bg-slate-800/50 border border-cyan-500/20 hover:border-cyan-500/40'
                : 'bg-white/70 border border-orange-200/50 hover:border-orange-300/60'
            } shadow-xl`}
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className={`font-semibold text-3xl mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {stat.value}
            </h3>
            <p className={`text-sm font-medium ${theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'}`}>
              {stat.title}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Search and Filter Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className={`p-6 rounded-2xl backdrop-blur-lg ${
          theme === 'dark'
            ? 'bg-slate-800/50 border border-cyan-500/20'
            : 'bg-white/70 border border-orange-200/50'
        }`}
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`} />
            <input
              type="text"
              placeholder="Search members..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-3 rounded-lg transition-all duration-200 ${
                theme === 'dark'
                  ? 'bg-slate-900/50 border border-slate-600 text-white focus:border-cyan-500'
                  : 'bg-white/80 border border-gray-300 text-gray-900 focus:border-orange-500'
              } focus:outline-none focus:ring-2 focus:ring-opacity-50 ${
                theme === 'dark' ? 'focus:ring-cyan-500' : 'focus:ring-orange-500'
              }`}
            />
          </div>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className={`px-4 py-3 rounded-lg transition-all duration-200 ${
              theme === 'dark'
                ? 'bg-slate-900/50 border border-slate-600 text-white focus:border-cyan-500'
                : 'bg-white/80 border border-gray-300 text-gray-900 focus:border-orange-500'
            } focus:outline-none focus:ring-2 focus:ring-opacity-50 ${
              theme === 'dark' ? 'focus:ring-cyan-500' : 'focus:ring-orange-500'
            }`}
          >
            <option value="all">All Roles</option>
            <option value="member">Members</option>
            <option value="employee">Employees</option>
            <option value="manager">Managers</option>
            <option value="owner">Owners</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className={`px-4 py-3 rounded-lg transition-all duration-200 ${
              theme === 'dark'
                ? 'bg-slate-900/50 border border-slate-600 text-white focus:border-cyan-500'
                : 'bg-white/80 border border-gray-300 text-gray-900 focus:border-orange-500'
            } focus:outline-none focus:ring-2 focus:ring-opacity-50 ${
              theme === 'dark' ? 'focus:ring-cyan-500' : 'focus:ring-orange-500'
            }`}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </motion.div>

      {/* Members List */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className={`rounded-3xl backdrop-blur-lg border ${
          theme === 'dark'
            ? 'bg-slate-800/40 border-cyan-500/20'
            : 'bg-white/60 border-orange-200/50'
        } shadow-xl overflow-hidden`}
      >
        {loading ? (
          <div className="p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-cyan-500 mx-auto mb-4"></div>
            <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Loading members...</p>
          </div>
        ) : error ? (
          <div className="p-12 text-center">
            <p className="text-red-500 mb-4">Error loading members: {error}</p>
          </div>
        ) : filteredMembers && filteredMembers.length > 0 ? (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredMembers.map((member, index) => {
              const RoleIcon = getRoleIcon(member.role);
              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.05, duration: 0.6 }}
                  className={`p-6 transition-all duration-300 hover:scale-[1.01] ${
                    theme === 'dark'
                      ? 'hover:bg-slate-700/30'
                      : 'hover:bg-white/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                        theme === 'dark'
                          ? 'bg-gradient-to-br from-cyan-500 to-blue-600'
                          : 'bg-gradient-to-br from-orange-500 to-red-500'
                      } shadow-lg`}>
                        <RoleIcon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className={`text-xl font-bold ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}>
                          {member.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className={`text-sm ${
                            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                          }`}>
                            {member.email}
                          </span>
                        </div>
                        {member.phone && (
                          <div className="flex items-center gap-2 mt-1">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span className={`text-sm ${
                              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                              {member.phone}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="text-right space-y-2">
                      <div className="flex gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getRoleColor(member.role, theme)}`}>
                          {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(member.payment_status, theme)}`}>
                          {member.payment_status.charAt(0).toUpperCase() + member.payment_status.slice(1)}
                        </span>
                      </div>
                      {member.membership_type && (
                        <div className="flex items-center gap-2 text-sm">
                          <CreditCard className="w-4 h-4 text-gray-400" />
                          <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                            {member.membership_type}
                          </span>
                        </div>
                      )}
                      {member.end_date && (
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                            Expires: {new Date(member.end_date).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className={`p-12 text-center ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg">No members found</p>
            <p className="text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
