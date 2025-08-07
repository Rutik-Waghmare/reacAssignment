import { createContext, useState } from "react";

export const EventContext = createContext();

export function EventProvider({ children }) {
  const [eventName, setEventName] = useState("No Event Set");
  const [organizer, setOrganizer] = useState("Unknown");

  return (
    <EventContext.Provider value={{ eventName, setEventName, organizer, setOrganizer }}>
      {children}
    </EventContext.Provider>
  );
}


