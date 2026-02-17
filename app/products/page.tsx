import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";

export const metadata = {
  title: "Products",
  description: "Tools and applications built by Redzi to help developers be more productive.",
};

export default function ProductsPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Products
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Tools and applications I've built to solve real problems and boost productivity.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 rounded-xl border border-white/10 bg-white/5 p-8 md:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Looking for a custom solution?
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              I'm available for freelance work and consulting. Let's discuss your project needs.
            </p>
            <a
              href="/contact"
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-red-600 to-red-500 px-6 py-3 font-medium text-gray-900 dark:text-white transition-colors hover:from-red-700 hover:to-red-600"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
