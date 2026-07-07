'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Package,
  Heart,
  Wallet,
  MapPin,
  TicketPercent,
  Settings,
  LogOut,
  Star,
  Clock,
  ChevronRight,
  Plus,
  CreditCard,
  Gift,
  Bell,
  Shield,
  Edit2,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatPrice, formatDateTime } from '@/lib/utils';
import { mockOrders, mockAddresses, mockUsers, mockCoupons } from '@/data/mockData';

const user = mockUsers[0];
const orders = mockOrders;
const addresses = mockAddresses;
const coupons = mockCoupons;

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* User Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16 ring-2 ring-primary/20">
              <AvatarImage src={user.avatar_url} />
              <AvatarFallback className="bg-primary/10 text-primary text-lg">
                {user.full_name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-secondary dark:text-white">
                {user.full_name}
              </h1>
              <p className="text-muted-foreground text-sm">{user.email}</p>
            </div>
            <div className="hidden sm:flex items-center gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{orders.length}</p>
                <p className="text-xs text-muted-foreground">Orders</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">$24.50</p>
                <p className="text-xs text-muted-foreground">Wallet</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">3</p>
                <p className="text-xs text-muted-foreground">Coupons</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Dashboard Content */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 glass-card rounded-2xl p-3 space-y-1">
              {[
                { id: 'orders', label: 'My Orders', icon: Package },
                { id: 'favorites', label: 'Favorites', icon: Heart },
                { id: 'wallet', label: 'Wallet', icon: Wallet },
                { id: 'addresses', label: 'Addresses', icon: MapPin },
                { id: 'coupons', label: 'Coupons', icon: TicketPercent },
                { id: 'settings', label: 'Settings', icon: Settings },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
              <Separator className="my-2" />
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-all">
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {/* Orders */}
                {activeTab === 'orders' && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-secondary dark:text-white mb-4">My Orders</h2>
                    {orders.map((order) => (
                      <div key={order.id}>
                        <Link href={`/order-tracking/${order.id}`}>
                          <div className="glass-card rounded-2xl p-4 hover:shadow-lg transition-all group">
                            <div className="flex items-center justify-between mb-3">
                              <Badge className={
                                order.status === 'delivered' ? 'bg-green-500/10 text-green-600 border-green-200' :
                                order.status === 'out_for_delivery' ? 'bg-blue-500/10 text-blue-600 border-blue-200' :
                                'bg-yellow-500/10 text-yellow-600 border-yellow-200'
                              }>
                                {order.status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                {formatDateTime(order.created_at)}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-semibold">{order.items.map(i => i.food_item_name).join(', ')}</p>
                                <p className="text-sm text-muted-foreground">{order.items.length} items</p>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="font-bold">{formatPrice(order.total_amount)}</span>
                                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                              </div>
                            </div>
                          </div>
                        </Link>
                        {/* Reorder button for delivered orders */}
                        {order.status === 'delivered' && (
                          <div className="mt-2 flex justify-end">
                            <Link href={`/restaurant/${order.restaurant_id}`}>
                              <Button
                                size="sm"
                                variant="outline"
                                className="rounded-xl gap-1.5 text-xs h-8"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reorder
                              </Button>
                            </Link>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Favorites */}
                {activeTab === 'favorites' && (
                  <div>
                    <h2 className="text-xl font-bold text-secondary dark:text-white mb-4">Favorites</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {['Italian Kitchen', 'Taco Fiesta', 'Sakura Sushi'].map((name) => (
                        <div key={name} className="glass-card rounded-2xl p-4 flex items-center gap-3">
                          <Heart className="w-5 h-5 text-primary fill-primary" />
                          <div>
                            <p className="font-semibold text-sm">{name}</p>
                            <p className="text-xs text-muted-foreground">Tap to view menu</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Wallet */}
                {activeTab === 'wallet' && (
                  <div className="space-y-6">
                    <div className="glass-card rounded-2xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Wallet Balance</p>
                          <p className="text-4xl font-extrabold text-primary">$24.50</p>
                        </div>
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                          <Wallet className="w-8 h-8 text-primary" />
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Button className="flex-1 rounded-xl bg-gradient-primary">Add Money</Button>
                        <Button variant="outline" className="flex-1 rounded-xl">Withdraw</Button>
                      </div>
                    </div>
                    <h3 className="font-semibold">Recent Transactions</h3>
                    <div className="space-y-3">
                      {[
                        { type: 'credit', amount: 20, desc: 'Added to wallet', date: '2 days ago' },
                        { type: 'debit', amount: 37.53, desc: 'Payment - Italian Kitchen', date: '5 days ago' },
                        { type: 'credit', amount: 5, desc: 'Cashback reward', date: '1 week ago' },
                      ].map((txn, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-border">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              txn.type === 'credit' ? 'bg-green-500/10' : 'bg-red-500/10'
                            }`}>
                              {txn.type === 'credit' ? (
                                <CreditCard className="w-4 h-4 text-green-600" />
                              ) : (
                                <CreditCard className="w-4 h-4 text-red-600" />
                              )}
                            </div>
                            <div>
                              <p className="text-sm font-medium">{txn.desc}</p>
                              <p className="text-xs text-muted-foreground">{txn.date}</p>
                            </div>
                          </div>
                          <span className={`font-semibold text-sm ${
                            txn.type === 'credit' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {txn.type === 'credit' ? '+' : '-'}${txn.amount.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Addresses */}
                {activeTab === 'addresses' && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-bold text-secondary dark:text-white">Saved Addresses</h2>
                      <Button size="sm" className="rounded-xl gap-2">
                        <Plus className="w-4 h-4" />
                        Add New
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {addresses.map((addr) => (
                        <div key={addr.id} className="glass-card rounded-2xl p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <MapPin className="w-5 h-5 text-primary mt-0.5" />
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-sm">{addr.label}</span>
                                  {addr.is_default && (
                                    <Badge variant="secondary" className="text-[10px]">Default</Badge>
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">{addr.full_address}</p>
                                {addr.landmark && (
                                  <p className="text-xs text-muted-foreground mt-0.5">📍 {addr.landmark}</p>
                                )}
                              </div>
                            </div>
                            <div className="flex gap-1">
                              <Button variant="ghost" size="icon" className="rounded-full w-8 h-8">
                                <Edit2 className="w-3.5 h-3.5" />
                              </Button>
                              <Button variant="ghost" size="icon" className="rounded-full w-8 h-8 text-destructive">
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Coupons */}
                {activeTab === 'coupons' && (
                  <div>
                    <h2 className="text-xl font-bold text-secondary dark:text-white mb-4">My Coupons</h2>
                    <div className="space-y-4">
                      {coupons.map((coupon) => (
                        <div key={coupon.id} className="glass-card rounded-2xl p-4 flex gap-4">
                          <div className="w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                            <Gift className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <p className="font-bold text-sm">{coupon.code}</p>
                                <p className="text-sm text-muted-foreground">{coupon.description}</p>
                              </div>
                              <Badge variant="outline" className={
                                coupon.is_active ? 'bg-green-500/10 text-green-600 border-green-200' : 'bg-red-500/10 text-red-600 border-red-200'
                              }>
                                {coupon.is_active ? 'Active' : 'Expired'}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                              <span>Min. order: ${coupon.minimum_order}</span>
                              <span>•</span>
                              <span>Max discount: ${coupon.max_discount}</span>
                              <span>•</span>
                              <span>{coupon.used_count}/{coupon.usage_limit} used</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Settings */}
                {activeTab === 'settings' && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold text-secondary dark:text-white mb-4">Settings</h2>

                    <div className="glass-card rounded-2xl p-6">
                      <h3 className="font-semibold mb-4">Profile Information</h3>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>First Name</Label>
                            <Input defaultValue="John" className="rounded-xl h-10" />
                          </div>
                          <div>
                            <Label>Last Name</Label>
                            <Input defaultValue="Doe" className="rounded-xl h-10" />
                          </div>
                        </div>
                        <div>
                          <Label>Email</Label>
                          <Input defaultValue={user.email} className="rounded-xl h-10" />
                        </div>
                        <div>
                          <Label>Phone</Label>
                          <Input defaultValue={user.phone} className="rounded-xl h-10" />
                        </div>
                        <Button className="rounded-xl bg-gradient-primary">Save Changes</Button>
                      </div>
                    </div>

                    <div className="glass-card rounded-2xl p-6">
                      <h3 className="font-semibold mb-4">Notifications</h3>
                      <div className="space-y-3">
                        {['Order Updates', 'Promotions & Offers', 'Payment Confirmations', 'New Restaurant Alerts'].map((item) => (
                          <div key={item} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Bell className="w-4 h-4 text-muted-foreground" />
                              <span className="text-sm">{item}</span>
                            </div>
                            <input type="checkbox" defaultChecked className="accent-primary" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="glass-card rounded-2xl p-6">
                      <h3 className="font-semibold mb-4">Security</h3>
                      <div className="space-y-3">
                        <Button variant="outline" className="w-full justify-between rounded-xl">
                          <span className="flex items-center gap-2">
                            <Shield className="w-4 h-4" />
                            Change Password
                          </span>
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" className="w-full justify-between rounded-xl">
                          <span className="flex items-center gap-2">
                            <Shield className="w-4 h-4" />
                            Two-Factor Authentication
                          </span>
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
