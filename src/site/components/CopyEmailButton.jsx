import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'

export default function CopyEmailButton({ email }) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(0)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <button type="button" className="btn btn-secondary copy-button" onClick={copy} data-magnetic>
        {copied ? 'Copied' : 'Copy email'}
        <Icon name={copied ? 'check' : 'copy'} />
      </button>
      <div className={`toast${copied ? ' is-visible' : ''}`} role={copied ? 'status' : undefined} aria-hidden={!copied}>
        <Icon name="check" />
        Copied ✓
      </div>
    </>
  )
}
