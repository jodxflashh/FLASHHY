
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const CHAT_CHANNEL = 'PUT_PUBLIC_CHAT_CHANNEL_ID_HERE';

client.once('ready', () => {
  console.log(`${client.user.tag} is online!`);
});

client.on('messageCreate', async message => {
  if (message.author.bot) return;

  const text = message.content.toLowerCase().trim();

  if (text === '!ping') {
    return message.reply('⚔️ FLASHHY is online!');
  }

  if (text === '!help') {
    return message.reply(
      '⚔️ **DEADLY SMP HELP**\n!ping - Bot status\n!rules - Server rules\n!help - Help'
    );
  }

  if (text === '!rules') {
    return message.reply(
      '📜 Follow server rules. Respect players, no spam, no harassment and respect staff!'
    );
  }

  if (message.channel.id !== CHAT_CHANNEL) return;

  if (text.includes('hello') || text.includes('hi')) {
    return message.reply(`Hello ${message.author.username}! ⚔️`);
  }

  if (text.includes('how are you')) {
    return message.reply("I'm doing great! Welcome to DEADLY SMP ⚔️");
  }

  if (text.includes('deadly smp')) {
    return message.reply('🔥 Welcome to DEADLY SMP!');
  }
});

client.login(process.env.DISCORD_TOKEN);

