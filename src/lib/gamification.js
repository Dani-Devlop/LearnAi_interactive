export const POINTS = { lesson: 10, exercise: 5, quiz: 20, project: 50, challenge: 50, streak7: 100 }

export const LEVELS = [
  { min: 0, key: 'game.level1' },
  { min: 101, key: 'game.level2' },
  { min: 501, key: 'game.level3' },
  { min: 1501, key: 'game.level4' },
  { min: 3001, key: 'game.level5' },
  { min: 5001, key: 'game.level6' }
]

export function levelInfo(points) {
  let i = 0
  for (let k = 0; k < LEVELS.length; k++) if (points >= LEVELS[k].min) i = k
  const cur = LEVELS[i]
  const next = LEVELS[i + 1]
  if (!next) return { index: i + 1, key: cur.key, nextMin: null, pct: 100, remain: 0 }
  const pct = Math.min(100, Math.round(((points - cur.min) / (next.min - cur.min)) * 100))
  return { index: i + 1, key: cur.key, nextMin: next.min, pct, remain: next.min - points }
}

export const BADGES = [
  { id: 'starter', icon: '🌱', key: 'badge.starter' },
  { id: 'fire-7', icon: '🔥', key: 'badge.fire7' },
  { id: 'fire-30', icon: '💪', key: 'badge.fire30' },
  { id: 'precise', icon: '🎯', key: 'badge.precise' },
  { id: 'champ-numpy', icon: '🏆', key: 'badge.champNumpy' },
  { id: 'champ-pandas', icon: '🐼', key: 'badge.champPandas' },
  { id: 'champ-mpl', icon: '📈', key: 'badge.champMpl' },
  { id: 'fast-10', icon: '🚀', key: 'badge.fast10' },
  { id: 'night', icon: '🌙', key: 'badge.night' },
  { id: 'early', icon: '🌞', key: 'badge.early' }
]

export function todayKey(d) {
  const t = d || new Date()
  return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0')
}

export function isoWeekKey(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const dayNum = date.getUTCDay() || 7
  date.setUTCDate(date.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1))
  const week = Math.ceil(((date - yearStart) / 86400000 + 1) / 7)
  return date.getUTCFullYear() + '-W' + String(week).padStart(2, '0')
}

export function bumpDaily(progress, pts) {
  const k = todayKey()
  progress.daily[k] = (progress.daily[k] || 0) + pts
  progress.dayCounts[k] = (progress.dayCounts[k] || 0) + 1
  const week = isoWeekKey(new Date())
  progress.weeklyPoints[week] = (progress.weeklyPoints[week] || 0) + pts
}

export function updateStreak(progress) {
  const tk = todayKey()
  if (progress.streak.lastActive === tk) return { changed: false }
  const yest = todayKey(new Date(Date.now() - 86400000))
  progress.streak.current = progress.streak.lastActive === yest ? progress.streak.current + 1 : 1
  progress.streak.lastActive = tk
  progress.streak.longest = Math.max(progress.streak.longest || 0, progress.streak.current)
  return { changed: true, current: progress.streak.current }
}

export function checkBadges(progress, libCompletion) {
  const earned = []
  const add = (id) => {
    if (!progress.badges.includes(id)) {
      progress.badges.push(id)
      earned.push(id)
    }
  }
  if (Object.keys(progress.completed || {}).length >= 1) add('starter')
  if ((progress.streak.current || 0) >= 7) add('fire-7')
  if ((progress.streak.current || 0) >= 30) add('fire-30')
  if ((progress.correctRunStreak || 0) >= 10) add('precise')
  if (libCompletion.numpy) add('champ-numpy')
  if (libCompletion.pandas) add('champ-pandas')
  if (libCompletion.matplotlib) add('champ-mpl')
  if ((progress.dayCounts[todayKey()] || 0) >= 10) add('fast-10')
  const h = new Date().getHours()
  if (h >= 0 && h < 4) add('night')
  if (h >= 5 && h < 8) add('early')
  return earned
}
