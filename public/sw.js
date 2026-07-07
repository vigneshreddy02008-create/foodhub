const CACHE_NAME = 'foodhub-v2';
const STATIC_CACHE = 'foodhub-static-v2';
const IMAGE_CACHE = 'foodhub-images-v2';
const API_CACHE = 'foodhub-api-v2';

const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/offline',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
];

// ============ Install Event ============
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }).then(() => {
      // Activate immediately
      return self.skipWaiting();
    })
  );
});

// ============ Activate Event ============
self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      // Clean old caches
      caches.keys().then((cacheNames) => {
        const validCaches = [CACHE_NAME, STATIC_CACHE, IMAGE_CACHE, API_CACHE];
        return Promise.all(
          cacheNames
            .filter((name) => !validCaches.includes(name))
            .map((name) => caches.delete(name))
        );
      }),
      // Take control of all clients immediately
      self.clients.claim(),
    ])
  );
});

// ============ Fetch Event - Strategie s ============
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip chrome-extension and browser internal requests
  if (url.protocol === 'chrome-extension:' || url.protocol === 'about:') return;

  // Skip Supabase realtime websocket connections
  if (url.pathname.includes('/realtime/v1/websocket')) return;

  // ===== Navigation requests =====
  if (request.mode === 'navigate') {
    event.respondWith(networkFirstNav(request));
    return;
  }

  // ===== API requests =====
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(networkFirstApi(request));
    return;
  }

  // ===== Static assets (JS, CSS, fonts) =====
  if (url.pathname.match(/\.(js|css|woff2?|ttf|eot)$/)) {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }

  // ===== Images =====
  if (request.destination === 'image' || url.pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|webp|avif)$/)) {
    event.respondWith(cacheFirst(request, IMAGE_CACHE));
    return;
  }

  // ===== Icons and manifest =====
  if (url.pathname.startsWith('/icons/') || url.pathname === '/manifest.json') {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }

  // ===== Default: network first =====
  event.respondWith(networkFirstWithFallback(request));
});

// ============ Caching Strategies ============

// Network-first for navigation - always show fresh content, fallback to cache
async function networkFirstNav(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(STATIC_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request);
    if (cached) return cached;

    // Try to show the cached offline page
    const offlineResponse = await caches.match('/offline');
    if (offlineResponse) return offlineResponse;

    // Fallback: generate a minimal offline page
    return new Response(
      `<!DOCTYPE html>
      <html lang="en">
      <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline - FoodHub</title><style>body{font-family:-apple-system,BlinkMacSystemFont,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:20px;background:#FAFAFA;color:#1A1A2E;text-align:center}h1{font-size:24px;margin-bottom:8px}p{color:#666;margin-bottom:24px}.btn{padding:12px 24px;background:#E23744;color:white;border:none;border-radius:12px;font-size:16px;cursor:pointer;text-decoration:none}</style></head>
      <body><h1>You're Offline</h1><p>Please check your connection and try again.</p><a href="/" class="btn" onclick="window.location.reload()">Try Again</a></body>
      </html>`,
      { headers: { 'Content-Type': 'text/html;charset=UTF-8' } }
    );
  }
}

// Network-first for API calls - with stale-while-revalidate behavior
async function networkFirstApi(request) {
  const cache = await caches.open(API_CACHE);

  try {
    const response = await fetch(request);
    if (response.ok) {
      // Cache API responses for 5 minutes
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) return cached;

    // Return a 503 with offline indicator
    return new Response(
      JSON.stringify({ error: 'offline', message: 'You are currently offline' }),
      {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}

// Cache-first for static assets
async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  if (cached) {
    // Background refresh for stale assets (stale-while-revalidate)
    fetch(request).then((response) => {
      if (response.ok) {
        cache.put(request, response);
      }
    }).catch(() => {});
    return cached;
  }

  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    // Return a placeholder for images
    if (request.destination === 'image') {
      return new Response(
        `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
          <rect fill="#f0f0f0" width="200" height="200"/>
          <text fill="#999" font-family="Arial" font-size="14" x="50" y="105">Offline</text>
        </svg>`,
        { headers: { 'Content-Type': 'image/svg+xml' } }
      );
    }
    throw error;
  }
}

// Default network-first with fallback
async function networkFirstWithFallback(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request);
    return cached || caches.match('/offline');
  }
}

// ============ Background Sync ============
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-orders') {
    event.waitUntil(syncOrders());
  }
  if (event.tag === 'sync-user-data') {
    event.waitUntil(syncUserData());
  }
});

async function syncOrders() {
  try {
    const db = await openOrderDB();
    const pendingOrders = await db.getAll('pending-orders');
    
    for (const order of pendingOrders) {
      try {
        const response = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(order),
        });
        
        if (response.ok) {
          await db.delete('pending-orders', order.id);
          // Notify the user
          const clients = await self.clients.matchAll();
          clients.forEach((client) => {
            client.postMessage({
              type: 'ORDER_SYNCED',
              orderId: order.id,
            });
          });
        }
      } catch (error) {
        console.error('Failed to sync order:', order.id, error);
      }
    }
  } catch (error) {
    console.error('Background sync failed:', error);
  }
}

async function syncUserData() {
  // Placeholder for syncing user data
  console.log('Syncing user data...');
}

// ============ Push Notifications ============
self.addEventListener('push', (event) => {
  if (!event.data) return;

  try {
    const data = event.data.json();
    const options = {
      body: data.body || 'New update from FoodHub',
      icon: '/icons/icon-192x192.png',
      badge: '/icons/icon-72x72.png',
      vibrate: [200, 100, 200],
      data: {
        url: data.url || '/',
        dateOfArrival: Date.now(),
      },
      actions: [
        {
          action: 'open',
          title: 'View',
        },
        {
          action: 'close',
          title: 'Dismiss',
        },
      ],
    };

    event.waitUntil(
      self.registration.showNotification(data.title || 'FoodHub', options)
    );
  } catch (error) {
    console.error('Push notification error:', error);
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'open' || !event.action) {
    const urlToOpen = event.notification.data?.url || '/';
    event.waitUntil(
      clients.openWindow(urlToOpen)
    );
  }
});

// ============ IndexedDB for offline data ============
function openOrderDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('FoodHubOffline', 1);
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('pending-orders')) {
        db.createObjectStore('pending-orders', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('cached-orders')) {
        const store = db.createObjectStore('cached-orders', { keyPath: 'id' });
        store.createIndex('status', 'status', { unique: false });
      }
      if (!db.objectStoreNames.contains('cached-restaurants')) {
        db.createObjectStore('cached-restaurants', { keyPath: 'id' });
      }
    };

    request.onsuccess = (event) => resolve(event.target.result);
    request.onerror = (event) => reject(event.target.error);
  });
}

// ============ Message Handling ============
self.addEventListener('message', (event) => {
  if (!event.data) return;

  switch (event.data.type) {
    case 'SKIP_WAITING':
      self.skipWaiting();
      break;
    case 'CACHE_ORDER':
      // Cache order data for offline viewing
      if (event.data.order) {
        openOrderDB().then((db) => {
          const tx = db.transaction('cached-orders', 'readwrite');
          tx.objectStore('cached-orders').put(event.data.order);
        });
      }
      break;
    case 'CACHE_RESTAURANT':
      // Cache restaurant data for offline viewing
      if (event.data.restaurant) {
        openOrderDB().then((db) => {
          const tx = db.transaction('cached-restaurants', 'readwrite');
          tx.objectStore('cached-restaurants').put(event.data.restaurant);
        });
      }
      break;
    case 'GET_CACHED_ORDERS':
      // Send cached orders back to client
      openOrderDB().then((db) => {
        const tx = db.transaction('cached-orders', 'readonly');
        const store = tx.objectStore('cached-orders').getAll();
        store.onsuccess = () => {
          event.source?.postMessage({
            type: 'CACHED_ORDERS',
            orders: store.result,
          });
        };
      });
      break;
    case 'GET_CACHED_RESTAURANT':
      if (event.data.restaurantId) {
        openOrderDB().then((db) => {
          const tx = db.transaction('cached-restaurants', 'readonly');
          const store = tx.objectStore('cached-restaurants').get(event.data.restaurantId);
          store.onsuccess = () => {
            event.source?.postMessage({
              type: 'CACHED_RESTAURANT_DATA',
              restaurant: store.result,
            });
          };
        });
      }
      break;
  }
});
