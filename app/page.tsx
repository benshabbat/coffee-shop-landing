'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  category: string;
}

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export default function CoffeeShopLanding() {
  const [activeProduct, setActiveProduct] = useState<string | null>(null);
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const products: Product[] = [
    {
      id: '1',
      name: 'אספרסו קלאסי',
      price: '12₪',
      description: 'אספרסו איטלקי אותנטי עם קרמה מושלמת',
      image: '/api/placeholder/300/200',
      category: 'hot'
    },
    {
      id: '2',
      name: 'קפוצ\'ינו',
      price: '16₪',
      description: 'שילוב מושלם של אספרסו וחלב מוקצף',
      image: '/api/placeholder/300/200',
      category: 'hot'
    },
    {
      id: '3',
      name: 'אייס לאטה',
      price: '18₪',
      description: 'קפה קר עם חלב קר ונגיעה של וניל',
      image: '/api/placeholder/300/200',
      category: 'cold'
    },
    {
      id: '4',
      name: 'עוגת שוקולד',
      price: '22₪',
      description: 'עוגת שוקולד ביתית עשירה ועסיסית',
      image: '/api/placeholder/300/200',
      category: 'dessert'
    }
  ];

  const galleryImages: GalleryImage[] = [
    { id: '1', src: '/api/placeholder/300/300', alt: 'ברחיבת לאטה ארט', category: 'latte-art' },
    { id: '2', src: '/api/placeholder/300/300', alt: 'אטמוספרה בחנות', category: 'atmosphere' },
    { id: '3', src: '/api/placeholder/300/300', alt: 'קפה וקינוח', category: 'food' },
    { id: '4', src: '/api/placeholder/300/300', alt: 'מכונת קפה מקצועית', category: 'equipment' },
    { id: '5', src: '/api/placeholder/300/300', alt: 'קפה טרי', category: 'beans' },
    { id: '6', src: '/api/placeholder/300/300', alt: 'מטבח החנות', category: 'atmosphere' }
  ];

  const filteredImages = galleryFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === galleryFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 min-h-screen flex items-center">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -50 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-right"
            >
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-amber-600 via-orange-500 to-red-500 bg-clip-text text-transparent">
                  קפה
                </span>{' '}
                <span className="text-gray-800">
                  שמעורר
                </span>{' '}
                <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                  חושים
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                חווית קפה אותנטית בלב העיר. 
                <br />
                מקפה טרי שנקלה במקום לקינוחים ביתיים מפתים
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  הזמינו עכשיו ☕
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border-2 border-amber-600 text-amber-700 rounded-full font-semibold text-lg hover:bg-amber-50 transition-all duration-300"
                >
                  צפו בתפריט
                </motion.button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 50 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-200/30 to-orange-300/30 z-10"></div>
                <div className="w-full h-full bg-gradient-to-br from-amber-100 to-orange-200 flex items-center justify-center text-6xl">
                  ☕🫘
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-red-400 to-orange-500 rounded-full flex items-center justify-center text-2xl shadow-lg animate-bounce">
                🔥
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="תפריט" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-800">
              התפריט שלנו
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              מגוון משקאות קפה איכותיים וקינוחים ביתיים טריים
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-white to-amber-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer"
                onClick={() => setActiveProduct(activeProduct === product.id ? null : product.id)}
              >
                <div className="h-48 bg-gradient-to-br from-amber-200 to-orange-300 flex items-center justify-center text-4xl">
                  ☕
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{product.name}</h3>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-2xl font-bold text-amber-600">{product.price}</span>
                    <span className="text-gray-500 text-sm capitalize">
                      {product.category === 'hot' ? '☕ חם' : 
                       product.category === 'cold' ? '🧊 קר' : '🍰 קינוח'}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  {activeProduct === product.id && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-full py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                    >
                      הוסף להזמנה
                    </motion.button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="גלריה" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-800">
              גלריית החנות
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              הציצו על האטמוספרה הייחודית ומוצרי הקפה המיוחדים שלנו
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {[
                { key: 'all', label: 'הכל' },
                { key: 'latte-art', label: 'לאטה ארט' },
                { key: 'atmosphere', label: 'אטמוספרה' },
                { key: 'food', label: 'אוכל' },
                { key: 'equipment', label: 'ציוד' },
                { key: 'beans', label: 'פולי קפה' }
              ].map(filter => (
                <button
                  key={filter.key}
                  onClick={() => setGalleryFilter(filter.key)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                    galleryFilter === filter.key
                      ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-amber-50'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative group cursor-pointer"
              >
                <div className="aspect-square bg-gradient-to-br from-amber-200 to-orange-300 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="w-full h-full flex items-center justify-center text-6xl">
                    ☕
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-white text-center">
                      <h3 className="text-lg font-semibold mb-2">{image.alt}</h3>
                      <button className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
                        צפה בגודל מלא
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="אודות" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center lg:text-right"
            >
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-800">
                הסיפור שלנו
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                החנות שלנו נוסדה מתוך אהבה אמיתית לקפה איכותי ורצון ליצור מקום חם וביתי 
                שבו כל אדם יכול ליהנות מחוויית קפה מושלמת.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                אנחנו קולים בעצמנו את פולי הקפה ומכינים בידינו את הקינוחים הביתיים הטריים. 
                כל כוס קפה מוכנה בקפידה רבה ובאהבה אמיתית.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                {['קפה טרי', 'קינוחים ביתיים', 'אטמוספרה חמה', 'שירות אישי'].map((trait, index) => (
                  <motion.div
                    key={trait}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full text-amber-700 font-semibold"
                  >
                    ☕ {trait}
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative w-full h-96 rounded-3xl overflow-hidden shadow-2xl">
                <div className="w-full h-full bg-gradient-to-br from-amber-100 to-orange-200 flex items-center justify-center text-6xl">
                  👨‍🍳☕
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Working Hours Section */}
      <section className="py-20 bg-gradient-to-br from-amber-100 to-orange-100">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-gray-800">
              שעות פתיחה
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg"
              >
                <div className="text-3xl mb-4">🌅</div>
                <h3 className="text-xl font-bold mb-2">ראשון - חמישי</h3>
                <p className="text-gray-600">7:00 - 20:00</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg"
              >
                <div className="text-3xl mb-4">🌞</div>
                <h3 className="text-xl font-bold mb-2">שישי</h3>
                <p className="text-gray-600">7:00 - 15:00</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg"
              >
                <div className="text-3xl mb-4">🌙</div>
                <h3 className="text-xl font-bold mb-2">שבת</h3>
                <p className="text-gray-600">20:00 - 23:00</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg"
              >
                <div className="text-3xl mb-4">☕</div>
                <h3 className="text-xl font-bold mb-2">משלוחים</h3>
                <p className="text-gray-600">8:00 - 22:00</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="צור קשר" className="py-20 bg-gradient-to-br from-amber-600 to-orange-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              בואו לבקר אותנו! ☕
            </h2>
            <p className="text-xl mb-8 opacity-90">
              מחכים לכם עם כוס קפה חמה ואטמוספרה נעימה
            </p>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6"
              >
                <div className="text-4xl mb-4">📞</div>
                <h3 className="text-xl font-bold mb-2">טלפון</h3>
                <p className="opacity-90">03-1234567</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6"
              >
                <div className="text-4xl mb-4">📍</div>
                <h3 className="text-xl font-bold mb-2">כתובת</h3>
                <p className="opacity-90">רחוב הקפה 15, תל אביב</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6"
              >
                <div className="text-4xl mb-4">🚚</div>
                <h3 className="text-xl font-bold mb-2">משלוחים</h3>
                <p className="opacity-90">עד הבית בחינם מ-50₪</p>
              </motion.div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 bg-white text-amber-600 rounded-full font-bold text-xl shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              הזמינו עכשיו! ☕
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <div className="text-2xl font-bold mb-4 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
            קפה בית ☕
          </div>
          <p className="text-gray-400 mb-4">
            © 2024 קפה בית. כל הזכויות שמורות.
          </p>
          <div className="flex justify-center gap-6">
            {['אינסטגרם', 'פייסבוק', 'וואטסאפ'].map(social => (
              <a
                key={social}
                href="#"
                className="text-gray-400 hover:text-amber-400 transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
          </a>
        </div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
