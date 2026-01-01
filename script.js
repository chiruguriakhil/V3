let currentQuote=0;let brideName='';
const quotes=[
'Love is patient and kind, guided by God.',
'Marriage is a holy covenant.',
'God joined our hearts.',
'Two lives, one soul.',
'Faith strengthens love.',
'Prayer binds us forever.',
'Blessed by God.',
'United in Christ.',
'Love never fails.',
'Forever begins today.'
];
function goToPage(n){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));document.getElementById('page'+n).classList.add('active')}
function nextQuote(){if(currentQuote<quotes.length){document.getElementById('quoteBox').innerText=quotes[currentQuote++]}else{goToPage(3)}}
function lockPage(){document.getElementById('lockPopup').style.display='block'}
function unlock(){if(document.getElementById('lockPass').value==='7'){document.getElementById('lockPopup').style.display='none'}}
function saveBride(){brideName=document.getElementById('brideName').value||'Mamatha';document.getElementById('certBride').innerText=brideName;document.getElementById('brideSign').innerText=brideName;goToPage(5)}
function emojiRain(e){for(let i=0;i<20;i++){let s=document.createElement('span');s.innerText=e;s.style.position='fixed';s.style.left=Math.random()*100+'%';s.style.top='0';document.body.appendChild(s);s.animate([{top:'0px'},{top:'100vh'}],{duration:2000});setTimeout(()=>s.remove(),2000)}}
