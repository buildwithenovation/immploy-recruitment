import Header from "@/src/components/ui-shell/Header/Header";
import Footer from "@/src/components/ui-shell/Footer/Footer";
import Hero from "@/src/components/ui/Hero";

import "@/src/assets/scss/main.scss";

export const metadata = {
  title: "Your App",
  description: "Your description",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}