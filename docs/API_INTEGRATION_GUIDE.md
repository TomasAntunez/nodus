# API Integration Guide

This document explains how to set up external API integrations for the RiskInsight Gastro platform (Argentina).

## Required APIs

### 1. Google Places API (Competition Analysis)

**Purpose**: Fetch competitor data, ratings, and market saturation metrics for Argentina.

**Setup**:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable "Places API" and "Geocoding API"
4. Create credentials (API Key)
5. Add to Vercel environment variables: `GOOGLE_PLACES_API_KEY`

**Cost**: Free tier includes 28,500 requests/month

**Note**: All geocoding requests are automatically scoped to Argentina.

### 2. OpenWeatherMap API (Climate Data)

**Purpose**: Fetch weather and climate information for Argentine cities.

**Setup**:
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your API key from the dashboard
3. Add to Vercel environment variables: `OPENWEATHER_API_KEY`

**Cost**: Free tier includes 1,000 requests/day

### 3. Database (PostgreSQL)

**Purpose**: Store projects, reports, and chat history.

**Setup Options**:
- **Supabase**: Free tier available, includes auth
- **Neon**: Serverless PostgreSQL, free tier available
- **Vercel Postgres**: Integrated with Vercel platform

**Setup**:
1. Create a database instance
2. Run the SQL scripts in `/scripts` folder
3. Add connection string to Vercel: `NEON_DATABASE_URL`

### 4. AI SDK (Chat Functionality)

**Purpose**: Power the contextual AI chat assistant.

**Setup**:
The AI SDK uses Vercel AI Gateway by default, which provides access to:
- OpenAI (GPT-4, GPT-3.5)
- Anthropic (Claude)
- Other providers

No additional API keys needed - it's automatically configured in Vercel projects.

### 5. Argentina-Specific Data Sources (Optional)

**INDEC (Instituto Nacional de Estadística y Censos)**
- Purpose: Official demographic and economic data
- API: Currently uses mock data (no public API available)
- Future: Integrate with INDEC datasets when available

**Real Estate APIs**
- **Mercado Libre**: Property listings and rent estimates
- **Properati**: Real estate market data
- **Zonaprop**: Commercial property data
- Note: These require business partnerships for API access

## Environment Variables

Add these to your Vercel project:

\`\`\`bash
GOOGLE_PLACES_API_KEY=your_key_here
OPENWEATHER_API_KEY=your_key_here
DATABASE_URL=your_connection_string_here
\`\`\`

## Fallback Behavior

The application includes mock data generators for all APIs with Argentina-specific data. If API keys are not configured:
- Competition data uses city-based estimates (Buenos Aires, Córdoba, Rosario, Mendoza, etc.)
- Climate data uses Argentine climate profiles
- Demographic data uses INDEC statistical averages
- Currency is always in Argentine Pesos (ARS)
- The app remains fully functional for testing

## Production Recommendations

1. **Rate Limiting**: Implement caching to reduce API calls
2. **Error Handling**: All API clients include fallback mechanisms
3. **Monitoring**: Track API usage and costs
4. **Security**: Never commit API keys to version control
5. **Currency Updates**: Consider integrating with Banco Central API for real-time exchange rates
