import React from 'react'

export default function PostContent({ className = '', children }) {
  return <div className={`primary-content ${className}`}>{children}</div>
}
