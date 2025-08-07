import React, { useState, useContext } from "react";
import { EventContext } from "../context/EventContext";
import { useNavigate } from "react-router-dom";

export default function EventPage() {
  const [newEventName, setNewEventName] = useState("");
  const [newOrganizer, setNewOrganizer] = useState("");
  const { setEventName, setOrganizer, eventName, organizer } = useContext(EventContext);
  const navigate = useNavigate();

  const saveEventInfo = () => {
    setEventName(newEventName);
    setOrganizer(newOrganizer);
    navigate("/");
  };

  return (
    <div style={{border:"9px solid green",borderRadius:"50px",marginLeft:"90px",paddingLeft:"90px", height:"399px" ,width:"77%"}}>
      <h2>Event Info Manager</h2>
      <input
        type="text"
        value={newEventName}
        onChange={(e) => setNewEventName(e.target.value)}
        placeholder="Enter Event Name"
      />
      <input
        type="text"
        value={newOrganizer}
        onChange={(e) => setNewOrganizer(e.target.value)}
        placeholder="Enter Organizer Name"
      />
      <button onClick={saveEventInfo}>Save Event Info</button>

      <h4>Current Event: {eventName}</h4>
      <h4>Organizer: {organizer}</h4>
      <button onClick={() => navigate("/")} style={{width:"90px",marginLeft:"84%"}}>Back to Check-In</button>
    </div>
  );
}
