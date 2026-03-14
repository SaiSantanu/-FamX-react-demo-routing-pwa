import React from "react";
import notePdf from "../assets/Note.txt";
import examPdf from "../assets/exam_redy_Notes.txt";

const Note = () => {

  const notes = [
    {
      title: "Class Notes",
      file: notePdf
    },
    {
      title: "Exam Ready Notes",
      file: examPdf
    }
  ];

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Class Notes 📚</h1>

      <div
        style={{
          marginTop: "40px",
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap"
        }}
      >
        {notes.map((note, index) => (
          <div
            key={index}
            style={{
              width: "220px",
              padding: "25px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.3)",
              backdropFilter: "blur(15px)",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              transition: "0.3s",
              color: "navy"
            }}
          >
            <h3 style={{ marginBottom: "20px" }}>{note.title}</h3>

            <a
              href={note.file}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "10px 20px",
                background: "#6c63ff",
                color: "white",
                borderRadius: "6px",
                textDecoration: "none",
                display: "inline-block"
              }}
            >
              Open
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Note;