import { useState } from "react";
import { Check, CreditCard, Minus, Plus, UsersRound } from "lucide-react";
import { dollars, plans } from "./demo-plans";
import styles from "./demos.module.css";

export function SubscriptionDemo() {
  const [plan, select] = useState<(typeof plans)[number]>(plans[1]);
  const [seats, change] = useState(5);
  const [annual, changePeriod] = useState(false);
  const [confirmed, confirm] = useState(false);
  const price = plan.monthly * (annual ? 12 : 1);
  const subtotal = price * seats;
  const discount = annual ? subtotal * 0.2 : 0;
  return (
    <div className={styles.canvas}>
      <div className={styles.top}>
        <h2>
          <CreditCard />
          Subscription manager
        </h2>
        <small>Example pricing in USD</small>
      </div>
      <div className={styles.split}>
        <div>
          <h3>Choose a plan</h3>
          <div role="group" className={styles.chips} aria-label="Subscription plan">
            {plans.map((choice) => (
              <button
                type="button"
                key={choice.name}
                disabled={confirmed}
                aria-pressed={plan === choice}
                onClick={() => select(choice)}
              >
                {choice.name}
              </button>
            ))}
          </div>
          <div className={styles.field}>
            <span>Billing cycle</span>
            <div role="group" className={styles.toggle} aria-label="Billing cycle">
              <button
                type="button"
                disabled={confirmed}
                aria-pressed={!annual}
                onClick={() => changePeriod(false)}
              >
                Monthly
              </button>
              <button
                type="button"
                disabled={confirmed}
                aria-pressed={annual}
                onClick={() => changePeriod(true)}
              >
                Yearly
              </button>
            </div>
          </div>
          <div className={styles.field}>
            <span>
              <UsersRound />
              Team seats
            </span>
            <div className={styles.seats}>
              <button
                type="button"
                aria-label="Remove a seat"
                disabled={confirmed || seats === 1}
                onClick={() => change(seats - 1)}
              >
                <Minus />
              </button>
              <strong>{seats}</strong>
              <button
                type="button"
                aria-label="Add a seat"
                disabled={confirmed || seats === 50}
                onClick={() => change(seats + 1)}
              >
                <Plus />
              </button>
            </div>
          </div>
          <p className={styles.hint}>Yearly billing includes a 20% discount.</p>
        </div>
        <div>
          <h3>Billing summary</h3>
          <div aria-live="polite">
            <dl className={styles.summary}>
              <div>
                <dt>
                  {plan.name} · {seats} {seats === 1 ? "seat" : "seats"} ×{" "}
                  {dollars(price)}
                </dt>
                <dd>{dollars(subtotal)}</dd>
              </div>
              <div>
                <dt>Annual discount</dt>
                <dd>{dollars(discount)}</dd>
              </div>
              <div>
                <dt>Total per {annual ? "year" : "month"}</dt>
                <dd>{dollars(subtotal - discount)}</dd>
              </div>
            </dl>
            {confirmed && (
              <p className={styles.success}>
                <Check />
                Demo plan updated. No charge was made.
              </p>
            )}
          </div>
          <button
            type="button"
            className={styles.primary}
            onClick={() => confirm(!confirmed)}
          >
            {confirmed ? "Edit subscription" : "Apply sample plan"}
          </button>
        </div>
      </div>
    </div>
  );
}
