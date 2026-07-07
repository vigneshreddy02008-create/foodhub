'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bike,
  DollarSign,
  Star,
  ShoppingBag,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  Navigation,
  Phone,
  MessageCircle,
  MapPin,
  Wallet,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatPrice } from '@/lib/utils';
import { mockOrders, mockRestaurants } from '@/data/mockData';

const deliveryPartner = {
  name: 'Mike Smith',
  rating: 4.9,
  deliveries: 1250,
  earnings: 15600,
  vehicle: 'Honda Activa • NY-1234',
};

export default function DeliveryDashboard() {
  const [isAvailable, setIsAvailable] = useState(true);
  const [activeTab, setActiveTab] = useState('deliveries');
  const pendingOrders = mockOrders.filter(o => o.status === 'confirmed' || o.status === 'preparing');

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16 ring-2 ring-primary/20">
                <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" />
                <AvatarFallback className="bg-primary/10 text-primary text-lg">M</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold text-secondary dark:text-white">{deliveryPartner.name}</h1>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> {deliveryPartner.rating}</span>
                  <span>{deliveryPartner.deliveries} deliveries</span>
                  <span>{deliveryPartner.vehicle}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsAvailable(!isAvailable)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                isAvailable
                  ? 'bg-green-500/10 text-green-600 border border-green-200'
                  : 'bg-red-500/10 text-red-600 border border-red-200'
              }`}
            >
              {isAvailable ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
              {isAvailable ? 'Available' : 'Unavailable'}
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Today\'s Earnings', value: '$84', icon: DollarSign, color: 'text-green-500' },
            { label: 'Deliveries Today', value: '8', icon: ShoppingBag, color: 'text-primary' },
            { label: 'Online Hours', value: '5h 20m', icon: Clock, color: 'text-purple-500' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-2xl p-4 text-center"
            >
              <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-2`} />
              <p className="text-xl font-bold text-secondary dark:text-white">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex gap-2 mb-8">
          {['deliveries', 'earnings', 'wallet'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Deliveries */}
        {activeTab === 'deliveries' && (
          <div className="space-y-4">
            {isAvailable ? (
              <div className="glass-card rounded-2xl p-6 text-center">
                <Bike className="w-16 h-16 text-primary/50 mx-auto mb-4 animate-bounce" />
                <h3 className="text-xl font-semibold mb-2">Waiting for Orders</h3>
                <p className="text-muted-foreground">You'll be notified when a new delivery is available</p>
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-6 text-center">
                <Clock className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">You're Offline</h3>
                <p className="text-muted-foreground">Toggle availability to start receiving delivery requests</p>
              </div>
            )}

            {pendingOrders.length > 0 && (
              <>
                <h3 className="font-semibold">Available Orders</h3>
                {pendingOrders.map((order) => {
                  const rest = mockRestaurants.find(r => r.id === order.restaurant_id);
                  return (
                    <div key={order.id} className="glass-card rounded-2xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-lg">🍽️</div>
                          <div>
                            <p className="font-semibold text-sm">{rest?.name || 'Restaurant'}</p>
                            <p className="text-xs text-muted-foreground">{order.items.length} items</p>
                          </div>
                        </div>
                        <Badge className="bg-yellow-500/10 text-yellow-600">New</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> 1.2 km</span>
                        <span>{formatPrice(order.total_amount)}</span>
                        <span>{order.items.map(i => i.food_item_name).join(', ')}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button className="flex-1 rounded-xl bg-gradient-primary">
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          Accept
                        </Button>
                        <Button variant="outline" className="flex-1 rounded-xl text-destructive">
                          <XCircle className="w-4 h-4 mr-1" />
                          Decline
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        )}

        {/* Earnings */}
        {activeTab === 'earnings' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Earnings Breakdown</h3>
              <div className="space-y-3">
                {[
                  { label: 'Delivery Fees', amount: 1240, percentage: 70 },
                  { label: 'Tips', amount: 320, percentage: 18 },
                  { label: 'Incentives', amount: 210, percentage: 12 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{item.label}</span>
                      <span className="font-medium">${item.amount}</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-primary rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Recent Deliveries</h3>
              <div className="space-y-3">
                {mockOrders.filter(o => o.status === 'delivered').map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 rounded-xl border border-border">
                    <div>
                      <p className="text-sm font-medium">Order #{order.id}</p>
                      <p className="text-xs text-muted-foreground">{formatPrice(order.total_amount)} • {order.tip_amount > 0 ? `Tip: $${order.tip_amount}` : 'No tip'}</p>
                    </div>
                    <span className="text-sm font-semibold text-green-600">+{formatPrice(order.delivery_fee + order.tip_amount)}</span>
                  </div>
                ))}
              </div>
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
                  <p className="text-4xl font-extrabold text-primary">$320.50</p>
                </div>
                <Wallet className="w-12 h-12 text-primary/30" />
              </div>
              <Button className="w-full rounded-xl bg-gradient-primary">Withdraw Funds</Button>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Transaction History</h3>
              <div className="space-y-3">
                {[
                  { desc: 'Delivery earnings', amount: '+$12.50', date: 'Today' },
                  { desc: 'Tip from order #FH-123', amount: '+$3.00', date: 'Today' },
                  { desc: 'Withdrawal to bank', amount: '-$100.00', date: 'Yesterday' },
                  { desc: 'Weekend bonus incentive', amount: '+$15.00', date: '2 days ago' },
                ].map((txn, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-border">
                    <div>
                      <p className="text-sm">{txn.desc}</p>
                      <p className="text-xs text-muted-foreground">{txn.date}</p>
                    </div>
                    <span className={`font-semibold text-sm ${txn.amount.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {txn.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
