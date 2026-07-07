'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Store,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  XCircle,
  Clock,
  Settings,
  BarChart3,
  FileText,
  Bell,
  Search,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatPrice } from '@/lib/utils';
import { mockRestaurants } from '@/data/mockData';

const adminStats = [
  { label: 'Total Users', value: '12,450', change: '+180', icon: Users, trend: 'up' },
  { label: 'Restaurants', value: '850', change: '+12', icon: Store, trend: 'up' },
  { label: 'Total Orders', value: '45,230', change: '+1,240', icon: ShoppingBag, trend: 'up' },
  { label: 'Revenue', value: '$128,450', change: '+$12,400', icon: DollarSign, trend: 'up' },
  { label: 'Pending Approvals', value: '23', change: '+5', icon: Clock, trend: 'up' },
  { label: 'Disputes', value: '8', change: '-3', icon: XCircle, trend: 'down' },
];

const pendingRestaurants = [
  { name: 'Pizza Palace', owner: 'Marco Rossi', email: 'marco@pizzapalace.com', status: 'pending' },
  { name: 'Burger Barn', owner: 'Sam Wilson', email: 'sam@burgerbarn.com', status: 'pending' },
  { name: 'Sushi Spot', owner: 'Tanaka Hiro', email: 'tanaka@sushispot.com', status: 'review' },
];

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState('overview');

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-2xl font-bold text-secondary dark:text-white">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Manage your food delivery platform</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="px-3 py-1.5 bg-primary/10 text-primary border-primary/20">
              Live
            </Badge>
            <Button variant="outline" size="icon" className="rounded-full">
              <Bell className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {adminStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-2xl p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <stat.icon className="w-4 h-4 text-muted-foreground" />
                <span className={`text-xs flex items-center ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trend === 'up' ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-xl font-bold text-secondary dark:text-white">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'restaurants', label: 'Restaurants', icon: Store },
            { id: 'users', label: 'Users', icon: Users },
            { id: 'orders', label: 'Orders', icon: ShoppingBag },
            { id: 'payments', label: 'Payments', icon: DollarSign },
            { id: 'reports', label: 'Reports', icon: FileText },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                activeSection === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Content */}
        {activeSection === 'overview' && (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Pending Approvals */}
            <div className="lg:col-span-2">
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Pending Restaurant Approvals</h3>
                  <Badge variant="outline">{pendingRestaurants.length} pending</Badge>
                </div>
                <div className="space-y-3">
                  {pendingRestaurants.map((rest) => (
                    <div key={rest.name} className="flex items-center justify-between p-3 rounded-xl border border-border">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                          <Store className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{rest.name}</p>
                          <p className="text-xs text-muted-foreground">{rest.owner} • {rest.email}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="rounded-lg bg-green-500 hover:bg-green-600 text-white h-8">
                          <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                          Approve
                        </Button>
                        <Button size="sm" variant="outline" className="rounded-lg h-8 text-destructive">
                          <XCircle className="w-3.5 h-3.5 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {[
                    { text: 'New restaurant registered: Pizza Palace', time: '5 min ago' },
                    { text: 'Order #FH-ABC completed', time: '12 min ago' },
                    { text: 'Payout processed: $1,240', time: '1 hour ago' },
                    { text: 'New dispute filed: Order #FH-XYZ', time: '2 hours ago' },
                  ].map((activity, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm">{activity.text}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Restaurants Section */}
        {activeSection === 'restaurants' && (
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">All Restaurants</h3>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search restaurants..." className="pl-10 rounded-xl h-9" />
              </div>
            </div>
            <div className="space-y-3">
              {mockRestaurants.slice(0, 5).map((rest) => (
                <div key={rest.id} className="flex items-center justify-between p-3 rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={rest.logo} />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">{rest.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{rest.name}</p>
                      <p className="text-xs text-muted-foreground">{rest.cuisine_types.join(', ')} • {rest.rating}⭐</p>
                    </div>
                  </div>
                  <Badge className={rest.is_approved ? 'bg-green-500/10 text-green-600' : 'bg-yellow-500/10 text-yellow-600'}>
                    {rest.is_approved ? 'Approved' : 'Pending'}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Users Section */}
        {activeSection === 'users' && (
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">User Management</h3>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search users..." className="pl-10 rounded-xl h-9" />
              </div>
            </div>
            <div className="space-y-3">
              {[
                { name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active' },
                { name: 'Admin User', email: 'admin@foodhub.com', role: 'admin', status: 'active' },
                { name: 'Mike Smith', email: 'delivery@foodhub.com', role: 'delivery_partner', status: 'active' },
                { name: 'Marco Rossi', email: 'chef@italiankitchen.com', role: 'restaurant_owner', status: 'active' },
              ].map((u, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">{u.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{u.name}</p>
                      <p className="text-xs text-muted-foreground">{u.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-[10px]">{u.role.replace('_', ' ')}</Badge>
                    <Badge className="bg-green-500/10 text-green-600 text-[10px]">{u.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Placeholder for other sections */}
        {(activeSection === 'orders' || activeSection === 'payments' || activeSection === 'reports') && (
          <div className="glass-card rounded-2xl p-12 text-center">
            <BarChart3 className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)} Management
            </h3>
            <p className="text-muted-foreground">Detailed {activeSection} analytics and management interface.</p>
          </div>
        )}
      </div>
    </div>
  );
}
