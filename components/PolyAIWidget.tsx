'use client'

import { useEffect } from 'react'

export default function PolyAIWidget() {
  useEffect(() => {
    const script = document.createElement('script')
    script.src =
      'https://messaging.us-1.poly.ai/widget/ELk229x0TFVdUCmAVQTDm0cLORxsBKoif1S4DbJPfuY.js'
    script.async = true
    document.body.appendChild(script)

    const pin = (el: HTMLElement) => {
      el.style.setProperty('position', 'fixed', 'important')
      el.style.setProperty('bottom', '24px', 'important')
      el.style.setProperty('right', '24px', 'important')
      el.style.setProperty('top', 'auto', 'important')
      el.style.setProperty('left', 'auto', 'important')
    }

    // Watch for the widget being added to body, then lock its position
    const bodyObserver = new MutationObserver(() => {
      const children = Array.from(document.body.children) as HTMLElement[]
      children.forEach((el) => {
        if (el === script || el.tagName === 'SCRIPT' || el.tagName === 'NOSCRIPT') return
        const computed = window.getComputedStyle(el)
        if (computed.position === 'fixed' || computed.position === 'absolute') {
          pin(el)
          // Watch this element for any style changes and re-pin immediately
          const elObserver = new MutationObserver(() => pin(el))
          elObserver.observe(el, { attributes: true, attributeFilter: ['style'] })
        }
      })
    })

    bodyObserver.observe(document.body, { childList: true })

    return () => {
      bodyObserver.disconnect()
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  return null
}
