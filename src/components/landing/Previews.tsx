import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { cn } from "../../lib/utils";
import { useState, useEffect } from "react";

const PREVIEW_DATA = [
    {
        id: 1,
        type: "Cash Gift",
        amount: "$50.00",
        message: "Happy Birthday! Hope you find something you love! 💕",
        icon: "🎁",
        color: "bg-pink-100",
        from: "@hacksultan"
    },
    {
        id: 2,
        type: "Book",
        amount: "The Design ...",
        message: "Saw this and thought of you! 📚",
        icon: "📘",
        color: "bg-blue-100",
        from: "@alex"
    },
    {
        id: 3,
        type: "Coffee",
        amount: "$15.00",
        message: "Morning brew on me! ☕️",
        icon: "☕️",
        color: "bg-amber-100",
        from: "@sarah"
    }
];

export default function Previews() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % PREVIEW_DATA.length);
    }, 5000); // Slower interval for phone mockup
    return () => clearInterval(timer);
  }, []);

  const currentPreview = PREVIEW_DATA[index];

  return (
    <section className="py-32 overflow-hidden bg-white">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
          {/* Left: Text */}
          <div className="order-2 lg:order-1">
             <span className="text-secondary font-bold tracking-wider uppercase text-xs">See It In Action</span>
             <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
                Preview what your recipients see
             </h2>
             <p className="text-lg text-gray-500 mb-10 leading-relaxed">
                Whether you're sending a cash gift or sharing a wishlist, the experience is seamless and beautiful on any device.
             </p>
             
             <div className="space-y-6">
                 <div className="flex items-start gap-4">
                     <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mt-1">
                         <Check className="w-4 h-4 text-green-600" />
                     </div>
                     <div>
                         <h4 className="font-bold text-gray-900">Instant Delivery</h4>
                         <p className="text-sm text-gray-500">Gifts are delivered instantly via link or email.</p>
                     </div>
                 </div>
                 <div className="flex items-start gap-4">
                     <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mt-1">
                         <Check className="w-4 h-4 text-purple-600" />
                     </div>
                     <div>
                         <h4 className="font-bold text-gray-900">Personalized Touch</h4>
                         <p className="text-sm text-gray-500">Every card can be customized with themes and messages.</p>
                     </div>
                 </div>
             </div>
          </div>

          {/* Right: Mockups */}
          <div className="order-1 lg:order-2 flex justify-center relative">
               {/* Phone Mockup 1 (Gift) */}
               <motion.div 
                 initial={{ opacity: 0, x: 20, rotate: 6 }}
                 whileInView={{ opacity: 1, x: 0, rotate: 6 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="relative z-10 w-[280px] bg-white rounded-[2.5rem] shadow-2xl border-8 border-gray-900 overflow-hidden ml-10 h-[500px]"
               >
                   <div className="bg-gray-100 h-full flex flex-col items-center pt-10 px-4 pb-4">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentPreview.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4 }}
                                className="w-full flex flex-col items-center"
                            >
                                <div className={cn("w-16 h-16 rounded-full mb-4 flex items-center justify-center text-3xl shadow-sm", currentPreview.color)}>
                                    {currentPreview.icon}
                                </div>
                                <p className="text-xs text-center text-gray-500 mb-2">You got a gift from {currentPreview.from}</p>
                                <h3 className="text-3xl font-bold text-gray-900 mb-6">{currentPreview.amount}</h3>
                                <div className="bg-white p-4 rounded-xl shadow-sm text-center w-full mb-4">
                                    <p className="text-sm text-gray-500 italic">"{currentPreview.message}"</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                       <button className="w-full py-3 bg-gray-900 text-white rounded-xl text-sm font-bold mt-auto hover:bg-gray-800 transition-colors">Claim Gift</button>
                   </div>
               </motion.div>

               {/* Phone Mockup 2 (Wishlist) */}
               <motion.div 
                 initial={{ opacity: 0, x: -20, rotate: -6 }}
                 whileInView={{ opacity: 1, x: 0, rotate: -6 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8, delay: 0.2 }}
                 className="absolute left-0 top-10 w-[260px] bg-white rounded-[2.5rem] shadow-2xl border-8 border-gray-900 overflow-hidden z-0 opacity-90 scale-95 h-[480px]"
               >
                   <div className="bg-white h-full pt-10 px-4 pb-4">
                        <div className="flex justify-between items-center mb-6">
                            <span className="font-bold text-sm">Wishlist</span>
                            <div className="p-1.5 bg-gray-100 rounded-full"><Copy className="w-3 h-3" /></div>
                        </div>
                        <div className="space-y-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex gap-3 bg-gray-50 p-2 rounded-lg">
                                    <div className="w-10 h-10 bg-gray-200 rounded-md" />
                                    <div className="flex-1">
                                        <div className="h-2 w-16 bg-gray-200 rounded mb-1" />
                                        <div className="h-2 w-8 bg-gray-200 rounded" />
                                    </div>
                                    <button className="h-6 px-2 bg-white border text-[10px] rounded">Gift</button>
                                </div>
                            ))}
                        </div>
                   </div>
               </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
