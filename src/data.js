import DSMBC from "./assets/SertifDSMBC.webp";
import Hology from "./assets/SertifHology7.0.webp";
import Zentick from "./assets/Zentick-head.webp";
import promar from "./assets/promar.webp";
import kuls from "./assets/kulsweb.webp";
import confirmsystem from "./assets/confirmsystem.webp";
import coolye from "./assets/coolweb.webp";
import absen from "./assets/absen.webp";
import promedui from "./assets/promedui.webp";
import hologuy from "./assets/hologuy.webp";
import despro from "./assets/despro.webp";
import spv from "./assets/spv.webp";
import steg from "./assets/steg.webp";
import crevmed from "./assets/crevmed.webp";

// Project thumbnails (4:5, archive card style, see instruction.md A4).
import thumbPromedui from "./assets/thumbs/promedui.webp";
import thumbConfirm from "./assets/thumbs/confirmsystem.webp";
import thumbAbsen from "./assets/thumbs/absen.webp";
import thumbCoolyeah from "./assets/thumbs/coolweb.webp";
import thumbKuls from "./assets/thumbs/kulsweb.webp";
import thumbZentick from "./assets/thumbs/zentick.webp";
import thumbPromar from "./assets/thumbs/promar.webp";

/*
  Projects, grouped into folders by category on the home page. Clicking a
  folder opens /projects/<category id>, a page with every project in it.
  How to add projects and categories is in instruction.md.

  Categories show in the order listed; a category with no projects is hidden.
  `color` is the folder colour, `ink` the text colour on it (keep contrast).
*/
export const projectCategories = [
  { id: "web", label: "Web Development", color: "#E8471C", ink: "#141414" },
  { id: "automation", label: "Automation", color: "#D3CFC3", ink: "#141414" },
  { id: "design", label: "Design", color: "#5C5A54", ink: "#F1EFE9" },
];

// Same projects, images and links as the main branch. Within a category,
// projects show in this order.
export const projects = [
  {
    title: "Produksi Media UI Website",
    category: "web",
    type: "Web",
    desc: "Junior Engineer for promedui.com, built on the WordPress CMS.",
    stack: ["WordPress", "PHP", "HTML", "Elementor", "phpMyAdmin", "SQL"],
    image: promedui,
    thumb: thumbPromedui,
    link: "https://promedui.com/",
  },
  {
    title: "Automation Design Confirmation System",
    category: "automation",
    type: "Automation",
    desc: "Confirmation system integrated with Google Spreadsheet and the LINE Messaging API.",
    stack: ["Google Sheets", "LINE Messaging API", "Vercel"],
    image: confirmsystem,
    thumb: thumbConfirm,
    link: "https://confirm-request.vercel.app/",
  },
  {
    title: "Prorientation 2026 Attendance System",
    category: "automation",
    type: "Automation",
    desc: "Attendance system that reads and writes to Google Spreadsheet.",
    stack: ["Google Sheets", "Vercel"],
    image: absen,
    thumb: thumbAbsen,
    link: "https://absensi-panitia.vercel.app/",
  },
  {
    title: "COOLYEAH UI 2026 Website",
    category: "web",
    type: "Web",
    desc: "Official website for COOLYEAH UI 2026.",
    stack: ["React", "Tailwind CSS", "HTML"],
    image: coolye,
    thumb: thumbCoolyeah,
    link: "https://coolyeahui-2026.vercel.app/",
  },
  {
    title: "Kuls Studio Website",
    category: "web",
    type: "Web",
    desc: "Mid-term project for the Gamification course.",
    stack: ["React", "Tailwind CSS"],
    image: kuls,
    thumb: thumbKuls,
    link: "https://betterremake.vercel.app/peminatan/kuls",
  },
  {
    title: "Zentick",
    category: "design",
    type: "UI/UX",
    desc: "Interactive website for refreshing your mind. UI/UX course final project.",
    stack: ["Figma"],
    image: Zentick,
    thumb: thumbZentick,
    link: "https://drive.google.com/file/d/1unKgzk0OHYkNKaHNa2CFFPrO9B1DURQO/view?usp=drive_link",
  },
  {
    title: "Promates Market 2025",
    category: "design",
    type: "Product design",
    desc: "Feeds for social media and product design.",
    stack: ["Figma", "Adobe Illustrator"],
    image: promar,
    thumb: thumbPromar,
    link: "https://www.instagram.com/promates.market/",
  },
];

// Newest first.
export const events = [
  { name: "Prorientation 2026", role: "Supervising Manager", year: "2026", image: spv },
  { name: "COOLYEAH UI 2026", role: "Creative Media Manager", year: "2026", image: crevmed },
  { name: "Musikal Aku, Kau, dan Musik", role: "Volunteer Staff", year: "2026", image: steg },
  { name: "Promates Market 2025", role: "Product Design Division Staff", year: "2025", image: despro },
  { name: "HOLOGY 7.0", role: "Volunteer Staff", year: "2024", image: hologuy },
];

/*
  Certificates, shown as one folder per category in the Experience section.

  To add a certificate: add an entry to `certificates` with a `category` id.
  To add a category: add it to `certificateCategories`; it becomes a new folder,
  in the order listed here. A category with no certificates is not shown.
  A folder holds up to 6 certificates; extra ones are not shown, so split a
  full category in two (for example "dqlab-2").

  Fields (see instruction.md for the full guide):
  - category, title, issuer, date: required
  - image: optional, an imported picture of the certificate
  - link: optional, the issuer's verification or event page
  - linkLabel: optional text for the link button (default "Verify")
  - description: optional detail shown in the lightbox
  An entry can have an image, a link, or both. `color` is the folder colour.
*/
export const certificateCategories = [
  { id: "dqlab", label: "DQLab", color: "#2A2A28" },
  { id: "bootcamp", label: "Bootcamp", color: "#D3CFC3" },
  { id: "volunteer", label: "Volunteer", color: "#5C5A54" },
];

// DQLab courses, verifiable through DQLab's public certificate check.
const dqlab = (id) => `https://academy.dqlab.id/Certificate_check/result/${id}`;
const verifyDqlab = "Verify on DQLab";

export const certificates = [
  { category: "dqlab", title: "Python for Data Professional Beginner, Part 2", issuer: "DQLab", date: "Nov 2026", link: dqlab("DQLABINTP1JTPMHS"), linkLabel: verifyDqlab },
  { category: "dqlab", title: "Python for Data Professional Beginner, Part 1", issuer: "DQLab", date: "Sep 2026", link: dqlab("DQLABINTP1PNHEBP"), linkLabel: verifyDqlab },
  { category: "dqlab", title: "Guide to Learn Python with AI", issuer: "DQLab", date: "Sep 2026", link: dqlab("DQLABAI001FFARQN"), linkLabel: verifyDqlab },
  { category: "dqlab", title: "Python Fundamental for Data Science", issuer: "DQLab", date: "May 2026", link: dqlab("DQLABINTP1HDUKBC"), linkLabel: verifyDqlab },
  { category: "bootcamp", title: "Data Science Mini Bootcamp", issuer: "BCC FILKOM UB", date: "2024", image: DSMBC },
  { category: "volunteer", title: "Volunteer HOLOGY 7.0", issuer: "FILKOM UB", date: "2024", image: Hology },
];

export const education = [
  { year: "2025 to now", campus: "Universitas Indonesia", major: "Media Production" },
  { year: "2024 to 2025", campus: "Universitas Brawijaya", major: "Information Systems" },
  { year: "2022 to 2024", campus: "SMAN 1 Kota Bogor", major: "Science (MIPA)" },
];

export const tools = ["PHP", "WordPress", "React", "JavaScript", "HTML", "CSS", "Python", "Java", "Figma", "VS Code", "Antigravity"];

export const contacts = {
  email: "attar.ningrat@gmail.com",
  linkedin: "https://www.linkedin.com/in/attarsafaningrat/",
  instagram: "https://instagram.com/attrngrt",
};
