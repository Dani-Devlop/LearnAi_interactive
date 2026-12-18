'use client'

import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'

export default function CodeMirrorInner({ value, onChange, height }) {
  return (
    <CodeMirror
      value={value}
      height={height || '260px'}
      theme={oneDark}
      extensions={[python()]}
      onChange={onChange}
      basicSetup={{ lineNumbers: true, foldGutter: false, autocompletion: false, highlightActiveLine: true, tabSize: 4 }}
    />
  )
}
