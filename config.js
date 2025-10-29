// Load environment variables from .env file
require("dotenv").config();

module.exports = {
  // Telegram Bot Configuration
  telegram: {
    token: process.env.TELEGRAM_BOT_TOKEN,
    channelId: process.env.TELEGRAM_CHANNEL_ID,
  },

  // List of RSS feeds to monitor
  // Add or remove any RSS feed URL here.
  rssFeeds: [
    {
      name: "CoinDesk",
      url: "https://www.coindesk.com/arc/outboundfeeds/rss/?outputType=xml",
    },
    {
      name: "CryptoNews.com",
      url: "https://cryptonews.com/news/feed/",
    },
    {
      name: "CryptoSlate.com",
      url: "https://cryptoslate.com/feed/",
    },
    {
      name: "Decrypt.co",
      url: "https://decrypt.co/feed",
    },
    {
      name: "BeInCrypto.com",
      url: "https://beincrypto.com/bitcoin-news/feed/",
    },
    {
      name: "NewsBTC.com",
      url: "https://www.newsbtc.com/feed",
    },
    {
      name: "Watcher.Guru (Telegram Channel)",
      url: "https://rss.app/feeds/esGsKlwnZNkfGVit.xml",
    },
    // {
    //   name: 'Crypto.com (if you find a feed)',
    //   url: 'FEED_URL_HERE'
    // }
  ],

  // --- Filtering Configuration ---

  // Keywords to check for in the article title or content.
  // The script is case-insensitive.
  // If this list is EMPTY, *all* new articles will be posted.
  // Example: ['bitcoin', 'ethereum', 'sec', 'binance']
  filterKeywords: [],

  // --- Timing Configuration ---

  // How often to check for new articles (in milliseconds)
  // 30 minutes = 30 * 60 * 1000
  checkIntervalMs: 5 * 60 * 1000, // 5 minutes

  // --- Database Configuration ---
  dbFilePath: "./db.json",
};
