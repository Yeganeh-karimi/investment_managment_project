
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/header/Header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <body>
      <Header />
      {children}
      <Footer />
    </body>

  );
}