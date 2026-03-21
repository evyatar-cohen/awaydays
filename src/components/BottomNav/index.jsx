import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/globe', label: 'Globe', icon: '🌍' },
  { to: '/list',  label: 'Matches', icon: '📋' },
  { to: '/trip',  label: 'My Trip', icon: '✈️' },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex safe-area-inset-bottom">
      {tabs.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex-1 flex flex-col items-center justify-center py-3 text-xs gap-1 transition-colors ${
              isActive ? 'text-blue-600' : 'text-gray-400'
            }`
          }
        >
          <span className="text-xl">{icon}</span>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
