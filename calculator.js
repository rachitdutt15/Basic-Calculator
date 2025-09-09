const display=document.getElementById("display");

function toDisplay(input){
    display.value+=input;
}

function toclear(){
    display.value="";
}
function tocalculate(){
    try{
    display.value=eval(display.value);
}
catch(err){
    display.value="Error";}}