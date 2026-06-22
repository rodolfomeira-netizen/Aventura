let hp = 100;
let atk = 10;
let def = 5;
let gold = 0;

let story = document.getElementById("story");
let logBox = document.getElementById("logText");

function updateHUD() {
  document.getElementById("hp").innerText = hp;
  document.getElementById("atk").innerText = atk;
  document.getElementById("def").innerText = def;
  document.getElementById("gold").innerText = gold;
}

function log(text) {
  logBox.innerText += "\n" + text;
  logBox.scrollTop = logBox.scrollHeight;
}

/* ESCOLHAS PRINCIPAIS */
function choice(option) {

  if (option === 1) {
    let damage = Math.floor(Math.random() * 20);
    hp -= damage;

    story.innerText = "Você atacou o troll! Ele revida ferozmente ⚔️";
    log("Você causou dano ao troll, mas sofreu " + damage + " de dano.");

    updateHUD();

    if (hp <= 0) {
      gameOver();
      return;
    }

    setTimeout(() => {
      story.innerText = "O troll está enfraquecido... você sente a vitória chegando!";
      log("O troll está quase derrotado.");
    }, 1000);
  }

  else if (option === 2) {
    story.innerText = "Você fugiu para uma caverna escura... algo se move no fundo 🕳️";
    log("Você entrou na caverna.");

    document.querySelector(".choices").innerHTML = `
      <button onclick="final(1)">⚔️ Lutar contra o troll gigante</button>
      <button onclick="final(2)">🪨 Se esconder</button>
    `;
  }

  else if (option === 3) {
    story.innerText = "Você usa magia! Um feixe de luz atinge o troll 🔮";
    atk += 5;
    log("Sua magia aumentou seu ataque!");
    updateHUD();
  }

  else if (option === 4) {
    story.innerText = "Você se defende e recupera energia 🛡️";
    hp += 10;
    log("Você recuperou vida.");
    updateHUD();
  }
}

/* FINAL DA SEGUNDA ESCOLHA */
function final(option) {

  if (option === 1) {
    let victory = Math.random() > 0.3;

    if (victory) {
      story.innerText = "Você derrotou o troll gigante e virou uma lenda! 🏆";
      gold += 50;
      log("Vitória! Você ganhou 50 ouro.");
    } else {
      hp -= 50;
      story.innerText = "O troll era forte demais... você foi ferido 💀";
      log("Você perdeu a batalha.");
    }

    updateHUD();
  }

  else {
    story.innerText = "Você se escondeu... mas o troll te encontrou 💀";
    hp -= 30;
    log("O troll te achou escondido.");
    updateHUD();
  }

  if (hp <= 0) {
    gameOver();
    return;
  }

  document.querySelector(".choices").innerHTML = `
    <button onclick="restart()">🔄 Jogar de novo</button>
  `;
}

/* DESCANSAR */
function rest() {
  hp += 20;
  if (hp > 100) hp = 100;
  story.innerText = "Você descansou e recuperou energia 😴";
  log("Você descansou.");
  updateHUD();
}

/* EXPLORAR */
function search() {
  let found = Math.random();

  if (found > 0.5) {
    gold += 20;
    story.innerText = "Você encontrou ouro escondido! 💰";
    log("Você encontrou ouro.");
  } else {
    hp -= 10;
    story.innerText = "Você caiu em uma armadilha! 💥";
    log("Você sofreu dano na exploração.");
  }

  updateHUD();

  if (hp <= 0) gameOver();
}

/* POÇÃO */
function usePotion() {
  hp += 30;
  if (hp > 100) hp = 100;
  story.innerText = "Você usou uma poção de cura 🧪";
  log("Você usou uma poção.");
  updateHUD();
}

/* GAME OVER */
function gameOver() {
  story.innerText = "💀 Você morreu... fim da jornada.";
  document.querySelector(".choices").innerHTML = `
    <button onclick="restart()">🔄 Tentar novamente</button>
  `;
}

/* RESTART */
function restart() {
  location.reload();
}