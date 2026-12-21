/* KITS CSE Student Hub — simple offline FAQ chatbot.
   No API key, paid AI service, or backend required. */
(() => {
  const style=document.createElement("style");
  style.textContent=`
    #kits-ai-launcher{position:fixed;right:22px;bottom:22px;z-index:9998;border:0;border-radius:999px;padding:15px 19px;background:linear-gradient(135deg,#2563eb,#087f8c);color:#fff;font:700 15px 'Segoe UI',sans-serif;box-shadow:0 10px 30px #10254b44;cursor:pointer}
    #kits-ai-panel{position:fixed;right:22px;bottom:88px;z-index:9999;width:min(390px,calc(100vw - 28px));height:min(590px,calc(100dvh - 115px));display:none;flex-direction:column;background:#fff;border:1px solid #dbe5f2;border-radius:19px;box-shadow:0 18px 60px #0b1c3b35;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif;color:#182238}
    #kits-ai-panel.kits-open{display:flex}
    .kits-chat-head{display:flex;align-items:center;gap:11px;padding:16px;background:linear-gradient(120deg,#111a35,#087f8c);color:white}
    .kits-chat-avatar{width:40px;height:40px;display:grid;place-items:center;border-radius:13px;background:#ffffff20;font-size:22px}
    .kits-chat-title{font-weight:800;font-size:15px}.kits-chat-sub{font-size:11px;color:#d9f4f3;margin-top:3px}
    #kits-ai-close{margin-left:auto;border:0;background:#ffffff20;color:white;border-radius:9px;width:34px;height:34px;font-size:20px;cursor:pointer}
    #kits-ai-messages{flex:1;overflow:auto;padding:15px;background:#f4f7fc;display:flex;flex-direction:column;gap:11px}
    .kits-msg{max-width:90%;padding:11px 13px;border-radius:14px;font-size:13px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}
    .kits-msg.bot{align-self:flex-start;background:#fff;border:1px solid #e3eaf4;border-bottom-left-radius:4px}
    .kits-msg.user{align-self:flex-end;background:#dceafe;color:#12346a;border-bottom-right-radius:4px}
    .kits-quick{display:flex;flex-wrap:wrap;gap:7px;margin-top:3px}
    .kits-quick button{border:1px solid #b9d4ef;background:#fff;color:#14528a;border-radius:20px;padding:7px 10px;font-size:11px;cursor:pointer}
    .kits-chat-form{display:flex;gap:8px;padding:12px;border-top:1px solid #e5ebf4;background:white}
    #kits-ai-input{min-width:0;flex:1;border:1px solid #d8e1ee;border-radius:11px;padding:12px;font:13px 'Segoe UI',sans-serif;outline:none}
    #kits-ai-send{border:0;border-radius:11px;background:#087f8c;color:white;padding:0 16px;font-weight:800;cursor:pointer}
    .kits-chat-note{font-size:10px;color:#7a879b;text-align:center;padding:0 10px 9px;background:#fff}
    @media(max-width:480px){#kits-ai-launcher{right:14px;bottom:14px}#kits-ai-panel{right:8px;bottom:76px;width:calc(100vw - 16px);height:calc(100dvh - 94px)}}
  `;
  document.head.appendChild(style);
  const launcher=document.createElement("button");
  launcher.id="kits-ai-launcher";launcher.type="button";launcher.textContent="✦ KITS Chat";
  launcher.setAttribute("aria-label","Open KITS chatbot");
  const panel=document.createElement("section");
  panel.id="kits-ai-panel";panel.setAttribute("aria-label","KITS Student Help chatbot");
  panel.innerHTML=`
    <div class="kits-chat-head"><div class="kits-chat-avatar">✦</div><div><div class="kits-chat-title">KITS Student Help</div><div class="kits-chat-sub">Quick answers for CSE students</div></div><button id="kits-ai-close" type="button" aria-label="Close chat">×</button></div>
    <div id="kits-ai-messages" aria-live="polite"><div class="kits-msg bot">Hi! Welcome to KITS CSE Student Hub. I can help with website sections, Semester 1 subjects, programming topics and study resources. Choose a topic or type a question.</div><div class="kits-quick"><button type="button">Semester 1 subjects</button><button type="button">Study notes</button><button type="button">C programming</button><button type="button">Contact / about</button></div></div>
    <form class="kits-chat-form" id="kits-ai-form"><input id="kits-ai-input" type="text" maxlength="500" placeholder="Type your question..." autocomplete="off" aria-label="Your question"><button id="kits-ai-send" type="submit">Send</button></form>
    <div class="kits-chat-note">Automated FAQ chatbot • Answers are predefined</div>`;
  document.body.append(launcher,panel);
  const messages=panel.querySelector("#kits-ai-messages"),input=panel.querySelector("#kits-ai-input");
  function add(text,who){const el=document.createElement("div");el.className="kits-msg "+who;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;}
  function answer(raw){
    const q=raw.toLowerCase();
    if(/hello|hi\b|hey|good morning|good evening/.test(q))return "Hello! Welcome to KITS CSE Student Hub. What would you like help with today?";
    if(/semester\s*1|subjects|subject list/.test(q))return "Semester 1 subjects listed on this website are Physics, C Programming, AI Lab, DTI, UHV, Mathematics (LAC), BEEE (Electronics) and BEER (Electrical). Check your faculty notices for the official syllabus and timetable.";
    if(/study note|notes|pdf|download/.test(q))return "Open the Study Notes section from the homepage. It has links for C, Python, Java, SQL, DSA and more CSE topics. If a topic page is not available yet, check back when its notes are added.";
    if(/\bc\b|c language|programming/.test(q))return "C programming learning path: 1) variables and data types, 2) input/output, 3) operators, 4) if/else and loops, 5) arrays and strings, 6) functions, 7) pointers, 8) structures and files. Start with small programs and practise regularly.";
    if(/python/.test(q))return "Python learning path: syntax, variables, data types, input/output, conditions, loops, lists, tuples, dictionaries, functions, modules, files and object-oriented programming.";
    if(/java/.test(q))return "Java learning path: basics and syntax, variables, conditions, loops, arrays, methods, classes, objects, inheritance, interfaces, exceptions and collections.";
    if(/sql|database/.test(q))return "SQL learning path: SELECT, WHERE, ORDER BY, INSERT, UPDATE, DELETE, aggregate functions, GROUP BY, joins, subqueries and database design. Practise queries with sample tables.";
    if(/dsa|data structure|algorithm/.test(q))return "Start DSA with time and space complexity, arrays, strings, searching, sorting, linked lists, stacks, queues, trees, graphs, hashing and recursion. Learn one concept and solve a few practice problems.";
    if(/ai lab|artificial intelligence/.test(q))return "AI Lab is listed as a Semester 1 subject. Use your faculty's lab manual for the exact experiments. I can give general explanations of AI concepts and beginner examples.";
    if(/physics/.test(q))return "Physics is listed in your Semester 1 subjects. Check your course syllabus and class notes for the exact units. Ask me about a specific physics concept for a basic explanation.";
    if(/math|lac|calculus|linear algebra/.test(q))return "Mathematics (LAC) is listed in Semester 1. Topics may include linear algebra and calculus; follow your official syllabus for the exact units and problem sets.";
    if(/beee|beer|electrical|electronics/.test(q))return "BEEE (Electronics) and BEER (Electrical) are listed in Semester 1. Ask about a specific circuit or concept, and I can explain the general fundamentals.";
    if(/dti|design thinking/.test(q))return "DTI means Design Thinking and Innovation. A typical design-thinking process includes understanding users, defining a problem, ideating, prototyping and testing. Follow your course instructions for assessments.";
    if(/uhv|human value/.test(q))return "UHV means Universal Human Values. It explores values, relationships, well-being and responsible living. Refer to your prescribed course material for exam-specific content.";
    if(/placement|job|interview|resume/.test(q))return "For placement preparation, build programming fundamentals, DSA, SQL, communication skills, aptitude and projects. Your homepage has a Placement Preparation resource to explore.";
    if(/about|owner|created|vardhan|college/.test(q))return "This is an independent, student-created KITS CSE Student Hub project managed by Vardhan. It is an unofficial resource website, not the official college website.";
    if(/thank/.test(q))return "You're welcome! All the best with your studies.";
    if(/help|what can you do/.test(q))return "I can answer common questions about Semester 1 subjects, C/Python/Java/SQL/DSA learning paths, study notes and placement preparation. Try one of the suggested topics.";
    return "Sorry, I don't have a predefined answer for that question yet. Try asking about Semester 1 subjects, study notes, C, Python, Java, SQL, DSA or placements.";
  }
  launcher.addEventListener("click",()=>{panel.classList.add("kits-open");launcher.style.display="none";input.focus();});
  panel.querySelector("#kits-ai-close").addEventListener("click",()=>{panel.classList.remove("kits-open");launcher.style.display="block";});
  panel.querySelectorAll(".kits-quick button").forEach(b=>b.addEventListener("click",()=>{input.value=b.textContent;panel.querySelector("#kits-ai-form").requestSubmit();}));
  panel.querySelector("#kits-ai-form").addEventListener("submit",e=>{e.preventDefault();const q=input.value.trim();if(!q)return;add(q,"user");input.value="";add(answer(q),"bot");});
})();