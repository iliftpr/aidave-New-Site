// Generated verbatim from docs/legal/serviceflow-privacy-policy.md (approved by David 2026-12-14). Do not reword.
export type PolicyBlock =
  | { t: 'h1'; text: string }
  | { t: 'h2'; text: string }
  | { t: 'p'; lines: string[] }
  | { t: 'ul'; items: string[] }

export const POLICY: PolicyBlock[] = [
  {
    "t": "h1",
    "text": "Privacy policy for ServiceFlow"
  },
  {
    "t": "p",
    "lines": [
      "Effective December 14, 2026"
    ]
  },
  {
    "t": "p",
    "lines": [
      "ServiceFlow is field-service software made by iLift (David Gakshteyn, East Meadow, New York). Repair",
      "and service companies use it to schedule jobs, send technicians, keep job records and bill",
      "customers. Their office staff use the web app, and their technicians use the ServiceFlow phone app",
      "(shown on the phone as \"Value Service Elite\" or \"VSE Staging\" during testing)."
    ]
  },
  {
    "t": "p",
    "lines": [
      "This policy explains what information the app collects, why, who else handles it, and how long it",
      "is kept. It covers the web app, the phone app and the TestFlight test versions."
    ]
  },
  {
    "t": "h2",
    "text": "Who is responsible for your information"
  },
  {
    "t": "p",
    "lines": [
      "If you use ServiceFlow because your employer or a company you hired uses it, that company decides",
      "what goes into its account and how it is used. iLift runs the software and stores the information",
      "for that company. Questions about your own records are usually fastest to answer through that",
      "company, but you can also contact us at the address below."
    ]
  },
  {
    "t": "h2",
    "text": "What we collect"
  },
  {
    "t": "p",
    "lines": [
      "From people who sign in (office staff and technicians):"
    ]
  },
  {
    "t": "ul",
    "items": [
      "your name, phone number and email address, and your role in the company;",
      "a sign-in code sent to your phone by text message, used once to sign you in;",
      "your time punches (clock in and clock out) and the job status changes you make;",
      "your location at the moment you clock in or out and when you change a job's status, and, while you are driving to a job, your live location so the office can see you are on the way. The app does not collect location when you are clocked out, and the server refuses location sent outside working time. You can see your own location history in the app;",
      "photos, voice notes, written notes and chat messages you add to jobs;",
      "information about the device and app version, crash reports, and how the app's screens are used, so we can fix problems."
    ]
  },
  {
    "t": "p",
    "lines": [
      "About the service company's customers (entered by the company's staff):"
    ]
  },
  {
    "t": "ul",
    "items": [
      "names, phone numbers, email addresses and service addresses;",
      "the equipment being repaired, job history, photos, notes, estimates, invoices and payments."
    ]
  },
  {
    "t": "p",
    "lines": [
      "The phone app asks for permission before using the camera, photo library, microphone or location.",
      "It does not use motion or fitness data, contacts or advertising identifiers, and we do not show ads."
    ]
  },
  {
    "t": "h2",
    "text": "How we use it"
  },
  {
    "t": "p",
    "lines": [
      "We use this information to run the service: scheduling and dispatching jobs, keeping job records,",
      "sending sign-in codes and job notifications, texting or emailing customers about their service,",
      "creating invoices, and fixing bugs. We do not sell personal information, and we do not use it for",
      "advertising."
    ]
  },
  {
    "t": "p",
    "lines": [
      "The app has an AI assistant that drafts messages, notes and answers for office staff. A person",
      "reviews anything the assistant drafts before it is sent to a customer or changes a schedule or a",
      "bill. The AI provider is told not to store what we send it."
    ]
  },
  {
    "t": "h2",
    "text": "Who else handles it"
  },
  {
    "t": "p",
    "lines": [
      "We use service providers to run the app. They handle information only to provide their service to",
      "us:"
    ]
  },
  {
    "t": "ul",
    "items": [
      "Supabase (database, sign-in and file storage) and Vercel (web hosting);",
      "PowerSync (keeps the phone app working when there is no signal);",
      "Twilio (sign-in codes and text messages) and Resend (email);",
      "Apple and Google (push notifications to phones);",
      "Sentry (crash reports) and PostHog (app usage statistics);",
      "OpenAI (the AI assistant);",
      "Google Maps (addresses, maps and travel times);",
      "Intuit QuickBooks, only when the service company connects its own QuickBooks account, to create customers, invoices and other accounting records there. Part numbers and costs are never sent to anything a customer sees."
    ]
  },
  {
    "t": "p",
    "lines": [
      "We may also share information if the law requires it, or to protect people's safety."
    ]
  },
  {
    "t": "h2",
    "text": "How long we keep it"
  },
  {
    "t": "ul",
    "items": [
      "Location points are deleted after 90 days.",
      "Time records are kept for at least 6 years, as New York wage records require.",
      "Jobs, visits, notes, photos, invoices and other business records are kept while the company uses ServiceFlow and for 7 years after, unless the company asks us to remove them sooner where the law allows.",
      "Messages are kept for 3 years unless the company sets a different period."
    ]
  },
  {
    "t": "h2",
    "text": "How we protect it"
  },
  {
    "t": "p",
    "lines": [
      "Information is encrypted in transit and stored with access rules that keep each company's records",
      "separate. Records saved on the phone for offline use are encrypted on the device. Office accounts",
      "with full access use two-step sign-in. If a breach affects your information, we will notify you as",
      "New York law requires."
    ]
  },
  {
    "t": "h2",
    "text": "Your choices and rights"
  },
  {
    "t": "p",
    "lines": [
      "You can ask to see, correct or delete your personal information. Some records, such as payroll",
      "time records and invoices, have to be kept for legal reasons, and in that case we keep them only as",
      "long as required. You can turn off camera, microphone and location permissions in your phone's",
      "settings; some features, such as clocking in, may then not work. Customers can reply STOP to any",
      "text message to stop receiving texts."
    ]
  },
  {
    "t": "p",
    "lines": [
      "ServiceFlow is for businesses and their staff. It is not meant for children under 13, and we do",
      "not knowingly collect their information."
    ]
  },
  {
    "t": "h2",
    "text": "Changes"
  },
  {
    "t": "p",
    "lines": [
      "If we change this policy, we will update the date at the top. If a change affects what we collect",
      "about you, we will tell you in the app before it takes effect."
    ]
  },
  {
    "t": "h2",
    "text": "Contact"
  },
  {
    "t": "p",
    "lines": [
      "iLift, David Gakshteyn",
      "Email: dave@ilift.com",
      "Mail: iLift, East Meadow, New York"
    ]
  }
]
