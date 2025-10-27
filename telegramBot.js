const TelegramBot = require('node-telegram-bot-api');
const { telegram } = require('./config');

// Initialize the bot
let bot;
if (telegram.token) {
  bot = new TelegramBot(telegram.token);
} else {
  console.error('TELEGRAM_BOT_TOKEN is not set. Please check your .env file.');
  process.exit(1);
}

/**
 * Sends a formatted message to the configured Telegram channel.
 * @param {object} article - The article object from rss-parser.
 * @param {string} sourceName - The name of the RSS feed source.
 */
async function postToChannel(article, sourceName) {
  if (!telegram.channelId) {
    console.error('TELEGRAM_CHANNEL_ID is not set. Please check your .env file.');
    return;
  }

  // Format the message
  const message = `
📰 **New Post from ${sourceName}**

**${article.title}**

${article.link}
  `;

  try {
    await bot.sendMessage(telegram.channelId, message, {
      parse_mode: 'Markdown',
      disable_web_page_preview: false,
    });
    console.log(`Successfully posted article to Telegram: ${article.title}`);
  } catch (error) {
    console.error(`Failed to send message to Telegram: ${error.message}`);
  }
}

module.exports = {
  postToChannel,
};