require("dotenv").config();
const axios = require("axios");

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
`Here is the link to an online Bible: https://www.bible.com`
  });
});