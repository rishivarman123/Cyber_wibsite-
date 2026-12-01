const $=id=>document.getElementById(id);
const source=[
"#########################",
"#P....C.....#.....C.....#",
"#.####.###..#.###.#####..#",
"#....#...#..#...#.....#..#",
"###..#H..#..###.#####.#..#",
"#....#...#......#.....#..#",
"#.######.####...#.###.#..#",
"#......C....#...#...#....#",
"#.#########.#.#####.####.#",
"#.....X.....#.....H......#",
"#.###.#######.##########.#",
"#...#.....C...E..........#",
"###.#####.########.###...#",
"#...............X.....T.#",
"#########################"];
let map,player,enemy,score,lives,ended,pending;
const board=$("board"),dlg=$("challenge"),result=$("result");
const quiz=[
["Which is the safest password?",["12345678","yourname2026","T!ger#Cloud82"],2,"A long, unique password with mixed characters is stronger."],
["What does a firewall help do?",["Filter network traffic","Charge a laptop","Increase screen brightness"],0,"A firewall filters network traffic using security rules."],
["You receive an unexpected link asking for your password. What should you do?",["Click quickly","Share your password","Do not click; verify the sender"],2,"Unexpected credential requests may be phishing."],
["Which action adds protection to an account?",["Reuse one password everywhere","Enable multi-factor authentication","Turn off updates"],1,"Multi-factor authentication adds another verification step."]
];
function reset(){map=source.map(x=>x.split(""));player={r:1,c:1};enemy={r:11,c:13};score=0;lives=3;ended=false;pending=null;draw();msg("MISSION READY. Recover the city core. Use WASD or arrow keys.");}
function draw(){board.innerHTML="";for(let r=0;r<15;r++)for(let c=0;c<25;c++){let x=document.createElement("div"),v=map[r][c];x.className="cell";if(r===player.r&&c===player.c){x.classList.add("player");x.textContent="P";}else if(r===enemy.r&&c===enemy.c){x.classList.add("enemy");x.textContent="E";}else{let cls={"#":"wall","C":"coin","X":"trap","H":"terminal","T":"treasure"};x.classList.add(cls[v]||"empty");x.textContent={"C":"◆","X":"!","H":"⌘","T":"★"}[v]||"";}board.appendChild(x);}stats();}
function stats(){ $("score").textContent=String(score).padStart(4,"0");$("lives").textContent=[0,1,2].map(i=>i<lives?"♥":"♡").join(" ");$("security").textContent=lives===3?"HIGH":lives===2?"ELEVATED":"CRITICAL";let all=source.join("").match(/[CXH]/g).length,remain=map.flat().filter(v=>"CXH".includes(v)).length,p=Math.round((1-remain/all)*100);$("pct").textContent=p+"%";$("bar").style.width=p+"%";}
function msg(t){$("message").textContent=t;}
function move(d){if(ended||dlg.open||result.open)return;let [dr,dc]=({up:[-1,0],down:[1,0],left:[0,-1],right:[0,1]})[d],r=player.r+dr,c=player.c+dc,v=map[r]?.[c];if(v===undefined||v==="#"){msg("FIREWALL WALL DETECTED — route blocked.");return;}if(r===enemy.r&&c===enemy.c){lose("The sentinel caught you!");return;}if(v==="T"){player={r,c};draw();finish(true);return;}if(v==="X"||v==="H"){pending={r,c,v};challenge(v);return;}player={r,c};if(v==="C"){score+=10;map[r][c]=".";msg("DATA CHIP SECURED · +10 POINTS");}else msg("Route clear. Keep moving, agent.");enemyMove();draw();}
function challenge(v){let q=quiz[Math.floor(Math.random()*quiz.length)];$("challengeTitle").textContent=v==="X"?"CYBER TRAP DETECTED":"FIREWALL TERMINAL";$("question").textContent=q[0];$("feedback").textContent="";let box=$("answers");box.innerHTML="";q[1].forEach((a,i)=>{let b=document.createElement("button");b.textContent=(i+1)+". "+a;b.onclick=()=>{if(i===q[2]){$("feedback").textContent="ACCESS GRANTED · "+q[3];$("feedback").style.color="#65e6aa";map[pending.r][pending.c]=".";player={r:pending.r,c:pending.c};score+=v==="X"?20:25;setTimeout(()=>{dlg.close();pending=null;enemyMove();draw();msg(v==="X"?"TRAP DISABLED · +20 POINTS":"FIREWALL BYPASSED · +25 POINTS");},700);}else{$("feedback").textContent="ACCESS DENIED · "+q[3];$("feedback").style.color="#ff7187";setTimeout(()=>{dlg.close();pending=null;lose("Security challenge failed.");},850);}};box.appendChild(b);});dlg.showModal();}
function enemyMove(){let dirs=[[0,1],[0,-1],[1,0],[-1,0]].sort(()=>Math.random()-.5);for(let [dr,dc] of dirs){let r=enemy.r+dr,c=enemy.c+dc;if(r===player.r&&c===player.c){lose("The sentinel intercepted you!");return;}if(map[r]?.[c]==="."){enemy={r,c};return;}}}
function lose(reason){lives--;if(lives<=0){draw();finish(false);return;}player={r:1,c:1};enemy={r:11,c:13};draw();msg(reason+" One life lost. Returned to safe zone.");}
function finish(won){ended=true;if(won)score+=lives*50;draw();$("resultTitle").textContent=won?"CITY CORE RECOVERED":"MISSION FAILED";$("resultText").textContent=won?`Excellent work, agent. Final score: ${score}. Remaining lives bonus included.`:`The city core remains locked. Final score: ${score}. Regroup and try again.`;result.showModal();}
document.addEventListener("keydown",e=>{let k={ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down",ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right"}[e.key];if(k){e.preventDefault();move(k);}});
document.querySelectorAll("[data-dir]").forEach(b=>b.addEventListener("click",()=>move(b.dataset.dir)));
$("enter").onclick=()=>$("mission").scrollIntoView({behavior:"smooth"});
$("restart").onclick=()=>{if(dlg.open)dlg.close();if(result.open)result.close();reset();};
$("again").onclick=()=>{result.close();reset();};
reset();

const firewallLevels = [
{
 title: "LEVEL 1: NETWORK SETUP",
 question: "Where should a company firewall be placed?",
 options: [
  "Between internet and company network",
  "Inside the keyboard",
  "Between monitor and CPU"
 ],
 answer: 0,
 explain: "Correct! A perimeter firewall controls traffic entering and leaving the company network."
},
{
 title: "LEVEL 2: FIREWALL INSTALLATION",
 question: "Which interface connects to the internet?",
 options: [
  "LAN",
  "WAN",
  "USB"
 ],
 answer: 1,
 explain: "Correct! WAN is the external network interface."
},
{
 title: "LEVEL 3: FIREWALL RULES",
 question: "Which port is commonly used for HTTPS?",
 options: [
  "Port 21",
  "Port 22",
  "Port 443"
 ],
 answer: 2,
 explain: "Correct! HTTPS commonly uses TCP port 443."
},
{
 title: "LEVEL 4: ATTACK DETECTION",
 question: "You detect an unauthorized connection attempt. What should you do?",
 options: [
  "Allow all traffic",
  "Inspect logs and apply an appropriate blocking rule",
  "Disable the firewall"
 ],
 answer: 1,
 explain: "Correct! Investigate the traffic and apply a controlled security rule."
},
{
 title: "LEVEL 5: FINAL SECURITY TEST",
 question: "Which approach provides better network security?",
 options: [
  "Allow every connection",
  "Use default passwords",
  "Apply least privilege and deny unauthorized traffic"
 ],
 answer: 2,
 explain: "Excellent! Least privilege reduces unnecessary network access."
}
];

let fwCurrent = 0;
let fwScore = 0;
let fwAnswered = false;

function fwLoadLevel() {
 const level = firewallLevels[fwCurrent];

 document.getElementById("fw-level").textContent = level.title;
 document.getElementById("fw-question").textContent = level.question;
 document.getElementById("fw-progress").textContent =
  `${fwCurrent + 1}/5`;

 document.getElementById("fw-score").textContent = fwScore;
 document.getElementById("fw-feedback").textContent =
  "Select the correct configuration.";

 const options = document.getElementById("fw-options");
 options.innerHTML = "";
 fwAnswered = false;

 level.options.forEach((option, index) => {
  const button = document.createElement("button");
  button.textContent = option;

  button.addEventListener("click", () => {
   if (fwAnswered) return;

   fwAnswered = true;

   const feedback = document.getElementById("fw-feedback");

   if (index === level.answer) {
    fwScore += 100;
    feedback.textContent = "✓ CORRECT! +100 POINTS. " + level.explain;
    feedback.style.color = "#65e6aa";
   } else {
    feedback.textContent = "✗ Incorrect. " + level.explain;
    feedback.style.color = "#ff6078";
   }

   document.getElementById("fw-score").textContent = fwScore;

   Array.from(options.children).forEach((btn, i) => {
    btn.disabled = true;
    if (i === level.answer) {
     btn.style.borderColor = "#65e6aa";
    }
   });
  });

  options.appendChild(button);
 });
}

document.getElementById("fw-next").addEventListener("click", () => {
 if (!fwAnswered) {
  document.getElementById("fw-feedback").textContent =
   "Complete the current challenge first!";
  return;
 }

 if (fwCurrent === firewallLevels.length - 1) {
  document.getElementById("fw-level").textContent =
   "COMPANY NETWORK SECURED!";
  document.getElementById("fw-question").textContent =
   "Simulation completed. Final score: " + fwScore + "/500";
  document.getElementById("fw-options").innerHTML = "";
  document.getElementById("fw-feedback").textContent =
   "Congratulations, Cyber Defender!";
  document.getElementById("fw-next").disabled = true;
  return;
 }

 fwCurrent++;
 fwLoadLevel();
});

document.getElementById("fw-restart").addEventListener("click", () => {
 fwCurrent = 0;
 fwScore = 0;
 document.getElementById("fw-next").disabled = false;
 fwLoadLevel();
});

fwLoadLevel();


/* CYBER_HUNTER ARCADE */

// GAME 1: CODE BREAKER

let cbSecret = "";
let cbAttempts = 8;

function cbNewGame() {
  cbSecret = "";
  while (cbSecret.length < 3) {
    let digit = Math.floor(Math.random() * 10).toString();
    if (!cbSecret.includes(digit)) cbSecret += digit;
  }

  cbAttempts = 8;
  document.getElementById("cb-input").value = "";
  document.getElementById("cb-info").textContent =
    "You have 8 attempts.";
}

document.getElementById("cb-check").onclick = function() {
  let guess = document.getElementById("cb-input").value;
  let info = document.getElementById("cb-info");

  if (!/^\d{3}$/.test(guess) ||
      new Set(guess).size !== 3) {
    info.textContent = "Enter 3 different digits!";
    return;
  }

  if (cbAttempts <= 0) return;

  cbAttempts--;

  let correct = 0;
  let misplaced = 0;

  for (let i = 0; i < 3; i++) {
    if (guess[i] === cbSecret[i]) correct++;
    else if (cbSecret.includes(guess[i])) misplaced++;
  }

  if (correct === 3) {
    info.textContent = "SYSTEM CRACKED! YOU WIN! 🎉";
    cbAttempts = 0;
  } else if (cbAttempts === 0) {
    info.textContent = "LOCKED! Secret was " + cbSecret;
  } else {
    info.textContent =
      "Correct position: " + correct +
      " | Wrong position: " + misplaced +
      " | Attempts left: " + cbAttempts;
  }
};

document.getElementById("cb-reset").onclick = cbNewGame;
cbNewGame();


// GAME 2: MEMORY HACKER

const memorySymbols = ["🕷️","🦇","💻","🔐",
                       "⚡","👾","🛡️","💎"];

let memoryCards = [];
let memoryOpen = [];
let memoryMatched = [];
let memoryMoves = 0;
let memoryLocked = false;

function memoryNewGame() {
  memoryCards = [...memorySymbols, ...memorySymbols]
    .sort(() => Math.random() - 0.5);

  memoryOpen = [];
  memoryMatched = [];
  memoryMoves = 0;
  memoryLocked = false;

  document.getElementById("memory-info").textContent =
    "Moves: 0";

  memoryDraw();
}

function memoryDraw() {
  const board = document.getElementById("memory-board");
  board.innerHTML = "";

  memoryCards.forEach((symbol, i) => {
    const button = document.createElement("button");
    button.className = "memory-tile";

    const visible =
      memoryOpen.includes(i) || memoryMatched.includes(i);

    button.textContent = visible ? symbol : "?";

    if (memoryMatched.includes(i)) {
      button.classList.add("matched");
    }

    button.onclick = () => memoryFlip(i);
    button.disabled = visible || memoryLocked;

    board.appendChild(button);
  });
}

function memoryFlip(i) {
  if (memoryLocked ||
      memoryOpen.includes(i) ||
      memoryMatched.includes(i)) return;

  memoryOpen.push(i);

  if (memoryOpen.length === 2) {
    memoryMoves++;

    const info = document.getElementById("memory-info");

    if (memoryCards[memoryOpen[0]] ===
        memoryCards[memoryOpen[1]]) {

      memoryMatched.push(...memoryOpen);
      memoryOpen = [];

      if (memoryMatched.length === 16) {
        info.textContent =
          "SYSTEM UNLOCKED! Moves: " + memoryMoves + " 🏆";
      } else {
        info.textContent = "Matched! Moves: " + memoryMoves;
      }

      memoryDraw();
      return;
    }

    memoryLocked = true;
    memoryDraw();

    setTimeout(() => {
      memoryOpen = [];
      memoryLocked = false;
      memoryDraw();
      info.textContent = "Moves: " + memoryMoves;
    }, 800);

    return;
  }

  memoryDraw();
}

document.getElementById("memory-reset").onclick =
  memoryNewGame;

memoryNewGame();


// GAME 3: CYBER REFLEX

let reflexScore = 0;
let reflexTime = 20;
let reflexActive = false;
let reflexTimer = null;
let reflexTimeout = null;

const reflexArea = document.getElementById("reflex-area");
const reflexTarget = document.getElementById("reflex-target");

function reflexMoveTarget() {
  const maxX = Math.max(0, reflexArea.clientWidth - 45);
  const maxY = Math.max(0, reflexArea.clientHeight - 45);

  reflexTarget.style.left =
    Math.floor(Math.random() * (maxX + 1)) + "px";

  reflexTarget.style.top =
    Math.floor(Math.random() * (maxY + 1)) + "px";
}

function reflexStart() {
  clearInterval(reflexTimer);
  clearTimeout(reflexTimeout);

  reflexScore = 0;
  reflexTime = 20;
  reflexActive = true;

  document.getElementById("reflex-start").style.display =
    "none";

  reflexTarget.style.display = "block";
  reflexMoveTarget();

  document.getElementById("reflex-info").textContent =
    "Score: 0 | Time: 20";

  reflexTimer = setInterval(() => {
    reflexTime--;

    document.getElementById("reflex-info").textContent =
      "Score: " + reflexScore +
      " | Time: " + reflexTime;

    if (reflexTime <= 0) {
      reflexEnd();
    }
  }, 1000);
}

function reflexEnd() {
  reflexActive = false;
  clearInterval(reflexTimer);
  reflexTarget.style.display = "none";

  document.getElementById("reflex-start").style.display =
    "block";

  document.getElementById("reflex-start").textContent =
    "GAME OVER!";

  document.getElementById("reflex-info").textContent =
    "Final score: " + reflexScore + " 🏆";
}

reflexTarget.onclick = () => {
  if (!reflexActive) return;

  reflexScore++;
  reflexMoveTarget();

  document.getElementById("reflex-info").textContent =
    "Score: " + reflexScore +
    " | Time: " + reflexTime;
};

document.getElementById("reflex-start-btn").onclick =
  reflexStart;
