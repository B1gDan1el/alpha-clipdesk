import { useMemo, useState } from 'react'
import './App.css'

/*
  Alpha ClipDesk — starter v0
  Built as the learning project for big Dan's React + TypeScript path.

  Lesson 1 (Sunday session) will walk through:
  1. Components and props — splitting this file into QueueCard, CaptionBuilder, etc.
  2. State with useState — the checklist and caption inputs below.
  3. Rendering lists with .map() — the posting queue.
  4. TypeScript types — QueueItem below, compared with Angular models.
*/

type QueueItem = {
  id: string
  time: string
  account: string
  title: string
  theme: string
  status: 'Ready' | 'Scheduled' | 'Needs caption'
}

const todaysQueue: QueueItem[] = [
  {
    id: 'thawne',
    time: '1:00 AM',
    account: '@big.d.a.n',
    title: 'Thawne',
    theme: 'Character moment',
    status: 'Scheduled',
  },
  {
    id: 'aang-emotional',
    time: '1:00 PM',
    account: '@don_a1pha',
    title: 'Aang emotional',
    theme: 'Emotional scene',
    status: 'Scheduled',
  },
  {
    id: 'aang-improv',
    time: '11:30 PM',
    account: '@don_a1pha',
    title: 'Aang improv',
    theme: 'Improv moment',
    status: 'Ready',
  },
]

const checklistItems = [
  'Header added to the video',
  'Caption written in my style',
  'Five hashtags added',
  'Liked from my other account',
  'Reposted from my other account',
  'Comment posted from my other account',
  'Facebook copy checked',
]

function App() {
  const [done, setDone] = useState<string[]>([
    'Header added to the video',
    'Caption written in my style',
    'Five hashtags added',
  ])
  const [description, setDescription] = useState(
    'Aang shows why his emotional moments hit differently — quiet, honest, and impossible to skip.',
  )
  const [topicalTags, setTopicalTags] = useState('#Aang #Avatar')

  const caption = useMemo(
    () =>
      `${description}\n\n⚠️ Copyright disclaimer: All footage and characters belong to their respective owners. This is fan-made content made for entertainment.\n\n${topicalTags} #fyp #viralvideo #explore`,
    [description, topicalTags],
  )

  function toggleChecklistItem(item: string) {
    setDone((current) =>
      current.includes(item)
        ? current.filter((entry) => entry !== item)
        : [...current, item],
    )
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">A</span>
          <div>
            <strong>Alpha ClipDesk</strong>
            <small>Creator operations, without the chaos</small>
          </div>
        </div>
        <span className="pill">Starter v0 · Demo data</span>
      </header>

      <section className="hero">
        <p className="eyebrow">Built for a three-post day</p>
        <h1>Your posting day, handled.</h1>
        <p className="hero-copy">
          Queue the clip, build the caption, run the engagement checklist, and
          learn what actually performed — all in one desk.
        </p>
        <div className="stats" aria-label="Demo performance snapshot">
          <div>
            <strong>3</strong>
            <span>posts today</span>
          </div>
          <div>
            <strong>2</strong>
            <span>accounts</span>
          </div>
          <div>
            <strong>{done.length}/{checklistItems.length}</strong>
            <span>checks done</span>
          </div>
        </div>
      </section>

      <section className="panel" aria-labelledby="queue-heading">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Today&apos;s queue</p>
            <h2 id="queue-heading">1 AM · 1 PM · 11:30 PM</h2>
          </div>
          <button type="button" className="primary-button">
            + Add clip
          </button>
        </div>

        <div className="queue-grid">
          {todaysQueue.map((item) => (
            <article className="queue-card" key={item.id}>
              <div className="video-frame">
                <span className="video-header">{item.title}</span>
                <span className="play" aria-hidden="true">▶</span>
              </div>
              <div className="queue-meta">
                <span>{item.time}</span>
                <span>{item.account}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.theme}</p>
              <span className="status">{item.status}</span>
            </article>
          ))}
        </div>
      </section>

      <div className="two-column">
        <section className="panel" aria-labelledby="caption-heading">
          <p className="eyebrow">Caption builder</p>
          <h2 id="caption-heading">Your style, every time</h2>

          <label htmlFor="description">Descriptive paragraph</label>
          <textarea
            id="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={4}
          />

          <label htmlFor="tags">Two topical hashtags</label>
          <input
            id="tags"
            value={topicalTags}
            onChange={(event) => setTopicalTags(event.target.value)}
          />

          <label htmlFor="caption-preview">Preview</label>
          <textarea id="caption-preview" value={caption} readOnly rows={9} />
        </section>

        <section className="panel" aria-labelledby="checklist-heading">
          <p className="eyebrow">After every drop</p>
          <h2 id="checklist-heading">Engagement checklist</h2>
          <p className="muted">
            Tap each step as you finish it. This is React state doing real work.
          </p>

          <div className="checklist">
            {checklistItems.map((item) => {
              const isDone = done.includes(item)
              return (
                <button
                  type="button"
                  key={item}
                  className={isDone ? 'check done' : 'check'}
                  onClick={() => toggleChecklistItem(item)}
                  aria-pressed={isDone}
                >
                  <span aria-hidden="true">{isDone ? '✓' : '○'}</span>
                  {item}
                </button>
              )
            })}
          </div>
        </section>
      </div>

      <section className="roadmap" aria-labelledby="roadmap-heading">
        <p className="eyebrow">Build path</p>
        <h2 id="roadmap-heading">From starter to shipped MVP</h2>
        <ol>
          <li><strong>Week 1 — React UI:</strong> components, forms, queue and checklist.</li>
          <li><strong>Week 2 — API + database:</strong> Node/Express, auth, saved clips and accounts.</li>
          <li><strong>Week 3 — Analytics + launch:</strong> performance charts, public demo, GitHub README and deploy.</li>
        </ol>
      </section>
    </main>
  )
}

export default App
