import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
export default function Lightbox({ item, onClose }) {
  const ref = useRef()
  useEffect(() => { if (item) ref.current.showModal(); else ref.current.close() }, [item])
  return (
    <dialog ref={ref} className="lightbox" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {item && <><button onClick={onClose} aria-label="Close"><X /></button><img src={item.src} alt={item.title} /><p>{item.title}</p></>}
    </dialog>
  )
}
