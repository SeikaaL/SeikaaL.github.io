// Safe localStorage persistence for Cozy Dev Desk Simulation state & Aseprite canvas

const STORAGE_KEY = 'farid_cozy_desk_sim_v2';
const CANVAS_KEY = 'farid_cozy_desk_pixel_canvas_v1';

export function getRealtimeDefaultMood() {
  const hour = new Date().getHours();
  // Evening & late night (18:00 - 05:59) -> Cozy Lo-Fi Night + Lamp ON
  if (hour >= 18 || hour < 6) {
    return { weather: 'night', lampOn: true };
  }
  // Daytime / Afternoon -> Warm Sunset + Lamp OFF or subtle warm accent
  return { weather: 'sunset', lampOn: true };
}

export function loadSimState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export function saveSimState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota / privacy errors
  }
}

export function clearSimState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(CANVAS_KEY);
  } catch {
    // ignore
  }
}

export function loadSavedPixelGrid() {
  try {
    const raw = window.localStorage.getItem(CANVAS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === 16 && Array.isArray(parsed[0])) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function savePixelGrid(grid) {
  try {
    window.localStorage.setItem(CANVAS_KEY, JSON.stringify(grid));
  } catch {
    // ignore
  }
}
