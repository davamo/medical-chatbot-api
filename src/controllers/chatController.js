import OpenAI from 'openai';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const conversationHistories = new Map();

export const sendMessage = async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message || !sessionId) {
      return res.status(400).json({ error: 'Faltan campos ::::: davamo' });
    }

    if (!conversationHistories.has(sessionId)) {
      conversationHistories.set(sessionId, []);
    }

    const history = conversationHistories.get(sessionId);
    history.push({ role: 'user', content: message });

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        {
          role: 'system',
          content: 'Eres un asistente médico profesional para agendamiento de citas.'
        },
        ...history
      ]
    });

    const botMessage = response.choices[0].message.content;
    history.push({ role: 'assistant', content: botMessage });

    res.json({
      success: true,
      message: botMessage,
      sessionId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getHistory = (req, res) => {
  const { sessionId } = req.params;
  const history = conversationHistories.get(sessionId) || [];
  res.json({ success: true, history });
};
