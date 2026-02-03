   let form = document.getElementById("Quiz");
   let score = 0;
    form.addEventListener("submit", function (event) {
      e.preventDefault();
      let responses = document.querySelectorAll("input[type=radio]:checked");
      console.log(responses);

          for (let i=0; i < responses.length; i++){
           if(responses[i].value===true){
           score++
           console.log(responses)
           }
          }
    });


// var formulaire = document.getElementById("quiz-form");

// formulaire.addEventListener("submit", function(event) {
//     event.preventDefault(); 
//     var reponses = document.querySelectorAll("input[type='radio']:checked");
//     var score = 0;

//     for (var i = 0; i < reponses.length; i++) {
//         if (reponses[i].value === "correct") {
//             score++;
//         }
//     }
//     alert("Votre score : " + score + " / 3");
// });