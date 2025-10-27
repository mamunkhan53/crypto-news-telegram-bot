# Crypto News Bot

## Overview
A Telegram bot that monitors cryptocurrency news from multiple RSS feeds and automatically posts new articles to a Telegram channel. The bot checks for updates every 30 minutes and maintains a database to avoid duplicate posts.

## Current State
- **Status**: Running successfully in Replit
- **Dependencies**: Installed and configured
- **RSS Feeds**: CoinDesk, CryptoNews.com, CoinTelegraph (partial - XML parsing issue)
- **Last Updated**: October 27, 2025

## Project Structure
```
/crypto-news-bot
├── index.js          # Main application logic and scheduling
├── config.js         # Configuration settings (feeds, interval, keywords)
├── feedParser.js     # RSS feed fetching and parsing
├── telegramBot.js    # Telegram message posting
├── db.json           # Simple JSON database for tracking posted articles
├── package.json      # npm dependencies and scripts
├── .env              # Environment variables (bot token, channel ID)
└── replit.md         # This documentation file
```

## Features
- Fetches articles from multiple crypto news RSS feeds
- Posts new articles to configured Telegram channel
- Tracks posted articles to prevent duplicates
- Optional keyword filtering for relevant articles
- Configurable check interval (default: 30 minutes)

## Configuration

### Environment Variables (.env)
- `TELEGRAM_BOT_TOKEN`: Your bot token from @BotFather
- `TELEGRAM_CHANNEL_ID`: Your channel ID (e.g., @allcryptonews247)

### RSS Feeds (config.js)
Currently monitoring:
- CoinDesk
- CryptoNews.com
- CoinTelegraph

### Check Interval
Set to 30 minutes by default. Can be adjusted in `config.js` via `checkIntervalMs`.

### Keyword Filtering
Currently disabled (empty array). Add keywords in `config.js` to filter articles.

## Important Setup Step Required
⚠️ **The bot must be added as an administrator to your Telegram channel before it can post messages.**

Current error: `403 Forbidden: bot is not a member of the channel chat`

To fix this:
1. Go to your Telegram channel (@allcryptonews247)
2. Add the bot as a channel administrator
3. Grant it permission to post messages
4. The bot will automatically resume posting once permissions are granted

## Running the Bot
The bot runs automatically via the "Crypto News Bot" workflow.
- Command: `npm start`
- Output: Console logs showing feed fetches and posting status

## Database
The bot uses a simple JSON file (`db.json`) to track which articles have been posted. This prevents duplicate posts across restarts.

## Known Issues
- CoinTelegraph RSS feed occasionally has XML parsing errors but doesn't affect overall functionality
- Bot requires channel admin permissions to post (this is expected behavior, not a bug)

## Recent Changes
- October 27, 2025: Initial setup in Replit environment
  - Installed Node.js 20
  - Installed npm dependencies
  - Configured workflow for continuous operation
  - Bot is fetching feeds successfully and ready to post once channel permissions are configured
