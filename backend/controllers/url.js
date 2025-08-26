import { nanoid } from "nanoid";
import {Admin} from "../models/admin.js";
import { URL } from "../models/url.js";

async function handleGenerateNewShortUrl(req, res) {
  const shortId = nanoid(8);
  const { redirectUrl } = req.body;
  if (!redirectUrl) {
    return res.status(400).json({ error: "url is required" });
  }
  const user = req.user;
     if (!user) {
      return res.status(401).json({ error: "Unauthorized" });
    }
  const newUrl= await URL.create({
    shortId,
    redirectUrl,
    visitedUrl: [],
    user: user.id,
  });
    await Admin.findByIdAndUpdate(user.id, { $push: { urls: newUrl._id } });
  return res.json({ id: shortId });
}

async function handleGetAnalytics(req, res) {
  try {
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });

    if (!result) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    return res.json({
      visitedUrl: result.visitedUrl.length,
      analytics: result.visitedUrl,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}


async function handleGetUrl(req, res) {
  try {
    const user = req.user; 
    if (!user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const urls = await URL.find({ user: user.id });

    return res.json({ urls });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}

export  {handleGenerateNewShortUrl,handleGetAnalytics, handleGetUrl};
