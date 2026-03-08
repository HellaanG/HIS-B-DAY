function openGift(){
document.getElementById("giftSection").style.display="block";
}

/* SHOW SECTIONS */
function startGame(){
document.getElementById("gameSection").style.display="block";
}
function showMusic(){
document.getElementById("musicSection").style.display="block";
}

/* MEMORY GAME */
const emojis=["❤️","❤️","💙","💙","💖","💖","💕","💕"];
let shuffled=emojis.sort(()=>0.5-Math.random());
let first=null;
let lock=false;
let matches=0;
const game=document.getElementById("memoryGame");

shuffled.forEach(emoji=>{
let card=document.createElement("div");
card.classList.add("card");
card.dataset.emoji=emoji;
card.onclick=function(){
if(lock||card.classList.contains("revealed"))return;
card.innerText=emoji;
card.classList.add("revealed");
if(!first){ first=card; }else{
if(first.dataset.emoji===card.dataset.emoji){
matches++;
first=null;
if(matches===4){
document.getElementById("gameMessage").innerText="You found all my hearts ❤️";
let message=document.getElementById("finalMessage");
message.style.display="block";
setTimeout(()=>{
message.classList.add("show");
startFireworks();
},200);
}
}else{
lock=true;
setTimeout(()=>{
card.innerText="";
first.innerText="";
card.classList.remove("revealed");
first.classList.remove("revealed");
first=null;
lock=false;
},800);
}
}
};
game.appendChild(card);
});

/* MUSIC PLAYER */
function playSong(id){
let songs=document.querySelectorAll("audio");
songs.forEach(song=>{song.pause();song.currentTime=0;});
document.getElementById(id).play();
}

/* FLOATING HEARTS */
function createHeart(){
let heart=document.createElement("div");
heart.innerHTML="❤";
heart.style.position="fixed";
heart.style.left=Math.random()*100+"vw";
heart.style.top="100vh";
let size=Math.random()*30+10;
heart.style.fontSize=size+"px";
let colors=["#ff4b6e","#3a86ff","#ff6b81","#4ea8ff"];
heart.style.color=colors[Math.floor(Math.random()*colors.length)];
heart.style.opacity=Math.random();
heart.style.transition="transform 10s linear, opacity 10s";
document.body.appendChild(heart);
setTimeout(()=>{
heart.style.transform="translateY(-120vh)";
heart.style.opacity="0";
},100);
setTimeout(()=>{heart.remove();},10000);
}
setInterval(createHeart,300);

/* FIREWORKS */
function startFireworks(){
let canvas=document.getElementById("fireworks");
let ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
let particles=[];
function createFirework(){
let x=Math.random()*canvas.width;
let y=Math.random()*canvas.height/2;
for(let i=0;i<80;i++){
particles.push({x:x,y:y,vx:(Math.random()-0.5)*6,vy:(Math.random()-0.5)*6,life:100});
}
}
function animate(){
ctx.clearRect(0,0,canvas.width,canvas.height);
particles.forEach((p,i)=>{
p.x+=p.vx;
p.y+=p.vy;
p.life--;
ctx.fillStyle="white";
ctx.fillRect(p.x,p.y,2,2);
if(p.life<=0){particles.splice(i,1);}
});
requestAnimationFrame(animate);
}
setInterval(createFirework,1000);
animate();
}