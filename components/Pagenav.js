import React from 'react'

export default function Pagenav({ prev = null, next = null }) {
  return (
    <div className="pagenav group">
      {prev && (
        <div className="prev-nav">
          <a href={prev.href} rel="prev">
            <span>Previous</span>
            {prev.title}
          </a>
        </div>
      )}
      {next && (
        <div className="next-nav">
          <a href={next.href} rel="next">
            <span>Next</span>
            {next.title}
          </a>
        </div>
      )}
    </div>
  )
}
