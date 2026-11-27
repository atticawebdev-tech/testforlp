import Script from 'next/script'

const landingGtmId = 'GTM-5BQV5JWZ'
const landingGtmBootstrap = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${landingGtmId}');`

export function LandingGtm() {
  return (
    <>
      <Script id="attica-lp-google-tag-manager" strategy="lazyOnload">
        {landingGtmBootstrap}
      </Script>
      <noscript>
        <iframe
          aria-hidden="true"
          height="0"
          src={`https://www.googletagmanager.com/ns.html?id=${landingGtmId}`}
          style={{ display: 'none', visibility: 'hidden' }}
          title="Landing Page Google Tag Manager"
          width="0"
        />
      </noscript>
    </>
  )
}
