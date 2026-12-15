import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { VesselNetworkVisual } from "@/components/OrganVisuals";
import { Link } from "wouter";
import { asset } from "@/lib/media";

const ROUTES = [
  {
    id: "01",
    name: "Local Business Delivery",
    signal: "CLIENTS",
    copy: "The documented launch model centers affordable, flexible last-mile and regional delivery for local micro-businesses, minority-owned businesses, and e-commerce sellers that may not fit large-carrier economics.",
  },
  {
    id: "02",
    name: "Subscription Logistics",
    signal: "REPEAT",
    copy: "The business plan proposes recurring delivery subscriptions so regular clients can access a predictable number of deliveries at a more stable cost.",
  },
  {
    id: "03",
    name: "Route Optimization",
    signal: "EFFICIENCY",
    copy: "Route-planning software, lower-idle driving, and fuel-conscious operations are part of the documented operating model for reducing mileage, cost, and avoidable emissions.",
  },
  {
    id: "04",
    name: "Fleet Transition",
    signal: "EV PATH",
    copy: "The plan starts with a small fuel-efficient box-truck fleet and proposes adding an electric truck as the company scales, rather than presenting a fully electric fleet as current fact.",
  },
] as const;

function MobilityField({ active }: { active: number }) {
  return (
    <div
      className="relative aspect-[16/11] overflow-hidden border bg-[#03080d]"
      style={{ borderColor: "#1f66ad" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_28%,rgba(31,102,173,.18),transparent_27%),linear-gradient(180deg,rgba(6,17,29,.15),rgba(6,17,29,.88))]" />
      {[18, 36, 54, 72].map((top, i) => (
        <motion.div
          key={top}
          className="absolute left-[9%] right-[9%] h-px bg-gradient-to-r from-transparent via-[#7bc4ff]/45 to-transparent"
          style={{ top: `${top}%`, rotate: `${i % 2 ? -4 : 5}deg` }}
          animate={{
            opacity: i === active ? [0.35, 0.9, 0.35] : 0.17,
            scaleX: i === active ? [0.72, 1, 0.82] : 0.78,
          }}
          transition={{ duration: 3.8, repeat: Infinity }}
        />
      ))}
      {Array.from({ length: 11 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-2 w-2 rounded-full border border-[#d8aa43]/60 bg-[#08111a]"
          style={{
            left: `${10 + ((i * 8) % 78)}%`,
            top: `${20 + ((i * 17) % 60)}%`,
          }}
          animate={{
            boxShadow: [
              "0 0 0 rgba(216,170,67,0)",
              "0 0 18px rgba(216,170,67,.35)",
              "0 0 0 rgba(216,170,67,0)",
            ],
          }}
          transition={{
            duration: 3 + (i % 4),
            repeat: Infinity,
            delay: i * 0.12,
          }}
        />
      ))}
      <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-white/28">
        <span>proposed launch model</span>
        <span>clients · routes · fleet</span>
      </div>
    </div>
  );
}

export default function MelaNation() {
  const [active, setActive] = useState(0);
  return (
    <div className="min-h-screen bg-[#04080d] text-[#f4f0e6]">
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#04080d] lg:grid">
        <div className="relative z-10 mx-auto flex max-w-[1500px] items-center px-6 py-14 lg:col-start-1 lg:row-start-1 lg:w-full lg:px-14 lg:pb-24 lg:pt-32">
          <div className="max-w-[600px] lg:max-w-[40%]">
            <p className="mb-6 text-[10px] uppercase tracking-[.32em] text-[#7bc4ff]">
              04 · Vessels · Mobility Sovereignty
            </p>
            <h1 className="mb-5 text-[clamp(3.5rem,6.6vw,7rem)] leading-[.94] tracking-[-.045em]" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
              Mela <span className="text-[#7bc4ff]">Nation.</span>
            </h1>
            <p className="mb-7 text-[clamp(1.6rem,2.7vw,2.65rem)] leading-[1.12]" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
              The architecture of movement.
            </p>
            <p className="max-w-[480px] border-l border-[#7bc4ff]/50 pl-5 text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.65] text-white/85">
              An early-development North Carolina logistics concept built around last-mile and regional delivery, flexible service for underserved small businesses, route discipline, and a gradual lower-emission fleet strategy. No current operations are represented.
            </p>
            <div className="mt-7 flex flex-wrap gap-2 text-[10px] uppercase tracking-[.13em] text-white/80">
              {["Last-mile", "Regional", "Subscription", "EV path"].map(label => <span key={label} className="border border-white/15 px-4 py-2">{label}</span>)}
            </div>
          </div>
        </div>
        <figure data-mela-nation-mobility-concept="true" className="relative lg:col-start-1 lg:row-start-1 lg:self-start">
          <img
            src={asset("/media/cinematic/mela-nation-movement-r19.webp")}
            alt="Imagined delivery professional beside a box truck at a small brick logistics facility at dawn"
            width={1672}
            height={941}
            fetchPriority="high"
            decoding="async"
            className="block h-auto w-full"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block" style={{ background: "linear-gradient(90deg, #04080d 0%, rgba(4,8,13,.94) 20%, rgba(4,8,13,.78) 34%, rgba(4,8,13,.24) 51%, transparent 68%)" }} />
          <figcaption className="border-t border-white/15 bg-[#04080d] px-6 py-4 text-xs leading-6 text-white/80 lg:absolute lg:z-20 lg:left-14 lg:top-6 lg:max-w-[33rem] lg:w-fit lg:border lg:border-white/20 lg:bg-[#04080d]/95 lg:px-5 lg:py-2">
            AI-generated logistics concept · Not evidence of actual employees, facilities or operating fleet.
          </figcaption>
        </figure>
      </section>

      <section className="border-b border-white/10 py-28">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-14">
          <div className="mb-14 grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
            <div>
              <p className="mb-4 text-[10px] uppercase tracking-[.3em] text-[#d8aa43]">
                Documented launch plan
              </p>
              <h2
                className="text-[clamp(2.6rem,5vw,5rem)] leading-[.95]"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                Start practical. Scale with discipline.
              </h2>
            </div>
            <p className="max-w-[690px] text-lg leading-8 text-white/48 lg:justify-self-end">
              The supplied plan describes a small launch fleet, local and
              regional delivery, route optimization, subscription services, and
              a staged transition toward electric vehicles. The page keeps that
              near-term operating model distinct from TRAI’s larger future-city
              vision.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
            <div className="space-y-2">
              {ROUTES.map((route, i) => (
                <button
                  key={route.id}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className={`w-full border px-5 py-5 text-left transition ${active === i ? "border-[#7bc4ff]/45 bg-[#7bc4ff]/[.06]" : "border-white/10 hover:border-white/20"}`}
                >
                  <div className="flex items-center justify-between text-[9px] uppercase tracking-[.2em] text-white/30">
                    <span>{route.id}</span>
                    <span>{route.signal}</span>
                  </div>
                  <div
                    className="mt-2 text-2xl"
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                  >
                    {route.name}
                  </div>
                </button>
              ))}
            </div>
            <div className="border border-[#7bc4ff]/15 bg-[#06111d]/60 p-8 md:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <p className="mb-4 text-[10px] uppercase tracking-[.25em] text-[#7bc4ff]">
                    {ROUTES[active].signal}
                  </p>
                  <h3
                    className="mb-6 text-[clamp(2.5rem,4vw,4.5rem)] leading-[.95]"
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                  >
                    {ROUTES[active].name}
                  </h3>
                  <p className="max-w-[700px] text-lg leading-8 text-white/55">
                    {ROUTES[active].copy}
                  </p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-8"><MobilityField active={active} /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#03070b] py-24">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-6 lg:grid-cols-[.72fr_1.28fr] lg:px-14">
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[.28em] text-[#d8aa43]">
              Source reconciliation
            </p>
            <h2
              className="text-[clamp(2.5rem,4vw,4.3rem)] leading-[.94]"
              style={{ fontFamily: '"Cormorant Garamond",serif' }}
            >
              Evidence before polish.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l border-[#7bc4ff]/30 pl-6">
              <p className="text-[9px] uppercase tracking-[.22em] text-[#7bc4ff]">
                Launch geography
              </p>
              <p className="mt-3 text-base leading-7 text-white/48">
                The supplied plan lists Concord on its cover but describes the
                company as based in Charlotte in the executive summary. This
                site therefore does not assert a finalized headquarters until
                that source conflict is resolved.
              </p>
            </div>
            <div className="border-l border-[#d8aa43]/30 pl-6">
              <p className="text-[9px] uppercase tracking-[.22em] text-[#d8aa43]">
                Business status
              </p>
              <p className="mt-3 text-base leading-7 text-white/48">
                The plan sets forward-looking fleet, revenue, hiring, and
                expansion objectives. They are treated as targets and design
                inputs—not completed operating milestones.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#06111d] py-28">
        <div className="absolute inset-0 opacity-38">
          <VesselNetworkVisual />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#06111d_0%,rgba(6,17,29,.94)_52%,rgba(6,17,29,.7)_100%)]" />
        <div className="relative z-10 mx-auto max-w-[1500px] px-6 lg:px-14">
          <div className="max-w-[800px]">
            <p className="mb-4 text-[10px] uppercase tracking-[.3em] text-[#d8aa43]">
              Future organism interface
            </p>
            <h2
              className="mb-7 text-[clamp(3rem,6vw,6rem)] leading-[.88]"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              The vessels can scale beyond the first fleet.
            </h2>
            <p className="mb-8 text-lg leading-8 text-white/52">
              Within TRAI, Mela Nation can conceptually extend into TechBridge
              partner movement, MeLaNiNa fulfillment, True Mélange distribution,
              and future Nu Ta Meri circulation. That integration is a
              systems-design direction, not a claim that those routes or city
              services operate today.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/nu-ta-meri"
                className="border border-[#d8aa43] bg-[#d8aa43] px-7 py-3 text-[10px] font-bold uppercase tracking-[.18em] text-black"
              >
                See future city interface
              </Link>
              <a
                href="mailto:aitconsult22@gmail.com?subject=Mela%20Nation%20Partnership"
                className="border border-white/15 px-7 py-3 text-[10px] uppercase tracking-[.18em] text-white/60"
              >
                Partnership inquiry
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
