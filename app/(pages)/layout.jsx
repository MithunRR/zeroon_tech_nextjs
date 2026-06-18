import TopNav from "@/components/TopNav";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LegalLayout({ children }) {
  return (
    <>
      <TopNav />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
