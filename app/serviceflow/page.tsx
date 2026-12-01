import type { Metadata } from 'next'
import { Footer } from '@/components/layout/Footer'
import { COMPANY_INFO } from '@/lib/constants'
import './serviceflow.css'

// Copy and prices on this page were approved by the owner word for word. Do not edit the
// visible text without a new approval.

// Cal.com link, so the sitewide BookingClickTracker (document-level listener on any
// cal.com anchor) records these buttons as booking clicks without extra wiring.
const DEMO_URL = 'https://cal.com/ilift'

// COMPANY_INFO.phone is stored as 516-322-9380; this page shows it as (516) 322-9380.
const PHONE = COMPANY_INFO.phone.replace(/\D/g, '').replace(/^(\d{3})(\d{3})(\d{4})$/, '($1) $2-$3')

const TITLE = 'ServiceFlow: Dispatch software built with a working repair shop'
const DESCRIPTION =
  'ServiceFlow runs the dispatch board, the technician app and the time clock at a 29-technician appliance and commercial equipment repair company on Long Island. We are opening it to ten more service companies as founding partners.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.ilift.com/serviceflow' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.ilift.com/serviceflow',
    type: 'website',
  },
}

// NOTE: no JSON-LD here. It would need a raw-HTML script injection, which the repo's
// security hook flags; the other landing pages omit it for the same reason.

export default function ServiceFlowPage() {
  return (
    <>
      <main className="sf-page">
        <div className="wrap">
          <header className="top">
            <div className="brand">ServiceFlow <span>by iLift</span></div>
            <a className="btn ghost" href={DEMO_URL}>Book a demo</a>
          </header>

          <div className="hero">
            <span className="badge">Founding partners: 10 shops</span>
            <h1>Dispatch software built with a working repair shop.</h1>
            <p className="lead">ServiceFlow runs the dispatch board, the technician app and the time clock at a 29-technician appliance and commercial equipment repair company on Long Island. We are opening it to ten more service companies as founding partners.</p>
            <div className="cta-row">
              <a className="btn" href={DEMO_URL}>Book a 20-minute demo</a>{' '}
              <a className="btn ghost" href="#pricing">See founding pricing</a>
            </div>

            <figure className="board-shell" aria-label="Illustration of the ServiceFlow dispatch board with sample data">
              <div className="board-scroll">
                <div className="board">
                  <div className="corner">Tue, today</div>
                  <div className="hour">8 am</div><div className="hour">9</div><div className="hour">10</div><div className="hour">11</div><div className="hour">12 pm</div><div className="hour">1</div><div className="hour">2</div><div className="hour">3</div><div className="hour">4</div>

                  <div className="tech">Tomas R.<small>Nassau</small></div>
                  <div className="lane">
                    <div className="job done" style={{ gridColumn: '1/3' }}><b>Dishwasher leak</b><span>Garden City</span></div>
                    <div className="job site" style={{ gridColumn: '3/6' }}><b>Walk-in cooler not cooling</b><span>On site 1 h 12 m</span></div>
                    <div className="job sched pm" style={{ gridColumn: '7/9' }}><b>Ice machine PM</b><span>Mineola</span></div>
                  </div>

                  <div className="tech">Dana K.<small>Suffolk</small></div>
                  <div className="lane">
                    <div className="job done pm" style={{ gridColumn: '1/2' }}><b>Fryer PM</b><span>Islip</span></div>
                    <div className="job parts" style={{ gridColumn: '2/4' }}><b>Dryer no heat</b><span>Needs parts</span></div>
                    <div className="job drive" style={{ gridColumn: '5/7' }}><b>Range igniter</b><span>Driving, 14 min out</span></div>
                    <div className="job sched install" style={{ gridColumn: '8/10' }}><b>Hood fan install</b><span>Bay Shore</span></div>
                  </div>

                  <div className="tech">Luis M.<small>Queens</small></div>
                  <div className="lane">
                    <div className="job done" style={{ gridColumn: '1/3' }}><b>Refrigerator warm</b><span>Astoria</span></div>
                    <div className="job site emerg" style={{ gridColumn: '4/6' }}><b>Emergency: freezer down</b><span>On site 38 m</span></div>
                    <div className="job sched" style={{ gridColumn: '6/8' }}><b>Oven not heating</b><span>Flushing</span></div>
                  </div>

                  <div className="tech">Priya S.<small>Brooklyn</small></div>
                  <div className="lane">
                    <div className="job done install" style={{ gridColumn: '1/4' }}><b>Dishwasher install</b><span>Park Slope</span></div>
                    <div className="job drive pm" style={{ gridColumn: '4/6' }}><b>Cooler PM</b><span>Driving, 9 min out</span></div>
                    <div className="job sched" style={{ gridColumn: '7/10' }}><b>Return visit: compressor</b><span>Part arrived</span></div>
                  </div>
                </div>
              </div>
              <figcaption className="legend">
                <span><i style={{ background: 'var(--st-sched)' }}></i>Scheduled</span>{' '}
                <span><i style={{ background: 'var(--st-drive)' }}></i>Driving</span>{' '}
                <span><i style={{ background: 'var(--st-site)' }}></i>On site</span>{' '}
                <span><i style={{ background: 'var(--st-parts)' }}></i>Needs parts</span>{' '}
                <span><i style={{ background: 'var(--st-done)' }}></i>Done</span>{' '}
                <span>Stripe on the left shows job type. Illustration with sample data.</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <section>
          <div className="wrap stack">
            <span className="label">Where it runs today</span>
            <div className="proof">
              <div><strong>29</strong><span className="muted">technicians on the app at our first company</span></div>
              <div><strong>2 trades</strong><span className="muted">home appliances and commercial kitchen equipment</span></div>
              <div><strong>English and Spanish</strong><span className="muted">on every screen a technician sees</span></div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap stack" style={{ gap: '32px' }}>
            <div className="stack">
              <span className="label">What you get today</span>
              <h2>One system for the office, the trucks and the owner</h2>
            </div>
            <div className="roles">
              <div className="stack">
                <h3>For the dispatcher</h3>
                <ul>
                  <li>A drag-and-drop board laid out by technician and time of day.</li>
                  <li>Card color is job status, so you can see who is driving, on site or waiting on parts without phoning anyone.</li>
                  <li>A map of the day&apos;s jobs.</li>
                  <li>An assistant that looks up customers and past jobs and drafts changes. You approve anything before it happens.</li>
                </ul>
              </div>
              <div className="stack">
                <h3>For the technician</h3>
                <ul>
                  <li>An iPhone and Android app with today&apos;s jobs, checklists, photos, notes and chat with the office.</li>
                  <li>Clock in and out from the phone.</li>
                  <li>It keeps working in a basement with no signal and syncs when the phone is back online.</li>
                </ul>
              </div>
              <div className="stack">
                <h3>For the owner</h3>
                <ul>
                  <li>Timesheets the office reviews before payroll.</li>
                  <li>Customer and job history, including past billing brought in from QuickBooks.</li>
                  <li>Pay rates and costs stay visible to the office only.</li>
                  <li>Your company&apos;s data is separated from every other company&apos;s in the database itself.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap stack" style={{ gap: '24px' }}>
            <div className="stack">
              <span className="label">What is built and what is coming</span>
              <h2>What works today and what comes next</h2>
              <p className="muted">Founding partners help decide what gets built next, in what order.</p>
            </div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>Area</th><th>Status</th><th>Notes</th></tr></thead>
                <tbody>
                  <tr><td>Dispatch board, map, customers, jobs</td><td><span className="pill live">Live</span></td><td>In daily use</td></tr>
                  <tr><td>Technician app with offline mode</td><td><span className="pill live">Live</span></td><td>iPhone and Android</td></tr>
                  <tr><td>Time clock and timesheets</td><td><span className="pill live">Live</span></td><td>Office review before payroll</td></tr>
                  <tr><td>Dispatch assistant</td><td><span className="pill live">Live</span></td><td>Drafts only. A person confirms every change.</td></tr>
                  <tr><td>QuickBooks Online history</td><td><span className="pill live">Live</span></td><td>QuickBooks stays your ledger</td></tr>
                  <tr><td>Text messages to customers</td><td><span className="pill wip">In progress</span></td><td>&quot;On my way&quot; and appointment updates</td></tr>
                  <tr><td>Estimates, invoices and card payments</td><td><span className="pill next">Next</span></td><td>Until then, invoice from QuickBooks as you do now</td></tr>
                  <tr><td>Parts and purchasing</td><td><span className="pill next">Next</span></td><td>Orders, arrivals and return visits</td></tr>
                  <tr><td>Customer portal and online booking</td><td><span className="pill next">Later</span></td><td></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="pricing">
          <div className="wrap stack" style={{ gap: '28px' }}>
            <div className="stack">
              <span className="label">Pricing</span>
              <h2>One flat price per company</h2>
              <p className="muted">The price depends on the size of your company. Adding a technician inside your plan costs nothing.</p>
            </div>
            <div className="plans">
              <div className="plan">
                <h3>Starter</h3>
                <div className="price">$199<small> /month</small></div>
                <div className="was">Founding rate. Regular price $299.</div>
                <p>Up to 10 people in the field.</p>
              </div>
              <div className="plan">
                <h3>Pro</h3>
                <div className="price">$399<small> /month</small></div>
                <div className="was">Founding rate. Regular price $599.</div>
                <p>Up to 30 people in the field.</p>
              </div>
              <div className="plan">
                <h3>Elite</h3>
                <div className="price">$699<small> /month</small></div>
                <div className="was">Founding rate. Regular price $999.</div>
                <p>Up to 60 people in the field.</p>
              </div>
            </div>
            <div className="offer">
              <h3>The founding partner offer</h3>
              <ul>
                <li>Your founding rate is locked for 24 months.</li>
                <li>Every feature we ship during those 24 months is included at no extra charge.</li>
                <li>Setup is a one-time fee of $1,500 to $3,000, depending on your size. It covers importing your customers, adding your team and training dispatch and technicians. The person who built the product does it with you.</li>
                <li>Pay for a year up front and two months are free.</li>
                <li>Your logo and colors in the app are included. A separate app under your own company name is available by quote.</li>
              </ul>
              <p>In return we ask for a 12-month commitment, a short feedback call each month, and permission to name you as a reference once you are happy with it. Ten companies, and then the regular prices apply.</p>
            </div>
          </div>
        </section>

        <section className="fit">
          <div className="wrap stack" style={{ gap: '20px' }}>
            <span className="label">Who it fits</span>
            <h2>Service companies with 5 to 60 people in the field</h2>
            <p>ServiceFlow suits a company where technicians drive to the job, parts can hold a job up for days, and the books live in QuickBooks.</p>
            <ul>
              <li>Appliance repair</li>
              <li>Commercial kitchen and restaurant equipment service</li>
              <li>Refrigeration and HVAC service</li>
              <li>Plumbing and electrical service</li>
              <li>Property and building maintenance</li>
              <li>Equipment service routes such as ice machines, laundry and fitness equipment</li>
            </ul>
          </div>
        </section>

        <section>
          <div className="wrap stack" style={{ gap: '20px' }}>
            <span className="label">Questions</span>
            <h2>What owners ask first</h2>
            <div className="faq">
              <details open><summary>Do I have to leave QuickBooks?</summary><p>No. QuickBooks Online stays your ledger. ServiceFlow reads your customer and billing history from it.</p></details>
              <details><summary>Can it send invoices and take cards?</summary><p>Not yet. Estimates, invoices and card payments are next on the list. Until they ship you keep invoicing from QuickBooks, and founding partners get them at no extra charge when they do.</p></details>
              <details><summary>What happens when a technician has no signal?</summary><p>The app keeps working. Time punches, photos and notes are saved on the phone and sent when it reconnects.</p></details>
              <details><summary>Who owns our data?</summary><p>You do. We will hand you a full copy whenever you ask.</p></details>
              <details><summary>Who is behind it?</summary><p>iLift, a software and AI consulting company on Long Island. You work directly with the person who built the product.</p></details>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap final">
            <h2>See it on a real day&apos;s schedule</h2>
            <p>The demo takes 20 minutes. We walk through a full day on the board and on a technician&apos;s phone, and you can ask anything.</p>
            <div className="cta-row">
              <a className="btn" href={DEMO_URL}>Book a 20-minute demo</a>{' '}
              <span>or call <span className="phone">{PHONE}</span></span>
            </div>
          </div>
        </section>

        <div className="foot"><div className="wrap">ServiceFlow is a product of iLift, Long Island, New York.</div></div>
      </main>
      <Footer />
    </>
  )
}
