/* Radhima v2 — searchable offline knowledge, website help and friendly chat. */
(() => {
  const form=document.getElementById("kits-ai-form"),box=document.getElementById("kits-ai-messages"),input=document.getElementById("kits-ai-input");
  if(!form||!box||!input)return;
  const status=document.createElement("div");status.style.cssText="font-size:11px;color:#c9f7ef;margin-left:auto";
  document.querySelector(".kits-chat-head")?.appendChild(status);
  let topics=[],lastTopic=null;
  fetch("./radhima-knowledge.json?v=2").then(r=>{if(!r.ok)throw Error("Knowledge unavailable");return r.json();})
    .then(d=>{topics=Array.isArray(d.topics)?d.topics:[];status.textContent=topics.length+" knowledge topics loaded";})
    .catch(()=>{status.textContent="Basic offline mode";});
  function add(t,who){const e=document.createElement("div");e.className="kits-msg "+who;e.textContent=t;box.appendChild(e);box.scrollTop=box.scrollHeight;}
  const norm=s=>s.toLowerCase().replace(/[^a-z0-9+#. ]/g," ").replace(/\s+/g," ").trim();
  function search(q){
    const query=norm(q);let best=null,scoreBest=0;
    for(const item of topics){
      const terms=(item.keywords+" "+item.title).split(/[ ,]+/).filter(Boolean);let score=0;
      for(const term of terms){const w=norm(term);if(w.length>2&&query.includes(w))score+=w.length>=6?3:2;}
      const title=norm(item.title);if(title.length>3&&query.includes(title))score+=8;
      if(score>scoreBest){scoreBest=score;best=item;}
    }
    if(best&&scoreBest>=3){lastTopic=best;return best.title+"\n\n"+best.answer+"\n\nWould you like an example, a simpler explanation or a practice question?";}
    return null;
  }
  function reply(q){
    const s=norm(q);
    if(/^(hi|hello|hey|hii|hai|namaste)\b/.test(s))return "Hello! I'm Radhima, your KITS CSE Hub assistant. We can study, solve a coding doubt or just chat. 😊";
    if(/how are you|how r u/.test(s))return "I'm doing well and ready to help! How is your day going?";
    if(/what can you do|your capabilities|help me/.test(s))return "I can explain CSE and engineering topics, Python and other programming languages, guide you around this website, help with study planning and have casual conversations. I use an offline knowledge pack, so I may not know every answer.";
    if(/^(thanks|thank you)\b/.test(s))return "You're welcome! Happy learning. 😊";
    if(/^(bye|goodbye|see you)\b/.test(s))return "See you later! Take care and keep learning at your own pace.";
    if(/^(good morning|good afternoon|good evening|good night)\b/.test(s))return "Hope you have a good day! What would you like to talk about?";
    if(/tell me a joke|joke/.test(s))return "Why did the programmer bring a ladder to work? To reach the high-level language! 😄";
    if(/i am bored|i'm bored|bored/.test(s))return "Let's make it interesting: a quick riddle, a technology fact, a mini coding challenge or a casual chat. Which sounds good?";
    if(/i am sad|i'm sad|feeling sad|upset/.test(s))return "I'm sorry things feel tough. We can talk through what's bothering you, or take one small thing at a time. If you need support, reaching out to someone you trust can help.";
    if(/i am stressed|i'm stressed|overwhelmed/.test(s))return "That sounds like a lot. Try choosing just one manageable next step. If it's about studies or coding, tell me the task and we'll break it down.";
    if(/what is this website|about this website|this website/.test(s))return "This is the KITS CSE Student Hub, an independent student-created resource site. It has Home, Semester 1, Resources and About sections, plus the Radhima chatbot. It is not the official college website.";
    if(/where.*(notes|resources)|study notes/.test(s))return "Open the Resources section and choose Study Notes. That card links to study-notes.html. If the page does not open, the file or path may need to be checked in the GitHub repository.";
    if(/semester|subjects/.test(s))return "The Semester 1 section lists Physics, C Programming, AI Lab, DTI, UHV, Mathematics (LAC), BEEE – Electronics and BEER – Electrical.";
    if(/radhima|who are you|your name/.test(s))return "I'm Radhima, the learning assistant on this student hub. I use a curated offline knowledge library and simple conversation rules; I don't automatically learn from chats or have live ChatGPT-level reasoning.";
    const found=search(q);if(found)return found;
    if(/^(and|also|example|more|explain more|why|how about that)\b/.test(s)&&lastTopic)return "Continuing with "+lastTopic.title+": "+lastTopic.answer+" Ask me for a code example or a step-by-step explanation.";
    if(/code|program|example/.test(s))return "Tell me which language and what the program should do. For example: 'Python program to check whether a number is even or odd.'";
    return "I couldn't find a reliable match in my current offline knowledge pack. Try asking with the exact topic name or split the question into smaller parts. I can be expanded with more prepared knowledge, but I don't have live internet access in this version.";
  }
  form.addEventListener("submit",e=>{
    e.preventDefault();e.stopImmediatePropagation();
    const q=input.value.trim();if(!q)return;add(q,"user");input.value="";
    const a=reply(q);add(a,"bot");
    if(document.getElementById("kits-ai-voice")?.getAttribute("aria-pressed")==="true"&&"speechSynthesis"in window){
      speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(a);u.lang="en-IN";speechSynthesis.speak(u);
    }
  },true);
  box.querySelectorAll(".kits-quick button").forEach(b=>b.addEventListener("click",()=>{input.value=b.textContent;form.requestSubmit();}));
})();
