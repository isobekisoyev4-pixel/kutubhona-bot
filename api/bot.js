// Vercel webhook entry point — deployed as a Serverless Function
// automatically (any file under api/ is auto-detected by Vercel). Reuses
// the same Bot instance/handlers from ../bot.js — never duplicate logic
// here, only wire the webhook adapter.
const { webhookCallback } = require('grammy');
const bot = require('../bot');

module.exports = webhookCallback(bot, 'https');
