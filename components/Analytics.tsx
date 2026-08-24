import Script from "next/script";

import LeadTracking from "@/components/LeadTracking";

/**
 * Analytics + conversion tracking.
 *
 * Every tag is driven by an environment variable and renders nothing when
 * that variable is unset, so local dev and preview builds stay clean and no
 * IDs are hardcoded into the repo.
 *
 * Set these in Vercel → Project → Settings → Environment Variables:
 *
 *   NEXT_PUBLIC_GA_ID         G-XXXXXXXXXX   (GA4 Measurement ID)
 *   NEXT_PUBLIC_CLARITY_ID    xxxxxxxxxx     (Microsoft Clarity project ID)
 *
 * Search Console verification is handled separately, via the `verification`
 * key in app/layout.tsx metadata.
 *
 * Form submissions are tracked as GA4 `generate_lead` conversions by the
 * LeadTracking component, which listens for submits on any Formspree form.
 */

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

export default function Analytics() {
  return (
    <>
      <LeadTracking />

      {GA_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `}
          </Script>
        </>
      ) : null}

      {CLARITY_ID ? (
        <Script id="clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_ID}");
          `}
        </Script>
      ) : null}
    </>
  );
}
