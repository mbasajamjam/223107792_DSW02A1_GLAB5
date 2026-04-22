const cars = [
    {name:"Ford",type:"Ranger",img:"ford.webp"},
    {name:"Benz",type:"AMG",img:"benz.webp"},
    {name:"BMW",type:"M3" , img:"bmw.webp"},
    {name:"Audi",type:"Q3",img:"audi.webp"},
    {name:"VW",type:"Tiguan",img:"vw.webp"},
    {name:"Toyota",type:"RAV-4",img:"toyota.webp"}
]

function displayCar(){
    // displaying car 
    const index = Math.floor(Math.random*cars.length)
    const car = cars[index].img;
    return car 
    var guessBtn = document.getElementById("guess-btn");
    let total = 0  
 

}

displayCar()

   // adding functionality to the guess button
guessBtn.addEventListener('click',()=>{
     var selectedValue = document.getElementById("make-list").value;
     correct = document.getElementById("correct");
     totalGuess = document.getElementById("total");
    guessBtn.type="disabled"
    let counter = 0
 
    if (selectedValue==cars[0]){
        let guesses= counter++;
        correct.innerHTML = guesses;
    }
    total ++
    totalGuess.innerHTML=total;
}
)
