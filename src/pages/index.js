import { useEffect } from "react";
import PageMetaTags from "@/containers/PageMetaTags";
import Banner from "@/components/home/Banner";
import WhatWeDo from "@/components/home/WhatWeDo";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import Pricing from "@/components/home/Pricing";
import Projects from "@/components/home/Projects";
import CTA2 from "@/components/home/CTA2";

export default function Home() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Load chat script after page is interactive
      setTimeout(() => {
        const script = document.createElement("script");
        script.src = "//code.tidio.co/cetmi260l9tu57d8omqr0ee2awzejuig.js";
        script.async = true;
        document.body.appendChild(script);
      }, 2000);
    }
  }, []);

  return (
    <>
      <PageMetaTags
        title="Seattle Pixels - Creative Web Solutions & Development Agency"
        description="Professional web development agency in Seattle. Custom websites, SEO optimization, and ongoing support. Get your modern, responsive website today."
        url="https://www.seattlepixels.com/"
      />

      <div itemScope itemType="https://schema.org/WebSite">
        <meta itemProp="url" content="https://www.seattlepixels.com/" />
        <meta
          itemProp="name"
          content="Seattle Pixels - Creative Web Solutions"
        />
        <meta
          itemProp="description"
          content="Professional web development agency in Seattle creating modern, responsive websites with ongoing support and maintenance."
        />
      </div>

      <Banner />
      <HowItWorks />
      <WhatWeDo />
      <Projects />
      <Testimonials />
      <Pricing />
      <CTA2 />
    </>
  );
}
