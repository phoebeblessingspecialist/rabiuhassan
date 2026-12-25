import React, { useEffect, useRef } from 'react';

export const DIRECT_AD_LINK = 'https://asiaso.org/4/48c35cf1b652db796319adfee9e4be23';

interface LeaderboardAdProps {
  idSuffix: string;
  className?: string;
}

/**
 * Renders the 728x90 atOptions banner inside an isolated iframe srcDoc
 * so document.write() works reliably without disrupting React or sharing
 * the parent page's DOM and localStorage.
 */
export const LeaderboardAdBanner: React.FC<LeaderboardAdProps> = ({
  idSuffix,
  className = '',
}) => {
  const srcDoc = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        overflow: hidden;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 90px;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '2fe8f66340c9f1f37e532b90a1fcd376',
        'format' : 'iframe',
        'height' : 90,
        'width' : 728,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://brijmohan.org/22/2fe8f66340c9f1f37e532b90a1fcd376"></script>
  </body>
</html>`;

  return (
    <div
      className={`mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 py-6 sm:px-6 lg:px-10 ${className}`}
      aria-label="Sponsored advertisement"
    >
      <div className="mb-2 flex w-full max-w-[728px] items-center justify-between text-[11px] text-[#5A5E5A]">
        <span>Sponsored</span>
        <a
          href={DIRECT_AD_LINK}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="underline underline-offset-2 transition-colors hover:text-[#141514]"
        >
          View Sponsored Offer
        </a>
      </div>
      <div className="w-full max-w-[728px] overflow-x-auto rounded-md border border-[#E2E3DE] bg-white">
        <iframe
          title={`Sponsored banner ${idSuffix}`}
          srcDoc={srcDoc}
          width={728}
          height={90}
          scrolling="no"
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms"
          className="mx-auto block h-[90px] w-[728px] border-0"
        />
      </div>
    </div>
  );
};

/**
 * Renders the async native ad container (#container-18e806c45611b2447cd10171a27f57b3)
 * and loads its accompanying script once after mount so React hydration never drops it.
 */
export const NativeAdBanner: React.FC = () => {
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    if (scriptLoadedRef.current) return;
    const scriptId = 'ad-native-18e806c45611b2447cd10171a27f57b3';
    if (document.getElementById(scriptId)) {
      scriptLoadedRef.current = true;
      return;
    }
    const script = document.createElement('script');
    script.id = scriptId;
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://brijmohan.org/21/18e806c45611b2447cd10171a27f57b3';
    document.head.appendChild(script);
    scriptLoadedRef.current = true;
  }, []);

  return (
    <div
      className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10"
      aria-label="Sponsored content"
    >
      <div className="rounded-lg border border-[#E2E3DE] bg-white p-4 sm:p-6">
        <div className="mb-3 flex items-center justify-between text-[11px] text-[#5A5E5A]">
          <span>Sponsored Recommendations</span>
          <a
            href={DIRECT_AD_LINK}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="underline underline-offset-2 transition-colors hover:text-[#141514]"
          >
            Partner Link
          </a>
        </div>
        <div
          id="container-18e806c45611b2447cd10171a27f57b3"
          className="min-h-[90px] w-full"
        />
      </div>
    </div>
  );
};
