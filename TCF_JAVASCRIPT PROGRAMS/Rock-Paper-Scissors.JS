function play(userChoice) {
    const choices = ["rock","paper","scissors"];
    const comp = choices[Math.floor(Math.random()*3)];
    if(userChoice === comp) return "Tie!";
    if(
        (userChoice==="rock" && comp==="scissors") ||
        (userChoice==="paper" && comp==="rock") ||
        (userChoice==="scissors" && comp==="paper")
    ) return `You win! Computer chose ${comp}`;
    return `You lose! Computer chose ${comp}`;
}

console.log(play("rock"));
