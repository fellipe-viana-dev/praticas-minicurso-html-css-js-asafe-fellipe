console.log("Hello World!");
let visor = document.querySelector(".visor");
let btnNum = document.querySelectorAll(".btn.num")
for (let i = 0; i < btnNum.length; i++)
{
    console.log(btnNum[i].textContent);

    btnNum[i].addEventListener("click", function (){
        visor.textContent = visor.textContent + btnNum[i].textContent;
    })

}

