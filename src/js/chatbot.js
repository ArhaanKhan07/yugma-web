/**
 * YUGMA 2027 / MEDHADRISHTI 3.0 — Drishti Assistant
 * Adapted from Medhadrishti-3.0 reference with voice input, read-aloud TTS,
 * quick chips, and complete YUGMA 2027 + Medhadrishti 3.0 knowledge.
 */

import { EVENT_CONFIG } from "./config.js";
import { TEAM_CATEGORIES } from "./data.js";

function initDrishtiBot() {
  const root = document.createElement("div");
  root.className = "yugma-cb";
  root.innerHTML = `
    <div class="yugma-cpanel" id="yugmaCp" role="dialog" aria-label="Drishti, the YUGMA Medhadrishti assistant">
      <div class="yugma-ch">
        <b>Drishti · YUGMA AI</b>
        <span class="yugma-ch-actions">
          <button id="yugmaVo" class="yugma-ch-icon" type="button" aria-pressed="false" aria-label="Read answers aloud" title="Read answers aloud" hidden>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>
            </svg>
          </button>
          <button id="yugmaCc" class="yugma-ch-close" type="button" aria-label="Close chat">×</button>
        </span>
      </div>
      <div class="yugma-cm" id="yugmaCm" aria-live="polite"></div>
      <div class="yugma-chips" id="yugmaChips"></div>
      <form class="yugma-cf" id="yugmaCfm">
        <input id="yugmaCi" placeholder="Ask about dates, T-shirts, food, team..." aria-label="Your question" autocomplete="off" />
        <button class="yugma-mic" id="yugmaMic" type="button" aria-label="Speak your question" aria-pressed="false" hidden>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>
          </svg>
        </button>
        <button class="btn btn--primary btn--sm" id="yugmaCs" type="submit" style="padding:8px 14px;">Send</button>
      </form>
    </div>
    <button class="yugma-cbtn" id="yugmaCbtn" type="button" aria-expanded="false" aria-controls="yugmaCp">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"/>
      </svg>
      <span>Ask Drishti</span>
    </button>
  `;
  document.body.appendChild(root);

  const $ = (id) => document.getElementById(id);
  const box = $("yugmaCm");
  const webTeam = (TEAM_CATEGORIES.find((c) => c.id === "webdev")?.members || [])
    .map((m) => m.name)
    .join(", ");

  const RULES = [
    [/^(hi|hello|hey|hai|namaste|namaskara)\b/, "Hi! I’m Drishti, the YUGMA 2027 & Medhadrishti 3.0 assistant. Ask me about dates, tracks, T-shirts, food, registration, or the team."],
    [/cognitive|object|recogni|vision|domain|track/, "We feature Cognitive Science (AI for Medical Imaging) and Object Recognition (AI-Based Object Detection). Check the Domains section for detailed track guides and project ideas."],
    [/theme|sdg|goal|categor/, "The theme is the 17 UN Sustainable Development Goals (SDGs). Teams pick a cause linked to any goal and build a responsible AI solution."],
    [/shirt|size|merch/, "Registered participants get a unisex green jersey-material T-shirt in sizes S (36 in), M (38 in), and L (40 in). Pick your size in the T-shirt & Food section or in the Register form."],
    [/food|meal|menu|dinner|lunch|breakfast|snack|veg|eat|jain|vegan/, "Meals are included: Dinner (8:00 pm) and Midnight snacks on Jul 24, plus Breakfast (7:30 am) and Lunch (2:00 pm) on Jul 25. Veg, Non-veg, Vegan, and Jain options are available."],
    [/regist|sign|join|apply|usn/, "Register your 4-student team in the Register section (#register). One person registers for the whole team with USN, T-shirt size, food preference, and track."],
    [/when|date|time|schedule|start|begin|live/, "Proposed dates are July 24–25, 2027 (Check-in at 9:00 am, Hacking at 11:00 am on Jul 24; Code freeze at 11:00 am and Prizes at 3:30 pm on Jul 25). Official dates remain subject to JNNCE confirmation."],
    [/where|venue|location|place|jnnce|shivamogga/, `Venue: ${EVENT_CONFIG.brand.institution}, ${EVENT_CONFIG.brand.campusAddress} (ISE Block, Seminar Hall and Labs).`],
    [/prize|win|reward|money|cash|award/, "Official 2027 Prize Pool & Winners are marked TBA until announced. Every participant receives a digital certificate, all-night mentoring, and top teams get internship interview opportunities."],
    [/team size|how many|member|group/, "Each team has 4 students (aged 18+) and members can be from any department."],
    [/pay|fee|cost|free/, "Entry, meals, and the event T-shirt are free for registered student participants."],
    [/bring|laptop|carry|wifi/, "Bring your college ID card, laptop, charger, and an extension cord if you have one. Wi-Fi and power are provided in all labs."],
    [/web|developer|arhaan|amrutha|deeksha|charan|chethana|charanya|ganavi|bhoomika/, `The Website Design & Development Team: ${webTeam} (Dept. of ISE, JNNCE).`],
    [/contact|email|mail|help|coordinator|faculty|patron|chair/, `Email ${EVENT_CONFIG.contact.email}, or visit the Team section (#team) for Patrons, Program Chairs, and Student Organizers.`],
  ];

  function getReply(q) {
    const lower = q.toLowerCase().trim();
    for (const [pattern, reply] of RULES) {
      if (pattern.test(lower)) return reply;
    }
    return `I’m not sure about that. Please email ${EVENT_CONFIG.contact.email} or check the FAQ & Team sections for details.`;
  }

  function addMsg(text, who) {
    const div = document.createElement("div");
    div.className = "yugma-bb " + who;
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
    return div;
  }

  function setOpen(open) {
    $("yugmaCp").classList.toggle("on", open);
    $("yugmaCbtn").setAttribute("aria-expanded", String(open));
    if (open) $("yugmaCi").focus();
  }

  addMsg("Hi! I’m Drishti, the YUGMA 2027 assistant. Ask me about dates, T-shirts, food, registration, or tracks.", "bot");

  ["When is it?", "T-shirt sizes", "What food is served?", "How do I register?"].forEach((label) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = label;
    btn.addEventListener("click", () => handleAsk(label));
    $("yugmaChips").appendChild(btn);
  });

  $("yugmaCbtn").addEventListener("click", () => setOpen(!$("yugmaCp").classList.contains("on")));
  $("yugmaCc").addEventListener("click", () => {
    setOpen(false);
    $("yugmaCbtn").focus();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  let speakEnabled = false;
  let voiceTrigger = false;
  const TTS = "speechSynthesis" in window;
  const voBtn = $("yugmaVo");
  const micBtn = $("yugmaMic");

  function speak(text) {
    const go = speakEnabled || voiceTrigger;
    voiceTrigger = false;
    if (!TTS || !go) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-IN";
    speechSynthesis.speak(u);
  }

  if (TTS && voBtn) {
    voBtn.hidden = false;
    voBtn.addEventListener("click", () => {
      speakEnabled = !speakEnabled;
      voBtn.setAttribute("aria-pressed", String(speakEnabled));
      if (!speakEnabled) speechSynthesis.cancel();
    });
    $("yugmaCc").addEventListener("click", () => speechSynthesis.cancel());
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR && micBtn) {
    const rec = new SR();
    let transcript = "";
    rec.lang = "en-IN";
    rec.interimResults = true;
    micBtn.hidden = false;

    rec.onresult = (e) => {
      let s = "";
      for (let i = 0; i < e.results.length; i++) s += e.results[i][0].transcript;
      transcript = s;
      $("yugmaCi").value = s;
    };
    rec.onstart = () => {
      micBtn.classList.add("on");
      micBtn.setAttribute("aria-pressed", "true");
    };
    rec.onend = () => {
      micBtn.classList.remove("on");
      micBtn.setAttribute("aria-pressed", "false");
      const q = transcript.trim();
      transcript = "";
      if (q) {
        voiceTrigger = true;
        handleAsk(q);
      }
    };
    rec.onerror = () => {
      micBtn.hidden = true;
    };

    micBtn.addEventListener("click", () => {
      if (TTS) speechSynthesis.cancel();
      if (micBtn.classList.contains("on")) rec.stop();
      else {
        $("yugmaCi").value = "";
        try {
          rec.start();
        } catch {}
      }
    });
  }

  function handleAsk(q) {
    const trimmed = q.trim();
    if (!trimmed) return;
    $("yugmaChips").style.display = "none";
    $("yugmaCi").value = "";
    addMsg(trimmed, "me");
    const ans = getReply(trimmed);
    setTimeout(() => {
      addMsg(ans, "bot");
      speak(ans);
    }, 180);
  }

  $("yugmaCfm").addEventListener("submit", (e) => {
    e.preventDefault();
    handleAsk($("yugmaCi").value);
  });
}

initDrishtiBot();
