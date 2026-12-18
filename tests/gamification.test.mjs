import { describe, it, expect } from 'vitest'
import { levelInfo, updateStreak, checkBadges, bumpDaily, todayKey, isoWeekKey, POINTS, BADGES } from '../src/lib/gamification.js'

function freshProgress() {
  return {
    profile: { experience: 'none' },
    points: 0,
    streak: { current: 0, longest: 0, lastActive: null },
    badges: [],
    completed: {},
    savedCodes: [],
    challenges: {},
    daily: {},
    dayCounts: {},
    weeklyPoints: {},
    exerciseCorrect: 0,
    correctRunStreak: 0,
    settings: {}
  }
}

describe('levels', () => {
  it('level thresholds match the spec', () => {
    expect(levelInfo(0).index).toBe(1)
    expect(levelInfo(100).index).toBe(1)
    expect(levelInfo(101).index).toBe(2)
    expect(levelInfo(500).index).toBe(2)
    expect(levelInfo(501).index).toBe(3)
    expect(levelInfo(1501).index).toBe(4)
    expect(levelInfo(3001).index).toBe(5)
    expect(levelInfo(5001).index).toBe(6)
    expect(levelInfo(9999).index).toBe(6)
    expect(levelInfo(9999).pct).toBe(100)
  })
  it('progress to next level is sane', () => {
    const li = levelInfo(60)
    expect(li.nextMin).toBe(101)
    expect(li.pct).toBeGreaterThan(0)
    expect(li.remain).toBe(41)
  })
})

describe('streak', () => {
  it('starts at 1 on first activity', () => {
    const p = freshProgress()
    const r = updateStreak(p)
    expect(r.changed).toBe(true)
    expect(p.streak.current).toBe(1)
    expect(p.streak.lastActive).toBe(todayKey())
  })
  it('does not double count the same day', () => {
    const p = freshProgress()
    updateStreak(p)
    const r = updateStreak(p)
    expect(r.changed).toBe(false)
    expect(p.streak.current).toBe(1)
  })
  it('continues on consecutive days and breaks after a gap', () => {
    const p = freshProgress()
    p.streak.current = 3
    p.streak.lastActive = todayKey(new Date(Date.now() - 86400000))
    updateStreak(p)
    expect(p.streak.current).toBe(4)
    expect(p.streak.longest).toBe(4)
    const q = freshProgress()
    q.streak.current = 9
    q.streak.longest = 9
    q.streak.lastActive = todayKey(new Date(Date.now() - 5 * 86400000))
    updateStreak(q)
    expect(q.streak.current).toBe(1)
    expect(q.streak.longest).toBe(9)
  })
})

describe('badges', () => {
  it('awards starter after the first lesson', () => {
    const p = freshProgress()
    p.completed['numpy-01-what-is-numpy'] = { at: 'x', score: 100 }
    const earned = checkBadges(p, { numpy: false, pandas: false, matplotlib: false })
    expect(earned).includes('starter')
  })
  it('awards fire-7 at 7 day streak', () => {
    const p = freshProgress()
    p.streak.current = 7
    const earned = checkBadges(p, {})
    expect(earned).includes('fire-7')
  })
  it('awards library champion badges', () => {
    const p = freshProgress()
    const earned = checkBadges(p, { numpy: true, pandas: true, matplotlib: true })
    expect(earned).includes('champ-numpy')
    expect(earned).includes('champ-pandas')
    expect(earned).includes('champ-mpl')
  })
  it('never duplicates badges', () => {
    const p = freshProgress()
    p.badges = ['starter']
    const earned = checkBadges(p, {})
    expect(earned.includes('starter')).toBe(false)
  })
  it('defines the 10 spec badges', () => {
    expect(BADGES.length).toBe(10)
  })
})

describe('points bookkeeping', () => {
  it('bumpDaily logs daily and weekly points', () => {
    const p = freshProgress()
    bumpDaily(p, 10)
    bumpDaily(p, 5)
    expect(p.daily[todayKey()]).toBe(15)
    expect(p.weeklyPoints[isoWeekKey(new Date())]).toBe(15)
    expect(p.dayCounts[todayKey()]).toBe(2)
  })
  it('point values follow the spec', () => {
    expect(POINTS.lesson).toBe(10)
    expect(POINTS.exercise).toBe(5)
    expect(POINTS.quiz).toBe(20)
    expect(POINTS.project).toBe(50)
    expect(POINTS.streak7).toBe(100)
  })
})
