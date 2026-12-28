const toggle=document.querySelector('.menu-toggle');const links=document.querySelector('.nav-links');if(toggle){toggle.addEventListener('click',()=>links.classList.toggle('open'))}

const result=document.querySelector('.game-result');
const choices=document.querySelectorAll('.rps-choice');
const moves=['rock','paper','scissors'];
const beats={rock:'scissors',paper:'rock',scissors:'paper'};
if(result&&choices.length){
  choices.forEach(button=>button.addEventListener('click',()=>{
    const player=button.dataset.choice;
    const computer=moves[Math.floor(Math.random()*moves.length)];
    const outcome=player===computer?'tie':beats[player]===computer?'win':'loss';
    const message=outcome==='tie'?'It’s a tie!':outcome==='win'?'You win this round!':'The arena wins this round!';
    result.textContent=`${message} You picked ${player}; the arena picked ${computer}.`;
    result.classList.toggle('loss',outcome==='loss');
    result.classList.toggle('tie',outcome==='tie');
  }));
}

const ticBoard=document.querySelector('.tic-board');
if(ticBoard){
  const cells=[...ticBoard.querySelectorAll('[data-cell]')];
  const ticResult=document.querySelector('#tic-result');
  const winningLines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  let board=Array(9).fill('');
  let gameOver=false;
  const winner=mark=>winningLines.some(line=>line.every(index=>board[index]===mark));
  const finish=()=>{
    if(winner('X')){ticResult.textContent='You win!';gameOver=true}
    else if(winner('O')){ticResult.textContent='The arena wins!';gameOver=true}
    else if(board.every(Boolean)){ticResult.textContent='It’s a tie!';gameOver=true}
    return gameOver;
  };
  const paint=()=>cells.forEach((cell,index)=>{cell.textContent=board[index];cell.disabled=gameOver||Boolean(board[index])});
  const playArena=()=>{
    const open=board.map((mark,index)=>mark?null:index).filter(index=>index!==null);
    const findWinningMove=mark=>open.find(index=>{board[index]=mark;const wins=winner(mark);board[index]='';return wins});
    const move=findWinningMove('O')??findWinningMove('X')??(board[4]===''?4:open[Math.floor(Math.random()*open.length)]);
    board[move]='O';finish();paint();
  };
  cells.forEach(cell=>cell.addEventListener('click',()=>{
    const index=Number(cell.dataset.cell);
    if(gameOver||board[index])return;
    board[index]='X';
    if(!finish())playArena();
    paint();
  }));
  document.querySelector('#tic-reset').addEventListener('click',()=>{
    board=Array(9).fill('');gameOver=false;ticResult.textContent='Your turn — you are X.';paint();
  });
}

const memoryBoard=document.querySelector('.memory-board');
if(memoryBoard){
  const symbols=['⚡','🎮','🚀','👾'];
  const memoryResult=document.querySelector('#memory-result');
  let firstCard=null;
  let locked=false;
  let moves=0;
  const shuffle=items=>items.sort(()=>Math.random()-.5);
  const setupMemory=()=>{
    firstCard=null;locked=false;moves=0;memoryResult.textContent='Moves: 0';
    memoryBoard.replaceChildren();
    shuffle([...symbols,...symbols]).forEach(symbol=>{
      const card=document.createElement('button');
      card.className='memory-card';card.type='button';card.textContent='?';card.dataset.symbol=symbol;
      card.setAttribute('aria-label','Hidden card');
      card.addEventListener('click',()=>{
        if(locked||card.classList.contains('matched')||card===firstCard)return;
        card.textContent=symbol;card.setAttribute('aria-label',symbol);
        if(!firstCard){firstCard=card;return}
        moves++;memoryResult.textContent=`Moves: ${moves}`;
        if(firstCard.dataset.symbol===symbol){
          firstCard.classList.add('matched');card.classList.add('matched');firstCard=null;
          if(memoryBoard.querySelectorAll('.matched').length===symbols.length*2)memoryResult.textContent=`You matched them all in ${moves} moves!`;
        }else{
          locked=true;
          const previous=firstCard;firstCard=null;
          window.setTimeout(()=>{previous.textContent='?';card.textContent='?';previous.setAttribute('aria-label','Hidden card');card.setAttribute('aria-label','Hidden card');locked=false},700);
        }
      });
      memoryBoard.append(card);
    });
  };
  document.querySelector('#memory-reset').addEventListener('click',setupMemory);
  setupMemory();
}

const reactionButton=document.querySelector('#reaction-button');
if(reactionButton){
  const reactionResult=document.querySelector('#reaction-result');
  let timer;
  let state='idle';
  let startedAt=0;
  reactionButton.addEventListener('click',()=>{
    if(state==='waiting'){
      window.clearTimeout(timer);state='idle';
      reactionButton.classList.remove('waiting');reactionButton.textContent='Start reaction test';
      reactionResult.textContent='Too soon! Start again when you’re ready.';
      return;
    }
    if(state==='go'){
      const elapsed=Math.round(performance.now()-startedAt);
      state='idle';reactionButton.classList.remove('go');reactionButton.textContent='Try again';
      reactionResult.textContent=`Your reaction time: ${elapsed} ms.`;
      return;
    }
    state='waiting';reactionButton.classList.add('waiting');reactionButton.textContent='Wait for green...';
    reactionResult.textContent='Wait for it...';
    timer=window.setTimeout(()=>{
      state='go';startedAt=performance.now();reactionButton.classList.remove('waiting');
      reactionButton.classList.add('go');reactionButton.textContent='CLICK NOW!';
      reactionResult.textContent='Go!';
    },1000+Math.random()*2000);
  });
}
