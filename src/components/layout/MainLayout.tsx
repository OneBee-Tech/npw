import Navbar from "./Navbar";
import Footer from "./Footer";

/**
 * MainLayout — Wraps all public-facing pages with Navbar + Footer.
 * Usage: wrap page content in <MainLayout>...</MainLayout>
 */
export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Navbar />
            <main className="pt-[72px]">{children}</main>
            <Footer />
        </>
    );
}
