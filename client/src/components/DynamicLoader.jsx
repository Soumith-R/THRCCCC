import React from 'react'
import { useLocation } from 'react-router-dom'
import PageLoader from './PageLoader'

// Deprecated transitional dynamic loader. Not used anymore.
export default null;

/*

export default function DynamicLoader() {
  const location = useLocation()
  let path = location.pathname

  // Normalize: if no extension and not root, assume ".html" or "/index.html"
  if (path === '/' || path === '') {
    path = '/index.html'
  } else if (!path.includes('.')) {
    // If path ends with '/', append index.html, else append .html
    path = path.endsWith('/') ? `${path}index.html` : `${path}.html`
  }

  return <PageLoader src={path} />
}

*/
