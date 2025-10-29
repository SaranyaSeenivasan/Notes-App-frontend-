import { useEffect, useRef, useState } from "react";

function App() {
  const titleRef = useRef("");
  const notesRef = useRef("");
  const [alldata, setAlldata] = useState([]);
  const [toggle, setToggle] = useState(false);
  const [findId, setFindId] = useState(null);

  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setAlldata(storedNotes);
  }, []);


  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(alldata));
  }, [alldata]);


  const addNotes = () => {
    if (!titleRef.current.value.trim() || !notesRef.current.value.trim()) {
      alert("Please enter both title and notes!");
      return;
    }

    const newNote = {
      id: Date.now(),
      title: titleRef.current.value,
      notes: notesRef.current.value,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setAlldata([...alldata, newNote]);
    titleRef.current.value = "";
    notesRef.current.value = "";
  };

  
  const editData = (note) => {
    titleRef.current.value = note.title;
    notesRef.current.value = note.notes;
    setFindId(note.id);
    setToggle(true);
  };

  
  const updateData = () => {
    const updatedNotes = alldata.map((n) =>
      n.id === findId
        ? {
            ...n,
            title: titleRef.current.value,
            notes: notesRef.current.value,
            updatedAt: new Date().toISOString(),
          }
        : n
    );
    setAlldata(updatedNotes);
    setToggle(false);
    setFindId(null);
    titleRef.current.value = "";
    notesRef.current.value = "";
  };


  const deleteData = (note) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      setAlldata(alldata.filter((n) => n.id !== note.id));
    }
  };


  const formatDate = (dateString) =>
    new Date(dateString).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

  
  const styles = {
    appContainer: {
      width: "90%",
      maxWidth: "700px",
      margin: "30px auto",
      padding: "20px",
      fontFamily: "sans-serif",
    },
    appTitle: {
      textAlign: "center",
      color: "#070809ff",
      marginBottom: "20px",
    },
    formContainer: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      marginBottom: "25px",
    },
    input: {
      padding: "10px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      outline: "none",
    },
    textarea: {
      padding: "10px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      outline: "none",
      resize: "vertical",
    },
    buttonBase: {
      padding: "10px",
      border: "none",
      borderRadius: "8px",
      fontWeight: "bold",
      cursor: "pointer",
      color: "white",
      transition: "all 0.3s ease",
      transform: "scale(1)",
    },
    addBtn: {
      background: "#e74a4aff",
    },
    updateBtn: {
      background: "#072c02ff",
    },
    buttonHover: {
      transform: "scale(1.05)",
      boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
      filter: "brightness(1.1)",
    },
    notesContainer: {
      display: "flex",
      flexDirection: "column",
      gap: "15px",
    },
    noteCard: {
      backgroundColor: "#f8e3def3",
      padding: "15px",
      borderRadius: "12px",
      boxShadow: "2px 4px 8px rgba(224, 210, 210, 0.08)",
    },
    noteTitle: {
      marginBottom: "8px",
      color: "#b31c1cff",
    },
    noteText: {
      marginBottom: "10px",
      color: "#0a0a0aff",
    },
    smallText: {
      fontSize: "12px",
      color: "#0a0b0cff",
    },
    actions: {
      marginTop: "10px",
      display: "flex",
      gap: "10px",
      justifyContent: "flex-end",
    },
    actionImg: {
      height: "25px",
      width: "25px",
      cursor: "pointer",
      transition: "transform 0.2s ease, opacity 0.2s ease",
    },
    label: {
      fontSize: "18px",
      fontWeight: "600",
      color: "#b10e0eff",
      marginBottom: "4px",
    },
  };

  
  const [hoverAdd, setHoverAdd] = useState(false);
  const [hoverUpdate, setHoverUpdate] = useState(false);

  return (
    <div
      style={{
        backgroundColor: "#6188ccff",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "30px 0",
      }}
    >
      <div style={styles.appContainer}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
          <img
            src="https://cdn-icons-png.flaticon.com/128/3131/3131619.png"
            alt="logo"
            style={{ height: "50px", width: "50px" }}
          />
          <h2 style={styles.appTitle}>Notes App</h2>
        </div>

        
        <div style={styles.formContainer}>
          <label style={styles.label}>Title</label>
          <input type="text" ref={titleRef} style={styles.input} />
          <label style={styles.label}>Notes</label>
          <textarea rows={8} ref={notesRef} style={styles.textarea}></textarea>

          {toggle ? (
            <button
              style={{
                ...styles.buttonBase,
                ...styles.updateBtn,
                ...(hoverUpdate ? styles.buttonHover : {}),
              }}
              onMouseEnter={() => setHoverUpdate(true)}
              onMouseLeave={() => setHoverUpdate(false)}
              onClick={updateData}
            >
              Update
            </button>
          ) : (
            <button
              style={{
                ...styles.buttonBase,
                ...styles.addBtn,
                ...(hoverAdd ? styles.buttonHover : {}),
              }}
              onMouseEnter={() => setHoverAdd(true)}
              onMouseLeave={() => setHoverAdd(false)}
              onClick={addNotes}
            >
              Add
            </button>
          )}
        </div>

    
        <div style={styles.notesContainer}>
          {alldata.length === 0 ? (
            <p style={{ textAlign: "center", color: "#fff" }}>No notes yet...</p>
          ) : (
            alldata.map((note) => (
              <div style={styles.noteCard} key={note.id}>
                <h3 style={styles.noteTitle}>{note.title}</h3>
                <p style={styles.noteText}>{note.notes}</p>
                <small style={styles.smallText}>
                  <b>Created:</b> {formatDate(note.createdAt)}
                </small>
                <br />
                <small style={styles.smallText}>
                  <b>Last Updated:</b> {formatDate(note.updatedAt)}
                </small>
                <div style={styles.actions}>
                  <img
                    src="https://cdn-icons-png.flaticon.com/128/2921/2921222.png"
                    alt="Edit"
                    style={{
                      ...styles.actionImg,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    onClick={() => editData(note)}
                  />
                  <img
                    src="https://cdn-icons-png.flaticon.com/128/3221/3221897.png"
                    alt="Delete"
                    style={{
                      ...styles.actionImg,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.2)";
                      e.currentTarget.style.opacity = "0.8";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      e.currentTarget.style.opacity = "1";
                    }}
                    onClick={() => deleteData(note)}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
