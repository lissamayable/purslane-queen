import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://purslanequeen.com";

export const metadata: Metadata = {
  title: "About — Purslane Queen",
  description: "About Purslane Queen, a flower garden journal.",
  alternates: {
    canonical: `${baseUrl}/about`,
  },
  openGraph: {
    title: "About — Purslane Queen",
    description: "About Purslane Queen, a flower garden journal.",
    type: "website",
    url: "/about",
    siteName: "Purslane Queen",
  },
  twitter: {
    card: "summary_large_image",
    title: "About — Purslane Queen",
    description: "About Purslane Queen, a flower garden journal.",
  },
};

// About photo. Put a file in /public/images (e.g. "/images/about.jpg") and set it here.
// Leave empty to hide the photo.
const portraitImage = "";

// EDIT THESE: each string is one paragraph.
const biographyParagraphs = [
  `Welcome to Purslane Queen, a garden journal.`,
  `This is where I keep track of what is blooming, what I am planting, and what I am learning in the garden.`,
];

const gardenParagraphs = [
  `Write a little about how your love of gardening started.`,
  `Tell people which flowers you can't live without.`,
];

// EDIT THESE: favorite flowers list.
const favoriteFlowers = [
  "Purslane",
  "Zinnias",
  "Dahlias",
  "Sunflowers",
];

// EDIT THESE: things growing this season.
const growingNow = [
  "Add what is growing this season",
];

export default async function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Portrait + Introduction */}
        {portraitImage && (
          <section className="py-16 md:py-24">
            <div className="grid gap-x-12 gap-y-10 md:grid-cols-[280px_1fr]">
              <div className="overflow-hidden rounded-[12px] border border-border">
                <img
                  src={portraitImage}
                  alt="The gardener"
                  width={560}
                  height={700}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </section>
        )}

        {/* About */}
        <section className="py-12 md:py-20">
          <SectionHeading title="About" />
          <div className="mt-8 max-w-[750px]">
            {biographyParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`font-montserrat text-[15px] leading-relaxed tracking-wide text-muted ${
                  index < biographyParagraphs.length - 1 ? "mb-6" : ""
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* The Garden */}
        <section className="py-12 md:py-20">
          <SectionHeading title="The Garden" />
          <div className="mt-8 max-w-[750px]">
            {gardenParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`font-montserrat text-[15px] leading-relaxed tracking-wide text-muted ${
                  index < gardenParagraphs.length - 1 ? "mb-6" : ""
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Flowers */}
        <section className="py-12 md:py-20">
          <SectionHeading title="Flowers" subtitle="Favorites and what is growing now" />

          <div className="mt-8 grid gap-x-12 gap-y-16 md:grid-cols-2">
            <div>
              <h3 className="font-cormorant text-2xl font-normal tracking-wide text-foreground md:text-3xl">
                Favorites
              </h3>
              <ul className="mt-6 border-t border-border pt-6">
                {favoriteFlowers.map((flower, index) => (
                  <li key={index} className="py-2.5 font-montserrat text-[15px] tracking-wide text-muted">
                    {flower}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-cormorant text-2xl font-normal tracking-wide text-foreground md:text-3xl">
                Growing Now
              </h3>
              <ul className="mt-6 border-t border-border pt-6">
                {growingNow.map((item, index) => (
                  <li key={index} className="py-2.5 font-montserrat text-[15px] tracking-wide text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Back to home */}
        <section className="border-t border-border py-12 text-center">
          <p className="font-cormorant text-xl tracking-wide text-muted md:text-2xl">
            Thank you for stopping by.
          </p>
          <Link
            href="/"
            className="mt-4 inline-block font-montserrat text-sm tracking-wide text-muted underline decoration-border underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
          >
            Back to home &rarr;
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
