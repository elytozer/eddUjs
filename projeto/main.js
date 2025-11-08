import { Ball } from './ball.js';
import { Team } from './team.js';
import { random } from './utils.js';

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const width = (canvas.width = window.innerWidth);
const height = (canvas.height = window.innerHeight);

const balls = []; 

let score_red = 0;
let score_blue = 0;
let game_over = false; //parar o jogo
//seleciona os elementos HTML do placar (do index.html)
const scoreDisplay = document.getElementById("score-display");
const goalMessage = document.getElementById("goal-message");

let team_red = new Team(0, 30, 100, "red");
team_red.updateCanvasHeight(height);
team_red.balls_count = 10;
team_red.velocity = 7;

let team_blue = new Team(width - 30, 30, 100, "blue");
team_blue.updateCanvasHeight(height);
team_blue.balls_count = 10;
team_blue.velocity = 7;

//conectar botões de altura
const inputHRed = document.getElementById("h-red");
const btnHRed = document.getElementById("btn-h-red");
const inputHBlue = document.getElementById("h-blue");
const btnHBlue = document.getElementById("btn-h-blue");

btnHRed.addEventListener('click', () => {
  const newHeight = parseInt(inputHRed.value); 
  if (newHeight > 0) {
    team_red.setHeight(newHeight);
  }
});

btnHBlue.addEventListener('click', () => {
  const newHeight = parseInt(inputHBlue.value); 
  if (newHeight > 0) {
    team_blue.setHeight(newHeight);
  }
});

//lógica da Tarefa 2: Conectar formulários e botão START
const inputCountRed = document.getElementById("count-red");
const inputVelRed = document.getElementById("vel-red");
const inputCountBlue = document.getElementById("count-blue");
const inputVelBlue = document.getElementById("vel-blue");
const btnStartGame = document.getElementById("btn-start-game");

btnStartGame.addEventListener('click', () => {
  team_red.balls_count = parseInt(inputCountRed.value);
  team_red.velocity = parseInt(inputVelRed.value);
  team_blue.balls_count = parseInt(inputCountBlue.value);
  team_blue.velocity = parseInt(inputVelBlue.value);

  //reseta o placar e o estado de jogo
  score_red = 0;
  score_blue = 0;
  game_over = false;
  updateScoreboard(); //chama a nova função (definida abaixo)
  goalMessage.textContent = "";

  start();
  loop();
});

//lógica da Tarefa 5: Botão Reset
const btnReset = document.getElementById("btn-reset");

btnReset.addEventListener('click', () => {
  location.reload();
});

//inicia ou reinicia o jogo, criando as bolas
function start(){
  while (balls.length > 0) {
    balls.pop();
  }

  const red_vel_max = team_red.velocity;
  for (let i = 0; i < team_red.balls_count; i++) {
    const size = random(10, 20);
    const ball_red = new Ball(
      random(0 + size, width - size),
      random(0 + size, height - size),
      random(1, red_vel_max),
      random(-red_vel_max, red_vel_max),
      "red",
      size
    );
    balls.push(ball_red);
  }

  const blue_vel_max = team_blue.velocity;
  for (let i = 0; i < team_blue.balls_count; i++)  {
    const size = random(10, 20);
    const ball_blue = new Ball(
      random(0 + size, width - size),
      random(0 + size, height - size),
      random(-blue_vel_max, -1),
      random(-blue_vel_max, blue_vel_max),
      "blue",
      size
    );
    balls.push(ball_blue);
  }
}

//atualiza o placar no HTML
function updateScoreboard() {
  scoreDisplay.textContent = `Red: ${score_red} - Blue: ${score_blue}`;
}

//para o jogo e mostra o vencedor
function handleWin(winner) {
  game_over = true;
  goalMessage.textContent = `${winner.toUpperCase()} WINS! Clique em Reset.`;
}
//loop principal da animação(game loop)
function loop() {
  //para o jogo se alguém ganhou
  if (game_over) {
    return;
  }

  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  ctx.fillRect(0, 0, width, height);

  team_red.draw(ctx);
  team_blue.draw(ctx);

  //itera de trás para frente para, pode remover bolas com .splice()
  for (let i = balls.length - 1; i >= 0; i--) {
    const ball = balls[i];
    ball.draw(ctx);
    
    //passa as traves para o update checar o gol
    const goal = ball.update(width, height, team_red, team_blue);

    //se a função update() retornou um gol avisa o quem fez o gol
    if (goal) {
      if (goal === 'red_goal') {
        score_red++;
        goalMessage.textContent = "GOL DO TIME VERMELHO!";
      } else if (goal === 'blue_goal') {
        score_blue++;
        goalMessage.textContent = "GOL DO TIME AZUL!";
      }
      
      updateScoreboard(); //atualiza o placar
      balls.splice(i, 1); //remove a bola que marcou

      //limpa a mensagem de gol depois de 2 segundos
      setTimeout(() => { 
        if (!game_over) goalMessage.textContent = ""; 
      }, 2000);

      //checa se alguém atingiu 10 gols
      if (score_red >= 10) {
        handleWin('red');
      } else if (score_blue >= 10) {
        handleWin('blue');
      }
    }
  }

  //continua o loop apenas se o jogo não acabou
  if (!game_over) {
    requestAnimationFrame(loop);
  }
}