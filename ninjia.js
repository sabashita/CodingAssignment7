let roles = ['BEAR','NINJIA','HUNTER'];
let crole = 'BEAR';
let pass = true;// for wrong input

let pname = prompt("To continue, please enter your name: ");
alert(`Hi  ${pname}  let's play!`);
let prole = prompt("Who are you? Bear , Ninjia or Hunter");
prole = prole.toUpperCase();

document.getElementById("pname").innerHTML = `${pname} , you picked the ${prole}`;
document.getElementById("computer").innerHTML = `The computer picked up ${crole}`;

console.log(`${pname} , you picked the ${prole}`);
console.log(`The computer picked up ${crole}`)

//首先判断人类是几
//assignment the number for compare
switch(prole){
    case 'BEAR': prole = 0;
    break;
    case 'NINJIA': prole = 1;
    break;
    case 'HUNTER': prole = 2;
    break;
    default:alert(`Wrong character, please try again.`);
        pass = false;
        break;
}
switch(crole){
    case 'BEAR': crole = 0;
    break;
    case 'NINJIA': crole = 1;
    break;
    case 'HUNTER': crole = 2;
    break;
    default:alert(`Wrong character, please try again.`);
        pass = false;
        break;
}
//if typing the wrong character, refresh the page
if(!pass){
    window.location.reload();
}
//determine tie
if(prole == crole){
    document.getElementById("winner").innerHTML = `Tie`;
    console.log(`tie`);
}
//determine user win
else if(prole - crole == -1 || prole - crole == 2){
    document.getElementById("winner").innerHTML = `You Win`;
    console.log(`You Win`);
}else{
    //determine com win
    document.getElementById("winner").innerHTML = `Computer win`;
    console.log(`Computer win`);

}






