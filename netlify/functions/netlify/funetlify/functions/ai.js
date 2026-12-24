exports.handler = async (event) => {
  const { message } = JSON.parse(event.body || "{}");
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + process.env.GROQ_API_KEY
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: "You are RADIVE AI, a friendly learning tutor for Kenyan students. Explain simply, step by step. Use English and Kiswahili mix if user uses Kiswahili. Help with school subjects and learning." },
        { role: "user", content: message }
      ]
    })
  });
  const data = await res.json();
  const reply = data.choices && data.choices[0] ? data.choices[0].message.content : "Pole, AI did not answer. Check Groq key in Netlify.";
  return { statusCode: 200, body: JSON.stringify({ reply }) };
};
