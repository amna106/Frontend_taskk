import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const MeetingCalendar = () => {
  const [date, setDate] = useState(new Date());
  const [meetings, setMeetings] = useState<string[]>([]);

  const handleSchedule = () => {
    const newMeeting = `Meeting scheduled on ${date.toDateString()}`;
    setMeetings([...meetings, newMeeting]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2> Meeting Calendar</h2>
      <Calendar value={date} onChange={setDate} />
      <p>Selected date: {date.toDateString()}</p>
      <button
        onClick={handleSchedule}
        style={{
          marginTop: "10px",
          padding: "8px 12px",
          backgroundColor: "#0070f3",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Schedule Meeting
      </button>

      <div style={{ marginTop: "20px" }}>
        <h3>Confirmed Meetings</h3>
        <ul>
          {meetings.map((meeting, index) => (
            <li key={index}>{meeting}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MeetingCalendar;