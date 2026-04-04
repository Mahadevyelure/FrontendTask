import { useMemo, useState } from 'react'
import './App.css'

const primary = '#4F46E5'

const navSections = [
  {
    heading: 'MY PROJECTS',
    items: ['Agents', 'AI Models', 'Library'],
  },
  {
    heading: 'ORCHESTRATOR',
    items: ['Published', 'Machines', 'Queues', 'Triggers', 'Jobs', 'Executions', 'Vault'],
  },
  {
    heading: 'ADMIN',
    items: ['Tenant', 'Integrations'],
  },
]

const knowledgeBases = Array.from({ length: 6 }, (_, idx) => ({
  id: idx + 1,
  title: 'Test',
  body: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
  createdOn: '14/07/2025',
}))

const Icon = ({ name }) => {
  const common = 'h-5 w-5 text-gray-500'
  switch (name) {
    case 'Agents':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="9" cy="9" r="3" />
          <circle cx="15" cy="9" r="3" />
          <path d="M4 19c0-3 2.5-5 5-5h6c2.5 0 5 2 5 5" strokeLinecap="round" />
        </svg>
      )
    case 'AI Models':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="4" y="4" width="7" height="7" rx="2" />
          <rect x="13" y="4" width="7" height="7" rx="2" />
          <rect x="4" y="13" width="7" height="7" rx="2" />
          <path d="M16.5 13.5l3 3m-3 0l3-3" strokeLinecap="round" />
        </svg>
      )
    case 'Library':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M6 4h3v16H6a2 2 0 01-2-2V6a2 2 0 012-2zm9 0h-3v16h3a2 2 0 002-2V6a2 2 0 00-2-2z" />
          <path d="M10 8h4" strokeLinecap="round" />
        </svg>
      )
    case 'Published':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M5 12l5 5L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'Machines':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 5V3m0 18v-2m7-7h2M3 12h2m12.95 5.95l1.4 1.4M4.65 4.65l1.4 1.4m12.9 0l-1.4 1.4M6.05 17.95l-1.4 1.4" strokeLinecap="round" />
        </svg>
      )
    case 'Queues':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="5" y="6" width="14" height="3" rx="1.5" />
          <rect x="5" y="11" width="14" height="3" rx="1.5" />
          <rect x="5" y="16" width="14" height="3" rx="1.5" />
        </svg>
      )
    case 'Triggers':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M5 12h7l-2 3m2-3l-2-3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="17" cy="12" r="3" />
        </svg>
      )
    case 'Jobs':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="4" y="7" width="16" height="11" rx="2" />
          <path d="M9 7V5h6v2" strokeLinecap="round" />
        </svg>
      )
    case 'Executions':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M6 4h12l-2 8H8l-2-8zm2 10h8l1 4H7l1-4z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'Vault':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="5" y="5" width="14" height="14" rx="2" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 9v6M9 12h6" strokeLinecap="round" />
        </svg>
      )
    case 'Knowledge Base':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M6 4h9a3 3 0 013 3v11a2 2 0 00-2-2H7a2 2 0 00-2 2V6a2 2 0 012-2z" />
          <path d="M9 8h6M9 12h6" strokeLinecap="round" />
        </svg>
      )
    case 'Key Store':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="9" cy="12" r="4" />
          <path d="M13 12h7m-3 0v3m0-3v-3" strokeLinecap="round" />
        </svg>
      )
    case 'Tenant':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 20h16l-2-9H6l-2 9zm3-9V4h10v7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'Integrations':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M7 7h10M7 12h10M7 17h10" strokeLinecap="round" />
          <circle cx="7" cy="7" r="2" />
          <circle cx="17" cy="12" r="2" />
          <circle cx="7" cy="17" r="2" />
        </svg>
      )
    default:
      return <span className="h-2 w-2 rounded-full bg-gray-400" aria-hidden />
  }
}

const Input = ({ icon, placeholder, className = '', inputClassName = '', ...props }) => (
  <label className={`relative block ${className}`}>
    {icon && (
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
        {icon}
      </span>
    )}
    <input
      className={`w-full rounded-lg border border-gray-200 bg-white px-3 py-2 pl-10 text-sm text-gray-800 outline-none ring-0 transition focus:border-gray-300 focus:shadow-[0_4px_14px_rgba(79,70,229,0.12)] ${inputClassName}`}
      placeholder={placeholder}
      {...props}
    />
  </label>
)

const Select = ({ label, required, options, placeholder }) => (
  <div className="space-y-2">
    <div className="text-sm font-medium text-gray-700">
      {label}
      {required && <span className="text-red-500">*</span>}
    </div>
    <div className="relative">
      <select
        className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none ring-0 transition focus:border-gray-300 focus:shadow-[0_6px_18px_rgba(79,70,229,0.14)]"
        defaultValue={options?.[0]?.value ?? ''}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </div>
)

const Sidebar = () => (
  <aside className="hidden w-64 flex-shrink-0 border-r border-gray-200 bg-white px-4 py-6 lg:block">
    <div className="mb-6 flex items-center gap-2 px-2 text-lg font-semibold text-[#0F172A]">
      <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3b1f82] to-[rgba(79,70,229,0.8)] text-white font-bold">
        λ
      </span>
      <span>Worcspace</span>
    </div>
    <div className="space-y-8">
      {navSections.map((section) => (
        <div key={section.heading} className="space-y-3">
          <p className="px-2 text-xs font-semibold tracking-wide text-gray-400">{section.heading}</p>
          <div className="space-y-1">
            {section.items.map((label) => {
              const isActive = label === 'Knowledge Base'
              return (
                <button
                  key={label}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-gray-50 ${
                    isActive ? 'bg-[rgba(79,70,229,0.08)] text-[#4F46E5] ring-1 ring-[rgba(79,70,229,0.25)]' : 'text-gray-700'
                  }`}
                >
                  <Icon name={label} />
                  <span>{label}</span>
                </button>
              )
            })}
          </div>
        </div>
      ))}
      <div className="space-y-3">
        <p className="px-2 text-xs font-semibold tracking-wide text-gray-400">DATA</p>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[#4F46E5] ring-1 ring-[rgba(79,70,229,0.25)] bg-[rgba(79,70,229,0.08)]">
          <Icon name="Knowledge Base" />
          <span>Knowledge Base</span>
        </button>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
          <Icon name="Key Store" />
          <span>Key Store</span>
        </button>
      </div>
    </div>
  </aside>
)

const Topbar = ({ onCreate }) => (
  <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-gradient-to-r from-[#2A1C71] via-[#3F2DA3] to-[#4F46E5] px-4 text-white shadow-sm">
    <div className="flex items-center gap-3">
      <div className="hidden items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur md:flex">
        <span>Workspace 1</span>
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.187l3.71-3.956a.75.75 0 111.08 1.04l-4.24 4.52a.75.75 0 01-1.08 0l-4.24-4.52a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      <div className="relative w-72 max-w-sm">
        <Input
          placeholder="Search..."
          icon={<SearchIcon className="h-4 w-4 text-white/70" />}
          inputClassName="bg-white/10 border-white/25 text-white placeholder:text-white/70 focus:border-white/50 focus:shadow-[0_6px_18px_rgba(255,255,255,0.25)]"
        />
      </div>
    </div>
    <div className="flex items-center gap-3">
      <IconButton label="Keyboard" icon={<kbd className="rounded bg-white/10 px-2 text-xs">⌘K</kbd>} />
      <IconButton label="Help" icon={<BellIcon />} />
      <IconButton label="Notifications" icon={<HelpIcon />} />
      <button className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-semibold">GK</button>
    </div>
  </header>
)

const IconButton = ({ icon, label }) => (
  <button
    title={label}
    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-white/50 hover:bg-white/20"
  >
    {icon}
  </button>
)

const SearchIcon = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M8.5 3.5a5 5 0 015 5c0 1.2-.42 2.3-1.12 3.16l3.21 3.21-1.06 1.06-3.21-3.21A5 5 0 118.5 3.5z" />
  </svg>
)

const BellIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
    <path d="M12 5a5 5 0 00-5 5v3.5l-1.5 1.5h13L17 13.5V10a5 5 0 00-5-5z" strokeLinecap="round" />
    <path d="M9.5 18a2.5 2.5 0 005 0" strokeLinecap="round" />
  </svg>
)

const HelpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.5 9.5a2.5 2.5 0 015 0c0 1.5-2.5 2-2.5 4" strokeLinecap="round" />
    <circle cx="12" cy="17" r=".75" fill="currentColor" stroke="none" />
  </svg>
)

const Card = ({ item }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(79,70,229,0.12)]">
    <div className="flex items-start justify-between">
      <h3 className="text-lg font-semibold text-[#0F172A]">{item.title}</h3>
      <button className="text-gray-400 transition hover:text-gray-600" aria-label="More actions">
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
          <path d="M10 3a1.25 1.25 0 110 2.5A1.25 1.25 0 0110 3zm0 5.75a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zm0 5.75a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z" />
        </svg>
      </button>
    </div>
    <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.body}</p>
    <div className="mt-6 flex items-center justify-between text-xs text-gray-500">
      <span className="font-medium">Created On: {item.createdOn}</span>
      <span className="mx-4 h-[1px] flex-1 bg-gray-200" aria-hidden />
    </div>
  </div>
)

const EmptyState = () => (
  <div className="flex h-[420px] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-gray-200 bg-white/70 text-center text-gray-500">
    <svg viewBox="0 0 64 64" fill="none" className="h-16 w-16 text-gray-300">
      <rect x="10" y="14" width="40" height="36" rx="6" stroke="currentColor" strokeWidth="3" />
      <path d="M22 24h20M22 32h12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
    <p className="text-sm font-medium">No Knowledge Bases Found</p>
  </div>
)

const Drawer = ({ open, onClose }) => {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/30 backdrop-blur-sm">
      <div className="drawer-slide h-full w-full max-w-[520px] overflow-y-auto bg-white px-8 py-10 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-[#0F172A]">Create New Knowledge Base</h2>
            <p className="text-sm text-gray-500">Best for quick answers from documents, websites and text files.</p>
          </div>
          <button onClick={onClose} className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100" aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mt-8 space-y-6">
          <div className="space-y-2">
            <div className="text-sm font-medium text-gray-700">
              Name (Cannot be edited later)<span className="text-red-500">*</span>
            </div>
            <Input placeholder="Name" />
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium text-gray-700">Description</div>
            <textarea
              placeholder="Description"
              rows="4"
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none ring-0 transition focus:border-gray-300 focus:shadow-[0_6px_18px_rgba(79,70,229,0.14)]"
            />
          </div>

          <Select label="Vector Store" required options={[{ label: 'Qdrant', value: 'qdrant' }, { label: 'Pinecone', value: 'pinecone' }]} />

          <Select
            label="LLM Embedding Model"
            required
            options={[{ label: 'text-embedding-ada-002', value: 'ada002' }, { label: 'text-embedding-3-large', value: 'embed3' }]}
          />
        </div>

        <div className="mt-8 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg bg-[#4F46E5] px-5 py-2 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(79,70,229,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(79,70,229,0.4)]"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [showDrawer, setShowDrawer] = useState(false)
  const hasData = useMemo(() => knowledgeBases.length > 0, [])

  return (
    <div className="min-h-screen bg-[#F7F8FB] text-[#0F172A]">
      <Topbar onCreate={() => setShowDrawer(true)} />
      <div className="flex">
        <Sidebar />

        <main className="flex-1 px-4 pb-10 lg:px-8">
          <div className="mx-auto max-w-7xl pt-6">
            <div className="mb-4">
              <h1 className="text-2xl font-semibold text-[#0F172A]">Knowledge Base</h1>
            </div>

            <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="w-full md:max-w-xs">
                <Input placeholder="Search..." icon={<SearchIcon className="h-4 w-4 text-gray-400" />} />
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowDrawer(true)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(79,70,229,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(79,70,229,0.35)]"
                >
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                    <path strokeLinecap="round" d="M10 4v12M4 10h12" />
                  </svg>
                  Create New
                </button>
              </div>
            </div>

            {hasData ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {knowledgeBases.map((kb) => (
                  <Card key={kb.id} item={kb} />
                ))}
              </div>
            ) : (
              <EmptyState />
            )}

            <div className="mt-8 flex flex-col gap-3 text-sm text-gray-500 md:flex-row md:items-center md:justify-between">
              <span>{hasData ? '6 rows' : '0 row(s)'}</span>
              <div className="flex items-center gap-3">
                <span>Rows per page</span>
                <select className="rounded border border-gray-200 bg-white px-2 py-1 text-sm text-gray-700">
                  <option>10</option>
                  <option>20</option>
                  <option>30</option>
                </select>
                <span className="text-gray-700">page 1 of 1</span>
                <div className="flex items-center gap-2">
                  {['«', '‹', '›', '»'].map((symbol) => (
                    <button key={symbol} className="flex h-8 w-8 items-center justify-center rounded border border-gray-200 bg-white text-sm text-gray-700 transition hover:bg-gray-50">
                      {symbol}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Drawer open={showDrawer} onClose={() => setShowDrawer(false)} />
    </div>
  )
}
