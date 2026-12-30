import { useState } from "react";
import { ChartNoAxesCombined } from "lucide-react";
import { dollars, plans } from "./demo-plans";
import styles from "./demos.module.css";

// April demo sales, ordered by plan. Both charts and all totals use this one series.
const dailySales = [
  [12, 7, 2],
  [14, 9, 3],
  [11, 8, 3],
  [16, 11, 4],
  [18, 10, 5],
  [14, 9, 4],
  [20, 12, 4],
  [22, 14, 6],
  [22, 12, 4],
  [21, 11, 4],
  [18, 11, 3],
  [17, 12, 5],
  [24, 14, 7],
  [25, 15, 6],
  [23, 12, 6],
  [24, 14, 6],
  [28, 15, 8],
  [30, 16, 9],
  [24, 16, 7],
  [21, 13, 6],
  [23, 13, 7],
  [32, 17, 8],
  [38, 21, 9],
  [36, 19, 7],
  [32, 15, 7],
  [28, 14, 6],
  [36, 18, 7],
  [40, 20, 9],
  [42, 19, 8],
  [45, 24, 11],
] as const;

const days = dailySales.map((counts, index) => {
  const amounts = plans.map(
    (plan, planIndex) => plan.monthly * (counts[planIndex] ?? 0),
  );
  return {
    date: index + 1,
    amounts,
    revenue: amounts.reduce((sum, amount) => sum + amount, 0),
  };
});

function RevenueChart({ series }: { series: typeof days }) {
  const [selection, choose] = useState(series.length - 1);
  const selected = series[selection];
  if (!selected) return null;
  const last = series.length - 1;
  const ceiling = Math.ceil(Math.max(...series.map((day) => day.revenue)) / 400) * 400;
  const x = (index: number) => (index / last) * 600;
  const y = (value: number) => 160 - (150 * value) / ceiling;
  const line = series
    .map((day, index) => [x(index), y(day.revenue)].join(","))
    .join(" ");
  const ticks = [0, 1, 2, 3, 4].map((step) => (step * ceiling) / 4);
  const label = "Apr " + selected.date + " · " + dollars(selected.revenue);
  function selectAt(offset: number, width: number) {
    choose(Math.max(0, Math.min(last, Math.round((offset / width) * last))));
  }
  return (
    <div className={styles.plot}>
      <div className={styles.axis} aria-hidden="true">
        {ticks.map((amount) => (
          <span key={amount}>{dollars(amount)}</span>
        ))}
      </div>
      <div
        className={styles.graph}
        role="slider"
        aria-label="Daily revenue in April"
        aria-valuemin={series[0]?.date}
        aria-valuemax={series[last]?.date}
        aria-valuenow={selected.date}
        aria-valuetext={label}
        tabIndex={0}
        onPointerMove={(event) => {
          if (event.pointerType === "mouse") {
            const box = event.currentTarget.getBoundingClientRect();
            selectAt(event.clientX - box.left, box.width);
          }
        }}
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          selectAt(event.clientX - box.left, box.width);
        }}
        onKeyDown={(event) => {
          switch (event.key) {
            case "Home":
              choose(0);
              break;
            case "End":
              choose(last);
              break;
            case "ArrowLeft":
            case "ArrowDown":
              choose(Math.max(0, selection - 1));
              break;
            case "ArrowRight":
            case "ArrowUp":
              choose(Math.min(last, selection + 1));
              break;
            default:
              return;
          }
          event.preventDefault();
        }}
      >
        <svg viewBox="0 0 600 160" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="sales-fill" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="var(--primary)" stopOpacity=".52" />
              <stop offset="1" stopColor="var(--primary)" stopOpacity=".03" />
            </linearGradient>
            <linearGradient id="sales-line">
              <stop stopColor="var(--accent)" />
              <stop offset="1" stopColor="var(--foreground)" />
            </linearGradient>
          </defs>
          {ticks.map((amount) => (
            <path
              key={amount}
              d={"M0 " + y(amount) + "H600"}
              stroke="var(--border)"
              strokeDasharray="4 4"
            />
          ))}
          <polygon points={"0,160 " + line + " 600,160"} fill="url(#sales-fill)" />
          <polyline
            points={line}
            fill="none"
            stroke="url(#sales-line)"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
          <path
            d={"M" + x(selection) + " " + y(selected.revenue) + "V160"}
            stroke="var(--accent)"
            strokeDasharray="4 4"
          />
        </svg>
        <span
          className={styles.marker}
          style={{
            left: (selection / last) * 100 + "%",
            top: (y(selected.revenue) / 160) * 100 + "%",
          }}
        />
        <span
          className={styles.tip}
          style={{
            left: (selection / last) * 100 + "%",
            transform: "translateX(-" + (selection / last) * 100 + "%)",
          }}
        >
          {label}
        </span>
        <div className={styles.dates} aria-hidden="true">
          {[0, 1, 2, 3, 4].map((step) => (
            <span key={step}>Apr {series[Math.round((last * step) / 4)]?.date}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SalesDashboard() {
  const [range, setRange] = useState(30);
  const series = days.slice(-range);
  const revenue = series.reduce((total, day) => total + day.revenue, 0);
  const shares = plans.map((plan, index) => {
    const amount = series.reduce((total, day) => total + (day.amounts[index] ?? 0), 0);
    return { ...plan, amount, percent: (100 * amount) / revenue };
  });
  const count = shares.reduce((total, plan) => total + plan.amount / plan.monthly, 0);
  return (
    <div className={styles.canvas}>
      <div className={styles.top}>
        <h2>
          <ChartNoAxesCombined aria-hidden="true" />
          Sales dashboard <span className={styles.sample}>Sample data</span>
        </h2>
        <div className={styles.toggle} role="group" aria-label="Reporting period">
          {[7, 30].map((length) => (
            <button
              key={length}
              type="button"
              aria-pressed={range === length}
              onClick={() => setRange(length)}
            >
              {length} days
            </button>
          ))}
        </div>
      </div>
      <div className={styles.dashboard}>
        <div className={styles.sales}>
          <dl className={styles.stats} aria-live="polite">
            <div>
              <dt>Revenue</dt>
              <dd>{dollars(revenue)}</dd>
            </div>
            <div>
              <dt>Sales</dt>
              <dd>{count.toLocaleString("en-US")}</dd>
            </div>
            <div>
              <dt>Avg. sale</dt>
              <dd>{dollars(revenue / count)}</dd>
            </div>
          </dl>
          <RevenueChart key={range} series={series} />
        </div>
        <div className={styles.breakdown}>
          <h3>Revenue by plan</h3>
          <div className={styles.composition}>
            <div className={styles.ring} aria-hidden="true">
              <svg viewBox="0 0 100 100">
                {shares.map((share, index) => (
                  <circle
                    key={share.name}
                    r="43"
                    cx="50"
                    cy="50"
                    pathLength="100"
                    strokeDasharray={share.percent - 1 + " 100"}
                    strokeDashoffset={
                      -shares
                        .slice(0, index)
                        .reduce((sum, plan) => sum + plan.percent, 0)
                    }
                  />
                ))}
              </svg>
              <span>
                <strong>{range}</strong>days
              </span>
            </div>
            <ul>
              {shares.map((share) => (
                <li key={share.name}>
                  <span>{share.name}</span>
                  <strong>{dollars(share.amount)}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
