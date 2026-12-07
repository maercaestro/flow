import { useRef, useState } from 'react'
import { Play, Video, Film } from 'lucide-react'

export function HeroFootage({ data }) {
  const video = useRef(null)
  const [started, setStarted] = useState(false)
  async function play() {
    setStarted(true)
    try { await video.current.play() } catch { /* Native controls remain available. */ }
  }
  return <figure id="demo" className="hero-figure">
    <div className="hero-screen">
      <video ref={video} controls={started} playsInline preload="none" poster={data.poster} aria-label={data.alt} src={data.video}/>
      {!started && <><div className="filmshade"/><span className="film-label"><Video size={15}/>{data.mediaType}</span><button type="button" className="play" onClick={play} aria-label="Play the simulated packaging line demo"><Play size={24} fill="currentColor"/></button></>}
    </div>
    <figcaption><span className="media-line"/><strong>{data.caption}</strong><span className="sep">/</span>{data.location}<Film size={17} className="film-icon"/></figcaption>
  </figure>
}
