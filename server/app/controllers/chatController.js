const OpenAI = require("openai");
const client = new OpenAI({
  apiKey: process.env.GROQAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const GROQ_MODEL = process.env.GROQ_MODEL || "llama-3.1-8b-instant";

const chatController = {
  chat: async (req, res) => {
    try {
      if (!process.env.GROQAI_API_KEY) {
        return res.status(500).json({
          reply: "Server is missing GROQAI_API_KEY in environment.",
        });
      }

      const { message } = req.body || {};
      if (!message?.trim()) return res.status(400).json({ reply: "Please type a message." });

      const completion = await client.chat.completions.create({
        model: GROQ_MODEL,
        messages: [{ role: "user", content: message }],
        temperature: 0.3,
      });

      const reply = completion.choices?.[0]?.message?.content?.trim() || "Hmm, I'm not sure.";
      return res.json({ reply });
    } catch (e) {
      console.error("chat error:", e);
      if (e.code === "insufficient_quota" || e.status === 429) {
        return res.json({
          reply:
            "⚠️ Groq quota limit reached. Please try again later or use another key.",
        });
      }
      return res.status(500).json({ reply: "Sorry, something went wrong." });
    }

  },
};

module.exports = chatController;
