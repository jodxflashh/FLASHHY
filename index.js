
const { Client, GatewayIntentBits } = require('discord.js');
const Parser = require('rss-parser');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const parser = new Parser();

const CHAT_CHANNEL = '1581252293838508072';
const NOTIFY_CHANNEL = '1581249804590252033';

const YOUTUBE_CHANNELS = [
  { name: 'FLASHH', id: 'UCTp43UzBPeuTTxond6LG9Ag' },
  { name: 'AAYU', id: 'UCcgvyBzO42YwYl6U540fj2Q' }
];

const seenVideos = new Set();
let initialized = false;

client.once('ready', () => {
  console.log('🔥 FLASHHY is online!');

  checkVideos();
  setInterval(checkVideos, 60000);
});

client.on('messageCreate', async message => {
  if (message.author.bot) return;

  const text = message.content.toLowerCase().trim();

  if (text === '!ping') {
    return message.reply('⚔️ FLASHHY is online!');
  }

  if (text === '!help') {
    return message.reply(
      '⚔️ **DEADLY SMP COMMANDS**\n!ping - Bot status\n!help - Help\n!rules - Server rules'
    );
  }

  if (text === '!rules') {
    return message.reply(
      '📜 Respect players, no spam, no harassment. Respect staff!'
    );
  }

  if (message.channel.id !== CHAT_CHANNEL) return;

  if (text === 'hi' || text === 'hello') {
    return message.reply(`Hello ${message.author.username}! ⚔️`);
  }

  if (text.includes('how are you')) {
    return message.reply("I'm doing great! Welcome to DEADLY SMP ⚔️");
  }

  if (text.includes('deadly smp')) {
    return message.reply('🔥 Welcome to DEADLY SMP!');
  }
});

async function checkVideos() {
  try {
    const channel = await client.channels.fetch(NOTIFY_CHANNEL);

    if (!channel || !channel.isTextBased()) return;

    for (const yt of YOUTUBE_CHANNELS) {
      try {
        const feed = await parser.parseURL(
          `https://www.youtube.com/feeds/videos.xml?channel_id=${yt.id}`
        );

        const videos = [...feed.items].reverse();

        for (const video of videos) {
          if (seenVideos.has(video.id)) continue;

          seenVideos.add(video.id);

          if (initialized) {
            await channel.send(
              `🔥 **${yt.name}** UPLOADED VIDEO\n${video.link}`
            );
          }
        }
      } catch (error) {
        console.log(`YouTube ${yt.name} error:`, error.message);
      }
    }

    initialized = true;
  } catch (error) {
    console.log('Notification error:', error.message);
  }
}

client.login(process.env.DISCORD_TOKEN);
