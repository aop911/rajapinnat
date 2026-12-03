const bookArray = [
    {
        id_book: 1,
        name: "sinuhe egyptiläinen",
        author: "Mika Waltari",
        isbn: "1234567890"},
    {
        id_book: 2,
        name: "hobitti",
        author: "J.R.R. Tolkien",
        isbn: "0987654321"},
    {
        id_book: 3,
        name: "clockwork orange",
        author: "Anthony Burgess",
        isbn: "1122334455"
    }    
];

console.log("tietotyyppi", typeof bookArray);

console.log("sisältö:");
console.log(bookArray);

console.log("taulukon ensimmäinen alkio:", bookArray[0]);

console.log("taulukon ensimmäisen kirjan nimi:", bookArray[0].name);

console.log("arrayn rivien määrä:", bookArray.length);

console.log("kaikkien kirjojenn nimet:");
for (let i = 0; i < bookArray.length; i++) {
    console.log(bookArray[i].name);
}
