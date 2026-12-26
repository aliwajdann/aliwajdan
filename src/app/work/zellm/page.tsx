import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Database, LayoutDashboard, ShoppingBag } from "lucide-react";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import PortfolioShell from "@/app/portfolio-shell";
import { featuredProjects, projectImagePath, zellm } from "@/app/lib/projects.mjs";
import Footer from "@/components/Footer";
import PortfolioNav from "@/components/PortfolioNav";
import PreviewDialog from "@/components/PreviewDialog";
import "./case-study.css";

const description = "How Ali Wajdan designed and built Zellm, an independent jewelry brand with a custom storefront and an administration dashboard.";
const storefrontDesktop = projectImagePath(zellm, "desktop");
const storefrontMobile = projectImagePath(zellm, "mobile");

const ruda = localFont({ src: "../../fonts/ruda.woff2", weight: "400 900", variable: "--zellm-ruda", preload: false });
const dmSans = localFont({ src: "../../fonts/dm-sans.woff2", weight: "100 1000", variable: "--zellm-dm", preload: false });

export const metadata: Metadata = {
  title: "Zellm e-commerce case study",
  description,
  alternates: { canonical: zellm.caseStudy },
  openGraph: {
    title: "Zellm — Building a jewelry brand from the ground up",
    description,
    url: zellm.caseStudy,
    type: "article",
    images: [{ url: storefrontDesktop, width: 2160, height: 1500, alt: zellm.screenshotAlt }],
  },
  twitter: { card: "summary_large_image", title: "Zellm — An e-commerce case study by Ali Wajdan", description, images: [storefrontDesktop] },
};

const projectFacts = [
  ["Client", "Personal venture"],
  ["Role", "Founder & full-stack developer"],
  ["Industry", "Jewelry & accessories"],
  ["Platform", "Custom e-commerce"],
  ["Year", "2026"],
  ["Website", <a href={zellm.url} key="site" target="_blank" rel="noreferrer">zellm.shop</a>],
] as const;

const challenges = [
  "Create a recognizable, luxury-inspired brand.",
  "Make shopping feel natural on mobile.",
  "Build an administration dashboard I could use every day.",
  "Connect the storefront and dashboard through shared data.",
  "Leave room for the catalog and business to grow.",
];

const principles = [
  "Product-first layouts", "Refined typography", "Intentional whitespace",
  "Editorial product photography", "Subtle micro-interactions", "Consistent visual hierarchy",
];

const capabilities = [
  ["Product management", "Create and edit descriptions, prices, images, and availability."],
  ["Collection management", "Create collections and organize products from the dashboard."],
  ["Order management", "Review incoming orders and update their progress."],
  ["Inventory management", "Manage stock information and product availability."],
  ["Business overview", "Find store activity and management tools in one place."],
  ["Authentication", "Restrict the dashboard to authorized administrators."],
];

const stack = [
  ["Next.js", "Routing and rendering for the storefront and dashboard."],
  ["React", "Reusable components for product pages and interactive shopping."],
  ["TypeScript", "Shared types for storefront and management tools."],
  ["Tailwind CSS", "Responsive styles across the shopping experience."],
  ["Firebase + Cloud Firestore", "Stores products, collections, and orders."],
  ["Clerk", "Signs users in and supports access checks for administrators."],
];

const deliverables = [
  "Custom e-commerce storefront", "Dedicated administration dashboard", "Dynamic product and collection management",
  "Connected order management", "Responsive shopping experience", "Custom brand identity", "Live production storefront",
];

const swatches = [
  ["Brand red", "#8B1A1A"], ["Champagne", "#B89A68"], ["Warm neutral", "#E8E3DB"], ["White", "#FFFFFF"], ["Black", "#000000"],
];

type Capture = { title: string; src: string; width: number; height: number; mobile?: boolean; alt: string };

function caseCapture(file: string, title: string, alt: string, width = 2160, height = 1500): Capture {
  return { title, alt, width, height, src: `/projects/zellm/case/${file}.webp` };
}

const collection = caseCapture("collection", "Collection page", "Zellm collection with jewelry photography, categories, and product browsing");
const product = caseCapture("product", "Product page", "Desktop product page with jewelry photography, price, product details, and shopping controls");
const cart = caseCapture("cart", "Cart drawer", "Zellm’s desktop shopping bag drawer with a jewelry item and checkout link");
const checkout = caseCapture("checkout", "Checkout", "Zellm checkout with an empty delivery form and a bag summary");
const overview = caseCapture("dashboard", "Dashboard overview", "Zellm’s burgundy dashboard landing page and shortcuts, with the signed-in greeting redacted", 1176, 568);
const adminCaptures = [
  caseCapture("admin-products", "Product management", "Zellm dashboard with product search, collection filtering, and jewelry product cards", 1176, 770),
  caseCapture("admin-create", "Product creation", "Blank Zellm product form with product details and media controls", 1176, 790),
  caseCapture("admin-collections", "Collection management", "Zellm collection-management page with search and organization controls", 1176, 340),
  caseCapture("admin-orders", "Order management", "Zellm order management with private records and business metrics redacted", 1176, 494),
];
const phoneCaptures: Capture[] = [
  { title: "Mobile homepage", alt: "Zellm mobile homepage with a branded jewelry hero", src: storefrontMobile, width: 780, height: 1688, mobile: true },
  { ...caseCapture("product-mobile", "Mobile product page", "Zellm product detail page at a mobile viewport", 780, 1688), mobile: true },
  { ...caseCapture("cart-mobile", "Mobile cart", "Zellm shopping bag drawer at a mobile viewport", 780, 1688), mobile: true },
];

function CaseImage({ capture, className, sizes, eager = false }: {
  capture: Capture;
  className?: string;
  sizes: string;
  eager?: boolean;
}) {
  const { title, alt, src, width, height, mobile } = capture;
  const dimensions = { width, height };
  return (
    <figure className={`case-figure ${className ?? ""}`}>
      <PreviewDialog
        title={title}
        alt={alt}
        buttonClassName="case-art-button"
        images={mobile ? { desktop: undefined, mobile: src } : { desktop: src, mobile: undefined }}
        dimensions={mobile ? { mobile: dimensions } : { desktop: dimensions }}
      >
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} loading={eager ? "eager" : "lazy"} />
      </PreviewDialog>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

function CaseHeading({ id, children }: { id: string; children: ReactNode }) {
  return <h2 id={id} className="portfolio-title case-title">{children}</h2>;
}

function CheckList({ items }: { items: readonly string[] }) {
  return <ul className="case-checklist" role="list">{items.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>;
}

export default function ZellmCaseStudy() {
  const mellome = featuredProjects[1];
  return (
    <PortfolioShell>
      <header id="top"><PortfolioNav page="project" /></header>
      <main id="main-content" tabIndex={-1} className="zellm-case">
        <section className="section-inner case-hero" aria-labelledby="zellm-title">
          <Link className="project-back-link" href="/#projects"><ArrowLeft size={18} aria-hidden="true" /> Back to selected work</Link>
          <div className="case-hero-layout">
            <div>
              <p className="sticker-label case-hero-label">Independent project / E-commerce</p>
              <h1 id="zellm-title" className="portfolio-title case-hero-title">Zellm.</h1>
              <p className="case-subtitle">Building a jewelry brand from the ground up.</p>
            </div>
            <div className="case-hero-aside">
              <p>I built an independent jewelry brand and the platform behind it, from the customer-facing storefront to the dashboard I use to manage the business.</p>
              <a className="portfolio-button" href={zellm.url} target="_blank" rel="noreferrer">Visit live website <ArrowUpRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <CaseImage
            capture={{ title: "Zellm storefront", src: storefrontDesktop, alt: zellm.screenshotAlt, width: 2160, height: 1500 }}
            className="case-cover case-reveal"
            sizes="(max-width: 1650px) 90vw, 1470px"
            eager
          />
          <dl className="case-facts-list">
            {projectFacts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </section>

        <section className="section-inner case-section case-idea" aria-labelledby="case-idea">
          <CaseHeading id="case-idea">More than<br />a website.</CaseHeading>
          <div className="case-copy">
            <p>I wanted to apply what I’d learned building e-commerce sites to a brand of my own. Running Zellm gave me a chance to build the platform and use it every day as a merchant.</p>
            <p>That meant thinking beyond the storefront, from organizing products and tracking stock to fulfilling orders.</p>
            <blockquote>“I wanted to build something I would actually use as a business owner.”</blockquote>
          </div>
        </section>

        <section className="case-challenge" aria-labelledby="case-challenge">
          <div className="section-inner case-section case-split">
            <div className="case-copy">
              <CaseHeading id="case-challenge">One brand.<br />Two experiences.</CaseHeading>
              <p>Customers needed a simple way to browse and buy. I needed a way to manage products, collections, stock, and orders without editing the code for every update.</p>
            </div>
            <ol className="case-number-list">
              {challenges.map((item, index) => <li key={item}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item}</li>)}
            </ol>
          </div>
        </section>

        <section className="section-inner case-section case-design" aria-labelledby="case-design">
          <div className="case-split case-align-end">
            <CaseHeading id="case-design">Quiet luxury.<br />Thoughtful details.</CaseHeading>
            <div className="case-copy">
              <p>Contemporary jewelry and fashion brands shaped the art direction. Warm tones, editorial photography, and restrained motion leave room for the jewelry itself.</p>
            </div>
          </div>
          <div className="case-design-grid">
            <div className="case-palette">
              <h3>Zellm’s palette</h3>
              <ul role="list">
                {swatches.map(([name, color]) => (
                  <li key={name}><span aria-hidden="true" style={{ backgroundColor: color }} /><div>{name}<small>{color}</small></div></li>
                ))}
              </ul>
            </div>
            <div className={`case-design-system ${ruda.variable} ${dmSans.variable}`}>
              <h3>Storefront typography</h3>
              <dl><div><dt>Ruda</dt><dd>Headings</dd></div><div><dt>DM Sans</dt><dd>Body and interface</dd></div></dl>
              <CheckList items={principles} />
            </div>
          </div>
          <CaseImage capture={collection} className="case-window case-reveal" sizes="(max-width: 1650px) 90vw, 1480px" />
        </section>

        <section className="case-storefront" aria-labelledby="case-storefront">
          <div className="section-inner case-section">
            <div className="case-split case-align-end">
              <CaseHeading id="case-storefront">Designed<br />to discover.</CaseHeading>
              <div className="case-copy">
                <p>Shoppers can browse by collection, see product details and image galleries, and add an item without leaving the page. The bag persists as they browse, and checkout carries their items forward to order placement and confirmation.</p>
              </div>
            </div>
            <CaseImage capture={product} className="case-window case-reveal" sizes="(max-width: 1650px) 90vw, 1460px" />
            <div className="case-media-pair">
              <CaseImage capture={cart} className="case-window case-reveal" sizes="(max-width: 760px) 92vw, 46vw" />
              <CaseImage capture={checkout} className="case-window case-reveal" sizes="(max-width: 760px) 92vw, 46vw" />
            </div>
          </div>
        </section>

        <section className="case-dashboard" aria-labelledby="case-dashboard">
          <div className="section-inner case-section">
            <div className="case-split case-align-end">
              <div>
                <p className="sticker-label case-dashboard-label">Where the business runs</p>
                <CaseHeading id="case-dashboard">Behind the<br />storefront.</CaseHeading>
              </div>
              <div className="case-copy">
                <p>My work with Shopify informed the dashboard. I built one place to manage products, stock, and orders, with store data shared between the dashboard and storefront.</p>
              </div>
            </div>
            <CaseImage capture={overview} className="case-admin-overview case-reveal" sizes="(max-width: 1250px) 90vw, 1176px" />
            <div className="case-admin-layout">
              <ol className="case-capabilities">
                {capabilities.map(([title, copy], index) => (
                  <li key={title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{copy}</p></div></li>
                ))}
              </ol>
              <div className="case-admin-gallery">
                {adminCaptures.map((capture) => <CaseImage key={capture.src} capture={capture} className="case-reveal" sizes="(max-width: 760px) 92vw, 35vw" />)}
                <p className="case-redaction-note">Account details, order records, and business metrics are redacted in these captures.</p>
              </div>
            </div>
            <blockquote>“Building the dashboard made me think like a merchant, not just a developer.”</blockquote>
          </div>
        </section>

        <section className="section-inner case-section case-technology" aria-labelledby="case-technology">
          <div className="case-split case-align-end">
            <CaseHeading id="case-technology">Built from<br />the ground up.</CaseHeading>
            <div className="case-copy"><p>The storefront and dashboard share a data layer. I can update a product in the dashboard and the storefront reads that same record when shoppers browse.</p></div>
          </div>
          <figure className="case-architecture">
            <div><ShoppingBag aria-hidden="true" /><h3>Storefront</h3><p>Reads the catalog and sends new orders.</p></div>
            <ArrowRight className="case-flow-arrow" aria-hidden="true" />
            <div><Database aria-hidden="true" /><h3>Cloud Firestore</h3><p>Holds products, collections, and orders.</p></div>
            <ArrowLeft className="case-flow-arrow" aria-hidden="true" />
            <div><LayoutDashboard aria-hidden="true" /><h3>Admin dashboard</h3><p>Edits the catalog and tracks fulfillment.</p></div>
            <figcaption>Clerk signs administrators in. The application checks access before allowing administrative actions.</figcaption>
          </figure>
          <dl className="case-stack">
            {stack.map(([name, detail]) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}
          </dl>
        </section>

        <section className="case-mobile" aria-labelledby="case-mobile">
          <div className="section-inner case-section">
            <div className="case-split case-align-end">
              <CaseHeading id="case-mobile">Made for the<br />small screen.</CaseHeading>
              <div className="case-copy"><p>On mobile, shoppers can swipe through product galleries and add to the bag from a sticky control. Navigation, the bag, and checkout are adapted for touch.</p></div>
            </div>
            <div className="case-phone-row">
              {phoneCaptures.map((capture) => <CaseImage key={capture.src} capture={capture} className="case-phone case-reveal" sizes="(max-width: 510px) 28vw, (max-width: 1000px) 29vw, 290px" />)}
            </div>
          </div>
        </section>

        <section className="section-inner case-section case-split case-outcome" aria-labelledby="case-outcome">
          <div className="case-copy">
            <CaseHeading id="case-outcome">From an idea<br />to a working platform.</CaseHeading>
            <p>Zellm is live and still in its early stages. Launching it brought interface design, frontend and backend development, and the day-to-day work of running a store into one project.</p>
          </div>
          <CheckList items={deliverables} />
        </section>

        <section className="case-takeaway" aria-labelledby="case-takeaway">
          <div className="section-inner case-section">
            <h2 id="case-takeaway">What I learned.</h2>
            <blockquote>“I build websites with the person running the business in mind.”</blockquote>
            <p>When you run the store yourself, a confusing dashboard or an extra checkout step becomes your problem to solve. I bring that perspective to every e-commerce project I take on.</p>
          </div>
        </section>
        <nav className="section-inner case-next" aria-label="Next project">
          <Link href={`/projects#${mellome.id}-title`}>
            <div><span>Next project</span><strong>{mellome.title}</strong></div>
            <Image src={projectImagePath(mellome, "desktop")} alt="" width={2160} height={1500} sizes="(max-width: 760px) 35vw, 280px" />
            <ArrowRight size={30} aria-hidden="true" />
          </Link>
        </nav>
      </main>
      <Footer
        heading={<>Let’s build<br />your store next.</>}
        description="Whether you’re launching your first online store or improving an existing one, I’d love to help bring your ideas to life."
        website={{ href: zellm.url, label: "Visit Zellm" }}
      />
    </PortfolioShell>
  );
}
