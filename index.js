import express from "express"
const App = express()
const port = 3310;

const tracks = [
    { id: 1, title: 'Track 1', albumId: 1 },
    { id: 2, title: 'Track 2', albumId: 2 },
    { id: 3, title: 'Track 3', albumId: 3 },
    { id: 4, title: 'Track 4', albumId: 4 },
    { id: 5, title: 'Track 5', albumId: 5 }
];
App.use(express.json())

App.listen(port, () => console.log(`App is listening on port ${port} `))

App.get('/', (request, response) => { response.send("Welcome to my Express API") })

App.get("/tracks", (request, response) => { response.json(tracks) })

App.get("/tracks/:trackId", (request, response) => {
    const trackId = parseInt(request.params.trackId)
    const track = tracks.find((track) => track.id === trackId)
    if (!track) {
        response.status(404).send(`Sorry can't find that track! : ${trackId}`)
    }
    response.json(track)

})

App.post("/tracks", (request, response) => {
    const { title, albumId } = request.body;
    console.log(request.body)

    const newTrack = {
        id: tracks.length + 1,
        title,
        albumId
    }
    tracks.push(newTrack)

    response.json(tracks)
})

App.put("/tracks/:id", (request, response) => {
    const trackId = parseInt(request.params.id, 10)
    const track = tracks.find((track) => track.id === trackId)
    const { title, albumId } = request.body

    if (!track) {
        return response.status(404).send("Track not found");
    }


    if (title !== undefined) track.title = title;
    if (albumId !== undefined) track.albumId = albumId;

    response.json(track)
})

