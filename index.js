const express = require('express');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const app = express();
const cors = require('cors');

const port = 5050;

// Middleware
app.use(express.json());
app.use(express.static("public"));
app.use(cors());

function loadVideoData() {
    return JSON.parse(fs.readFileSync("./data/video-details.json", "utf8"));
}

app.get("/", (req, res) => {
    res.json({
        message: 'Hello World!'
    });
});

// get array of videos
app.get("/videos", (req, res) => {
    res.json(loadVideoData());
});

// get a single video using an id
app.get("/videos/:id", (req, res) => {
    const videoId = req.params.id;
    const videos = loadVideoData();
    const video = videos.find(video => video.id === videoId);
    if (video) {
        res.json(video);
    } else {
        res.status(404).json({ message: `Video with id ${videoId} not found` });
    }
});

//post a new video
app.post("/videos", (req, res) => {
    // console.log(req.body.name);
    // console.log(req.body.comment);
    const videos = loadVideoData();
    const newVideo = {
        id: uuidv4(),
        name: req.body.name,
        comment: req.body.comment,
        likes: "0",
        timestamp: Date.now()
    }
    videos.push(newVideo);
    fs.writeFileSync("./data/video-details.json", JSON.stringify(videos));
    res.json(newVideo);
});

app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});