import idea from '../../assets/idea.png'

export default function Idea() {
  return (
    <section className='hero-section'>
        <div className="hero-container">
        <div className='left-side'>
            <h2 style={{textAlign: "center"}}>HELLO</h2>
            <h3 style={{color: "black"}}>I am equally happy working across both print and digital media</h3>
            <p style={{color: "black", paddingBottom: '48px'}}>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
            <a href="#profile" className="btn btn-dark">
            READ MORE
          </a>
          <p className="hero-credit">
            IMAGE FROM <a href="#credit">FREEPIK</a>
          </p>
        </div>
        <div className="right-side">
            <img src={idea} alt="idea lamp" className='idea-img'/>
        </div>
        </div>
    </section>
  )
}
