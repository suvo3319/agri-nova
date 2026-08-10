import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
  Link,
  useParams,
} from "react-router-dom";
import {
  ShoppingCart,
  ArrowLeft,
  Sun,
  Moon,
  Mail,
  Trash2,
  Plus,
  Minus,
  Phone,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { products } from "./data";

// Official WhatsApp Icon
const WhatsappIcon = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const Logo = () => (
  <div className="flex items-center gap-2 group">
    <div className="bg-brand p-2 rounded-xl shadow-lg shadow-brand/20">
      <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
        <path
          d="M50 90C50 90 20 70 20 40C20 20 40 10 50 30C60 10 80 20 80 40C80 70 50 90 50 90Z"
          fill="white"
        />
        <path
          d="M50 85V35"
          stroke="#0d9488"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M50 60L35 45"
          stroke="#0d9488"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M50 50L65 35"
          stroke="#0d9488"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    </div>
    <span className="text-xl font-black tracking-tight text-zinc-800 dark:text-zinc-100 uppercase">
      Agri <span className="text-brand">Nova</span>
    </span>
  </div>
);

// Individual Product Details Component
const ProductDetails = ({ cart, addToCart, updateQuantity }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  // Safe comparison in case ID in URL is string and data is integer
  const product = products.find((p) => String(p.id) === String(id));

  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="text-center py-32 animate-in fade-in duration-500">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <button
          onClick={() => navigate("/")}
          className="text-brand hover:underline font-semibold"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  // Fallback: If your data.js doesn't have an `images` array, we simulate a gallery with the single image
  const galleryImages = product.images || [
    product.image,
    product.image,
    product.image,
  ];
  const cartItem = cart.find((item) => item.id === product.id);
  const isSelected = !!cartItem;

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-brand mb-8 transition-colors"
      >
        <ArrowLeft size={18} className="mr-2" /> Back to Products
      </button>

      <div className="bg-white dark:bg-slate-900/50 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-6 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Side: Image Gallery */}
        <div className="flex flex-col gap-4">
          <div className="aspect-square rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 relative">
            <img
              src={galleryImages[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            <span className="absolute top-4 left-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-4 py-1.5 rounded-full text-xs font-black text-slate-800 dark:text-slate-200 shadow-sm tracking-wide uppercase">
              {product.category}
            </span>
          </div>

          {/* Thumbnails */}
          {galleryImages.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-24 h-24 flex-shrink-0 rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImage === idx
                      ? "border-brand shadow-md"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Product Info */}
        <div className="flex flex-col">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">
            {product.name}
          </h1>
          <div className="text-3xl font-black text-brand mb-8">
            ₹{product.price}
          </div>

          <div className="prose prose-slate dark:prose-invert mb-8">
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
              {product.description}
            </p>

            {/* Added extra details placeholder for depth */}
            <h4 className="font-bold text-slate-900 dark:text-white mt-6 mb-3 text-lg">
              Product Features:
            </h4>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-brand" /> Premium
                quality materials
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-brand" /> Eco-friendly
                packaging
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-brand" /> 100%
                Satisfaction Guarantee
              </li>
            </ul>
          </div>

          {/* Cart Controls */}
          <div className="mt-auto pt-8 border-t border-slate-200 dark:border-slate-800">
            {!isSelected ? (
              <button
                onClick={() => addToCart(product)}
                className="w-full h-14 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-lg hover:bg-brand dark:hover:bg-brand hover:text-white transition-colors shadow-lg active:scale-95 flex items-center justify-center gap-2"
              >
                <Plus size={24} /> Add to Bag
              </button>
            ) : (
              <div className="flex items-center justify-between bg-brand/10 dark:bg-brand/20 rounded-2xl p-2 border border-brand/20">
                <div className="flex items-center">
                  <button
                    onClick={() => updateQuantity(product.id, -1)}
                    className="w-12 h-12 flex items-center justify-center text-brand hover:bg-white dark:hover:bg-slate-800 rounded-xl transition-colors shadow-sm"
                  >
                    <Minus size={20} strokeWidth={3} />
                  </button>
                  <span className="w-16 text-center font-black text-xl text-brand">
                    {cartItem.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(product.id, 1)}
                    className="w-12 h-12 flex items-center justify-center text-brand hover:bg-white dark:hover:bg-slate-800 rounded-xl transition-colors shadow-sm"
                  >
                    <Plus size={20} strokeWidth={3} />
                  </button>
                </div>
                <button
                  onClick={() => navigate("/cart")}
                  className="px-6 h-12 bg-brand text-white font-bold rounded-xl shadow-md hover:bg-brand-dark transition-colors"
                >
                  View Bag
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("agri_theme") === "dark",
  );
  const [cart, setCart] = useState(() => {
    const saved = sessionStorage.getItem("agri_nova_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [sortOption, setSortOption] = useState("default");
  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");

  const CONTACT = {
    phone: "9330483319",
    whatsapp: "919330483319",
    email: "subhajitmalick67@gmail.com",
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("agri_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("agri_theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    sessionStorage.setItem("agri_nova_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : item;
          }
          return item;
        })
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const getSortedProducts = () => {
    let sorted = [...products];
    if (sortOption === "price-low") sorted.sort((a, b) => a.price - b.price);
    if (sortOption === "price-high") sorted.sort((a, b) => b.price - a.price);
    if (sortOption === "top-10")
      sorted.sort((a, b) => b.sales - a.sales).slice(0, 10);
    return sorted;
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const executeCheckout = (e) => {
    e.preventDefault();
    if (!address.trim() || !customerName.trim()) {
      return alert("Please enter your name and address.");
    }

    // Get the base URL of the website dynamically
    const siteUrl = window.location.origin;

    let waMessage = `*New Order from Agri Nova!*\n\n`;
    waMessage += `Hi there! I am excited to place an order for the following items:\n\n`;

    cart.forEach((item) => {
      waMessage += `- *${item.name}*\n`;
      waMessage += `  Qty: ${item.quantity}  |  Rs. ${item.price} each\n`;
      waMessage += `  Link: ${siteUrl}/product/${item.id}\n\n`; // <--- Added link here
    });

    waMessage += `*Estimated Total: Rs. ${cartTotal}*\n\n`;
    waMessage += `*Delivery Details:*\n`;
    waMessage += `Name: ${customerName}\n`;
    waMessage += `Address: ${address}\n\n`;
    waMessage += `Please confirm if these items are available and let me know how to proceed with the payment. Thank you!`;

    const waUrl = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(waMessage)}`;

    window.open(waUrl, "_blank");

    setCart([]);
    setAddress("");
    setCustomerName("");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F8FAFC] dark:bg-[#0B0F19] text-slate-800 dark:text-slate-100">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-[#0B0F19]/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="focus:outline-none">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-2 font-semibold text-sm bg-slate-100 dark:bg-slate-800/50 p-1.5 rounded-full">
            <Link
              to="/"
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                location.pathname === "/"
                  ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Shop
            </Link>
            <Link
              to="/support"
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                location.pathname === "/support"
                  ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Support
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link
              to="/cart"
              className="relative p-3 bg-brand text-white rounded-full hover:bg-brand-dark transition-all hover:scale-105 shadow-lg shadow-brand/30"
            >
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white dark:border-[#0B0F19]">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Routes>
          {/* HOME / SHOP ROUTE */}
          <Route
            path="/"
            element={
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                  <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                    Discover
                  </h1>

                  <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto hide-scrollbar">
                    {[
                      { id: "default", label: "Recommended" },
                      { id: "top-10", label: "Top Sellers" },
                      { id: "price-low", label: "Lowest Price" },
                      { id: "price-high", label: "Highest Price" },
                    ].map((filter) => (
                      <button
                        key={filter.id}
                        onClick={() => setSortOption(filter.id)}
                        className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 border ${
                          sortOption === filter.id
                            ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-md"
                            : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-brand/50 hover:text-brand"
                        }`}
                      >
                        {filter.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
                  {getSortedProducts().map((product) => {
                    const cartItem = cart.find(
                      (item) => item.id === product.id,
                    );
                    const isSelected = !!cartItem;

                    return (
                      <div
                        key={product.id}
                        className={`group relative flex flex-col bg-white dark:bg-slate-900/50 rounded-[2rem] p-4 transition-all duration-300 hover:-translate-y-1 ${
                          isSelected
                            ? "ring-2 ring-brand shadow-[0_10px_30px_rgba(13,148,136,0.15)]"
                            : "border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl hover:border-brand/30"
                        }`}
                      >
                        {/* Image linked to product details */}
                        <Link
                          to={`/product/${product.id}`}
                          className="relative aspect-[4/3] rounded-[1.5rem] overflow-hidden bg-slate-100 dark:bg-slate-800 mb-4 block"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                          />
                          <span className="absolute top-4 left-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-4 py-1.5 rounded-full text-xs font-black text-slate-800 dark:text-slate-200 shadow-sm tracking-wide uppercase">
                            {product.category}
                          </span>
                        </Link>

                        <div className="h-px w-full bg-slate-200 dark:bg-slate-700 mb-5"></div>

                        <div className="px-2 pb-2 flex flex-col flex-grow">
                          {/* Title linked to product details */}
                          <Link
                            to={`/product/${product.id}`}
                            className="hover:text-brand transition-colors"
                          >
                            <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white leading-snug">
                              {product.name}
                            </h3>
                          </Link>

                          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 flex-grow leading-relaxed line-clamp-2">
                            {product.description}
                          </p>

                          <div className="flex items-center justify-between mt-auto">
                            <div className="flex flex-col">
                              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                                Price
                              </span>
                              <span className="text-2xl font-black text-brand">
                                ₹{product.price}
                              </span>
                            </div>

                            {!isSelected ? (
                              <button
                                onClick={() => addToCart(product)}
                                className="h-12 w-12 rounded-2xl bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-slate-900 hover:bg-brand dark:hover:bg-brand hover:text-white transition-colors shadow-md active:scale-95"
                              >
                                <Plus size={20} strokeWidth={3} />
                              </button>
                            ) : (
                              <div className="h-12 flex items-center bg-brand/10 dark:bg-brand/20 rounded-2xl px-2 shadow-sm border border-brand/20">
                                <button
                                  onClick={() => updateQuantity(product.id, -1)}
                                  className="p-2 text-brand hover:bg-white dark:hover:bg-slate-800 rounded-xl transition-colors"
                                >
                                  <Minus size={18} strokeWidth={3} />
                                </button>
                                <span className="w-8 text-center font-bold text-brand">
                                  {cartItem.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(product.id, 1)}
                                  className="p-2 text-brand hover:bg-white dark:hover:bg-slate-800 rounded-xl transition-colors"
                                >
                                  <Plus size={18} strokeWidth={3} />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            }
          />

          {/* PRODUCT DETAILS ROUTE */}
          <Route
            path="/product/:id"
            element={
              <ProductDetails
                cart={cart}
                addToCart={addToCart}
                updateQuantity={updateQuantity}
              />
            }
          />

          {/* CART ROUTE */}
          <Route
            path="/cart"
            element={
              <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-black">Shopping Bag</h2>
                  <Link
                    to="/"
                    className="text-sm font-semibold text-brand hover:underline"
                  >
                    Continue Shopping
                  </Link>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-32 bg-white dark:bg-slate-900/50 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm">
                    <ShoppingCart
                      size={48}
                      className="mx-auto text-slate-300 dark:text-slate-700 mb-6"
                    />
                    <p className="text-slate-500 text-lg mb-8">
                      Your bag is empty.
                    </p>
                    <Link
                      to="/"
                      className="inline-block bg-brand text-white font-bold px-8 py-3.5 rounded-xl hover:bg-brand-dark transition-colors"
                    >
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-6 p-4 bg-white dark:bg-slate-900/50 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
                        >
                          <Link to={`/product/${item.id}`} className="shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-28 h-28 object-cover rounded-[1.25rem]"
                            />
                          </Link>
                          <div className="flex-grow flex flex-col justify-between py-2 pr-2">
                            <div className="flex justify-between">
                              <Link
                                to={`/product/${item.id}`}
                                className="hover:text-brand transition-colors"
                              >
                                <h4 className="font-bold text-lg leading-tight pr-4">
                                  {item.name}
                                </h4>
                              </Link>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-slate-400 hover:text-rose-500 transition-colors"
                              >
                                <Trash2 size={20} />
                              </button>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                              <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                                <button
                                  onClick={() => updateQuantity(item.id, -1)}
                                  className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded-lg shadow-sm transition-colors"
                                >
                                  <Minus size={16} />
                                </button>
                                <span className="font-bold text-sm w-4 text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, 1)}
                                  className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded-lg shadow-sm transition-colors"
                                >
                                  <Plus size={16} />
                                </button>
                              </div>
                              <span className="font-black text-xl">
                                ₹{item.price * item.quantity}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="lg:col-span-1">
                      <div className="bg-white dark:bg-slate-900/50 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm sticky top-28">
                        <h3 className="text-xl font-bold mb-6">Summary</h3>
                        <div className="space-y-4 text-sm mb-6 border-b border-slate-100 dark:border-slate-800 pb-6">
                          <div className="flex justify-between text-slate-500">
                            <span>Subtotal</span>
                            <span className="font-semibold">₹{cartTotal}</span>
                          </div>
                          <div className="flex justify-between text-slate-500">
                            <span>Shipping</span>
                            <span className="text-brand font-semibold">
                              TBD via WhatsApp
                            </span>
                          </div>
                        </div>
                        <div className="flex justify-between items-end mb-8">
                          <span className="font-bold">Total</span>
                          <span className="text-4xl font-black text-brand">
                            ₹{cartTotal}
                          </span>
                        </div>
                        <button
                          onClick={() => navigate("/checkout")}
                          className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-95 transition-transform shadow-xl shadow-slate-900/20"
                        >
                          Secure Checkout
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            }
          />

          {/* CHECKOUT ROUTE */}
          <Route
            path="/checkout"
            element={
              <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Link
                  to="/cart"
                  className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-brand mb-8 transition-colors"
                >
                  <ArrowLeft size={18} className="mr-2" /> Return to Bag
                </Link>

                <div className="bg-white dark:bg-slate-900/50 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-xl shadow-slate-200/50 dark:shadow-none">
                  <h2 className="text-3xl font-black mb-8">Delivery Details</h2>

                  <form onSubmit={executeCheckout} className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">
                        Delivery Address
                      </label>
                      <textarea
                        required
                        rows="4"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all resize-none"
                      />
                    </div>

                    <div className="pt-8">
                      <button
                        type="submit"
                        className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-lg font-extrabold py-5 rounded-2xl transition-all hover:-translate-y-1 active:translate-y-0 shadow-lg shadow-[#25D366]/40 flex items-center justify-center gap-3"
                      >
                        <WhatsappIcon className="w-7 h-7 fill-white" />
                        Complete Order on WhatsApp
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            }
          />

          {/* SUPPORT ROUTE */}
          <Route
            path="/support"
            element={
              <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-4xl font-black mb-4 text-center">
                  We're here to help
                </h1>
                <p className="text-slate-500 text-center mb-16">
                  Reach out to the Global Agri Nova team for bulk orders or
                  inquiries.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-900/50 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 flex items-start gap-5 shadow-sm">
                      <div className="bg-brand/10 p-3.5 rounded-2xl text-brand">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">
                          Our Headquarters
                        </h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                          21, Anand Nagar, Ghola,
                          <br />
                          Sodepur, Kolkata-111
                          <br />
                          India
                        </p>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900/50 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 flex items-start gap-5 shadow-sm">
                      <div className="bg-brand/10 p-3.5 rounded-2xl text-brand">
                        <Phone size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">
                          Call or WhatsApp
                        </h3>
                        <p className="text-slate-500 text-sm mb-2">
                          Mon-Fri from 9am to 6pm.
                        </p>
                        <a
                          href={`tel:+91${CONTACT.phone}`}
                          className="font-bold text-brand hover:underline"
                        >
                          +91 {CONTACT.phone}
                        </a>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900/50 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 flex items-start gap-5 shadow-sm">
                      <div className="bg-brand/10 p-3.5 rounded-2xl text-brand">
                        <Mail size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Email Us</h3>
                        <p className="text-slate-500 text-sm mb-2">
                          We typically reply within 24 hours.
                        </p>
                        <a
                          href={`mailto:${CONTACT.email}`}
                          className="font-bold text-brand hover:underline"
                        >
                          {CONTACT.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="bg-brand text-white p-10 rounded-[2.5rem] shadow-2xl shadow-brand/20 flex flex-col justify-center items-center text-center">
                    <WhatsappIcon className="w-16 h-16 fill-white/90 mb-6" />
                    <h3 className="text-2xl font-bold mb-4">
                      Fastest Response
                    </h3>
                    <p className="text-brand-light mb-10 opacity-90">
                      Click below to open a direct WhatsApp chat with our
                      support team immediately.
                    </p>
                    <a
                      href={`https://wa.me/${CONTACT.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-white text-brand font-black py-4 px-10 rounded-2xl hover:scale-105 active:scale-95 transition-transform shadow-xl"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
