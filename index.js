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





const { WebClient } = require("@slack/web-api");

const client = new WebClient(process.env.SLACK_BOT_TOKEN);
const CHANNEL = process.env.CHANNEL;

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
  "james 1:12",
  "james 1:17",
  "james 4:10",
  "james 5:14-15",
  "james 4:8",
  "jeremiah 15:19",
  "jeremiah 15:20",
  "jeremiah 17:10",
  "jeremiah 17:14",
  "jeremiah 20:13",
  "jeremiah 24:7",
  "jeremiah 29:11",
  "jeremiah 29:13",
  "jeremiah 30:11",
  "jeremiah 30:17",
  "jeremiah 31:13",
  "jeremiah 31:28",
  "jeremiah 31:3-4",
  "jeremiah 31:34",
  "jeremiah 31:9",
  "jeremiah 32:40",
  "jeremiah 33:3",
  "jeremiah 33:6",
  "jeremiah 33:8",
  "job 19:25-2",
  "joel 2:29",
  "joel 3:16",
  "john 1:12",
  "john 10:28",
  "john 11:25-26",
  "john 12:26",
  "john 14:12",
  "john 14:13",
  "john 14:16-17",
  "john 14:23",
  "john 14:2-3",
  "john 14:26",
  "john 14:27",
  "john 14:3",
  "john 15:10-11",
  "john 15:7",
  "john 16:13",
  "john 16:22",
  "john 16:24",
  "john 16:27",
  "john 16:33",
  "john 3:16",
  "john 3:18",
  "john 3:36",
  "john 5:24",
  "john 5:25",
  "john 6:35",
  "john 6:37-39",
  "john 6:40",
  "john 6:47",
  "john 7:38-39",
  "john 8:12",
  "john 8:34-36",
  "joshua 1:9",
  "joshua 23:14",
  "leviticus 21:8",
  "leviticus 26:4",
  "luke 11:9",
  "luke 12:12",
  "luke 12:8",
  "luke 21:15",
  "malachi 3:17",
  "malachi 3:6",
  "mark 10:29-30",
  "mark 11:24",
  "matthew 10:30-31",
  "matthew 11:28",
  "matthew 11:29",
  "matthew 18:19",
  "matthew 19:28-29",
  "matthew 21:22",
  "matthew 28:20",
  "matthew 5:10",
  "matthew 5:4",
  "matthew 5:7",
  "matthew 5:9",
  "matthew 6:4",
  "matthew 7:7",
  "matthew 7:8",
  "matthew 7:9-11",
  "micah 4:2",
  "micah 7:18-19",
  "micah 7:7",
  "nahum 1:7",
  "nehemiah 8:10",
  "numbers 14:9",
  "numbers 6:24-26",
  "phil 3:21",
  "philippians 1:6",
  "philippians 4:19",
  "philippians 4:6-7",
  "philippians 4:9",
  "proverbs 15:29",
  "proverbs 16:3",
  "proverbs 16:9",
  "proverbs 19:17",
  "proverbs 2:6",
  "proverbs 3:5-6",
  "psalm 10:14",
  "psalm 100:5",
  "psalm 103:12-14",
  "psalm 103:17",
  "psalm 103:3",
  "psalm 103:6",
  "psalm 107:9",
  "psalm 111:5",
  "psalm 112:5",
  "psalm 115:12",
  "psalm 115:13",
  "psalm 116:15",
  "psalm 116:6",
  "psalm 119:165",
  "psalm 119:50",
  "psalm 12:7",
  "psalm 121:2-3",
  "psalm 126:5-6",
  "psalm 130:3-4",
  "psalm 130:7",
  "psalm 138:7",
  "psalm 138:8",
  "psalm 142:3",
  "psalm 145:14",
  "psalm 145:18",
  "psalm 145:19",
  "psalm 147:6",
  "psalm 16:11",
  "psalm 17:15",
  "psalm 18:27-28",
  "psalm 18:30",
  "psalm 23:1",
  "psalm 23:2",
  "psalm 23:3",
  "psalm 23:4",
  "psalm 23:5",
  "psalm 23:6",
  "psalm 25:9",
  "psalm 27:10",
  "psalm 27:5",
  "psalm 28:7",
  "psalm 29:11",
  "psalm 3:3",
  "psalm 30:5",
  "psalm 31:19",
  "psalm 31:23",
  "psalm 32:10",
  "psalm 32:5-6",
  "psalm 32:8",
  "psalm 33:18",
  "psalm 34:17",
  "psalm 34:19",
  "psalm 34:22",
  "psalm 37:10-11",
  "psalm 37:28",
  "psalm 37:34",
  "psalm 37:40",
  "psalm 4:3",
  "psalm 4:8",
  "psalm 41:1",
  "psalm 41:3",
  "psalm 46:1",
  "psalm 46:7",
  "psalm 48:14",
  "psalm 54:4",
  "psalm 5:12",
  "psalm 55:18",
  "psalm 50:15",
  "psalm 55:22",
  "psalm 57:3",
  "psalm 63:8",
  "psalm 65:2",
  "psalm 65:5",
  "psalm 67:7",
  "psalm 68:19",
  "psalm 68:5",
  "psalm 68:7",
  "psalm 72:13",
  "psalm 73:23",
  "psalm 73:24",
  "psalm 73:25-26",
  "psalm 84:11",
  "psalm 85:12",
  "psalm 85:2",
  "psalm 85:8",
  "psalm 86:5",
  "psalm 89:21",
  "psalm 89:33",
  "psalm 91:11",
  "psalm 91:14",
  "psalm 91:4",
  "psalm 91:9-10",
  "psalm 94:12-14",
  "psalm 97:11",
  "psalm 121:3",
  "psalm 145:18",
  "psalm 55:16-17",
  "psalm 55:22",
  "revelation 1:6",
  "revelation 1:9",
  "revelation 21:3-4",
  "romans 10:11-13",
  "romans 16:20",
  "romans 2:7",
  "romans 4:5",
  "romans 5:1-2",
  "romans 6:20",
  "romans 6:22",
  "romans 6:5",
  "romans 8:1",
  "romans 8:11",
  "romans 8:15",
  "romans 8:26-27",
  "romans 8:28",
  "romans 8:32",
  "romans 8:38-39",
  "romans 9:16",
  "zechariah 9:16",
  "zechariah 2:10",
  "zechariah 8:13",
  "zephaniah 3:17",
  "matthew 1:21",
  "hosea 6:6",
  "hosea 8:7",
  "hosea 10:12",
  "hosea 14:4",
]

async function run() {
  const day = Math.floor(Date.now() / 86400000);
  const ref = verses[day % verses.length];

  try {
    const res = await fetch("https://bible-api.com/" + encodeURIComponent(ref));
    const data = await res.json();

    await client.chat.postMessage({
      channel: process.env.CHANNEL,
      text: `Here is our daily Bread:\n*${data.reference}* — ${data.text.trim()}`,
    });
  } catch (err) {
    await client.chat.postMessage({
      channel: process.env.CHANNEL,
      text: "Isaiah 7:14 — Therefore the Lord himself will give you a sign: Behold, the virgin shall conceive and bear a son, and shall call his name Immanuel.",
    });
  }
}

cron.schedule("0 8 * * *", run, { timezone: "Europe/Tallinn" });
