"use client";

import { useEffect, useRef, useState } from "react";
import { bookingUrl } from "@/data/site";

/** Local calendar date as YYYY-MM-DD (toISOString would give the UTC date). */
function iso(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Check-in / check-out / promo in one rounded ivory card, handed to the resort's booking engine. */
export default function BookingBar({ className = "" }: { className?: string }) {
  const inRef = useRef<HTMLInputElement>(null);
  const outRef = useRef<HTMLInputElement>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [promo, setPromo] = useState("");

  // Earliest selectable date is set on the client (today's date must not be baked into the prerender).
  useEffect(() => {
    const today = iso(new Date());
    if (inRef.current) inRef.current.min = today;
    if (outRef.current) outRef.current.min = checkIn || today;
  }, [checkIn]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(bookingUrl({ checkIn, checkOut, promo }), "_blank", "noopener");
  };

  const field = "flex min-h-[60px] flex-col justify-center px-5";
  const label = "text-[14px] text-muted";
  const input = "w-full bg-transparent text-[17px] text-navy-deep outline-none placeholder:text-navy/60";

  return (
    <form
      onSubmit={submit}
      className={`grid grid-cols-2 overflow-hidden rounded-[30px] bg-ivory text-navy-deep ${className}`}
      aria-label="Check rates and availability"
    >
      <label className={`${field} border-b border-navy/10`}>
        <span className={label}>Check-in</span>
        <input ref={inRef} type="date" name="checkIn" autoComplete="off" className={input} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
      </label>
      <label className={`${field} border-b border-l border-navy/10`}>
        <span className={label}>Check-out</span>
        <input ref={outRef} type="date" name="checkOut" autoComplete="off" className={input} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
      </label>
      <label className={field}>
        <span className={label}>Promo code</span>
        <input
          type="text"
          name="promoCode"
          autoComplete="off"
          spellCheck={false}
          autoCapitalize="characters"
          translate="no"
          className={input}
          placeholder="e.g. EYD2027…"
          value={promo}
          onChange={(e) => setPromo(e.target.value)}
        />
      </label>
      <div className="flex items-center p-2">
        <button type="submit" className="btn btn-gold w-full min-h-[48px]">
          Check rates
        </button>
      </div>
    </form>
  );
}
