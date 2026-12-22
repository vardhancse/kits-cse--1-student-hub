/* Radhima 3.0: offline knowledge search, contextual follow-ups and study tools. */
(()=>{
const form=document.getElementById("kits-ai-form"),box=document.getElementById("kits-ai-messages"),input=document.getElementById("kits-ai-input");
if(!form||!box||!input)return;
const head=document.querySelector(".kits-chat-head"),style=document.createElement("style");
style.textContent='.radhima-v3-tools{display:flex;gap:6px;flex-wrap:wrap;padding:8px 12px;background:#f7fbff;border-top:1px solid #e5edf6}.radhima-v3-tools button{border:1px solid #c9d9ec;background:white;color:#24456b;border-radius:9px;padding:7px 9px;font-size:11px;font-weight:700}.radhima-v3-status{font-size:10px;color:#d8f8f3;margin-left:auto}.radhima-typing{align-self:flex-start;background:white;border:1px solid #e3eaf4;border-radius:12px;padding:9px 13px;color:#60748e;font-size:12px}#kits-ai-messages{scroll-behavior:smooth}';
document.head.appendChild(style);
const status=document.createElement("span");status.className="radhima-v3-status";status.textContent="Radhima 3.0 • offline";head?.appendChild(status);
const tools=document.createElement("div");tools.className="radhima-v3-tools";
tools.innerHTML='<button data-prompt="Explain C programming with a simple example">C help</button><button data-prompt="Give me a Python practice question">Python practice</button><button data-prompt="Make a Semester 1 study plan">Study plan</button><button data-prompt="Suggest beginner CSE mini projects">Project ideas</button><button data-action="clear">Clear chat</button>';
form.parentNode.insertBefore(tools,form);
let topics=[],lastTopic=null,lastQuestion="";
const norm=s=>String(s||"").toLowerCase().replace(/[^a-z0-9+#. ]/g," ").replace(/\s+/g," ").trim();
function add(t,w){const e=document.createElement("div");e.className="kits-msg "+w;e.textContent=t;box.appendChild(e);box.scrollTop=box.scrollHeight;return e;}
fetch("./radhima-knowledge.json?v=3").then(r=>{if(!r.ok)throw Error();return r.json();}).then(d=>{topics=Array.isArray(d.topics)?d.topics:[];status.textContent="Radhima 3.0 • "+topics.length+" topics";}).catch(()=>status.textContent="Radhima 3.0 • basic mode");
function match(q){let best=null,scoreBest=0;for(const t of topics){const words=norm((t.title||"")+" "+(t.keywords||"")).split(" ").filter(x=>x.length>2);let score=0;for(const w of words)if(norm(q).includes(w))score+=w.length>6?3:1;if(norm(q).includes(norm(t.title||"")))score+=8;if(score>scoreBest){best=t;scoreBest=score;}}return scoreBest>=3?best:null;}
function answer(raw){
const q=norm(raw);
const rules=[
[/^(hi|hello|hey|hii|hai)\b/,"Hello! I'm Radhima 3.0 🤖 Your KITS CSE study assistant. Ask me about coding, Semester 1, projects or general topics."],
[/\b(who are you|your name|radhima)\b/,"I'm Radhima 3.0, an offline study assistant for the KITS CSE Student Hub. I use prepared knowledge and matching rules, not live ChatGPT-level reasoning."],
[/\b(what can you do|capabilities|help)\b/,"I can explain CSE and engineering concepts, give beginner examples, suggest practice questions, plan study sessions, share project ideas and guide you around this website."],
[/\b(difference between|differentiate)\b/,"Name both concepts clearly—for example, 'difference between RAM and ROM'—and I'll compare their meaning and uses."],
[/\b(quiz me|practice question|ask me a question)\b/,"Quick quiz: Which C loop checks its condition after the loop body runs? Reply with your answer."],
[/\b(study plan|timetable|schedule)\b/,"Try this session: 10 minutes revision, 25 minutes learning one concept, 20 minutes solving problems and 5 minutes noting doubts. Keep it realistic."],
[/\b(project idea|mini project|project ideas)\b/,"Beginner ideas: student timetable, notes organiser, quiz website, expense tracker, library tracker or campus FAQ. Build one small feature first and avoid publishing private student data."],
[/\b(website|student hub|study notes|where.*notes)\b/,"This is an independent student-created KITS CSE Student Hub. Use the top navigation for Semester 1, Resources and About. Study Notes opens study-notes.html; some resource cards may still be placeholders."],
[/\b(voice|speak|microphone)\b/,"Tap the microphone for speech input if your browser supports it and permission is granted. Turn on Voice replies to hear answers."],
[/\b(thanks|thank you)\b/,"You're welcome! Keep learning one concept at a time. 😊"],
[/\b(joke)\b/,"Why did the developer go broke? Because they used up all their cache. 😄"],
[/\b(bored)\b/,"Quick riddle: I have keys but no locks, and a space but no room. What am I?"],
[/\b(stressed|overwhelmed)\b/,"That sounds like a lot. Choose one small task first. Tell me the subject and we can break it into manageable steps."],
[/\b(goodbye|bye|see you)\b/,"See you later! All the best with your learning. 👋"]
];
if(/^(more|example|explain more|continue|why)\b/.test(q)&&lastTopic)return "Continuing with "+lastTopic.title+":\n\n"+lastTopic.answer+"\n\nWould you like a simpler explanation or an example?";
for(const [p,a] of rules)if(p.test(q))return a;
const t=match(raw);if(t){lastTopic=t;return t.title+"\n\n"+t.answer+"\n\nAsk for an example, simpler explanation or practice question.";}
if(/\b(code|program|error|debug)\b/.test(q))return "Send the programming language, your code and the exact error or expected output. Remove passwords, API keys and personal information first.";
if(/\b(latest|today|current|weather|news)\b/.test(q))return "I don't have live internet access in this offline version, so I can't verify current information.";
return "I couldn't find a reliable prepared answer for that yet. Try a specific question like 'Explain pointers in C', 'What is DNS?' or 'Difference between stack and queue'.";
}
function send(q){q=String(q||"").trim();if(!q)return;lastQuestion=q;add(q,"user");const wait=document.createElement("div");wait.className="radhima-typing";wait.textContent="Radhima is thinking…";box.appendChild(wait);box.scrollTop=box.scrollHeight;const a=answer(q);window.setTimeout(()=>{wait.remove();add(a,"bot");if(document.getElementById("kits-ai-voice")?.getAttribute("aria-pressed")==="true"&&"speechSynthesis"in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(a);u.lang="en-IN";speechSynthesis.speak(u);}},220);}
form.addEventListener("submit",e=>{e.preventDefault();e.stopImmediatePropagation();const q=input.value.trim();input.value="";send(q);},true);
tools.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.action==="clear"){box.innerHTML="";lastTopic=null;lastQuestion="";add("Chat cleared. What would you like to learn?","bot");}else if(b.dataset.prompt)send(b.dataset.prompt);});
box.querySelectorAll(".kits-quick button").forEach(b=>b.addEventListener("click",()=>send(b.textContent)));
})();