'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Bed, 
  Sofa, 
  Utensils, 
  Tv, 
  Sparkles, 
  Clock, 
  MapPin, 
  Phone, 
  Shield, 
  Truck, 
  Heart, 
  ArrowRight, 
  Star, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  X, 
  Send, 
  Award, 
  DollarSign, 
  Eye, 
  Calendar, 
  Loader2,
  Menu,
  Sun,
  Moon,
  ThumbsUp,
  Map,
  BadgeCheck,
  ChevronLeft
} from 'lucide-react';

// Interfaces
interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  originalPrice: string;
  image: string;
  description: string;
  features: string[];
  dimensions: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  location: string;
  initials: string;
  date: string;
}

interface GalleryImage {
  id: number;
  title: string;
  category: string;
  image: string;
}

// Structured Static Data
const CATEGORIES = [
  { id: 'all', name: 'All Collections' },
  { id: 'bedroom', name: 'Bedroom Furniture' },
  { id: 'living', name: 'Living Room' },
  { id: 'dining', name: 'Dining Furniture' },
  { id: 'tvunits', name: 'TV Units' },
  { id: 'wardrobes', name: 'Wardrobes' },
  { id: 'custom', name: 'Custom Furniture' }
];

const PRODUCTS: Product[] = [
  {
    id: 'king-box-bed',
    name: 'Luxury King Size Box Bed',
    category: 'bedroom',
    price: '₹68,999',
    originalPrice: '₹85,000',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800',
    description: 'Our flagship teak finished king size bed, featuring a heavily padded luxury headboard and an advanced smooth hydraulic-lift structure for spacious box storage underneath.',
    features: ['100% Genuine Teak Finish', 'Smooth Hydraulic Lift Storage', 'High-Density Headboard Padding', '5-Year Termite Warranty'],
    dimensions: '78" L x 72" W x 48" H'
  },
  {
    id: 'padded-bed',
    name: 'Luxury Padded Bed',
    category: 'bedroom',
    price: '₹58,999',
    originalPrice: '₹72,000',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=800',
    description: 'An architectural statement bed upholstered in ultra-plush stain-resistant velvet fabric. Cushioned headboard provides premium dual-angle comfort for reading and relaxing.',
    features: ['Suede-Velvet Stain Resistant Fabric', 'Kiln-Dried Hardwood Frame', 'Anti-Squeak Wooden Slats', 'Deep Storage Compartments'],
    dimensions: '82" L x 74" W x 52" H'
  },
  {
    id: 'stylo-bed',
    name: 'Amazing Stylo Bed',
    category: 'bedroom',
    price: '₹41,990',
    originalPrice: '₹52,000',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800',
    description: 'Sleek, minimalist lines meet high-utility engineering. Features contemporary dual-pattern wooden laminate with easy pull-out side drawers for rapid storage access.',
    features: ['High-Gloss Scratch Resistant Laminate', 'Four Dual-Glide Front Drawers', 'Ergonomic Curved Headboard Support', 'Moisture-Resistant Multi-Ply Base'],
    dimensions: '78" L x 72" W x 42" H'
  },
  {
    id: 'moon-bed',
    name: 'Premium Moon Bed',
    category: 'bedroom',
    price: '₹41,990',
    originalPrice: '₹52,000',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800',
    description: 'Inspired by lunar elegance, this bed boasts a unique circular-curved aesthetic frame with hand-tufted jewel button points across its gold-accented premium border.',
    features: ['Curved Lunar Inspired Silhouette', 'Hand-Tufted Cushion Detailing', 'Premium Royal Finish Wood', 'Heavy Load Tested Base (Up to 450kg)'],
    dimensions: '80" L x 74" W x 46" H'
  },
  {
    id: 'audi-bed',
    name: 'Audi Design King Size Bed',
    category: 'bedroom',
    price: '₹49,990',
    originalPrice: '₹62,000',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    description: 'A sports-luxury themed aerodynamic bed frame with glowing LED ambient channels integrated along the sideboards and dual embedded smart USB charging console docks.',
    features: ['Aerodynamic Contour Framing', 'Integrated Smart LED Accent Lighting', 'Dual Headboard USB Charging Ports', 'Premium Grain Veneerd Solid Oak Cladding'],
    dimensions: '84" L x 75" W x 44" H'
  },
  {
    id: 'drawer-counter-bed',
    name: 'Front Drawer Counter Bed',
    category: 'bedroom',
    price: '₹45,990',
    originalPrice: '₹58,000',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
    description: 'The ultimate space-saver designed for modern apartments. Houses dual full-length heavy duty front drawers that pull out seamlessly on dust-proof precision ball-bearing tracks.',
    features: ['Extra Deep Dual Front-Pull Drawers', 'Dust-Proof Track Roller Base', 'Reinforced Solid Salwood Support Beam', 'Warm Honey Oak Polyurethane Finish'],
    dimensions: '78" L x 72" W x 40" H'
  },
  {
    id: 'l-shape-sofa',
    name: 'Luxury Velvet L-Shape Sofa Set',
    category: 'living',
    price: '₹54,990',
    originalPrice: '₹70,050',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
    description: 'A luxurious modular sectional designed to accommodate the whole family. Perfect density 40-grade foam and broad track arms wrapped in breathable plush fabric.',
    features: ['Supreme 40-Density Anti-Sagging Foam', 'Custom Configurable Left/Right Lounger', 'Hardwood Anti-Warp Structural Frame', 'Includes 5 Free Designer Accent Pillows'],
    dimensions: '108" W x 65" Sectional Depth x 32" H'
  },
  {
    id: 'marble-dining',
    name: 'Royal 6-Seater Marble Dining Set',
    category: 'dining',
    price: '₹48,990',
    originalPrice: '₹62,000',
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&q=80&w=800',
    description: 'Crafted with a heavy-gauge Italian white marble pattern top on top-tier solid wood legs. Accompanied by six highly supportive wooden chairs upholstered in stain-safe fabric.',
    features: ['Solid Teak Wood Legs & Frame', 'Heat and Water Resistant Engineered Top', 'Ergonomic Fabric-Padded High-Back Chairs', 'Seating Height Optimized for Standard Indian Homes'],
    dimensions: '66" L x 36" W x 30" H'
  }
];

const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, title: 'Luxury King Size Bed Showroom Display', category: 'beds', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Premium Padded Headboard Bed', category: 'beds', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Modular L-Shape Sofa Set Gray', category: 'sofasets', image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Teak Wooden Sofa Set 3+1+1', category: 'sofasets', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800' },
  { id: 5, title: '6-Seater Solid Wood Dining Set', category: 'diningtables', image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&q=80&w=800' },
  { id: 6, title: 'Polished Marble Top 4-Seater Dining', category: 'diningtables', image: 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&q=80&w=800' },
  { id: 7, title: 'Floating Modular TV Unit with LED', category: 'tvunits', image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800' },
  { id: 8, title: 'Sliding Mirror Panel 3-Door Wardrobe', category: 'wardrobes', image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&q=80&w=800' },
  { id: 9, title: 'Premium Modular Bedroom Wardrobes', category: 'wardrobes', image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&q=80&w=800' },
  { id: 10, title: 'Main Showroom Interior Entryway', category: 'store', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800' },
  { id: 11, title: 'Premium Living Room Display Setup', category: 'store', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800' },
  { id: 12, title: 'Custom Wooden Credenza Cabinet', category: 'tvunits', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800' }
];

const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Aman Agrawal",
    rating: 5,
    text: "Best products with reasonable price are available here. Very good environment and amazing experience. Strongly recommend visiting for luxury beds.",
    location: "Jharsuguda, Odisha",
    initials: "AA",
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "Rinki Patel",
    rating: 5,
    text: "Amazing selection available. Every single piece of furniture is worth the price. The finish on our custom teak bed was beautifully executed.",
    location: "Marwari Para, Jharsuguda",
    initials: "RP",
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Debashish Pradhan",
    rating: 5,
    text: "We purchased a highly comfortable custom sofa set & couch. Huge variety of beautiful fabric material to choose from. Best value for money store.",
    location: "Mangal Bazar Road, Jharsuguda",
    initials: "DP",
    date: "2 months ago"
  },
  {
    id: 4,
    name: "Shekhar Sharma",
    rating: 5,
    text: "Premium classy furniture always in trend. Visited multiple shops in Odisha, but the collection and pricing of beds here is simply unmatched.",
    location: "Rairangapur / Jharsuguda",
    initials: "SS",
    date: "3 months ago"
  },
  {
    id: 5,
    name: "Meenakshi Sen",
    rating: 5,
    text: "Amazing Home has the best collection of dining tables and modular TV units. Excellent customer service with clear explanation of EMI facility.",
    location: "Jharsuguda Bypass",
    initials: "MS",
    date: "3 months ago"
  }
];

const FAQS: FAQItem[] = [
  {
    question: "Which is the best furniture store in Jharsuguda?",
    answer: "Amazing Home Furniture is widely recognized as the premium and best furniture store in Jharsuguda, Odisha. We provide an extensive collection of luxury beds, sofa sets, TV units, luxury box beds, mattresses, and dining tables, combining premium crafted quality with highly affordable, transparent pricing."
  },
  {
    question: "Where is your furniture showroom located in Jharsuguda?",
    answer: "Our showroom is centrally located at Mangal Bazar Road, Near Co-Operative Bank, Marwari Para, Jharsuguda, Odisha 768201. You can easily find us on Google Maps for step-by-step driving directions."
  },
  {
    question: "Do you offer easy EMI finance options for furniture?",
    answer: "Yes, we provide flexible and easy EMI finance options at our showroom through top financial partners (including Bajaj Finserv, HDFC, and other leading credit cards). This makes buying your premium bedroom or living room set highly affordable."
  },
  {
    question: "Do you provide custom furniture manufacturing solutions?",
    answer: "Absolutely! We specialize in custom-tailored furniture. You can select your preferred heavy timber (such as Premium Seasoned Teak wood or Sal wood), custom dimensions, fabric textures or colors, and our styling experts will build it to fit your space perfectly."
  },
  {
    question: "What types of premium beds do you have in stock?",
    answer: "We carry a wide variety of beds, including King Size Beds, Luxury Padded beds, Box Storage Beds with hydraulic-lift mechanisms, Stylo Beds, Moon Beds with curved aesthetics, Audi Design beds with built-in led channels, and Front Drawer Counter beds."
  },
  {
    question: "What sofa set styles are available at Amazing Home Furniture?",
    answer: "Our living room collection includes modern L-shape sectional sofas, traditional wood sofa sets (such as 3+1+1 teak carvings), modern recliner seats, premium fabric couches, and custom upholstery items in customized seat counts."
  },
  {
    question: "Can I visit the store to inspect the furniture quality in person?",
    answer: "Yes! We highly encourage you to visit our spacious Jharsuguda showroom. You can feel the rich hardwood grain, inspect the double-stitching upholstery quality, test the hydraulic bed lifts, and check the comfort level of our high-density foam cushions in person."
  },
  {
    question: "What are your showroom timings?",
    answer: "Our showroom is open daily (including Sundays) from 10:00 AM to 9:00 PM to help you transform your home into a premium living experience."
  },
  {
    question: "Do your wood products come with termitic and structural warranty?",
    answer: "Yes, our genuine wood furniture items are constructed from seasoned premium timber chemical-treated against termites, wood-borers, and moisture warping. We provide up to a 5-to-10-year structural warranty depending on the product model."
  },
  {
    question: "Do you deliver furniture near Jharsuguda and neighboring cities?",
    answer: "Yes, we offer safe, blanket-wrapped logistics and prompt home delivery across Jharsuguda town, Belpahar, Brajrajnagar, Sambalpur, Sundargarh, and other northern region cities of Odisha."
  },
  {
    question: "What is the wood material used in your beds and tables?",
    answer: "We prioritize genuine premium Teakwood (Sagwan), heavy-grade Salwood, and durable marine-grade plywood. We do not compromise on structural support, ensuring our products last for generations."
  },
  {
    question: "Why should I trust Amazing Home Furniture over online stores?",
    answer: "With a high local rating of 4.7+ stars, we provide a hands-on physical inspection of materials, personalized customized consulting, face-to-face service trust, direct transportation safety, zero assembly hassles, and outstanding local support after delivery."
  },
  {
    question: "Do you provide modular TV Units and Wardrobes?",
    answer: "Yes! We manufacture gorgeous space-efficient wall-mounted TV consoles and sleek wardrobes with customizable internal storage, sliding mirrors, and premium soft-closing hardware doors."
  },
  {
    question: "How do I make a business inquiry about a certain model?",
    answer: "Simply click any WhatsApp Instant Inquiry button right on our website, or call our direct customer helpline at 098278 61311. Our furniture designers will guide you with details, pricing, and visual catalogs."
  },
  {
    question: "Are your furniture fabric options pet-friendly and stain-resistant?",
    answer: "Yes, we offer specialized collections of heavy-duty, tightly-woven suede, velvet, and leatherette fabrics that resist coffee/tea spills, scratches, and dust for extreme family and pet durability."
  }
];

// Helper: Lightweight Counter Animation Component
function AnimatedCounter({ target, duration = 1.5, suffix = "" }: { target: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) return;

    const totalMs = duration * 1000;
    const intervalTime = 30; // 30ms step
    const steps = Math.ceil(totalMs / intervalTime);
    const increment = Math.ceil(end / steps);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [target, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function Home() {
  // Themes
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  // States
  const [activeTab, setActiveTab] = useState('home');
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedReviewPage, setSelectedReviewPage] = useState(0);
  const [galleryLightboxIndex, setGalleryLightboxIndex] = useState<number | null>(null);
  const [faqExpanded, setFaqExpanded] = useState<number | null>(null);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interest: 'Beds & Bedrooms',
    message: ''
  });
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  // Sync theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const isDark = savedTheme === 'dark';
    setTimeout(() => {
      setMounted(true);
      if (isDark) {
        setTheme('dark');
        document.documentElement.classList.add('dark');
      } else {
        setTheme('light');
        document.documentElement.classList.remove('dark');
      }
    }, 0);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Nav scroll handler
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'why-us', 'products', 'categories', 'gallery', 'about', 'reviews', 'faq', 'contact'];
      const scrollPos = window.scrollY + 100;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Form validations
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.name.trim()) errors.name = 'Full Name is required';
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^[0-9+ ]{10,15}$/.test(formData.phone.trim().replace(/\s/g, ''))) {
      errors.phone = 'Please enter a valid phone number (10-12 digits)';
    }
    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) errors.message = 'Please input a brief inquiry message';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setFormLoading(true);
    // Simulate real database or API POST safely
    setTimeout(() => {
      setFormLoading(false);
      setFormSubmitted(true);
      // Pre-fill WhatsApp link redirect optionally for enhanced user conversion
      const waText = `Hello Amazing Home Furniture! My name is ${formData.name}. I am highly interested in "${formData.interest}". Message: ${formData.message}. (Tel: ${formData.phone})`;
      window.open(`https://api.whatsapp.com/send?phone=919827861311&text=${encodeURIComponent(waText)}`, '_blank');
    }, 1200);
  };

  const handleWhatsAppProduct = (product: Product) => {
    const text = `Hello Amazing Home Furniture, I am interested in inquiring about the "${product.name}" priced at ${product.price}. Could you please share more designs & delivery timelines for Jharsuguda?`;
    window.open(`https://api.whatsapp.com/send?phone=919827861311&text=${encodeURIComponent(text)}`, '_blank');
  };

  // Gallery Navigation inside Lightbox
  const filteredGallery = galleryFilter === 'all' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === galleryFilter);

  const handlePrevImage = () => {
    if (galleryLightboxIndex === null) return;
    const newIdx = galleryLightboxIndex === 0 ? filteredGallery.length - 1 : galleryLightboxIndex - 1;
    setGalleryLightboxIndex(newIdx);
  };

  const handleNextImage = () => {
    if (galleryLightboxIndex === null) return;
    const newIdx = galleryLightboxIndex === filteredGallery.length - 1 ? 0 : galleryLightboxIndex + 1;
    setGalleryLightboxIndex(newIdx);
  };

  // Structured Data Schema definitions
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    "name": "Amazing Home Furniture",
    "image": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800",
    "priceRange": "₹₹",
    "telephone": "098278 61311",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Mangal Bazar Road, Near Co-Operative Bank, Ho, Marwari Para",
      "addressLocality": "Jharsuguda",
      "addressRegion": "Odisha",
      "postalCode": "768201",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "21.8569",
      "longitude": "84.0202"
    },
    "url": "https://amazinghomefurniture.in",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "10:00",
      "closes": "21:00"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.7",
      "reviewCount": "128"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer
      }
    }))
  };

  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-100 flex flex-col font-sans bg-[#F8F8F8] dark:bg-[#0F1117] relative">
      
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* STICKY GLASSMOCK HEADER */}
      <header className="sticky top-0 z-50 w-full transition-all duration-300 glass-nav shadow-sm" id="header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center wood-texture text-[#D4A017] font-serif font-black shadow-md group-hover:scale-105 transition-transform duration-250">
              A
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-extrabold text-xl tracking-tight text-[#7B4F2A] dark:text-amber-400 uppercase">
                Amazing Home
              </span>
              <span className="text-[9px] text-[#B8860B] dark:text-amber-300 font-semibold tracking-widest uppercase mt-0.5">
                Furniture Jharsuguda
              </span>
            </div>
          </a>

          {/* Desktop Navigation links */}
          <nav className="hidden lg:flex items-center gap-7">
            {['Home', 'Products', 'Gallery', 'About', 'Reviews', 'FAQ', 'Contact'].map((item) => {
              const id = item.toLowerCase().replace(' ', '-');
              const isActive = activeTab === id;
              return (
                <a
                  key={item}
                  href={`#${id}`}
                  className={`text-sm font-semibold tracking-wide transition-all uppercase duration-200 hover:text-[#7B4F2A] dark:hover:text-amber-300 relative py-1 ${
                    isActive ? 'text-[#B8860B] dark:text-amber-400 font-extrabold' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {item}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#B8860B] to-[#D4A017] rounded-full animate-pulse" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Header Controls */}
          <div className="flex items-center gap-3">
            {/* Custom Theme Toggle sun/moon */}
            <button
              onClick={toggleTheme}
              id="theme-toggler"
              aria-label="Toggle dark mode preference"
              className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center bg-white dark:bg-slate-900 text-slate-700 dark:text-amber-300 hover:bg-slate-50 dark:hover:bg-slate-850 hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm cursor-pointer"
            >
              {mounted && theme === 'dark' ? <Sun className="w-5 h-5 animate-pulse" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Premium CTA Call Now Button */}
            <a
              href="tel:09827861311"
              id="header-call-btn"
              className="hidden sm:flex items-center gap-2 gold-gradient hover:brightness-110 text-white font-bold text-sm px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-350 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-4 h-4 text-amber-200 fill-amber-200" />
              <span>Call Now</span>
            </a>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900"
              aria-label="Toggle mobile menu pointer"
              id="mobile-drawer-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 animate-fade-in" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden w-full bg-white dark:bg-slate-950 border-b border-gray-100 dark:border-gray-850 animate-slide-down shadow-xl py-4 px-6 flex flex-col gap-4">
            {['Home', 'Products', 'Gallery', 'About', 'Reviews', 'FAQ', 'Contact'].map((item) => {
              const id = item.toLowerCase().replace(' ', '-');
              const isActive = activeTab === id;
              return (
                <a
                  key={item}
                  href={`#${id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-semibold tracking-wide uppercase transition-colors py-2 block ${
                    isActive ? 'text-primary dark:text-amber-400 border-l-4 border-primary pl-3' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {item}
                </a>
              );
            })}
            <div className="pt-2 border-t border-gray-100 dark:border-slate-850 flex flex-col gap-3">
              <a
                href="tel:09827861311"
                className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold text-sm py-4 rounded-xl shadow-md"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>Call Now: 098278 61311</span>
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=919827861311&text=Hello%20Amazing%20Home%20Furniture%2C%20I%20would%20like%20to%20know%20more%20about%20your%20furniture%20collection."
                target="_blank"
                className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-sm py-4 rounded-xl shadow-md"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1">

        {/* 1. HERO SECTION */}
        <section id="home" className="relative min-h-[90vh] flex items-center justify-center py-20 px-4 overflow-hidden bg-slate-900 group" style={{ contentVisibility: 'auto' }}>
          {/* Background Image with Dark Overlap */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=2000"
              alt="Amazing Home Furniture Showroom Jharsuguda"
              fill
              className="object-cover object-center opacity-45 scale-105 transition-transform duration-10000 group-hover:scale-100"
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F1117] via-slate-900/85 to-transparent blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1117] via-transparent to-transparent" />
          </div>

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left Content text */}
            <div className="lg:col-span-7 flex flex-col text-left gap-6">
              
              {/* Top Trust Banner */}
              <div className="inline-flex flex-wrap items-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/15 w-fit uppercase text-[10px] sm:text-xs text-amber-300 font-bold tracking-widest leading-none self-start">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span>Best Furniture Store in Jharsuguda</span>
                <span className="hidden sm:inline text-white/40">|</span>
                <span className="text-white">★ 4.7 rated Store</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]">
                Transform Your Space Into <span className="luxury-text-gradient">Pure Luxury</span>
              </h1>
              
              <h2 className="text-lg sm:text-xl text-slate-300 max-w-xl font-medium tracking-wide">
                Indulge in Jharsuguda&apos;s ultimate selection of luxury box beds, premium fabric sofa sets, marble-top dining tables, modular wardrobes, & custom wooden designs built to last generations.
              </h2>

              <p className="text-sm text-slate-400 max-w-lg italic">
                * We specialize in handcrafting customized timber solutions based strictly on your individual room specifications.
              </p>

              {/* Badges layout */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                <div className="flex items-center gap-2.5 bg-slate-900/60 border border-slate-800 rounded-xl p-3 shadow-lg">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white leading-tight">Teak Wood</span>
                    <span className="text-[10px] text-slate-400">100% Genuine</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-slate-900/60 border border-slate-800 rounded-xl p-3 shadow-lg">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white leading-tight">Easy EMI</span>
                    <span className="text-[10px] text-slate-400">Leading Partners</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-slate-900/60 border border-slate-800 rounded-xl p-3 shadow-lg">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white leading-tight">Warranty</span>
                    <span className="text-[10px] text-slate-400">Up to 10 Years</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-slate-900/60 border border-slate-800 rounded-xl p-3 shadow-lg">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white leading-tight">Safest Delivery</span>
                    <span className="text-[10px] text-slate-400">Across Odisha</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-6">
                <a
                  href="#products"
                  className="bg-gradient-to-r from-[#B8860B] to-[#D4A017] hover:brightness-110 text-white font-bold text-center px-8 py-4 rounded-xl shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  Explore Collection
                </a>
                <a
                  href="tel:09827861311"
                  className="bg-slate-900 border border-slate-700 text-white hover:bg-slate-850 font-bold text-center px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <Phone className="w-5 h-5 fill-white text-white" />
                  <span>Call: 098278 61311</span>
                </a>
              </div>

            </div>

            {/* Right Interactive Image Board */}
            <div className="lg:col-span-5 relative hidden lg:block h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl -rotate-3 border border-primary/20 scale-102" />
              <div className="absolute inset-0 overflow-hidden bg-slate-950 rounded-3xl border-2 border-primary/30 shadow-2xl rotate-1 group-hover:rotate-0 transition-all duration-500">
                <Image
                  src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800"
                  alt="Amazing Premium Bed Showcase"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating mini status tag */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#0F1117]/90 backdrop-blur-lg rounded-2xl p-4 border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-amber-400 font-bold uppercase tracking-wider">Showroom Best Seller</p>
                    <h3 className="text-white font-bold text-sm">Luxury King Size Box Bed</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-white text-xs line-through opacity-50 block">₹85,000</span>
                    <span className="text-amber-400 font-black text-base">₹68,999</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 2. WHY CHOOSE US SECTION */}
        <section id="why-us" className="py-20 px-4 max-w-7xl mx-auto" style={{ contentVisibility: 'auto' }}>
          
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-3 mb-16">
            <span className="text-primary dark:text-accent font-bold text-sm tracking-widest uppercase">Unmatched Local Service</span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
              Why We Are the Best Choice in Jharsuguda
            </h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
            <p className="text-slate-600 dark:text-slate-400 text-base mt-2">
              Choosing furniture isn&apos;t just about dynamic shopping tags. We bring physical trust, exceptional materials, and direct door-to-door validation back to Odisha families.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {[
              {
                icon: Shield,
                title: 'Premium Hardwood Quality',
                text: 'Made with termite and moisture-resistant kiln-seasoned Teak wood & Sal wood that keeps solid strength for decades.'
              },
              {
                icon: DollarSign,
                title: 'Extremely Affordable Pricing',
                text: 'We manufacture and source directly to avoid heavy mediator margins. Get high-end showroom standards at realistic rates.'
              },
              {
                icon: Award,
                title: 'Easy EMI Finance Schemes',
                text: 'Buy instantly and split into stress-free monthly charges using our premium finance partners. Zero-interest loans available.'
              },
              {
                icon: Sparkles,
                title: 'Endless Design Collection',
                text: 'Discover multiple models of king size beds, modern sofa sets, custom glass TV stands, tables, wardrobes, and decor styling.'
              },
              {
                icon: MapPin,
                title: 'Trusted Local Showroom',
                text: 'Located right here at Mangal Bazar Road, Marwari Para. Check wood quality, weight, and assembly finishing before paying.'
              },
              {
                icon: ThumbsUp,
                title: '100% Client Satisfaction',
                text: 'Over 5,000 happy families served across Odisha. Top-tier post-delivery custom assembly assistance.'
              },
              {
                icon: Bed,
                title: 'Expert Custom Guidance',
                text: 'Our in-house design mentors help you pick the precise frame size, wood finish, and mattress compatibility for your style.'
              },
              {
                icon: Truck,
                title: 'Safe Blanket-Wrapped Delivery',
                text: 'All orders are securely packaged and delivered through trained transit specialists right to your doorstep.'
              }
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-3 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary/10 to-accent/10 border border-primary/20 text-primary dark:text-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mt-1">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    {feature.text}
                  </p>
                </div>
              );
            })}

          </div>
        </section>

        {/* 3. TRUST STATISTICS SECTION */}
        <section className="py-16 bg-gradient-to-br from-primary via-secondary to-[#5C3A1E] text-white overflow-hidden relative" style={{ contentVisibility: 'auto' }}>
          {/* Subtle graphic accent */}
          <div className="absolute inset-0 bg-white/5 opacity-40 mix-blend-overlay" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10 text-center">
            
            <div className="flex flex-col gap-1 items-center">
              <AnimatedCounter target={5000} suffix="+" />
              <span className="text-amber-100/90 text-sm md:text-base font-medium tracking-wide">Happy Customers Served</span>
            </div>

            <div className="flex flex-col gap-1 items-center">
              <AnimatedCounter target={1000} suffix="+" />
              <span className="text-amber-100/90 text-sm md:text-base font-medium tracking-wide">Furniture Items Delivered</span>
            </div>

            <div className="flex flex-col gap-1 items-center">
              <div className="font-bold tracking-tight text-3xl md:text-5xl flex items-center justify-center gap-1">
                <span>4.7</span>
                <Star className="w-6 h-6 fill-amber-300 text-amber-300 inline animate-bounce" />
              </div>
              <span className="text-amber-100/90 text-sm md:text-base font-medium tracking-wide">Showroom Google Rating</span>
            </div>

            <div className="flex flex-col gap-1 items-center">
              <AnimatedCounter target={12} suffix="+" />
              <span className="text-amber-100/90 text-sm md:text-base font-medium tracking-wide">Years of Trust & Legacy</span>
            </div>

          </div>
        </section>

        {/* 4. DESIGN CATEGORIES SECTION */}
        <section id="categories" className="py-20 bg-slate-50 dark:bg-slate-950 px-4" style={{ contentVisibility: 'auto' }}>
          <div className="max-w-7xl mx-auto">
            
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-16">
              <span className="text-primary dark:text-accent font-bold text-sm tracking-widest uppercase">Explore Spaces</span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
                Shop Our Curated Collections
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Explore beautiful pre-crafted configurations or order customizable units carefully mapped to matching color schemes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {[
                {
                  id: 'bedroom',
                  title: 'Bedroom Furniture',
                  desc: 'Luxury Box Beds, Tufted headboards, bedside stands, and heavy customized teak master beds.',
                  img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800',
                  items: ['King/Queen Size Beds', 'Storage Box Beds', 'Velvet Accent Beds', 'Upholstered Headboards']
                },
                {
                  id: 'living',
                  title: 'Living Room Furniture',
                  desc: 'Stain-resistant sectional sofas, premium teak sofas (3+1+1), coffee tables, and contemporary recliners.',
                  img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
                  items: ['L-Shape Sectionals', 'Reclining Armchairs', '3+1+1 Sofa Sets', 'Premium Loungers']
                },
                {
                  id: 'dining',
                  title: 'Dining Room Furniture',
                  desc: 'Elegant six-seater and four-seater dining tables styled on durable marble patterns or high-gloss timbers.',
                  img: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&q=80&w=800',
                  items: ['6-Seater Rich Marble Sets', 'Classic Teakwood Sets', 'Compact 4-Seater Tables', 'Padded High-Back Chairs']
                },
                {
                  id: 'tvunits',
                  title: 'Modular TV Units',
                  desc: 'Contemporary wall-mounted media centers with floating compartments and built-in remote cavities.',
                  img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800',
                  items: ['LED Floating Consoles', 'Rich Walnut TV Desks', 'Heavy Storage Showcases', 'Modular Cable Organizers']
                },
                {
                  id: 'wardrobes',
                  title: 'Wardrobes & Storage',
                  desc: 'Kiln-seasoned high capacity wardrobes styled with sliding doors, heavy duty metal locks, and inner lights.',
                  img: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&q=80&w=800',
                  items: ['Sliding 3-Door Wardrobes', 'Premium Dressing Panels', 'Security Lock Cabinets', 'Custom Sizing Builds']
                },
                {
                  id: 'custom',
                  title: 'Customized Wood Solutions',
                  desc: 'Bring your Pinterest sketches to reality. Share local dimension sketches, and we build from scratch.',
                  img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
                  items: ['Teak Wood Credenzas', 'Entrance Dressing Consoles', 'Custom Office Bookcases', 'Mandir / Temple Cabinets']
                }
              ].map((cat, idx) => (
                <div 
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-60 w-full z-0 overflow-hidden">
                    <Image
                      src={cat.img}
                      alt={cat.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Showroom Quality</span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white tracking-tight">
                        {cat.title}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                        {cat.desc}
                      </p>
                      
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {cat.items.map((it, i) => (
                          <span key={i} className="text-[11px] font-bold px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full">
                            {it}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href="#products"
                      className="flex items-center justify-center gap-2 border border-primary/30 group-hover:bg-primary dark:group-hover:bg-amber-500 group-hover:border-primary text-primary dark:text-amber-400 group-hover:text-white dark:group-hover:text-slate-950 font-bold text-sm py-3 px-4 rounded-xl transition-all duration-300 mt-2"
                    >
                      <span>View Products</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>

                </div>
              ))}

            </div>

          </div>
        </section>

        {/* 5. FEATURED PRODUCTS SECTION */}
        <section id="products" className="py-20 px-4 max-w-7xl mx-auto" style={{ contentVisibility: 'auto' }}>
          <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-xl flex flex-col gap-3">
              <span className="text-primary dark:text-accent font-bold text-sm tracking-widest uppercase">Showroom Bestsellers</span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Our Premium Wood Pieces
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Below are real active catalog models. Highly favored amongst homeowners across Jharsuguda for their spectacular finish, high-density comfort, and deep storage capacities.
              </p>
            </div>
            
            {/* Quick badges or contact filter indicator */}
            <div className="flex items-center gap-2 flex-wrap text-xs font-bold text-amber-500 dark:text-accent border border-amber-500/20 dark:border-white/10 rounded-2xl px-6 py-3.5 bg-amber-500/5 backdrop-blur-md">
              <BadgeCheck className="w-5 h-5 text-amber-400 fill-amber-400 inline" />
              <span>Easy Finance & EMI Available On All Items Listed</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {PRODUCTS.map((prod) => (
              <div 
                key={prod.id}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group justify-between"
              >
                {/* Photo Header */}
                <div className="relative h-56 w-full z-0 overflow-hidden">
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {/* Category Chip */}
                  <span className="absolute top-4 left-4 bg-slate-950/80 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/10">
                    {prod.category === 'bedroom' ? 'Bedroom Bed' : prod.category === 'living' ? 'Living Room' : 'Dining Area'}
                  </span>
                  
                  {/* Floating Action Quick View */}
                  <button 
                    onClick={() => setSelectedProduct(prod)}
                    className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-slate-900 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg cursor-pointer"
                    aria-label="Quick View details"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>

                {/* Content body */}
                <div className="p-5 flex flex-col flex-1 justify-between gap-5">
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white leading-tight group-hover:text-primary dark:group-hover:text-amber-400 transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-slate-400 dark:text-slate-500 text-[11px] leading-tight flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Sizes can be customized to dimensions</span>
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs line-clamp-3">
                      {prod.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    {/* Price structure */}
                    <div className="flex items-baseline gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{prod.price}</span>
                      {prod.originalPrice && (
                        <span className="text-xs text-slate-400 line-through">{prod.originalPrice}</span>
                      )}
                    </div>

                    {/* Integrated CTAs */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setSelectedProduct(prod)}
                        className="py-2.5 px-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 rounded-xl text-center text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-slate-700 dark:text-white"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick View</span>
                      </button>
                      <button
                        onClick={() => handleWhatsAppProduct(prod)}
                        className="py-2.5 px-3 bg-green-600 hover:bg-green-700 text-white rounded-xl text-center text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5 fill-white" />
                        <span>WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* 6. IMAGE GALLERY WITH LIGHTBOX (MASONRY) */}
        <section id="gallery" className="py-20 bg-slate-50 dark:bg-slate-950 px-4" style={{ contentVisibility: 'auto' }}>
          <div className="max-w-7xl mx-auto">
            
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-12">
              <span className="text-primary dark:text-accent font-bold text-sm tracking-widest uppercase">Real Showroom Captures</span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
                Our Showroom Portfolio
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Sift through actual store inventory shots. Take a glimpse at our beds, sofa sets, TV models, dining setups, and spacious store layout in Marwari Para.
              </p>
            </div>

            {/* Gallery Category Filter List */}
            <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar max-w-full">
              {[
                { id: 'all', label: 'All Photos' },
                { id: 'beds', label: 'Luxury Beds' },
                { id: 'sofasets', label: 'Sofas & Couches' },
                { id: 'diningtables', label: 'Dining Tables' },
                { id: 'tvunits', label: 'TV Panels' },
                { id: 'wardrobes', label: 'Wardrobes' },
                { id: 'store', label: 'Store Interior' }
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => {
                    setGalleryFilter(btn.id);
                    setGalleryLightboxIndex(null);
                  }}
                  className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    galleryFilter === btn.id
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                      : 'bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-350 border border-slate-200/50 dark:border-slate-800'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Masonry-Style Grid layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredGallery.map((img, index) => (
                <div
                  key={img.id}
                  onClick={() => setGalleryLightboxIndex(idx => index)}
                  className="relative group h-72 rounded-3xl bg-slate-200 dark:bg-slate-800 z-0 overflow-hidden cursor-pointer shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <Image
                    src={img.image}
                    alt={img.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {/* Accent zoom overlays */}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />
                  <div className="absolute bottom-4 left-4 right-4 z-10 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">{img.category.toUpperCase()}</p>
                    <h4 className="text-white font-extrabold text-sm">{img.title}</h4>
                    <span className="inline-flex items-center gap-1 text-white text-xs font-bold mt-2 hover:underline">
                      <span>Zoom View</span>
                      <Eye className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 7. ABOUT US PAGE / TIMELINE SECTION */}
        <section id="about" className="py-20 px-4 max-w-7xl mx-auto" style={{ contentVisibility: 'auto' }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left about block */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="text-primary dark:text-accent font-bold text-sm tracking-widest uppercase">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Amazing Home Furniture: A Tradition of Local Trust
              </h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full" />
              
              <div className="text-slate-600 dark:text-slate-400 text-sm md:text-base flex flex-col gap-4 leading-relaxed">
                <p>
                  Established over a decade ago in the heart of **Marwari Para, Jharsuguda**, Amazing Home Furniture started with a humble ambition: to replace mass-produced, flimsy composite boards with genuine, beautifully polished high-durability hardwood furniture.
                </p>
                <p>
                  Today, we have evolved into the region&apos;s leading standalone furniture showroom. Known across Odisha for custom masterwork, our pieces are found in thousands of residences from living rooms, master bedrooms, to large government offices.
                </p>
                <p>
                  We hand-select heavy seasoned logs of Sal, Teak wood, and high-quality plywood to construct furniture frames that resist moisture, decay, and termites in tropical environments. Our customer support handles everything structure selection, dimension tuning, easy EMI approvals, transport safety, and modular setup in the room.
                </p>
              </div>

              {/* Small timeline items */}
              <div className="flex flex-col gap-4 mt-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shrink-0">
                    10+
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white text-sm">Years of Craft Heritage</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Serving Jharsuguda communities with verified structural warranty.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shrink-0">
                    100%
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white text-sm">Tailor Made Precision</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Bring any web designs, and our expert team makes it precisely based on instructions.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right side styling images & timeline list */}
            <div className="lg:col-span-6 relative flex flex-col gap-4">
              <div className="relative h-[340px] rounded-3xl overflow-hidden shadow-xl border border-slate-200/50 dark:border-slate-800 bg-slate-900 z-0">
                <Image
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
                  alt="Our Showroom Interior Custom Setup"
                  fill
                  className="object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-xs text-amber-400 font-bold uppercase tracking-widest">VISIT OUR SHOWROOM</p>
                  <p className="text-white font-extrabold text-base md:text-lg">Mangal Bazar Road, Near Co-Operative Bank, Jharsuguda</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-850 shadow-md">
                  <h4 className="text-primary font-extrabold text-lg">Seasoned Timber</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Chemical-treated kiln-dried Sal and Sagwan woods.</p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-850 shadow-md">
                  <h4 className="text-primary font-extrabold text-lg">Skilled Assembly</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Expert craftsmen handles structural locks and fitting.</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 8. CUSTOMER REVIEWS SECTION WITH INTERACTIVE CAROUSEL */}
        <section id="reviews" className="py-20 bg-slate-50 dark:bg-slate-950 px-4" style={{ contentVisibility: 'auto' }}>
          <div className="max-w-7xl mx-auto">
            
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-16">
              <span className="text-primary dark:text-accent font-bold text-sm tracking-widest uppercase">Verified Customer Appreciations</span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
                What Our Clients Say
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                With a stellar rating of 4.7, check real reviews left by local families who purchased beds, dining setups, and sofa sets from us.
              </p>
            </div>

            {/* Custom Review Paginated Slider */}
            <div className="relative max-w-4xl mx-auto">
              
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden transition-all duration-300">
                {/* Large decorative quotation point */}
                <div className="absolute top-6 right-8 text-primary/10 dark:text-amber-300/5 text-8xl font-serif leading-none select-none">
                  “
                </div>

                <div className="flex flex-col gap-6 relative z-10">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(REVIEWS[selectedReviewPage].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400" />
                    ))}
                  </div>

                  {/* Comment Text */}
                  <p className="text-slate-700 dark:text-slate-300 font-display font-medium text-base md:text-lg leading-relaxed italic">
                    &ldquo;{REVIEWS[selectedReviewPage].text}&rdquo;
                  </p>

                  <div className="flex items-center gap-4 border-t border-slate-100 dark:border-slate-800 pt-6 mt-4">
                    {/* Fake avatar using initials */}
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-secondary text-white font-black text-sm flex items-center justify-center shadow-inner">
                      {REVIEWS[selectedReviewPage].initials}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-extrabold text-slate-900 dark:text-white text-sm md:text-base">{REVIEWS[selectedReviewPage].name}</span>
                      <span className="text-xs text-slate-400 dark:text-slate-500">{REVIEWS[selectedReviewPage].location} • {REVIEWS[selectedReviewPage].date}</span>
                    </div>
                    
                    {/* Google verified marker */}
                    <div className="ml-auto inline-flex items-center gap-1 bg-green-500/10 text-green-600 dark:text-green-400 text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-full">
                      <span>Verified Reviewer</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* slider navigation controls */}
              <div className="flex items-center justify-center gap-6 mt-8">
                <button
                  onClick={() => setSelectedReviewPage(x => x === 0 ? REVIEWS.length - 1 : x - 1)}
                  className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shadow-sm"
                  aria-label="Previous client review review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                {/* Dots */}
                <div className="flex items-center gap-2">
                  {REVIEWS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedReviewPage(idx)}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        selectedReviewPage === idx ? 'w-6 bg-primary' : 'w-2.5 bg-slate-200 dark:bg-slate-700'
                      }`}
                      aria-label={`Go to user review slide page ${idx}`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setSelectedReviewPage(x => x === REVIEWS.length - 1 ? 0 : x + 1)}
                  className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shadow-sm"
                  aria-label="Next client review review"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

            </div>

          </div>
        </section>

        {/* 9. SEO ACCORDION FAQ SECTION */}
        <section id="faq" className="py-20 px-4 max-w-7xl mx-auto" style={{ contentVisibility: 'auto' }}>
          
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-3 mb-16">
            <span className="text-primary dark:text-accent font-bold text-sm tracking-widest uppercase">Expert Help & Assistance</span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
              Sofa, Bed & Wooden Furniture: Frequently Asked Questions
            </h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-3">
              Read our technical, seasoned guides on selecting home interior products, customized dimensions, and termitic warranty schemes in Jharsuguda, Odisha.
            </p>
          </div>

          <div className="max-w-4xl mx-auto flex flex-col gap-4">
            {FAQS.map((faq, idx) => {
              const isOpen = faqExpanded === idx;
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl shadow-sm overflow-hidden transition-all duration-200"
                >
                  {/* Button bar header */}
                  <button
                    onClick={() => setFaqExpanded(isOpen ? null : idx)}
                    className="w-full text-left py-5 px-6 flex items-center justify-between font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white cursor-pointer select-none gap-4"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronDown className="w-5 h-5 shrink-0 rotate-180 transition-transform text-primary" />
                    ) : (
                      <ChevronDown className="w-5 h-5 shrink-0 transition-transform text-slate-400" />
                    )}
                  </button>

                  {/* Collapsible Answer */}
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-slate-600 dark:text-slate-450 text-xs sm:text-sm leading-relaxed border-t border-slate-50 dark:border-slate-800/50 animate-fade-in">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </section>

        {/* 10. CONTACT PAGE / MAP EMBED & FORM VALIDATION */}
        <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-950 px-4" style={{ contentVisibility: 'auto' }}>
          <div className="max-w-7xl mx-auto">
            
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-16">
              <span className="text-primary dark:text-accent font-bold text-sm tracking-widest uppercase">Start Your Dream Room Layout</span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
                Contact Our Jharsuguda Store
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Send our custom manufacturing styling crew a rapid quote prompt, or drive directly down to our Mangal Bazar branch.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              
              {/* Left Form Panel */}
              <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-lg flex flex-col gap-6 justify-between">
                <div>
                  <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-white">Online Sourcing Inquiry</h3>
                  <p className="text-slate-400 text-xs mt-1">Submit your details and model interest. We redirect directly to a customized WhatsApp session!</p>
                </div>

                {formSubmitted ? (
                  <div className="bg-green-500/10 border border-green-200 dark:border-green-800 rounded-2xl p-6 text-center flex flex-col items-center justify-center gap-4 animate-fade-in my-6">
                    <div className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center font-black animate-bounce shadow">
                      ✓
                    </div>
                    <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white">Inquiry Successfully Processed!</h4>
                    <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                      We have processed your request for **{formData.interest}**. We are redirecting you to our direct sales representative thread. Please allow browser popups if not redirected.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-2 text-xs font-bold text-primary underline"
                    >
                      Send another custom request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                    
                    {/* Name box */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300" htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className={`bg-slate-50 dark:bg-slate-800 border ${
                          formErrors.name ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                        } rounded-xl px-4 py-3.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white`}
                      />
                      {formErrors.name && <span className="text-[10px] text-red-500 font-bold">{formErrors.name}</span>}
                    </div>

                    {/* Phone & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300" htmlFor="phone">Phone / Mobile (WhatsApp) *</label>
                        <input
                          type="tel"
                          name="phone"
                          id="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g., 098278 61311"
                          className={`bg-slate-50 dark:bg-slate-800 border ${
                            formErrors.phone ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                          } rounded-xl px-4 py-3.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white`}
                        />
                        {formErrors.phone && <span className="text-[10px] text-red-500 font-bold">{formErrors.phone}</span>}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300" htmlFor="email">Email Address (Optional)</label>
                        <input
                          type="email"
                          name="email"
                          id="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="yourname@gmail.com"
                          className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 dark:text-white"
                        />
                        {formErrors.email && <span className="text-[10px] text-red-500 font-bold">{formErrors.email}</span>}
                      </div>

                    </div>

                    {/* Interest Category dropdown */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300" htmlFor="interest">What Are You Interested In? *</label>
                      <select
                        name="interest"
                        id="interest"
                        value={formData.interest}
                        onChange={handleInputChange}
                        className="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none font-bold text-slate-800 dark:text-white"
                      >
                        <option value="Luxury King Beds">Luxury King Size beds</option>
                        <option value="Sofa Sets & Loungers">Custom Sofa Sets (L-Shape/3+1+1)</option>
                        <option value="6-Seater Dining tables">Dining tables & Seating sets</option>
                        <option value="Modular TV Unit designs">Modern Floating TV consoles</option>
                        <option value="Wardrobes & mirror doors">Wardrobes & sliding drawer boards</option>
                        <option value="Other Custom woodwork designs">Personalized designs (custom dimensions)</option>
                      </select>
                    </div>

                    {/* Message box */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300" htmlFor="message">Your Inquiry Details *</label>
                      <textarea
                        name="message"
                        id="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Please write size details or reference model name..."
                        className={`bg-slate-50 dark:bg-slate-800 border ${
                          formErrors.message ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                        } rounded-xl px-4 py-3.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none resize-none text-slate-800 dark:text-white`}
                      />
                      {formErrors.message && <span className="text-[10px] text-red-500 font-bold">{formErrors.message}</span>}
                    </div>

                    <p className="text-[10px] text-slate-400 italic">
                      * Clicking submit redirects you immediately to WhatsApp to secure priority service support.
                    </p>

                    <button
                      type="submit"
                      disabled={formLoading}
                      className="bg-primary hover:bg-primary-dark text-white font-bold text-xs sm:text-sm py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                    >
                      {formLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Routing Request...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-amber-200 fill-amber-200" />
                          <span>Submit & Chat on WhatsApp</span>
                        </>
                      )}
                    </button>

                  </form>
                )}
              </div>

              {/* Right Map & Retail Store Info Panel */}
              <div className="lg:col-span-6 flex flex-col gap-6 justify-between">
                
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col gap-5">
                  <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-white">Store Citations</h3>
                  
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                        <p className="font-bold text-slate-800 dark:text-slate-200">Amazing Home Furniture Showroom</p>
                        <p>Mangal Bazar Road, Near Co-Operative Bank, Marwari Para, Jharsuguda, Odisha 768201</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                        <p className="font-bold text-slate-800 dark:text-slate-200">Helpline / Inquiry Numbers</p>
                        <p className="font-mono text-primary font-bold">098278 61311</p>
                        <p className="text-[10px] text-slate-400">Call during showroom hours (10:00 AM - 9:00 PM)</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
                        <p className="font-bold text-slate-800 dark:text-slate-200">Operational Hours</p>
                        <p>Open Daily • 10:00 AM to 9:00 PM</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href="https://maps.google.com/?q=Amazing+Home+Furniture+Mangal+Bazar+Road+Jharsuguda+Odisha"
                      target="_blank"
                      className="inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider text-primary dark:text-amber-400 hover:underline"
                    >
                      <span>Get Directions on Navigation Map</span>
                      <Map className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Rich Real Google Maps Iframe */}
                <div className="relative h-64 sm:h-72 w-full rounded-3xl overflow-hidden shadow-md border-2 border-slate-200 dark:border-slate-800 z-0">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117963.85694246835!2d84.0202!3d21.8569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a20e40004944ca1%3A0x7d6f555bc81202e!2sAmazing%20Home%20Furniture!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Amazing Home Furniture Google Maps Location"
                    className="absolute inset-0 filter dark:invert-85 dark:hue-rotate-180"
                  />
                </div>

              </div>
              
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 px-4 border-t border-slate-900" style={{ contentVisibility: 'auto' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand block info */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-extrabold text-white text-lg tracking-tight flex items-center gap-2">
              <span className="w-8 h-8 rounded wood-texture text-[#D4A017] font-serif font-black flex items-center justify-center text-xs">A</span>
              <span>Amazing Home</span>
            </h4>
            <p className="text-xs leading-relaxed text-slate-500">
              The leading premium furniture showroom at Mangal Bazar Road, Marwari Para, Jharsuguda, Odisha. Transforming Indian homes with solid kiln-dried wooden masterpieces and easy EMIs.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <p className="text-[10px] uppercase font-black tracking-widest text-[#B8860B]">★ 4.7 RATED ON GOOGLE MAPS</p>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-3">
            <h5 className="font-display font-bold text-white text-sm uppercase tracking-wider">Quick Navigation</h5>
            <ul className="text-xs flex flex-col gap-2">
              <li><a href="#home" className="hover:text-amber-400 hover:underline">Showroom Home</a></li>
              <li><a href="#why-us" className="hover:text-amber-400 hover:underline">Why Choose Amazing</a></li>
              <li><a href="#products" className="hover:text-amber-400 hover:underline">Bestselling Furniture</a></li>
              <li><a href="#gallery" className="hover:text-amber-400 hover:underline">Showroom Portfolio</a></li>
              <li><a href="#about" className="hover:text-amber-400 hover:underline">Brand Legacy & Story</a></li>
              <li><a href="#reviews" className="hover:text-amber-400 hover:underline">Verified Google Reviews</a></li>
              <li><a href="#contact" className="hover:text-amber-400 hover:underline">Directions & Contact</a></li>
            </ul>
          </div>

          {/* Catalog Categories */}
          <div className="flex flex-col gap-3">
            <h5 className="font-display font-bold text-white text-sm uppercase tracking-wider">Our Core Collections</h5>
            <ul className="text-xs flex flex-col gap-2">
              <li><a href="#categories" className="hover:text-amber-400 hover:underline">King / Queen size Box Bed Sets</a></li>
              <li><a href="#categories" className="hover:text-amber-400 hover:underline">Custom Velvet Padded Beds</a></li>
              <li><a href="#categories" className="hover:text-amber-400 hover:underline">Modular L-Shape Fabric Sofas</a></li>
              <li><a href="#categories" className="hover:text-amber-400 hover:underline">Premium Teak Wood Carving Sofas</a></li>
              <li><a href="#categories" className="hover:text-amber-400 hover:underline">Elegant Marble dining tables</a></li>
              <li><a href="#categories" className="hover:text-amber-400 hover:underline">Modern Hanging TV console units</a></li>
              <li><a href="#categories" className="hover:text-amber-400 hover:underline">High storage slide door wardrobes</a></li>
            </ul>
          </div>

          {/* Store Hours & metadata info */}
          <div className="flex flex-col gap-3 text-xs leading-relaxed">
            <h5 className="font-display font-bold text-white text-sm uppercase tracking-wider">Corporate Citation</h5>
            <p className="font-bold text-slate-300">Amazing Home Furniture Inc.</p>
            <p className="text-slate-500">
              Mangal Bazar Road, Marwari Para,<br />
              Jharsuguda, Odisha 768201
            </p>
            <p>
              <span className="font-bold text-slate-300">Business Hours:</span><br />
              Open Daily: 10:00 AM - 9:00 PM
            </p>
            <p className="text-slate-500">
              Call Support: <span className="text-amber-400 font-mono">098278 61311</span>
            </p>
          </div>

        </div>

        {/* Legal bar */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Amazing Home Furniture. All rights reserved. Made in Jharsuguda, Odisha.</p>
          <div className="flex items-center gap-4 flex-wrap">
            <span className="hover:underline cursor-pointer">Sitemap</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">Terms & Conditions</span>
          </div>
          <div className="text-slate-600 text-[10px]">
            Fully Optimized for Furniture Store Search Queries in Northern Odisha
          </div>
        </div>

      </footer>

      {/* FLOATING GREEN WHATSAPP INQUIRY BUTTON (RIGHT BOTTOM) */}
      <a
        href="https://api.whatsapp.com/send?phone=919827861311&text=Hello%20Amazing%20Home%20Furniture%2C%20I%20would%20like%20to%20know%20more%20about%20your%20furniture%20collection."
        id="floating-whatsapp-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Inquire instantly on WhatsApp"
        className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none"
      >
        {/* Breathing tooltip */}
        <span className="absolute right-16 bg-slate-900 text-white text-xs font-bold py-1.5 px-3 rounded-lg shadow opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-white/5 uppercase tracking-wide">
          WhatsApp Inquiry
        </span>
        <MessageSquare className="w-7 h-7 fill-white" />
      </a>

      {/* FLOATING CALL NOW BUTTON FOR MOBILE (LEFT BOTTOM) */}
      <a
        href="tel:09827861311"
        id="floating-call-btn"
        aria-label="Direct Showroom Call"
        className="sm:hidden fixed bottom-6 left-6 z-40 bg-[#B8860B] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none"
      >
        <Phone className="w-6 h-6 fill-white" />
      </a>

      {/* PRODUCT QUICK VIEW MODAL COMPONENT */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center px-4 py-6 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div 
            className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative border border-slate-100 dark:border-slate-800 animate-scale-in"
            id="quick-view-modal"
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 bg-slate-950/20 dark:bg-slate-900/45 hover:bg-slate-950/40 text-slate-800 dark:text-slate-150 w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer z-10"
              aria-label="Close details dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="relative h-64 sm:h-auto w-full min-h-[300px] bg-slate-100 dark:bg-slate-950">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#B8860B]">{selectedProduct.category.toUpperCase()} COLLECTION</span>
                  <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white leading-tight">
                    {selectedProduct.name}
                  </h3>
                  
                  {selectedProduct.dimensions && (
                    <p className="text-[11px] font-mono font-bold text-slate-400 bg-slate-50 dark:bg-slate-850 px-2.5 py-1 rounded w-fit mt-1">
                      Standard Size: {selectedProduct.dimensions}
                    </p>
                  )}
                  
                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-1 leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  <div className="flex flex-col gap-1.5 mt-3">
                    <p className="text-xs font-black text-slate-700 dark:text-slate-300">Highlight Features:</p>
                    <ul className="text-xs text-slate-500 dark:text-slate-400 flex flex-col gap-1">
                      {selectedProduct.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-green-500 stroke-[3px]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-slate-900 dark:text-white">{selectedProduct.price}</span>
                    <span className="text-slate-400 line-through text-xs">{selectedProduct.originalPrice}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleWhatsAppProduct(selectedProduct)}
                      className="bg-green-600 hover:bg-green-700 text-white font-bold text-sm py-3 px-4 rounded-xl text-center flex items-center justify-center gap-2 cursor-pointer transition-all"
                    >
                      <MessageSquare className="w-4 h-4 fill-white" />
                      <span>Inquire</span>
                    </button>
                    <a
                      href="tel:09827861311"
                      className="bg-[#B8860B] hover:bg-amber-600 text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl text-center flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Phone className="w-4 h-4 fill-white text-white" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* PORTFOLIO LIGHTBOX COMPONENT */}
      {galleryLightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 flex flex-col justify-between items-center px-4 py-6 animate-fade-in select-none">
          {/* Header row */}
          <div className="w-full max-w-5xl flex items-center justify-between text-white self-center">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#B8860B]">Amazing Home Portfolio View</span>
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono font-bold">{galleryLightboxIndex + 1} / {filteredGallery.length} Image</span>
              <button
                onClick={() => setGalleryLightboxIndex(null)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Close image lightbox"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Main Visual box */}
          <div className="w-full max-w-5xl flex-1 flex items-center justify-between relative px-2 hover:px-0 transition-all">
            
            {/* L Button */}
            <button
              onClick={handlePrevImage}
              className="absolute left-2 sm:left-4 z-25 w-12 h-12 rounded-full border border-white/20 hover:border-white text-white bg-black/40 hover:bg-black/60 flex items-center justify-center cursor-pointer select-none"
              aria-label="Previous landscape photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Picture block */}
            <div className="relative w-full h-[70vh] flex items-center justify-center">
              <Image
                src={filteredGallery[galleryLightboxIndex].image}
                alt={filteredGallery[galleryLightboxIndex].title}
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* R Button */}
            <button
              onClick={handleNextImage}
              className="absolute right-2 sm:right-4 z-25 w-12 h-12 rounded-full border border-white/20 hover:border-white text-white bg-black/40 hover:bg-black/60 flex items-center justify-center cursor-pointer select-none"
              aria-label="Next landscape photo"
            >
              <ArrowRight className="w-6 h-6" />
            </button>

          </div>

          {/* Footer stats details */}
          <div className="w-full max-w-5xl self-center text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
            <div className="text-left">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">{filteredGallery[galleryLightboxIndex].category}</span>
              <p className="text-sm font-extrabold text-white mt-0.5">{filteredGallery[galleryLightboxIndex].title}</p>
            </div>
            
            <a
              href={`https://api.whatsapp.com/send?phone=919827861311&text=Hello%20Amazing%20Home%20Furniture%2C%20I%20saw%20this%20design%20in%20your%20"${filteredGallery[galleryLightboxIndex].category}"%20group%20portfolio%20-%20"${filteredGallery[galleryLightboxIndex].title}".%20Could%20you%20please%20share%2520pricing%20and%20dimensions%3F`}
              target="_blank"
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl text-xs font-bold flex items-center gap-1 w-full sm:w-auto justify-center"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Inquire This Model on WhatsApp</span>
            </a>
          </div>

        </div>
      )}

    </div>
  );
}
