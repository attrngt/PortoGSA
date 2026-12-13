import { useState } from "react";
import Folder from "./Folder";
import CertificateLightbox from "./CertificateLightbox";
import { certificateCategories, certificates } from "../data";

/*
  One React Bits Folder per certificate category (categories live in data.js,
  how to add more is in instruction.md). Matte, no glass, in the page palette.
  Opening a folder spreads its certificates out; clicking one opens the
  lightbox with the picture, details and the issuer's link when there is one.
*/
const MAX_PER_FOLDER = 6;

// A certificate without a picture is a small paper card with its real details.
const CertCard = ({ c }) => (
  // Text is sized to the card (cqw) because the folder is smaller on phones.
  <div className="h-full flex flex-col p-[9%] text-left text-ink [container-type:inline-size]">
    <p className="text-[8cqw] font-semibold text-mute">{c.issuer}</p>
    <p className="mt-[4cqw] font-display text-[10cqw] font-semibold leading-[1.15] tracking-tight">{c.title}</p>
    <p className="mt-auto text-[8cqw] text-mute">{c.date}</p>
  </div>
);

// Certificates are landscape and the folder's pages are portrait, so the
// picture is fitted whole on the page instead of cropped.
const CertImage = ({ c }) => (
  <div className="h-full flex items-center p-[6%]">
    <img src={c.image} alt={`Certificate: ${c.title}, ${c.issuer}, ${c.date}`} width="1200" height="850" draggable={false} className="w-full h-auto" />
  </div>
);

const toItem = (c) => ({ ...c, image: undefined, content: c.image ? <CertImage c={c} /> : <CertCard c={c} /> });

// The spread is wider than the folder; on phones a smaller folder keeps it on screen.
const narrowQuery = "(max-width: 639px)";

const Certificates = () => {
  const [view, setView] = useState(null); // { folder, index }
  const [narrow] = useState(() => typeof window !== "undefined" && window.matchMedia(narrowQuery).matches);

  const folders = certificateCategories
    .map((cat) => ({ ...cat, items: certificates.filter((c) => c.category === cat.id).slice(0, MAX_PER_FOLDER) }))
    .filter((f) => f.items.length);
  const open = view && folders.find((f) => f.id === view.folder);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-8">
        <h3 className="text-sm font-semibold text-mute">Certificates</h3>
        <p className="text-sm text-mute">Open a folder, then click a certificate to see it in full.</p>
      </div>
      <ul className="grid gap-x-6 gap-y-16 sm:grid-cols-2 md:grid-cols-3 pt-10">
        {folders.map((f) => (
          <li key={f.id} className="relative flex flex-col items-center text-center hover:z-10 focus-within:z-10">
            <Folder
              label={f.label}
              items={f.items.map(toItem)}
              variant="matte"
              theme="light"
              color={f.color}
              paperColor="#FBFAF7"
              tabPosition="left"
              layout="spread"
              zoomOnClick={false}
              onItemClick={(_, index) => setView({ folder: f.id, index })}
              closeOnOutsideClick={!view}
              draggable={false}
              tilt={0.3}
              bounce={0.25}
              size={narrow ? 0.7 : 1}
            />
            <p className="mt-4 font-semibold">{f.label}</p>
            <p className="text-sm text-mute">
              {f.items.length} {f.items.length === 1 ? "certificate" : "certificates"}
            </p>
          </li>
        ))}
      </ul>

      {open && (
        <CertificateLightbox
          items={open.items}
          index={view.index}
          label={open.label}
          onIndex={(index) => setView({ folder: open.id, index })}
          onClose={() => setView(null)}
        />
      )}
    </div>
  );
};

export default Certificates;
