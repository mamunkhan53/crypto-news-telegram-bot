const fs = require('fs');
const config = require('./config');
const { fetchAllFeeds } = require('./feedParser');
const { postToChannel } = require('./telegramBot');

// --- Simple JSON Database for Tracking Posted Articles ---
let seenArticles = new Set();

function loadDatabase() {
  try {
    if (fs.existsSync(config.dbFilePath)) {
      const data = fs.readFileSync(config.dbFilePath, 'utf8');
      const json = JSON.parse(data);
      seenArticles = new Set(json.seenArticles || []);
      console.log(`Loaded ${seenArticles.size} seen articles from database.`);
    } else {
      console.log('No database file found, starting fresh.');
      saveDatabase(); // Create the file
    }
  } catch (error) {
    console.error(`Error loading database: ${error.message}`);
    // If DB is corrupt, start fresh
    seenArticles = new Set();
  }
}

function saveDatabase() {
  try {
    const data = JSON.stringify({ seenArticles: [...seenArticles] }, null, 2);
    fs.writeFileSync(config.dbFilePath, data, 'utf8');
  } catch (error) {
    console.error(`Error saving database: ${error.message}`);
  }
}

/**
 * Checks if an article is new and not already posted.
 * We use 'guid' as the primary unique ID. If not present, we fall back to 'link'.
 * @param {object} article - The article object.
 * @returns {boolean} - True if the article is new, false otherwise.
 */
function isArticleNew(article) {
  const articleId = article.guid || article.link;
  if (!articleId) {
    console.warn('Article has no guid or link, skipping:', article.title);
    return false;
  }
  return !seenArticles.has(articleId);
}

/**
 * Marks an article as "seen" and saves it to the database.
 * @param {object} article - The article object.
 */
function markArticleAsSeen(article) {
  const articleId = article.guid || article.link;
  if (articleId) {
    seenArticles.add(articleId);
  }
}

/**
 * Checks if an article matches the user-defined keywords.
 * If no keywords are defined, it always returns true.
 * @param {object} article - The article object.
 * @returns {boolean} - True if the article is relevant, false otherwise.
 */
function isArticleRelevant(article) {
  const keywords = config.filterKeywords;
  if (keywords.length === 0) {
    return true; // No keywords, so all articles are relevant
  }

  const title = (article.title || '').toLowerCase();
  const content = (article.contentSnippet || article.content || '').toLowerCase();

  return keywords.some(keyword => {
    const lowerKeyword = keyword.toLowerCase();
    return title.includes(lowerKeyword) || content.includes(lowerKeyword);
  });
}

// --- Main Application Logic ---

async function checkFeedsAndPost() {
  console.log('Starting new check cycle...');
  try {
    const allArticles = await fetchAllFeeds();
    let newPostsFound = 0;

    // We iterate backwards (oldest to newest) to post in chronological order
    for (const article of allArticles.reverse()) {
      if (isArticleNew(article)) {
        if (isArticleRelevant(article)) {
          // Post to Telegram
          await postToChannel(article, article.sourceName);
          newPostsFound++;
        }
        // Mark as seen regardless of relevance to avoid re-checking
        markArticleAsSeen(article);
      }
    }

    if (newPostsFound > 0) {
      console.log(`Posted ${newPostsFound} new relevant articles.`);
      saveDatabase(); // Save the updated list of seen articles
    } else {
      console.log('No new relevant articles found.');
    }
  } catch (error) {
    console.error(`An error occurred during the check cycle: ${error.message}`);
  }
  console.log(`Next check in ${config.checkIntervalMs / 60000} minutes.`);
}

// --- Application Start ---

function main() {
  console.log('Crypto News Bot starting...');
  console.log(`Checking feeds every ${config.checkIntervalMs / 60000} minutes.`);
  console.log(`Posting to channel: ${config.telegram.channelId}`);
  if (config.filterKeywords.length > 0) {
    console.log(`Filtering for keywords: ${config.filterKeywords.join(', ')}`);
  } else {
    console.log('No keywords set. Posting ALL new articles.');
  }

  // 1. Load the database of seen articles
  loadDatabase();

  // 2. Run the first check immediately
  checkFeedsAndPost();

  // 3. Set up the interval to run checks repeatedly
  setInterval(checkFeedsAndPost, config.checkIntervalMs);
}

main();