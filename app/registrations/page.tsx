import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "Registrations",
  description: "Register for a course for adults or the Gurukul for children at Raamattva Vidya Peeth.",
};

export default function Registrations() {
  return (
    <>
      <PageHead
        eyebrow="पंजीकरण · Registrations"
        title="Choose your path of learning"
        lede="Courses for adults who wish to deepen their practice, and a Gurukul where children grow with our values and stories."
        crumbs={[{ label: "Registrations" }]}
      />
      <section className="band">
        <div className="wrap">
          <div className="grid g2">
            <div className="card pillar">
              <p className="deva">पाठ्यक्रम</p>
              <h3>Courses for adults</h3>
              <div className="tags">
                <span className="tag adults">Adults</span>
              </div>
              <p className="muted">Structured courses in Hanuman Saadhna, Raam Saadhna, Swarayoga and meditation, for beginners and those deepening an existing practice.</p>
              <Link className="btn primary" href="/courses" style={{ justifySelf: "start" }}>
                View courses
              </Link>
            </div>
            <div className="card pillar">
              <p className="deva">गुरुकुल</p>
              <h3>Gurukul for children</h3>
              <div className="tags">
                <span className="tag kids">Children &amp; young learners</span>
              </div>
              <p className="muted">
                Two-hour online workshops every weekend, and offline workshops held from time to time in different cities. Children learn mantra and shloka, devotional stories, bhajans,
                meditation and values.
              </p>
              <Link className="btn primary" href="/gurukul" style={{ justifySelf: "start" }}>
                View the Gurukul
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
