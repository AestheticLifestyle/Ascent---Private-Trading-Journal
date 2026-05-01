import { useEffect, useState } from "react";
import { BIG_EVENTS } from "../lib/bigEvents.js";

/**
 * Reads upcoming major economic events from a manually curated list
 * (see src/lib/bigEvents.js). No API, no CORS, no rate limits —
 * every date comes directly from Fed / BLS / BEA calendars.
 *
 * Returns { events, loading, error, stale, hasKey }. `loading` is always
 * false after mount, `error` is null, `stale` is false. The list re-filters
 * every minute so events roll off as they pass.
 */
export function useEconomicCalendar({ daysAhead = 14, maxEvents = 6 } = {}) {
  const [events, setEvents] = useState(() => filterUpcoming(daysAhead, maxEvents));

  useEffect(() => {
    const refresh = () => setEvents(filterUpcoming(daysAhead, maxEvents));
    refresh();
    // Re-filter every minute so "imminent" / "past" status stays current.
    const id = setInterval(refresh, 60 * 1000);
    return () => clearInterval(id);
  }, [daysAhead, maxEvents]);

  return { events, loading: false, error: null, stale: false, hasKey: true };
}

function filterUpcoming(daysAhead, maxEvents) {
  const now = Date.now();
  const horizon = now + daysAhead * 24 * 60 * 60 * 1000;
  // Allow events up to 1 hour old to still show (so you see "just passed" events).
  const earliest = now - 60 * 60 * 1000;

  return BIG_EVENTS
    .map(e => ({ ...e, _ts: new Date(e.time).getTime() }))
    .filter(e => e._ts >= earliest && e._ts <= horizon)
    .sort((a, b) => a._ts - b._ts)
    .slice(0, maxEvents)
    .map(({ _ts, ...e }) => e); // strip the temp field
}
