import { motion } from "framer-motion";
import { Gift, Heart, Store } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Send a Gift",
    description: "Create a personalized card and send money or items. Choose between cash gifts or curated vendor items.",
    icon: <Gift className="w-6 h-6 text-white" />,
    color: "bg-pink-500",
    delay: 0.1
  },
  {
    id: 2,
    title: "Make a Wishlist",
    description: "Share your @username so friends know what you love. Create and customize your wishlist with items you want.",
    icon: <Heart className="w-6 h-6 text-white" />,
    color: "bg-primary",
    delay: 0.3
  },
  {
    id: 3,
    title: "Vendors You Trust",
    description: "Buy directly from vendors, curated for every occasion. Our trusted vendor network ensures quality gifts.",
    icon: <Store className="w-6 h-6 text-white" />,
    color: "bg-secondary",
    delay: 0.5
  }
];

export default function FeatureSteps() {
  return (
    <section className="py-24 bg-gray-50/50">
      <div className="container px-6 mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-primary font-bold tracking-wider uppercase text-xs">How It Works</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Three simple steps</h2>
          <p className="text-gray-500">Making gift-giving effortless and meaningful.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-200 -z-10" />

          {steps.map((step) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: step.delay, duration: 0.6 }}
              className="text-center relative group"
            >
              <div className="relative inline-flex items-center justify-center w-24 h-24 mb-6 rounded-full bg-white shadow-xl group-hover:scale-110 transition-transform duration-300">
                <div className={`absolute inset-0 rounded-full opacity-10 ${step.color}`} />
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${step.color}`}>
                  {step.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm px-4">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
