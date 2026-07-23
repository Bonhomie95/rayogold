import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryBand from "@/components/CategoryBand";
import Catalog from "@/components/Catalog";
import About from "@/components/About";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { getProducts, getCategories } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  const counts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <>
      <Navbar />

      <main className="flex-1">
        <Hero productCount={products.length} />
        <CategoryBand categories={categories} counts={counts} />
        <Catalog products={products} categories={categories} />
        <About />
        <ContactSection />
      </main>

      <Footer />
      <FloatingContact />
    </>
  );
}
