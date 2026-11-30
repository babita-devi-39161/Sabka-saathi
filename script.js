 
let qs=[
{q:"भारत की राजधानी क्या है?",o:["Mumbai","Delhi","Jaipur","Kolkata"],a:1},
{q:"2 + 3 = ?",o:["4","6","5","7"],a:2},
{q:"गाय क्या खाती है?",o:["Roti","Ghaas","Pizza","Burger"],a:1},
{q:"सूरज किस दिशा से निकलता है?",o:["West","North","East","South"],a:2},
{q:"हिन्दी में Apple को क्या कहते हैं?",o:["Kela","Aam","Seb","Angoor"],a:2}
];
let cur=0,score=0;
function showQ(){
document.getElementById("qno").innerText="Question "+(cur+1)+" / 5";
document.getElementById("question").innerText=qs[cur].q;
document.getElementById("answer").innerText="";
let box=document.getElementById("options");box.innerHTML="";
qs[cur].o.forEach((opt,i)=>{
let b=document.createElement("button");b.innerText=opt;
b.onclick=()=>check(i,b);box.appendChild(b);
});
}
function check(i,btn){
if(i===qs[cur].a){document.getElementById("answer").innerText="✅ Sahi Jawab!";score++;btn.style.background="green";}
else{document.getElementById("answer").innerText="❌ Galat! Sahi hai: "+qs[cur].o[qs[cur].a];btn.style.background="red";}
document.getElementById("score").innerText="Score: "+score;
let btns=document.querySelectorAll("#options button");btns.forEach(b=>b.disabled=true);
}
function nextQ(){cur++;if(cur<qs.length){showQ();}else{document.getElementById("question").innerText="🎉 Quiz Khatam! Score: "+score+"/5";document.getElementById("options").innerHTML="";document.getElementById("nextBtn").style.display="none";}}
showQ();
