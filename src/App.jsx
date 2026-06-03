import { useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import {
  CircleMarker,
  MapContainer,
  Marker,
  Polygon,
  Popup,
  TileLayer,
  Tooltip,
} from 'react-leaflet'
import {
  CalendarClock,
  Landmark,
  MapPinned,
  PanelLeft,
  PanelRight,
  RotateCcw,
  Volume2,
} from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import './App.css'
import { civilizations, pyramidSites, timelineEvents } from './data/civilizations'
import {
  aztecGods,
  influenceArrows,
  mayaGods,
  religionCultures,
  religionThemes,
} from './data/religion'

const START_YEAR = -1600
const END_YEAR = 1521
const YEAR_STEP = 25
const cultureColorMap = new Map(
  [
    ...civilizations.map((civilization) => [
      civilization.id,
      civilization.color,
    ]),
    ['cholula', '#b45309'],
    ['coba', '#0f766e'],
    ['belize-maya', '#2563eb'],
    ['copan', '#4f46e5'],
    ['nahua', '#dc2626'],
    ['totonac', '#0891b2'],
    ['western', '#65a30d'],
    ['purepecha', '#9333ea'],
  ],
)
const pyramidMap = new Map(pyramidSites.map((pyramid) => [pyramid.id, pyramid]))

// AI_CHANGE:
// Tool: Codex
// Model: GPT-5
// Timestamp: 2026-06-02T20:26:35-04:00
// Purpose: Generates rounded region overlays and color/scale-aware map and timeline markers.
// Reason: The map needed more natural cultural borders, clearer event color coding, and pyramid icons sized roughly by monument scale.
function createPyramidIcon(pyramid) {
  const size = pyramid.markerSize
  const color = cultureColorMap.get(pyramid.cultureId) ?? '#f2c14e'

  return L.divIcon({
    className: 'pyramid-marker-shell',
    html: `<div class="pyramid-marker" style="--marker-size:${size}px; --marker-color:${color};" aria-hidden="true"><div class="pyramid-marker-shape"></div></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size * 0.84],
    popupAnchor: [0, -size * 0.72],
    tooltipAnchor: [0, -size * 0.72],
  })
}

function smoothPolygon(points, iterations = 2) {
  let smoothed = points

  for (let pass = 0; pass < iterations; pass += 1) {
    smoothed = smoothed.flatMap((point, index) => {
      const next = smoothed[(index + 1) % smoothed.length]
      return [
        [
          point[0] * 0.78 + next[0] * 0.22,
          point[1] * 0.78 + next[1] * 0.22,
        ],
        [
          point[0] * 0.22 + next[0] * 0.78,
          point[1] * 0.22 + next[1] * 0.78,
        ],
      ]
    })
  }

  return smoothed
}

function getEventColor(event) {
  if (event.pyramidId) {
    const pyramid = pyramidMap.get(event.pyramidId)
    return cultureColorMap.get(pyramid?.cultureId) ?? '#f2c14e'
  }

  return cultureColorMap.get(event.cultureId) ?? '#f2c14e'
}

function formatYear(year) {
  if (year < 0) return `${Math.abs(year).toLocaleString()} BCE`
  if (year === 0) return '1 BCE / 1 CE'
  return `${year.toLocaleString()} CE`
}

function clampYear(year) {
  return Math.min(END_YEAR, Math.max(START_YEAR, year))
}

// AI_CHANGE:
// Tool: Codex
// Model: GPT-5
// Timestamp: 2026-06-03T13:07:12-04:00
// Purpose: Allows the app to open directly to the Religion view from a query parameter.
// Reason: The pronunciation controls live below the Religion tab, and deep-linking makes the view easier to verify and share.
function getInitialView() {
  if (typeof window === 'undefined') return 'map'
  return new URLSearchParams(window.location.search).get('view') === 'religion'
    ? 'religion'
    : 'map'
}

// AI_CHANGE:
// Tool: Codex
// Model: GPT-5
// Timestamp: 2026-06-03T14:08:16-04:00
// Purpose: Renders historically sourced deity depiction images in checklist cards.
// Reason: Users asked for actual public-domain or source-based depictions instead of generated symbolic artwork.
function renderDeityDepiction(god) {
  if (!god.depiction) return null

  return (
    <figure className="deity-depiction">
      <img src={god.depiction.src} alt={god.depiction.alt} loading="lazy" />
      <figcaption>{god.depiction.source}</figcaption>
    </figure>
  )
}

function getIntensity(civilization, year) {
  if (year < civilization.start || year > civilization.end) return 0
  const [peakStart, peakEnd] = civilization.peak
  if (year >= peakStart && year <= peakEnd) return 1

  const distanceToPeak =
    year < peakStart ? peakStart - year : year - peakEnd
  const span =
    year < peakStart
      ? peakStart - civilization.start
      : civilization.end - peakEnd

  return Math.max(0.48, 1 - distanceToPeak / Math.max(span, 1) * 0.45)
}

function App() {
  const [year, setYear] = useState(START_YEAR)
  const [view, setView] = useState(getInitialView)
  const [selectedTheme, setSelectedTheme] = useState('rain')
  const [inspectorSide, setInspectorSide] = useState('left')
  const [speakingGod, setSpeakingGod] = useState('')
  const pronunciationAudioRef = useRef(null)
  const activeCivilizations = useMemo(
    () =>
      civilizations
        .map((civilization) => ({
          ...civilization,
          intensity: getIntensity(civilization, year),
          smoothedArea: smoothPolygon(civilization.area),
          activeCities: civilization.cities.filter(
            (city) =>
              year >= city.start && (city.end === undefined || year <= city.end),
          ),
        }))
        .filter((civilization) => civilization.intensity > 0),
    [year],
  )

  const currentEvents = timelineEvents.filter(
    (event) => Math.abs(event.year - year) <= 75,
  )
  const activePyramids = useMemo(
    () => pyramidSites.filter((pyramid) => year >= pyramid.start),
    [year],
  )

  function shiftYear(amount) {
    setYear((current) => clampYear(current + amount))
  }

  function switchView(nextView) {
    setView(nextView)

    const url = new URL(window.location.href)
    if (nextView === 'religion') {
      url.searchParams.set('view', 'religion')
    } else {
      url.searchParams.delete('view')
    }
    window.history.replaceState(null, '', url)
  }

  // AI_CHANGE:
  // Tool: Codex
  // Model: GPT-5
  // Timestamp: 2026-06-02T19:58:15-04:00
  // Purpose: Distinguishes pyramid construction milestones inside the timeline controls.
  // Reason: Pyramid events need to be readable as a monument-building layer without adding a separate view yet.
  function getEventClassName(event, active) {
    return [
      'event-pill',
      event.type === 'pyramid' ? 'pyramid-event' : '',
      active ? 'active' : '',
    ]
      .filter(Boolean)
      .join(' ')
  }

  function renderViewNav() {
    return (
      <nav className="view-tabs" aria-label="App views">
        <button
          type="button"
          className={view === 'map' ? 'active' : ''}
          aria-pressed={view === 'map'}
          onClick={() => switchView('map')}
        >
          Map
        </button>
        <button
          type="button"
          className={view === 'religion' ? 'active' : ''}
          aria-pressed={view === 'religion'}
          onClick={() => switchView('religion')}
        >
          Religion
        </button>
      </nav>
    )
  }

  // AI_CHANGE:
  // Tool: Codex
  // Model: GPT-5
  // Timestamp: 2026-06-03T12:50:11-04:00
  // Purpose: Plays Aztec deity name pronunciations from checklist cards using bundled audio clips.
  // Reason: The Religion view needs reliable pronunciation playback in Preview, with browser speech as a fallback.
  function playSpeechFallback(god) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setSpeakingGod('')
      return
    }

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(god.pronunciation)
    utterance.lang = 'es-MX'
    utterance.rate = 0.82
    utterance.pitch = 0.95
    utterance.onend = () => setSpeakingGod('')
    utterance.onerror = () => setSpeakingGod('')
    setSpeakingGod(god.name)
    window.speechSynthesis.speak(utterance)
  }

  function speakGodName(god) {
    if (pronunciationAudioRef.current) {
      pronunciationAudioRef.current.pause()
      pronunciationAudioRef.current.currentTime = 0
      pronunciationAudioRef.current = null
    }
    window.speechSynthesis?.cancel()
    setSpeakingGod(god.name)

    if (god.audioSrc && typeof Audio !== 'undefined') {
      const audio = new Audio(god.audioSrc)
      pronunciationAudioRef.current = audio
      audio.onended = () => {
        if (pronunciationAudioRef.current === audio) {
          pronunciationAudioRef.current = null
          setSpeakingGod('')
        }
      }
      audio.onerror = () => {
        if (pronunciationAudioRef.current === audio) {
          pronunciationAudioRef.current = null
          playSpeechFallback(god)
        }
      }
      audio.play().catch(() => {
        if (pronunciationAudioRef.current === audio) {
          pronunciationAudioRef.current = null
          playSpeechFallback(god)
        }
      })
      return
    }

    playSpeechFallback(god)
  }

  // AI_CHANGE:
  // Tool: Codex
  // Model: GPT-5
  // Timestamp: 2026-06-03T13:28:36-04:00
  // Purpose: Reuses the deity checklist card for both Aztec/Mexica and Maya god groups.
  // Reason: The Religion view needs matching checklist cards with the same pronunciation controls and visual treatment.
  function renderDeityChecklist({ ariaLabel, eyebrow, gods, title }) {
    return (
      <section className="deity-checklist-panel" aria-label={ariaLabel}>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <div className="deity-checklist-grid">
          {gods.map((god) => (
            <article key={god.name}>
              {renderDeityDepiction(god)}
              <div className="deity-card-heading">
                <strong>{god.name}</strong>
                <button
                  type="button"
                  className={speakingGod === god.name ? 'speaking' : ''}
                  onClick={() => speakGodName(god)}
                  aria-label={`Play pronunciation for ${god.name}`}
                  title={`Play pronunciation: ${god.pronunciation}`}
                >
                  <Volume2 size={15} />
                </button>
              </div>
              <p>{god.role}</p>
              <span>{god.theme}</span>
            </article>
          ))}
        </div>
      </section>
    )
  }

  if (view === 'religion') {
    return (
      <main className="religion-shell">
        {renderViewNav()}
        <section className="religion-hero">
          <div>
            <p className="eyebrow">Religion</p>
            <h1>Shared Themes, Local Gods</h1>
            <p>
              A hybrid timeline and network matrix for comparing related
              Mesoamerican religious roles without turning them into one simple
              family tree.
            </p>
          </div>
          <aside className="caution-panel">
            <strong>Important caution</strong>
            <p>
              These were not all the same religion. They were related traditions
              with shared themes, borrowings, local versions, and changing
              identities over time.
            </p>
          </aside>
        </section>

        <section className="culture-flow" aria-label="Historical culture flow">
          {religionCultures.map((culture, index) => (
            <article key={culture.id}>
              <span>{culture.shortRange}</span>
              <strong>{culture.name}</strong>
              <small>{culture.range}</small>
              {index < religionCultures.length - 1 && (
                <i aria-hidden="true">→</i>
              )}
            </article>
          ))}
        </section>

        {/* AI_CHANGE:
        Tool: Codex
        Model: GPT-5
        Timestamp: 2026-06-02T21:27:04-04:00
        Purpose: Removes the redundant Religion theme sidebar so the matrix can use the full view width.
        Reason: Theme labels already exist inside matrix rows, and the sidebar was taking space from the primary diagram. */}
        <section className="religion-layout full-matrix">
          <section className="pantheon-matrix" aria-label="Shared pantheon network matrix">
            <div className="matrix-grid culture-headings">
              <div></div>
              {religionCultures.map((culture) => (
                <strong key={culture.id}>{culture.name}</strong>
              ))}
            </div>

            {religionThemes.map((theme) => (
              <div
                className={`theme-row ${
                  selectedTheme === theme.id ? 'selected' : ''
                }`}
                key={theme.id}
              >
                <div className="theme-label">
                  <strong>{theme.name}</strong>
                  <span>{theme.guidance}</span>
                </div>
                {religionCultures.map((culture) => {
                  const cell = theme.cells[culture.id]
                  return (
                    <button
                      type="button"
                      className={`deity-node ${
                        cell.link ? `link-${cell.link}` : ''
                      }`}
                      key={`${theme.id}-${culture.id}`}
                      onClick={() => setSelectedTheme(theme.id)}
                    >
                      <span>{cell.title}</span>
                      <small>{cell.description}</small>
                    </button>
                  )
                })}
              </div>
            ))}
          </section>
        </section>

        <section className="influence-panel" aria-label="Influence arrows">
          <h2>Influence Arrows</h2>
          <div>
            {influenceArrows.map((arrow) => (
              <article className={`influence-card ${arrow.type}`} key={arrow.from}>
                <strong>
                  {arrow.from} <span>→</span> {arrow.to}
                </strong>
                <p>{arrow.note}</p>
              </article>
            ))}
          </div>
        </section>

        {renderDeityChecklist({
          ariaLabel: 'Maya deity checklist',
          eyebrow: 'Maya Checklist',
          gods: mayaGods,
          title: 'Named Gods Included',
        })}

        {renderDeityChecklist({
          ariaLabel: 'Aztec deity checklist',
          eyebrow: 'Aztec / Mexica Checklist',
          gods: aztecGods,
          title: 'Named Gods Included',
        })}
      </main>
    )
  }

  // AI_CHANGE:
  // Tool: Codex
  // Model: GPT-5
  // Timestamp: 2026-06-02T19:50:08-04:00
  // Purpose: Builds the first interactive Mesoamerican history view with a map and scrollable timeline.
  // Reason: The app needs an initial experience where civilization regions and cities update as users move through history.
  return (
    <main
      className="app-shell"
      onWheel={(event) => {
        if (Math.abs(event.deltaY) < 8) return
        shiftYear(event.deltaY > 0 ? YEAR_STEP : -YEAR_STEP)
      }}
    >
      {renderViewNav()}
      <section className="map-stage" aria-label="Mesoamerican map timeline">
        <MapContainer
          center={[17.3, -91.3]}
          zoom={6}
          minZoom={5}
          maxZoom={9}
          maxBounds={[
            [7.4, -107],
            [24.8, -75.5],
          ]}
          className="history-map"
          scrollWheelZoom
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {activeCivilizations.map((civilization) => (
            <Polygon
              key={civilization.id}
              positions={civilization.smoothedArea}
              pathOptions={{
                color: civilization.color,
                fillColor: civilization.color,
                fillOpacity: civilization.intensity * 0.28,
                opacity: 0.92,
                weight: 2.5,
              }}
            >
              <Tooltip sticky>
                <strong>{civilization.name}</strong>
                <span>{civilization.range}</span>
              </Tooltip>
              <Popup>
                <strong>{civilization.name}</strong>
                <p>{civilization.summary}</p>
              </Popup>
            </Polygon>
          ))}

          {activeCivilizations.flatMap((civilization) =>
            civilization.activeCities.map((city) => (
              <CircleMarker
                key={`${civilization.id}-${city.name}`}
                center={city.position}
                radius={city.major ? 7 : 5}
                pathOptions={{
                  color: '#fff8ea',
                  fillColor: civilization.color,
                  fillOpacity: 0.95,
                  opacity: 1,
                  weight: 2,
                }}
              >
                <Tooltip direction="top" offset={[0, -6]}>
                  <strong>{city.name}</strong>
                  <span>{civilization.name}</span>
                </Tooltip>
                <Popup>
                  <strong>{city.name}</strong>
                  <p>{city.note}</p>
                </Popup>
              </CircleMarker>
            )),
          )}

          {activePyramids.map((pyramid) => (
            <Marker
              key={pyramid.id}
              position={pyramid.position}
              icon={createPyramidIcon(pyramid)}
              zIndexOffset={650}
            >
              <Tooltip direction="top" offset={[0, -18]}>
                <strong>{pyramid.name}</strong>
                <span>{pyramid.site}</span>
              </Tooltip>
              <Popup>
                <strong>{pyramid.name}</strong>
                <p>{pyramid.site}</p>
                <p>{pyramid.note}</p>
                <p>{pyramid.sizeNote}</p>
                <p>Appears on timeline: {formatYear(pyramid.start)}</p>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        <header className="hud">
          <div>
            <p className="eyebrow">Mesoamerica Timeline Map</p>
            <h1>{formatYear(year)}</h1>
          </div>
          <button
            type="button"
            className="icon-button"
            onClick={() => setYear(START_YEAR)}
            aria-label="Reset to the first civilization"
            title="Reset to first civilization"
          >
            <RotateCcw size={20} />
          </button>
        </header>

        <aside
          className={`inspector inspector-${inspectorSide}`}
          aria-label="Current historical layers"
        >
          <div className="inspector-heading">
            <div>
              <MapPinned size={20} />
              <h2>Active Regions</h2>
            </div>
            {/* AI_CHANGE:
            Tool: Codex
            Model: GPT-5
            Timestamp: 2026-06-03T12:45:05-04:00
            Purpose: Adds a side-toggle control to the Active Regions map card.
            Reason: Users need to move the floating inspector between the left and right sides so it does not cover the map area they are studying. */}
            <button
              type="button"
              className="inspector-toggle"
              onClick={() =>
                setInspectorSide((side) => (side === 'left' ? 'right' : 'left'))
              }
              aria-label={`Move Active Regions card to the ${
                inspectorSide === 'left' ? 'right' : 'left'
              } side`}
              title={`Move to ${inspectorSide === 'left' ? 'right' : 'left'}`}
            >
              {inspectorSide === 'left' ? (
                <PanelRight size={18} />
              ) : (
                <PanelLeft size={18} />
              )}
            </button>
          </div>
          {activeCivilizations.length === 0 ? (
            <p className="quiet">Move forward to see complex societies emerge.</p>
          ) : (
            <div className="layer-list">
              {activeCivilizations.map((civilization) => (
                <article className="layer-card" key={civilization.id}>
                  <span
                    className="swatch"
                    style={{ backgroundColor: civilization.color }}
                    aria-hidden="true"
                  />
                  <div>
                    <h3>{civilization.name}</h3>
                    <p>{civilization.summary}</p>
                    <span>{civilization.activeCities.length} cities shown</span>
                  </div>
                </article>
              ))}
            </div>
          )}
          <p className="pyramid-count">
            <Landmark size={15} />
            {activePyramids.length} pyramids marked
          </p>
        </aside>
      </section>

      <section className="timeline-panel" aria-label="Timeline controls">
        <div className="year-control">
          <CalendarClock size={20} />
          <input
            type="range"
            min={START_YEAR}
            max={END_YEAR}
            step={YEAR_STEP}
            value={year}
            onChange={(event) => setYear(Number(event.target.value))}
            aria-label="Timeline year"
          />
          <output>{formatYear(year)}</output>
        </div>

        <div className="event-strip" aria-label="Scrollable historical timeline">
          {timelineEvents.map((event) => {
            const active = Math.abs(event.year - year) <= 75
            const eventColor = getEventColor(event)
            return (
              <button
                type="button"
                className={getEventClassName(event, active)}
                key={`${event.year}-${event.title}`}
                onClick={() => setYear(event.year)}
                style={{ '--event-color': eventColor }}
              >
                <span>{formatYear(event.year)}</span>
                {event.type === 'pyramid' && (
                  <small>
                    <Landmark size={13} />
                    {event.site}
                  </small>
                )}
                {event.title}
              </button>
            )
          })}
        </div>

        <div className="context-row">
          <p>
            Approximate cultural areas are drawn as teaching overlays, not
            excavation boundaries.
          </p>
          <p>
            {currentEvents.length
              ? currentEvents.map((event) => event.title).join(' / ')
              : 'Scroll the timeline or the map area to move through time.'}
          </p>
        </div>
      </section>
    </main>
  )
}

export default App
