/* Radhima — offline beginner-friendly FAQ chatbot for KITS CSE Student Hub.
   Answers use a curated offline knowledge library in this file; no API key or backend is needed. */
(() => {
  const style=document.createElement("style");
  style.textContent=`
    #kits-ai-launcher{position:fixed;right:22px;bottom:22px;z-index:9998;border:0;border-radius:999px;padding:19px 25px;background:linear-gradient(135deg,#2563eb,#087f8c);color:#fff;font:800 18px 'Segoe UI',sans-serif;box-shadow:0 10px 30px #10254b44;cursor:pointer}
    #kits-ai-panel{position:fixed;right:22px;bottom:100px;z-index:9999;width:min(440px,calc(100vw - 28px));height:min(660px,calc(100dvh - 125px));display:none;flex-direction:column;background:#fff;border:1px solid #dbe5f2;border-radius:19px;box-shadow:0 18px 60px #0b1c3b35;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif;color:#182238}
    #kits-ai-panel.kits-open{display:flex}
    .kits-chat-head{display:flex;align-items:center;gap:11px;padding:16px;background:linear-gradient(120deg,#111a35,#087f8c);color:white}
    .kits-chat-avatar{width:52px;height:52px;display:grid;place-items:center;flex:0 0 52px;border-radius:16px;background:linear-gradient(145deg,#f8fdff,#b9e4f5);border:1px solid #83d9f4;box-shadow:0 0 0 3px #ffffff20,0 0 20px #42c8ff77;overflow:hidden}
    .kits-chat-avatar svg{display:block;width:46px;height:46px}
    .kits-chat-avatar:before,.kits-chat-avatar:after{content:none}
    .kits-chat-title{font-weight:800;font-size:18px}.kits-chat-sub{font-size:13px;color:#d9f4f3;margin-top:3px}
    #kits-ai-close{margin-left:auto;border:0;background:#ffffff20;color:white;border-radius:9px;width:34px;height:34px;font-size:20px;cursor:pointer}
    #kits-ai-messages{flex:1;overflow:auto;padding:15px;background:#f4f7fc;display:flex;flex-direction:column;gap:11px}
    .kits-msg{max-width:90%;padding:13px 15px;border-radius:14px;font-size:15px;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere}
    .kits-msg.bot{align-self:flex-start;background:#fff;border:1px solid #e3eaf4;border-bottom-left-radius:4px}
    /* High-contrast Radhima replies for the charcoal site theme */
    #kits-ai-panel .kits-msg.bot{background:#252d39!important;color:#ffffff!important;border:1px solid #64748b!important;text-shadow:0 0 5px #ffffff55!important;font-weight:700!important;opacity:1!important;filter:none!important}
    #kits-ai-panel .kits-msg.bot,.kits-msg.bot *{color:#ffffff!important;-webkit-text-fill-color:#ffffff!important}
    #kits-ai-panel .kits-msg.bot{font-size:16px!important;line-height:1.75!important;letter-spacing:.12px!important}
    #kits-ai-panel .kits-msg.bot::selection{background:#4778e8!important;color:#fff!important}
    #kits-ai-panel .kits-msg.bot *{color:#ffffff!important}
    #kits-ai-messages{background:#1b2029!important}
    #kits-ai-panel{background:#202631!important;color:#f5f7fa!important}
    #kits-ai-panel .kits-quick button{background:#303947!important;color:#ffffff!important;border-color:#596579!important}
    #kits-ai-panel .kits-chat-form{background:#202631!important;border-top-color:#3b4554!important}
    #kits-ai-panel #kits-ai-input{background:#303947!important;color:#ffffff!important;border-color:#596579!important}
    #kits-ai-panel #kits-ai-input::placeholder{color:#c0c8d4!important}
    #kits-ai-panel .kits-chat-note{background:#202631!important;color:#c0c8d4!important}
    .kits-msg.user{align-self:flex-end;background:#dceafe;color:#12346a;border-bottom-right-radius:4px}
    .kits-quick{display:flex;flex-wrap:wrap;gap:7px;margin-top:3px}
    .kits-quick button{border:1px solid #b9d4ef;background:#fff;color:#14528a;border-radius:20px;padding:9px 12px;font-size:13px;cursor:pointer}
    .kits-chat-form{display:flex;gap:7px;padding:12px;border-top:1px solid #e5ebf4;background:white;align-items:center}.kits-voice-btn{border:1px solid #cbd8e8;border-radius:10px;background:#f5f8fc;color:#173b64;padding:11px 10px;font-size:16px;cursor:pointer;white-space:nowrap}.kits-voice-btn[aria-pressed="true"]{background:#d9f5ef;border-color:#72cbb7;color:#075b50}.kits-voice-btn:disabled{opacity:.45;cursor:not-allowed}
    #kits-ai-input{min-width:0;flex:1;border:1px solid #d8e1ee;border-radius:11px;padding:14px;font:15px 'Segoe UI',sans-serif;outline:none}
    #kits-ai-send{border:0;border-radius:11px;background:#087f8c;color:white;padding:0 19px;font-size:15px;font-weight:800;cursor:pointer}
    .kits-chat-note{font-size:11px;color:#7a879b;text-align:center;padding:0 10px 9px;background:#fff}
    @media(max-width:480px){#kits-ai-launcher{right:14px;bottom:14px}#kits-ai-panel{right:8px;bottom:76px;width:calc(100vw - 16px);height:calc(100dvh - 94px)}}
    /* Larger, less crowded desktop chat window */
    @media(min-width:768px){
      #kits-ai-panel{right:24px;bottom:24px;width:min(760px,calc(100vw - 48px));height:min(860px,calc(100dvh - 48px));max-height:calc(100dvh - 48px);border-radius:22px}
      #kits-ai-panel .kits-quick{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      #kits-ai-panel .kits-quick button{min-width:0;white-space:normal;padding:9px 8px;font-size:12px}
      #kits-ai-panel .kits-quick button:nth-child(n+5){display:none}
      #kits-ai-messages{padding:20px;gap:13px}
      .kits-msg{max-width:88%;font-size:16px;padding:14px 17px}
      .kits-quick{gap:6px}
      .kits-quick button{padding:7px 10px;font-size:12px}
      .kits-chat-form{padding:14px}
    }
  `;
  document.head.appendChild(style);
  const launcher=document.getElementById("kits-ai-launcher") || document.createElement("button");
  launcher.id="kits-ai-launcher";launcher.type="button";launcher.textContent="✦ Ask Radhima";
  launcher.setAttribute("aria-label","Ask Radhima");
  const panel=document.createElement("section");
  panel.id="kits-ai-panel";panel.setAttribute("aria-label","Radhima student help chatbot");
  panel.innerHTML=`
    <div class="kits-chat-head"><div class="kits-chat-avatar" role="img" aria-label="Radhima friendly blue-eyed robot face"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5v7" stroke="#087f8c" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="5" r="4" fill="#35d0bd"/><rect x="8" y="17" width="48" height="39" rx="13" fill="#f8fdff" stroke="#367da7" stroke-width="2.5"/><path d="M8 30H4v13h4M56 30h4v13h-4" fill="#a9d8ee" stroke="#367da7" stroke-width="2"/><rect x="14" y="25" width="36" height="19" rx="8" fill="#102b50"/><ellipse cx="24" cy="34.5" rx="3.5" ry="4.5" fill="#43eaff"/><ellipse cx="40" cy="34.5" rx="3.5" ry="4.5" fill="#43eaff"/><path d="M25 49h14" stroke="#087f8c" stroke-width="3" stroke-linecap="round"/><circle cx="17" cy="49" r="2" fill="#35d0bd"/><circle cx="47" cy="49" r="2" fill="#35d0bd"/></svg></div><div><div class="kits-chat-title">Radhima</div><div class="kits-chat-sub">KITS CSE Student Assistant</div></div><button id="kits-ai-close" type="button" aria-label="Close chat">×</button></div>
    <div id="kits-ai-messages" aria-live="polite"><div class="kits-msg bot">Hi! I'm Radhima, your KITS CSE study helper. I can explain beginner concepts in simple steps, share small code examples and help you explore Semester 1 subjects. What shall we learn today?</div><div class="kits-quick"><button type="button">Computer basics</button><button type="button">C programming basics</button><button type="button">Python basics</button><button type="button">Semester 1 subjects</button><button type="button">Study notes</button><button type="button">DSA basics</button></div></div>
    <form class="kits-chat-form" id="kits-ai-form"><button class="kits-voice-btn" id="kits-ai-mic" type="button" aria-label="Speak your question" title="Speak your question">🎙️</button><input id="kits-ai-input" type="text" maxlength="700" placeholder="Type or tap mic..." autocomplete="off" aria-label="Your question"><button id="kits-ai-send" type="submit">Send</button></form><div style="display:flex;justify-content:center;gap:8px;padding:0 10px 8px;background:#fff"><button class="kits-voice-btn" id="kits-ai-voice" type="button" aria-pressed="false">🔊 Voice replies: Off</button></div>
    <div class="kits-chat-note">Voice features depend on browser support and microphone permission • Answers are predefined</div>`;
  if (!launcher.isConnected) document.body.appendChild(launcher);
  document.body.appendChild(panel);

  // Reliable drag support for the floating launcher and the chat header.
  let launcherPosition = null;
  let panelPosition = null;
  let activeDrag = null;
  let suppressLauncherClick = false;

  function bounded(x, y, element) {
    const r = element.getBoundingClientRect();
    const w = r.width || 170, h = r.height || 58, pad = 8;
    return {
      x: Math.max(pad, Math.min(window.innerWidth - w - pad, x)),
      y: Math.max(pad, Math.min(window.innerHeight - h - pad, y))
    };
  }
  function moveLauncher(x, y) {
    const p = bounded(x, y, launcher);
    launcherPosition = p;
    launcher.style.setProperty("position", "fixed", "important");
    launcher.style.setProperty("left", p.x + "px", "important");
    launcher.style.setProperty("top", p.y + "px", "important");
    launcher.style.setProperty("right", "auto", "important");
    launcher.style.setProperty("bottom", "auto", "important");
  }
  function movePanel(x, y) {
    const p = bounded(x, y, panel);
    panelPosition = p;
    panel.style.position = "fixed";
    panel.style.left = p.x + "px";
    panel.style.top = p.y + "px";
    panel.style.right = "auto";
    panel.style.bottom = "auto";
  }
  function beginDrag(handle, target, event) {
    if (event.button !== undefined && event.button !== 0) return;
    if (target === panel && event.target.closest("button")) return;
    const r = target.getBoundingClientRect();
    activeDrag = {
      handle, target, pointerId: event.pointerId,
      startX: event.clientX, startY: event.clientY,
      originX: r.left, originY: r.top, moved: false
    };
    handle.style.touchAction = "none";
    try { handle.setPointerCapture(event.pointerId); } catch (_) {}
    event.preventDefault();
  }
  function dragMove(event) {
    const d = activeDrag;
    if (!d || d.pointerId !== event.pointerId) return;
    const dx = event.clientX - d.startX, dy = event.clientY - d.startY;
    if (Math.abs(dx) + Math.abs(dy) > 5) d.moved = true;
    if (!d.moved) return;
    if (d.target === launcher) {
      moveLauncher(d.originX + dx, d.originY + dy);
      suppressLauncherClick = true;
    } else {
      movePanel(d.originX + dx, d.originY + dy);
    }
  }
  function endDrag(event) {
    if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;
    const d = activeDrag;
    try { if (d.handle.hasPointerCapture(event.pointerId)) d.handle.releasePointerCapture(event.pointerId); } catch (_) {}
    activeDrag = null;
    if (d.moved && d.target === launcher) setTimeout(() => { suppressLauncherClick = false; }, 350);
  }
  launcher.addEventListener("pointerdown", e => beginDrag(launcher, launcher, e));
  const chatHeader = panel.querySelector(".kits-chat-head");
  chatHeader.style.cursor = "grab";
  chatHeader.addEventListener("pointerdown", e => beginDrag(chatHeader, panel, e));
  window.addEventListener("pointermove", dragMove);
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  launcher.addEventListener("click", e => {
    if (suppressLauncherClick) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  window.addEventListener("resize", () => {
    if (launcherPosition) moveLauncher(launcherPosition.x, launcherPosition.y);
    if (panelPosition && panel.classList.contains("kits-open")) movePanel(panelPosition.x, panelPosition.y);
  });
  const messages=panel.querySelector("#kits-ai-messages"),input=panel.querySelector("#kits-ai-input");
  function add(text,who){const el=document.createElement("div");el.className="kits-msg "+who;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;}
  function answer(raw){
    const q=raw.toLowerCase().trim().replace(/\s+/g," ");
    if(!q)return "Please type a question and I'll do my best to help.";
    if(/^(hi|hello|hey|hii|hai|good morning|good afternoon|good evening)\b/.test(q))return "Hello! I'm Radhima, your KITS CSE Student Hub assistant. You can ask me about programming, computer science, college subjects, projects, careers, science, maths and everyday general knowledge. What would you like to explore?";
    if(/your name|who are you|radhima/.test(q))return "I'm Radhima, the study assistant built into the KITS CSE Student Hub. I use a curated offline knowledge library, so I can explain many topics but I am not a live, all-knowing AI model.";
    if(/what can you do|help|topics|capabilit/.test(q))return "I can explain computer fundamentals, C, C++, Python, Java, JavaScript, HTML, CSS, SQL, DSA, databases, operating systems, networking, cybersecurity basics, AI/ML, cloud, software engineering, maths and science fundamentals. I can also help with Semester 1 topics, project ideas, study methods, resumes and interview preparation. Ask a specific question for a clearer answer.";
    if(/^(thanks|thank you|thx)\b/.test(q))return "You're welcome! Keep asking questions and learning step by step. 😊";

    if(/how are you|how r u|how's it going|how are things/.test(q))return "I'm doing well, thanks for asking! 😊 How are things going with you?";
    if(/what are you doing|what's up|whats up/.test(q))return "I'm here chatting with you and ready to help. What's happening today?";
    if(/good night|goodnight/.test(q))return "Good night! Rest well, and have a fresh start tomorrow. 🌙";
    if(/i am bored|i'm bored|feeling bored|bored now/.test(q))return "Let's make the moment interesting! We could talk about technology, play a quick riddle, discuss hobbies or plan something creative. What sounds fun?";
    if(/i am happy|i'm happy|feeling happy|good mood/.test(q))return "That's lovely to hear! 😊 What's made your day good?";
    if(/i am sad|i'm sad|feeling sad|upset|bad day/.test(q))return "I'm sorry things feel difficult right now. If you want, tell me what's going on. I can listen and help you think it through without judging.";
    if(/i am stressed|i'm stressed|stress|overwhelmed/.test(q))return "That sounds like a lot to handle. Pause for a moment, take a few calm breaths, and choose one small next step. If you want, tell me what's stressing you.";
    if(/tell me a joke|make me laugh|joke/.test(q))return "Why did the programmer quit their job? Because they didn't get arrays! 😄";
    if(/tell me a story|short story|story please/.test(q))return "A student planted a seed and checked it every hour. Nothing seemed to happen, but they kept caring for it. Weeks later, a green shoot appeared. The lesson: progress can be happening before you can see it. 🌱";
    if(/motivat|inspire me|encourage me/.test(q))return "You don't need to master everything today. Learn one concept, practise it, and repeat tomorrow. Small consistent steps build real skills.";
    if(/can we talk|talk to me|chat with me|let's chat|lets chat/.test(q))return "Of course! We can have a casual conversation. How was your day—college, studies, or something interesting?";
    if(/who made you|who created you|are you human|are you real/.test(q))return "I'm Radhima, a chatbot feature created for this student hub. I'm software, not a human, but I can chat and help with questions.";
    if(/bye|see you|talk later|gotta go/.test(q))return "See you later! Take care, and good luck with whatever you're working on. 👋";
    if(/computer|computing|input output|ipo cycle/.test(q))return "A computer is an electronic system that accepts input, processes it according to instructions, stores data and produces output. The basic cycle is Input → Processing → Output, with storage used to keep data. Main components include the CPU, memory, storage and input/output devices.";
    if(/\bhardware\b/.test(q))return "Hardware is the physical equipment in a computer: CPU, motherboard, RAM, SSD, keyboard, mouse, monitor and network card. Hardware needs software instructions to perform useful tasks.";
    if(/\bsoftware\b/.test(q))return "Software is the set of programs and data that tells hardware what to do. System software includes operating systems and device drivers; application software includes browsers, editors and games.";
    if(/\bcpu\b|processor|alu|control unit/.test(q))return "The CPU (Central Processing Unit) executes instructions. The Control Unit coordinates operations, while the ALU (Arithmetic Logic Unit) performs arithmetic and logical comparisons. Modern CPUs also use registers and cache for fast access to data.";
    if(/\bram\b|random access memory/.test(q))return "RAM is fast, temporary working memory used by active programs. It is volatile, meaning its contents normally disappear when power is off. More RAM can help a device handle more active tasks, but it does not replace long-term storage.";
    if(/\brom\b|read only memory/.test(q))return "ROM means Read-Only Memory. It is non-volatile memory used to retain important instructions or firmware. Modern devices use several kinds of rewritable flash memory for firmware and storage.";
    if(/ssd|hard disk|\bhdd\b|storage device/.test(q))return "An HDD stores data on rotating magnetic disks. An SSD stores data in flash memory and is generally faster, quieter and more resistant to movement. Both are non-volatile storage, so files remain after shutdown.";
    if(/motherboard|mainboard/.test(q))return "The motherboard is the main circuit board. It connects the CPU, RAM, storage, power connections and other components so they can communicate.";
    if(/operating system|\bos\b|windows|linux|android|ios/.test(q))return "An operating system (OS) manages hardware and provides services for applications. It handles processes, memory, files, devices, security and user interaction. Examples include Windows, Linux, macOS, Android and iOS.";
    if(/kernel/.test(q))return "The kernel is the core part of an operating system. It manages resources such as CPU time, memory and devices, and provides controlled services to programs.";
    if(/compiler|interpreter|assembler/.test(q))return "A compiler translates source code into another form before execution, often producing machine code or bytecode. An interpreter or runtime executes program instructions. Real language implementations may combine compilation and interpretation. An assembler translates assembly language into machine code.";
    if(/algorithm/.test(q))return "An algorithm is a finite, clear sequence of steps for solving a problem. Example: to find the larger of two values, read A and B, compare them, then display the larger value. Good algorithms are correct, clear and terminate.";
    if(/flowchart/.test(q))return "A flowchart represents an algorithm visually. Common conventions: oval for Start/End, rectangle for a process, parallelogram for input/output, diamond for a decision, and arrows for the direction of flow.";
    if(/pseudocode/.test(q))return "Pseudocode describes an algorithm in simple, structured language without strict programming syntax. It helps you plan the logic before writing code in C, Python or another language.";
    if(/programming language|what is programming/.test(q))return "A programming language lets developers express instructions for a computer. Examples include C, C++, Python and Java. Languages differ in syntax, memory handling, runtime and typical use cases.";
    if(/variable/.test(q))return "A variable is a named place in a program whose value can be used or changed. C: int age = 17; Python: age = 17. The type rules depend on the language.";
    if(/data type|datatype/.test(q))return "A data type describes the kind of value a variable can hold. Common examples are integers, floating-point numbers, characters, strings and Boolean values. In C, common types include int, float, double and char; Python determines many types dynamically.";
    if(/operator/.test(q))return "Operators perform operations on values. Arithmetic: +, -, *, /, %. Comparison: ==, !=, >, <, >=, <=. Logical operators combine conditions: &&, || and ! in C; Python uses and, or and not.";
    if(/if else|conditional|decision statement/.test(q))return "An if/else statement selects which code to run based on a condition. Example in C:\nif (marks >= 40) {\n  printf(\"Pass\");\n} else {\n  printf(\"Keep practising\");\n}\nThe first block runs when the condition is true.";
    if(/loop|for loop|while loop|do while/.test(q))return "Loops repeat instructions. A for loop is useful when the repetition pattern is known; a while loop repeats while a condition is true; a do-while loop checks its condition after the body, so it runs at least once. Ensure the loop can terminate.";
    if(/function|method/.test(q))return "A function is a reusable block of code that performs a task. It can receive parameters and may return a value. Functions make programs easier to organise, test and maintain. In Java, functions defined in a class are commonly called methods.";
    if(/array/.test(q))return "An array stores multiple values of the same type in indexed positions in languages such as C and Java. C example: int marks[3] = {80, 75, 90}; The first element is marks[0]. Python commonly uses lists for flexible collections.";
    if(/string/.test(q))return "A string is text made from a sequence of characters. C represents strings as character arrays ending with the null character '\\0'. Python and Java provide built-in String types with useful operations.";
    if(/pointer/.test(q))return "In C, a pointer stores the memory address of an object. The & operator obtains an address and * dereferences a pointer to access the pointed-to value. Learn variables, arrays and memory first, and practise with small examples.";
    if(/recursion/.test(q))return "Recursion is when a function calls itself to solve a smaller version of a problem. It needs a base case that stops further calls and a recursive step that moves toward that base case. Without a valid stopping condition, recursion can continue until the program runs out of stack space.";
    if(/object oriented|oops|inheritance|polymorphism|encapsulation|abstraction/.test(q))return "Object-oriented programming (OOP) organises software around objects that combine data and behaviour. Four commonly taught ideas are encapsulation (grouping and protecting state), abstraction (showing essential features), inheritance (building on an existing class) and polymorphism (one interface supporting different implementations).";
    if(/\bc programming\b|\bc language\b|\bc basics\b/.test(q))return "C is a compiled, general-purpose language often used to learn programming fundamentals and understand memory. Learning order: program structure, printf/scanf, variables, data types, operators, conditions, loops, arrays, strings, functions, pointers, structures and files.\n\nExample:\n#include <stdio.h>\nint main(void) {\n  printf(\"Hello, world!\\n\");\n  return 0;\n}";
    if(/\bc\+\+|cpp\b/.test(q))return "C++ is a general-purpose language that supports procedural, object-oriented and generic programming. It is used in performance-sensitive software, game engines and competitive programming. Start with variables, conditions, loops, functions, arrays, strings, classes, references, STL containers and algorithms.";
    if(/\bpython\b/.test(q))return "Python is a readable, general-purpose language used in automation, web development, data analysis, AI and scripting. Learn print/input, variables, data types, conditions, loops, lists, tuples, dictionaries, sets, functions, modules, files, exceptions and classes.\n\nExample:\nname = input(\"Your name: \")\nprint(\"Hello\", name)";
    if(/\bjava\b/.test(q))return "Java is a class-based, general-purpose language used in backend services, enterprise software and many Android-related systems. Learn variables, types, operators, conditions, loops, arrays, methods, classes, objects, interfaces, inheritance, collections and exception handling.\n\nExample:\nclass Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello, world!\");\n  }\n}";
    if(/javascript|js language/.test(q))return "JavaScript is a programming language used to add behaviour to websites and also build server-side applications. Learn variables (let/const), types, conditions, loops, functions, arrays, objects, DOM, events, promises and async/await.\n\nExample:\nconst button = document.querySelector('button');\nbutton.addEventListener('click', () => alert('Hello!'));";
    if(/\bsql\b|database|dbms/.test(q))return "A database stores organised information. A DBMS is software for creating and managing databases. SQL is used with relational databases. Core topics: tables, rows, columns, primary keys, foreign keys, SELECT, WHERE, INSERT, UPDATE, DELETE, JOIN, GROUP BY and indexes.\n\nExample:\nSELECT name FROM students WHERE marks >= 80;";
    if(/primary key/.test(q))return "A primary key uniquely identifies each row in a table. It must be unique and cannot be NULL. A table has one primary-key constraint, which may contain one or more columns.";
    if(/foreign key/.test(q))return "A foreign key is a column or group of columns that refers to a key in another (or the same) table. It helps maintain referential integrity between related records.";
    if(/normalization|normalisation/.test(q))return "Database normalization organises tables to reduce unnecessary duplication and update anomalies. Introductory levels include 1NF (atomic values), 2NF (no partial dependency on part of a candidate key) and 3NF (no inappropriate transitive dependency on a key).";
    if(/dsa|data structure|time complexity|big o/.test(q))return "DSA means Data Structures and Algorithms. Data structures organise information; algorithms process it. Start with arrays and strings, searching, sorting, linked lists, stacks, queues, hash maps, trees, heaps and graphs. Big-O describes how resource use grows as input size grows; it is not an exact time measurement.";
    if(/binary search/.test(q))return "Binary search finds a target in sorted data by repeatedly checking the middle and discarding half the remaining search range. Its time complexity is O(log n). The data must be sorted, and the implementation must handle boundaries correctly.";
    if(/linear search/.test(q))return "Linear search checks items one by one until it finds the target or reaches the end. It works on unsorted data and takes O(n) time in the worst case.";
    if(/stack/.test(q))return "A stack is a Last-In, First-Out (LIFO) data structure. The main operations are push (add), pop (remove the top item) and peek (inspect the top item). A stack can be used for undo features and function-call management.";
    if(/queue/.test(q))return "A queue is a First-In, First-Out (FIFO) data structure. Enqueue adds an item at the rear; dequeue removes an item from the front. Queues are useful for scheduling and handling tasks in arrival order.";
    if(/linked list/.test(q))return "A linked list is made of nodes, where each node stores data and a link to another node. It can grow dynamically, but accessing an item by position usually requires traversal. Common forms are singly, doubly and circular linked lists.";
    if(/tree data|binary tree|bst/.test(q))return "A tree is a hierarchical data structure made of nodes and edges. A binary tree has at most two children per node. In a binary search tree, values are arranged so smaller keys are in the left subtree and larger keys in the right, according to its ordering rule.";
    if(/graph data|graph theory/.test(q))return "A graph consists of vertices (nodes) connected by edges. Graphs can be directed or undirected, weighted or unweighted. They model maps, social networks and computer networks. Common traversals are BFS and DFS.";
    if(/html/.test(q))return "HTML (HyperText Markup Language) defines the structure and meaning of web content using elements such as headings, paragraphs, links, images and forms. Example: <h1>Welcome</h1> creates a main heading.";
    if(/\bcss\b|cascading style/.test(q))return "CSS (Cascading Style Sheets) controls a web page's presentation: colours, fonts, spacing, layout and responsive behaviour. Example: p { color: blue; } styles paragraph text. Learn selectors, box model, flexbox, grid and media queries.";
    if(/api\b|application programming interface/.test(q))return "An API is a defined way for software systems to communicate. A web API commonly accepts HTTP requests and returns data, often as JSON. APIs let a frontend request services from a backend without knowing its internal implementation.";
    if(/http|https/.test(q))return "HTTP is the protocol browsers and servers use to exchange web requests and responses. HTTPS is HTTP protected by TLS encryption and server authentication. Look for HTTPS when entering passwords or personal information.";
    if(/internet|world wide web|\bwww\b|website|browser/.test(q))return "The internet is a global network of connected networks. The World Wide Web is a service that uses the internet to access linked resources. A browser requests web pages from servers and displays them. A website is a collection of related web pages.";
    if(/ip address|ipv4|ipv6/.test(q))return "An IP address identifies a network interface for communication using Internet Protocol. IPv4 uses 32 bits and is commonly written as four decimal numbers; IPv6 uses 128 bits and provides a much larger address space.";
    if(/dns|domain name system/.test(q))return "DNS (Domain Name System) helps translate human-friendly domain names, such as example.com, into IP addresses that computers use to route network traffic.";
    if(/router|switch|modem|wifi|wi-fi|networking|computer network/.test(q))return "A computer network connects devices so they can exchange data. A router forwards traffic between networks; a switch connects devices within a local network; a modem connects a network to an internet service over the provider's access technology. Wi-Fi is a wireless networking technology.";
    if(/cyber security|cybersecurity|phishing|malware|virus|ransomware|password safety/.test(q))return "Cybersecurity protects devices, accounts, networks and data. Good habits: use unique passwords with a password manager, enable multi-factor authentication, update software, back up important files, verify links and attachments, and never share one-time passwords. Phishing messages try to trick people into revealing information. If something seems suspicious, verify it through the organisation's official app or website.";
    if(/encryption|cryptography/.test(q))return "Encryption transforms readable information into ciphertext using a key, so only someone with the appropriate key can recover it. It helps protect data in transit and at rest. Never share passwords or secret keys in chat.";
    if(/artificial intelligence|\bai\b|machine learning|\bml\b/.test(q))return "Artificial Intelligence (AI) is the broad field of building systems that perform tasks associated with human intelligence, such as language understanding or pattern recognition. Machine Learning (ML) is a part of AI in which systems learn patterns from data. Results depend on data, design and evaluation.";
    if(/generative ai|large language model|\bllm\b|chatgpt|chatbot/.test(q))return "Generative AI creates new content such as text, images or code based on patterns learned during training. A large language model (LLM) predicts and generates text. It can be useful, but may make mistakes, so verify important facts and do not enter private information.";
    if(/cloud computing|cloud storage/.test(q))return "Cloud computing provides computing resources—such as servers, storage and databases—over a network on demand. Cloud storage keeps files on remote provider systems and synchronises them across devices. Keep a separate backup of important files and protect the account with multi-factor authentication.";
    if(/software engineering|software development life cycle|sdlc/.test(q))return "Software engineering applies disciplined methods to build and maintain reliable software. A common SDLC includes requirements, planning, design, implementation, testing, deployment and maintenance. Teams may use iterative methods such as Agile.";
    if(/git\b|github|version control/.test(q))return "Git is a version-control system that records changes to files and helps developers collaborate. GitHub hosts Git repositories and adds tools such as issues and pull requests. Common Git commands include git status, git add, git commit, git pull and git push.";
    if(/debug|bug|error in code/.test(q))return "Debugging means finding and fixing the cause of a problem. Read the full error message, identify the line involved, reproduce the issue with a small input, inspect variable values, test one change at a time and rerun the program.";
    if(/project idea|mini project|final year project/.test(q))return "Beginner CSE project ideas: student timetable organiser, notes and resource portal, expense tracker, quiz app, library record system, campus FAQ bot, weather dashboard using a public API, or a simple task manager. Start with a clear problem, small feature list, simple design, testing and documentation. Do not publish private student data.";
    if(/semester\s*1|subject list|subjects/.test(q))return "The Semester 1 subjects listed on this hub are Physics, C Programming, AI Lab, DTI, UHV, Mathematics (LAC), BEEE (Electronics) and BEER (Electrical). Your faculty's official syllabus and notices take priority for exam details.";
    if(/study note|notes|pdf|download/.test(q))return "Open the Study Notes section on the homepage and choose the topic. If a file or topic is missing, check the page's latest links or ask the site owner to add it.";
    if(/placement|job|interview|resume|career/.test(q))return "A steady CSE preparation path: learn one programming language well, practise problem-solving and DSA, understand SQL and computer fundamentals, build 2–3 small projects, use Git, learn basic web development, practise communication and prepare an honest one-page resume. Focus on understanding rather than collecting certificates.";
    if(/internship/.test(q))return "For internships, build fundamentals first, create small projects you can explain, keep code in a well-documented portfolio, and apply through official company career pages or trusted college channels. Never pay someone who promises a guaranteed job or internship.";
    if(/resume|cv\b/.test(q))return "A student resume can include contact details, education, technical skills you can genuinely use, projects, coursework, achievements and relevant activities. Keep it concise, use measurable project details where truthful, and never invent experience or qualifications.";
    if(/mathematics|maths|calculus|linear algebra|matrix|determinant/.test(q))return "Mathematics (LAC) combines Linear Algebra and Calculus. Linear algebra studies vectors, matrices and systems of equations. Calculus studies limits, derivatives and integrals. Send a specific problem or concept and I can explain the steps.";
    if(/physics|newton|force|energy|electricity|wave/.test(q))return "Physics explains matter, energy, motion and interactions using models and experiments. For a useful explanation, mention the exact topic—such as units, vectors, Newton's laws, work and energy, waves or electricity.";
    if(/chemistry|atom|molecule|periodic table/.test(q))return "Chemistry studies matter, its composition, properties and changes. Atoms are basic units of elements; molecules contain bonded atoms. Tell me the exact concept or question for a focused explanation.";
    if(/climate change|global warming/.test(q))return "Climate change refers to long-term shifts in temperatures and weather patterns. Recent warming is mainly driven by human greenhouse-gas emissions, especially from burning fossil fuels. Responses include reducing emissions, improving energy efficiency and adapting infrastructure.";
    if(/capital of india|india capital/.test(q))return "New Delhi is the capital of India.";
    if(/capital of andhra pradesh|andhra pradesh capital/.test(q))return "Amaravati is the capital city designated by the Andhra Pradesh government. For current administrative developments, check official state government updates.";
    if(/who is the president of india|president of india/.test(q))return "The President of India is the country's constitutional head of state. I may not have the latest office-holder information in this offline version, so verify current details from the official President of India website.";
    if(/who is the prime minister of india|prime minister of india/.test(q))return "The Prime Minister leads the Union government of India. I may not have the latest office-holder information in this offline version, so verify current details from the official PM India website.";
    if(/time management|how to study|study plan|concentrat/.test(q))return "Try a simple study cycle: choose one small goal, study for 25–40 minutes without distractions, take a short break, then solve a few questions from memory. Review difficult points later and keep a realistic weekly schedule.";
    if(/communication skills|improve english|spoken english/.test(q))return "To improve communication, read a short passage aloud, learn a few useful words in context, explain one technical concept in your own words, listen carefully and practise short conversations. Clear communication matters more than using complicated vocabulary.";
    if(/about|owner|created|vardhan|college/.test(q))return "This is an independent, student-created KITS CSE Student Hub project. It is an unofficial student resource website and is not the official KITS college website.";
    return "I don't have a reliable prepared answer for that exact question yet. Try asking in a more specific way—for example, 'Explain pointers in C', 'What is DNS?', 'Difference between RAM and ROM', 'What is machine learning?' or 'How does a database JOIN work?'. I'm an offline FAQ assistant, so I cannot answer every open-ended or current-events question. Please verify important or time-sensitive information with an authoritative source.";
  }


  // Radhima Knowledge Pack: clearer answers for common beginner questions.
  const originalAnswer = answer;
  answer = function(raw) {
    const q = raw.toLowerCase().trim().replace(/\\s+/g," ");
    const rules = [
      [/\\b(html|what is html)\\b/, "HTML (HyperText Markup Language) gives a web page its structure. Tags describe headings, paragraphs, links, images, forms and other elements. CSS controls appearance; JavaScript adds behaviour. Example: <h1>Hello</h1> creates a heading."],
      [/\\bcss\\b|what is styling/, "CSS (Cascading Style Sheets) controls how HTML looks: colours, fonts, spacing, layouts, borders and responsive design. Example: h1 { color: teal; } changes heading text colour."],
      [/\\bjavascript\\b|what is js/, "JavaScript is a programming language commonly used to make websites interactive. It can respond to clicks, validate forms, update page content and communicate with web APIs. It is different from Java."],
      [/\\bsql\\b|structured query language/, "SQL is used to work with relational databases. SELECT reads data, INSERT adds rows, UPDATE changes rows and DELETE removes rows. Example: SELECT name FROM students; reads the name column."],
      [/\\bdatabase\\b|dbms/, "A database stores organised information. A DBMS (Database Management System) helps create, query, secure and maintain it. Tables contain rows (records) and columns (fields); keys connect related tables."],
      [/\\bprimary key\\b/, "A primary key uniquely identifies each row in a table. It must be unique and cannot be NULL. Example: student_id can identify each student record."],
      [/\\bforeign key\\b/, "A foreign key is a column (or set of columns) that refers to a key in another table. It helps maintain relationships and referential integrity between tables."],
      [/\\bapi\\b|application programming interface/, "An API is a defined way for software systems to communicate. A website might call a weather API, send a request, and receive data—often in JSON—in response."],
      [/\\bdns\\b|domain name system/, "DNS (Domain Name System) translates domain names such as example.com into IP addresses that computers use to find servers. It works like a distributed internet directory."],
      [/\\bip address\\b|internet protocol address/, "An IP address identifies a device or network interface for communication using the Internet Protocol. IPv4 uses addresses such as 192.0.2.1; IPv6 uses a longer hexadecimal format."],
      [/\\bhttp\\b|https\\b/, "HTTP is the protocol browsers and servers use to exchange web requests and responses. HTTPS protects that connection using encryption (TLS), helping prevent eavesdropping and tampering."],
      [/\\bmachine learning\\b|\\bml\\b/, "Machine learning is a branch of AI where systems learn patterns from data to make predictions or decisions. Common types include supervised, unsupervised and reinforcement learning. Training data quality matters."],
      [/\\bdeep learning\\b/, "Deep learning is a part of machine learning that uses multi-layer neural networks. It is widely used in image recognition, speech, language and other pattern-recognition tasks."],
      [/\\bcybersecurity\\b|online safety/, "Cybersecurity protects devices, accounts, networks and data. Use unique passwords, multi-factor authentication, software updates and trusted downloads. Never share OTPs, passwords or private student information."],
      [/\\bcloud computing\\b/, "Cloud computing provides computing resources such as servers, databases and storage over the internet. Examples of service models are IaaS, PaaS and SaaS."],
      [/\\bgithub\\b/, "GitHub is a platform for hosting Git repositories and collaborating on code. You can store project files, track issues, review changes and publish static websites with GitHub Pages."],
      [/\\bgit\\b|version control/, "Git tracks changes to files over time. A simple workflow is: git status, git add ., git commit -m \"message\", then git push. Use git pull to bring remote changes into your local work."],
      [/\\bpointer\\b/, "In C, a pointer is a variable that stores the memory address of another object. Example: int n=10; int *p=&n; Here p stores the address of n and *p accesses its value. Practise with small examples and understand that pointers must be used carefully."],
      [/\\brecursion\\b/, "Recursion is when a function calls itself to solve a smaller version of a problem. Every correct recursive solution needs a base case to stop and a recursive step that moves toward it."],
      [/\\bobject oriented programming\\b|\\boop\\b/, "Object-oriented programming organises software around objects that combine data and behaviour. Four commonly taught ideas are encapsulation, abstraction, inheritance and polymorphism."],
      [/\\bdata structure\\b|\\bstack\\b|\\bqueue\\b|\\blinked list\\b/, "A data structure organises data for efficient use. Arrays store indexed elements; linked lists connect nodes; stacks use Last-In, First-Out; queues use First-In, First-Out. Choose based on the operations your program needs."],
      [/\\bwhat is a project\\b|how to build a project/, "A good beginner project starts with a small real problem. Write down the users, required features and pages; build one feature at a time; test it; document how to run it; and never include private user data."]
    ];
    for (const [pattern, response] of rules) if (pattern.test(q)) return response;
    if (/\\b(explain|meaning|define)\\b/.test(q) && q.length < 100) {
      return "Sure! I can explain that in simple words. Please include the exact topic or term—for example, \"Explain pointers in C\" or \"Meaning of semiconductor\"—so I don't guess what you mean.";
    }
    return originalAnswer(raw);
  };

  const mic=panel.querySelector("#kits-ai-mic"),voice=panel.querySelector("#kits-ai-voice");
  let speakReplies=false,recognition=null,listening=false;
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  function speak(text){
    if(!speakReplies||!("speechSynthesis" in window))return;
    window.speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang="en-IN";
    utterance.rate=1;
    window.speechSynthesis.speak(utterance);
  }
  voice.addEventListener("click",()=>{
    speakReplies=!speakReplies;
    voice.setAttribute("aria-pressed",String(speakReplies));
    voice.textContent=speakReplies?"🔊 Voice replies: On":"🔊 Voice replies: Off";
    if(!speakReplies&&"speechSynthesis" in window)window.speechSynthesis.cancel();
    else speak("Voice replies are now on.");
  });
  if(!SpeechRecognition){
    mic.title="Voice input is not supported in this browser. You can type your question.";
    mic.addEventListener("click",()=>add("Voice typing is not supported in this browser. Try an updated Chrome browser, or type your question.", "bot"));
  }else{
    recognition=new SpeechRecognition();
    recognition.lang="en-IN";
    recognition.interimResults=false;
    recognition.continuous=false;
    recognition.onstart=()=>{listening=true;mic.textContent="⏹️";mic.setAttribute("aria-pressed","true");mic.title="Listening… tap to stop";};
    recognition.onresult=e=>{const spoken=e.results[0][0].transcript;input.value=spoken;input.focus();};
    recognition.onerror=e=>{add(e.error==="not-allowed"?"Microphone permission was blocked. Allow microphone access in your browser settings, then try again.":"I couldn't hear that clearly. Please try again or type your question.","bot");};
    recognition.onend=()=>{listening=false;mic.textContent="🎙️";mic.setAttribute("aria-pressed","false");mic.title="Speak your question";};
    mic.addEventListener("click",()=>{if(listening)recognition.stop();else{try{recognition.start();}catch(err){add("Voice input is busy. Please wait a moment and try again.","bot");}}});
  }
  launcher.addEventListener("click",()=>{panel.classList.add("kits-open");launcher.style.display="none";if(panelPosition)movePanel(panelPosition.x,panelPosition.y);input.focus();});
  panel.querySelector("#kits-ai-close").addEventListener("click",()=>{panel.classList.remove("kits-open");launcher.style.display="block";});
  panel.querySelectorAll(".kits-quick button").forEach(b=>b.addEventListener("click",()=>{input.value=b.textContent;panel.querySelector("#kits-ai-form").requestSubmit();}));
  panel.querySelector("#kits-ai-form").addEventListener("submit",e=>{e.preventDefault();const q=input.value.trim();if(!q)return;add(q,"user");input.value="";const reply=answer(q);add(reply,"bot");speak(reply);});
})();