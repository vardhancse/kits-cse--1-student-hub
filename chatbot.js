/* Radhima — offline beginner-friendly FAQ chatbot for KITS CSE Student Hub.
   Answers are predefined in this file; no API key or backend is needed. */
(() => {
  const style=document.createElement("style");
  style.textContent=`
    #kits-ai-launcher{position:fixed;right:22px;bottom:22px;z-index:9998;border:0;border-radius:999px;padding:19px 25px;background:linear-gradient(135deg,#2563eb,#087f8c);color:#fff;font:800 18px 'Segoe UI',sans-serif;box-shadow:0 10px 30px #10254b44;cursor:pointer}
    #kits-ai-panel{position:fixed;right:22px;bottom:100px;z-index:9999;width:min(440px,calc(100vw - 28px));height:min(660px,calc(100dvh - 125px));display:none;flex-direction:column;background:#fff;border:1px solid #dbe5f2;border-radius:19px;box-shadow:0 18px 60px #0b1c3b35;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif;color:#182238}
    #kits-ai-panel.kits-open{display:flex}
    .kits-chat-head{display:flex;align-items:center;gap:11px;padding:16px;background:linear-gradient(120deg,#111a35,#087f8c);color:white}
    .kits-chat-avatar{width:40px;height:40px;display:grid;place-items:center;border-radius:13px;background:#ffffff20;font-size:22px}
    .kits-chat-title{font-weight:800;font-size:18px}.kits-chat-sub{font-size:13px;color:#d9f4f3;margin-top:3px}
    #kits-ai-close{margin-left:auto;border:0;background:#ffffff20;color:white;border-radius:9px;width:34px;height:34px;font-size:20px;cursor:pointer}
    #kits-ai-messages{flex:1;overflow:auto;padding:15px;background:#f4f7fc;display:flex;flex-direction:column;gap:11px}
    .kits-msg{max-width:90%;padding:13px 15px;border-radius:14px;font-size:15px;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere}
    .kits-msg.bot{align-self:flex-start;background:#fff;border:1px solid #e3eaf4;border-bottom-left-radius:4px}
    .kits-msg.user{align-self:flex-end;background:#dceafe;color:#12346a;border-bottom-right-radius:4px}
    .kits-quick{display:flex;flex-wrap:wrap;gap:7px;margin-top:3px}
    .kits-quick button{border:1px solid #b9d4ef;background:#fff;color:#14528a;border-radius:20px;padding:9px 12px;font-size:13px;cursor:pointer}
    .kits-chat-form{display:flex;gap:8px;padding:12px;border-top:1px solid #e5ebf4;background:white}
    #kits-ai-input{min-width:0;flex:1;border:1px solid #d8e1ee;border-radius:11px;padding:14px;font:15px 'Segoe UI',sans-serif;outline:none}
    #kits-ai-send{border:0;border-radius:11px;background:#087f8c;color:white;padding:0 19px;font-size:15px;font-weight:800;cursor:pointer}
    .kits-chat-note{font-size:11px;color:#7a879b;text-align:center;padding:0 10px 9px;background:#fff}
    @media(max-width:480px){#kits-ai-launcher{right:14px;bottom:14px}#kits-ai-panel{right:8px;bottom:76px;width:calc(100vw - 16px);height:calc(100dvh - 94px)}}
  `;
  document.head.appendChild(style);
  const launcher=document.getElementById("kits-ai-launcher") || document.createElement("button");
  launcher.id="kits-ai-launcher";launcher.type="button";launcher.textContent="✦ Ask Radhima";
  launcher.setAttribute("aria-label","Ask Radhima");
  const panel=document.createElement("section");
  panel.id="kits-ai-panel";panel.setAttribute("aria-label","Radhima student help chatbot");
  panel.innerHTML=`
    <div class="kits-chat-head"><div class="kits-chat-avatar">✦</div><div><div class="kits-chat-title">Radhima</div><div class="kits-chat-sub">KITS CSE Student Assistant</div></div><button id="kits-ai-close" type="button" aria-label="Close chat">×</button></div>
    <div id="kits-ai-messages" aria-live="polite"><div class="kits-msg bot">Hi! I'm Radhima, your KITS CSE study helper. I can explain beginner concepts in simple steps, share small code examples and help you explore Semester 1 subjects. What shall we learn today?</div><div class="kits-quick"><button type="button">Computer basics</button><button type="button">C programming basics</button><button type="button">Python basics</button><button type="button">Semester 1 subjects</button><button type="button">Study notes</button><button type="button">DSA basics</button></div></div>
    <form class="kits-chat-form" id="kits-ai-form"><input id="kits-ai-input" type="text" maxlength="700" placeholder="Ask Radhima anything..." autocomplete="off" aria-label="Your question"><button id="kits-ai-send" type="submit">Send</button></form>
    <div class="kits-chat-note">Radhima uses a built-in beginner FAQ library • Answers are predefined</div>`;
  if (!launcher.isConnected) document.body.appendChild(launcher);
  document.body.appendChild(panel);
  const messages=panel.querySelector("#kits-ai-messages"),input=panel.querySelector("#kits-ai-input");
  function add(text,who){const el=document.createElement("div");el.className="kits-msg "+who;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;}
  function answer(raw){
    const q=raw.toLowerCase().trim();
    if(/^(hi|hello|hey|hii|hai)\b/.test(q))return "Hi there! I'm Radhima. 😊 Ask me about computer basics, programming, your Semester 1 subjects or placement preparation.";
    if(/your name|who are you|radhima/.test(q))return "I'm Radhima, the KITS CSE Student Hub's built-in study helper. I provide beginner-friendly explanations and predefined answers.";
    if(/what can you do|help|topics/.test(q))return "I can help with computer fundamentals; C, Python and Java basics; SQL; DSA; HTML and CSS; Semester 1 subjects; study notes; and placement preparation. Ask one topic at a time, such as 'What is a variable?'";
    if(/computer basics|what is a computer/.test(q))return "A computer is an electronic device that takes input, processes data using instructions, stores information and produces output. Example: when you type numbers into a calculator app, it processes them and displays the answer.\n\nMain parts: input devices (keyboard/mouse), CPU (processes instructions), memory/storage (keeps data) and output devices (screen/printer).";
    if(/hardware/.test(q))return "Hardware means the physical parts of a computer that you can touch. Examples: keyboard, mouse, monitor, CPU, RAM, SSD and motherboard.";
    if(/software/.test(q))return "Software is a set of programs or instructions that tells computer hardware what to do. Examples: Windows, Android, browsers and games. Two broad groups are system software and application software.";
    if(/cpu|processor/.test(q))return "CPU stands for Central Processing Unit. It executes program instructions and performs calculations. It is often called the computer's processing unit. Its key parts include the control unit and arithmetic logic unit (ALU).";
    if(/\bram\b|memory/.test(q))return "RAM (Random Access Memory) is temporary working memory used by programs while they run. It is usually cleared when power is switched off. Storage such as an SSD keeps files for longer.";
    if(/internet|www|website/.test(q))return "The internet is a worldwide network connecting computers and devices. The Web is a service that runs on the internet and lets us visit linked pages using a browser. A website is a collection of related web pages.";
    if(/algorithm/.test(q))return "An algorithm is a clear, finite set of steps for solving a problem. Example to add two numbers: 1) Read A and B. 2) Calculate SUM = A + B. 3) Display SUM. A good algorithm has clear steps and eventually finishes.";
    if(/flowchart/.test(q))return "A flowchart is a diagram showing the steps of an algorithm. Common symbols: oval = start/end, rectangle = process, parallelogram = input/output, diamond = decision, and arrows = flow direction.";
    if(/programming language|what is programming/.test(q))return "A programming language lets people write instructions that a computer can run. Examples: C, Python and Java. We write source code, then a compiler or interpreter helps the computer execute it.";
    if(/variable/.test(q))return "A variable is a named place used by a program to store a value. Example in C: int age = 17; Here, age is the variable and 17 is its value. In Python: age = 17.";
    if(/data type|datatype/.test(q))return "A data type tells a program what kind of value is stored. Common types: integer (whole numbers), float (decimal numbers), char (a character), and string (text). Example in C: int count = 5; float price = 12.5;";
    if(/operator/.test(q))return "Operators perform actions on values. Arithmetic: +, -, *, /. Comparison: ==, !=, >, <. Logical: && (AND), || (OR), ! (NOT) in C. Example: 5 + 3 gives 8.";
    if(/if else|condition|conditional/.test(q))return "An if/else statement makes a decision. Example in C:\nif (marks >= 40) {\n  printf(\"Pass\");\n} else {\n  printf(\"Try again\");\n}\nThe first block runs when the condition is true; otherwise the else block runs.";
    if(/loop|for loop|while loop/.test(q))return "A loop repeats a block of code. A for loop is useful when you know how many repetitions you need. A while loop repeats while its condition remains true. Always make sure the loop can eventually stop.";
    if(/function/.test(q))return "A function is a reusable block of code that performs a task. It can accept inputs (parameters) and may return a result. Functions help divide a large program into smaller, organised parts.";
    if(/array/.test(q))return "An array stores multiple values of the same type under one name, using index positions. In C, int marks[3] = {80, 75, 90}; The first element is marks[0].";
    if(/pointer/.test(q))return "In C, a pointer is a variable that stores the memory address of another variable. The & operator gets an address and * can access the value through a pointer. Learn variables and addresses first, then practise pointers carefully.";
    if(/compiler|interpreter/.test(q))return "A compiler translates a program (often the whole source file) into another form such as machine code before it runs. An interpreter executes program instructions through a runtime. Real language implementations can combine both approaches.";
    if(/c programming|c language|\bc basics\b/.test(q))return "C is a general-purpose programming language often used to learn programming fundamentals and understand memory.\n\nLearning order: 1) structure of a C program, 2) printf and scanf, 3) variables and data types, 4) operators, 5) if/else, 6) loops, 7) arrays and strings, 8) functions, 9) pointers, 10) structures and files.\n\nExample:\n#include <stdio.h>\nint main(void) {\n  printf(\"Hello, world!\");\n  return 0;\n}";
    if(/python/.test(q))return "Python is a beginner-friendly, general-purpose programming language. It is used in automation, web development, data analysis and AI.\n\nStart with print(), variables, data types, input(), if/else, loops, lists, dictionaries, functions, modules, files and classes.\n\nExample:\nname = input(\"Your name: \")\nprint(\"Hello\", name)";
    if(/java/.test(q))return "Java is a general-purpose, class-based programming language. It is widely used in backend systems, enterprise software and Android-related development.\n\nLearn variables, data types, operators, conditions, loops, arrays, methods, classes, objects, inheritance, interfaces and exception handling.\n\nExample:\nclass Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello, world!\");\n  }\n}";
    if(/\bsql\b|database/.test(q))return "SQL means Structured Query Language. It is used to create, read, update and delete data in relational databases.\n\nExample:\nSELECT name FROM students WHERE marks >= 80;\n\nLearn tables, rows, columns, SELECT, WHERE, INSERT, UPDATE, DELETE, ORDER BY, GROUP BY and JOIN.";
    if(/dsa|data structure/.test(q))return "DSA means Data Structures and Algorithms. Data structures organise information; algorithms solve problems using steps.\n\nBegin with arrays and strings, then searching and sorting, linked lists, stacks, queues, hash tables, trees and graphs. Practise one problem at a time.";
    if(/html/.test(q))return "HTML (HyperText Markup Language) defines the structure of a web page. Tags describe headings, paragraphs, links, images and forms. Example: <h1>Welcome</h1> creates a main heading.";
    if(/\bcss\b|styling/.test(q))return "CSS (Cascading Style Sheets) controls how a web page looks: colours, fonts, spacing, layout and responsive design. Example: p { color: blue; } makes paragraph text blue.";
    if(/javascript/.test(q))return "JavaScript adds behaviour and interactivity to web pages. It can respond to button clicks, validate forms and update page content. Example: alert('Hello!'); displays a message.";
    if(/semester\s*1|subject list|subjects/.test(q))return "The Semester 1 subjects listed on this website are Physics, C Programming, AI Lab, DTI, UHV, Mathematics (LAC), BEEE (Electronics) and BEER (Electrical). Check your faculty notices for the official syllabus and timetable.";
    if(/study note|notes|pdf|download/.test(q))return "Open the Study Notes section on the homepage. It links to C, Python, Java, SQL, DSA and more CSE topics. Select a topic to open its notes page.";
    if(/ai lab|artificial intelligence/.test(q))return "Artificial Intelligence (AI) is a field of computing focused on systems that perform tasks such as recognising patterns, understanding language or making predictions. For AI Lab experiments and assessment details, follow your faculty's lab manual.";
    if(/physics/.test(q))return "Physics is one of the Semester 1 subjects listed on this hub. Ask about a specific concept—such as units, motion, waves or electricity—and I can give a basic explanation. Use your official syllabus for exam coverage.";
    if(/math|lac|calculus|linear algebra/.test(q))return "Mathematics (LAC) is listed in Semester 1. Linear algebra studies vectors and matrices; calculus studies change using ideas such as limits, derivatives and integrals. Follow your official syllabus for exact units.";
    if(/beee|beer|electrical|electronics/.test(q))return "BEEE (Electronics) and BEER (Electrical) are listed in Semester 1. Electrical engineering studies circuits and electrical energy; electronics focuses on components and circuits that control signals. Ask about a specific term for a simple explanation.";
    if(/dti|design thinking/.test(q))return "DTI means Design Thinking and Innovation. A common process is empathise with users, define the problem, ideate possible solutions, make a prototype and test it. Follow your course instructions for required activities.";
    if(/uhv|human value/.test(q))return "UHV means Universal Human Values. It explores values, relationships, well-being and responsible living. Use your prescribed course material for exam-specific definitions and answers.";
    if(/placement|job|interview|resume/.test(q))return "A beginner placement roadmap: strengthen one programming language, learn DSA basics, practise SQL and aptitude, improve communication, build small projects and prepare a clear resume. Focus on steady practice rather than rushing.";
    if(/about|owner|created|vardhan|college/.test(q))return "This is an independent, student-created KITS CSE Student Hub project managed by Vardhan. It is an unofficial student resource website, not the official KITS website.";
    if(/thank/.test(q))return "You're welcome! Keep learning one step at a time. 😊";
    return "I don't have a saved answer for that exact question yet. Try a beginner topic such as 'What is a variable?', 'Explain loops', 'What is CPU?', 'C programming basics', 'Python basics' or 'Semester 1 subjects'.";
  }
  launcher.addEventListener("click",()=>{panel.classList.add("kits-open");launcher.style.display="none";input.focus();});
  panel.querySelector("#kits-ai-close").addEventListener("click",()=>{panel.classList.remove("kits-open");launcher.style.display="block";});
  panel.querySelectorAll(".kits-quick button").forEach(b=>b.addEventListener("click",()=>{input.value=b.textContent;panel.querySelector("#kits-ai-form").requestSubmit();}));
  panel.querySelector("#kits-ai-form").addEventListener("submit",e=>{e.preventDefault();const q=input.value.trim();if(!q)return;add(q,"user");input.value="";add(answer(q),"bot");});
})();