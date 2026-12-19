'use client'

import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'
import { EditorView } from '@codemirror/view'

export default function CodeMirrorInner({ value, onChange, height, minHeight, placeholder, ariaLabel }) {
  return (
    <CodeMirror
      value={value}
      height={height || '260px'}
      minHeight={minHeight || height || '260px'}
      placeholder={placeholder || ''}
      theme={oneDark}
      extensions={[python(), EditorView.contentAttributes.of({ 'aria-label': ariaLabel || 'Python editor' })]}
      onChange={onChange}
      basicSetup={{ lineNumbers: true, foldGutter: false, autocompletion: false, highlightActiveLine: false, highlightActiveLineGutter: false, tabSize: 4 }}
    />
  )
}
