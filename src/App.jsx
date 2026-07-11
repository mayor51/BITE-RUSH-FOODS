import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  ChevronRight, 
  ShoppingBag, 
  Star, 
  Clock, 
  Flame,
  Menu as MenuIcon,
  X
} from 'lucide-react';

const FOOD_ITEMS = [
  {
    id: 1,
    name: "Classic Rush Burger",
    price: 12.99,
    category: "Burgers",
    image: "https://picsum.photos/seed/burger1/600/400",
    rating: 4.8,
    prepTime: "15-20 min",
    isHot: true
  },
  {
    id: 2,
    name: "Spicy Inferno Pizza",
    price: 18.50,
    category: "Pizzas",
    image: "https://picsum.photos/seed/pizza1/600/400",
    rating: 4.9,
    prepTime: "25-30 min",
    isHot: true
  },
  {
    id: 3,
    name: "Crispy Golden Fries",
    price: 5.99,
    category: "Sides",
    image: "https://picsum.photos/seed/fries1/600/400",
    rating: 4.5,
    prepTime: "10 min"
  },
  {
    id: 4,
    name: "Tropical Rush Smoothie",
    price: 6.50,
    category: "Drinks",
    image: "https://picsum.photos/seed/drink1/600/400",
    rating: 4.7,
    prepTime: "5 min"
  },
  {
    id: 5,
    name: "Double Cheese Melt",
    price: 14.99,
    category: "Burgers",
    image: "https://picsum.photos/seed/burger2/600/400",
    rating: 4.6,
    prepTime: "15-20 min"
  },
  {
    id: 6,
    name: "Veggie Delight Pizza",
    price: 16.99,
    category: "Pizzas",
    image: "https://picsum.photos/seed/pizza2/600/400",
    rating: 4.4,
    prepTime: "20-25 min"
  },
  {
    id: 7,
    name: "Buffalo Wings (8pcs)",
    price: 11.99,
    category: "Sides",
    image: "https://picsum.photos/seed/wings1/600/400",
    rating: 4.8,
    prepTime: "15 min",
    isHot: true
  },
  {
    id: 8,
    name: "Iced Caramel Latte",
    price: 5.50,
    category: "Drinks",
    image: "https://picsum.photos/seed/coffee1/600/400",
    rating: 4.9,
    prepTime: "5 min"
  }
];

const CATEGORIES = ["All", "Burgers", "Pizzas", "Sides", "Drinks"];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredItems = activeCategory === "All" 
    ? FOOD_ITEMS 
    : FOOD_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-[#FF4D00] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#FF4D00] rounded-xl flex items-center justify-center rotate-12">
              <Flame className="text-white w-6 h-6 -rotate-12" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic">
              Bite<span className="text-[#FF4D00]">Rush</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
            {["Home", "Menu", "About", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="hover:text-[#FF4D00] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-4 h-4 bg-[#FF4D00] text-[10px] flex items-center justify-center rounded-full font-bold">
                0
              </span>
            </button>
            <button 
              className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-3xl font-black uppercase italic">
              {["Home", "Menu", "About", "Contact"].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-[#FF4D00]"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-[#FF4D00]/20 text-[#FF4D00] rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6 border border-[#FF4D00]/30">
              Fastest Delivery in Town
            </span>
            <h1 className="text-6xl md:text-9xl font-black uppercase italic leading-[0.85] mb-8 tracking-tighter">
              Bite Fast.<br />
              <span className="text-[#FF4D00]">Rush</span> Hard.
            </h1>
            <p className="max-w-xl mx-auto text-lg text-white/60 mb-10 font-medium">
              Experience the ultimate flavor explosion. Premium ingredients, lightning-fast service, and a taste that keeps you coming back for more.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-10 py-5 bg-[#FF4D00] text-white font-black uppercase italic tracking-wider rounded-2xl hover:bg-[#FF6A29] transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group">
                Order Now <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto px-10 py-5 bg-white/5 border border-white/10 text-white font-black uppercase italic tracking-wider rounded-2xl hover:bg-white/10 transition-all">
                View Menu
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-white" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-32 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <span className="text-[#FF4D00] font-black uppercase tracking-widest text-sm mb-4 block">Our Menu</span>
              <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter">
                Choose Your <span className="text-white/20">Rush</span>
              </h2>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                      ? 'bg-[#FF4D00] text-white' 
                      : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden hover:border-[#FF4D00]/50 transition-colors"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {item.isHot && (
                        <div className="bg-[#FF4D00] text-white p-2 rounded-xl shadow-lg">
                          <Flame className="w-4 h-4" />
                        </div>
                      )}
                      <div className="bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        {item.rating}
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center justify-between">
                        <span className="text-xs font-bold text-white/80 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {item.prepTime}
                        </span>
                        <span className="text-[#FF4D00] font-black italic">${item.price}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-black uppercase italic mb-4 group-hover:text-[#FF4D00] transition-colors">
                      {item.name}
                    </h3>
                    <button className="w-full py-4 bg-white/5 hover:bg-[#FF4D00] text-white font-black uppercase italic text-xs tracking-widest rounded-2xl transition-all flex items-center justify-center gap-2 group/btn">
                      Add To Bag <ShoppingBag className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-[#FF4D00] rounded-xl flex items-center justify-center rotate-12">
                  <Flame className="text-white w-6 h-6 -rotate-12" />
                </div>
                <span className="text-3xl font-black tracking-tighter uppercase italic">
                  Bite<span className="text-[#FF4D00]">Rush</span>
                </span>
              </div>
              <p className="text-white/40 max-w-sm mb-8 leading-relaxed">
                The ultimate destination for food lovers who value speed and quality. Join the rush and taste the difference.
              </p>
              <div className="flex items-center gap-4">
                <a 
                  href="https://instagram.com/biterush" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-[#FF4D00] hover:scale-110 transition-all group"
                >
                  <Instagram className="w-5 h-5 text-white/60 group-hover:text-white" />
                </a>
                <a 
                  href="https://facebook.com/biterush" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-[#FF4D00] hover:scale-110 transition-all group"
                >
                  <Facebook className="w-5 h-5 text-white/60 group-hover:text-white" />
                </a>
                <a 
                  href="https://twitter.com/biterush" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-[#FF4D00] hover:scale-110 transition-all group"
                >
                  <Twitter className="w-5 h-5 text-white/60 group-hover:text-white" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-black uppercase italic tracking-widest mb-8">Quick Links</h4>
              <ul className="flex flex-col gap-4 text-white/40 text-sm font-medium uppercase tracking-widest">
                <li><a href="#home" className="hover:text-[#FF4D00] transition-colors">Home</a></li>
                <li><a href="#menu" className="hover:text-[#FF4D00] transition-colors">Menu</a></li>
                <li><a href="#about" className="hover:text-[#FF4D00] transition-colors">About</a></li>
                <li><a href="#contact" className="hover:text-[#FF4D00] transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-black uppercase italic tracking-widest mb-8">Contact Us</h4>
              <ul className="flex flex-col gap-4 text-white/40 text-sm">
                <li>123 Flavor Street,<br />Gourmet City, GC 54321</li>
                <li>+1 (555) BITE-RUSH</li>
                <li>hello@biterush.com</li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-white/20 text-xs font-bold uppercase tracking-widest">
              © 2026 BITE RUSH FOODS. ALL RIGHTS RESERVED.
            </p>
            <div className="flex items-center gap-8 text-white/20 text-[10px] font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
