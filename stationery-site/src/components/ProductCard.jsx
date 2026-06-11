'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function ProductCard({ product }) {
  const stockStatus = product.stock > 10 
    ? 'in-stock' 
    : product.stock > 0 
      ? 'low-stock' 
      : 'out-of-stock';

  return (
    <motion.article
      className="card-product"
      whileHover={{ scale: 1.02 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="aspect-square bg-neutral/20 overflow-hidden relative">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={400}
          className="w-full h-full object-cover group-hover:brightness-105 transition-all duration-300"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isPremium && (
            <span className="badge-premium">Premium</span>
          )}
          {stockStatus === 'in-stock' && (
            <span className="badge-stock">In Stock</span>
          )}
          {stockStatus === 'low-stock' && (
            <span className="badge-low-stock">
              Only {product.stock} left
            </span>
          )}
          {stockStatus === 'out-of-stock' && (
            <span className="badge-out-of-stock">Out of Stock</span>
          )}
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-deepcharcoal mb-2 line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-sm text-richslate mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center mb-4">
          <span className="font-mono text-lg font-semibold text-softgold">
            ${product.price.toFixed(2)}
          </span>
          
          {product.sku && (
            <span className="text-xs text-charcoalsgray font-mono">
              {product.sku}
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4" aria-label="5 out of 5 stars">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-softgold text-softgold"
            />
          ))}
        </div>

        <button
          className="btn-secondary w-full"
          disabled={stockStatus === 'out-of-stock'}
          aria-label={`Add ${product.name} to cart`}
        >
          {stockStatus === 'out-of-stock' ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </motion.article>
  );
}
