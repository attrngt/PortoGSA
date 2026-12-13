import Folder from "./Folder";
import { certificateCategories, certificates } from "../data";

/*
  One React Bits Folder per certificate category (categories live in data.js).
  Matte, no glass, in the page palette. Pictures of certificates zoom in on
  click; DQLab entries have no picture, so they show as a document card and
  open DQLab's verification page instead.
*/
const MAX_PER_FOLDER = 6;

// A certificate without a picture is a small paper card with its real details.
const CertCard = ({ c }) => (
  <div className="h-full flex flex-col p-[9%] text-left text-ink">
    <p className="text-[10px] font-semibold text-mute">{c.issuer}</p>
    <p className="mt-1.5 font-display text-[12px] font-semibold leading-[1.15] tracking-tight">{c.title}</p>
    <p className="mt-auto flex items-baseline justify-between text-[10px] text-mute">
      <span>{c.date}</span>
      {c.link && <span className="font-semibold text-ink underline underline-offset-2">Verify</span>}
    </p>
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

const openLink = (item) => {
  if (item?.link) window.open(item.link, "_blank", "noopener");
};

const Certificates = () => {
  const folders = certificateCategories
    .map((cat) => ({ ...cat, items: certificates.filter((c) => c.category === cat.id).slice(0, MAX_PER_FOLDER) }))
    .filter((f) => f.items.length);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-8">
        <h3 className="text-sm font-semibold text-mute">Certificates</h3>
        <p className="text-sm text-mute">Open a folder, then click a certificate to look closer or verify it.</p>
      </div>
      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
        {folders.map((f) => {
          const hasLinks = f.items.some((i) => i.link);
          return (
            <li key={f.id} className="flex flex-col items-center text-center">
              <Folder
                label={f.label}
                items={f.items.map(toItem)}
                variant="matte"
                theme="light"
                color={f.color}
                paperColor="#FBFAF7"
                tabPosition="left"
                layout="stack"
                zoomOnClick={!hasLinks}
                onItemClick={hasLinks ? openLink : undefined}
                draggable={false}
                tilt={0.3}
                bounce={0.25}
                size={1.05}
              />
              <p className="mt-4 font-semibold">{f.label}</p>
              <p className="text-sm text-mute">
                {f.items.length} {f.items.length === 1 ? "certificate" : "certificates"}
                {hasLinks ? ", verifiable" : ""}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Certificates;
