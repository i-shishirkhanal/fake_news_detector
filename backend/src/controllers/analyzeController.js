const geminiService = require('../services/geminiService');
const urlExtractor = require('../services/urlExtractor');

exports.analyzeUrl = async (req, res) => {
    try {
        const { url } = req.body;
        if (!url) return res.status(400).json({ error: 'URL is required' });

        // 1. Extract content
        const articleData = await urlExtractor.extractContent(url);

        // 2. Analyze with Gemini
        const analysisResult = await geminiService.analyzeContent(articleData.text);

        // 3. Construct response
        const response = {
            status: analysisResult.status,
            score: analysisResult.score,
            summary: analysisResult.summary,
            evidence: analysisResult.evidence,
            article: {
                title: articleData.title,
                text: articleData.text.substring(0, 500) + '...', // Truncate for preview
                publisher: articleData.publisher,
                published_at: articleData.published_at,
                url: url
            }
        };

        res.json(response);
    } catch (error) {
        console.error('Analysis Error:', error);
        res.status(500).json({ error: 'Failed to analyze URL', details: error.message });
    }
};

exports.analyzeText = async (req, res) => {
    try {
        const { text } = req.body;
        if (!text) return res.status(400).json({ error: 'Text is required' });

        const analysisResult = await geminiService.analyzeContent(text);

        res.json({
            status: analysisResult.status,
            score: analysisResult.score,
            summary: analysisResult.summary,
            evidence: analysisResult.evidence,
            article: {
                text: text.substring(0, 500) + '...'
            }
        });
    } catch (error) {
        console.error('Analysis Error:', error);
        res.status(500).json({ error: 'Failed to analyze text', details: error.message });
    }
};
