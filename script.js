let noScale = 1;
let yesScale = 1;

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.querySelector(".text");
const final = document.getElementById("finalText");
const buttons = document.getElementsByClassName("buttons");
const image = document.querySelector(".im1 img");

//WHEN NO IS CLICKED
noBtn.addEventListener ('click', () =>{
    noScale -= 0.36;
    noBtn.style.transform = `scale(${noScale})`;

    yesScale += 0.36;
    yesBtn.style.transform = `scale(${yesScale})`;

    if(noScale <= 0.01){
        noBtn.style.display = `none`;
    }
});

//WHEN YES IS CLICKED
yesBtn.addEventListener ('click', () =>{
    final.innerHTML = "YEEEEYY!! <br>-----------╰(*°▽°*)╯-----------";

    message.style.display = 'none';

    document.querySelector('.buttons').style.display = 'none';

    image.src = 'images/dansi-cat-dance.gif';
})


