const express = require("express")
const morgan = require("morgan")
const dotenv = require("dotenv")

//! create the express app
const app = express()

app.use(morgan("dev"))
dotenv.config({ path: '.env'})

//? format incoming data to json in req.body
app.use(express.json())


let store = [
    { id: 1, title: "Deep work", author: "Cal Newport", year: 2016},
    { id: 2, title: "Atomic Habit", author: "James Clear", year: 2018}
]  

app.get("/", (req, res) =>{
    res.json({ message: "server is up!"})
})

//*  @desc Get all books 
//*  @route GET /api/v1/books
//*  @ access Public
app.get("/api/v1/books", (req, res) =>{
    res.status(200).json({
        success: true,
        count: store.length,
        data: store
    })
})

//*  @desc Get specific book
//*  @route GET /api/v1/books/:id
//*  @ access Public
app.get("/api/v1/books/:bookId", (req, res) =>{
    const bookId = req.params.bookId

    const book = store.find((b) =>{
        return b.id == bookId
    })

    if(!book){
        return res.status(404).json({
        success: false,
        message: "Book not found!"
        })
    }

    res.status(200).json({
        success: true,
        data: book
    })
})

//*  @desc Create new book
//*  @route POST /api/v1/books
//*  @ access Private
app.post("/api/v1/books", (req, res) =>{
    const { title, author, year} = req.body

    if(!title || !author || !year){
        return res.status(400).json({
        success: false,
        message: "Please enter all fields(title, author and year)!"
        })
    }
    const newBook = {
        id: store.length + 1,
        title,
        author,
        year
    }

    store.push(newBook)

    res.status(201).json({
        success: true,
        message: "Book created!",
        data: newBook
    })
})

//*  @desc Update specific book
//*  @route PUT /api/v1/books/:id
//*  @ access Private
app.put("/api/v1/books/:bookId", (req, res) =>{
    const bookId = req.params.bookId
    let bookIndex = store.findIndex((b) =>{
        return b.id == bookId
    })

    if(!bookIndex){
        return res.status(404).json({
        success: false,
        message: "Book not found!"
        })
    }

/*     store[bookIndex] = Object.assign(
        {},
        store[bookIndex],
        req.body
    ) */

    store[bookIndex] = {
        ...store[bookIndex],
        ...req.body
    }

    res.status(200).json({
        success: true,
        message: `Book updated!`,
        data: store[bookIndex]
    })
})

//*  @desc Delete specific book
//*  @route POST /api/v1/books/:id
//*  @ access Private
app.delete("/api/v1/books/:bookId", (req, res, next) =>{
    const bookId = req.params.bookId
    let bookIndex = store.findIndex((b) =>{
        return b.id == bookId
    })

    if(!bookIndex){
        return res.status(404).json({
        success: false,
        message: "Book not found!"
        })
    }

    store.splice(bookIndex, 1)

    res.status(200).json({
        success: true,
        message: `Book deleted!`
    })
})

app.use(/.*/, (req, res) => {
    res.status(404).json({
        success: false,
        message: `🔍 ${req.method} ${req.originalUrl} not found`
    });
});

const PORT =  process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} 🚀`)
})
