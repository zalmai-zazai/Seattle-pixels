import Head from "next/head";
import Navbar from "./Navbar";
import Footer from "./Footer";
import LeftSidebar from "./LeftSidebar";
import ModalLayout from "./ModalLayout";
import ScrollProgress from "@/components/ui/ScrollProgress";
import MobileCTABar from "@/components/ui/MobileCTABar";

export default function CleanLayout({ children }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="initial-scale=1.0, width=device-width, viewport-fit=cover" />
        <meta name="keywords" content="" />
        <meta name="robots" content="index, follow" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta httpEquiv="content-language" content="en" />
        <meta name="revisit-after" content="1 days" />
        <meta name="author" content="" />
        <meta property="og:image" content="/logo.png" />
        <meta name="image" content="/logo.png" />
        <link rel="icon" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/logo.png" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="msapplication-TileImage" content="/logo.png" />
        <meta name="twitter:image" content="/logo.png" />
        <meta name="og:type" content="website" />
        <meta name="og:site_name" content="Seattle Pixels" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:domain" content="" />
        <meta itemProp="image" content="/logo.png" />
      </Head>

      <ScrollProgress />
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <MobileCTABar />

      <LeftSidebar />
      <ModalLayout />
    </>
  );
}
