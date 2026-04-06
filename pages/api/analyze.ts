import { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';
import * as cheerio from 'cheerio';

interface WordCount {
  word: string;
  count: number;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    // Validate URL
    let targetUrl = url;
    if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
      targetUrl = 'https://' + targetUrl;
    }

    // Fetch the website
    const response = await axios.get(targetUrl, {
      timeout: 10000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    // Parse HTML
    const $ = cheerio.load(response.data);

    // Remove script, style, and other non-content tags
    $('script, style, noscript, iframe, svg').remove();

    // Get text content
    const text = $('body').text();

    // Process text - extract Korean and English words
    const koreanWords = text.match(/[가-힣]+/g) || [];
    const englishWords = text.match(/[a-zA-Z]+/g) || [];
    
    // Combine and filter
    const allWords = [...koreanWords, ...englishWords]
      .map(word => word.toLowerCase())
      .filter(word => word.length > 1); // Filter out single characters

    // Count word frequency
    const wordCount: { [key: string]: number } = {};
    allWords.forEach(word => {
      wordCount[word] = (wordCount[word] || 0) + 1;
    });

    // Convert to array and sort by frequency
    const sortedWords: WordCount[] = Object.entries(wordCount)
      .map(([word, count]) => ({ word, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 100); // Top 100 words

    // Get statistics
    const stats = {
      totalWords: allWords.length,
      uniqueWords: Object.keys(wordCount).length,
      koreanWords: koreanWords.length,
      englishWords: englishWords.length
    };

    return res.status(200).json({
      success: true,
      url: targetUrl,
      stats,
      words: sortedWords
    });

  } catch (error: any) {
    console.error('Error analyzing website:', error);
    return res.status(500).json({ 
      error: '웹사이트를 분석하는 중 오류가 발생했습니다.',
      details: error.message 
    });
  }
}
