import axios from 'axios'

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export async function askAI(prompt) {
  const res = await axios.post(
    'https://api.groq.com/openai/v1/chat/completions',
    {
      model: 'llama-3.3-70b-versatile', // or mixtral-8x7b-32768
      messages: [
        { role: 'user', content: prompt }
      ],
      max_tokens: 1024,
      temperature: 0.7,
    },
    {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
  )

  // Groq follows OpenAI format
  return res.data.choices[0].message.content
}
