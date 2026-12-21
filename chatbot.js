/* KITS AI Assistant — floating chat widget
   Set CHAT_API_URL to your deployed Cloudflare Worker URL ending in /chat.
   Never put an AI API key in this file. */
(() => {
  const CHAT_API_URL = "https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev/chat";

  const style = document.createElement("style");
  style.textContent = `
    #kits-ai-launcher{position:fixed;right:22px;bottom:22px;z-index:9998;border:0;border-radius:999px;padding:15px 19px;background:linear-gradient(135deg,#2563eb,#087f8c);color:#fff;font:700 15px 'Segoe UI',sans-serif;box-shadow:0 10px 30px #10254b44;cursor:pointer}
    #kits-ai-launcher:hover{transform:translateY(-2px)}
    #kits-ai-panel{position:fixed;right:22px;bottom:88px;z-index:9999;width:min(390px,calc(100vw - 28px));height:min(590px,calc(100dvh - 115px));display:none;flex-direction:column;background:#fff;border:1px solid #dbe5f2;border-radius:19px;box-shadow:0 18px 60px #0b1c3b35;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif;color:#182238}
    #kits-ai-panel.kits-open{display:flex}
    .kits-chat-head{display:flex;align-items:center;gap:11px;padding:16px;background:linear-gradient(120deg,#111a35,#087f8c);color:white}
    .kits-chat-avatar{width:40px;height:40px;display:grid;place-items:center;border-radius:13px;background:#ffffff20;font-size:22px}
    .kits-chat-title{font-weight:800;font-size:15px}.kits-chat-sub{font-size:11px;color:#d9f4f3;margin-top:3px}
    #kits-ai-close{margin-left:auto;border:0;background:#ffffff20;color:white;border-radius:9px;width:34px;height:34px;font-size:20px;cursor:pointer}
    #kits-ai-messages{flex:1;overflow:auto;padding:15px;background:#f4f7fc;display:flex;flex-direction:column;gap:11px}
    .kits-msg{max-width:88%;padding:11px 13px;border-radius:14px;font-size:13px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}
    .kits-msg.bot{align-self:flex-start;background:#fff;border:1px solid #e3eaf4;border-bottom-left-radius:4px}
    .kits-msg.user{align-self:flex-end;background:#dceafe;color:#12346a;border-bottom-right-radius:4px}
    .kits-quick{display:flex;flex-wrap:wrap;gap:7px;margin-top:3px}
    .kits-quick button{border:1px solid #b9d4ef;background:#fff;color:#14528a;border-radius:20px;padding:7px 10px;font-size:11px;cursor:pointer}
    .kits-chat-form{display:flex;gap:8px;padding:12px;border-top:1px solid #e5ebf4;background:white}
    #kits-ai-input{min-width:0;flex:1;border:1px solid #d8e1ee;border-radius:11px;padding:12px;font:13px 'Segoe UI',sans-serif;outline:none}
    #kits-ai-input:focus{border-color:#168b9a;box-shadow:0 0 0 3px #087f8c18}
    #kits-ai-send{border:0;border-radius:11px;background:#087f8c;color:white;padding:0 16px;font-weight:800;cursor:pointer}
    #kits-ai-send:disabled{opacity:.55;cursor:wait}
    .kits-chat-note{font-size:10px;color:#7a879b;text-align:center;padding:0 10px 9px;background:#fff}
    @media(max-width:480px){#kits-ai-launcher{right:14px;bottom:14px}#kits-ai-panel{right:8px;bottom:76px;width:calc(100vw - 16px);height:calc(100dvh - 94px)}}
  `;
  document.head.appendChild(style);

  const launcher = document.createElement("button");
  launcher.id = "kits-ai-launcher";
  launcher.type = "button";
  launcher.textContent = "✦ Ask KITS AI";
  launcher.setAttribute("aria-label","Open KITS AI Assistant");

  const panel = document.createElement("section");
  panel.id = "kits-ai-panel";
  panel.setAttribute("aria-label","KITS AI Assistant chat");
  panel.innerHTML = `
    <div class="kits-chat-head">
      <div class="kits-chat-avatar">✦</div>
      <div><div class="kits-chat-title">KITS AI Assistant</div><div class="kits-chat-sub">Academic help • CSE learning • Placements</div></div>
      <button id="kits-ai-close" type="button" aria-label="Close chat">×</button>
    </div>
    <div id="kits-ai-messages" aria-live="polite">
      <div class="kits-msg bot">Hi! I'm the KITS AI Assistant. I can help with CSE concepts, your Semester 1 subjects, programming, lab preparation and placement skills. What would you like to learn today?</div>
      <div class="kits-quick">
        <button type="button">Explain C programming</button>
        <button type="button">Give Python practice</button>
        <button type="button">Help with Semester 1</button>
        <button type="button">Start DSA basics</button>
      </div>
    </div>
    <form class="kits-chat-form" id="kits-ai-form">
      <input id="kits-ai-input" type="text" maxlength="1200" placeholder="Ask an academic question..." autocomplete="off" aria-label="Your question">
      <button id="kits-ai-send" type="submit">Send</button>
    </form>
    <div class="kits-chat-note">AI can make mistakes. Verify important academic information.</div>
  `;
  document.body.append(launcher,panel);

  const messagesEl = panel.querySelector("#kits-ai-messages");
  const form = panel.querySelector("#kits-ai-form");
  const input = panel.querySelector("#kits-ai-input");
  const send = panel.querySelector("#kits-ai-send");
  const history = [];

  function addMessage(text, who) {
    const item = document.createElement("div");
    item.className = "kits-msg " + who;
    item.textContent = text;
    messagesEl.appendChild(item);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return item;
  }
  function openChat(){panel.classList.add("kits-open");launcher.style.display="none";input.focus();}
  function closeChat(){panel.classList.remove("kits-open");launcher.style.display="block";}
  launcher.addEventListener("click",openChat);
  panel.querySelector("#kits-ai-close").addEventListener("click",closeChat);
  panel.querySelectorAll(".kits-quick button").forEach(button => button.addEventListener("click",() => {
    input.value = button.textContent;
    form.requestSubmit();
  }));

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question || send.disabled) return;
    addMessage(question,"user");
    input.value = "";
    history.push({role:"user",content:question});
    const pending = addMessage("Thinking…","bot");
    send.disabled = true;
    try {
      if (CHAT_API_URL.includes("YOUR-WORKER-NAME")) {
        throw new Error("The chat interface is installed. The secure AI backend still needs to be deployed and connected.");
      }
      const response = await fetch(CHAT_API_URL,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({messages:history.slice(-12)})
      });
      const data = await response.json().catch(()=>({}));
      if (!response.ok) throw new Error(data.error || "The assistant could not respond. Please try again.");
      const answer = typeof data.reply === "string" ? data.reply : "I couldn't create a response. Please try again.";
      pending.textContent = answer;
      history.push({role:"model",content:answer});
    } catch(error) {
      pending.textContent = error.message || "Connection problem. Please try again later.";
      if (history.length && history[history.length-1].role==="user") history.pop();
    } finally {
      send.disabled = false;
      messagesEl.scrollTop = messagesEl.scrollHeight;
      input.focus();
    }
  });
})();