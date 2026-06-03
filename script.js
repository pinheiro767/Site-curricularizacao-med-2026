const semanas = [
  ["Gamificação e missão", "Escolha do game", "Apresentar caça-palavras, bolhas, cruzadinha, sudoku e bingo. Cada grupo escolhe o jogo e o tema neuroanatômico."],
  ["Tabela neuroanatômica", "Banco de conteúdo", "Criar tabela com termo, dica, explicação simples e aplicação clínica ou cotidiana para idosos."],
  ["Engenharia de prompts", "Prompt-mestre", "Aprender a pedir ao ChatGPT um game acessível, científico e com linguagem adequada à UNATI."],
  ["Canva e assets", "Identidade visual", "Criar logo, ícones, fundos, botões, cartelas e imagens com bordas macias e alto contraste."],
  ["Protótipo do jogo", "Primeira versão", "Gerar index.html, style.css e script.js. Rodar no navegador e alterar textos, perguntas e respostas."],
  ["Interatividade", "Pontuação e feedback", "Adicionar acertos, erros, sons opcionais, tela final, reiniciar e explicações educativas."],
  ["Acessibilidade", "Versão UNATI", "Ajustar fonte grande, botões grandes, contraste, instruções claras e retirar tempo obrigatório."],
  ["GitHub", "Projeto publicado", "Criar repositório, organizar arquivos, escrever README e publicar no GitHub Pages."],
  ["PWA", "App instalável", "Adicionar manifest.json, sw.js, ícones, cache e botão de instalação."],
  ["Mostra final", "Aplicação extensionista", "Testar com idosos, coletar impressões, apresentar o jogo e entregar relatório individual."]
];

const timeline = document.getElementById("timeline");
semanas.forEach((s, i) => {
  const card = document.createElement("article");
  card.className = "week-card";
  card.innerHTML = `
    <div class="week-number">${i + 1}</div>
    <div><h3>Semana ${i + 1} — ${s[0]}</h3><p>${s[2]}</p></div>
    <div class="unlock">🔓 ${s[1]}</div>`;
  timeline.appendChild(card);
});

document.getElementById("copyPrompt").onclick = async () => {
  await navigator.clipboard.writeText(document.getElementById("promptText").innerText);
  const b = document.getElementById("copyPrompt");
  b.innerText = "Copiado!";
  setTimeout(() => b.innerText = "Copiar prompt", 1600);
};

const chatbot = document.getElementById("chatbot");
document.getElementById("chatToggle").onclick = () => chatbot.classList.toggle("hidden-chat");
document.getElementById("closeChat").onclick = () => chatbot.classList.add("hidden-chat");

const respostas = [
  {
    keys:["game","nervos","cranianos"],
    text:"Para nervos cranianos, eu sugiro caça-palavras ou palavras cruzadas. Use colunas: nervo, função, dica simples e exemplo clínico."
  },
  {
    keys:["curricularização","extensão","extensao"],
    text:"Curricularização aqui significa que o conteúdo da Medicina vira ação real com a comunidade: o aluno cria, aplica, testa e reflete sobre um produto educativo."
  },
  {
    keys:["semana","postar","novidade"],
    text:"Toda semana publique: objetivo do encontro, material de apoio, tarefa do grupo, arquivo-modelo e novidade desbloqueada para o próximo encontro."
  },
  {
    keys:["github","subir","publicar"],
    text:"No GitHub: crie repositório, envie index.html, style.css, script.js, manifest.json e sw.js. Depois ative Settings > Pages > Deploy from branch."
  },
  {
    keys:["pwa","instalar","manifest"],
    text:"Para PWA, você precisa de manifest.json, sw.js, ícones e HTTPS. No GitHub Pages já funciona com HTTPS."
  }
];

function addMsg(text, type){
  const div = document.createElement("div");
  div.className = `${type} msg`;
  div.textContent = text;
  document.getElementById("chatMessages").appendChild(div);
  div.scrollIntoView({behavior:"smooth"});
}

function answer(q){
  addMsg(q, "user");
  const lower = q.toLowerCase();
  const found = respostas.find(r => r.keys.some(k => lower.includes(k)));
  addMsg(found ? found.text : "Dica: transforme sempre o conteúdo em tabela antes de pedir o jogo ao ChatGPT. Isso melhora muito o resultado.", "bot");
}

document.querySelectorAll(".quick-questions button").forEach(btn => {
  btn.onclick = () => answer(btn.dataset.q);
});

document.getElementById("chatForm").onsubmit = e => {
  e.preventDefault();
  const input = document.getElementById("chatInput");
  if(input.value.trim()) answer(input.value.trim());
  input.value = "";
};

let deferredPrompt;
const installBtn = document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove("hidden");
});
installBtn.onclick = async () => {
  if(!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.classList.add("hidden");
};
if("serviceWorker" in navigator){ navigator.serviceWorker.register("sw.js"); }
