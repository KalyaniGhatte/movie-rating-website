function rateMovie(movie, rating){

alert("You rated " + movie + " " + rating + " stars ⭐");

}



function searchMovie(){

let input = document.getElementById("search").value.toLowerCase();

let movies = document.querySelectorAll(".movie-card");

movies.forEach(function(card){

let title = card.querySelector("h3").innerText.toLowerCase();

if(title.includes(input)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

}