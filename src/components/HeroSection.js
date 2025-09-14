import React from 'react'
import heroImg from '../assets/hero.jpg' // put any sample image in src/assets

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__title">Welcome to My App</h1>
        <p className="hero__subtitle">A short description goes here.</p>
        <img src={heroImg} alt="Hero" className="hero__image" />
      </div>
    </section>
  )
}
