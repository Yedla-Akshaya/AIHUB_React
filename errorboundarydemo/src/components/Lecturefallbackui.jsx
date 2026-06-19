import React from 'react'

function Lecturefallbackui({ error }) {
  return (
    <div>
        <h1> Lecture Playback Error</h1>
      <p> cannot play the lecture</p>
      <p> {error.message}</p>
    </div>
  )
}

export default Lecturefallbackui