function generate() {
    let hex_codes = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"];
    let hex = "";

    let quotes = {
        "maya angelou" : "you are the sum of everything you've ever seen, heard, eaten, smelled, been told, forgot-it's all there. everything influences each of us. and because of that i try to make sure that my experiences are positive.",
        "reba mcintire" : "to succeed in life, you need three things: a wishbone, a backbone, and a funny bone.",
        "ann richards" : "i have very strong feelings about how you lead your life. you always look ahead, you never look back.",
        "rebecca wells" : "life is short, but it is wide. this too shall pass.",
        "Haruki Murakami" : "How wonderful it is to be able to write someone a letter! To feel like conveying your thoughts to a person, to sit at your desk and pick up a pen, to put your thoughts into words like this is truly marvelous.",
        "Susan Lendroth" : "To write is human, to receive a letter: Divine!",
        "Emily Dickinson" : "Susie, what shall I do - there is'nt room enough; not half enough, to hold what I was going to say. Wont you tell the man who makes sheets of paper, that I hav'nt the slightest respect for him!"
    }

    let authors = Object.keys(quotes);
    let author = authors[Math.floor(Math.random() * authors.length)];

    let quote = quotes[author];

    document.getElementById("quote").innerHTML = quote;
    document.getElementById("author").innerHTML = author;



    for(let i = 0; i <=5; i++){
        let randomly = Math.floor(Math.random() * hex_codes.length);
        hex += hex_codes[randomly];
    }

    document.getElementsByTagName("body")[0].style.background = "#" + hex;

}