import React, { useState } from 'react';

const UrlShortener = () => {
    const [url, setUrl] = useState('');
    const [shortenedUrl, setShortenedUrl] = useState('');

    const handleInputChange = (e) => {
        setUrl(e.target.value);
    };

   // ...existing code...
const handleSubmit = async (e) => {
  e.preventDefault();
  // ...validation and payload creation...
  try {
    await onShorten(payload); // <-- This triggers the API call in ShortenerPage
    setUrl("");
    setShortcode("");
    setValidity("");
  } catch (err) {
    // Optionally handle errors here
  }
};
// ...existing code...

    return (
        <div>
            <h1>URL Shortener</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={url}
                    onChange={handleInputChange}
                    placeholder="Enter URL to shorten"
                    required
                />
                <button type="submit">Shorten</button>
            </form>
            {shortenedUrl && (
                <div>
                    <h2>Shortened URL:</h2>
                    <p>{shortenedUrl}</p>
                </div>
            )}
        </div>
    );
};

export default UrlShortener;