import React, { useState, useRef, useEffect, useContext } from "react";
import { EventContext } from "../context/EventContext";
import { useNavigate } from "react-router-dom"; 

export default function VisitorPage() {
  const [name, setName] = useState("");
  const [visitors, setVisitors] = useState([]);
  const [welcomeMsg, setWelcomeMsg] = useState("");

  const inputRef = useRef(null);
  const visitorCount = useRef(0);
  const navigate = useNavigate(); 

  const { eventName, organizer } = useContext(EventContext);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    if (visitors.length > 0) {
      setWelcomeMsg(`Welcome, ${visitors[visitors.length - 1]}!`);
    }
  }, [visitors]);

  const handleCheckIn = () => {
    if (name.trim() !== "") {
      setVisitors((prev) => [...prev, name]);
      visitorCount.current += 1;
      setName("");
      inputRef.current.focus();
    }
  };

  return (
    <div style={{ border: "9px solid green",borderRadius:"50px", width: "550px", marginLeft: "110px", height:"400px"}}>
      <h2>Visitor Check-In</h2>
      <input
        style={{ width: "60%" }}
        ref={inputRef}
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />{" "}
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <button onClick={handleCheckIn} style={{ width: "30%" }}>
        Check In
      </button>

      {welcomeMsg && <p>{welcomeMsg}</p>}
      <p>Total Visitors: {visitorCount.current}</p>

      <h3>Visitor List:</h3>
      <ul>
        {visitors.map((v, id) => (
          <li key={id}>{v}</li>
        ))}
      </ul>

      <h4>Event: {eventName}</h4>
      <h4>Organizer: {organizer}</h4>
      <button
        onClick={() => navigate("/event")}
        style={{ width: "110px", marginLeft: "78%" }}
      >
        Goto Event Info
      </button>
    </div>
  );
}
