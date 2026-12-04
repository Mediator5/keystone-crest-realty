"use client";

import { useMemo, useState } from "react";
import { formatPrice } from "@/lib/properties";

export default function MortgageCalculator({ price }: { price: number }) {
  const [down, setDown] = useState(25);
  const [rate, setRate] = useState(6.25);
  const [years, setYears] = useState(30);

  const { monthly, loan } = useMemo(() => {
    const loan = price * (1 - down / 100);
    const r = rate / 100 / 12;
    const n = years * 12;
    const monthly = r === 0 ? loan / n : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return { monthly, loan };
  }, [price, down, rate, years]);

  const range = "w-full accent-[#C6A15B]";

  return (
    <div className="rounded-[24px] border border-ink/10 bg-white p-7 md:p-9">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-gold-deep">Estimate</p>
          <h3 className="mt-3 font-display text-3xl">Monthly payment</h3>
        </div>
        <p className="font-display text-5xl text-ink">
          {formatPrice(Math.round(monthly))}
          <span className="text-lg text-mist">/mo</span>
        </p>
      </div>
      <div className="mt-8 grid gap-7 md:grid-cols-3">
        <label className="block text-sm">
          <span className="flex justify-between font-semibold">Down payment <span className="text-gold-deep">{down}%</span></span>
          <input type="range" min={10} max={70} step={5} value={down} onChange={(e) => setDown(Number(e.target.value))} className={`${range} mt-3`} />
          <span className="text-xs text-mist">{formatPrice(price * (down / 100))}</span>
        </label>
        <label className="block text-sm">
          <span className="flex justify-between font-semibold">Interest rate <span className="text-gold-deep">{rate.toFixed(2)}%</span></span>
          <input type="range" min={3} max={9} step={0.125} value={rate} onChange={(e) => setRate(Number(e.target.value))} className={`${range} mt-3`} />
          <span className="text-xs text-mist">Jumbo fixed-rate estimate</span>
        </label>
        <label className="block text-sm">
          <span className="flex justify-between font-semibold">Term <span className="text-gold-deep">{years} yrs</span></span>
          <input type="range" min={10} max={30} step={5} value={years} onChange={(e) => setYears(Number(e.target.value))} className={`${range} mt-3`} />
          <span className="text-xs text-mist">Loan amount {formatPrice(Math.round(loan))}</span>
        </label>
      </div>
      <p className="mt-6 text-xs text-mist">Principal and interest only. Taxes, insurance and HOA dues not included. Ask us for an introduction to a private-banking lender.</p>
    </div>
  );
}
