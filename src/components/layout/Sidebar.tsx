import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Album } from '../../types'
import { albumGradient } from '../../utils/colors'

interface Props {
  isOpen: boolean
  onToggle: () => void
  recentAlbums: Album[]
  onSelectAlbum: (album: Album) => void
}

function NavItem({ icon, label, children }: { icon: React.ReactNode; label: string; children?: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-3 w-full px-4 py-2.5 hover:bg-white/5 rounded-lg transition-colors text-sm text-white/80 hover:text-white"
      >
        <span className="text-rap-muted">{icon}</span>
        <span className="flex-1 text-left">{label}</span>
        {children && (
          <svg className={`w-4 h-4 text-rap-muted transition-transform ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </button>
      <AnimatePresence>
        {open && children && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Sidebar({ isOpen, onToggle, recentAlbums, onSelectAlbum }: Props) {
  const contacts = ['Kalash Criminel', 'Sofiane', 'Lacrim', 'Sadek', 'Freeze Corleone']

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={onToggle}
        className="fixed left-0 top-1/2 -translate-y-1/2 z-40 bg-rap-surface border border-rap-border rounded-r-xl w-8 h-14 flex items-center justify-center hover:bg-white/5 transition-colors"
      >
        <svg className={`w-4 h-4 text-white transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Sidebar panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: -260, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -260, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 bottom-0 w-52 bg-rap-surface border-r border-rap-border z-30 flex flex-col pt-16 pb-6 overflow-y-auto"
          >
            {/* Profile */}
            <div className="px-4 mb-4">
              <p className="text-[10px] uppercase tracking-widest text-rap-muted mb-3">Profil</p>
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-full border-2 border-rap-border bg-rap-card flex items-center justify-center">
                  <svg className="w-6 h-6 text-rap-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span className="text-sm text-white">Pseudo</span>
              </div>
            </div>

            <div className="border-t border-rap-border mx-4 mb-2" />

            {/* Recent */}
            <NavItem
              icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              label="Récent"
            >
              <ul className="py-1 pl-10 pr-3 space-y-1">
                {recentAlbums.slice(0, 4).map(a => (
                  <li key={a.id}>
                    <button
                      onClick={() => onSelectAlbum(a)}
                      className="flex items-center gap-2 w-full py-1 hover:text-white text-white/60 transition-colors text-xs text-left"
                    >
                      <span className="w-5 h-5 rounded flex-shrink-0" style={{ background: albumGradient(a.coverColors) }} />
                      <span className="truncate">{a.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </NavItem>

            {/* Playlists */}
            <NavItem
              icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7" /></svg>}
              label="Mes playlists"
            >
              <ul className="py-1 pl-10 pr-3 space-y-1 text-xs text-white/60">
                <li className="py-1">Classiques 90s</li>
                <li className="py-1">Nouvelle vague</li>
                <li className="py-1">Dark trap</li>
              </ul>
            </NavItem>

            {/* Contacts */}
            <NavItem
              icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
              label="Contact"
            >
              <ul className="py-1 pl-8 pr-3 space-y-2 max-h-36 overflow-y-auto">
                {contacts.map(c => (
                  <li key={c} className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full border border-rap-border bg-rap-card flex-shrink-0" />
                    <span className="text-xs text-white/60">{c}</span>
                  </li>
                ))}
              </ul>
            </NavItem>

            <div className="border-t border-rap-border mx-4 my-2" />

            {/* Account & settings */}
            <NavItem
              icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
              label="Compte"
            />
            <NavItem
              icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
              label="Réglage"
            />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
