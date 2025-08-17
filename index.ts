import express from "express";
import cors from "cors";
import { exec } from "child_process";

const app = express();
app.use(cors());

app.get("/resolve", (req, res) => {
  const url = req.query.url as string;
  if (!url) return res.status(400).json({ error: "No URL provided" });

  // Run yt-dlp to get best video URL
  exec(`yt-dlp -f best -g "${url}"`, (err, stdout, stderr) => {
    if (err) {
      return res.status(500).json({ error: stderr || "Failed to resolve" });
    }
    const streamUrl = stdout.trim();
    res.json({ url: streamUrl });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
