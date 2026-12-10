//Created by Ijesekah//
alert('Click the regenerate button to randomize quotes')
const quotes = [
    {text:"Success is not final, failure is not fatal:it is courage to continue that counts.",
        author: "Wiston Churchill"
    },
    {text:"Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {text:"You miss 100% of the shots you don't take.",
        author: "Wayne Gretzky"
    },
    {text:"It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },
    {text:"If you do it,you can do it.",
        author: "Walt Disney"
    },
    {text:"Don't watch the clock, do what it does.Keep going.",
        author: "Sam Levenson"
    },
    {text:"Do not wait to strike till the iron is hot; but make it hot by striking.",
        author:"William Butler"
    },
    {text:"Do something today that your future self will thank you for.",
        author: "Sean Partrick"
    },
    {text:"It's going to be hard, but hard doesn't mean impossible.",
        author: "Unknown"
    },
    {text:"In the  middle of difficulty lies opportunity.",
        author: "Albert Einstein"
    },
    {text:"The only way to do great work is love what you do.",
        author: "Steve Jobs"
    },
    {text:"The best revenge is massive success.",
        author: "Frank  Sinatra"
    },
    {text:"You can't use up creativity. The more you use, the more you have.",
        author:"Maya Angelou"
    },
    {text:"The secret of getting ahead is getting started.",
        author:"Mark Twain"
    },
    {text:"You don't have to be great to start, but you have to start to be great.",
        author: "Zig Ziglar"
    },
    {text:"Never let the fear of striking out keep you from playing the game.",
         author: "Babe Ruth"
    },
    {text:"The question isn't who is going to let me; its's who is going to stop me.",
        author: "Ayn Rand" 
    },
    {text:"The only way to achieve the impossible is to believe that it is possible.",
        author: "Charles Kingsleigh"
    },
    {text:"Hardships often prepare ordinary people for an extraordinary destiny.",
        author: "C.S Lewis"
    },
    {text:"Keep your face always towards the sunshine and shadows will fall behind you.",
        author: "Walt Disney"
    }
];
function generateQuote() {
    let randomIndex = Math.floor(Math.random() * quotes.length) ;
    let q = quotes[randomIndex];

    document.getElementById("quote").textContent = '"' + q.text + '"';
    document.getElementById("author").textContent = "~ " + q.author;
}

generateQuote();