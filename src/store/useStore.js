import { create } from 'zustand'
import { mockMatches } from '../data/mockMatches'

const useStore = create((set, get) => ({
  // Matches
  matches: mockMatches,

  // Selected match (for bottom sheet)
  selectedMatch: null,
  setSelectedMatch: (match) => set({ selectedMatch: match }),

  // Trip
  tripMatchIds: [],
  toggleTrip: (id) =>
    set((state) => ({
      tripMatchIds: state.tripMatchIds.includes(id)
        ? state.tripMatchIds.filter((m) => m !== id)
        : [...state.tripMatchIds, id],
    })),

  // Filters
  filters: {
    activeLeagues: [],
    dateRange: { from: null, to: null },
  },
  setLeagueFilter: (leagues) =>
    set((state) => ({ filters: { ...state.filters, activeLeagues: leagues } })),
  setDateRange: (from, to) =>
    set((state) => ({ filters: { ...state.filters, dateRange: { from, to } } })),

  // Derived: filtered matches
  getFilteredMatches: () => {
    const { matches, filters } = get()
    const { activeLeagues, dateRange } = filters

    return matches.filter((match) => {
      if (activeLeagues.length > 0 && !activeLeagues.includes(match.competition)) {
        return false
      }
      if (dateRange.from && match.date < dateRange.from) return false
      if (dateRange.to && match.date > dateRange.to) return false
      return true
    })
  },
}))

export default useStore
