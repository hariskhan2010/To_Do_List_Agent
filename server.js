const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Serve static files from the root directory
app.use(express.static('.'));

// Route to estimate task time
app.post('/api/estimate-time', async (req, res) => {
    try {
        const { taskDescription } = req.body;

        if (!taskDescription) {
            return res.status(400).json({ error: 'Task description is required' });
        }

        console.log('Received task description:', taskDescription);
        console.log('API Key loaded:', process.env.GEMINI_API_KEY ? 'Yes' : 'No');

        // Check if API key is available
        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                error: 'GEMINI_API_KEY is not set in environment variables',
                message: 'Please set your Gemini API key in the .env file'
            });
        }

        // Initialize the Gemini model
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        // Create a prompt for time estimation
        const prompt = `
            Estimate how long the following task would take to complete.
            Provide your response in the following format:

            ESTIMATED TIME: [time duration]
            EXPLANATION: [brief explanation of factors considered]

            Task: ${taskDescription}

            Consider factors like complexity, typical human performance, required resources,
            and common timeframes for similar tasks. Be realistic and specific.
        `;

        console.log('Sending request to Gemini API...');
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        console.log('Received response from Gemini API');

        // Parse the response to extract time and explanation
        // Look for the ESTIMATED TIME and EXPLANATION sections in the response
        const timeMatch = text.match(/ESTIMATED TIME:\s*(.*?)(?:\n|$)/i);
        const explanationMatch = text.match(/EXPLANATION:\s*(.*?)(?:\n\n|\n(?=\w+:)|$)/is);

        if (timeMatch && explanationMatch) {
            res.json({
                success: true,
                estimatedTime: timeMatch[1].trim(),
                explanation: explanationMatch[1].trim()
            });
        } else {
            // If the exact format isn't found, try to extract the most relevant information
            // Find the first occurrence of "ESTIMATED TIME" and "EXPLANATION"
            const allTimeMatches = text.match(/ESTIMATED TIME:\s*([^\n]+)/gi) || [];
            const allExplanationMatches = text.match(/EXPLANATION:\s*([^\n]+)/gi) || [];

            let estimatedTime = "Unable to parse response";
            let explanation = text.substring(0, 500) + (text.length > 500 ? '...' : '');

            if (allTimeMatches.length > 0) {
                // Extract just the time value after "ESTIMATED TIME:"
                estimatedTime = allTimeMatches[0].replace(/ESTIMATED TIME:\s*/i, '').trim();
            }

            if (allExplanationMatches.length > 0) {
                // Extract just the explanation after "EXPLANATION:"
                explanation = allExplanationMatches[0].replace(/EXPLANATION:\s*/i, '').trim();
            }

            res.json({
                success: true,
                estimatedTime,
                explanation
            });
        }
    } catch (error) {
        console.error('Error estimating time:', error);
        res.status(500).json({
            error: 'Failed to estimate time',
            message: error.message
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to use the Time Estimation Agent`);
});