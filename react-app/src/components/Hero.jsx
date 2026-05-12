import React from 'react'

export default function Hero(){
  return (
    <section className="w-full">
      <div className="max-w-[375px] mx-auto px-6">
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h1 className="text-2xl font-bold">Simple Bookmark Manager</h1>
          <p className="text-sm text-muted mt-2">A clean and simple interface to organize your favourite websites. Open a new browser tab and see your sites load instantly.</p>

          <div className="flex flex-col gap-3 mt-4">
            <button className="w-full bg-accent text-white py-3 rounded-md font-semibold">Get it on Chrome</button>
            <button className="w-full border-2 border-accent text-accent py-3 rounded-md font-semibold">Get it on Firefox</button>
          </div>

          <div className="mt-6">
            <h2 className="font-semibold">Features</h2>
            <ul className="mt-2 space-y-2 text-sm text-muted pl-3">
              <li>• Simple Bookmarking</li>
              <li>• Speedy Searching</li>
              <li>• Easy Sharing</li>
            </ul>
          </div>
        </div>

        {/* Illustration - placed below card for mobile layout */}
        <div className="mt-6 flex justify-center">
          <img src="/images/illustration-hero.svg" alt="App illustration" className="w-full max-w-[300px]" />
        </div>
      </div>
    </section>
  )
}
