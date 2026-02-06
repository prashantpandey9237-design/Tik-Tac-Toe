let box = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#resetbtn");
let newbtn = document.querySelector("#newbtn");
let msgcontainer = document.querySelector(".msgcontainer");
let msg = document.querySelector("#msg");



let turnO = true ;//player x , player y 

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [3,4,5],
    [6,7,8],
    [2,4,6],
];
const resetGame = () => {
    trueO = true ;
    enableBoxes();
    msgcontainer.classList.add("hide");
}

box.forEach((b)=> {
    b.addEventListener("click", () => {
        console.log("box was clicked");
        if (turnO) {
            // player O
            b.innerText = "O";
            turnO = false;
        } else{
            b.innerText ="X";
            turnO = true;
        }
        b.disabled = true;
        checkWinner();
    });
});
const enableBoxes = () => {
    for (let b of box) {
      b.disabled = false;
      b.innerText = "";
    }
  };

const disableBox = () =>{
    for(let b of box){
        b.disabled = true;
    }
};
const showWinner = (winner) => {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBox();
  };
const checkWinner = () => {
    for (let pattern of winPattern){
        let pos1Val = box[pattern[0]].innerText;
        let pos2Val = box[pattern[1]].innerText;
        let pos3Val = box[pattern[2]].innerText;

        if (pos1Val != ""&&pos2Val != ""&& pos3Val != ""){
            if (pos1Val === pos2Val&& pos2Val === pos3Val){
                console.log("winner",pos1Val);
                showWinner(pos2Val);
            }
        }

    }
};
newbtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);