// NovaTech Systems — script.js
// Flowing lines background on canvas
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w = canvas.width = innerWidth;
let h = canvas.height = innerHeight;
const lines = [];
const LINE_COUNT = Math.max(6, Math.floor(w / 160));

function rand(min,max){return Math.random()*(max-min)+min}

class Line {
  constructor(i){
    this.x = rand(0,w);
    this.y = rand(0,h);
    this.vx = rand(-0.2,0.2);
    this.vy = rand(-0.05,0.05);
    this.length = rand(120,420);
    this.offset = rand(0,Math.PI*2);
    this.width = rand(0.6,2.2);
    this.hue = 195 + rand(-10,20);
    this.phase = rand(0,Math.PI*2);
  }
  update(t){
    this.x += this.vx + Math.cos(this.phase+t*0.0003)*0.2;
    this.y += this.vy + Math.sin(this.phase+t*0.00025)*0.2;
    this.phase += 0.001;
    if(this.x < -100) this.x = w + 100;
    if(this.x > w + 100) this.x = -100;
    if(this.y < -100) this.y = h + 100;
    if(this.y > h + 100) this.y = -100;
  }
  draw(t){
    ctx.beginPath();
    const grad = ctx.createLinearGradient(this.x, this.y, this.x+this.length, this.y);
    grad.addColorStop(0, `rgba(0,191,255,0)`);
    grad.addColorStop(0.35, `rgba(0,191,255,0.06)`);
    grad.addColorStop(0.65, `rgba(0,191,255,0.18)`);
    grad.addColorStop(1, `rgba(0,191,255,0)`);
    ctx.strokeStyle = grad;
    ctx.lineWidth = this.width;
    ctx.moveTo(this.x - this.length/2, this.y);
    ctx.lineTo(this.x + this.length/2, this.y + Math.sin((t+this.offset)*0.0015)*18);
    ctx.stroke();
  }
}

function init(){
  lines.length = 0;
  for(let i=0;i<LINE_COUNT;i++) lines.push(new Line(i));
}
init();

function loop(t){
  w = canvas.width = innerWidth;
  h = canvas.height = innerHeight;
  ctx.clearRect(0,0,w,h);
  // subtle background vignette
  ctx.fillStyle = 'rgba(6,12,22,0.35)';
  ctx.fillRect(0,0,w,h);
  for(let i=0;i<lines.length;i++){
    lines[i].update(t);
    lines[i].draw(t);
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// simple scroll reveal
const els = document.querySelectorAll('.section, .card, .work, .testimonial, .about-text, .hero-copy');
function reveal(){ els.forEach(el=>{
  const r = el.getBoundingClientRect();
  if(r.top < innerHeight - 60) el.classList.add('visible','fade-up');
}) }
window.addEventListener('scroll', reveal);
window.addEventListener('load', ()=>{
  document.querySelectorAll('.fade-up').forEach(e=>e.classList.remove('fade-up'));
  reveal();
});

// small nav mobile toggle (simple)
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(a=>a.addEventListener('click', ()=>{
  // smooth scroll
  const href = a.getAttribute('href');
  if(href && href.startsWith('#')) document.querySelector(href).scrollIntoView({behavior:'smooth'});
}));
document.querySelectorAll('.btn').forEach(b=>b.addEventListener('click', (e)=>{
  const href = b.getAttribute('href');
  if(href && href.startsWith('#')) document.querySelector(href).scrollIntoView({behavior:'smooth'});
}));

// small accessibility: resize canvas on resize
window.addEventListener('resize', ()=>{ canvas.width = innerWidth; canvas.height = innerHeight; });
