import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/ThemeProvider";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const lato = Lato({
  weight: ['400', '700', '900'],
  subsets: ["latin"],
  variable: "--font-lato",
});

export const metadata = {
  title: "Anil Trading Company | Premium Ashwagandha Wholesale neemuch",
  description: "India's finest Ashwagandha straight from the heartland. Wholesale supplier of premium quality Ashwagandha roots, powder, and cut in Neemuch, MP.",
  keywords: "ashwagandha supplier India, ashwagandha wholesale Neemuch, ashwagandha roots bulk, ashwagandha gutka tukda trader, ashwagandha powder wholesale",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider defaultTheme="light" enableSystem={false}>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
