import '../About.css'

function About() {
  return (
    <div className="about-container">
      <h1>About Us</h1>
      <div className="about-content">
        <p>
          Welcome to our Link Shrinker application! This is a React-based web application 
          that allows users to shorten long URLs into concise and shareable links.
        </p>
        <h2>Features</h2>
        <ul>
          <li>URL Shortening: Convert long URLs into short, manageable links</li>
          <li>Custom Short URLs: Create personalized short codes for your links</li>
          <li>Easy Sharing: Share your shortened links with ease</li>
        </ul>
        <h2>Technology Stack</h2>
        <p>
          This application is built using React.js with modern hooks like useState for 
          state management and React Router for navigation between pages.
        </p>
      </div>
    </div>
  )
}

export default About

