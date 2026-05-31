/* 
-window("")
-document("")
-consoli("")


console methods
-console.log("")
-console.error("")
-console.table("")
-styling - console => c%

-Es6

Data Types Intro   => (typeof)
-String
-Number
-Array => Object
-Object
_Boolean
*/
let step = 0;

function nextStep(){

const content = document.getElementById("content");

step++;

if(step === 1){

content.innerHTML = `
<h1>👨‍💻 مين أنا؟</h1>

<p>
 انا محمد يمكن دي اغرب طريقه حد يتعرف علي حد بيها بس حستها مختلفه شوية 
</p>

<button onclick="nextStep()">
كملى ➜
</button>
`;

}

else if(step === 2){

content.innerHTML = `
<h1>ليه انتى</h1>
<p>
 مش هكدب عليكي  مرتحلك  بصراحه
</p>

<button onclick="nextStep()">
كملي ➜
</button>
`;

}

else if(step === 3){

content.innerHTML = `
<h1>💭 ليه الموقع ده؟</h1>

<p>
كنت عايز أتعرف عليكي بطريقة مختلفة عن الرسائل العادية فقررت أعمل موقع مخصوص باسمك وبمأن مقدرتش ابعت علي رقمك حسيت انى هبقا قليل الذوق عملت موقع ليكي  للعلم
الموقع ده محدش هيشوفو غيرك انتى متخافيش محدش تانى هيشوفو  ممكن نبقي اصدقاء(01044695961)
</p>

<button onclick="nextStep()">
كملى ✨
</button>
`;

}

else if(step === 4){

content.innerHTML = `
<h1>🌷 رسالة أخيرة</h1>

<p>
أتمنى اكون  مضايقتكيش  لو حسيتى بده فأنا أسف ولا أكنى كلمتك 
</p>

<button onclick="showFinal()">
  خلصت
</button>
`;

}

}

function showFinal(){

document.getElementById("content").innerHTML = `

<h1>شكراً يا حنين</h1>

`;

}

for(let i=0;i<8;i++){

let cloud = document.createElement("div");

cloud.classList.add("cloud");

cloud.style.top = Math.random()*70 + "%";

cloud.style.animationDuration =
(Math.random()*20+15) + "s";

cloud.style.animationDelay =
Math.random()*5 + "s";

document.body.appendChild(cloud);

}
