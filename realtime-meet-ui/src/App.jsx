import {useState} from "react";
import Navbar from "./Navbar";
import Message from "./Message";

import Sayem from "./assets/Mr. Sayem Shahad.jpeg";
import Joy from "./assets/Joy.jpeg";
import Orchi from "./assets/Orchi.jpeg";
import Shishilia from "./assets/Shishilia.jpeg";
import Zawad from "./assets/Zawad.jpeg";
import Rakib from "./assets/Rakib.jpeg";

export default function MeetZoomStyleUI () {

  // LEFT SIDEBAR
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(false);

  // RIGHT SIDEBAR
  const [participantsPanelOpen, setParticipantsPanelOpen] = useState(true);

  const [rightSidebarOpen, setRightSidebarOpen] = useState(false);

  // MODALS
  const [showMessages, setShowMessages] = useState(false);

  const [showWhiteboard, setShowWhiteboard] = useState(false);

  const [showRecordings, setShowRecordings] = useState(false);

  // CONTROLS
  const [micOn, setMicOn] = useState(true);

  const [cameraOn, setCameraOn] = useState(true);

  const [screenSharing, setScreenSharing] = useState(false);

  const [meetingEnded, setMeetingEnded] = useState(false);

  // SEARCH
  const [search, setSearch] = useState("");

  // CHAT
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "Sophia Lee",
      text: "Can everyone review the roadmap before tomorrow?",
    },
  ]);

  // PARTICIPANTS
  const [participants, setParticipants] = useState([
    {
      name: "Mr. Sayem Shahad",
      image: Sayem,
      muted: false,
      speaking: true,
    },
    {
      name: "Mr. Rakib",
      image: Joy,
      muted: true,
      speaking: false,
    },
    {
      name: "Orchi",
      image: Orchi,
      muted: false,
      speaking: false,
    },
    {
      name: "Shishilia",
      image: Shishilia,
      muted: false,
      speaking: false,
    },
    {
      name: "Zawad",
      image: Zawad,
      muted: true,
      speaking: false,
    },
  ]);

  // FILTER
  const filteredParticipants = participants.filter((participant) =>
    participant.name.toLowerCase().includes(search.toLowerCase())
  );

  // TOGGLE MUTE
  const toggleMute = (index) => {

    const updated = [...participants];

    updated[index].muted = !updated[index].muted;

    setParticipants(updated);

  };

  // SEND MESSAGE
  const sendMessage = () => {

    if (!message.trim()) return;

    setMessages([
      ...messages,
      {
        sender: "You",
        text: message,
      },
    ]);

    setMessage("");

  };

  // END MEETING
  if (meetingEnded) {

    return (

      <div className="h-screen bg-[#050816] flex items-center justify-center text-white">

        <div className="text-center space-y-6">

          <h1 className="text-5xl font-bold">
            Meeting Ended
          </h1>

          <p className="text-gray-400 text-xl">
            Thanks for joining the session.
          </p>

          <button
            onClick={() => setMeetingEnded(false)}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600"
          >
            Rejoin Meeting
          </button>

        </div>

      </div>

    );

  }

  return (

    <div className="h-screen bg-[#050816] text-white overflow-hidden flex flex-col">

      {/* NAVBAR */}
      <Navbar />

      <div className="flex flex-1 overflow-hidden relative">

        {/* MOBILE OVERLAY */}
        {(leftSidebarOpen || rightSidebarOpen) && (

          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => {

              setLeftSidebarOpen(false);

              setRightSidebarOpen(false);

            }}
          />

        )}

        {/* LEFT SIDEBAR */}
        <aside
          className={`
            fixed lg:static top-0 left-0 z-50
            h-full w-72 bg-[#0B1023]
            border-r border-white/10
            transition-transform duration-300
            ${leftSidebarOpen ? "translate-x-0" : "-translate-x-full"}
            lg:translate-x-0
            flex flex-col justify-between
          `}
        >

          <div>

            {/* MOBILE CLOSE */}
            <div className="flex items-center justify-between p-4 lg:hidden">

              <h2 className="text-xl font-bold">
                Menu
              </h2>

              <button
                onClick={() => setLeftSidebarOpen(false)}
                className="text-2xl"
              >
                ✕
              </button>

            </div>

            {/* MENU */}
            <nav className="p-4 space-y-3">

              {[
                "Meeting",
                "Messages",
                "Whiteboard",
                "Recordings",
                "Settings",
              ].map((item) => (

                <button
                  key={item}
                  onClick={() => {

                    if (item === "Messages") {
                      setShowMessages(true);
                    }

                    if (item === "Whiteboard") {
                      setShowWhiteboard(true);
                    }

                    if (item === "Recordings") {
                      setShowRecordings(true);
                    }

                  }}
                  className="
                    w-full flex items-center gap-4 px-4 py-4 rounded-2xl
                    hover:bg-white/5 transition-all
                  "
                >

                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-lg">

                    {item === "Meeting" && "🎥"}
                    {item === "Messages" && "💬"}
                    {item === "Whiteboard" && "📝"}
                    {item === "Recordings" && "⏺️"}
                    {item === "Settings" && "⚙️"}

                  </div>

                  <span className="font-medium text-lg">
                    {item}
                  </span>

                </button>

              ))}

            </nav>

          </div>

          {/* PROFILE */}
          <div className="p-4">

            <div className="bg-white/5 border border-white/10 rounded-3xl p-4 flex items-center gap-4">

              <img
                src={Rakib}
                alt="profile"
                className="w-14 h-14 rounded-2xl object-cover"
              />

              <div>

                <h3 className="font-semibold text-lg">
                  Rakib
                </h3>

                <p className="text-sm text-green-400">
                  Online
                </p>

              </div>

            </div>

          </div>

        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 flex flex-col overflow-hidden">

          {/* TOP BAR */}
          <header className="h-24 border-b border-white/10 bg-[#0A0F20]/80 backdrop-blur-xl px-4 lg:px-8 flex items-center justify-between">

            <div className="flex items-center gap-4">

              <button
                onClick={() => setLeftSidebarOpen(true)}
                className="lg:hidden text-3xl"
              >
                ☰
              </button>

              <div>

                <h2 className="text-2xl lg:text-3xl font-bold">
                  SkillSwap Meeting
                </h2>

                <p className="text-gray-400 mt-1">
                  {participants.length} Participants • Live
                </p>

              </div>

            </div>

            {/* RIGHT BUTTONS */}
            <div className="flex items-center gap-3">

              <button className="bg-white/10 hover:bg-white/20 px-4 py-3 rounded-2xl transition-all">
                View
              </button>

              <button className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 rounded-2xl transition-all">
                Invite
              </button>

              {/* PARTICIPANTS */}
              <button
                onClick={() => {

                  setParticipantsPanelOpen(true);

                  setRightSidebarOpen(true);

                }}
                className="bg-white/10 hover:bg-white/20 px-4 py-3 rounded-2xl transition-all"
              >
                Participants
              </button>

              {/* CHAT */}
              <button
                onClick={() => setShowMessages(true)}
                className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white/20 text-2xl flex items-center justify-center transition-all"
              >
                💬
              </button>

            </div>

          </header>

          {/* VIDEO GRID */}
          <div className="flex-1 overflow-auto p-4 lg:p-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {participants.map((participant, index) => (

                <div
                  key={index}
                  className={`
                    relative rounded-3xl overflow-hidden border
                    ${participant.speaking
                      ? "border-green-400"
                      : "border-white/10"
                    }
                    bg-[#0B1023] min-h-[300px]
                  `}
                >

                  <img
                    src={participant.image}
                    alt={participant.name}
                    className="w-full h-full object-cover absolute inset-0"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">

                    <div className="bg-black/40 backdrop-blur-xl px-4 py-2 rounded-2xl flex items-center gap-3">

                      <span className="font-medium text-lg">
                        {participant.name}
                      </span>

                      <span
                        className={`
                          w-3 h-3 rounded-full
                          ${participant.muted
                            ? "bg-red-500"
                            : "bg-green-400"
                          }
                        `}
                      />

                    </div>

                    <button
                      onClick={() => toggleMute(index)}
                      className="w-12 h-12 rounded-2xl bg-black/40 backdrop-blur-xl flex items-center justify-center text-xl"
                    >
                      {participant.muted ? "🔇" : "🎤"}
                    </button>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* FOOTER */}
          <footer className="h-28 border-t border-white/10 bg-[#0A0F20]/90 backdrop-blur-xl px-4 flex items-center justify-center gap-4 flex-wrap">

            <button
              onClick={() => setMicOn(!micOn)}
              className={`
                w-14 h-14 rounded-2xl text-2xl
                flex items-center justify-center
                ${micOn ? "bg-white/10" : "bg-red-500"}
              `}
            >
              {micOn ? "🎤" : "🔇"}
            </button>

            <button
              onClick={() => setCameraOn(!cameraOn)}
              className={`
                w-14 h-14 rounded-2xl text-2xl
                flex items-center justify-center
                ${cameraOn ? "bg-white/10" : "bg-red-500"}
              `}
            >
              {cameraOn ? "📹" : "🚫"}
            </button>

            <button
              onClick={() => setScreenSharing(!screenSharing)}
              className={`
                w-14 h-14 rounded-2xl text-2xl
                flex items-center justify-center
                ${screenSharing ? "bg-green-500" : "bg-white/10"}
              `}
            >
              🖥️
            </button>

            <button
              onClick={() => setShowMessages(true)}
              className="w-14 h-14 rounded-2xl bg-white/10 text-2xl flex items-center justify-center"
            >
              💬
            </button>

            <button
              onClick={() => setMeetingEnded(true)}
              className="px-6 h-14 rounded-2xl bg-red-500 hover:bg-red-600 font-semibold"
            >
              Leave
            </button>

          </footer>

        </main>

        {/* RIGHT SIDEBAR */}
        <aside
          className={`
            fixed lg:relative top-0 right-0 z-50
            h-full bg-[#0B1023]
            border-l border-white/10
            transition-all duration-300
            flex flex-col
            w-96

            ${rightSidebarOpen
              ? "translate-x-0"
              : "translate-x-full"
            }

            lg:translate-x-0

            ${participantsPanelOpen
              ? "lg:w-96"
              : "lg:w-0 lg:overflow-hidden lg:border-none"
            }
          `}
        >

          {/* HEADER */}
          <div className="h-24 border-b border-white/10 flex items-center justify-between px-6">

            <h3 className="text-2xl font-bold">
              Participants
            </h3>

            <button
              onClick={() => {

                setRightSidebarOpen(false);

                setParticipantsPanelOpen(false);

              }}
              className="text-2xl hover:text-red-400 transition-all"
            >
              ✕

            </button>

          </div>

          {/* SEARCH */}
          <div className="p-4">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search participants..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none"
            />

          </div>

          {/* PARTICIPANTS */}
          <div className="flex-1 overflow-auto p-4 space-y-3">

            {filteredParticipants.map((participant, index) => (

              <div
                key={index}
                className="bg-white/5 rounded-2xl p-4 flex items-center justify-between"
              >

                <div className="flex items-center gap-4">

                  <img
                    src={participant.image}
                    alt={participant.name}
                    className="w-14 h-14 rounded-2xl object-cover"
                  />

                  <div>

                    <h4 className="font-semibold">
                      {participant.name}
                    </h4>

                    <p className="text-sm text-gray-400">
                      {participant.muted ? "Muted" : "Speaking"}
                    </p>

                  </div>

                </div>

                <div className="text-2xl">
                  {participant.muted ? "🔇" : "🎤"}
                </div>

              </div>

            ))}

          </div>

        </aside>

      </div>

      {/* MESSAGE MODAL */}
      {showMessages && (

        <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">

          <div
            className="
              relative
              resize
              overflow-auto
              min-w-[350px]
              min-h-[400px]
              w-[900px]
              h-[700px]
              max-w-[95vw]
              max-h-[95vh]
            "
          >

            <button
              onClick={() => setShowMessages(false)}
              className="
                absolute top-4 right-4 z-50
                w-12 h-12 rounded-full
                bg-red-500 hover:bg-red-600
                text-white text-2xl
              "
            >
              ✕

            </button>

            <Message
              messages={messages}
              message={message}
              setMessage={setMessage}
              sendMessage={sendMessage}
            />

          </div>

        </div>

      )}

      {/* WHITEBOARD MODAL */}
      {showWhiteboard && (

        <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">

          <div
            className="
              relative
              resize
              overflow-auto
              min-w-[400px]
              min-h-[400px]
              w-[1100px]
              h-[750px]
              max-w-[95vw]
              max-h-[95vh]
              bg-[#0B1023]
              border border-white/10
              rounded-[2rem]
              p-8
            "
          >

            <button
              onClick={() => setShowWhiteboard(false)}
              className="absolute top-6 right-6 text-3xl"
            >
              ✕

            </button>

            <h1 className="text-4xl font-bold mb-8">
              SkillSwap Whiteboard
            </h1>

            <div
              className="
                h-[600px]
                rounded-[2rem]
                border border-dashed border-white/20
                relative overflow-hidden
              "
            >

              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              <div className="absolute inset-0 flex items-center justify-center">

                <div className="text-center opacity-20">

                  <div className="text-8xl mb-4">
                    ✍️
                  </div>

                  <h2 className="text-5xl font-bold">
                    Start Writing
                  </h2>

                </div>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* RECORDINGS MODAL */}
      {showRecordings && (

        <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">

          <div
            className="
              relative
              resize
              overflow-auto
              min-w-[400px]
              min-h-[400px]
              w-[1200px]
              h-[800px]
              max-w-[95vw]
              max-h-[95vh]
              bg-[#0B1023]
              border border-white/10
              rounded-[2rem]
              p-8
            "
          >

            <button
              onClick={() => setShowRecordings(false)}
              className="absolute top-6 right-6 text-3xl"
            >
              ✕

            </button>

            <h1 className="text-4xl font-bold mb-8">
              Meeting Recordings
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {[1, 2, 3, 4].map((item) => (

                <div
                  key={item}
                  className="
                    bg-white/5 rounded-3xl overflow-hidden
                    border border-white/10
                  "
                >

                  <img
                    src={`https://picsum.photos/800/500?random=${item}`}
                    alt="recording"
                    className="w-full h-60 object-cover"
                  />

                  <div className="p-6">

                    <h3 className="text-2xl font-bold">
                      Team Meeting #{item}
                    </h3>

                    <p className="text-gray-400 mt-2">
                      Duration: 01:24:16
                    </p>

                    <button
                      className="
                        mt-6 px-5 py-3 rounded-2xl
                        bg-gradient-to-r from-blue-600 to-purple-600
                      "
                    >
                      Watch Recording
                    </button>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      )}

    </div>

  );

}