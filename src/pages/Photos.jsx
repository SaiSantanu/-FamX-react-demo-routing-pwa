import { useEffect, useState } from "react";
import "./Photos.css";

function Photos() {
  const [photos, setPhotos] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos")
      .then(res => res.json())
      .then(data => {
        setPhotos(data.slice(0, 90));
        setLoading(false);
      });
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      {loading && <p className="loading">Loading photos...</p>}

      <div className="gallery">
        {photos.map(photo => (
          <img
            key={photo.id}
            src={`https://picsum.photos/id/${photo.id}/200`}
            alt={`Photo ${photo.id}`}
            onClick={() => setSelected(photo.id)}
          />
        ))}
      </div>

      {selected && (
        <div className="preview" onClick={() => setSelected(null)}>
          <button className="preview__close" onClick={() => setSelected(null)}>✕</button>
          <img
            src={`https://picsum.photos/id/${selected}/800`}
            alt={`Preview ${selected}`}
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

export default Photos;