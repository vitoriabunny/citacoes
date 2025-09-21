const quotes = [
    {
        quote: "A única maneira de fazer um excelente trabalho é amar o que você faz.",
        author: "Steve Jobs"
    },
    {
        quote: "A imaginação é mais importante que o conhecimento.",
        author: "Albert Einstein"
    },
    {
        quote: "Não espere. O tempo nunca será 'perfeito'.",
        author: "Napoleon Hill"
    },
    {
        quote: "O sucesso não é o final, o fracasso não é fatal: é a coragem de continuar que conta.",
        author: "Winston Churchill"
    },
    {
        quote: "A melhor maneira de prever o futuro é criá-lo.",
        author: "Peter Drucker"
    },
    {
        quote: "Seja a mudança que você deseja ver no mundo.",
        author: "Mahatma Gandhi"
    },
    {
        quote: "A vida é o que acontece enquanto você está ocupado fazendo outros planos.",
        author: "John Lennon"
    },
    {
        quote: "É em nossos momentos mais sombrios que devemos focar para ver a luz.",
        author: "Aristóteles Onassis"
    },
    {
        quote: "Você nunca é velho demais para definir outro objetivo ou sonhar um novo sonho.",
        author: "C.S. Lewis"
    },
    {
        quote: "Acredite que você pode e você estará no meio do caminho.",
        author: "Theodore Roosevelt"
    }
];

const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const generateBtn = document.getElementById('generate-btn');
const twitterBtn = document.getElementById('twitter-btn');

function generateQuote() {
    
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];

  
    quoteText.textContent = randomQuote.quote;
    quoteAuthor.textContent = ` ${randomQuote.author}`;

  
    const tweetUrl = `https://twitter.com/intent/tweet?text="${randomQuote.quote}" - ${randomQuote.author}`;
    twitterBtn.setAttribute('href', tweetUrl);
}


generateBtn.addEventListener('click', generateQuote);


generateQuote();