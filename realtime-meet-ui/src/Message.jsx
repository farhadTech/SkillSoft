
export default function Message ({
  messages,
  message,
  setMessage,
  sendMessage,
}) {

  return (

    <div
      id="message-section"
      className="
        h-full
        flex flex-col
        bg-[#0B1023]
        border border-white/10
        rounded-[2rem]
        overflow-hidden
      "
    >

      {/* CHAT HEADER */}
      <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">

        <div>

          <h3 className="text-2xl font-bold">
            Team Chat
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            {messages.length} Messages
          </p>

        </div>

        <button
          className="
            w-12 h-12 rounded-2xl
            bg-white/5 hover:bg-white/10
            transition-all
            flex items-center justify-center
            text-2xl
          "
        >
          📌
        </button>

      </div>

      {/* MESSAGE AREA */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`flex ${msg.sender === "You"
                ? "justify-end"
                : "justify-start"
              }`}
          >

            <div
              className={`
                max-w-[80%]
                rounded-3xl
                px-5 py-4
                shadow-lg

                ${msg.sender === "You"
                  ? "bg-gradient-to-r from-blue-600 to-purple-600"
                  : "bg-white/5 border border-white/10"
                }
              `}
            >

              {/* NAME + TIME */}
              <div className="flex items-center gap-2 mb-2">

                <span
                  className={`
                    text-sm font-semibold

                    ${msg.sender === "You"
                      ? "text-white"
                      : "text-purple-400"
                    }
                  `}
                >
                  {msg.sender}
                </span>

                <span className="text-xs text-white/50">
                  now
                </span>

              </div>

              {/* MESSAGE */}
              <p className="text-sm leading-relaxed break-words">
                {msg.text}
              </p>

            </div>

          </div>

        ))}

      </div>

      {/* INPUT AREA */}
      <div className="p-5 border-t border-white/10 bg-[#0A0F20]">

        <div className="flex items-center gap-3">

          {/* EMOJI */}
          <button
            className="
              w-12 h-12 rounded-2xl
              bg-white/5 hover:bg-white/10
              transition-all
              flex items-center justify-center
              text-2xl
            "
          >
            😊
          </button>

          {/* INPUT */}
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && sendMessage()
            }
            placeholder="Type a message..."
            className="
              flex-1
              bg-white/5
              border border-white/10
              focus:border-purple-500
              rounded-2xl
              px-5 py-4
              outline-none
              transition-all
            "
          />

          {/* SEND */}
          <button
            onClick={sendMessage}
            className="
              w-14 h-14
              rounded-2xl
              bg-gradient-to-r
              from-blue-600
              to-purple-600
              hover:scale-105
              transition-all
              flex items-center justify-center
              text-2xl
              shadow-lg shadow-purple-500/30
            "
          >
            ➤
          </button>

        </div>

        {/* QUICK ACTIONS */}
        <div className="flex gap-2 mt-4 flex-wrap">

          {[
            "👍",
            "🔥",
            "Great!",
            "On it!",
            "Let's go",
          ].map((item, index) => (

            <button
              key={index}
              onClick={() => setMessage(item)}
              className="
                px-4 py-2
                rounded-xl
                bg-white/5
                hover:bg-white/10
                text-sm
                transition-all
              "
            >
              {item}
            </button>

          ))}

        </div>

      </div>

    </div>

  );
}