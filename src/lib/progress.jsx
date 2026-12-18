'use client'

import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { loadProgress, saveProgress, clearAllData, DEFAULT_PROGRESS } from './storage'
import { updateStreak, bumpDaily, checkBadges, todayKey, isoWeekKey, POINTS, levelInfo, BADGES } from './gamification'
import { LESSON_MAP, libCompletion } from './content'
import { useToasts } from '../components/Toasts'
import { useI18n } from './i18n'
import { fireConfetti } from '../components/Misc'

const Ctx = createContext(null)

export function useProgress() {
  const v = useContext(Ctx)
  return v || { ready: false, p: null, actions: {}, level: null, completion: {} }
}

export function ProgressProvider({ children }) {
  const [p, setP] = useState(null)
  const pRef = useRef(null)
  const { push } = useToasts()
  const { t } = useI18n()

  useEffect(() => {
    loadProgress().then((v) => {
      pRef.current = v
      setP(v)
    })
  }, [])

  const commit = (next) => {
    pRef.current = next
    setP(next)
    saveProgress(next)
  }

  const mutate = (fn) => {
    if (!pRef.current) return null
    const next = JSON.parse(JSON.stringify(pRef.current))
    const res = fn(next) || {}
    commit(next)
    return res
  }

  const actions = useMemo(() => {
    const badgeToast = (ids) => {
      for (const id of ids) {
        const b = BADGES.find((x) => x.id === id)
        push({ kind: 'badge', icon: b ? b.icon : '🏅', text: t('common.badges') + ': ' + t(b ? b.key : id) })
      }
    }
    const streakCheck = (next, res) => {
      if (res && res.streak && res.streak.changed && res.streak.current > 1) {
        push({ kind: 'points', icon: '🔥', text: res.streak.current + ' ' + t('game.streak') })
      }
      if (next.streak.current === 7) {
        next.points += POINTS.streak7
        push({ kind: 'badge', icon: '🔥', text: '+' + POINTS.streak7 + ' ' + t('common.points') })
      }
    }
    return {
      setProfile(profile) {
        const res = mutate((next) => {
          next.profile = profile
          if (!next.startedAt) next.startedAt = new Date().toISOString()
          const earned = checkBadges(next, libCompletion(next))
          return { earned }
        })
        if (res && res.earned) badgeToast(res.earned)
        push({ kind: 'success', icon: '✅', text: t('wizard.finishTitle') })
      },
      award(pts, label) {
        const res = mutate((next) => {
          const s = updateStreak(next)
          bumpDaily(next, pts)
          next.points += pts
          const earned = checkBadges(next, libCompletion(next))
          streakCheck(next, { streak: s })
          return { earned }
        })
        if (!res) return
        if (pts > 0) push({ kind: 'points', icon: '✨', text: '+' + pts + ' ' + t('common.points') + (label ? ' — ' + label : '') })
        if (res.earned) badgeToast(res.earned)
      },
      completeLesson(id) {
        const res = mutate((next) => {
          if (next.completed[id]) return { already: true }
          next.completed[id] = { at: new Date().toISOString(), score: 100 }
          const lesson = LESSON_MAP[id]
          const pts = lesson && /project/.test(id) ? POINTS.project : POINTS.lesson
          const s = updateStreak(next)
          bumpDaily(next, pts)
          next.points += pts
          const earned = checkBadges(next, libCompletion(next))
          streakCheck(next, { streak: s })
          return { earned, pts, already: false }
        })
        if (!res || res.already) return false
        fireConfetti()
        push({ kind: 'success', icon: '🎉', text: t('lesson.completeMsg') })
        if (res.pts) push({ kind: 'points', icon: '✨', text: '+' + res.pts + ' ' + t('common.points') })
        if (res.earned) badgeToast(res.earned)
        return true
      },
      exerciseResult(ok) {
        const res = mutate((next) => {
          if (ok) {
            next.exerciseCorrect += 1
            next.correctRunStreak += 1
          } else {
            next.correctRunStreak = 0
          }
          updateStreak(next)
          if (ok) {
            bumpDaily(next, POINTS.exercise)
            next.points += POINTS.exercise
          }
          const earned = checkBadges(next, libCompletion(next))
          return { earned }
        })
        if (res && ok) {
          push({ kind: 'points', icon: '🎯', text: '+' + POINTS.exercise + ' ' + t('common.points') })
          if (res.earned) badgeToast(res.earned)
        }
      },
      quizResult(correct, total) {
        const pts = Math.max(0, Math.round((POINTS.quiz * correct) / Math.max(1, total)))
        if (pts <= 0) return
        const res = mutate((next) => {
          const s = updateStreak(next)
          bumpDaily(next, pts)
          next.points += pts
          const earned = checkBadges(next, libCompletion(next))
          streakCheck(next, { streak: s })
          return { earned }
        })
        if (!res) return
        push({ kind: 'points', icon: '🧠', text: '+' + pts + ' ' + t('common.points') })
        if (res.earned) badgeToast(res.earned)
      },
      completeChallenge(id) {
        const res = mutate((next) => {
          const k = todayKey()
          if (next.challenges[k]) return { done: true }
          next.challenges[k] = id
          const s = updateStreak(next)
          bumpDaily(next, POINTS.challenge)
          next.points += POINTS.challenge
          const earned = checkBadges(next, libCompletion(next))
          streakCheck(next, { streak: s })
          return { earned, done: false }
        })
        if (!res || res.done) return false
        fireConfetti()
        push({ kind: 'success', icon: '🎉', text: '+' + POINTS.challenge + ' ' + t('common.points') })
        if (res.earned) badgeToast(res.earned)
        return true
      },
      setSetting(key, value) {
        mutate((next) => {
          next.settings[key] = value
        })
      },
      saveCode(entry) {
        mutate((next) => {
          next.savedCodes.unshift(entry)
          if (next.savedCodes.length > 30) next.savedCodes.pop()
        })
      },
      deleteCode(id) {
        mutate((next) => {
          next.savedCodes = next.savedCodes.filter((c) => c.id !== id)
        })
      },
      resetAll() {
        clearAllData().then(() => {
          const fresh = JSON.parse(JSON.stringify(DEFAULT_PROGRESS))
          commit(fresh)
        })
      },
      // F-8: import progress previously exported from settings
      importProgress(incoming) {
        const fresh = JSON.parse(JSON.stringify(DEFAULT_PROGRESS))
        const merged = {
          ...fresh,
          ...incoming,
          streak: { ...fresh.streak, ...(incoming.streak || {}) },
          settings: { ...fresh.settings, ...(incoming.settings || {}) },
          completed: { ...(incoming.completed || {}) },
          daily: { ...(incoming.daily || {}) },
          dayCounts: { ...(incoming.dayCounts || {}) },
          weeklyPoints: { ...(incoming.weeklyPoints || {}) },
          challenges: { ...(incoming.challenges || {}) },
          badges: Array.isArray(incoming.badges) ? incoming.badges.slice() : [],
          savedCodes: Array.isArray(incoming.savedCodes) ? incoming.savedCodes.slice() : []
        }
        commit(merged)
      }
    }
  }, [push, t])

  const level = p ? levelInfo(p.points) : null
  const completion = p ? libCompletion(p) : {}
  const todayPoints = p && p.daily[todayKey()] ? p.daily[todayKey()] : 0
  const thisWeek = p && p.weeklyPoints[isoWeekKey(new Date())] ? p.weeklyPoints[isoWeekKey(new Date())] : 0
  const lastWeek =
    p && p.weeklyPoints[isoWeekKey(new Date(Date.now() - 7 * 86400000))]
      ? p.weeklyPoints[isoWeekKey(new Date(Date.now() - 7 * 86400000))]
      : 0

  const value = useMemo(
    () => ({ ready: !!p, p, actions, level, completion, todayPoints, thisWeek, lastWeek }),
    [p, actions, level, completion, todayPoints, thisWeek, lastWeek]
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
