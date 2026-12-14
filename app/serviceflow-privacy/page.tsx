import type { Metadata } from 'next'
import { Fragment } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { POLICY } from './policy'

export const metadata: Metadata = {
  title: { absolute: 'ServiceFlow Privacy Policy | iLift' },
  description:
    'Privacy policy for ServiceFlow, the field-service web app and phone app made by iLift.',
  alternates: { canonical: 'https://ilift.com/serviceflow-privacy' },
}

const EMAIL = 'dave@ilift.com'

// Turn the contact email into a mailto link without changing the text.
function withEmailLink(line: string) {
  const i = line.indexOf(EMAIL)
  if (i === -1) return line
  return (
    <>
      {line.slice(0, i)}
      <a className="font-semibold text-primary-700 underline" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      {line.slice(i + EMAIL.length)}
    </>
  )
}

export default function ServiceFlowPrivacyPage() {
  const [title, effective, ...rest] = POLICY
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <article className="container-custom max-w-3xl pb-24 pt-36">
        {title.t === 'h1' && (
          <h1 className="font-heading text-4xl font-bold text-gray-950 md:text-5xl">
            {title.text}
          </h1>
        )}
        {effective.t === 'p' && (
          <p className="mt-3 text-sm font-semibold text-primary-700">{effective.lines.join(' ')}</p>
        )}
        <div className="mt-10 space-y-5 leading-relaxed text-gray-700">
          {rest.map((block, i) => {
            switch (block.t) {
              case 'h1':
              case 'h2':
                return (
                  <h2 key={i} className="!mt-10 text-2xl font-bold text-gray-950">
                    {block.text}
                  </h2>
                )
              case 'ul':
                return (
                  <ul key={i} className="list-disc space-y-2 pl-6">
                    {block.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                )
              case 'p': {
                const prev = rest[i - 1]
                // The contact block is an address: keep its lines on separate lines.
                const isAddress = prev?.t === 'h2' && prev.text === 'Contact'
                return (
                  <p key={i}>
                    {isAddress
                      ? block.lines.map((line, j) => (
                          <Fragment key={j}>
                            {j > 0 && <br />}
                            {withEmailLink(line)}
                          </Fragment>
                        ))
                      : block.lines.join(' ')}
                  </p>
                )
              }
            }
          })}
        </div>
      </article>
      <Footer />
    </main>
  )
}
