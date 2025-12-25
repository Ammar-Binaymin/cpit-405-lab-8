import { useState, useEffect } from 'react'
import { saveUrlMapping } from '../utils/urlStorage'
import '../Home.css'

function Home() {
  const [longUrl, setLongUrl] = useState('https://react.dev/learn/reusing-logic-with-custom-hooks')
  const [shortCode, setShortCode] = useState('react101')
  const [shortUrlPath, setShortUrlPath] = useState('')

  // Initialize with example URL mapping on component mount
  useEffect(() => {
    const exampleLongUrl = 'https://react.dev/learn/reusing-logic-with-custom-hooks'
    const exampleShortCode = 'react101'
    saveUrlMapping(exampleShortCode, exampleLongUrl)
    // Use relative path - works on any domain (localhost, CodeSandbox, etc.)
    setShortUrlPath(`/s/${exampleShortCode}`)
  }, [])

  // Display the full URL for better UX, but functionality uses relative path
  const displayShortUrl = shortUrlPath ? `${window.location.origin}${shortUrlPath}` : ''

  const handleLongUrlChange = (e) => {
    setLongUrl(e.target.value)
  }

  const handleShortCodeChange = (e) => {
    setShortCode(e.target.value)
  }

  const handleShorten = (e) => {
    e.preventDefault()
    if (longUrl && shortCode) {
      // Validate URL format
      try {
        new URL(longUrl)
      } catch {
        alert('Please enter a valid URL (must start with http:// or https://)')
        return
      }
      
      // Save the URL mapping to localStorage
      saveUrlMapping(shortCode, longUrl)
      
      // Use relative path - works on any domain (localhost, CodeSandbox, etc.)
      const generatedShortUrl = `/s/${shortCode}`
      setShortUrlPath(generatedShortUrl)
    }
  }

  const handleCopyUrl = () => {
    if (displayShortUrl) {
      // Copy the full URL with current origin so it can be shared
      navigator.clipboard.writeText(displayShortUrl).then(() => {
        alert('Short URL copied to clipboard!')
      }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea')
        textArea.value = displayShortUrl
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
        alert('Short URL copied to clipboard!')
      })
    }
  }

  return (
    <div className="home-container">
      <div className="link-shrinker-box">
        <h2 className="link-shrinker-title">Link Shrinker</h2>
        
        <form onSubmit={handleShorten} className="link-shrinker-form">
          <div className="input-group">
            <label htmlFor="longUrl">Long URL:</label>
            <input
              type="url"
              id="longUrl"
              value={longUrl}
              onChange={handleLongUrlChange}
              placeholder="Enter your long URL"
              className="input-field"
            />
          </div>

          <div className="input-group">
            <label htmlFor="shortCode">Enter short code:</label>
            <input
              type="text"
              id="shortCode"
              value={shortCode}
              onChange={handleShortCodeChange}
              placeholder="Enter short code"
              className="input-field"
            />
          </div>

          <button type="submit" className="shorten-button">
            Shorten
          </button>

          <div className="input-group">
            <label htmlFor="shortUrl">Short URL</label>
            <div className="short-url-container">
              <input
                type="text"
                id="shortUrl"
                value={displayShortUrl}
                readOnly
                className="input-field output-field"
              />
              {shortUrlPath && (
                <>
                  <a 
                    href={shortUrlPath}
                    className="test-link-button"
                    title="Test the shortened URL"
                  >
                    Test
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="copy-button"
                    title="Copy to clipboard"
                  >
                    Copy
                  </button>
                </>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Home

