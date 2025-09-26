import React from 'react'

function runLegacyScriptOnce() {
  const key = '__legacy_script_loaded__'
  if (window[key]) return
  window[key] = true
  const s = document.createElement('script')
  s.src = '/js/script.js'
  s.async = true
  s.onload = () => {
    // Fire DOMContentLoaded for scripts that register late
    try {
      const evt = new Event('DOMContentLoaded', { bubbles: true, cancelable: true })
      document.dispatchEvent(evt)
    } catch {}
  }
  document.body.appendChild(s)
}

// Deprecated transitional loader. Not used anymore.
export default null
