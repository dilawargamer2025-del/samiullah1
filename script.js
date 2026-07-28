const URL = "https://teachablemachine.withgoogle.com/models/Pxc4EU-cs/";

let model;
let webcam;
let playerScore = 0;
let botScore = 0;

async function init(){

const modelURL = URL + "model.json";
const metadataURL = URL + "metadata.json";

model = await tmImage.load(modelURL, metadataURL);

webcam = new tmImage.Webcam(300,300,true);

await webcam.setup();

await webcam.play();

window.requestAnimationFrame(loop);

document.getElementById("webcam-container").appendChild(webcam.canvas);

}

async function loop(){

webcam.update();

window.requestAnimationFrame(loop);

}

async function playGame(){

const prediction = await model.predict(webcam.canvas);

let move = "";
let highest = 0;

for(let i=0;i<prediction.length;i++){

if(prediction[i].probability > highest){

highest = prediction[i].probability;
move = prediction[i].className.toLowerCase();

}

}

document.getElementById("player").innerHTML = move;

const choices = ["rock","paper","scissors"];

const bot = choices[Math.floor(Math.random()*3)];

document.getElementById("bot").innerHTML = bot;

let result="";

if(move==bot){

result="🤝 Draw";

}
else if(
(move=="rock" && bot=="scissors") ||
(move=="paper" && bot=="rock") ||
(move=="scissors" && bot=="paper")
){

result="🎉 You Win";
playerScore++;

}
else{

result="🤖 Bot Wins";
botScore++;

}

document.getElementById("result").innerHTML=result;
document.getElementById("you").innerHTML=playerScore;
document.getElementById("botScore").innerHTML=botScore;

}