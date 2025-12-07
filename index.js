import express from 'express'
const app = express();
const port = 3310

const tracks = [
    { id: 1, title: 'Track 1', albumId: 1 },
    { id: 2, title: 'Track 2', albumId: 2 },
    { id: 3, title: 'Track 3', albumId: 3 },
    { id: 4, title: 'Track 4', albumId: 4 },
    { id: 5, title: 'Track 5', albumId: 5 }
];

app.listen(port, () => {
    console.log(`Listening on port ${port}`)
})

app.get("/", (req, res) => {
    res.send("set up done")
})

