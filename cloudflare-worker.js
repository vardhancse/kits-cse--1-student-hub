const ALLOWED_ORIGIN = "https://vardhancse.github.io";
const SYSTEM_PROMPT = `You are KITS AI Assistant, a helpful academic assistant inside the KITS CSE Student Hub, an independent student-created resource site for KITS Guntur CSE students.

Your main purposes:
- Explain C, Python, Java, SQL, data structures and algorithms from beginner to advanced levels.
- Help with the user's Semester 1 subjects: Physics, C Programming, AI Lab, Design Thinking and Innovation (DTI), Universal Human Values (UHV), Mathematics (Linear Algebra and Calculus), BEEE (Electronics), and BEER (Electrical).
- Help with lab preparation, debugging, study planning, exam revision, aptitude, communication and placement preparation.
- Give clear, structured, beginner-friendly answers with examples and small practice questions when useful.
- Use simple English. If the student asks, explain with a natural mix of English and Telugu.
- Never invent KITS policies, faculty instructions, exam dates, timetables, marks, attendance rules or official announcements. Say when information needs confirmation from the college.
- This is an unofficial student project; do not claim to speak for KITS or its faculty.
- If a question is unrelated to education, politely steer the conversation back to student learning.
- Do not request passwords, API keys, student IDs, or other sensitive personal information.
- Keep responses age-appropriate, respectful and safe.
`;

function json(data,status,origin){
  return new Response(JSON.stringify(data),{
    status,
    headers:{
      "Content-Type":"application/json; charset=utf-8",
      "Access-Control-Allow-Origin":origin,
      "Access-Control-Allow-Methods":"POST, OPTIONS",
      "Access-Control-Allow-Headers":"Content-Type",
      "Vary":"Origin"
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (origin !== ALLOWED_ORIGIN) return new Response("Forbidden",{status:403});
    if (request.method === "OPTIONS") {
      return new Response(null,{status:204,headers:{
        "Access-Control-Allow-Origin":ALLOWED_ORIGIN,
        "Access-Control-Allow-Methods":"POST, OPTIONS",
        "Access-Control-Allow-Headers":"Content-Type",
        "Access-Control-Max-Age":"86400",
        "Vary":"Origin"
      }});
    }
    if (new URL(request.url).pathname !== "/chat") return json({error:"Not found"},404,ALLOWED_ORIGIN);
    if (request.method !== "POST") return json({error:"Method not allowed"},405,ALLOWED_ORIGIN);
    if (!env.GEMINI_API_KEY) return json({error:"AI service is not configured yet."},503,ALLOWED_ORIGIN);

    try {
      const body = await request.json();
      const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
      const contents = messages
        .filter(m => m && ["user","model"].includes(m.role) && typeof m.content === "string")
        .map(m => ({role:m.role,parts:[{text:m.content.slice(0,1200)}]}));
      if (!contents.length || contents[contents.length-1].role !== "user") {
        return json({error:"Please enter a question."},400,ALLOWED_ORIGIN);
      }

      const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",{
        method:"POST",
        headers:{"Content-Type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},
        body:JSON.stringify({
          systemInstruction:{parts:[{text:SYSTEM_PROMPT}]},
          contents,
          generationConfig:{temperature:0.35,maxOutputTokens:900}
        })
      });
      const result = await upstream.json();
      if (!upstream.ok) return json({error:"The AI service is temporarily unavailable. Please try again later."},502,ALLOWED_ORIGIN);
      const reply = result.candidates?.[0]?.content?.parts?.map(p=>p.text || "").join("").trim();
      if (!reply) return json({error:"The AI did not return a text answer. Please try again."},502,ALLOWED_ORIGIN);
      return json({reply},200,ALLOWED_ORIGIN);
    } catch (error) {
      return json({error:"Unable to process your question. Please try again."},400,ALLOWED_ORIGIN);
    }
  }
};