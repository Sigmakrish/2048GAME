document.addEventListener('DOMContentLoaded', () => {
  const $ = s => document.querySelector(s);
  const menu = $('#menuScreen'), help = $('#helpScreen'), quit = $('#quitScreen'), game = $('#gameScreen');
  const playBtn = $('#playBtn'), helpBack = $('#helpBackBtn');
  const gridEl = () => game.querySelector('.grid'), scoreEl = () => $('#score');
  let squares = [], score = 0;

  const show = el => el.classList.remove('hidden'), hide = el => el.classList.add('hidden');

  function createBoard(){
    const grid = gridEl();
    grid.innerHTML = '';
    squares = [];
    for(let i=0;i<16;i++){ const d = document.createElement('div'); d.innerHTML = 0; grid.appendChild(d); squares.push(d); }
    score = 0; scoreEl().textContent = score;
    generateTwo(); generateTwo();
  }

  function generateTwo(){
    if(!squares.length) return;
    let r = Math.floor(Math.random()*squares.length), t = squares[r];
    if(!t) return;
    if(t.innerHTML==0){ t.innerHTML = 2; checkLose(); } else generateTwo();
  }

  const compress = arr => { const f = arr.filter(v=>v!=0); return Array(4-f.length).fill(0).concat(f); };
  const compressL = arr => { const f = arr.filter(v=>v!=0); return f.concat(Array(4-f.length).fill(0)); };

  function moveRight(){
    for(let i=0;i<16;i+=4){
      const r = [parseInt(squares[i].innerHTML),parseInt(squares[i+1].innerHTML),parseInt(squares[i+2].innerHTML),parseInt(squares[i+3].innerHTML)];
      const nr = compress(r);
      for(let j=0;j<4;j++) squares[i+j].innerHTML = nr[j];
    }
  }
  function moveLeft(){
    for(let i=0;i<16;i+=4){
      const r = [parseInt(squares[i].innerHTML),parseInt(squares[i+1].innerHTML),parseInt(squares[i+2].innerHTML),parseInt(squares[i+3].innerHTML)];
      const nr = compressL(r);
      for(let j=0;j<4;j++) squares[i+j].innerHTML = nr[j];
    }
  }
  function sumRow(){
    for(let i=0;i<15;i++){
      if(squares[i].innerHTML==squares[i+1].innerHTML){
        const v = parseInt(squares[i].innerHTML)+parseInt(squares[i+1].innerHTML);
        squares[i].innerHTML = v; squares[i+1].innerHTML = 0;
        score += v; scoreEl().textContent = score;
      }
    }
  }

  function moveDown(){
    for(let i=0;i<4;i++){
      const c = [parseInt(squares[i].innerHTML),parseInt(squares[i+4].innerHTML),parseInt(squares[i+8].innerHTML),parseInt(squares[i+12].innerHTML)];
      const nc = compress(c);
      squares[i].innerHTML = nc[0]; squares[i+4].innerHTML = nc[1]; squares[i+8].innerHTML = nc[2]; squares[i+12].innerHTML = nc[3];
    }
  }
  function moveUp(){
    for(let i=0;i<4;i++){
      const c = [parseInt(squares[i].innerHTML),parseInt(squares[i+4].innerHTML),parseInt(squares[i+8].innerHTML),parseInt(squares[i+12].innerHTML)];
      const nc = compressL(c);
      squares[i].innerHTML = nc[0]; squares[i+4].innerHTML = nc[1]; squares[i+8].innerHTML = nc[2]; squares[i+12].innerHTML = nc[3];
    }
  }
  function sumColumn(){
    for(let i=0;i<12;i++){
      if(squares[i].innerHTML==squares[i+4].innerHTML){
        const v = parseInt(squares[i].innerHTML)+parseInt(squares[i+4].innerHTML);
        squares[i].innerHTML = v; squares[i+4].innerHTML = 0;
        score += v; scoreEl().textContent = score;
      }
    }
    checkWin();
  }

  function checkWin(){
    if(!squares.length) return;
    for(let i=0;i<16;i++){ const s = squares[i]; if(s && parseInt(s.innerHTML)===2048){ alert('Congratulations!! Refresh the page to play again.'); document.removeEventListener('keyup', control); break; } }
  }
  function checkLose(){
    if(!squares.length) return;
    let zeros=0;
    for(let i=0;i<16;i++){ const s=squares[i]; if(!s) continue; if(s.innerHTML==0) zeros++; }
    if(zeros===0){ alert('Game Over!! Refresh the page to play again.'); document.removeEventListener('keyup', control); }
  }

  function keyRight(){ moveRight(); sumRow(); moveRight(); generateTwo(); }
  function keyLeft(){ moveLeft(); sumRow(); moveLeft(); generateTwo(); }
  function keyDown(){ moveDown(); sumColumn(); moveDown(); generateTwo(); }
  function keyUp(){ moveUp(); sumColumn(); moveUp(); generateTwo(); }

  function preventScroll(e){ const keys=[37,38,39,40,87,65,83,68]; if(keys.includes(e.keyCode)) e.preventDefault(); }
  function control(e){
    if(game.classList.contains('hidden')) return;
    if(!squares.length) return;
    const k=e.keyCode;
    if(k===39||k===68) keyRight();
    else if(k===37||k===65) keyLeft();
    else if(k===38||k===87) keyUp();
    else if(k===40||k===83) keyDown();
  }

  document.addEventListener('keydown', preventScroll, {passive:false});
  document.addEventListener('keyup', control);

  // menu handling (delegated + direct fallback)
  function toGame(){ hide(menu); hide(help); hide(quit); show(game); createBoard(); }
  document.addEventListener('click', e=>{
    const id = e.target && e.target.id;
    if(!id) return;
    if(id==='playBtn') toGame();
    else if(id==='helpBtn'){ hide(menu); hide(game); show(help); }
    else if(id==='helpBackBtn'){ hide(help); show(menu); }
    else if(id==='quitBtn'){ try{window.close()}catch{}; hide(menu); show(quit); }
  });
  if(playBtn) playBtn.addEventListener('click', toGame);
  if(helpBack) helpBack.addEventListener('click', ()=>{ hide(help); show(menu); });
});