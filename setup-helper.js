(function () {
  const style = document.createElement("style");
  style.textContent = `
    .zh-fab {
      position: fixed;
      right: 24px;
      bottom: 24px;
      z-index: 90;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--ink);
      color: var(--bg);
      border: 1px solid var(--ink);
      padding: 10px 16px;
      font-family: var(--sans);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: transform 0.25s var(--ease-out), opacity 0.2s ease;
    }
    .zh-fab:hover { transform: translateY(-2px); opacity: 0.9; }
    .zh-fab-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--bg);
    }

    .zh-panel {
      position: fixed;
      right: 24px;
      bottom: 74px;
      width: min(360px, calc(100vw - 32px));
      height: 460px;
      z-index: 95;
      background: var(--bg);
      color: var(--ink);
      border: 1px solid var(--rule-strong);
      display: flex;
      flex-direction: column;
      opacity: 0;
      transform: translateY(12px) scale(0.98);
      pointer-events: none;
      transition: opacity 0.25s var(--ease-out), transform 0.25s var(--ease-out);
    }
    .zh-panel.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      pointer-events: auto;
    }

    .zh-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 14px;
      border-bottom: 1px solid var(--rule);
      background: var(--bg-alt);
    }
    .zh-title {
      font-family: var(--serif-display);
      font-style: italic;
      font-size: 22px;
      line-height: 1;
    }
    .zh-close {
      background: transparent;
      color: var(--ink);
      border: 1px solid var(--rule);
      padding: 3px 8px;
      font-family: var(--sans);
      font-size: 11px;
      cursor: pointer;
    }
    .zh-close:hover { background: var(--ink); color: var(--bg); }

    .zh-msgs {
      flex: 1;
      overflow-y: auto;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: 13px;
      line-height: 1.5;
    }

    .zh-msg {
      max-width: 90%;
      padding: 9px 11px;
      border: 1px solid var(--rule);
      animation: zhIn 0.22s var(--ease-out);
    }
    .zh-msg.bot {
      align-self: flex-start;
      background: var(--bg-alt);
      color: var(--ink);
    }
    .zh-msg.user {
      align-self: flex-end;
      background: var(--ink);
      color: var(--bg);
      border-color: var(--ink);
    }
    .zh-msg ol, .zh-msg ul { padding-left: 18px; margin-top: 4px; }
    .zh-msg li { margin-bottom: 3px; }

    .zh-code {
      margin-top: 7px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      background: var(--bg);
      border: 1px solid var(--rule);
      padding: 5px 8px;
      font-family: var(--mono);
      font-size: 11px;
    }
    .zh-code span { overflow-x: auto; white-space: nowrap; }
    .zh-code button {
      background: var(--ink);
      color: var(--bg);
      border: none;
      padding: 2px 7px;
      font-family: var(--sans);
      font-size: 10.5px;
      cursor: pointer;
      flex-shrink: 0;
    }

    .zh-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 8px 14px;
      border-top: 1px solid var(--rule);
      background: var(--bg-alt);
    }
    .zh-chip {
      background: var(--bg);
      color: var(--ink);
      border: 1px solid var(--rule);
      padding: 4px 8px;
      font-family: var(--sans);
      font-size: 11px;
      cursor: pointer;
      transition: background-color 0.15s ease, color 0.15s ease;
    }
    .zh-chip:hover { background: var(--ink); color: var(--bg); }

    .zh-form {
      display: flex;
      border-top: 1px solid var(--rule);
      background: var(--bg);
    }
    .zh-input {
      flex: 1;
      border: none;
      background: transparent;
      color: var(--ink);
      padding: 10px 12px;
      font-family: var(--sans);
      font-size: 12.5px;
      outline: none;
    }
    .zh-send {
      background: var(--ink);
      color: var(--bg);
      border: none;
      padding: 0 14px;
      font-family: var(--sans);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
    }
    .zh-send:hover { opacity: 0.88; }

    @keyframes zhIn {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);

  const fab = document.createElement("button");
  fab.className = "zh-fab";
  fab.type = "button";
  fab.innerHTML = `<span class="zh-fab-dot"></span><span>Setup Help</span>`;

  const panel = document.createElement("section");
  panel.className = "zh-panel";
  panel.setAttribute("aria-label", "ZoomIn Setup Assistant");
  panel.innerHTML = `
    <div class="zh-head">
      <span class="zh-title">Setup Assistant</span>
      <button class="zh-close" id="zhClose" type="button">Close</button>
    </div>
    <div class="zh-msgs" id="zhMsgs"></div>
    <div class="zh-chips" id="zhChips">
      <button class="zh-chip" data-q="It says Apple could not verify malware">Blocked / malware</button>
      <button class="zh-chip" data-q="How do I enable Accessibility?">Accessibility</button>
      <button class="zh-chip" data-q="Cmd+Shift+K does nothing">Shortcut not working</button>
      <button class="zh-chip" data-q="X-Ray is not reading Chrome, Safari, or Preview">X-Ray / Automation</button>
      <button class="zh-chip" data-q="App bounces and quits or Intel Mac">Crashes / Intel Mac</button>
    </div>
    <form class="zh-form" id="zhForm">
      <input class="zh-input" id="zhInput" type="text" placeholder="Describe any setup issue..." autocomplete="off" />
      <button class="zh-send" type="submit">Ask</button>
    </form>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  const msgs = panel.querySelector("#zhMsgs");
  const form = panel.querySelector("#zhForm");
  const input = panel.querySelector("#zhInput");

  function addMsg(html, who, cmd) {
    const div = document.createElement("div");
    div.className = `zh-msg ${who}`;
    div.innerHTML = html;
    if (cmd) {
      const box = document.createElement("div");
      box.className = "zh-code";
      const span = document.createElement("span");
      span.textContent = cmd;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Copy";
      btn.onclick = () => {
        if (navigator.clipboard) navigator.clipboard.writeText(cmd).catch(() => {});
        btn.textContent = "Copied";
        setTimeout(() => { btn.textContent = "Copy"; }, 1100);
      };
      box.appendChild(span);
      box.appendChild(btn);
      div.appendChild(box);
    }
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function replyFor(q) {
    const t = q.toLowerCase();

    if (/malware|verify|quarantine|trash|blocked|unidentified|developer|gatekeeper|xattr|open anyway/.test(t)) {
      return {
        html: `That happens on unsigned Mac apps downloaded from a browser. Move <strong>ZoomIn.app</strong> into <strong>Applications</strong>, click <strong>Done</strong> on the popup, and run this in Terminal (or click <strong>Open Anyway</strong> in <em>System Settings → Privacy &amp; Security</em>):`,
        cmd: "xattr -cr /Applications/ZoomIn.app"
      };
    }

    if (/accessib|input monitoring|shortcut|hotkey|cmd|command|nothing happens|key|doesn.?t trigger|not working|appear here|empty|can.?t add|add zoomin/.test(t)) {
      return {
        html: `ZoomIn needs <strong>Accessibility</strong> permission to listen for <code>⌘⇧K</code> and copy highlighted text:<ol><li>Open <strong>System Settings → Privacy &amp; Security → Accessibility</strong>.</li><li>If the list is empty (or says <em>"apps will appear here"</em>), <strong>drag <code>ZoomIn.app</code> from Applications</strong> straight into the list—or click the small <strong>+</strong> button at the bottom-left of the box.</li><li>Toggle <strong>ZoomIn</strong> on (and <strong>Input Monitoring</strong> if listed).</li><li>Quit and reopen ZoomIn:</li></ol>`,
        cmd: "killall ZoomIn; open /Applications/ZoomIn.app"
      };
    }

    if (/x-?ray|xray|autom|safari|chrome|preview|pdf|context|browser|arc|firefox/.test(t)) {
      return {
        html: `To let X-Ray read your open page or PDF:<ol><li>Open <strong>System Settings → Privacy &amp; Security → Automation</strong>.</li><li>Expand <strong>ZoomIn</strong> and turn on <strong>Google Chrome</strong>, <strong>Safari</strong>, and <strong>Preview</strong>.</li></ol><div style="margin-top:5px">Note: X-Ray currently grabs context from Chrome, Safari, and Apple Preview PDFs.</div>`
      };
    }

    if (/bounce|crash|quit|close|intel|source|python|pip|won.?t open|doesn.?t open/.test(t)) {
      return {
        html: `If the app bounces and quits (or you're on an Intel Mac instead of Apple Silicon), run it from Terminal to see the log, or run directly from source:<ol><li>Check logs via Terminal: <code>/Applications/ZoomIn.app/Contents/MacOS/ZoomIn</code></li><li>Or run from source:</li></ol>`,
        cmd: "git clone https://github.com/krazybaboon17/ZoomIn.git && cd ZoomIn && pip install -r requirements.txt && python keys.py"
      };
    }

    if (/setting|theme|dark|light|lang|recent|history|where|hover|running/.test(t)) {
      return {
        html: `Click <strong>Settings</strong> in the Definition tab to switch Dark/Light mode, toggle Online Dictionary + Thesaurus, or pick your default language (saved in <code>~/.zoomin/settings.txt</code>). Hover over the <strong>ZoomIn Running</strong> box at the top-right to reopen your last lookup.`
      };
    }

    return {
      html: `I can help with:<br/>• <strong>Blocked / malware popup</strong> (<code>xattr -cr</code>)<br/>• <strong>Privacy &amp; Security → Accessibility</strong> setup<br/>• <strong>Shortcut (⌘⇧K)</strong> not triggering<br/>• <strong>X-Ray / Automation</strong> for Safari, Chrome &amp; Preview<br/>• <strong>Crashes or running from source</strong><br/><br/>Tap a topic below or tell me which step failed!`
    };
  }

  function handleQuery(text) {
    const clean = text.trim();
    if (!clean) return;
    addMsg(clean.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c])), "user");
    const res = replyFor(clean);
    setTimeout(() => addMsg(res.html, "bot", res.cmd), 160);
  }

  addMsg(
    `Need help setting up ZoomIn? Pick a quick topic below or type what's happening.`,
    "bot"
  );

  fab.addEventListener("click", () => {
    const opening = !panel.classList.contains("open");
    panel.classList.toggle("open");
    if (opening) input.focus();
  });

  panel.querySelector("#zhClose").addEventListener("click", () => {
    panel.classList.remove("open");
  });

  panel.querySelectorAll(".zh-chip").forEach((chip) => {
    chip.addEventListener("click", () => handleQuery(chip.dataset.q));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    handleQuery(input.value);
    input.value = "";
  });
})();
