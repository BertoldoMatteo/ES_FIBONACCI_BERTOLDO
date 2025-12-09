
var seq=[];

function sequenza(){
    let n=parseInt(document.getElementById('fibo').value);
    let p=document.createElement("p");
    const f=document.getElementById("form");
    if(isNaN(n) || n<=0){
        p=document.createTextNode("Il numero inserito non è valido");
    }
    else{
        p.innerHTML=fibo(n);
    }
    f.appendChild(p);
}

function fibo(n){
    for(let i=0;i<n;i++){
        if(i<2){
            seq[i]=i;
        }
        else{
            seq[i]=seq[i-1]+seq[i-2];
        }
    }
    let str="<br>La sequenza è : "+ seq.join(" ,");
    return str;
}