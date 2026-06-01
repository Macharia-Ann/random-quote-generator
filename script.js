const quote = document.getElementById("quote");
const author = document.getElementById("author");
const quoteBtn = document.getElementById("new-quote");
const tweetBtn = document.getElementById("tweet-btn");

async function generateQuote(){
    let response = await fetch("https://dummyjson.com/quotes/random");
    let data = await response.json();
    quote.innerHTML = data.quote;
    author.innerHTML = data.author;
}
generateQuote();
quoteBtn.addEventListener("click", generateQuote);

function tweet(){
    window.open("https://twitter.com/intent/tweet?text="+quote.innerHTML 
        +" ~"+ " By "+author.innerHTML, "Tweet Window");
}
tweetBtn.addEventListener("click", tweet);