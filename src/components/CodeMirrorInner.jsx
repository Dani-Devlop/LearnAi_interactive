'use client'

import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'
import { EditorView } from '@codemirror/view'

/**
 * v5 (V-8): when `fitContent` is set the editor grows with its content between
 * minHeight (320px) and maxHeight (60vh) — no giant empty dark area on mobile.
 * V-6: exposes the EditorView as window.__learnaiEditor so tests (and the
 * playground sample loader) can read the exact editor document.
 */
export default function CodeMirrorInner({ value, onChange, height, minHeight, maxHeight, fitContent, placeholder, ariaLabel }) {
  return (
    <CodeMirror
      value={value}
      height={fitContent ? undefined : height || '260px'}
      minHeight={minHeight || height || '260px'}
      maxHeight={fitContent ? maxHeight || '60vh' : undefined}
      placeholder={placeholder || ''}
      theme={oneDark}
      extensions={[python(), EditorView.contentAttributes.of({ 'aria-label': ariaLabel || 'Python editor' })]}
      onChange={onChange}
      onCreateEditor={(view) => {
        if (typeof window !== 'undefined') window.__learnaiEditor = view
      }}
      basicSetup={{ lineNumbers: true, foldGutter: false, autocompletion: false, highlightActiveLine: false, highlightActiveLineGutter: false, tabSize: 4 }}
    />
  )
}
