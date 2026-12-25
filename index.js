require("dotenv").config();
const axios = require("axios");
const cron = require("node-cron");

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/christianbot-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});


(async () => {
  await app.start();
  console.log("bot is running!");
})();


app.command("/christianbot-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text:
`Available Commands:
/christianbot-ping - Check bot latency
/christianbot-help - Show this help message
/christianbot-bibleverse - Get a random Bible verse
/christianbot-bible - Get a link to an online Bible`
  });
});


app.command("/christianbot-bibleverse", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get(
  "https://labs.bible.org/api/?passage=random&type=json"
);
const verse = response.data[0];
await respond({
  text: `Random Bible verse for you:\n${verse.bookname} ${verse.chapter}:${verse.verse} — ${verse.text}`
});
  } catch (err) {
    await respond({ text: "Failed to fetch a random Bible verse, sorry!" });
  }
});


app.command("/christianbot-bible", async ({ ack, respond }) => {
  await ack();
  await respond({
    text:
`Here's the link to an online Bible: https://www.bible.com`
  });
});


const verses = [
  "genesis 1:1",
  "2 corinthians 1:7",
  "2 corinthians 10:4-5",
  "2 corinthians 5:17",
  "2  timothy 1:7",
  "acts 1:11",
  "acts 10:43",
  "acts 16:31",
  "colossians 3:24",
  "colossians 3:4",
  "daniel 9:9",
  "deuteronomy 10:21",
  "deuteronomy 20:4",
  "deuteronomy 31:6",
  "deuteronomy 31:8",
  "deuteronomy 33:27",
  "deuteronomy 4:29",
  "deuteronomy 8:18",
  "deuteronomy 8:5",
  "ephesians 1:18-19",
  "ephesians 1:7",
  "ephesians 2:14",
  "ephesians 2:4-7",
  "ephesians 3:12",
  "ephesians 3:19",
  "ephesians 5:8",
  "ephesians 1:4",
  "ephesians 5:25-27",
  "exodus 14:13",
  "exodus 15:13",
  "exodus 19:5-6",
  "exodus 33:14",
  "exodus 34:24",
  "ezekiel 34:26",
  "ezekiel 34:31",
  "ezekiel 36:26",
  "ezekiel 36:9",
  "galatians 3:26",
  "genesis 12:3",
  "genesis 12:7",
  "genesis 17:7",
  "genesis 28:15",
  "habakkuk 3:19",
  "haggai 2:4",
  "hebrews 10:36",
  "hebrews 12:10",
  "hebrews 13:5",
  "hebrews 13:6",
  "hebrews 6:10",
  "hebrews 7:25",
  "hebrews 9:28",
  "hosea 13:14",
  "hosea 6:3",
  "1 corinthians 15:51-52",
  "1 corinthians 3:8-9",
  "1 corinthians 4:3-5",
  "1 corinthians 10:13",
  "1 corinthians 6:11",
  "1 john 1:9",
  "1 john 2:23",
  "1 john 3:2",
  "1 john 3:9",
  "1 john 5:11-12",
  "1 john 5:14-15",
  "1 john 5:18",
  "1 peter 1:3-5",
  "1 peter 2:2-5",
  "1 peter 2:9",
  "1 peter 3:11-12",
  "1 peter 5:10",
  "1 peter 5:4",
  "1 samuel 17:47",
  "1 thessalonians 4:13-14",
  "1 thessalonians 4:3",
  "1 thessalonians 3:3",
  "1 thessalonians 4:16-17",
  "2 chronicles 7:14",
  "2 corinthians 3:18",
  "2 corinthians 4:14",
  "2 corinthians 5:21",
  "2 corinthians 6:18",
  "2 corinthians 9:10-11",
  "2 corinthians 1:10",
  "2 corinthians 1:3-4",
  "2 corinthians 9:8",
  "2 corinthians 12:9",
  "2 peter 1:3",
  "2 samuel 14:14",
  "2 samuel 22:4",
  "2 thessalonians 1:6-7",
  "2 timothy 4:8",
  "2 timothy 1:12",
  "2 timothy 2:13",
  "isaiah 1:18",
  "isaiah 11:4",
  "isaiah 12:2",
  "isaiah 25:8",
  "isaiah 26:19",
  "isaiah 26:3",
  "isaiah 30:15",
  "isaiah 30:21",
  "isaiah 33:22",
  "isaiah 33:6",
  "isaiah 35:10",
  "isaiah 35:4",
  "isaiah 38:20",
  "isaiah 40:11",
  "isaiah 40:28",
  "isaiah 40:29",
  "isaiah 40:31",
  "isaiah 41:10",
  "isaiah 41:13",
  "isaiah 42:16",
  "isaiah 43:1",
  "isaiah 43:2",
  "isaiah 43:25",
  "isaiah 44:22",
  "isaiah 45:2",
  "isaiah 49:15",
  "isaiah 49:25",
  "isaiah 50:7",
  "isaiah 51:11",
  "isaiah 51:12",
  "isaiah 51:6",
  "isaiah 54:10",
  "isaiah 54:14",
  "isaiah 54:17",
  "isaiah 54:8",
  "isaiah 55:7",
  "isaiah 57:15",
  "isaiah 57:18",
  "isaiah 57:2",
  "isaiah 58:11",
  "isaiah 58:9",
  "isaiah 59:1",
  "isaiah 63:16",
  "isaiah 65:24",
  "",
  "",
  "",
  "",
  "",
  "",
]



