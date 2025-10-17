console.log("Js file loaded");
let btn = document.querySelector('#new-quote');
let quote = document.querySelector('.quote');
let author = document.querySelector('.author');

const quotes = [
    {
    quote: '"The only thing we have to fear is fear itself."', 
    author: '"Franklin D. Roosevelt"',
    },
    {
    quote: '"In the end, we will remember not the words of our enemies, but the silence of our friends."',
    author:'"Martin Luther King Jr."',
    },
    {
    quote: '"To be, or not to be, that is the question."',
    author: '"William Shakespeare"',
    },
    {
    quote: "The unexamined life is not worth living.",
    author: '"Socrates"',
    },
    {
    quote: '"Imagination is more important than knowledge."',
    author: '"Albert Einstein"',
    },
    {
    quote: '"I think, therefore I am."',
    author: '"René Descartes"',
    },
    {
    quote: '"You must be the change you wish to see in the world."',
    author: '"Mahatma Gandhi"',
    },
    {
    quote: '"Not all those who wander are lost."',
    author: '"J.R.R. Tolkien"',
    }
];

const bgColors = [
    "#f0a500", "#00b4d8", "#ff6f61", "#6a4c93", "#43aa8b", "#f3722c", "#577590", "#b5179e", "#f9c74f"
];

btn.addEventListener('click', function() {
    let random = Math.floor(Math.random() * quotes.length);
    quote.innerText = quotes[random].quote;
    author.innerText = quotes[random].author;

    // Random background color
    let colorIndex = Math.floor(Math.random() * bgColors.length);
    let color = bgColors[colorIndex];
    document.body.style.backgroundColor = color;
    quote.style.color = color;   // Only the quote text changes color
    
});