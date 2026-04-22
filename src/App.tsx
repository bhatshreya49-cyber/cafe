import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, ShoppingCart, User, Utensils, 
  LayoutDashboard, Calendar, Settings, 
  ChevronLeft, ChevronRight, Plus, 
  Minus, Trash2, Check, X, Bell,
  History, Star, Info, CreditCard,
  QrCode, Wallet, Verified, ArrowRight,
  Clock
} from 'lucide-react';
import { MENU_ITEMS } from './constants';
import { MenuItem, CartItem, Category, Order, OrderStatus, Reservation } from './types';

// Components
const TopNavBar = ({ cartCount, onCartClick }: { cartCount: number, onCartClick: () => void }) => (
  <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-12 h-20 bg-black/40 backdrop-blur-xl border-b border-primary/20 shadow-xl">
    <Link to="/" className="text-xl md:text-2xl font-serif font-light tracking-[0.2em] text-primary">
      L'ÉLITE GASTRONOMIE
    </Link>
    <div className="flex items-center gap-6">
      <div className="hidden md:flex items-center bg-white/5 rounded-full px-4 py-2 border border-primary/10">
        <Search className="text-primary w-5 h-5 mr-2" />
        <input 
          className="bg-transparent border-none focus:outline-none text-sm text-white/70 placeholder:text-white/30 w-64" 
          placeholder="Search delicacies..." 
          type="text"
        />
      </div>
      <div className="flex items-center gap-4 text-primary">
        <button onClick={onCartClick} className="relative p-2 hover:text-white transition-colors duration-300">
          <ShoppingCart className="w-6 h-6" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 bg-secondary-container text-on-secondary-container text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-pulse">
              {cartCount}
            </span>
          )}
        </button>
        <Link to="/admin" className="p-2 hover:text-white transition-colors duration-300">
          <LayoutDashboard className="w-6 h-6" />
        </Link>
        <button className="p-2 hover:text-white transition-colors duration-300">
          <User className="w-6 h-6" />
        </button>
      </div>
    </div>
  </nav>
);

const SideNavBar = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  const links = isAdmin ? [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/orders', label: 'Live Orders', icon: Bell },
    { to: '/admin/menu', label: 'Menu Management', icon: Utensils },
    { to: '/admin/reservations', label: 'Reservations', icon: Calendar },
    { to: '/admin/analytics', label: 'Analytics', icon: History },
  ] : [
    { to: '/', label: 'Menu', icon: Utensils },
    { to: '/categories', label: 'Categories', icon: LayoutDashboard },
    { to: '/combos', label: 'Combos', icon: Star },
    { to: '/reserve', label: 'Reservations', icon: Calendar },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full flex flex-col py-8 px-6 space-y-8 z-40 bg-black/60 backdrop-blur-2xl w-72 border-r border-primary/20 shadow-2xl hidden md:flex pt-28">
      <div className="space-y-1 mb-4">
        <div className="font-serif text-sm uppercase tracking-widest text-primary">
          {isAdmin ? "CHEF'S TABLE" : "GUEST PORTAL"}
        </div>
        <div className="text-[10px] text-white/50 tracking-widest uppercase">
          {isAdmin ? "Admin Console" : "Private Member"}
        </div>
      </div>
      <nav className="flex flex-col space-y-2 flex-grow">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`flex items-center gap-4 py-3 px-4 rounded-lg font-serif text-sm uppercase tracking-widest transition-all duration-300 ${
              location.pathname === link.to 
                ? 'text-primary border-r-2 border-primary bg-primary/5' 
                : 'text-white/50 hover:bg-primary/10 hover:text-primary'
            }`}
          >
            <link.icon className="w-5 h-5" />
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>
      {!isAdmin && (
        <div className="mt-auto">
          <Link to="/reserve" className="block w-full py-4 bg-gradient-to-r from-primary to-inverse-primary text-on-primary-container font-sans font-bold text-xs uppercase tracking-widest rounded-lg shadow-lg hover:brightness-110 transition-all text-center">
            Book a Table
          </Link>
        </div>
      )}
    </aside>
  );
};

// Pages
const CustomerMenu = ({ onAddToCart }: { onAddToCart: (item: MenuItem) => void }) => {
  const [activeCategory, setActiveCategory] = useState<Category>('ALL');

  const filteredItems = activeCategory === 'ALL' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const signatureItems = MENU_ITEMS.filter(item => item.isSignature);

  return (
    <div className="space-y-12">
      {/* Hero Section / Selection */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <div className="space-y-1">
            <span className="font-sans font-semibold text-primary text-xs uppercase tracking-widest">Seasonal Selection</span>
            <h2 className="text-3xl font-serif text-on-surface">Chef's Picks</h2>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-full border border-primary/20 hover:border-primary transition-all text-primary">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full border border-primary/20 hover:border-primary transition-all text-primary">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4">
          {signatureItems.map(item => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="min-w-[400px] md:min-w-[450px] h-[550px] relative rounded-xl overflow-hidden glass-panel group cursor-pointer"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 bg-primary text-on-primary text-[10px] font-bold rounded">SIGNATURE</span>
                  <div className="flex items-center text-primary-fixed-dim text-sm">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="ml-1">{item.rating}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-white mb-2">{item.name}</h3>
                <p className="text-white/70 text-sm line-clamp-2 mb-4">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="font-serif text-xl text-primary">${item.price}</span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onAddToCart(item); }}
                    className="flex items-center gap-2 px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-on-primary transition-all rounded-full font-sans font-bold text-xs uppercase tracking-widest"
                  >
                    ADD TO ORDER
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main Menu */}
      <section>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
          <h2 className="text-3xl font-serif text-on-surface">The Menu</h2>
          <div className="flex flex-wrap gap-2">
            {(['ALL', 'APPETIZERS', 'ENTRÉES', 'DESSERTS', 'CELLAR'] as Category[]).map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-sans font-bold tracking-widest transition-all ${
                  activeCategory === cat 
                    ? 'bg-primary/20 text-primary border border-primary/30' 
                    : 'text-white/40 hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map(item => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-panel rounded-xl overflow-hidden group border border-primary/10 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl"
              >
                <div className="h-48 overflow-hidden relative">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={item.image} alt={item.name} />
                  <div className="absolute top-3 right-3 flex items-center bg-black/60 backdrop-blur-md px-2 py-1 rounded-full text-primary text-[10px] font-bold">
                    <Star className="w-3 h-3 fill-current mr-1" />
                    {item.rating}
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <h4 className="font-serif text-lg text-on-surface">{item.name}</h4>
                  <p className="text-white/50 text-sm leading-relaxed line-clamp-2">{item.description}</p>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xl font-serif text-primary">${item.price}</span>
                    <button 
                      onClick={() => onAddToCart(item)}
                      className="bg-primary/10 text-primary border border-primary/20 p-2.5 rounded-full hover:bg-primary hover:text-on-primary transition-all active:scale-90"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

const CheckoutPage = ({ cart, onUpdateQuantity, onRemove, onPlaceOrder, total }: any) => {
  const [paymentMethod, setPaymentMethod] = useState<'CARD' | 'UPI' | 'WALLET'>('CARD');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
      <div className="lg:col-span-7 space-y-12">
        <section>
          <h1 className="text-4xl font-serif text-primary mb-8">Review Order</h1>
          <div className="space-y-4">
            {cart.map((item: CartItem) => (
              <div key={item.id} className="glass-panel p-6 rounded-xl flex gap-6 items-center group">
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 border border-primary/10">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={item.image} alt={item.name} />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-serif text-on-surface">{item.name}</h3>
                      <p className="text-sm text-on-surface-variant/70">{item.category}</p>
                    </div>
                    <span className="text-xl font-serif text-primary">${item.price * item.quantity}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary/10 text-primary transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-sans font-bold text-on-surface">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary/10 text-primary transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button onClick={() => onRemove(item.id)} className="text-white/30 hover:text-error transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {cart.length === 0 && (
              <div className="text-center py-20 bg-white/5 rounded-xl border border-dashed border-primary/20">
                <p className="text-white/40 font-serif text-lg">Your cart is empty</p>
                <Link to="/" className="text-primary hover:underline mt-2 inline-block">Return to menu</Link>
              </div>
            )}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-serif text-primary mb-8">Payment Method</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button 
              onClick={() => setPaymentMethod('UPI')}
              className={`p-6 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                paymentMethod === 'UPI' ? 'border-primary bg-primary/5 text-primary' : 'border-primary/10 glass-panel text-white/50'
              }`}
            >
              <QrCode className="w-8 h-8" />
              <span className="text-xs font-bold tracking-widest uppercase">UPI Transfer</span>
            </button>
            <button 
              onClick={() => setPaymentMethod('CARD')}
              className={`p-6 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                paymentMethod === 'CARD' ? 'border-primary bg-primary/5 text-primary' : 'border-primary/10 glass-panel text-white/50'
              }`}
            >
              <CreditCard className="w-8 h-8" />
              <span className="text-xs font-bold tracking-widest uppercase">Credit Card</span>
            </button>
            <button 
              onClick={() => setPaymentMethod('WALLET')}
              className={`p-6 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                paymentMethod === 'WALLET' ? 'border-primary bg-primary/5 text-primary' : 'border-primary/10 glass-panel text-white/50'
              }`}
            >
              <Wallet className="w-8 h-8" />
              <span className="text-xs font-bold tracking-widest uppercase">Digital Wallet</span>
            </button>
          </div>

          <div className="mt-8 space-y-6 glass-panel p-8 rounded-xl">
            <input className="w-full bg-transparent border-b border-primary/20 focus:border-primary focus:outline-none text-on-surface py-4 transition-all" placeholder="Guest Name / Private Member ID" />
            <input className="w-full bg-transparent border-b border-primary/20 focus:border-primary focus:outline-none text-on-surface py-4 transition-all" placeholder="Table Number (Optional for takeaway)" />
            {paymentMethod === 'CARD' && (
              <div className="grid grid-cols-2 gap-8">
                <input className="w-full bg-transparent border-b border-primary/20 focus:border-primary focus:outline-none text-on-surface py-4" placeholder="Expiry MM/YY" />
                <input className="w-full bg-transparent border-b border-primary/20 focus:border-primary focus:outline-none text-on-surface py-4" placeholder="CVV" type="password" />
              </div>
            )}
          </div>
        </section>
      </div>

      <div className="lg:col-span-5 sticky top-32">
        <div className="glass-panel rounded-2xl p-8 border-primary/20 overflow-hidden relative shadow-2xl">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
          <h2 className="text-2xl font-serif text-primary mb-8 border-b border-primary/10 pb-4">Bill Summary</h2>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-on-surface-variant">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Service Charge (10%)</span>
              <span>${(total * 0.1).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>GST / Taxes</span>
              <span>${(total * 0.05).toFixed(2)}</span>
            </div>
            <div className="pt-4 border-t border-primary/10 flex justify-between font-serif text-2xl text-primary">
              <span>Total</span>
              <span>${(total + total * 0.15).toFixed(2)}</span>
            </div>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant/50 flex items-center gap-2 mb-6">
            <Verified className="w-4 h-4" />
            SECURE CHECKOUT BY L'ÉLITE VAULT
          </p>
          <button 
            disabled={cart.length === 0}
            onClick={onPlaceOrder}
            className="w-full bg-gradient-to-r from-primary to-inverse-primary text-on-primary py-5 rounded-xl font-bold tracking-[0.2em] text-xs uppercase shadow-xl hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = ({ orders, onUpdateStatus }: { orders: Order[], onUpdateStatus: (id: string, status: OrderStatus) => void }) => {
  const activeOrders = orders.filter(o => o.status !== 'COMPLETED' && o.status !== 'CANCELLED');
  const completedOrders = orders.filter(o => o.status === 'COMPLETED');

  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-4xl font-serif text-on-surface mb-2">Live Orders</h1>
          <p className="text-on-surface-variant max-w-xl">Real-time monitoring of the kitchen flow. Manage requests with surgical precision.</p>
        </div>
        <div className="flex gap-6">
          <div className="glass-panel px-8 py-3 rounded-xl border border-primary/10 text-center">
            <span className="block text-[10px] font-bold tracking-widest text-on-secondary-container">ACTIVE</span>
            <span className="text-3xl font-serif text-primary">{activeOrders.length}</span>
          </div>
          <div className="glass-panel px-8 py-3 rounded-xl border border-primary/10 text-center">
            <span className="block text-[10px] font-bold tracking-widest text-on-surface-variant">COMPLETED</span>
            <span className="text-3xl font-serif text-on-surface">{completedOrders.length}</span>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {activeOrders.map(order => (
          <motion.div 
            key={order.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 rounded-xl flex flex-col gap-6 border-primary/20 shadow-2xl relative"
          >
            <div className="absolute top-4 right-4">
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest border ${
                order.status === 'PENDING' ? 'bg-primary/20 text-primary border-primary/30' : 'bg-secondary-container/20 text-secondary-container border-secondary-container/30'
              }`}>
                {order.status}
              </span>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest text-primary mb-1 uppercase">ORDER #{order.id}</p>
              <h3 className="text-xl font-serif text-on-surface">Table {order.tableNumber} — {order.customerName}</h3>
              <p className="text-white/40 text-[10px] font-bold tracking-widest uppercase mt-1">
                {order.timestamp.toLocaleTimeString()}
              </p>
            </div>
            <ul className="space-y-3 border-y border-white/5 py-4 flex-grow">
              {order.items.map(item => (
                <li key={item.id} className="flex justify-between text-sm text-on-surface-variant">
                  <span>{item.quantity}x {item.name}</span>
                  <span className="font-semibold text-on-surface">${item.price * item.quantity}</span>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              {order.status === 'PENDING' ? (
                <button 
                  onClick={() => onUpdateStatus(order.id, 'PREPARING')}
                  className="flex-1 py-3 rounded bg-primary-container text-on-primary-container font-bold text-[10px] tracking-widest uppercase hover:brightness-110 transition-all"
                >
                  ACCEPT ORDER
                </button>
              ) : (
                <button 
                  onClick={() => onUpdateStatus(order.id, 'COMPLETED')}
                  className="flex-1 py-3 rounded bg-green-900/40 text-green-300 border border-green-700/50 font-bold text-[10px] tracking-widest uppercase hover:bg-green-700 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Check className="w-3 h-3" />
                  MARK COMPLETE
                </button>
              )}
              <button 
                onClick={() => onUpdateStatus(order.id, 'CANCELLED')}
                className="px-4 py-3 rounded border border-error text-error font-bold text-[10px] tracking-widest uppercase hover:bg-error/10 transition-all"
              >
                REJECT
              </button>
            </div>
          </motion.div>
        ))}
      </section>

      {activeOrders.length === 0 && (
        <div className="text-center py-20 bg-white/5 rounded-xl">
          <Clock className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/40 font-serif text-lg">No active orders at the moment</p>
        </div>
      )}
    </div>
  );
};

const ReservationsPage = () => (
  <div className="max-w-4xl mx-auto space-y-12">
    <div>
      <span className="font-bold text-primary text-[10px] uppercase tracking-widest mb-4 block">RESERVE YOUR EXPERIENCE</span>
      <h1 className="text-5xl font-serif text-on-background mb-6">Secure Your Seat at the Chef's Table</h1>
      <p className="font-light text-on-surface-variant text-lg">Indulge in an evening of unparalleled culinary artistry. Please provide your details below.</p>
    </div>
    <div className="glass-panel p-8 rounded-xl border-primary/20 shadow-2xl">
      <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="md:col-span-2">
          <label className="text-[10px] font-bold text-primary/60 uppercase tracking-widest mb-2 block">Full Name</label>
          <input className="w-full bg-transparent border-b border-primary/20 focus:border-primary focus:outline-none py-3 text-lg" placeholder="Jean Dupont" />
        </div>
        <div>
          <label className="text-[10px] font-bold text-primary/60 uppercase tracking-widest mb-2 block">Phone Number</label>
          <input className="w-full bg-transparent border-b border-primary/20 focus:border-primary focus:outline-none py-3" placeholder="+33 1 23 45 67 89" />
        </div>
        <div>
          <label className="text-[10px] font-bold text-primary/60 uppercase tracking-widest mb-2 block">Number of Guests</label>
          <select className="w-full bg-transparent border-b border-primary/20 focus:border-primary focus:outline-none py-3 appearance-none">
            <option className="bg-surface">2 Guests</option>
            <option className="bg-surface">4 Guests</option>
            <option className="bg-surface">6+ Private Vault</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] font-bold text-primary/60 uppercase tracking-widest mb-2 block">Preferred Date</label>
          <input type="date" className="w-full bg-transparent border-b border-primary/20 focus:border-primary focus:outline-none py-3" />
        </div>
        <div>
          <label className="text-[10px] font-bold text-primary/60 uppercase tracking-widest mb-2 block">Preferred Time</label>
          <div className="grid grid-cols-3 gap-2 mt-2">
            {['19:00', '20:30', '21:45'].map(time => (
              <button key={time} type="button" className="border border-primary/40 py-2 rounded text-[10px] font-bold tracking-widest hover:bg-primary hover:text-black transition-all">
                {time}
              </button>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <button className="w-full bg-gradient-to-r from-primary to-inverse-primary text-black font-bold text-xs tracking-widest py-5 rounded-lg hover:brightness-110 transition-all flex items-center justify-center gap-2">
            BOOK TABLE <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  </div>
);

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(i => i.id !== id));
      return;
    }
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const placeOrder = () => {
    const newOrder: Order = {
      id: Math.floor(1000 + Math.random() * 9000).toString(),
      items: [...cart],
      total: cartTotal + (cartTotal * 0.15),
      status: 'PENDING',
      tableNumber: '12', // Mock
      customerName: 'Guest Member', // Mock
      timestamp: new Date(),
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    window.location.href = '/admin'; // Redirect for demo flow
  };

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <TopNavBar cartCount={cart.reduce((a, b) => a + b.quantity, 0)} onCartClick={() => setIsCartOpen(true)} />
        <SideNavBar />
        
        <main className="md:ml-72 pt-32 px-6 md:px-12 pb-20">
          <Routes>
            <Route path="/" element={<CustomerMenu onAddToCart={addToCart} />} />
            <Route path="/checkout" element={
              <CheckoutPage 
                cart={cart} 
                onUpdateQuantity={updateQuantity} 
                onRemove={removeFromCart} 
                onPlaceOrder={placeOrder}
                total={cartTotal}
              />
            } />
            <Route path="/admin" element={<AdminDashboard orders={orders} onUpdateStatus={updateOrderStatus} />} />
            <Route path="/reserve" element={<ReservationsPage />} />
            {/* Fallbacks */}
            <Route path="*" element={<CustomerMenu onAddToCart={addToCart} />} />
          </Routes>
        </main>

        {/* Floating Cart & Notifications (Persistent for demo) */}
        {!window.location.pathname.includes('admin') && !window.location.pathname.includes('checkout') && (
          <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
              {cart.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="glass-panel px-6 py-4 rounded-xl border border-primary/30 flex items-center gap-6 shadow-2xl backdrop-blur-3xl"
                >
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Active Basket</span>
                    <div className="flex items-center gap-2">
                       <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                      </span>
                      <span className="font-serif text-lg leading-none">${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="h-10 w-px bg-primary/20" />
                  <Link to="/checkout" className="flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-lg font-bold text-[10px] tracking-widest uppercase hover:brightness-110 active:scale-95 transition-all">
                    GO TO CHECKOUT
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </BrowserRouter>
  );
}
