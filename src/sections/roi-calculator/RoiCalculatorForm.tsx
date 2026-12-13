"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { CountUpNumber } from "./CountUpNumber";
import { RangeSlider } from "./RangeSlider";
import { StatCard } from "./StatCard";
import {
  calculateAnnualRecovery,
  calculateMonthlyLeadsRecovered,
} from "./calculate-annual-recovery";
import type { roiCalculatorContent } from "./roi-calculator.content";
import type { SliderDefinition, SliderValues } from "./roi-calculator.types";

type RoiContent = typeof roiCalculatorContent;

interface RoiCalculatorFormProps {
  readonly stats: RoiContent["stats"];
  readonly slidersTitle: string;
  readonly sliders: readonly SliderDefinition[];
  readonly note: string;
  readonly cta: RoiContent["cta"];
}

function defaultValues(sliders: readonly SliderDefinition[]): SliderValues {
  return Object.fromEntries(
    sliders.map((s) => [s.id, s.defaultValue]),
  ) as SliderValues;
}

/** Three stat cards driven by one set of sliders, then the note and the demo CTA. */
export function RoiCalculatorForm({
  stats,
  slidersTitle,
  sliders,
  note,
  cta,
}: RoiCalculatorFormProps) {
  const [values, setValues] = useState<SliderValues>(() =>
    defaultValues(sliders),
  );
  // Derived in render, never synced through an effect.
  const leadsRecovered = calculateMonthlyLeadsRecovered(values);
  const annualRecovery = calculateAnnualRecovery(values);

  const update = (id: keyof SliderValues, value: number) =>
    setValues((current) => ({ ...current, [id]: value }));

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 lg:grid-cols-3">
        <StatCard {...stats.leads}>
          <CountUpNumber value={leadsRecovered} unit="leads" />
        </StatCard>
        <StatCard {...stats.revenue} feature>
          <CountUpNumber value={annualRecovery} unit="inr" />
        </StatCard>
        <StatCard {...stats.reply}>{stats.reply.value}</StatCard>
      </div>

      <div className="rounded-card-lg bg-white p-6 shadow-soft ring-1 ring-forest/12 ring-inset md:p-8">
        <h3 className="mb-6 text-h3 font-medium tracking-h3 text-forest">
          {slidersTitle}
        </h3>
        <div className="grid gap-8 lg:grid-cols-3">
          {sliders.map((slider) => (
            <RangeSlider
              key={slider.id}
              {...slider}
              value={values[slider.id]}
              onChange={(value) => update(slider.id, value)}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-[13px]/[18px] text-forest/68">{note}</p>
        <Button
          href={cta.href}
          tone="day"
          icon={<WhatsAppIcon className="size-4" />}
        >
          {cta.label}
        </Button>
      </div>
    </div>
  );
}
