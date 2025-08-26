

import { useEffect, useState } from "react";
import axios from "axios";

export default function URL() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8000/url/list", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUrls(res.data.urls);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUrls();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">My Short URLs</h2>
        <ul className="space-y-3">
          {urls.map((url) => (
            <li
              key={url._id}
              className="flex justify-between items-center border p-3 rounded"
            >
              <a
                href={`http://localhost:8000/${url.shortId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                {url.shortId}
              </a>
              <span className="text-gray-700 font-medium">
                Clicks: {url.visitedUrl.length}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
