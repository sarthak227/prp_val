const messages = [
    "Are you sure?",
    "Really sure??",
    "Are you positive?",
    "Pookie please...",
    "Just think about it!",
    "If you say no, I will be really sad...",
    "anthvi(8th) baar kaun mna krta hai",
    "Ok fine, I will stop asking...",
    "Just kidding, say yes please! ❤️"
];

const mainMessages = [
    "Please reconsider 💔",
    "I bought chocolates already 🍫",
    "Accha chocolate day ki jgha chai day bnayenge ☕",
    "sanjana ji waari waari pe humesha naachunga 🕺💃",
    "koi saand peeche pdha to saath bhagunga 🐂",
    "oooooo BC...maaaann jaa",
    "kbhi bhi pav bhaji ka mazak nhi bnaunga",
    "Ok fine, I will stop asking...",
    "Just kidding, say yes please! ❤️"
    
];

const gifs = [
    "https://media.tenor.com/nsc-PpY1tYUAAAAj/fight-angry.gif",
    "https://media.tenor.com/s2NqpgEZsqcAAAAj/chocolate-bar.gif",
    "https://media1.tenor.com/m/LV0Py6q7m8IAAAAd/sips-tea.gif",
    "https://media1.tenor.com/m/gHrYiU-hkI0AAAAd/small-girl-dance-little-girl.gif",
    "https://media1.tenor.com/m/7CeULADZme8AAAAd/spike-roof.gif",
    "fight.gif",
    "https://gifdb.com/images/high/eating-food-gif-eprv9lmwjihdycyf.gif",
    "https://media1.tenor.com/m/2hT5kWH3uKUAAAAd/spill-the-tea-tea.gif",
    "https://media1.tenor.com/m/7Z-eKkH98YIAAAAd/sushichaeng-reaction.gif",
    "https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    const text = document.getElementById("valentine-text");
    const gif = document.getElementById("valentine-gif");
    noButton.textContent = messages[messageIndex];
    text.textContent = mainMessages[messageIndex];
    gif.src = gifs[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.35}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}