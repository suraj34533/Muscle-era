import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { 
  CreditCard, 
  Check, 
  Star,
  Clock,
  Gift,
  Zap,
  Crown,
  Shield
} from 'lucide-react';

interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  price: number;
  originalPrice?: number;
  features: string[];
  popular?: boolean;
  premium?: boolean;
  color: string;
  icon: React.ElementType;
  savings?: string;
}

const membershipPlans: MembershipPlan[] = [
  {
    id: '1month',
    name: 'Starter',
    duration: '1 Month',
    price: 79,
    features: [
      'Access to gym equipment',
      'Basic group classes',
      'Locker rental',
      'Mobile app access',
      'Standard support'
    ],
    color: 'from-blue-500 to-cyan-600',
    icon: Clock,
  },
  {
    id: '3months',
    name: 'Committed',
    duration: '3 Months',
    price: 199,
    originalPrice: 237,
    savings: 'Save $38',
    features: [
      'Everything in Starter',
      'All group classes',
      'Personal training session (1x)',
      'Nutrition consultation',
      'Priority booking',
      'Guest passes (2x/month)'
    ],
    popular: true,
    color: 'from-orange-500 to-red-600',
    icon: Gift,
  },
  {
    id: '6months',
    name: 'Dedicated',
    duration: '6 Months',
    price: 359,
    originalPrice: 474,
    savings: 'Save $115',
    features: [
      'Everything in Committed',
      'Personal training (2x/month)',
      'Body composition analysis',
      'Custom workout plans',
      'Priority class booking',
      'Guest passes (4x/month)',
      'Supplement discounts (10%)'
    ],
    color: 'from-purple-500 to-indigo-600',
    icon: Zap,
  },
  {
    id: '9months',
    name: 'Elite',
    duration: '9 Months',
    price: 499,
    originalPrice: 711,
    savings: 'Save $212',
    features: [
      'Everything in Dedicated',
      'Personal training (3x/month)',
      'Advanced analytics',
      'Meal planning service',
      'Recovery sessions',
      'Guest passes (6x/month)',
      'Supplement discounts (15%)',
      'VIP locker access'
    ],
    color: 'from-yellow-500 to-orange-600',
    icon: Star,
  },
  {
    id: '12months',
    name: 'Champion',
    duration: '1 Year',
    price: 599,
    originalPrice: 948,
    savings: 'Save $349',
    features: [
      'Everything in Elite',
      'Unlimited personal training',
      'Exclusive classes',
      'Personalized nutrition',
      'Recovery & spa access',
      'Unlimited guest passes',
      'Supplement discounts (20%)',
      'VIP concierge service',
      'Annual health assessment'
    ],
    premium: true,
    color: 'from-gradient-to-r from-amber-400 via-yellow-500 to-yellow-600',
    icon: Crown,
  },
];

export default function Membership() {
  const { theme } = useTheme();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showPayment, setShowPayment] = useState(false);

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    setShowPayment(true);
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className={`text-5xl md:text-7xl font-luxury font-bold mb-4 ${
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
          MEMBERSHIP
        </h1>
        <p className={`text-xl font-elegant ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Choose Your Perfect Fitness Journey
        </p>
      </motion.div>

      {/* Current Membership Status */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className={`p-8 rounded-3xl backdrop-blur-lg border-2 ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-green-900/40 to-emerald-900/40 border-green-500/50'
            : 'bg-gradient-to-r from-green-100/80 to-emerald-100/80 border-green-300'
        } shadow-2xl`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`p-4 rounded-full ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                : 'bg-gradient-to-r from-green-500 to-teal-500'
            }`}>
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-green-300' : 'text-green-700'
              }`}>
                Current Plan: Committed (3 Months)
              </h3>
              <p className={`text-lg ${
                theme === 'dark' ? 'text-green-400' : 'text-green-600'
              }`}>
                Active until March 15, 2024 • 45 days remaining
              </p>
            </div>
          </div>
          <motion.button
            className={`px-6 py-3 rounded-xl font-semibold ${
              theme === 'dark'
                ? 'bg-green-500/20 text-green-300 hover:bg-green-500/30'
                : 'bg-green-500/20 text-green-700 hover:bg-green-500/30'
            } transition-all duration-200`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Renew Early & Save
          </motion.button>
        </div>
      </motion.div>

      {/* Membership Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {membershipPlans.map((plan, index) => {
          const Icon = plan.icon;
          const monthlyPrice = plan.price / parseInt(plan.duration.split(' ')[0]);
          
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`relative group cursor-pointer ${
                plan.premium ? 'lg:col-span-1 xl:col-span-1' : ''
              }`}
              style={{
                transform: 'perspective(1000px)',
                transformStyle: 'preserve-3d',
              }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                rotateX: 5,
                z: 50
              }}
              onClick={() => handleSelectPlan(plan.id)}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <span className={`px-4 py-1 rounded-full text-sm font-bold text-white ${
                    theme === 'dark'
                      ? 'bg-gradient-to-r from-orange-500 to-red-600'
                      : 'bg-gradient-to-r from-orange-500 to-red-500'
                  } shadow-lg`}>
                    Most Popular
                  </span>
                </div>
              )}

              {/* Premium Badge */}
              {plan.premium && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <span className={`px-4 py-1 rounded-full text-sm font-bold text-white ${
                    theme === 'dark'
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-600'
                      : 'bg-gradient-to-r from-yellow-500 to-red-500'
                  } shadow-lg`}>
                    Premium
                  </span>
                </div>
              )}

              {/* 3D Card Container */}
              <div 
                className={`relative h-full min-h-[500px] rounded-3xl backdrop-blur-lg border-2 overflow-hidden transition-all duration-500 ${
                  plan.popular || plan.premium
                    ? theme === 'dark'
                      ? 'bg-gradient-to-br from-slate-800/80 via-slate-900/60 to-slate-800/80 border-orange-500/50 hover:border-orange-400/70'
                      : 'bg-gradient-to-br from-white/90 via-orange-50/50 to-white/90 border-orange-300/60 hover:border-orange-400/80'
                    : theme === 'dark'
                      ? 'bg-gradient-to-br from-slate-800/60 via-slate-900/40 to-slate-800/60 border-cyan-500/30 hover:border-cyan-400/60'
                      : 'bg-gradient-to-br from-white/70 via-blue-50/30 to-white/70 border-blue-200/50 hover:border-blue-300/80'
                }`}
                style={{
                  boxShadow: theme === 'dark'
                    ? '0 25px 80px rgba(6, 182, 212, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                    : '0 25px 80px rgba(251, 146, 60, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
                  transform: 'translateZ(20px)',
                }}
              >
                {/* Animated Background Gradient */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
                />
                
                {/* Floating Icon */}
                <div className="absolute top-6 right-6 z-10">
                  <motion.div
                    className={`p-3 rounded-full ${
                      theme === 'dark'
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600'
                        : 'bg-gradient-to-r from-orange-500 to-red-500'
                    }`}
                    whileHover={{ scale: 1.1, rotate: 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                </div>

                {/* Card Content */}
                <div className="relative z-10 p-8 h-full flex flex-col">
                  {/* Header */}
                  <div className="mb-6">
                    <h3 className={`text-2xl font-bold mb-2 ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}
                    style={{
                      textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
                    }}>
                      {plan.name}
                    </h3>
                    <p className={`text-lg ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {plan.duration}
                    </p>
                  </div>

                  {/* Pricing */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className={`text-4xl font-bold ${
                        theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
                      }`}>
                        ${plan.price}
                      </span>
                      {plan.originalPrice && (
                        <span className={`text-lg line-through ${
                          theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                        }`}>
                          ${plan.originalPrice}
                        </span>
                      )}
                    </div>
                    <p className={`text-sm ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      ${monthlyPrice.toFixed(0)}/month
                    </p>
                    {plan.savings && (
                      <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-semibold ${
                        theme === 'dark'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-green-500/20 text-green-600'
                      }`}>
                        {plan.savings}
                      </span>
                    )}
                  </div>

                  {/* Features */}
                  <div className="flex-1 mb-6">
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                            theme === 'dark' ? 'text-green-400' : 'text-green-600'
                          }`} />
                          <span className={`text-sm ${
                            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                          }`}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    className={`w-full py-4 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 ${
                      plan.popular || plan.premium
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700'
                        : theme === 'dark'
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700'
                          : 'bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Choose Plan
                  </motion.button>
                </div>

                {/* 3D Edge Effect */}
                <div 
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.1) 100%)',
                    transform: 'translateZ(1px)',
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Payment Modal */}
      {showPayment && selectedPlan && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowPayment(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`max-w-md w-full rounded-3xl backdrop-blur-lg border ${
              theme === 'dark'
                ? 'bg-slate-800/90 border-cyan-500/30'
                : 'bg-white/90 border-orange-200/50'
            } p-8`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-6">
              <h3 className={`text-2xl font-bold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                Complete Your Purchase
              </h3>
              <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Selected: {membershipPlans.find(p => p.id === selectedPlan)?.name} Plan
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <input
                type="text"
                placeholder="Card Number"
                className={`w-full p-4 rounded-lg ${
                  theme === 'dark'
                    ? 'bg-slate-700 border border-slate-600 text-white'
                    : 'bg-white border border-gray-300 text-gray-900'
                }`}
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className={`p-4 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-slate-700 border border-slate-600 text-white'
                      : 'bg-white border border-gray-300 text-gray-900'
                  }`}
                />
                <input
                  type="text"
                  placeholder="CVC"
                  className={`p-4 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-slate-700 border border-slate-600 text-white'
                      : 'bg-white border border-gray-300 text-gray-900'
                  }`}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <motion.button
                onClick={() => setShowPayment(false)}
                className={`flex-1 py-3 rounded-lg font-semibold ${
                  theme === 'dark'
                    ? 'bg-slate-600 text-white hover:bg-slate-500'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                } transition-colors duration-200`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Cancel
              </motion.button>
              <motion.button
                className={`flex-1 py-3 rounded-lg font-semibold text-white ${
                  theme === 'dark'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600'
                    : 'bg-gradient-to-r from-orange-500 to-red-500'
                } shadow-lg`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <CreditCard className="w-5 h-5 inline mr-2" />
                Pay Now
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
