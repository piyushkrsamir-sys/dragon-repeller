
let xp = 0;
let health = 100;
let gold = 50;
let fighting;
let currentweapon = 0;
let monsterhealth;
let inventory = ["stick"];

const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const healthText = document.querySelector("#healthText");
const xpText = document.querySelector("#xpText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterNameText = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth");

const monsters = [
    {
        name: "slime",
        level: 2,
        health: 15
    },
    {
        name: "fanged beast",
        level: 8,
        health: 60
    },
    {
        name: "dragon",
        level: 20,
        health:300
    }
];

const weapons = [
    {
        name: "stick",
        power: 5
    },
    {
        name: "dagger",
        power: 30
    },
    {
        name: "claw hammer",
        power: 50
    },
    {
        name: "sword",
        power: 100
    }
]
const locations = [
    {
        name: "town square",
        "button text": ["Go to Store" , "Go to cave","Fight dragon" ],
        "button functions": [goStore, goCave , fightDragon],
        text: 'You enter the town square. You see a sign that says "Store".'
    },
    {
         name: "store",
        "button text": ["Buy 10 health(10 gold)" , "Buy weapons(30 gold)" , "Go to town square"],
        "button functions": [buyHealth, buyWeapon , goTown],
        text: 'You enter the store'
    },
    {
        name: "cave",
        "button text": ["Fight slime", "Fight beast", "Go to town square"],
        "button functions": [fightSlime, fightBeast, goTown],
        text: "You enter the cave."
    },
    {
        name: "fight",
        "button text": ["Attack" , "Dodge" , "Run"],
        "button functions": [attack , dodge , goTown],
        text: "You are fighting a monster."
    },
    {
        name: "kill monster",
        "button text": ["Go to town square" , "Go to town square"  , "Go to town square" ],
        "button functions": [goTown , goTown , easterEgg],
        text: "Monster screams and dies. you gain experience points and find gold"
    },
    {
        name: "loose",
        "button text": ["Replay?" , "Replay?"  , "Replay?" ],
        "button functions": [restart , restart , restart],
        text: "You die."
    },
    {
         name: "win",
        "button text": ["Replay?" , "Replay?"  , "Replay?" ],
        "button functions": [restart , restart , restart],
        text: "You defeat the dragon. You win the game"
    },
    {
        name: "easter egg",
        "button text": ["2" , "8"  , "Go to town square?" ],
        "button functions": [pickTwo , pickEight , goTown],
        text: "You find a secret game. Pick a number above. Ten numbers will be randomly chosen between  0 and 10. If the number you choose matches one of the random number, you win!"
              
    }
]

button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;



function update(location){
    monsterStats.style.display = "none";
   button1.innerText = location["button text"][0];
   button2.innerText = location["button text"][1];
   button3.innerText = location["button text"][2];
   button1.onclick = location["button functions"][0];
   button2.onclick = location["button functions"][1];
   button3.onclick = location["button functions"][2];
   text.innerText = location["text"];
}
//initialize buttons



function goTown(){
     update(locations[0]);
}

function goStore(){
   update(locations[1]);
}
function goCave(){
    update(locations[2]);
}

function buyWeapon(){
    if(currentweapon < weapons.length - 1){
        if(gold >= 30){
            gold -= 30;
            currentweapon++;
            goldText.innerText = gold;
            let newWeapon = weapons[currentweapon].name;
            text.innerText = "You have a" + newWeapon + ".";
            inventory.push(newWeapon);
            text.innerText += "In inventory you have: " + inventory;
        }else{
            text.innerText = "You do not have enough money to buy a weapon";
        }
    }else{
        text.innerText = "You already have a most powerful weapon!";
        button2.innerText = "Sell weapon for 15 gold";
        button2.onclick = sellWeapon;
    }
}
function buyHealth(){
   if(gold >= 10){
     gold-=10
     health+=10
     goldText.innerText = gold;
     healthText.innerText = health;
   }else{
    text.innerText = "You do not have enough gold to buy health.";
   }
}
function sellWeapon(){
    if(inventory.length > 1){
        gold += 15;
        goldText.innerText = gold;
        let soldweapon = inventory.shift();
        text.innerText = "You sold a" + soldweapon + ".";
        text.innerText += "in inventory you have: " + inventory;
    }else{
        text.innerText = "Don't sell your only weapon!";
    }
}

function fightSlime(){
     fighting = 0;
     goFight();
}
function fightBeast(){
     fighting = 1;
     goFight();
}

function fightDragon(){
     fighting = 2;
     goFight();
}
function goFight(){
    update(locations[3]);
    monsterhealth = monsters[fighting].health;
    monsterStats.style.display = "block";
    monsterNameText.innerText = monsters[fighting].name;
    monsterHealthText.innerText = monsterhealth;
}

function attack(){
    text.innerText = "The" + monsters[fighting].name + " attacks.";
    text.innerText = "You attack it with your " +  weapons[currentweapon].name + ".";
    health -= getMonsterAttackValue(monsters[fighting].level);
    if(isMonsterHit()){
        monsterhealth -= weapons[currentweapon].power + Math.floor(Math.random()*xp) + 1;
    }else{
        text.innerText = "You miss.";
    }
    
    
    healthText.innerText = health;
    monsterHealthText.innerText = monsterhealth;

    if(health <= 0){
        lose();
    }else if(monsterhealth <= 0) {
        if(fighting == 2){
            winGame();
        }else{
            monsterDefeat();
        }
    }

    if(Math.random() <= .1 && inventory.length !== 1){
        text.innerText += " Your " + inventory.pop() + "breaks.";
        currentweapon--;
    }
}

function getMonsterAttackValue(level){
    let hit = (level*5) - Math.floor(Math.random() * xp);
    console.log(hit);
    return hit;
}
function isMonsterHit(){
    return Math.random() > .2 || health < 20;
}
function dodge(){
      text.innerText = "You Dodge the attack from " + monsters[fighting].name + ".";
}

function monsterDefeat(){
    gold += Math.floor(monsters[fighting].level * 6.7);
    xp += monsters[fighting].level;
    goldText.innerText = gold;
    xpText.innerText = xp;
    update(locations[4]);
}

function lose(){
    update(locations[5]);
}

function winGame(){
    update(locations[6]);
}

function restart(){
     xp = 0;
     health = 100;
     gold = 50;
     currentweapon = 0;
     inventory = ["stick"];
     goldText.innerText = gold;
     xpText.innerText = xp;
     healthText.innerText = health;
     goTown();

}

function easterEgg(){
    update(locations[7]);
}

function pickTwo(){
    pick(2);
}

function pickEight(){
    pick(8);
}

function pick(guess){
    let numbers = [];

    while(numbers.length < 10){
        numbers.push(Math.floor(Math.random() * 11));
    }
    text.innerText = "You picked " + guess + " Here are the random numbers:\n";

    for(let i = 0 ; i < 10 ; i++){
        text.innerText += numbers[i] + " ";
    }

    if(numbers.indexOf(guess) !== -1){
        text.innerText = "Right! You win 20 gold!";
        gold += 20;
        goldText.innerText = gold;
    }else{
        text.innerText += "Wrong! You lose 10 health!";
        health -= 10;
        healthText.innerText = health;
        if(health <= 0){
            lose();
        }
    }
}







