# Favourite Places App

A React Native app built with Expo for managing your favorite places with location services and maps integration.

## Setup

### Environment Variables

This app uses environment variables to securely store API keys. Follow these steps to set up your environment:

1. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file and replace `your_google_api_key_here` with your actual Google Maps API key:

   ```
   GOOGLE_API_KEY=your_actual_google_api_key_here
   ```

3. Make sure the `.env` file is never committed to version control (it's already in `.gitignore`).

### Getting Your Google Maps API Key

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - Maps Static API
   - Geocoding API
4. Create credentials (API Key)
5. Copy the API key to your `.env` file

### Running the App

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

## Security Notes

- Never commit your `.env` file to version control
- The `.env.example` file shows the required environment variables without exposing actual values
- API keys are loaded securely through Expo Constants at runtime
