"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

const PIXEL_ID = "1733017058326471";

type Fbq = (...args: unknown[]) => void;

// Meta (Facebook and Instagram Ads) Pixel: only counts page views.
// autoConfig is off, so Meta does not collect button clicks or form details by itself. Visitors enter health and payment
// details on this site, so keep it off. The Enroll page (public/enroll-flow.html) has its own copy of this code.
const SNIPPET = `if(!/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname)){
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq.disablePushState=true;
fbq('set','autoConfig',false,'${PIXEL_ID}');
fbq('init','${PIXEL_ID}');
fbq('track','PageView');}`;

export default function MetaPixel() {
  const pathname = usePathname();
  const counted = useRef(pathname);

  // The first page is counted by the snippet. Moving between pages does not reload the site, so count those here.
  useEffect(() => {
    if (counted.current === pathname) return;
    counted.current = pathname;
    (window as unknown as { fbq?: Fbq }).fbq?.("track", "PageView");
  }, [pathname]);

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {SNIPPET}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`} />
      </noscript>
    </>
  );
}
