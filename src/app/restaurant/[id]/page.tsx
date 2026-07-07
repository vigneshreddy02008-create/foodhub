'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { StaggerContainer, StaggerItem } from '@/components/ui/StaggerContainer';
import { microInteractions } from '@/hooks/useMicroInteractions';
import {
  Star,
  Clock,
  MapPin,
  Bike,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Plus,
  Info,
  Phone,
  Globe,
  Share2,
  Heart,
  Calendar,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { getRestaurantById, getFoodItemsByCategory, getCategoriesByRestaurant, getReviewsByRestaurant, mockFoodItems } from '@/data/mockData';
import type { FoodItem, Addon, Customization } from '@/types';

export default function RestaurantPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem, setRestaurant, openCart } = useCartStore();

  const restaurant = getRestaurantById(params.id as string);
  const categories = restaurant ? getCategoriesByRestaurant(restaurant.id) : [];
  const reviews = restaurant ? getReviewsByRestaurant(restaurant.id) : [];
  const foodItems = restaurant ? mockFoodItems[restaurant.id] || [] : [];

  const [searchQuery, setSearchQuery] = useState('');
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [itemQuantity, setItemQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<Record<string, Addon>>({});
  const [selectedCustomizations, setSelectedCustomizations] = useState<Record<string, string[]>>({});
  const [specialInstructions, setSpecialInstructions] = useState('');

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Restaurant not found</h1>
          <p className="text-muted-foreground mb-4">The restaurant you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  const filteredItems = foodItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVeg = isVegOnly ? item.is_veg : true;
    return matchesSearch && matchesVeg;
  });

  const handleAddToCart = () => {
    if (!selectedFood) return;

    addItem(
      selectedFood,
      itemQuantity,
      Object.values(selectedAddons),
      selectedCustomizations,
      specialInstructions
    );
    setSelectedFood(null);
    setItemQuantity(1);
    setSelectedAddons({});
    setSelectedCustomizations({});
    setSpecialInstructions('');
    openCart();
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  return (
    <div className="min-h-screen">
      {/* Restaurant Banner */}
      <div className="relative h-48 md:h-64 lg:h-80">
        <img
          src={restaurant.banner_image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      </div>

      {/* Restaurant Info */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 mb-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <img
                src={restaurant.logo}
                alt={restaurant.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-border"
              />
              <div className="flex-1 min-w-0">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-secondary dark:text-white truncate">
                  {restaurant.name}
                </h1>
                <p className="text-muted-foreground text-xs sm:text-sm mt-0.5 truncate">
                  {restaurant.cuisine_types.join(' • ')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end sm:justify-start">
              <Button variant="ghost" size="icon" className="rounded-full w-9 h-9">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full w-9 h-9">
                <Heart className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-3 sm:mt-4 text-xs sm:text-sm">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-500/10 text-green-600 font-semibold">
              <Star className="w-4 h-4 fill-current" />
              {restaurant.rating} ({restaurant.total_ratings})
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              {restaurant.delivery_time} min
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Bike className="w-4 h-4" />
              {formatPrice(restaurant.delivery_fee)}
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              {restaurant.distance ? `${restaurant.distance.toFixed(1)} km` : 'N/A'}
            </div>
            <Badge variant="outline" className={restaurant.is_open ? 'bg-green-500/10 text-green-600 border-green-200' : 'bg-red-500/10 text-red-600 border-red-200'}>
              {restaurant.is_open ? 'Open' : 'Closed'}
            </Badge>
          </div>

          <Separator className="my-3 sm:my-4" />
          <p className="text-sm text-muted-foreground">{restaurant.description}</p>

          <div className="flex flex-wrap gap-4 mt-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{restaurant.opening_time} - {restaurant.closing_time}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="w-4 h-4" />
              <span>{restaurant.phone}</span>
            </div>
          </div>
        </motion.div>

        {/* Menu Section */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Categories Sidebar (Desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-24 glass-card rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-sm uppercase text-muted-foreground tracking-wider">
                Menu
              </h3>
              <nav className="space-y-1">
                {categories.map((cat) => (
                  <a
                    key={cat.id}
                    href={`#cat-${cat.id}`}
                    className="block px-3 py-2 rounded-lg text-sm hover:bg-muted transition-colors"
                  >
                    {cat.name}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Menu Items */}
          <div className="lg:col-span-2">
            {/* Filters */}
            <div className="flex items-center gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search menu..."
                  className="pl-10 rounded-xl h-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button
                variant={isVegOnly ? 'default' : 'outline'}
                size="sm"
                className="rounded-xl gap-2"
                onClick={() => setIsVegOnly(!isVegOnly)}
              >
                <div className={`w-3 h-3 rounded-sm border-2 ${isVegOnly ? 'border-white' : 'border-green-500'}`}>
                  <div className={`w-1.5 h-1.5 rounded-full m-auto mt-[1px] ${isVegOnly ? 'bg-white' : 'bg-green-500'}`} />
                </div>
                Veg Only
              </Button>
            </div>

            {/* Categories & Items */}
            {categories.map((category) => {
              const items = filteredItems.filter((i) => i.category_id === category.id);
              if (items.length === 0) return null;

              return (
                <div key={category.id} id={`cat-${category.id}`} className="mb-8">
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className="flex items-center justify-between w-full mb-4"
                  >
                    <div>
                      <h2 className="text-lg font-bold text-secondary dark:text-white">
                        {category.name}
                      </h2>
                      {category.description && (
                        <p className="text-xs text-muted-foreground">{category.description}</p>
                      )}
                    </div>
                    {expandedCategories[category.id] ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>

                  <AnimatePresence>
                    {(expandedCategories[category.id] !== false) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="space-y-3"
                      >
                        <StaggerContainer staggerDelay={0.04}>
                          {items.map((item) => (
                          <StaggerItem key={item.id}>
                            <motion.div
                            layout
                            className="flex gap-4 p-4 rounded-xl border border-border bg-card cursor-pointer"
                            onClick={() => setSelectedFood(item)}
                            {...microInteractions.lift}
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start gap-2">
                                <div className={item.is_veg ? 'veg-indicator mt-1' : 'non-veg-indicator mt-1'} />
                                <div>
                                  <h3 className="font-semibold text-secondary dark:text-white">
                                    {item.name}
                                  </h3>
                                  <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                                    {item.description}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3 mt-2">
                                <span className="font-bold text-sm">
                                  {item.discounted_price ? (
                                    <>
                                      <span className="text-primary">{formatPrice(item.discounted_price)}</span>
                                      <span className="text-xs text-muted-foreground line-through ml-1">
                                        {formatPrice(item.price)}
                                      </span>
                                    </>
                                  ) : (
                                    formatPrice(item.price)
                                  )}
                                </span>
                                {item.calories && (
                                  <span className="text-xs text-muted-foreground">
                                    {item.calories} cal
                                  </span>
                                )}
                                {item.is_popular && (
                                  <Badge variant="secondary" className="text-[10px] px-2">
                                    Bestseller
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="flex-shrink-0 relative">
                              <img
                                src={item.images[0]}
                                alt={item.name}
                                className="w-24 h-24 rounded-xl object-cover"
                              />
                              <Button
                                size="sm"
                                className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-gradient-primary hover:opacity-90 text-white shadow-lg"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedFood(item);
                                }}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                          </motion.div>
                          </StaggerItem>
                        ))}
                        </StaggerContainer>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-secondary dark:text-white mb-6">
            Reviews ({reviews.length})
          </h2>
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="p-4 rounded-xl border border-border bg-card">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={review.user_avatar} />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {review.user_name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-sm">{review.user_name}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(review.created_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < review.rating
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-200 dark:text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{review.comment}</p>
                {review.images.length > 0 && (
                  <div className="flex gap-2 mt-3">
                    {review.images.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt="Review"
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Table Booking */}
        <div className="mb-12">
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-bold">Book a Table</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Reserve a table at {restaurant.name} for your special occasion.
            </p>
            <Dialog>
              <DialogTrigger
                render={
                  <Button className="rounded-xl bg-gradient-primary">
                    <Calendar className="w-4 h-4 mr-2" />
                    Reserve Now
                  </Button>
                }
              />
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Book a Table</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Date</label>
                    <Input type="date" className="rounded-xl" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Time</label>
                    <Input type="time" className="rounded-xl" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Number of Guests</label>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <Input type="number" min={1} max={20} defaultValue={2} className="rounded-xl" />
                    </div>
                  </div>
                  <Button className="w-full rounded-xl bg-gradient-primary">
                    Confirm Booking
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Food Detail Dialog */}
      <Dialog open={!!selectedFood} onOpenChange={(open) => !open && setSelectedFood(null)}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          {selectedFood && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedFood.name}</DialogTitle>
              </DialogHeader>

              <div className="space-y-4">
                {/* Image */}
                <img
                  src={selectedFood.images[0]}
                  alt={selectedFood.name}
                  className="w-full h-48 object-cover rounded-xl"
                />

                {/* Details */}
                <div className="flex items-center gap-3">
                  <div className={selectedFood.is_veg ? 'veg-indicator' : 'non-veg-indicator'} />
                  <span className="font-bold text-lg">
                    {formatPrice(selectedFood.discounted_price || selectedFood.price)}
                  </span>
                  {selectedFood.calories && (
                    <span className="text-sm text-muted-foreground">{selectedFood.calories} cal</span>
                  )}
                </div>

                <p className="text-sm text-muted-foreground">{selectedFood.description}</p>

                {/* Ingredients */}
                <div>
                  <h4 className="text-sm font-semibold mb-2">Ingredients</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedFood.ingredients.map((ing) => (
                      <Badge key={ing} variant="secondary" className="text-xs">
                        {ing}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Customizations */}
                {selectedFood.customizations.map((custom) => (
                  <div key={custom.id}>
                    <h4 className="text-sm font-semibold mb-2">
                      {custom.name}
                      {custom.required && <span className="text-destructive ml-1">*</span>}
                    </h4>
                    <div className="space-y-2">
                      {custom.options.map((opt) => (
                        <label
                          key={opt.id}
                          className="flex items-center justify-between p-3 rounded-lg border border-border cursor-pointer hover:bg-muted transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type={custom.type === 'single' ? 'radio' : 'checkbox'}
                              name={custom.id}
                              className="accent-primary"
                              checked={selectedCustomizations[custom.id]?.includes(opt.id)}
                              onChange={() => {
                                setSelectedCustomizations((prev) => {
                                  const current = prev[custom.id] || [];
                                  if (custom.type === 'single') {
                                    return { ...prev, [custom.id]: [opt.id] };
                                  }
                                  return {
                                    ...prev,
                                    [custom.id]: current.includes(opt.id)
                                      ? current.filter((id) => id !== opt.id)
                                      : [...current, opt.id],
                                  };
                                });
                              }}
                            />
                            <span className="text-sm">{opt.name}</span>
                          </div>
                          {opt.price > 0 && (
                            <span className="text-sm text-muted-foreground">+{formatPrice(opt.price)}</span>
                          )}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Addons */}
                {selectedFood.addons.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Add-ons</h4>
                    <div className="space-y-2">
                      {selectedFood.addons.map((addon) => (
                        <label
                          key={addon.id}
                          className="flex items-center justify-between p-3 rounded-lg border border-border cursor-pointer hover:bg-muted transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              className="accent-primary"
                              checked={!!selectedAddons[addon.id]}
                              onChange={() => {
                                setSelectedAddons((prev) => {
                                  if (prev[addon.id]) {
                                    const { [addon.id]: _, ...rest } = prev;
                                    return rest;
                                  }
                                  return { ...prev, [addon.id]: addon };
                                });
                              }}
                            />
                            <span className="text-sm">{addon.name}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">+{formatPrice(addon.price)}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Special Instructions */}
                <div>
                  <h4 className="text-sm font-semibold mb-2">Special Instructions</h4>
                  <textarea
                    className="w-full rounded-xl border border-border bg-background p-3 text-sm resize-none"
                    rows={2}
                    placeholder="Any special requests?"
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                  />
                </div>

                {/* Quantity & Add */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border rounded-xl">
                    <button
                      className="px-3 py-2 hover:bg-muted transition-colors rounded-l-xl"
                      onClick={() => setItemQuantity(Math.max(1, itemQuantity - 1))}
                    >
                      -
                    </button>
                    <span className="px-4 py-2 font-medium text-sm">{itemQuantity}</span>
                    <button
                      className="px-3 py-2 hover:bg-muted transition-colors rounded-r-xl"
                      onClick={() => setItemQuantity(itemQuantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <Button
                    className="flex-1 rounded-xl bg-gradient-primary hover:opacity-90 text-white"
                    onClick={handleAddToCart}
                  >
                    Add to Cart - {formatPrice(((selectedFood.discounted_price || selectedFood.price) * itemQuantity))}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
