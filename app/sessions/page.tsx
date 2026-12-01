import type { Metadata } from "next";
import Link from "next/link";
import { getLang } from "@/lib/i18n";
import { getSessions } from "@/lib/data";
import { SessionCard } from "@/components/cards";
import { Filters } from "@/components/Filters";
import { PageHead } from "@/components/ui";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Sessions",
  description: "Free and paid sessions with Swami Ananta Giri at Raamattva Vidya Peeth: recorded sessions to watch any time, and live sessions online.",
};

export default async function Sessions() {
  const [lang, all] = await Promise.all([getLang(), getSessions()]);
  // Gurukul sessions are listed on the Gurukul page, not here.
  const sessions = all.filter((s) => s.audience !== "children");
  return (
    <>
      <PageHead
        eyebrow="सत्र · Sessions"
        title="Sessions with Swamiji"
        lede="Free and paid sessions. Most are recorded, so you can watch them any time; some are held live. Times for live sessions are shown in India Standard Time (IST)."
        crumbs={[{ label: "Sessions" }]}
      />
      <section className="band">
        <div className="wrap">
          {sessions.length ? (
            <Filters
              className="sessions"
              emptyText="No sessions match these filters yet."
              groups={[
                { key: "fee", label: "Fee", options: [{ value: "free", label: "Free" }, { value: "paid", label: "Paid" }] },
                { key: "format", label: "Format", options: [{ value: "recorded", label: "Recorded" }, { value: "online", label: "Live online" }, { value: "in_person", label: "In person" }] },
              ]}
            >
              {sessions.map((s) => (
                <SessionCard key={s.id} s={s} lang={lang} />
              ))}
            </Filters>
          ) : (
            <div className="card empty">New sessions will be announced here.</div>
          )}
        </div>
      </section>
      <section className="band alt">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Good to know</p>
            <h2>How sessions work</h2>
          </div>
          <div className="grid g2">
            <div className="card stack">
              <h3>Free sessions</h3>
              <p className="muted">Register with your name and WhatsApp number or email. No payment details are needed.</p>
            </div>
            <div className="card stack">
              <h3>Paid sessions</h3>
              <p className="muted">Pay securely by UPI, card or net banking. Your seat is confirmed, and your confirmation sent, only after the payment succeeds.</p>
            </div>
            <div className="card stack">
              <h3>Recorded and live sessions</h3>
              <p className="muted">Recorded sessions appear in your account as soon as you register, to watch any time. For live sessions, the joining link is shared only with registered participants, in their account.</p>
            </div>
            <div className="card stack">
              <h3>Cancellation and rescheduling</h3>
              <p className="muted">
                If a session is cancelled or moved, everyone registered is told directly. See the <Link href="/refunds">cancellation and refund policy</Link> for paid sessions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
