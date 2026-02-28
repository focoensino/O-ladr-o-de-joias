var ladrao,diamante,lazer1,lazer2,paredes
var estadoJogos

function setup() {
  createCanvas(400, 400);
  montarJogo()
  estadoJogo='parado'


}

function draw() {
  background(0);
  
drawSprites()
 
  if(estadoJogo =='parado'){
    
    textSize(20)
    fill('white')
    text('pressione ESPAÇO para iniciar',60,180)
    
   if(keyDown('SPACE')){
     lazer1.velocityY = 5
     lazer2.velocityY = -5
     estadoJogo = 'play'
    
   }
  }
  if(estadoJogo=='play'){
    
    lazer1.bounceOff(paredes)
    lazer2.bounceOff(paredes)
    
    if(keyDown('left')){
      
      ladrao.x = ladrao.x - 4
    }else if(keyDown('right')){
      
      ladrao.x = ladrao.x + 4
    }else if (keyDown('up')){
      
      ladrao.y = ladrao.y -4
      
    }else if (keyDown('down')){
      
      
      ladrao.y = ladrao.y + 4
    }
    
    ladrao.collide(paredes)
    
  if(
    
    ladrao.isTouching(lazer1)||
    ladrao.isTouching(lazer2)
    
  ){
    
    estadoJogo = 'gameOver'
    
  }
    
    if(ladrao.isTouching(diamante)){
      
      estadoJogo = 'winner'
      
    } 
}


  if(estadoJogo=='gameOver'){
    
    fimDeJogo()
    fill('white')
    textSize(30)
    text('O ladrão foi capturado',50,200)
    textSize(15)
    text('pressione R para Reiniciar',100,250)
    
    if(keyDown('r')){
      estadoJogo= 'parado'
      montarJogo()
    }
    
  }
  
  if(estadoJogo=='winner'){
    
    fimDeJogo()
    textSize(30)
    fill('white')
    text('o diamante foi Roubado',50,200)
    textSize(15)
    text('pressione R para Reiniciar', 100,250)
    
    if(keyDown('r')){
      estadoJogo= 'parado'
      montarJogo()
    
  }

}

}

function montarJogo(){
  ladrao =createSprite(200,390,20,20)
  ladrao.shapeColor = 'green'
  diamante=createSprite(360,20,20,20)
  diamante.shapeColor = 'blue'
  lazer1=createSprite(100,200,200,10)
  lazer1.shapeColor = 'red'
lazer2=createSprite(300,200,200,10)
lazer2.shapeColor = 'red'

 paredes = createEdgeSprites()
}


function fimDeJogo(){
  ladrao.remove()
  diamante.remove()
  lazer1.remove()
  lazer2.remove()
}