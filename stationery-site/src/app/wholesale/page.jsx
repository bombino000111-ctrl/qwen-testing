'use client';

import { useState } from 'react';
import { products, faqs } from '@/lib/data';
import { ChevronDown, ChevronUp, Package, DollarSign, Headphones } from 'lucide-react';

export default function WholesalePage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const wholesaleProducts = products.filter(p => p.isWholesale || p.moq);

  const filteredProducts = wholesaleProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.sku?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-forestgreen text-warmcream overflow-hidden">
        <div className="paper-texture absolute inset-0 opacity-20" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="max-w-3xl">
            <h1 className="animate-ink-drop">
              Wholesale Solutions for Businesses
            </h1>
            <p className="animate-ink-drop-delay-1 mt-6 text-xl text-warmcream/90">
              Bulk orders, competitive pricing tiers, and dedicated support for retailers, 
              offices, and distributors worldwide.
            </p>
            <div className="animate-ink-drop-delay-2 mt-10 flex flex-wrap gap-4">
              <a href="#pricing" className="btn-secondary">
                View Pricing Tiers
              </a>
              <a href="#bulk-finder" className="px-6 py-3 border-2 border-warmcream text-warmcream font-semibold rounded hover:bg-warmcream hover:text-forestgreen transition-all">
                Browse Bulk Catalog
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12">Why Partner With Us</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-wholesale text-center">
              <div className="w-16 h-16 bg-forestgreen/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-forestgreen" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-forestgreen">Volume Discounts</h3>
              <p className="text-richslate">
                Save up to 30% on bulk orders. The more you buy, the more you save with our 
                tiered pricing structure.
              </p>
            </div>

            <div className="card-wholesale text-center">
              <div className="w-16 h-16 bg-forestgreen/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-forestgreen" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-forestgreen">Flexible Pricing</h3>
              <p className="text-richslate">
                Transparent pricing scales that grow with your business. No hidden fees or surprises.
              </p>
            </div>

            <div className="card-wholesale text-center">
              <div className="w-16 h-16 bg-forestgreen/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="w-8 h-8 text-forestgreen" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-forestgreen">Dedicated Support</h3>
              <p className="text-richslate">
                Personal account manager for orders over $5,000. We're here to help you succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section id="pricing" className="py-16 md:py-24 bg-warmcream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-4">Pricing Tiers</h2>
          <p className="text-center text-richslate mb-12 max-w-2xl mx-auto">
            Choose the plan that fits your business needs. All tiers include quality guarantee and reliable shipping.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Standard Tier */}
            <div className="bg-white border border-neutral rounded-lg p-8 hover:shadow-medium transition-shadow">
              <h3 className="text-2xl font-bold mb-2">Standard</h3>
              <p className="text-richslate mb-6">For small businesses and startups</p>
              <div className="mb-6">
                <span className="font-mono text-3xl font-bold text-softgold">MOQ 50</span>
                <span className="text-richslate ml-2">units minimum</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forestgreen rounded-full mt-1.5" />
                  Base wholesale pricing
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forestgreen rounded-full mt-1.5" />
                  Standard shipping rates
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forestgreen rounded-full mt-1.5" />
                  Email support
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forestgreen rounded-full mt-1.5" />
                  Net-15 payment terms
                </li>
              </ul>
              <a href="/contact" className="btn-outline w-full text-center block">
                Get Started
              </a>
            </div>

            {/* Premium Tier */}
            <div className="bg-white border-2 border-forestgreen rounded-lg p-8 shadow-medium relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-forestgreen text-warmcream px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold mb-2 text-forestgreen">Premium</h3>
              <p className="text-richslate mb-6">For growing retailers</p>
              <div className="mb-6">
                <span className="font-mono text-3xl font-bold text-softgold">MOQ 200</span>
                <span className="text-richslate ml-2">units minimum</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forestgreen rounded-full mt-1.5" />
                  15% discount off base pricing
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forestgreen rounded-full mt-1.5" />
                  Free shipping on orders $2,500+
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forestgreen rounded-full mt-1.5" />
                  Priority email & phone support
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forestgreen rounded-full mt-1.5" />
                  Net-30 payment terms
                </li>
              </ul>
              <a href="/contact" className="btn-primary w-full text-center block">
                Get Started
              </a>
            </div>

            {/* Enterprise Tier */}
            <div className="bg-white border border-neutral rounded-lg p-8 hover:shadow-medium transition-shadow">
              <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
              <p className="text-richslate mb-6">For large distributors</p>
              <div className="mb-6">
                <span className="font-mono text-3xl font-bold text-softgold">MOQ 1000</span>
                <span className="text-richslate ml-2">units minimum</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forestgreen rounded-full mt-1.5" />
                  30% discount off base pricing
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forestgreen rounded-full mt-1.5" />
                  Free freight shipping
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forestgreen rounded-full mt-1.5" />
                  Dedicated account manager
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forestgreen rounded-full mt-1.5" />
                  Custom branding options
                </li>
              </ul>
              <a href="/contact" className="btn-outline w-full text-center block">
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bulk Product Finder */}
      <section id="bulk-finder" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4">Bulk Product Finder</h2>
          <p className="text-richslate mb-8">Search by product name or SKU to find wholesale pricing.</p>

          {/* Search Bar */}
          <div className="mb-8">
            <label htmlFor="product-search" className="sr-only">Search products</label>
            <input
              id="product-search"
              type="text"
              placeholder="Search by product name or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field max-w-md"
            />
          </div>

          {/* Products Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-neutral">
                  <th className="py-3 px-4 font-semibold text-deepcharcoal">Product</th>
                  <th className="py-3 px-4 font-semibold text-deepcharcoal">SKU</th>
                  <th className="py-3 px-4 font-semibold text-deepcharcoal">MOQ</th>
                  <th className="py-3 px-4 font-semibold text-deepcharcoal">Unit Price</th>
                  <th className="py-3 px-4 font-semibold text-deepcharcoal">Bulk Price</th>
                  <th className="py-3 px-4 font-semibold text-deepcharcoal">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b border-neutral hover:bg-warmcream/50">
                    <td className="py-4 px-4">
                      <div className="font-medium">{product.name}</div>
                    </td>
                    <td className="py-4 px-4 font-mono text-sm text-charcoalsgray">
                      {product.sku}
                    </td>
                    <td className="py-4 px-4">
                      <span className="badge-stock">{product.moq || 50} units</span>
                    </td>
                    <td className="py-4 px-4 font-mono text-softgold">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="py-4 px-4">
                      {product.bulkPrice ? (
                        <div className="text-sm">
                          <div className="text-richslate">50+: ${(product.bulkPrice.min50 || product.price * 0.9).toFixed(2)}</div>
                          <div className="text-richslate">500+: ${(product.bulkPrice.min500 || product.price * 0.7).toFixed(2)}</div>
                        </div>
                      ) : (
                        <span className="text-richslate">Contact for pricing</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <button className="btn-secondary py-2 px-4 text-sm">
                        Request Quote
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-richslate">No products match your search.</p>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 md:py-24 bg-warmcream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white border border-neutral rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-warmcream/50 transition-colors"
                  aria-expanded={openFaq === index}
                >
                  <span className="font-semibold text-deepcharcoal">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-richslate" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-richslate" />
                  )}
                </button>
                
                {openFaq === index && (
                  <div className="px-6 pb-4 text-richslate">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-deepcharcoal text-warmcream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4">Ready to Start Your Wholesale Order?</h2>
          <p className="text-warmcream/80 mb-8 max-w-2xl mx-auto">
            Contact our wholesale team today for a custom quote tailored to your business needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="btn-secondary">
              Request Quote
            </a>
            <a href="mailto:wholesale@stationery.co" className="px-6 py-3 border-2 border-warmcream text-warmcream font-semibold rounded hover:bg-warmcream hover:text-deepcharcoal transition-all">
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
