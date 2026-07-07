'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Users,
  Clock,
  Star,
  ChevronDown,
  Plus,
  Edit2,
  Eye,
  Download,
  Calendar,
  Filter,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { formatPrice } from '@/lib/utils';
import { mockOrders, mockRestaurants } from '@/data/mockData';

const restaurant = mockRestaurants[0];
const statsCards = [
  { label: 'Today\'s Revenue', value: '$1,245', change: '+12%', icon: DollarSign, color: 'text-green-500', bg: 'bg-green-500/10' },
  { label: 'Total Orders', value: '48', change: '+8%', icon: ShoppingBag, color: 'text-primary', bg: 'bg-primary/10' },
  { label: 'Active Orders', value: '6', change: '-2%', icon: Clock, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { label: 'Avg. Rating', value: '4.5', change: '+0.2', icon: Star, color: 'text-purple-500', bg: 'bg-purple-500/10' },
];

const recentOrders = mockOrders.filter(o => o.restaurant_id === restaurant.id);

export default function RestaurantDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState('today');

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-4">
            <img src={restaurant.logo} alt={restaurant.name} className="w-14 h-14 rounded-xl object-cover" />
            <div>
              <h1 className="text-2xl font-bold text-secondary dark:text-white">{restaurant.name} Dashboard</h1>
              <p className="text-sm text-muted-foreground">Manage your restaurant and track performance</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-xl gap-2">
              <Calendar className="w-4 h-4" />
              <select className="bg-transparent border-none text-sm" value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
            </Button>
            <Button variant="outline" className="rounded-xl gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {['overview', 'orders', 'menu', 'earnings', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {statsCards.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <Badge variant="secondary" className={stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                      {stat.change}
                    </Badge>
                  </div>
                  <p className="text-2xl font-bold text-secondary dark:text-white">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Chart Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold">Revenue Overview</h3>
                <select className="text-sm bg-transparent border border-border rounded-lg px-2 py-1">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                </select>
              </div>
              <div className="h-48 flex items-end justify-between gap-2">
                {[40, 60, 35, 80, 55, 70, 90].map((height, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full rounded-lg bg-gradient-to-t from-primary/60 to-primary transition-all duration-500 hover:from-primary"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-[10px] text-muted-foreground">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent Orders */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className="font-semibold mb-4">Recent Orders</h3>
              <div className="space-y-3">
                {recentOrders.slice(0, 3).map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 rounded-xl border border-border">
                    <div>
                      <p className="font-medium text-sm">Order #{order.id}</p>
                      <p className="text-xs text-muted-foreground">{order.items.map(i => i.food_item_name).join(', ')}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm">{formatPrice(order.total_amount)}</p>
                      <Badge variant="outline" className="text-[10px]">{order.status.replace('_', ' ')}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">All Orders</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="rounded-xl gap-2">
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
              </div>
            </div>
            {recentOrders.map((order) => (
              <div key={order.id} className="glass-card rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-sm">Order #{order.id}</span>
                  <Badge className={
                    order.status === 'delivered' ? 'bg-green-500/10 text-green-600' :
                    order.status === 'out_for_delivery' ? 'bg-blue-500/10 text-blue-600' :
                    order.status === 'preparing' ? 'bg-yellow-500/10 text-yellow-600' :
                    'bg-gray-500/10 text-gray-600'
                  }>
                    {order.status.replace(/_/g, ' ')}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{order.items.map(i => `${i.quantity}x ${i.food_item_name}`).join(', ')}</p>
                <div className="flex items-center justify-between mt-2 text-sm">
                  <span className="text-muted-foreground">{formatPrice(order.total_amount)}</span>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="rounded-lg text-xs h-8">Accept</Button>
                    <Button variant="outline" size="sm" className="rounded-lg text-xs h-8 text-destructive">Reject</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Menu Tab */}
        {activeTab === 'menu' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Menu Management</h2>
              <Button size="sm" className="rounded-xl gap-2">
                <Plus className="w-4 h-4" />
                Add Item
              </Button>
            </div>
            <div className="space-y-3">
              {['Spaghetti Carbonara', 'Margherita Pizza', 'Bruschetta', 'Tiramisu'].map((item) => (
                <div key={item} className="glass-card rounded-2xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-lg">🍽️</div>
                    <div>
                      <p className="font-semibold text-sm">{item}</p>
                      <p className="text-xs text-muted-foreground">$12.99 • In stock</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="rounded-full w-8 h-8"><Edit2 className="w-3.5 h-3.5" /></Button>
                    <Button variant="ghost" size="icon" className="rounded-full w-8 h-8"><Eye className="w-3.5 h-3.5" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Earnings Tab */}
        {activeTab === 'earnings' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Earnings Summary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-border">
                  <p className="text-sm text-muted-foreground">This Week</p>
                  <p className="text-2xl font-bold text-secondary dark:text-white">$3,450</p>
                </div>
                <div className="p-4 rounded-xl border border-border">
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold text-secondary dark:text-white">$14,280</p>
                </div>
                <div className="p-4 rounded-xl border border-border">
                  <p className="text-sm text-muted-foreground">Pending Payout</p>
                  <p className="text-2xl font-bold text-yellow-600">$890</p>
                </div>
                <div className="p-4 rounded-xl border border-border">
                  <p className="text-sm text-muted-foreground">Commission (15%)</p>
                  <p className="text-2xl font-bold text-muted-foreground">$2,142</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div>
            <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>
            <div className="space-y-4">
              {[
                { name: 'John D.', rating: 5, text: 'Amazing food! The carbonara was perfect.', date: '2 days ago' },
                { name: 'Sarah J.', rating: 4, text: 'Great pizza! Would recommend the Margherita.', date: '3 days ago' },
              ].map((review, i) => (
                <div key={i} className="glass-card rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm">{review.name}</span>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className={`w-4 h-4 ${j < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 dark:text-gray-600'}`} />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
