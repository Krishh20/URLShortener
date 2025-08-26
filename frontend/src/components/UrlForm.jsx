import axios from "axios";
import { useState } from "react"


export default function UrlForm() {
const [redirectUrl,setLongUrl]=useState('');
 const [shortUrl, setShortUrl] = useState('');

const handleSubmit=async(e)=>{
 e.preventDefault();
try{
   const token = localStorage.getItem("token");
const res = await axios.post(
  "http://localhost:8000/url",
  { redirectUrl },
  {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  }
);

console.log(res.data);
setShortUrl(res.data);
}
catch(e){
 console.error(err);
alert('Error shortening URL');
}
}

  return (
    <div className="w-full max-w-md mx-auto bg-white shadow-md rounded p-6 mb-8">
      <h2 className="text-2xl font-bold mb-4 text-center">Shorten a URL</h2>
      <form className="flex gap-2" onSubmit={handleSubmit}>
        <input
          type="url"
          placeholder="Enter your long URL"
          value={redirectUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          required
          className="flex-1 border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Shorten
        </button>
      </form>

      {shortUrl && (
  <p className="mt-4 text-center text-green-600">
    Short URL:{" "}
    <a
      href={`http://localhost:8000/${shortUrl.id}`}
      target="_blank"
      className="underline"
    >
      {shortUrl.id}
    </a>
  </p>
)}

    </div>
  )
}
