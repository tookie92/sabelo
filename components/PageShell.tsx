import { HomeCartProvider } from "@/components/HomeCartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <HomeCartProvider>
      <div className="home flex min-h-screen flex-col overflow-x-clip">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </HomeCartProvider>
  );
}
