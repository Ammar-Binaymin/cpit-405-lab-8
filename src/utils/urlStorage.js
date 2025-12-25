// Utility functions to store and retrieve URL mappings using localStorage

const STORAGE_KEY = 'urlMappings'

export const saveUrlMapping = (shortCode, longUrl) => {
  const mappings = getUrlMappings()
  mappings[shortCode] = longUrl
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mappings))
}

export const getUrlMapping = (shortCode) => {
  const mappings = getUrlMappings()
  return mappings[shortCode] || null
}

export const getUrlMappings = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : {}
  } catch (error) {
    console.error('Error reading URL mappings:', error)
    return {}
  }
}

