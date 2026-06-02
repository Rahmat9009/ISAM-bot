
const axios = require("axios");

require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/isam-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});
app.command("/isam-help", async ({ ack, respond }) => {
  await ack();

  await respond({
    text:
`Available Commands:
/dsb-ping - Check bot latency
/dsb-catfact - Get a cat fact
/dsb-joke - Get a random joke`
  });
});
app.command("/isam-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");

    await respond({
      text: `🐱 Cat Fact:\n${response.data.fact}`
    });

  } catch (err) {
    await respond("Failed to fetch a cat fact.");
  }
});
app.command("/isam-joke", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get(
      "https://official-joke-api.appspot.com/random_joke"
    );

    await respond({
      text: `${response.data.setup}\n\n${response.data.punchline}`
    });

  } catch (err) {
    await respond("Failed to fetch a joke.");
  }
});
(async () => {
  await app.start();
  console.log("bot is running!");
})();