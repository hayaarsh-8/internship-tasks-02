const d=document.getElementById("display");
document.querySelectorAll("button").forEach(b=>b.onclick=()=>act(b.dataset.v));
function act(v){
    if(v==="AC")d.value="";
    else if(v==="DEL")d.value=d.value.slice(0,-1);
    else if(v==="="){try{d.value=Function("return "+d.value)()}catch{d.value="Error"}}else d.value+=v;
}
document.addEventListener("keydown",e=>{const k=e.key;
    if("0123456789.+-*/%".includes(k))d.value+=k;
    else if(k==="Enter")act("=");
    else if(k==="Backspace")act("DEL");
    else if(k==="Escape")act("AC");
}
);