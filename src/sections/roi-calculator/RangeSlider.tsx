import { useId } from "react";
import { cssVars } from "@/lib/css-vars";
import {
  formatInrCompact,
  formatNumber,
  formatPercent,
} from "@/lib/format-number";
import type { SliderDefinition, SliderUnit } from "./roi-calculator.types";

interface RangeSliderProps extends SliderDefinition {
  readonly value: number;
  readonly onChange: (value: number) => void;
}

const FORMATTERS: Record<SliderUnit, (value: number) => string> = {
  count: formatNumber,
  currency: formatInrCompact,
  percent: formatPercent,
};

/** Labelled range input with a live value pill and its min and max under the track. */
export function RangeSlider({
  id,
  label,
  unit,
  min,
  max,
  step,
  value,
  onChange,
}: RangeSliderProps) {
  const inputId = useId();
  const format = FORMATTERS[unit];
  const display = format(value);
  const progress = ((value - min) / (max - min)) * 100;

  return (
    <div className="grid gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <label
          htmlFor={inputId}
          className="text-[15px]/5 font-medium text-forest"
        >
          {label}
        </label>
        <output
          htmlFor={inputId}
          className="rounded-pill bg-paper px-2.5 py-1 text-[15px]/5 font-semibold text-forest tabular-nums"
        >
          {display}
        </output>
      </div>
      <input
        id={inputId}
        name={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(event) => onChange(Number(event.target.value))}
        className="range-slider"
        style={cssVars({ "--progress": `${progress}%` })}
      />
      <div
        aria-hidden="true"
        className="flex justify-between text-xs/4 text-forest/68 tabular-nums"
      >
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}
