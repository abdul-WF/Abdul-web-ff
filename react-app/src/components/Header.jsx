import React, {useState, useEffect, useRef} from 'react'

export default function Header(){
  const [open, setOpen] = useState(false)
  const panelRef = useRef(null)

  useEffect(()=>{
    function onKey(e){ if(e.key === 'Escape') setOpen(false) }
    if(open) document.body.style.overflow = 'hidden'; else document.body.style.overflow = '';
    document.addEventListener('keydown', onKey)
    return ()=> document.removeEventListener('keydown', onKey)
  },[open])

  return (
    <header className="w-full">
      <div className="w-full max-w-[375px] mx-auto px-6 flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <img src="/images/logo-bookmark.svg" alt="Bookmark" className="h-7"/>
        </div>

        <button aria-expanded={open} aria-label="Open navigation" className="p-2" onClick={()=>setOpen(true)}>
          <svg width="20" height="14" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" className="text-slate-900"><rect y="1" width="20" height="2" rx="1"/><rect y="6" width="20" height="2" rx="1"/><rect y="11" width="20" height="2" rx="1"/></svg>
        </button>
      </div>

      {/* Mobile panel */}
      <div className={`fixed inset-0 z-40 ${open ? 'visible' : 'pointer-events-none'} `} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-black transition-opacity ${open ? 'opacity-40' : 'opacity-0'}`} onClick={()=>setOpen(false)} />
        <aside ref={panelRef} className={`absolute right-0 top-0 h-full w-11/12 max-w-xs bg-white shadow-lg p-5 transform transition-transform ${open ? 'translate-x-0' : 'translate-x-full'}`}>
          <button className="ml-auto mb-4" onClick={()=>setOpen(false)} aria-label="Close menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 6L6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>

          <nav>
            <ul className="flex flex-col gap-4 text-base">
              <li><a className="font-semibold text-slate-800" href="#features" onClick={()=>setOpen(false)}>Features</a></li>
              <li><a className="font-semibold text-slate-800" href="#pricing" onClick={()=>setOpen(false)}>Pricing</a></li>
              <li><a className="font-semibold text-slate-800" href="#faq" onClick={()=>setOpen(false)}>FAQ</a></li>
              <li><a className="mt-2 inline-block rounded-md bg-accent text-white w-full text-center py-2" href="#" onClick={()=>setOpen(false)}>Login</a></li>
            </ul>
          </nav>
        </aside>
      </div>
    </header>
  )
}
