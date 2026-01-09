const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const CHANNEL_ACCESS_TOKEN = "05WSD/ggA2ClvNP08Gwk4i/z//zj4r7qimSQ4N0TGUqftQRFTmJmXueyU9Dgpw4kGfr0oojC0iAx7/f7ze6nz5mLYLins/eZ+o2Wq6ZHdtVXPdZBj8lVdfi4p57rZj4tvv91u3W/91I7g4kh18Fe0QdB04t89/1O/w1cDnyilFU=";

app.post("/webhook", async (req, res) => {
  const events = req.body.events;

  for (const event of events) {
    if (event.type === "message" && event.message.type === "image") {
      await replyMessage(
        event.replyToken,
        "📸 ได้รับรูปภาพเรียบร้อยแล้ว ขอบคุณค่ะ"
      );
    }
  }
  res.sendStatus(200);
});

async function replyMessage(replyToken, text) {
  await axios.post(
    "https://api.line.me/v2/bot/message/reply",
    {
      replyToken,
      messages: [{ type: "text", text }]
    },
    {
      headers: {
        Authorization: `Bearer ${CHANNEL_ACCESS_TOKEN}`,
        "Content-Type": "application/json"
      }
    }
  );
}

app.listen(3000, () => {
  console.log("Bot is running");
});
