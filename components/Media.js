import React from 'react'

export function AudioPlayer({ src, id = 'player', poster }) {
  return (
    <div className="audio-wrap">
      <audio id={id} src={src} width="100%" height="42" controls />
    </div>
  )
}

export function Gallery({ images = [] }) {
  return (
    <div className="post-slider flexslider">
      <ul className="slides">
        {images.map((src, i) => (
          <li key={i}>
            <img src={src} alt="" />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Thumbnail({ src }) {
  return (
    <div className="post-thumb">
      <img src={src} alt="" />
    </div>
  )
}
