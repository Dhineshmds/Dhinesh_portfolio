import { profile } from '../data'
import Myimg from '../assets/Dhinesh_profile_pic.png'
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__hello">Hello, I’m</p>
          <h1>{profile.name}</h1>
          <p className="hero__title">{profile.title}</p>
          <p className="hero__tagline">{profile.tagline}</p>
          <div className="hero__cta">
            <a className="btn btn--ghost" href="#projects">View my projects</a>
            <a className="btn btn--ghost" href="#contact">Contact me</a>
          </div>
        </div>
        <figure className="codecard" aria-label=  "codecard__photooto">

  <div className="codecard__photo">
    <img
      src={Myimg}
      alt="My Profile"
      className="profile-pic"
    />
  </div>

  <pre>
  </pre>

</figure>
      </div>
    </section>
  )
}
