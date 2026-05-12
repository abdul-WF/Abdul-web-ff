import React, { useState } from 'react'

const TABS = [
  {
    id: 'simple',
    title: 'Simple Bookmarking',
    img: '/images/illustration-features-tab-1.svg',
    heading: 'Bookmark in one click',
    text: 'Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.'
  },
  {
    id: 'speedy',
    title: 'Speedy Searching',
    img: '/images/illustration-features-tab-2.svg',
    heading: 'Intelligent search',
    text: 'Our powerful search feature will help you find saved sites in no time at all. No need to trawl through all of your bookmarks.'
  },
  {
    id: 'sharing',
    title: 'Easy Sharing',
    img: '/images/illustration-features-tab-3.svg',
    heading: 'Share your bookmarks',
    text: 'Easily share your bookmarks and collections with others. Create a shareable link that you can send at the click of a button.'
  }
]

export default function Features(){
  const [active, setActive] = useState('simple')
  const [copied, setCopied] = useState(false)
  const tab = TABS.find(t => t.id === active) || TABS[0]

  function copyLink(link){
    if(!link) return
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(link).then(()=>{
        setCopied(true)
        setTimeout(()=>setCopied(false),2000)
      })
    } else {
      const ta = document.createElement('textarea')
      ta.value = link
      ta.style.position = 'fixed'
      ta.style.left = '-9999px'
      document.body.appendChild(ta)
      ta.select()
      try{ document.execCommand('copy'); setCopied(true); setTimeout(()=>setCopied(false),2000) }catch(e){}
      document.body.removeChild(ta)
    }
  }

  return (
    <section id="features" className="max-w-[375px] mx-auto px-6 mt-6">
      <div className="bg-white rounded-xl p-5 shadow-md">
        <h2 className="text-lg font-semibold">Features</h2>
        <p className="text-sm text-muted mt-1">Our aim is to make it quick and easy for you to access your favourite websites.</p>

        <div className="mt-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                aria-pressed={active === t.id}
                className={`whitespace-nowrap px-3 py-2 rounded-md ${active === t.id ? 'bg-accent text-white' : 'bg-slate-100 text-slate-800'}`}
              >
                {t.title}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 items-center">
            <div className="text">
              <h3 className="text-xl font-bold">{tab.heading}</h3>
              <p className="text-sm text-muted mt-2">{tab.text}</p>
            </div>

            {active === 'sharing' ? (
              <div className="w-full">
                <div className="bg-slate-50 p-3 rounded-md flex gap-2 items-center">
                  <input
                    readOnly
                    value={'https://bookmark.com/collection/abc123'}
                    className="flex-1 bg-transparent text-sm outline-none"
                    aria-label="Shareable link"
                  />
                  <button
                    onClick={() => copyLink('https://bookmark.com/collection/abc123')}
                    className="ml-2 inline-flex items-center px-3 py-2 bg-accent text-white rounded-md text-sm"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <p className="text-xs text-muted mt-2">Share this link with your friends — they can view and add to the collection.</p>
              </div>
            ) : (
              <div className="flex justify-center mt-2">
                <img src={tab.img} alt="feature illustration" className="w-full max-w-[260px]" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
