type StoreVariant = "hero" | "band";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path
        d="M3.6 2.3a1.2 1.2 0 0 0-.6 1.1v17.2c0 .45.23.86.6 1.1l9.8-9.7L3.6 2.3z"
        fill="#32c912"
      />
      <path
        d="M16.9 8.5L13.4 12l3.5 3.5 3.9-2.2c.9-.5.9-2.1 0-2.6l-3.9-2.2z"
        fill="#ffa126"
      />
      <path
        d="M13.4 12L3.6 21.7c.4.25.95.28 1.45 0l11.85-6.2L13.4 12z"
        fill="#f06805"
      />
      <path
        d="M13.4 12l3.5-3.5L5.05 2.3c-.5-.28-1.05-.25-1.45 0L13.4 12z"
        fill="#6ee535"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.36 12.7c.02 2.48 2.18 3.3 2.2 3.31-.02.06-.34 1.18-1.13 2.34-.68 1-1.39 2-2.5 2.02-1.09.02-1.44-.65-2.69-.65s-1.64.63-2.67.67c-1.07.04-1.89-1.08-2.57-2.08-1.4-2.02-2.47-5.71-1.03-8.21.71-1.24 1.99-2.03 3.38-2.05 1.05-.02 2.05.71 2.69.71.64 0 1.84-.88 3.1-.75.53.02 2.01.21 2.96 1.6-.08.05-1.77 1.03-1.74 3.09zM14.3 6.23c.57-.69.95-1.65.85-2.6-.82.03-1.81.55-2.4 1.24-.52.61-.98 1.59-.86 2.52.91.07 1.84-.46 2.41-1.16z" />
    </svg>
  );
}

export default function StoreButtons({
  variant = "hero",
}: {
  variant?: StoreVariant;
}) {
  const playUrl = process.env.NEXT_PUBLIC_PLAY_STORE_URL;
  const appStoreUrl = process.env.NEXT_PUBLIC_APP_STORE_URL;

  const playInner = (
    <>
      <span className="store-icon">
        <PlayIcon />
      </span>
      <span className="store-text">
        <small>{playUrl ? "GET IT ON" : "COMING SOON ON"}</small>
        <strong>Google Play</strong>
      </span>
    </>
  );

  const appleInner = (
    <>
      <span className="store-icon">
        <AppleIcon />
      </span>
      <span className="store-text">
        <small>{appStoreUrl ? "DOWNLOAD ON THE" : "COMING SOON ON"}</small>
        <strong>App Store</strong>
      </span>
    </>
  );

  return (
    <div className={`store-row store-${variant}`}>
      {playUrl ? (
        <a
          className="store-btn store-play"
          href={playUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get Stoshi Wallet on Google Play"
        >
          {playInner}
        </a>
      ) : (
        <span
          className="store-btn store-play store-soon"
          role="note"
          aria-label="Google Play coming soon"
        >
          {playInner}
        </span>
      )}

      {appStoreUrl ? (
        <a
          className="store-btn store-apple"
          href={appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download Stoshi Wallet on the App Store"
        >
          {appleInner}
        </a>
      ) : (
        <span
          className="store-btn store-apple store-soon"
          role="note"
          aria-label="App Store coming soon"
        >
          {appleInner}
        </span>
      )}
    </div>
  );
}
