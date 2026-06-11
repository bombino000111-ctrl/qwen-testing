import { products, categories, testimonials } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import { Star } from 'lucide-react';

export const metadata = {
  title: 'Stationery Co. | Premium Wholesale & Retail Stationery',
  description: 'Discover premium stationery for professionals, creatives, and businesses. Quality notebooks, pens, and desk accessories with wholesale options.',
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-warmcream overflow-hidden">
        <div className="paper-texture absolute inset-0" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl">
            <h1 
              className="animate-ink-drop text-balance"
              style={{ opacity: 0 }}
            >
              Elevate Every Detail
            </h1>
            <p 
              className="animate-ink-drop-delay-1 mt-6 text-xl text-richslate max-w-2xl"
            >
              Premium stationery crafted for professionals, creatives, and businesses 
              who appreciate quality and organization.
            </p>
            <div 
              className="animate-ink-drop-delay-2 mt-10 flex flex-wrap gap-4"
            >
              <a href="/products" className="btn-secondary">
                Shop Retail
              </a>
              <a href="/wholesale" className="btn-primary">
                Wholesale Inquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Collections */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12">Curated Collections</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <a
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="group block"
              >
                <div className="aspect-square bg-neutral/20 rounded-lg overflow-hidden mb-4">
                  <div className="w-full h-full bg-gradient-to-br from-softgold/20 to-neutral/30 group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h3 className="font-semibold text-deepcharcoal group-hover:text-burntorange transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-richslate mt-1">
                  {category.count} products
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Split Section: Retail vs Wholesale */}
      <section className="py-16 md:py-24 bg-warmcream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Retail */}
            <div className="card-testimonial p-8 md:p-12">
              <h3 className="text-2xl font-bold mb-4">For Retail Customers</h3>
              <ul className="space-y-3 mb-8 text-richslate">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-burntorange rounded-full" />
                  Browse curated collections
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-burntorange rounded-full" />
                  Quick favorites & wishlists
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-burntorange rounded-full" />
                  Fast shipping on orders $50+
                </li>
              </ul>
              <a href="/products" className="btn-secondary inline-block">
                Start Shopping
              </a>
            </div>

            {/* Wholesale */}
            <div className="card-wholesale p-8 md:p-12">
              <h3 className="text-2xl font-bold mb-4 text-forestgreen">For Businesses</h3>
              <ul className="space-y-3 mb-8 text-richslate">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-forestgreen rounded-full" />
                  Volume discounts up to 30%
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-forestgreen rounded-full" />
                  Custom branding available
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-forestgreen rounded-full" />
                  Dedicated account support
                </li>
              </ul>
              <a href="/wholesale" className="btn-primary inline-block">
                Get Wholesale Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="mb-2">Bestselling Collection</h2>
              <p className="text-richslate">Our most loved products</p>
            </div>
            <a href="/products" className="btn-ghost hidden sm:block">
              View all products →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <a href="/products" className="btn-outline">
              View all products
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-warmcream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-4">Trusted by Businesses & Individuals</h2>
          <p className="text-center text-richslate mb-12 max-w-2xl mx-auto">
            Join thousands of satisfied customers who choose Stationery Co. for their daily essentials.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <article key={testimonial.id} className="card-testimonial">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-softgold text-softgold"
                    />
                  ))}
                </div>
                <blockquote className="text-richslate italic mb-6">
                  "{testimonial.quote}"
                </blockquote>
                <footer>
                  <p className="font-semibold text-deepcharcoal">
                    {testimonial.name}
                  </p>
                  {testimonial.company && (
                    <p className="text-sm text-charcoalsgray">
                      {testimonial.company}
                    </p>
                  )}
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-deepcharcoal text-warmcream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4">Ready to Elevate Your Stationery?</h2>
          <p className="text-warmcream/80 mb-8 max-w-2xl mx-auto">
            Whether you're shopping for yourself or your business, we have the perfect solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/products" className="btn-secondary">
              Browse Products
            </a>
            <a href="/contact" className="btn-outline text-warmcream border-warmcream/30 hover:bg-warmcream hover:text-deepcharcoal">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
