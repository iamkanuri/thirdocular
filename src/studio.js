import './studio.css';

for (const demo of document.querySelectorAll('[data-demo]')) {
  const buttons = demo.querySelectorAll('button');
  const cases = demo.querySelectorAll('article');
  function select(index) {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === index));
    cases.forEach((c, i) => c.hidden = i !== index);
  }
  buttons.forEach((b, i) => b.addEventListener('click', () => select(i)));
  select(0);
  demo.querySelector('.switch').hidden = false;
}

document.querySelectorAll('.choices button').forEach((button, index, all) => {
  button.addEventListener('click', () => {
    all.forEach(b => b.setAttribute('aria-pressed', b === button));
    const answer = document.querySelector('#answer');
    answer.open = true;
    answer.querySelector('p').textContent = index ? 'You chose B. Both errors caught.' : 'You chose A. One error slipped through.';
    answer.querySelector('summary').focus();
    answer.scrollIntoView({block:'nearest'});
  });
});

// Draw the iris once. Only the compositor moves the finished engraving.
const canvas = document.querySelector('.optic canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  ctx.scale(2,2);
  ctx.translate(275,275);
  const turn = Math.PI * 2;
  const point = (r,t) => [r*Math.cos(t),r*Math.sin(t)];
  ctx.globalCompositeOperation = 'lighter';
  for (let i=0;i<540;i++) {
    const t=i*turn/540;
    const wave=Math.sin(5*t+1.2*Math.cos(t*3));
    const radius=216+20*wave+8*Math.sin(11*t);
    const inner=67+7*Math.sin(t*8);
    const grad=ctx.createLinearGradient(...point(inner,t),...point(radius,t+.46));
    grad.addColorStop(0,'rgba(177,255,220,.85)');
    grad.addColorStop(.35,'rgba(36,175,160,.28)');
    grad.addColorStop(.76,'rgba(87,160,255,.35)');
    grad.addColorStop(1,Math.cos(t-4)>.72?'rgba(255,171,100,.82)':'rgba(137,255,213,.65)');
    ctx.strokeStyle=grad;
    ctx.lineWidth=.72;
    ctx.beginPath();
    ctx.moveTo(...point(inner,t));
    ctx.bezierCurveTo(...point(136,t-.23),...point(radius+58,t+.17),...point(radius,t+.46));
    ctx.bezierCurveTo(...point(radius-12,t+.69),...point(115,t+.32),...point(inner,t+.05));
    ctx.stroke();
  }
  for(let i=0;i<120;i++){
    ctx.strokeStyle='#99c9cf';
    ctx.beginPath();
    ctx.moveTo(...point(i%10?261:253,i*turn/120));
    ctx.lineTo(...point(264,i*turn/120));
    ctx.stroke();
  }
}

const walkthrough = document.querySelector('.film video');
document.querySelector('.watch')?.addEventListener('click', () => {
  // Native controls remain available if the browser disallows playback.
  walkthrough.play().catch(() => {});
});
