const express = require("express");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");
const app = express();
const cors = require("cors");

const port = 5050;

// Middleware
app.use(express.json());
app.use(express.static("public"));
app.use(cors());

function loadVideoData() {
  return JSON.parse(fs.readFileSync("./data/video-details.json", "utf8"));
}

function saveVideoData(videos) {
  fs.writeFileSync(
    "./data/video-details.json",
    JSON.stringify(videos, null, 2)
  );
}

app.get("/", (req, res) => {
  res.json({
    message: "Hello World!",
  });
});

// Get array of videos
app.get("/videos", (req, res) => {
  res.json(loadVideoData());
});

// Get a single video using an id
app.get("/videos/:id", (req, res) => {
  const videoId = req.params.id;
  const videos = loadVideoData();
  const video = videos.find((video) => video.id === videoId);
  if (video) {
    res.json(video);
  } else {
    res.status(404).json({ message: `Video with id ${videoId} not found` });
  }
});

// Post a new comment to an existing video
app.post("/videos/:id/comments", (req, res) => {
  const videoId = req.params.id;
  const videos = loadVideoData();
  const video = videos.find((video) => video.id === videoId);

  if (!video) {
    return res
      .status(404)
      .json({ message: `Video with id ${videoId} not found` });
  }

  const newComment = {
    id: uuidv4(),
    name: req.body.name,
    comment: req.body.comment,
    likes: 0,
    timestamp: Date.now(),
  };

  if (!video.comments) {
    video.comments = [];
  }

  video.comments.push(newComment);
  saveVideoData(videos);

  res.status(201).json(newComment);
});

// Delete a comment from an existing video
app.delete("/videos/:videoId/comments/:commentId", (req, res) => {
    const videoId = req.params.videoId;
    const commentId = req.params.commentId;
    const videos = loadVideoData();
    const video = videos.find(video => video.id === videoId);

    if (!video) {
        return res.status(404).json({ message: `Video with id ${videoId} not found` });
    }

    const commentIndex = video.comments.findIndex(comment => comment.id === commentId);
    if (commentIndex === -1) {
        return res.status(404).json({ message: `Comment with id ${commentId} not found` });
    }

    const deletedComment = video.comments.splice(commentIndex, 1)[0];
    saveVideoData(videos);

    res.json(deletedComment);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
