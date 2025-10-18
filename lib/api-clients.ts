// External API clients for data gathering

interface GooglePlacesResult {
  name: string
  rating: number
  user_ratings_total: number
  types: string[]
  vicinity: string
}

interface WeatherData {
  main: {
    temp: number
  }
  weather: Array<{
    main: string
    description: string
  }>
}

interface CensusData {
  population: number
  median_income: number
  employment_rate: number
}

// Google Places API - Competition Analysis
export async function fetchCompetitors(locality: string, businessType: string, radius = 5000) {
  // Requires: GOOGLE_PLACES_API_KEY
  const apiKey = process.env.GOOGLE_PLACES_API_KEY

  if (!apiKey) {
    console.warn("[v0] Google Places API key not configured, using mock data")
    return generateMockCompetitors(locality, businessType)
  }

  try {
    const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(locality)},Argentina&key=${apiKey}`
    const geocodeResponse = await fetch(geocodeUrl)
    const geocodeData = await geocodeResponse.json()

    if (!geocodeData.results?.[0]) {
      throw new Error("Location not found")
    }

    const { lat, lng } = geocodeData.results[0].geometry.location

    // Search for nearby competitors
    const searchUrl = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radius}&type=restaurant&key=${apiKey}`
    const searchResponse = await fetch(searchUrl)
    const searchData = await searchResponse.json()

    return processCompetitorData(searchData.results || [])
  } catch (error) {
    console.error("[v0] Error fetching competitors:", error)
    return generateMockCompetitors(locality, businessType)
  }
}

// OpenWeatherMap API - Climate Data
export async function fetchClimateData(locality: string) {
  // Requires: OPENWEATHER_API_KEY
  const apiKey = process.env.OPENWEATHER_API_KEY

  if (!apiKey) {
    console.warn("[v0] OpenWeather API key not configured, using mock data")
    return generateMockClimateData(locality)
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(locality)}&appid=${apiKey}&units=metric`
    const response = await fetch(url)
    const data: WeatherData = await response.json()

    return {
      avg_temperature: data.main.temp,
      rainfall_mm: 640, // Would need historical data API for accurate rainfall
      sunny_days: 250, // Would need historical data API for accurate sunny days
    }
  } catch (error) {
    console.error("[v0] Error fetching climate data:", error)
    return generateMockClimateData(locality)
  }
}

// Census/Demographic Data API
export async function fetchDemographicData(locality: string) {
  // This would integrate with INDEC (Instituto Nacional de Estadística y Censos de Argentina)
  // For now, returns mock data
  console.warn("[v0] Demographic API not configured, using mock data")
  return generateMockDemographicData(locality)
}

// Real Estate API - Rent Estimates
export async function fetchRentEstimates(locality: string, businessType: string) {
  // This would integrate with real estate APIs (Mercado Libre, Properati, Zonaprop, etc.)
  // For now, returns mock data
  console.warn("[v0] Real estate API not configured, using mock data")
  return generateMockRentData(locality, businessType)
}

// Helper functions to process API responses
function processCompetitorData(results: GooglePlacesResult[]) {
  const total = results.length
  const byType: Record<string, number> = {
    restaurante: 0,
    cafeteria: 0,
    bar: 0,
    food_truck: 0,
    comida_rapida: 0,
  }

  let totalRating = 0
  let ratingCount = 0

  results.forEach((place) => {
    // Categorize by type
    if (place.types.includes("restaurant")) byType.restaurante++
    if (place.types.includes("cafe")) byType.cafeteria++
    if (place.types.includes("bar")) byType.bar++
    if (place.types.includes("meal_takeaway")) byType.comida_rapida++

    // Calculate average rating
    if (place.rating) {
      totalRating += place.rating
      ratingCount++
    }
  })

  return {
    total_competitors: total,
    by_type: byType,
    avg_rating: ratingCount > 0 ? totalRating / ratingCount : 4.0,
    market_saturation: Math.min(total / 1000, 1), // Normalize to 0-1
  }
}

// Mock data generators for development
function generateMockCompetitors(locality: string, businessType: string) {
  const baseCompetitors = locality.toLowerCase().includes("buenos aires")
    ? 1247
    : locality.toLowerCase().includes("córdoba")
      ? 623
      : locality.toLowerCase().includes("rosario")
        ? 487
        : locality.toLowerCase().includes("mendoza")
          ? 356
          : 420

  return {
    total_competitors: baseCompetitors,
    by_type: {
      restaurante: Math.floor(baseCompetitors * 0.62),
      cafeteria: Math.floor(baseCompetitors * 0.22),
      bar: Math.floor(baseCompetitors * 0.12),
      food_truck: Math.floor(baseCompetitors * 0.03),
      comida_rapida: Math.floor(baseCompetitors * 0.01),
    },
    avg_rating: 4.2,
    market_saturation: 0.68,
  }
}

function generateMockClimateData(locality: string) {
  const climateProfiles: Record<string, any> = {
    "buenos aires": { avg_temperature: 17.5, rainfall_mm: 1146, sunny_days: 220 },
    córdoba: { avg_temperature: 17.8, rainfall_mm: 750, sunny_days: 240 },
    rosario: { avg_temperature: 18.2, rainfall_mm: 950, sunny_days: 230 },
    mendoza: { avg_temperature: 16.5, rainfall_mm: 220, sunny_days: 280 },
    "mar del plata": { avg_temperature: 14.8, rainfall_mm: 900, sunny_days: 210 },
  }

  const key = locality.toLowerCase()
  return climateProfiles[key] || { avg_temperature: 17.0, rainfall_mm: 800, sunny_days: 230 }
}

function generateMockDemographicData(locality: string): CensusData {
  const demographicProfiles: Record<string, CensusData> = {
    "buenos aires": { population: 3075646, median_income: 850000, employment_rate: 91.5 },
    córdoba: { population: 1391000, median_income: 720000, employment_rate: 90.2 },
    rosario: { population: 948312, median_income: 680000, employment_rate: 89.8 },
    mendoza: { population: 115041, median_income: 650000, employment_rate: 88.5 },
    "mar del plata": { population: 614350, median_income: 620000, employment_rate: 87.3 },
  }

  const key = locality.toLowerCase()
  return demographicProfiles[key] || { population: 500000, median_income: 700000, employment_rate: 89.0 }
}

function generateMockRentData(locality: string, businessType: string) {
  const baseRent = locality.toLowerCase().includes("buenos aires")
    ? 850000
    : locality.toLowerCase().includes("córdoba")
      ? 520000
      : locality.toLowerCase().includes("rosario")
        ? 480000
        : locality.toLowerCase().includes("mendoza")
          ? 420000
          : 500000

  const typeMultiplier =
    businessType === "restaurante" ? 1.2 : businessType === "cafeteria" ? 1.0 : businessType === "bar" ? 0.9 : 0.7

  return {
    rent_estimate: Math.round(baseRent * typeMultiplier),
    labor_costs: 1200000,
    supplies_costs: 850000,
    utilities: 180000,
  }
}
