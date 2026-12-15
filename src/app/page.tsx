import Reveal, { Lines } from "@/components/Reveal";
import HeroSlides from "@/components/HeroSlides";
import BookingBar from "@/components/BookingBar";
import RoomIndex from "@/components/RoomIndex";
import DiningAccordion from "@/components/DiningAccordion";
import FacilityWords from "@/components/FacilityWords";
import MomentsStrip from "@/components/MomentsStrip";
import Img from "@/components/Img";
import { ACTIVITIES, BALLROOM, CONTACT, PERKS, bookingUrl } from "@/data/site";

const HERO = ["resort-entrance", "pool-garden", "lumbung-suite", "pool-curve"];
const HERO_ALTS = [
  "The Ramayana entrance pavilions at dusk",
  "Sunbeds by the pool among tropical trees",
  "A four-poster suite in Balinese wood",
  "The curving pool and garden",
];

const MOMENTS = [
  { name: "fire-dance", alt: "A Balinese dance performance at night" },
  {
    name: "pool-aerial",
    alt: "The pool winding through the gardens, seen from above",
  },
  { name: "spa-massage", alt: "A massage at Ritual Spa" },
  { name: "gamelan", alt: "Gamelan musicians playing" },
  { name: "lumbung-night", alt: "A suite bedroom lit in the evening" },
  { name: "feast-platter", alt: "A Balinese feast platter" },
  { name: "singing-bowl", alt: "A singing bowl ritual" },
  { name: "couple-pavilion", alt: "A couple in the garden pavilion" },
  { name: "balcony-tea", alt: "Tea on a suite balcony" },
  { name: "offering", alt: "A Balinese offering of flowers" },
  { name: "bath-painting", alt: "A bathtub beneath a Balinese painting" },
  { name: "dance-lesson", alt: "A Balinese dance lesson" },
];

const HERO_STATS = [
  { n: 11, label: "Rooms & suites" },
  { n: 4, label: "Places to eat" },
  { n: 6, label: "Culture classes" },
];

const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

export default function Home() {
  return (
    <>
      {/* 1 · Hero: type column beside a quarter-circle photo, a gold sun rising behind its corner */}
      <Reveal
        id="top"
        className="frame bg-navy text-white"
        aria-labelledby="hero-title"
      >
        <div className="grid h-full lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="order-2 flex flex-col justify-center gap-6 p-[var(--pad)] lg:order-1 lg:gap-7">
            <h1 id="hero-title" className="h1">
              <Lines
                lines={["Balinese heritage,", "moments from", "*Kuta Beach*"]}
              />
            </h1>
            <dl
              data-reveal
              className="grid max-w-[480px] grid-cols-3 border-y border-white/15"
            >
              {HERO_STATS.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col-reverse gap-1.5 py-4 pr-3"
                >
                  <dt className="text-[14px] leading-tight text-white/75">
                    {s.label}
                  </dt>
                  <dd
                    data-count={s.n}
                    className="font-display text-[clamp(36px,3.2vw,52px)] leading-none text-gold tabular-nums"
                  >
                    {s.n}
                  </dd>
                </div>
              ))}
            </dl>
            <div data-reveal>
              <BookingBar />
            </div>
          </div>
          <div className="morph relative order-1 min-h-[56svh] overflow-hidden lg:order-2 lg:min-h-0">
            <span
              data-disc
              aria-hidden="true"
              className="absolute left-0 top-0 size-[calc(var(--corner)*0.78)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"
            />
            <div className="ph c-tl absolute inset-0 bg-navy-deep">
              <HeroSlides images={HERO} alts={HERO_ALTS} />
            </div>
          </div>
        </div>
      </Reveal>

      {/* 2 · Rooms: quarter-corner photo driven by a ruled two-column index */}
      <Reveal
        id="rooms"
        className="frame bg-ivory text-navy-deep"
        aria-labelledby="rooms-title"
      >
        <RoomIndex
          heading={
            <h2 id="rooms-title" className="h2">
              <Lines lines={["Rooms *& suites*"]} />
            </h2>
          }
        />
      </Reveal>

      {/* 3 · Dining: narrow title column, four photo columns that open one at a time */}
      <Reveal
        id="dining"
        className="frame bg-navy-deep text-white"
        aria-labelledby="dining-title"
      >
        <div className="grid h-full gap-8 p-[var(--pad)] lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-[var(--pad)]">
          <div className="flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-5">
              <h2 id="dining-title" className="h2">
                <Lines lines={["Eat", "*& drink*"]} />
              </h2>
              <p data-reveal className="lede text-white/75">
                Balinese breakfast at Gabah to cocktails at the Pool Bar.
              </p>
            </div>
            <dl data-reveal className="flex flex-col text-[15px]">
              <div className="flex justify-between gap-4 border-t border-white/15 py-2.5">
                <dt className="text-white/70">Room service</dt>
                <dd>24 hours</dd>
              </div>
              <div className="flex justify-between gap-4 border-y border-white/15 py-2.5">
                <dt className="text-white/70">Reservations</dt>
                <dd>
                  <a href={tel(CONTACT.phones[0])} className="hover:text-gold">
                    {CONTACT.phones[0]}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <DiningAccordion />
        </div>
      </Reveal>

      {/* 4 · Experiences: gold field, title column beside a week of round photo medallions */}
      <Reveal
        id="experiences"
        className="frame bg-gold text-navy-deep"
        aria-labelledby="exp-title"
      >
        <div className="grid h-full gap-10 p-[var(--pad)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[var(--pad)]">
          <div className="flex flex-col justify-center gap-10">
            <div className="flex flex-col gap-5">
              <h2 id="exp-title" className="h2">
                <Lines lines={["Balinese culture,", "every day"]} />
              </h2>
              <p data-reveal className="lede">
                A complimentary class each day, Monday to Saturday.
              </p>
            </div>
            <dl data-reveal className="flex flex-col">
              <div className="border-t border-navy-deep/30 py-3">
                <dt className="font-display text-[22px]">Ritual Spa</dt>
                <dd className="text-[15px]">
                  Balinese massage and foot reflexology.
                </dd>
              </div>
              <div className="border-t border-navy-deep/30 py-3">
                <dt className="font-display text-[22px]">Cooking class</dt>
                <dd className="text-[15px]">
                  Balinese favourites, cooked with our chefs.
                </dd>
              </div>
            </dl>
          </div>
          <ul className="grid min-h-0 grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-rows-2 lg:gap-y-5">
            {ACTIVITIES.map((a) => (
              <li
                key={a.day}
                data-reveal
                className="morph flex min-h-0 flex-col items-center gap-2 text-center"
              >
                <span className="font-display text-[19px] leading-none">
                  {a.day}
                </span>
                <span className="ph medal aspect-square w-full max-w-[220px] lg:min-h-0 lg:w-auto lg:max-w-full lg:flex-1">
                  <Img name={a.image} alt="" thumb />
                </span>
                <span className="text-[16px] leading-snug">{a.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* 5 · Moments: a curved, drifting strip of photos that can be dragged */}
      <Reveal
        id="gallery"
        className="frame bg-navy-deep text-white"
        aria-labelledby="gallery-title"
      >
        <div className="flex h-full flex-col gap-6 py-[var(--pad)]">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 px-[var(--pad)]">
            <h2 id="gallery-title" className="h2">
              <Lines lines={["Moments *at Ramayana*"]} />
            </h2>
            <p data-reveal className="text-[15px] text-white/70">
              Drag to look around
            </p>
          </div>
          <MomentsStrip photos={MOMENTS} />
        </div>
      </Reveal>

      {/* 6 · Facilities: giant words as the menu, a triptych underneath */}
      <Reveal
        id="facilities"
        className="frame bg-ivory text-navy-deep"
        aria-labelledby="fac-title"
      >
        <FacilityWords
          heading={
            <h2 id="fac-title" className="h2">
              <Lines lines={["Facilities"]} />
            </h2>
          }
        />
      </Reveal>

      {/* 7 · Meetings: wide ballroom band over a row of gold capacity numerals */}
      <Reveal
        id="meetings"
        className="frame bg-navy text-white"
        aria-labelledby="meet-title"
      >
        <div className="flex h-full flex-col">
          <div className="morph flex min-h-0 flex-1">
            <div
              data-unveil="100% 100%"
              className="ph c-br min-h-[240px] flex-1"
            >
              <Img
                name="ballroom-1"
                alt="The Laksmana Ballroom set for a conference"
                parallax
              />
            </div>
          </div>
          <div className="grid items-end gap-8 p-[var(--pad)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="flex flex-col gap-3">
              <h2 id="meet-title" className="h2">
                <Lines lines={["Laksmana *Ballroom*"]} />
              </h2>
              <p data-reveal className="lede text-white/80">
                {BALLROOM.size} under a {BALLROOM.height} Balinese roof, with
                sound, projector and Wi-Fi.
              </p>
              <a
                data-reveal
                href={`mailto:${CONTACT.email}?subject=Event%20enquiry`}
                className="cta self-start text-gold"
              >
                Plan an event
              </a>
            </div>
            <dl
              data-reveal
              className="grid grid-cols-3 gap-y-5 sm:grid-cols-6"
              aria-label="Guests by room layout"
            >
              {BALLROOM.capacity.map((c) => (
                <div
                  key={c.style}
                  className="flex flex-col-reverse gap-1 border-l border-white/20 pl-3"
                >
                  <dt className="text-[14px] text-white/75">{c.style}</dt>
                  <dd
                    data-count={c.pax}
                    className="font-display text-[clamp(34px,3.4vw,56px)] leading-none text-gold tabular-nums"
                  >
                    {c.pax}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>

      {/* 8 · Offers: featured deal with a gold code disc, a capsule photo, a ruled list of perks */}
      <Reveal
        id="offers"
        className="frame bg-sand text-navy-deep"
        aria-labelledby="offers-title"
      >
        <div className="grid h-full gap-10 p-[var(--pad)] lg:grid-cols-[minmax(0,4fr)_minmax(0,3.5fr)_minmax(0,4.5fr)] lg:gap-[var(--pad)]">
          <div className="flex flex-col justify-center gap-5">
            <h2 id="offers-title" className="h2">
              <Lines lines={["Offers"]} />
            </h2>
            <h3 data-reveal className="h3">
              Early Year Deals 2027
            </h3>
            <p data-reveal className="lede">
              Direct rates from IDR 1.1 million. Book by 28 February, stay until
              30 June 2027.
            </p>
            <ul data-reveal className="flex flex-col text-[16px]">
              {[
                "Daily breakfast",
                "Afternoon tea in selected rooms",
                "Poolside pizza for suite guests",
              ].map((x) => (
                <li
                  key={x}
                  className="flex items-center gap-3 border-t border-navy-deep/20 py-2 last:border-b"
                >
                  <span aria-hidden="true" className="dot" />
                  {x}
                </li>
              ))}
            </ul>
            <div data-reveal className="flex flex-wrap items-center gap-5">
              <span
                data-disc
                className="flex size-[108px] shrink-0 flex-col items-center justify-center rounded-full bg-gold text-center"
              >
                <span className="text-[13px] leading-none">Code</span>
                <span
                  className="mt-1 font-display text-[19px] leading-none"
                  translate="no"
                >
                  EYD2027
                </span>
              </span>
              <a
                href={bookingUrl({ promo: "EYD2027" })}
                target="_blank"
                rel="noopener"
                className="btn btn-navy"
              >
                Book with this code
              </a>
            </div>
          </div>
          <div className="morph hidden min-h-0 lg:flex">
            <div data-unveil="50% 50%" className="ph medal flex-1">
              <Img
                name="offer-kuta-stay"
                alt="Guests strolling through the resort gardens"
              />
            </div>
          </div>
          <ul
            data-reveal
            className="flex flex-col justify-center"
            aria-label="Partner perks"
          >
            {PERKS.map((p) => (
              <li
                key={p.name}
                className="flex min-h-[52px] items-center justify-between gap-6 border-b border-navy-deep/20 first:border-t lg:min-h-[clamp(52px,8svh,76px)]"
              >
                <span className="text-[16px] lg:text-[17px]">{p.name}</span>
                <span className="shrink-0 font-display text-[20px] lg:text-[clamp(20px,1.7vw,26px)]">
                  {p.perk}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* 9 · Contact: details and actions beside a quarter-corner map; fills the screen with the footer */}
      <Reveal
        id="contact"
        className="frame-last bg-navy-deep text-white"
        aria-labelledby="contact-title"
      >
        <div className="grid h-full lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col justify-center gap-5 p-[var(--pad)]">
            <h2 id="contact-title" className="h2">
              <Lines lines={["Visit us *in Kuta*"]} />
            </h2>
            <address data-reveal className="lede not-italic text-white/80">
              {CONTACT.address}
            </address>
            <dl
              data-reveal
              className="grid grid-cols-[auto_minmax(0,1fr)] text-[16px]"
            >
              <dt className="border-t border-white/15 py-2 pr-6 text-white/70">
                Phone
              </dt>
              <dd className="border-t border-white/15 py-2">
                <a href={tel(CONTACT.phones[0])} className="hover:text-gold">
                  {CONTACT.phones[0]}
                </a>
              </dd>
              <dt className="border-t border-white/15 py-2 pr-6 text-white/70">
                WhatsApp
              </dt>
              <dd className="border-t border-white/15 py-2">
                <a
                  href={CONTACT.whatsapp.href}
                  target="_blank"
                  rel="noopener"
                  className="hover:text-gold"
                >
                  {CONTACT.whatsapp.label}
                </a>
              </dd>
              <dt className="border-y border-white/15 py-2 pr-6 text-white/70">
                Email
              </dt>
              <dd className="border-y border-white/15 py-2 break-words">
                <a href={`mailto:${CONTACT.email}`} className="hover:text-gold">
                  {CONTACT.email}
                </a>
              </dd>
            </dl>
            <div data-reveal className="flex flex-wrap gap-3">
              <a
                href={bookingUrl()}
                target="_blank"
                rel="noopener"
                className="btn btn-gold"
              >
                Book now
              </a>
              <a
                href={CONTACT.whatsapp.href}
                target="_blank"
                rel="noopener"
                className="btn btn-line-light"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="morph min-h-[320px] lg:min-h-0">
            <div className="c-tr relative h-full min-h-[320px] overflow-hidden bg-navy lg:min-h-0">
              <iframe
                title="Map: Ramayana Suites & Resort, Jl. Bakung Sari, Kuta"
                src={CONTACT.map}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="c-tr absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </>
  );
}
