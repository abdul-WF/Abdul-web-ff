import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'

export default function App(){
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="px-6 pt-6">
        <Hero />
        <Features />
      </main>
    </div>
  )
}
