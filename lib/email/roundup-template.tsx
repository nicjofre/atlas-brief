import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Column,
  Section,
  Text,
} from '@react-email/components'
import { calmHeadline } from '@/lib/db/headline-case'

// The Friday dispatch as a ROUNDUP: David's short note up top, then a few deal
// teasers, each a compact card linking back to the full brief. Same design
// tokens and email-safe table layout as the single-deal template. Editorial
// rule: no em-dashes in static copy.

export type RoundupDeal = {
  kicker: string
  headline: string
  deck: string | null
  heroUrl: string | null
  brokerTag: string | null
  articleUrl: string
  // The Tape page's kicker (take 4): the neighborhood, or "Owner's Notes" for
  // a post, and the AP-style date ("Dec. 2").
  stream?: 'tape' | 'notes'
  place?: string
  date?: string
}

export type RoundupEmailProps = {
  dateline: string
  // Personalization token (e.g. "{{{FIRST_NAME|there}}}") for broadcasts, or a
  // plain sample name for preview/test renders.
  greeting: string
  intro: string // David's note, paragraphs separated by blank lines
  deals: RoundupDeal[]
  unsubscribeUrl: string
  // Postal address for the footer (CAN-SPAM). Take 2 only.
  mailingAddress?: string
}

const C = {
  bg: '#FFF4E3',
  paper: '#FFFDF7',
  ink: '#0A0A0A',
  inkSoft: '#1F1F1D',
  muted: '#4F4F4B',
  rule: '#D6CBB3',
  accent: '#8B5A2B',
  serif: "Newsreader, Georgia, 'Times New Roman', serif",
  mono: "'JetBrains Mono', ui-monospace, Menlo, monospace",
}

function renderHeadline(text: string) {
  const parts = text.split(/\*([^*]+)\*/)
  return parts.map((part, i) =>
    i % 2 === 0 ? (
      <span key={i}>{part}</span>
    ) : (
      <span key={i} style={{ fontStyle: 'italic' }}>
        {part}
      </span>
    )
  )
}

function DealBlock({ deal, last }: { deal: RoundupDeal; last: boolean }) {
  return (
    <>
      <Section style={{ padding: '24px 32px 0' }}>
        <Text
          style={{
            fontFamily: C.mono,
            fontSize: '11px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: C.accent,
            margin: '0 0 8px',
          }}
        >
          {deal.kicker}
        </Text>
        <Text
          style={{
            fontFamily: C.serif,
            fontSize: '24px',
            lineHeight: '1.14',
            color: C.ink,
            margin: 0,
            fontWeight: 400,
          }}
        >
          <Link href={deal.articleUrl} style={{ color: C.ink, textDecoration: 'none' }}>
            {renderHeadline(deal.headline)}
          </Link>
        </Text>
        {deal.heroUrl ? (
          <Img
            src={deal.heroUrl}
            alt=""
            width="496"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              border: `1px solid ${C.rule}`,
              margin: '16px 0 0',
            }}
          />
        ) : null}
        {deal.deck ? (
          <Text
            style={{
              fontFamily: C.serif,
              fontSize: '16px',
              lineHeight: '1.55',
              color: C.inkSoft,
              margin: '14px 0 0',
            }}
          >
            {deal.deck}
          </Text>
        ) : null}
        {deal.brokerTag ? (
          <Text
            style={{
              fontFamily: C.mono,
              fontSize: '10px',
              letterSpacing: '0.06em',
              color: C.muted,
              margin: '10px 0 0',
            }}
          >
            {deal.brokerTag}
          </Text>
        ) : null}
        <Section style={{ padding: '14px 0 0' }}>
          <Link
            href={deal.articleUrl}
            style={{
              fontFamily: C.mono,
              fontSize: '11px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: C.accent,
              textDecoration: 'none',
            }}
          >
            Read the full brief &rarr;
          </Link>
        </Section>
      </Section>
      {!last ? (
        <Hr style={{ borderColor: C.rule, borderTopWidth: '1px', margin: '24px 32px 0' }} />
      ) : null}
    </>
  )
}

// ---------------------------------------------------------------------------
// TAKE 2 (2026-12-02): "a simple elegant newspaper" on the brand (Lucas). The
// subscribe pop-up's newspaper card carried over: beige sheet, centred Times
// nameplate with red "Brief", a 2px ink rule, a dateline strip, then the deals
// as stories, the first one as the lead. Times for the nameplate and
// headlines, Arial for everything else (the site's rules). Take 1 (the old
// cream/brown design) is RoundupEmailTake1 below; flip ROUNDUP_TAKE to go back.
// ---------------------------------------------------------------------------
const ROUNDUP_TAKE = 5 as 1 | 2 | 3 | 4 | 5

const N = {
  page: '#FFFFFF',
  paper: '#FAF7F1', // the subscribe pop-up's beige
  ink: '#0C1530',
  navy: '#061832',
  red: '#E73736',
  blue: '#387FF4',
  muted: '#5A6485',
  hair: '#D9D3C7', // hairline that sits on the beige
  // Arial first: off Apple, "Helvetica" can be a font pack's impostor.
  sans: "Arial, 'Helvetica Neue', Helvetica, sans-serif",
  times: "'Times New Roman', Times, serif",
}

function Story({ deal, lead }: { deal: RoundupDeal; lead: boolean }) {
  return (
    <Section style={{ padding: lead ? '26px 36px 28px' : '24px 36px 26px', borderTop: lead ? undefined : `1px solid ${N.hair}` }}>
      <Text style={{ margin: '0 0 8px', fontFamily: N.sans, fontSize: '11px', lineHeight: '1.3', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: N.red }}>
        {deal.kicker}
      </Text>
      <Text style={{ margin: 0, fontFamily: N.times, fontSize: lead ? '32px' : '24px', lineHeight: lead ? '1.08' : '1.15', fontWeight: 700, letterSpacing: '-0.01em', color: N.navy }}>
        <Link href={deal.articleUrl} style={{ color: N.navy, textDecoration: 'none' }}>
          {deal.headline.replace(/\*([^*]+)\*/g, '$1')}
        </Link>
      </Text>
      {deal.heroUrl ? (
        <Link href={deal.articleUrl}>
          <Img src={deal.heroUrl} alt="" width="528" style={{ display: 'block', width: '100%', height: 'auto', margin: '16px 0 0', border: 0 }} />
        </Link>
      ) : null}
      {deal.deck ? (
        <Text style={{ margin: '14px 0 0', fontFamily: N.sans, fontSize: lead ? '16px' : '15px', lineHeight: '1.55', color: N.ink }}>
          {deal.deck}
        </Text>
      ) : null}
      <Text style={{ margin: '12px 0 0', fontFamily: N.sans, fontSize: '14px', lineHeight: '1.4' }}>
        <Link href={deal.articleUrl} style={{ color: N.blue, fontWeight: 700, textDecoration: 'underline' }}>
          Read the full brief
        </Link>
      </Text>
      {deal.brokerTag ? (
        <Text style={{ margin: '8px 0 0', fontFamily: N.sans, fontSize: '12px', lineHeight: '1.4', color: N.muted }}>
          {deal.brokerTag}
        </Text>
      ) : null}
    </Section>
  )
}

function RoundupEmailTake2({ dateline, greeting, intro, deals, unsubscribeUrl, mailingAddress }: RoundupEmailProps) {
  const previewText = intro.split(/\n+/)[0]?.slice(0, 140) || 'This week from Atlas Brief'
  const introParas = intro.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  const body = { fontFamily: N.sans, fontSize: '16px', lineHeight: '1.6', color: N.ink }

  return (
    <Html lang="en">
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={{ backgroundColor: N.page, margin: 0, padding: '24px 0', fontFamily: N.sans, color: N.ink }}>
        <Container style={{ width: '100%', maxWidth: '600px', margin: '0 auto', backgroundColor: N.paper, border: `1px solid ${N.ink}` }}>
          {/* Nameplate */}
          <Section style={{ padding: '30px 36px 0', textAlign: 'center' }}>
            <Text style={{ margin: 0, fontFamily: N.times, fontSize: '46px', lineHeight: '1', fontWeight: 700, letterSpacing: '-0.02em', color: N.navy }}>
              Atlas <span style={{ color: N.red }}>Brief</span>
            </Text>
          </Section>

          {/* Dateline strip between the heavy rule and a hairline */}
          <Section style={{ padding: '18px 36px 0' }}>
            <Row style={{ borderTop: `2px solid ${N.ink}`, borderBottom: `1px solid ${N.ink}` }}>
              <Column style={{ padding: '8px 0', fontFamily: N.sans, fontSize: '12px', lineHeight: '1.3', color: N.ink }}>
                {dateline}
              </Column>
              <Column style={{ padding: '8px 0', fontFamily: N.sans, fontSize: '12px', lineHeight: '1.3', color: N.ink, textAlign: 'right' }}>
                Los Angeles
              </Column>
            </Row>
          </Section>

          {/* David's note */}
          <Section style={{ padding: '24px 36px 26px' }}>
            <Text style={{ ...body, margin: 0 }}>Hi {greeting},</Text>
            {introParas.map((p, i) => (
              <Text key={i} style={{ ...body, margin: '14px 0 0' }}>{p}</Text>
            ))}
          </Section>

          {deals.length > 0 ? (
            <Section style={{ padding: '0 36px' }}>
              <Hr style={{ borderColor: N.ink, borderTopWidth: '2px', margin: 0 }} />
            </Section>
          ) : null}
          {deals.map((deal, i) => (
            <Story key={i} deal={deal} lead={i === 0} />
          ))}

          {/* Footer */}
          <Section style={{ padding: '0 36px' }}>
            <Hr style={{ borderColor: N.ink, borderTopWidth: '2px', margin: 0 }} />
          </Section>
          <Section style={{ padding: '22px 36px 30px' }}>
            <Text style={{ margin: 0, fontFamily: N.times, fontSize: '22px', lineHeight: '1', fontWeight: 700, color: N.navy }}>
              Atlas <span style={{ color: N.red }}>Brief</span>
            </Text>
            <Text style={{ margin: '8px 0 0', fontFamily: N.sans, fontSize: '12px', lineHeight: '1.6', color: N.muted }}>
              David Safai, Editor and Publisher
            </Text>
            <Text style={{ margin: '12px 0 0', fontFamily: N.sans, fontSize: '12px', lineHeight: '1.6', color: N.muted }}>
              <Link href={unsubscribeUrl} style={{ color: N.muted, textDecoration: 'underline' }}>Unsubscribe</Link>
              {mailingAddress ? <>{' · '}{mailingAddress}</> : null}
            </Text>
            <Text style={{ margin: '16px 0 0', paddingTop: '14px', borderTop: `1px solid ${N.hair}`, fontFamily: N.sans, fontSize: '11px', lineHeight: '1.55', color: N.muted }}>
              <b>DISCLAIMER:</b> These analyses represent operator observations and opinions based on market
              research and deal data. This is not investment advice, financial advice, or a recommendation to
              buy or sell any property. Consult qualified professionals before making investment decisions.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

// ---------------------------------------------------------------------------
// TAKE 3 (2026-12-02): "the front page". The site's front-page header (navy
// band, white "Atlas", red "Brief", red line under it), a dateline strip,
// David's note as the editor's column on the site's blue-grey, then a real
// front-page layout: the first deal is the lead (full-width photo, headline,
// deck); the rest run two across beneath it (photo, kicker, headline), stacking
// on a phone with no media query. White sheet, no border.
// ---------------------------------------------------------------------------
const F = {
  page: '#F4F6FA',
  paper: '#FFFFFF',
  panel: '#F4F6FA',
  ink: '#0C1530',
  navy: '#061832',
  red: '#E73736',
  blue: '#387FF4',
  muted: '#5A6485',
  rule: '#D8DDE9',
  sans: "Arial, 'Helvetica Neue', Helvetica, sans-serif",
  times: "'Times New Roman', Times, serif",
}

const kickerStyle = { margin: '0 0 8px', fontFamily: F.sans, fontSize: '11px', lineHeight: '1.3', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' as const, color: F.red }
const plainHeadline = (h: string) => h.replace(/\*([^*]+)\*/g, '$1')

function LeadStory({ deal }: { deal: RoundupDeal }) {
  return (
    <Section style={{ padding: '28px 40px 30px' }}>
      {deal.heroUrl ? (
        <Link href={deal.articleUrl}>
          <Img src={deal.heroUrl} alt="" width="560" style={{ display: 'block', width: '100%', height: 'auto', margin: '0 0 18px', border: 0 }} />
        </Link>
      ) : null}
      <Text style={kickerStyle}>{deal.kicker}</Text>
      <Text style={{ margin: 0, fontFamily: F.times, fontSize: '34px', lineHeight: '1.06', fontWeight: 700, letterSpacing: '-0.015em', color: F.navy }}>
        <Link href={deal.articleUrl} style={{ color: F.navy, textDecoration: 'none' }}>{plainHeadline(deal.headline)}</Link>
      </Text>
      {deal.deck ? (
        <Text style={{ margin: '14px 0 0', fontFamily: F.sans, fontSize: '16px', lineHeight: '1.55', color: F.ink }}>{deal.deck}</Text>
      ) : null}
      <Text style={{ margin: '14px 0 0', fontFamily: F.sans, fontSize: '14px', lineHeight: '1.4' }}>
        <Link href={deal.articleUrl} style={{ color: F.blue, fontWeight: 700, textDecoration: 'underline' }}>Read the full brief</Link>
        {deal.brokerTag ? <span style={{ color: F.muted, fontWeight: 400, fontSize: '12px' }}>{'   '}{deal.brokerTag}</span> : null}
      </Text>
    </Section>
  )
}

function SideStory({ deal }: { deal: RoundupDeal }) {
  return (
    <div style={{ display: 'inline-block', width: '100%', maxWidth: '268px', verticalAlign: 'top', margin: '0 6px 26px', textAlign: 'left' }}>
      {deal.heroUrl ? (
        <Link href={deal.articleUrl}>
          <Img src={deal.heroUrl} alt="" width="268" style={{ display: 'block', width: '100%', height: 'auto', margin: '0 0 12px', border: 0 }} />
        </Link>
      ) : null}
      <Text style={kickerStyle}>{deal.kicker}</Text>
      <Text style={{ margin: 0, fontFamily: F.times, fontSize: '21px', lineHeight: '1.15', fontWeight: 700, color: F.navy }}>
        <Link href={deal.articleUrl} style={{ color: F.navy, textDecoration: 'none' }}>{plainHeadline(deal.headline)}</Link>
      </Text>
      <Text style={{ margin: '10px 0 0', fontFamily: F.sans, fontSize: '13px', lineHeight: '1.4' }}>
        <Link href={deal.articleUrl} style={{ color: F.blue, fontWeight: 700, textDecoration: 'underline' }}>Read the full brief</Link>
      </Text>
    </div>
  )
}

function RoundupEmailTake3({ dateline, greeting, intro, deals, unsubscribeUrl, mailingAddress }: RoundupEmailProps) {
  const previewText = intro.split(/\n+/)[0]?.slice(0, 140) || 'This week from Atlas Brief'
  const introParas = intro.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  const body = { fontFamily: F.sans, fontSize: '16px', lineHeight: '1.6', color: F.ink }
  const [lead, ...rest] = deals

  return (
    <Html lang="en">
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={{ backgroundColor: F.page, margin: 0, padding: '24px 0', fontFamily: F.sans, color: F.ink }}>
        <Container style={{ width: '100%', maxWidth: '640px', margin: '0 auto', backgroundColor: F.paper }}>
          {/* The front page's header: navy band, red line under it. */}
          <Section style={{ backgroundColor: F.navy, borderBottom: `4px solid ${F.red}`, padding: '28px 40px 24px', textAlign: 'center' }}>
            <Text style={{ margin: 0, fontFamily: F.times, fontSize: '48px', lineHeight: '1', fontWeight: 700, letterSpacing: '-0.02em', color: '#FFFFFF' }}>
              Atlas <span style={{ color: F.red }}>Brief</span>
            </Text>
          </Section>

          {/* Dateline strip */}
          <Section style={{ padding: '0 40px' }}>
            <Row style={{ borderBottom: `1px solid ${F.ink}` }}>
              <Column style={{ padding: '10px 0', fontFamily: F.sans, fontSize: '12px', lineHeight: '1.3', color: F.ink }}>{dateline}</Column>
              <Column style={{ padding: '10px 0', fontFamily: F.sans, fontSize: '12px', lineHeight: '1.3', color: F.ink, textAlign: 'right' }}>Los Angeles</Column>
            </Row>
          </Section>

          {/* David's note, as the editor's column */}
          <Section style={{ padding: '26px 40px 0' }}>
            <div style={{ backgroundColor: F.panel, borderLeft: `3px solid ${F.navy}`, padding: '20px 22px' }}>
              <Text style={{ ...body, margin: 0 }}>Hi {greeting},</Text>
              {introParas.map((p, i) => (
                <Text key={i} style={{ ...body, margin: '14px 0 0' }}>{p}</Text>
              ))}
              <Text style={{ margin: '16px 0 0', fontFamily: F.sans, fontSize: '14px', lineHeight: '1.4', fontWeight: 700, color: F.navy }}>David Safai</Text>
            </div>
          </Section>

          {lead ? <LeadStory deal={lead} /> : null}

          {rest.length > 0 ? (
            <Section style={{ padding: '0 34px 4px' }}>
              <Hr style={{ borderColor: F.ink, borderTopWidth: '2px', margin: '0 6px 26px' }} />
              <div style={{ textAlign: 'left', fontSize: 0 }}>
                {rest.map((deal, i) => <SideStory key={i} deal={deal} />)}
              </div>
            </Section>
          ) : null}

          {/* Footer */}
          <Section style={{ padding: '20px 40px 30px', borderTop: `1px solid ${F.rule}` }}>
            <Text style={{ margin: 0, fontFamily: F.times, fontSize: '22px', lineHeight: '1', fontWeight: 700, color: F.navy }}>
              Atlas <span style={{ color: F.red }}>Brief</span>
            </Text>
            <Text style={{ margin: '12px 0 0', fontFamily: F.sans, fontSize: '12px', lineHeight: '1.6', color: F.muted }}>
              <Link href={unsubscribeUrl} style={{ color: F.muted, textDecoration: 'underline' }}>Unsubscribe</Link>
              {mailingAddress ? <>{' · '}{mailingAddress}</> : null}
            </Text>
            <Text style={{ margin: '14px 0 0', fontFamily: F.sans, fontSize: '11px', lineHeight: '1.55', color: F.muted }}>
              <b>DISCLAIMER:</b> These analyses represent operator observations and opinions based on market
              research and deal data. This is not investment advice, financial advice, or a recommendation to
              buy or sell any property. Consult qualified professionals before making investment decisions.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

// ---------------------------------------------------------------------------
// TAKE 4 (2026-12-02): the Tape page's format, copied from the live page
// (atlasbrief.la/atlas-brief/sections/broker-activity). Its masthead (Times
// bold, navy with the second word red, under a 3px double rule like the
// paper), its lead story (full-width photo, red neighborhood + grey date,
// big headline, deck), and its side list (Times heading, headline left, small
// photo right, hairlines between). The list heading carries the red line the
// Tape's "Archive" heading runs off with. Headlines go through calmHeadline,
// as on the Tape.
// ---------------------------------------------------------------------------
const T = {
  paper: '#FFFFFF',
  page: '#F4F6FA',
  ink: '#0C1530',
  inkSoft: '#1E2949',
  navy: '#061832',
  red: '#E73736',
  blue: '#387FF4',
  muted: '#5A6485',
  rule: '#D8DDE9',
  ruleSoft: '#EBEEF5',
  sans: "Arial, 'Helvetica Neue', Helvetica, sans-serif",
  times: "'Times New Roman', Times, serif",
}

function TapeKicker({ deal }: { deal: RoundupDeal }) {
  const label = deal.place || deal.kicker
  return (
    <Text style={{ margin: '0 0 8px', fontFamily: T.sans, fontSize: '12px', lineHeight: '1.2' }}>
      <span style={{ fontWeight: 700, color: deal.stream === 'notes' ? T.blue : T.red }}>{label}</span>
      {deal.date ? <span style={{ color: T.muted }}>&nbsp;&nbsp;&nbsp;{deal.date}</span> : null}
    </Text>
  )
}

const tapeHeadline = (h: string) => calmHeadline(h.replace(/\*([^*]+)\*/g, '$1'))

function TapeLead({ deal }: { deal: RoundupDeal }) {
  return (
    <Section style={{ padding: '26px 40px 30px' }}>
      {deal.heroUrl ? (
        <Link href={deal.articleUrl}>
          <Img src={deal.heroUrl} alt="" width="560" style={{ display: 'block', width: '100%', height: 'auto', margin: '0 0 16px', border: 0 }} />
        </Link>
      ) : null}
      <TapeKicker deal={deal} />
      <Text style={{ margin: '0 0 10px', fontFamily: T.sans, fontSize: '28px', lineHeight: '1.1', fontWeight: 700, letterSpacing: '-0.02em', color: T.ink }}>
        <Link href={deal.articleUrl} style={{ color: T.ink, textDecoration: 'none' }}>{tapeHeadline(deal.headline)}</Link>
      </Text>
      {deal.deck ? (
        <Text style={{ margin: 0, fontFamily: T.sans, fontSize: '17px', lineHeight: '1.5', color: T.inkSoft }}>{deal.deck}</Text>
      ) : null}
    </Section>
  )
}

function TapeItem({ deal, first }: { deal: RoundupDeal; first: boolean }) {
  return (
    <Row style={{ borderTop: first ? undefined : `1px solid ${T.ruleSoft}` }}>
      <Column style={{ verticalAlign: 'top', padding: first ? '0 16px 14px 0' : '14px 16px 14px 0' }}>
        <TapeKicker deal={deal} />
        <Text style={{ margin: 0, fontFamily: T.sans, fontSize: '18px', lineHeight: '1.25', fontWeight: 700, letterSpacing: '-0.01em', color: T.ink }}>
          <Link href={deal.articleUrl} style={{ color: T.ink, textDecoration: 'none' }}>{tapeHeadline(deal.headline)}</Link>
        </Text>
      </Column>
      <Column style={{ width: '112px', verticalAlign: 'top', padding: first ? '0 0 14px' : '14px 0' }}>
        {deal.heroUrl ? (
          <Link href={deal.articleUrl}>
            <Img src={deal.heroUrl} alt="" width="112" style={{ display: 'block', width: '112px', height: 'auto', border: 0 }} />
          </Link>
        ) : null}
      </Column>
    </Row>
  )
}

function RoundupEmailTake4({ dateline, greeting, intro, deals, unsubscribeUrl, mailingAddress }: RoundupEmailProps) {
  const previewText = intro.split(/\n+/)[0]?.slice(0, 140) || 'This week from Atlas Brief'
  const introParas = intro.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  const body = { fontFamily: T.sans, fontSize: '16px', lineHeight: '1.6', color: T.inkSoft }
  const site = deals[0]?.articleUrl ? new URL(deals[0].articleUrl).origin : 'https://atlasbrief.la'
  const navLink = { color: T.ink, fontWeight: 700, textDecoration: 'none' }
  const [lead, ...rest] = deals

  return (
    <Html lang="en">
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={{ backgroundColor: T.page, margin: 0, padding: '24px 0', fontFamily: T.sans, color: T.ink }}>
        <Container style={{ width: '100%', maxWidth: '640px', margin: '0 auto', backgroundColor: T.paper }}>
          {/* Masthead, set like the Tape's "The Tape" */}
          <Section style={{ padding: '34px 40px 0' }}>
            <Text style={{ margin: 0, fontFamily: T.times, fontSize: '56px', lineHeight: '1', fontWeight: 700, letterSpacing: '-0.02em', color: T.navy }}>
              Atlas <span style={{ color: T.red }}>Brief</span>
            </Text>
          </Section>
          <Section style={{ padding: '16px 40px 0' }}>
            <Row style={{ borderTop: `3px double ${T.ink}`, borderBottom: `1px solid ${T.ink}` }}>
              <Column style={{ padding: '9px 0', fontFamily: T.sans, fontSize: '13px', lineHeight: '1.3', color: T.muted }}>{dateline}</Column>
              <Column style={{ padding: '9px 0', fontFamily: T.sans, fontSize: '13px', lineHeight: '1.3', textAlign: 'right' }}>
                <Link href={`${site}/atlas-brief/sections/broker-activity`} style={navLink}>The Tape</Link>
                &nbsp;&nbsp;&nbsp;&nbsp;
                <Link href={`${site}/atlas-brief/dispatch`} style={navLink}>Owner&rsquo;s Notes</Link>
              </Column>
            </Row>
          </Section>

          {/* David's note */}
          <Section style={{ padding: '24px 40px 0' }}>
            <Text style={{ ...body, margin: 0 }}>Hi {greeting},</Text>
            {introParas.map((p, i) => (
              <Text key={i} style={{ ...body, margin: '14px 0 0' }}>{p}</Text>
            ))}
          </Section>

          {/* The Tape page's header, as the live page sets it at this width:
              "The Tape" in Times bold (navy, "Tape" red), its description
              stacked under it. Text copied from SECTION_REGISTRY in
              atlas-brief/sections/[section]/page.tsx; keep the two in step. */}
          {lead ? (
            <Section style={{ padding: '34px 40px 0' }}>
              <Text style={{ margin: 0, fontFamily: T.times, fontSize: '40px', lineHeight: '1', fontWeight: 700, letterSpacing: '-0.02em', color: T.navy }}>
                The <span style={{ color: T.red }}>Tape</span>
              </Text>
              <Text style={{ margin: '10px 0 0', fontFamily: T.sans, fontSize: '18px', lineHeight: '1.45', color: T.inkSoft }}>
                A running log of notable trades across the Los Angeles real estate market. You&rsquo;ll find the listing details, a breakdown of each, and an operator&rsquo;s take on the deal.
              </Text>
            </Section>
          ) : null}

          {lead ? <TapeLead deal={lead} /> : null}

          {rest.length > 0 ? (
            <Section style={{ padding: '0 40px 14px' }}>
              {/* The Tape's section heading, with its red line running off it */}
              <Row style={{ margin: '0 0 16px' }}>
                <Column style={{ width: '1%', whiteSpace: 'nowrap', paddingRight: '14px', fontFamily: T.times, fontSize: '24px', lineHeight: '1', fontWeight: 700, letterSpacing: '-0.01em', color: T.navy }}>
                  More this week
                </Column>
                <Column style={{ verticalAlign: 'middle' }}>
                  <div style={{ borderTop: `2px solid ${T.red}`, height: '0', lineHeight: '0', fontSize: '0' }}>&nbsp;</div>
                </Column>
              </Row>
              {rest.map((deal, i) => <TapeItem key={i} deal={deal} first={i === 0} />)}
            </Section>
          ) : null}

          {/* Footer */}
          <Section style={{ padding: '0 40px' }}>
            <Hr style={{ borderColor: T.ink, borderTopWidth: '1px', margin: 0 }} />
          </Section>
          <Section style={{ padding: '20px 40px 30px' }}>
            <Text style={{ margin: 0, fontFamily: T.times, fontSize: '22px', lineHeight: '1', fontWeight: 700, color: T.navy }}>
              Atlas <span style={{ color: T.red }}>Brief</span>
            </Text>
            <Text style={{ margin: '12px 0 0', fontFamily: T.sans, fontSize: '12px', lineHeight: '1.6', color: T.muted }}>
              <Link href={unsubscribeUrl} style={{ color: T.muted, textDecoration: 'underline' }}>Unsubscribe</Link>
              {mailingAddress ? <>{' · '}{mailingAddress}</> : null}
            </Text>
            <Text style={{ margin: '14px 0 0', fontFamily: T.sans, fontSize: '11px', lineHeight: '1.55', color: T.muted }}>
              <b>DISCLAIMER:</b> These analyses represent operator observations and opinions based on market
              research and deal data. This is not investment advice, financial advice, or a recommendation to
              buy or sell any property. Consult qualified professionals before making investment decisions.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

// ---------------------------------------------------------------------------
// TAKE 5 (2026-12-02): restart. "A newspaper style of email, simple clean and
// elegant, I want a navy header" (Lucas). The navy band is the one bold thing:
// the flag of the paper, nameplate centred in Times, then a folio line (date,
// Los Angeles) inside the band, red line under it. Below, a white page with
// one calm column: David's note, then each deal set the same way as a story,
// the first a touch larger. Kickers are the Tape's (neighborhood + date).
// ---------------------------------------------------------------------------
function Take5Story({ deal, lead }: { deal: RoundupDeal; lead: boolean }) {
  return (
    <Section style={{ padding: lead ? '30px 44px 32px' : '28px 44px 30px', borderTop: lead ? undefined : `1px solid ${T.rule}` }}>
      <TapeKicker deal={deal} />
      {/* Bold Arial, like the Tape's headlines (the site went all-sans 2026-10-07). */}
      <Text style={{ margin: 0, fontFamily: T.sans, fontSize: lead ? '28px' : '22px', lineHeight: lead ? '1.12' : '1.2', fontWeight: 700, letterSpacing: lead ? '-0.02em' : '-0.01em', color: T.ink }}>
        <Link href={deal.articleUrl} style={{ color: T.ink, textDecoration: 'none' }}>{tapeHeadline(deal.headline)}</Link>
      </Text>
      {deal.heroUrl ? (
        <Link href={deal.articleUrl}>
          <Img src={deal.heroUrl} alt="" width="552" style={{ display: 'block', width: '100%', height: 'auto', margin: '18px 0 0', border: 0 }} />
        </Link>
      ) : null}
      {deal.deck ? (
        <Text style={{ margin: '16px 0 0', fontFamily: T.sans, fontSize: '16px', lineHeight: '1.6', color: T.inkSoft }}>{deal.deck}</Text>
      ) : null}
      <Text style={{ margin: '14px 0 0', fontFamily: T.sans, fontSize: '14px', lineHeight: '1.4' }}>
        <Link href={deal.articleUrl} style={{ color: T.blue, fontWeight: 700, textDecoration: 'underline' }}>Read the full brief</Link>
      </Text>
    </Section>
  )
}

function RoundupEmailTake5({ greeting, intro, deals, unsubscribeUrl, mailingAddress }: RoundupEmailProps) {
  const previewText = intro.split(/\n+/)[0]?.slice(0, 140) || 'This week from Atlas Brief'
  const introParas = intro.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  const body = { fontFamily: T.sans, fontSize: '16px', lineHeight: '1.65', color: T.ink }

  return (
    <Html lang="en">
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={{ backgroundColor: T.page, margin: 0, padding: '24px 0', fontFamily: T.sans, color: T.ink }}>
        <Container style={{ width: '100%', maxWidth: '640px', margin: '0 auto', backgroundColor: T.paper }}>
          {/* The navy header: nameplate, folio line, red line under it */}
          {/* Date row and its white line taken out, band tightened (Lucas). */}
          {/* The red line moved off the band, down under David's note (Lucas). */}
          {/* David's header, as the front page has it since Nic's 3472a6e
              (2026-12-01): edition line, the name, a short red rule, the
              promise in Times (home.css .mast-*). The front page's soft radial
              lift is left out; most mail apps drop background images. */}
          <Section style={{ backgroundColor: T.navy, padding: '28px 44px 28px', textAlign: 'center' }}>
            <Text style={{ margin: '0 0 10px', paddingLeft: '0.32em', fontFamily: T.sans, fontSize: '12px', lineHeight: '1', fontWeight: 500, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#FFFFFF' }}>
              Los Angeles Edition
            </Text>
            <Text style={{ margin: 0, fontFamily: T.times, fontSize: '54px', lineHeight: '0.95', fontWeight: 700, letterSpacing: '-0.02em', color: '#FFFFFF' }}>
              Atlas <span style={{ color: T.red }}>Brief</span>
            </Text>
            <table role="presentation" align="center" cellPadding={0} cellSpacing={0} border={0} style={{ margin: '14px auto 0' }}>
              <tbody>
                <tr>
                  <td style={{ width: '96px', height: '3px', lineHeight: '3px', fontSize: '0', backgroundColor: T.red }}>&nbsp;</td>
                </tr>
              </tbody>
            </table>
            <Text style={{ margin: '12px 0 0', fontFamily: T.times, fontSize: '19px', lineHeight: '1.3', color: 'rgba(255,255,255,0.88)' }}>
              Who bought it. What they paid. Why it matters.
            </Text>
          </Section>

          {/* David's note */}
          <Section style={{ padding: '32px 44px 30px' }}>
            <Text style={{ ...body, margin: 0 }}>Hi {greeting},</Text>
            {introParas.map((p, i) => (
              <Text key={i} style={{ ...body, margin: '14px 0 0' }}>{p}</Text>
            ))}
          </Section>

          {deals.length > 0 ? (
            <Section style={{ padding: '0 44px' }}>
              <Hr style={{ borderColor: T.red, borderTopWidth: '4px', margin: 0 }} />
            </Section>
          ) : null}
          {deals.map((deal, i) => <Take5Story key={i} deal={deal} lead={i === 0} />)}

          {/* Footer */}
          <Section style={{ padding: '0 44px' }}>
            <Hr style={{ borderColor: T.navy, borderTopWidth: '2px', margin: 0 }} />
          </Section>
          <Section style={{ padding: '22px 44px 32px' }}>
            <Text style={{ margin: 0, fontFamily: T.times, fontSize: '22px', lineHeight: '1', fontWeight: 700, color: T.navy }}>
              Atlas <span style={{ color: T.red }}>Brief</span>
            </Text>
            <Text style={{ margin: '12px 0 0', fontFamily: T.sans, fontSize: '12px', lineHeight: '1.6', color: T.muted }}>
              <Link href={unsubscribeUrl} style={{ color: T.muted, textDecoration: 'underline' }}>Unsubscribe</Link>
              {mailingAddress ? <>{' · '}{mailingAddress}</> : null}
            </Text>
            <Text style={{ margin: '14px 0 0', fontFamily: T.sans, fontSize: '11px', lineHeight: '1.55', color: T.muted }}>
              <b>DISCLAIMER:</b> These analyses represent operator observations and opinions based on market
              research and deal data. This is not investment advice, financial advice, or a recommendation to
              buy or sell any property. Consult qualified professionals before making investment decisions.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export function RoundupEmail(props: RoundupEmailProps) {
  if (ROUNDUP_TAKE === 5) return <RoundupEmailTake5 {...props} />
  if (ROUNDUP_TAKE === 4) return <RoundupEmailTake4 {...props} />
  if (ROUNDUP_TAKE === 3) return <RoundupEmailTake3 {...props} />
  return ROUNDUP_TAKE === 2 ? <RoundupEmailTake2 {...props} /> : <RoundupEmailTake1 {...props} />
}

function RoundupEmailTake1({
  dateline,
  greeting,
  intro,
  deals,
  unsubscribeUrl,
}: RoundupEmailProps) {
  const previewText = intro.split(/\n+/)[0]?.slice(0, 140) || 'This week from Atlas Brief'
  const introParas = intro.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)

  return (
    <Html lang="en">
      <Head />
      <Preview>{previewText}</Preview>
      <Body
        style={{
          backgroundColor: C.bg,
          margin: 0,
          padding: '24px 0',
          fontFamily: C.serif,
          color: C.ink,
        }}
      >
        <Container
          style={{
            width: '100%',
            maxWidth: '560px',
            margin: '0 auto',
            backgroundColor: C.paper,
            border: `1px solid ${C.rule}`,
          }}
        >
          {/* Masthead */}
          <Section style={{ padding: '28px 32px 18px', textAlign: 'center' }}>
            <Text
              style={{
                fontFamily: C.mono,
                fontSize: '10px',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: C.muted,
                margin: '0 0 8px',
              }}
            >
              The Atlas Dispatch
            </Text>
            <Text style={{ fontFamily: C.serif, fontSize: '40px', lineHeight: '1', color: C.ink, margin: 0 }}>
              Atlas <span style={{ fontStyle: 'italic' }}>Brief</span>
            </Text>
            <Text
              style={{
                fontFamily: C.mono,
                fontSize: '11px',
                letterSpacing: '0.08em',
                color: C.muted,
                margin: '10px 0 0',
              }}
            >
              {dateline}
            </Text>
          </Section>

          <Hr style={{ borderColor: C.ink, borderTopWidth: '1px', margin: 0 }} />

          {/* David's note */}
          <Section style={{ padding: '22px 32px 0' }}>
            <Text style={{ fontFamily: C.serif, fontSize: '17px', lineHeight: '1.55', color: C.inkSoft, margin: 0 }}>
              Hi {greeting},
            </Text>
            {introParas.map((p, i) => (
              <Text
                key={i}
                style={{ fontFamily: C.serif, fontSize: '17px', lineHeight: '1.55', color: C.inkSoft, margin: '14px 0 0' }}
              >
                {p}
              </Text>
            ))}
          </Section>

          {deals.map((deal, i) => (
            <DealBlock key={i} deal={deal} last={i === deals.length - 1} />
          ))}

          <Hr style={{ borderColor: C.rule, borderTopWidth: '1px', margin: '28px 0 0' }} />

          {/* Footer */}
          <Section style={{ padding: '18px 32px 28px' }}>
            <Text
              style={{
                fontFamily: C.mono,
                fontSize: '10px',
                lineHeight: '1.6',
                letterSpacing: '0.04em',
                color: C.muted,
                margin: 0,
              }}
            >
              David Safai, Editor and Publisher · Atlas Brief · Los Angeles
            </Text>
            <Text style={{ fontFamily: C.mono, fontSize: '10px', color: C.muted, margin: '10px 0 0' }}>
              <Link href={unsubscribeUrl} style={{ color: C.accent }}>
                Unsubscribe
              </Link>
            </Text>
            <Text
              style={{
                fontFamily: C.serif,
                fontSize: '10px',
                lineHeight: '1.5',
                color: C.muted,
                margin: '16px 0 0',
                paddingTop: '14px',
                borderTop: `1px solid ${C.rule}`,
              }}
            >
              <b>DISCLAIMER:</b> These analyses represent operator observations and opinions based on market
              research and deal data. This is not investment advice, financial advice, or a recommendation to
              buy or sell any property. Consult qualified professionals before making investment decisions.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default RoundupEmail
