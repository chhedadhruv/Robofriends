export const SITE_URL = process.env.SITE_URL || 'https://robofriends.dhruvchheda.com';
export const ROBOHASH = process.env.ROBOHASH_API_URL || 'https://robohash.org';
export const ADD_ROBOT_URL = process.env.ADD_ROBOT_FORM_URL || process.env.REACT_APP_ADD_ROBOT_FORM_URL || '#';

export function avatarUrl(robot, size = 300) {
  return `${ROBOHASH}/${encodeURIComponent(robot.id)}?set=set${robot.set || 1}&size=${size}x${size}`;
}

// Returns [] on failure so builds never break; pages show a retry state.
export async function getRobots() {
  const url = process.env.ROBOTS_API_URL || process.env.REACT_APP_ROBOTS_API_URL;
  if (!url) return [];
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = await res.json();
    return rows
      .filter((r) => r && r.name)
      .map((r, i) => ({
        id: String(r.id || i + 1),
        name: String(r.name),
        email: String(r.email || ''),
        set: String(r.set || 1),
      }));
  } catch (e) {
    console.error('Failed to fetch robots', e);
    return [];
  }
}

export async function getRobot(id) {
  const robots = await getRobots();
  return robots.find((r) => r.id === id) || null;
}
