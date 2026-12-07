import { useEffect, useRef, useState } from 'react'
import { Aperture, Box, Pause, Play } from 'lucide-react'

export function VisionScene() {
  const host = useRef(null)
  const controller = useRef(null)
  const [count, setCount] = useState(0)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    let cancelled = false
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduce = () => { if (motion.matches) setPlaying(false) }
    motion.addEventListener('change', reduce)
    import('./productionLine').then(({ mountProductionLine }) => {
      if (cancelled) return
      controller.current = mountProductionLine(host.current, setCount)
      setReady(true)
    }).catch(() => { /* The still illustration remains visible without WebGL. */ })
    return () => {
      cancelled = true
      motion.removeEventListener('change', reduce)
      controller.current?.dispose()
      controller.current = null
    }
  }, [])
  useEffect(() => { controller.current?.play(playing) }, [playing, ready])
  return <figure className="vision-scene">
    <figcaption><span><Aperture size={17}/>FLOW Vision</span><small>3D simulation</small></figcaption>
    <div className={ready ? "scene-view" : "scene-view scene-still"} ref={host} role="img" aria-label="Cartons move through a turquoise scanner on a three-dimensional roller conveyor."/>
    <div className="scene-readout"><span><Box size={17}/>Cartons counted <b>{String(count).padStart(2, '0')}</b></span>
      {ready && <button onClick={() => setPlaying(value => !value)} aria-label={playing ? 'Pause simulation' : 'Play simulation'}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button>}
    </div>
  </figure>
}
