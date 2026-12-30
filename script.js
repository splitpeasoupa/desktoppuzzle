const lvl2Button = document.getElementById('lvl2button');
const clicks = 0;

lvl2Button.addEventListener("click", myFunction);

 if (clicks == 3) {
     console.log("You have clicked the button 3 times!");   
    }

function myFunction() {
    clicks++;
}