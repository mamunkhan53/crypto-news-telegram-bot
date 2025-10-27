const RssParser = require('rss-parser');
const { rssFeeds } = require('./config');

const parser = new RssParser({
  timeout: 10000, // 10-second timeout for fetching
});

/**
 * Fetches all articles from all configured RSS feeds.
 * @returns {Promise<Array>} A promise that resolves to an array of new articles.
 */
async function fetchAllFeeds() {
  console.log('Fetching all feeds...');
  let allNewArticles = [];

  // Create an array of promises for all feed-fetching operations
  const fetchPromises = rssFeeds.map(async (feed) => {
    try {
      const parsedFeed = await parser.parseURL(feed.url);

      // Add the source name to each item for later use
      const articles = parsedFeed.items.map(item => ({
        ...item,
        sourceName: feed.name, // Attach the source name
      }));

      return articles;
    } catch (error) {
      console.error(`Error fetching feed ${feed.name}: ${error.message}`);
      return []; // Return an empty array on failure
    }
  });

  // Wait for all feeds to be fetched
  const results = await Promise.allSettled(fetchPromises);

  // Consolidate all articles from successful fetches
  results.forEach((result) => {
    if (result.status === 'fulfilled') {
      allNewArticles = allNewArticles.concat(result.value);
    }
  });

  // Sort all articles by date, newest first
  allNewArticles.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

  console.log(`Fetched a total of ${allNewArticles.length} articles.`);
  return allNewArticles;
}

module.exports = {
  fetchAllFeeds,
};