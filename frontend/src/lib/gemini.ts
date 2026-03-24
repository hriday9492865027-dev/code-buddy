const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function getMentorHelp(code: string, error: string, context: string) {
  try {
    const response = await fetch(`${API_URL}/api/mentor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, error, context })
    });
    
    if (!response.ok) throw new Error('API Error');
    const data = await response.json();
    return data.text;
  } catch (err) {
    console.error("API Error:", err);
    return "Oops! I'm having a bit of trouble connecting to my brain. Try checking your syntax or logic again!";
  }
}

export async function getLessonExplanation(topic: string) {
  try {
    const response = await fetch(`${API_URL}/api/lesson`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic })
    });
    
    if (!response.ok) throw new Error('API Error');
    const data = await response.json();
    return data.text;
  } catch (err) {
    console.error("API Error:", err);
    return "I'm sorry, I couldn't generate an explanation right now. Let's try again in a bit!";
  }
}
