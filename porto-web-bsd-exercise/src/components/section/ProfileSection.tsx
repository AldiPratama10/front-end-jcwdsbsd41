import profile from '../../assets/profile.png'

export default function ProfileSection() {
  return (
    <section id="profile" className="profile-section">
      <div className="profile-container">
        {/* Layout untuk header */}
        <div className="profile-header">
          <h2 className="section-heading">PROFILE</h2>
          <p className="section-subtitle">
            I&apos;m a creative multitasking developer
          </p>
        </div>
        <div className="profile-info">
            <div className="about-me">
                <h3 className="about-me-text">About Me</h3>
                <p className="about-me-description">
                    I am an fullstack web developer. I am a junior programmer with good knowledge of front-end techniques. I'm a Binus University graduate with Computer Science Bachelor Degree
                </p>
            </div>
            <div className="profile-pic">
                <img src={profile} alt="Profile pic" className='avatar' />
            </div>
            <div className="profile-detail">
                <h3>Details</h3>
                <h4 className='name'>Name: </h4>
                <span>Aldi Pratama</span>
                <h4 className='name'>Age: </h4>
                <span>24</span>
                <h4 className='name'>Location: </h4>
                <span>BSD, Tangerang, Indonesia</span>
            </div>

        </div>
      </div>
    </section>
  );
}