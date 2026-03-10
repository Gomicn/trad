import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Koreatrades",
  description: "Connecting global buyers with Korean manufacturers"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="site-container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}