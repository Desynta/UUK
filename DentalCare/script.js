console.log("DentalCare Website Ready!");

const form = document.getElementById("reservationForm");
const popup = document.getElementById("popup");

form.addEventListener("submit", function(e){

  e.preventDefault();

  popup.classList.add("active");

  form.reset();

});

function closePopup(){

  popup.classList.remove("active");

}