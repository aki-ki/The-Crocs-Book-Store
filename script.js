// 6 main purposes
// store book inventory - through an array --> dictionary
// display book inventory --> displayBookInventory()
// add new titles --> addNewTitles()
// check if title is already in inventory --> checkBooks()
// display low stock titles --> displayLowStock()
// search function in the main inventory --> searchInventory(), and in the low stock --> searchLowStock

// Book inventory

let dictionary = [
    {
        title:'Hunger Games',
        author: 'Suzanne Collins',
        genre: 'Dystopian',
        quantity:3
    },
    {
        title: 'One of us is Lying',
        author: ' Karen McManus',
        genre: 'Mystery',
        quantity: 15

    },
    {
        title: 'Perks of Being a Wallflower',
        author: 'Stephen Chbosky',
        genre: 'Fiction',
        quantity: 4
    },
    {
        title: 'Divergent',
        author: 'Veronica Roth',
        genre: 'Dystopian',
        quantity: 8
    }

]



// Display book inventory


let allBooks = document.getElementById("bookInventory")

function displayBookInventory() {
    document.getElementById("totalTitles").innerHTML = dictionary.length
    totalBooks = document.getElementById("totalBooks");
    totalBooks.innerHTML = ""
    let booksNumber = 0
    allBooks.innerHTML = " ";
     // every time it displays it will sort by author alphabetically, this will also sort low stock titles automatically
     dictionary.sort((a,b) => a.author.localeCompare(b.author)) 


    for (let i = 0; i < dictionary.length; i++) {
        let printTitle = (dictionary[i]['title'])
        let printAuthor = (dictionary[i]['author'])
        let printGenre = (dictionary[i]['genre'])
        let printQuantity = Number(dictionary[i]['quantity'])
        allBooks.innerHTML += "<div class='printBooksDiv'> " + printTitle +"</br>" + printAuthor +"</br>" + printGenre + "</br>" + "Stock: " + printQuantity + "<span> </span> </div>";
        booksNumber += Number(dictionary[i]['quantity'])

        if (printQuantity <= 3) {
            allBooks.innerHTML += "⚠️"
            } else {
            }
           
    }
    
    totalBooks.innerHTML += booksNumber
}


    // check for values already in the dictionary
    let changeQuantity
    function checkBooks () {
    changeQuantity = false;

    for (b = 0; b < dictionary.length; b++) {
        if ((((dictionary[b]['title']).toLowerCase()) == (newTitle.toLowerCase())) && ((dictionary[b]['author']).toLowerCase()) == (newAuthor.toLowerCase()) && ((dictionary[b]['genre']).toLowerCase()) == (newGenre.toLowerCase())) {
        
            return b, changeQuantity = true;
        } else {
        continue
        }
    }
}

// Add new titles

let newTitle
let newAuthor
let newGenre
let newQuantity
let newBookTitle
let newBookAuthor
let newBookGenre
let newBookQuantity
let b 
function addNewTitles() {
    newTitle = (document.getElementById("newBookTitle")).value
    newAuthor = (document.getElementById("newBookAuthor")).value
    newGenre = (document.getElementById("newBookGenre")).value
    newQuantity = (document.getElementById("newBookQuantity")).value
    newQuantity = Number(newQuantity)

    newBookTitle = (document.getElementById("newBookTitle"))
    newBookAuthor = (document.getElementById("newBookAuthor"))
    newBookGenre = (document.getElementById("newBookGenre"))
    newBookQuantity = (document.getElementById("newBookQuantity"))
   
    checkBooks ()
    if (newQuantity <= 0 || isNaN(newQuantity) ) { // if quantity is not a number, it wont add to inventory
        newBookTitle.value = ""
        newBookAuthor.value = ""
        newBookGenre.value = ""
        newBookQuantity.value = ""
        
    } else if (changeQuantity == true) { // if the book is already in dictionary it will add the new quantity to the existing one
        dictionary[b]['quantity'] = Number((dictionary[b]['quantity'])) + newQuantity 
        displayBookInventory()
        newBookTitle.value = ""
        newBookAuthor.value = ""
        newBookGenre.value = ""
        newBookQuantity.value = ""
        displayLowStock()

     } else { // not in the dictionary and quantity is a number greater than 0

    //    clear input values
        newBookTitle.value = ""
        newBookAuthor.value = ""
        newBookGenre.value = ""
        newBookQuantity.value = ""

    //create book layout 
      let newestBook = ({
           title: newTitle,
          author: newAuthor,
           genre: newGenre,
          quantity: newQuantity
        
        })
        dictionary.push(newestBook) // put book in dictionary
    }   
 // add to dictionary
        displayBookInventory()
        displayLowStock()
}
      


// Display low stock titles
lowStockBooks = document.getElementById("lowStockTitles")
function displayLowStock() {
    lowStockBooks.innerHTML = ""
    for (let i = 0; i < dictionary.length; i++) {
            let lowQuantTitle = (dictionary[i]['title'])
            let lowQuantAuthor = (dictionary[i]['author'])
            let lowQuantGenre = (dictionary[i]['genre'])
            let lowQuantQuantity = (dictionary[i]['quantity'])

        if (Number((dictionary[i]['quantity'])) <= 3)
            lowStockBooks.innerHTML += "<div class = 'lowQuantBooks'> " + lowQuantTitle + "</br>" + lowQuantAuthor + "</br>" + lowQuantGenre + "</br>" + lowQuantQuantity + "⚠️</div>"
        // if quantity of book is less than 3, display in the low stock titles

    }
}

displayBookInventory()
displayLowStock()

// checks the inventory to see if anything that is searched is in the inventory
let searchBooks
let searchBooksSearch

function searchInventory()   {
    searchBooks = document.getElementById("searchAllBooks");
    searchBooksSearch = searchBooks.value;
    allBooks.innerHTML = "";
    for (let i = 0; i < dictionary.length; i++) {
    
       
        if (searchBooksSearch.replaceAll(" ", "") == "") { // gets rid of spaces and checks if search is empty
            displayBookInventory() // if its empty then display the regular inventory again
            break
            } else if (((dictionary[i]['title']).toLowerCase().includes(searchBooksSearch.toLowerCase()))) { // otherwise check if anything in the inventory includes what is searched
            //if anything contains it, it will display it in the inventory if not, it will display nothing
            allBooks.innerHTML += "<div class='printBooksDiv'> " + dictionary[i]['title'] +"</br>" + dictionary[i]['author'] +"</br>" + dictionary[i]['genre'] + "</br>" + "Stock: " +  + dictionary[i]['quantity'] + "<span> </span> </div>"; 
                if (Number(dictionary[i]['quantity']) <= 3) {
                    allBooks.innerHTML += "⚠️" 
                } else {
                    continue
                }
            } else {
                continue
            }
        // for every loop get the dictionary title for that and see if it contains the search 
    }

}

//checks the low stock to see if anything that is searched is in low stock
let searchLow
let searchLowSearch
function searchLowStock() {
    searchLow = document.getElementById("searchLowStock")
    searchLowSearch = searchLow.value
    lowStockBooks.innerHTML = ""

        for (let i = 0; i < dictionary.length; i++) {
            if (dictionary[i]['quantity'] <= 3) {
                // listLowStock.push(g+1)
                if (searchLowSearch.replaceAll(" ", "") == "") {
                    
                    lowStockBooks.innerHTML += "<div class = 'lowQuantBooks'> " + dictionary[i]['title'] + "</br>" + dictionary[i]['author'] + "</br>" + dictionary[i]['genre'] + "</br>" + dictionary[i]['quantity'] + "⚠️</div>"
                }
              else if (((dictionary[i]['title']).toLowerCase()).includes(searchLowSearch.toLowerCase())){

                lowStockBooks.innerHTML += "<div class = 'lowQuantBooks'> " + dictionary[i]['title'] + "</br>" + dictionary[i]['author'] + "</br>" + dictionary[i]['genre'] + "</br>" + dictionary[i]['quantity'] + "⚠️</div>"
                
                }
        }
        
    }
}
