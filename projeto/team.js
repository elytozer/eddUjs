//representa a trave de um time
export class Team {
  /**
   * Cria uma nova trave.
   * @param {number} x - posição X da trave.
   * @param {number} w - largura (width) da trave.
   * @param {number} h - altura (height) da trave.
   * @param {string} color - cor da trave.
   */
  constructor(x, w, h, color) {
    this.name = color
    this.x = x
    this.w = w
    this.h = h
    this.color = color
    this.y = 0; 
    this.canvasHeight = 0;
  }

  /**
   * armazena a altura do canvas para calcular a posição Y.
   * @param {number} canvasHeight - a altura total do canvas.
   */
  updateCanvasHeight(canvasHeight) {
    this.canvasHeight = canvasHeight;
  }

  /**
   * Desenha a trave no canvas.
   * @param {CanvasRenderingContext2D} ctx - O contexto 2D do canvas.
   */
  draw(ctx) {
    //recalcula 'y' para centralizar a trave verticalmente
    this.y = (this.canvasHeight / 2) - (this.h / 2);
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.w, this.h);
  }
  
  /**
   * define uma nova altura para a trave.
   * @param {number} newHeight - a nova altura (h) da trave.
   */
  setHeight(newHeight) {
    this.h = newHeight;
  }
}