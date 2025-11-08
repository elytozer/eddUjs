/**
 * Representa uma bola no jogo.
 */
export class Ball {
  /**
   * Cria uma nova bola.
   * @param {number} x - posição inicial X.
   * @param {number} y - posição inicial Y.
   * @param {number} velX - velocidade inicial no eixo X.
   * @param {number} velY - velocidade inicial no eixo Y.
   * @param {string} color - a cor da bola (ex: "red", "blue").
   * @param {number} size - o raio (tamanho) da bola.
   */
  constructor(x, y, velX, velY, color, size) {
    this.x = x;
    this.y = y;
    this.velX = velX;
    this.velY = velY;
    this.color = color;
    this.size = size;
  }

  /**
   * desenha a bola no canvas
   * @param {CanvasRenderingContext2D} ctx - O contexto 2D do canvas
   */
  draw(ctx) {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    ctx.fill();
  }

  /**
   * Atualiza a posição da bola e detecta colisões com paredes e gols
   * @param {number} width - a largura do canvas
   * @param {number} height - a altura do canvas
   * @param {Team} goal1 - a trave do time vermelho
   * @param {Team} goal2 - a trave do time azul
   * @returns {string|null} 'blue_goal', 'red_goal', ou null
   */
  update(width, height, goal1, goal2) {
    //Checagem de Gol eixo X
    
    //bateu na parede esquerda (X=0)
    if (this.x - this.size <= 0) {
      //é uma bola azul (que pode marcar)?
      if (this.color !== goal1.color) { //goal1.color é 'red'
        //está na altura da trave?
        if (this.y > goal1.y && this.y < goal1.y + goal1.h) {
          return 'blue_goal'; //gol do azul
        }
      }
      //se não foi gol, quica na parede
      this.velX = Math.abs(this.velX);
    }

    //bateu na parede direita (X=width)
    if (this.x + this.size >= width) {
      //é uma bola vermelha (que pode marcar)?
      if (this.color !== goal2.color) { //goal2.color é 'blue'
        //está na altura da trave?
        if (this.y > goal2.y && this.y < goal2.y + goal2.h) {
          return 'red_goal'; //gol do vermelho
        }
      }
      //se não foi gol quica na parede
      this.velX = -Math.abs(this.velX);
    }

    //checagem do eixo Y
    if (this.y + this.size >= height) {
      this.velY = -Math.abs(this.velY);
    }

    if (this.y - this.size <= 0) {
      this.velY = Math.abs(this.velY);
    }

    this.x += this.velX;
    this.y += this.velY;
    
    return null; //nenhum gol neste frame
  }
}