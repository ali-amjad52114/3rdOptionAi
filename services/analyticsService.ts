import { AnalyticsEvent, PageVisit } from "../types";

const KEYS = {
  EVENTS: 'third_option_analytics_events',
};

// In-memory store for the current active page to calculate duration
let currentPageVisit: PageVisit | null = null;

export const analyticsService = {
  // --- Core Logging ---

  logEvent: (type: AnalyticsEvent['type'], label: string, metadata?: any) => {
    const event: AnalyticsEvent = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      type,
      label,
      metadata
    };
    
    const events = analyticsService.getEvents();
    // Keep last 1000 events to prevent localStorage overflow
    const newEvents = [event, ...events].slice(0, 1000); 
    localStorage.setItem(KEYS.EVENTS, JSON.stringify(newEvents));
  },

  // --- Page Timing Logic ---

  startPageVisit: (pageName: string) => {
    // If there was a previous page, end it first
    if (currentPageVisit) {
      analyticsService.endPageVisit();
    }
    
    currentPageVisit = {
      page: pageName,
      startTime: Date.now()
    };
  },

  endPageVisit: () => {
    if (!currentPageVisit) return;

    const duration = Date.now() - currentPageVisit.startTime;
    
    analyticsService.logEvent('page_view', currentPageVisit.page, {
      durationMs: duration,
      durationSec: (duration / 1000).toFixed(1)
    });

    currentPageVisit = null;
  },

  // --- Data Retrieval for Dashboard ---

  getEvents: (): AnalyticsEvent[] => {
    const stored = localStorage.getItem(KEYS.EVENTS);
    return stored ? JSON.parse(stored) : [];
  },

  getStats: () => {
    const events = analyticsService.getEvents();
    
    // Calculate Average Time per Page
    const pageTimes: Record<string, { total: number; count: number }> = {};
    events.filter(e => e.type === 'page_view' && e.metadata?.durationMs).forEach(e => {
      if (!pageTimes[e.label]) pageTimes[e.label] = { total: 0, count: 0 };
      pageTimes[e.label].total += e.metadata.durationMs;
      pageTimes[e.label].count += 1;
    });

    const averageTimePerPage = Object.entries(pageTimes).map(([page, data]) => ({
      page,
      avgTimeSeconds: (data.total / data.count / 1000).toFixed(1),
      visits: data.count
    }));

    // Top Interactions (Clicks)
    const interactions: Record<string, number> = {};
    events.filter(e => e.type === 'action').forEach(e => {
      interactions[e.label] = (interactions[e.label] || 0) + 1;
    });

    // Recent Dilemmas
    const dilemmas = events
      .filter(e => e.type === 'dilemma_submitted')
      .map(e => ({
        timestamp: e.timestamp,
        description: e.metadata?.description || 'Unknown'
      }))
      .slice(0, 10); // Last 10

    return {
      averageTimePerPage,
      interactions,
      dilemmas,
      totalEvents: events.length
    };
  },

  clearAnalytics: () => {
    localStorage.removeItem(KEYS.EVENTS);
  }
};
