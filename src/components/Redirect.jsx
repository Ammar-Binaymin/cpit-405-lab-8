import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getUrlMapping } from '../utils/urlStorage'
import '../Redirect.css'

function Redirect() {
  const { shortCode } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    const longUrl = getUrlMapping(shortCode)
    
    if (longUrl) {
      // Redirect to the long URL
      window.location.href = longUrl
    } else {
      // If short code doesn't exist, redirect to home after a delay
      setTimeout(() => {
        navigate('/')
      }, 2000)
    }
  }, [shortCode, navigate])

  const longUrl = getUrlMapping(shortCode)

  return (
    <div className="redirect-container">
      {longUrl ? (
        <div className="redirect-message">
          <p>Redirecting to:</p>
          <p className="redirect-url">{longUrl}</p>
          <p className="redirect-note">If you are not redirected automatically, <a href={longUrl}>click here</a>.</p>
        </div>
      ) : (
        <div className="redirect-message">
          <p className="error-message">Short URL not found!</p>
          <p>Redirecting to home page...</p>
        </div>
      )}
    </div>
  )
}

export default Redirect

