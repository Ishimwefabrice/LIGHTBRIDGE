import Image from "next/image";
import { JoinForm } from "@/components/JoinForm";
import { SiteHeader } from "@/components/SiteHeader";

const plan = [
  {
    step: "01",
    title: "Build the bridge",
    text: "Share the LIGHTBRIDGE mission clearly so people in Kigali and beyond understand how to give help and how to receive support with dignity.",
  },
  {
    step: "02",
    title: "Gather people",
    text: "Welcome volunteers, partners, and supporters. Collect skills, time, and resources into one organized community of care.",
  },
  {
    step: "03",
    title: "Serve with clarity",
    text: "Match real needs with real help. Start with practical community support and grow into structured programs over time.",
  },
  {
    step: "04",
    title: "Grow with trust",
    text: "Report progress openly, protect people’s dignity, and use technology to keep LIGHTBRIDGE honest, simple, and useful.",
  },
];

const helpWays = [
  {
    title: "Volunteer",
    text: "Give your time — outreach, organization, events, mentoring, or field support.",
  },
  {
    title: "Partner",
    text: "Join as a school, church, NGO, business, or community group to amplify impact.",
  },
  {
    title: "Support",
    text: "Support with resources, tools, sponsorship, or donations as programs grow.",
  },
  {
    title: "Share skills",
    text: "Offer skills in tech, design, health, education, logistics, or communication.",
  },
];

const realPhotos = [
  {
    src: "/photos/rwanda-community-1.jpg",
    alt: "Volunteers packing donations together",
    label: "Community help",
  },
  {
    src: "/photos/hands-support-6.jpg",
    alt: "Volunteers sorting donations for people in need",
    label: "Hands that serve",
  },
  {
    src: "/photos/community-care-5.jpg",
    alt: "Volunteers serving food and supporting community",
    label: "Care in action",
  },
  {
    src: "/photos/kigali-city-4.jpg",
    alt: "Kigali Rwanda city landscape",
    label: "Kigali, Rwanda",
  },
  {
    src: "/photos/rwanda-kids-3.jpg",
    alt: "Children smiling outdoors",
    label: "Hope for the next generation",
  },
  {
    src: "/photos/rwanda-market-7.jpg",
    alt: "Everyday community life",
    label: "Our communities",
  },
];

export default function Home() {
  return (
    <main className="lb-frame overflow-x-hidden">
      <SiteHeader />

      {/* HERO — real photo background */}
      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/photos/kigali-city-4.jpg"
            alt="Kigali, Rwanda"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(6,40,50,0.88)_0%,rgba(6,40,50,0.55)_48%,rgba(6,40,50,0.28)_100%)]" />
        </div>

        <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-end gap-10 px-5 pb-16 pt-36 md:grid-cols-[1.05fr_0.95fr] md:items-end md:px-10 md:pb-24">
          <div>
            <p className="anim-rise text-xs font-semibold tracking-[0.34em] text-[var(--gold-soft)]">
              CHARITY FOUNDATION · KIGALI, RWANDA
            </p>
            <h1 className="anim-rise-delay display mt-5 max-w-3xl text-[clamp(3.4rem,10vw,7.4rem)] text-[#f7f2e9]">
              LIGHT
              <span className="text-[var(--gold-soft)]">BRIDGE</span>
            </h1>
            <p className="anim-rise-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-[#f7f2e9]/88 md:text-xl">
              A bridge of light connecting people who can help with people who
              need hope, dignity, and practical support.
            </p>
            <div className="anim-rise-delay-2 mt-9 flex flex-wrap gap-3">
              <a href="#join" className="btn btn-primary">
                Join / Volunteer
              </a>
              <a
                href="#impact"
                className="btn border border-white/35 bg-white/10 text-[#f7f2e9] hover:bg-white/18"
              >
                See real stories in photos
              </a>
            </div>
          </div>

          <div className="anim-drift relative mx-auto w-full max-w-md overflow-hidden rounded-[1.4rem] shadow-[0_30px_80px_rgba(0,0,0,0.35)] ring-1 ring-white/20">
            <Image
              src="/photos/rwanda-community-1.jpg"
              alt="People helping through community volunteering"
              width={900}
              height={1100}
              className="h-[min(58vh,520px)] w-full object-cover"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
              <p className="text-xs tracking-[0.22em] text-[var(--gold-soft)]">
                REAL PHOTO
              </p>
              <p className="mt-1 text-sm text-white/95">
                Volunteers working together to help others
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section id="mission" className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-[var(--gold)]">
              THE MEANING
            </p>
            <h2 className="display mt-4 text-[clamp(2.4rem,6vw,4.6rem)] text-[var(--teal)]">
              Why LIGHTBRIDGE exists
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-[var(--teal)]/85">
            <p>
              LIGHTBRIDGE is built on a simple truth: help becomes powerful when
              it connects people. We are a bridge between those who can give and
              those who need hope.
            </p>
            <p>
              Founded by <strong>Ishimwe Fabrice</strong>, LIGHTBRIDGE starts in
              Kigali with a clear promise — organize charity with clarity,
              dignity, and community trust.
            </p>
          </div>
        </div>
      </section>

      {/* REAL PHOTOS */}
      <section id="impact" className="section-pad">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold tracking-[0.3em] text-[var(--gold)]">
            REAL IMAGES · NOT AI
          </p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.4rem,6vw,4.6rem)] text-[var(--teal)]">
            Rwanda, community, and helping hands
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-[var(--teal)]/80">
            These are real photographs — community care, volunteering, and
            Kigali — used to show the heart of LIGHTBRIDGE.
          </p>

          <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {realPhotos.map((photo) => (
              <figure key={photo.src} className="mb-5 break-inside-avoid">
                <div className="overflow-hidden rounded-[1rem] ring-1 ring-[rgba(10,61,74,0.1)]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={900}
                    height={700}
                    className="h-auto w-full object-cover transition duration-500 hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="mt-2 text-sm tracking-wide text-[var(--teal)]/70">
                  {photo.label}
                </figcaption>
              </figure>
            ))}
          </div>
          </div>
      </section>

      <div className="hairline mx-auto max-w-5xl" />

      {/* PLAN */}
      <section id="plan" className="section-pad">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold tracking-[0.3em] text-[var(--gold)]">
            THE PLAN
          </p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.4rem,6vw,4.8rem)] text-[var(--teal)]">
            How we will grow LIGHTBRIDGE
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-[var(--teal)]/80">
            This is the foundation roadmap — clear steps from vision to action.
          </p>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {plan.map((item) => (
              <article
                key={item.step}
                className="border-t border-[rgba(10,61,74,0.15)] pt-6"
              >
                <div className="text-sm font-semibold tracking-[0.22em] text-[var(--gold)]">
                  {item.step}
                </div>
                <h3 className="display mt-3 text-3xl text-[var(--teal)] md:text-4xl">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--teal)]/80 md:text-lg">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HELP */}
      <section id="help" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/photos/hands-support-6.jpg"
            alt="Volunteers helping"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(6,40,50,0.92),rgba(10,61,74,0.86)_55%,rgba(15,91,109,0.8))]" />
        </div>
        <div className="section-pad relative">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-semibold tracking-[0.3em] text-[var(--gold-soft)]">
              WAYS TO HELP
            </p>
            <h2 className="display mt-4 max-w-3xl text-[clamp(2.4rem,6vw,4.8rem)] text-[#f7f2e9]">
              People. Partners. Support.
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {helpWays.map((way) => (
                <div key={way.title} className="border-t border-white/20 pt-5">
                  <h3 className="text-xl font-semibold tracking-wide text-[var(--gold-soft)]">
                    {way.title}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-[#f7f2e9]/85">
                    {way.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* JOIN */}
      <section id="join" className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-[var(--gold)]">
              JOIN LIGHTBRIDGE
            </p>
            <h2 className="display mt-4 text-[clamp(2.4rem,6vw,4.6rem)] text-[var(--teal)]">
              Write to us. Be part of the bridge.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--teal)]/80">
              Volunteers, partners, and supporters are welcome. Send your
              details and how you want to help. We will follow up with next
              steps.
            </p>
            <div className="mt-8 space-y-3 text-sm text-[var(--teal)]/75">
              <p>
                Founder: <strong>Ishimwe Fabrice</strong>
              </p>
              <p>Based in Kigali, Rwanda</p>
              <p>
                Prefer WhatsApp later? Add your phone in the form and mention it
                in your message.
              </p>
            </div>
          </div>

          <div className="rounded-[1.2rem] bg-white/55 p-6 shadow-[0_20px_60px_rgba(10,61,74,0.08)] ring-1 ring-[rgba(10,61,74,0.08)] md:p-8">
            <JoinForm />
          </div>
        </div>
      </section>

      <footer className="border-t border-[rgba(10,61,74,0.12)] px-5 py-10 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold tracking-[0.28em] text-[var(--teal)]">
              LIGHTBRIDGE
            </div>
            <p className="mt-2 text-sm text-[var(--teal)]/70">
              A bridge of light. Built with gratitude and service.
            </p>
          </div>
          <p className="text-sm text-[var(--teal)]/60">
            © 2026 LIGHTBRIDGE Charity Foundation
          </p>
        </div>
      </footer>
    </main>
  );
}
