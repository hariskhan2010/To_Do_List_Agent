# Time Estimation Agent

A web-based agent that estimates how long tasks may take using Google's Gemini AI (gemini-2.5-flash model).

## Features

- Estimates task duration with AI-powered insights
- Provides explanations for time estimates
- Clean, responsive user interface
- Secure backend API communication
- Protected API key storage

## Setup Instructions

1. **Get a Gemini API Key**:
   - Visit [Google AI Studio](https://aistudio.google.com/)
   - Create an account and get your API key

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure API Key**:
   - Open `.env` file
   - Replace `your_api_key_here` with your actual Gemini API key

4. **Run the Application**:
   ```bash
   npm start
   ```

   This will start the backend server. The application will be accessible at `http://localhost:3001`

## How to Use

1. Describe your task in the text area (e.g., "Write a 10-page report", "Clean the house", etc.)
2. Click "Estimate Time" button
3. View the estimated duration and explanation provided by the AI

## Files Structure

```
time_estimated_agent/
├── server.js           # Backend server with Express
├── index.html          # Main HTML interface
├── script.js           # Frontend JavaScript
├── styles.css          # Styling for the interface
├── package.json        # Project dependencies
├── .env               # API key storage
└── README.md          # This file
```

## Security Note

✅ **Secure Implementation**: API keys are stored server-side in the `.env` file and never exposed to the client. All Gemini API requests are handled securely through the backend server.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Node.js
- Express.js
- Google Generative AI SDK
- Gemini 2.5 Flash Model