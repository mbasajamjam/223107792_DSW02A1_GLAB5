let surname = document.getElementById("surname").value;
let font = document.getElementById().value;
let sequential = document.getElementById("sequential").checked;
let random = document.getElementById("random").checked;
let reverse = document.getElementById("reverse").checked;



let result = document.getElementsById("output");
let blendBtn = document.getElementById("blendBtn");

blendBtn.addEventListener('click',()=>{
    // adding conditions
if(font=="Arial"||sequential==true){
    if(document.getElementById("blue")){
    surname.style.color="blue"
}
if(document.getElementById("green")){
    surname.style.color="red"
}
if(document.getElementById("red")){
    surname.style.color="red"
}
    surname.style.fontFamily="Arial"
    result.innerHTML = surname;
}

if(font=="Comic Sans MS"||random==true){
    if(document.getElementById("blue")){
    surname.style.color="blue"
}
if(document.getElementById("green")){
    surname.style.color="red"
}
if(document.getElementById("red")){
    surname.style.color="red"
}
    surname.style.fontFamily="Comic Sans MS"
    surname.random()
    result.innerHTML = surname;
}

if(font=="Times New Roman" ||reverse==true){
    if(document.getElementById("blue")){
    surname.style.color="blue"
}
if(document.getElementById("green")){
    surname.style.color="red"
}
if(document.getElementById("red")){
    surname.style.color="red"
}
    surname.style.fontFamily="Times New Roman"
    surname.reverse()
    result.innerHTML = surname;
}
})

