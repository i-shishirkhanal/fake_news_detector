const axios = require('axios');
const cheerio = require('cheerio');

exports.extractContent = async (url) => {
    try {
        const { data } = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });
        const $ = cheerio.load(data);

        // Basic extraction logic
        const title = $('head > title').text() || $('h1').first().text();

        // Remove scripts, styles, etc.
        $('script').remove();
        $('style').remove();
        $('nav').remove();
        $('header').remove();
        $('footer').remove();
        $('iframe').remove();
        $('noscript').remove();

        // Get paragraphs
        let text = '';
        $('p').each((i, el) => {
            const paragraph = $(el).text().trim();
            if (paragraph.length > 20) { // Filter out very short lines
                text += paragraph + '\n\n';
            }
        });

        const publisher = $('meta[property="og:site_name"]').attr('content') || new URL(url).hostname;
        const published_at = $('meta[property="article:published_time"]').attr('content') || '';

        return {
            title: title.trim(),
            text: text.trim(),
            publisher,
            published_at
        };
    } catch (error) {
        throw new Error(`Extraction failed: ${error.message}`);
    }
};
