import express from "express";
import cors from "cors";
import { exec } from "child_process";
import fs from "fs";
import path from "path";

const app = express();
app.use(cors());
const PORT = process.env.PORT || 4000;

app.get("/download", (req, res) => {
  const { url, format } = req.query;
  if (!url) return res.status(400).send("Missing URL");
  const fileName = "output." + (format === "mp3" ? "mp3" : "mp4");

  const cmd =
    format === "mp3"
      ? `yt-dlp -x --audio-format mp3 -o ${fileName} ${url}`
      : `yt-dlp -f "bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]" -o ${fileName} ${url}`;

  exec(cmd, (err) => {
    if (err) return res.status(500).send("Download failed");
    res.download(path.resolve(fileName), () => fs.unlinkSync(fileName));
  });
});

app.listen(PORT, () => console.log("Server running on port", PORT));
