var n=0;
document.getElementById("number").innerHTML=n;
function count(){
    n++;
    document.getElementById("number").innerHTML=n;
}

function reset(){
    n=0;
    document.getElementById("number").innerHTML=0;
}