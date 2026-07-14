
const API_KEY = "5b43e497b06c4fd2bc77e9bd3588a1b4";

let chart;

async function getStock() {

const symbol =
document.getElementById("symbol")
.value
.toUpperCase();

if(symbol===""){
alert("Enter Stock Symbol");
return;
}

document.getElementById("loader")
.style.display="block";

try{

const response = await fetch(
`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`
);

const data = await response.json();

const stock = data["Global Quote"];

document.getElementById("loader")
.style.display="none";

document.getElementById("stockCard")
.style.display="block";

document.getElementById("companyName")
.innerHTML=symbol;

document.getElementById("price")
.innerHTML="$"+stock["05. price"];

document.getElementById("change")
.innerHTML=stock["09. change"];

document.getElementById("volume")
.innerHTML=stock["06. volume"];

document.getElementById("prevClose")
.innerHTML="$"+stock["08. previous close"];

createChart(symbol);

}
catch(error){

document.getElementById("loader")
.style.display="none";

alert("Error Fetching Data");

}

}

function createChart(symbol){

const prices=[];

for(let i=0;i<10;i++){

prices.push(
Math.floor(Math.random()*100)+100
);

}

const ctx =
document.getElementById("stockChart");

if(chart){
chart.destroy();
}

chart = new Chart(ctx,{

type:"line",

data:{

labels:[
"1","2","3","4","5",
"6","7","8","9","10"
],

datasets:[{

label:symbol+" Price",

data:prices,

borderWidth:3,

tension:0.4

}]

},

options:{

responsive:true,

maintainAspectRatio:false

}

});

}