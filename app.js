const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let books = [
    {id: 1,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    }
]

app.get('/', (req, res)=>{
    res.send('API for Books');
});

app.get('/books', (req, res)=>{
    res.json(books);
});
app.get('/books/:id', (req, res)=>{
    const bookId= parseInt(req.params.id);
    const book = books.find(b=> b.id == req.params.id);
    if(book){
        res.status(200).json(book);
    }else{
        res.status(404).json({message: 'Book not found'});
    }
});

app.post('/books', (req, res)=>{
    const {title, author}= req.body;
    const newBook = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author
    }
    books.push(newBook);
    res.status(201).json({message: 'Book added successfully', book: newBook});
});

app.put('/books/:id', (req, res)=>{
    const bookId = parseInt(req.params.id);
    const book = books.find(b=> b.id == req.params.id);
    if(!book){
        return res.status(404).json({message: 'Book not found'});
    }
    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;
    res.status(200).json({message: 'Book updated successfully', book});
});

app.delete('/books/:id', (req, res)=>{
    const bookId = parseInt(req.params.id);
    const bookIndex = books.findIndex(b=> b.id == req.params.id);
    if(bookIndex === -1){
        return res.status(404).json({message: 'Book not found'});
    }
    books.splice(bookIndex, 1);
    res.status(200).json({message: 'Book deleted successfully'});
});
    
app.listen(port, ()=> {
    console.log(`Example app listening at http://localhost:${port}`);
});


