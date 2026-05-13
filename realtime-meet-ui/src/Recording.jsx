{/* RECORDINGS */}
{
  activeSection === "Recordings" && (

    <div id="recordings-section" className="h-full flex flex-col gap-6">

      {/* HEADER */}
      <div className="flex items-center justify-between flex-wrap gap-4">

        <div>

          <h2 className="text-3xl font-bold">
            Meeting Recordings
          </h2>

          <p className="text-gray-400 mt-1">
            Access previous meetings and session archives
          </p>

        </div>

        <div className="flex items-center gap-3">

          <button className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 transition-all">
            Filter
          </button>

          <button className="px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 transition-all">
            New Recording
          </button>

        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-[#0B1023] border border-white/10 rounded-3xl p-6">

          <div className="text-5xl mb-4">
            🎥
          </div>

          <h3 className="text-3xl font-bold">
            24
          </h3>

          <p className="text-gray-400 mt-2">
            Total Recordings
          </p>

        </div>

        <div className="bg-[#0B1023] border border-white/10 rounded-3xl p-6">

          <div className="text-5xl mb-4">
            ⏱️
          </div>

          <h3 className="text-3xl font-bold">
            48h
          </h3>

          <p className="text-gray-400 mt-2">
            Watch Time
          </p>

        </div>

        <div className="bg-[#0B1023] border border-white/10 rounded-3xl p-6">

          <div className="text-5xl mb-4">
            ☁️
          </div>

          <h3 className="text-3xl font-bold">
            12GB
          </h3>

          <p className="text-gray-400 mt-2">
            Cloud Storage
          </p>

        </div>

      </div>

      {/* RECORDING LIST */}
      <div className="flex-1 overflow-auto">

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {[
            {
              title: "Weekly Product Meeting",
              duration: "01:24:16",
              date: "May 12, 2026",
              participants: 12,
            },
            {
              title: "UI/UX Brainstorm Session",
              duration: "00:48:22",
              date: "May 10, 2026",
              participants: 8,
            },
            {
              title: "Backend Architecture Review",
              duration: "02:10:41",
              date: "May 08, 2026",
              participants: 15,
            },
            {
              title: "Sprint Planning Meeting",
              duration: "01:03:55",
              date: "May 05, 2026",
              participants: 10,
            },
          ].map((recording, index) => (

            <div
              key={index}
              className="
              bg-[#0B1023]
              border border-white/10
              rounded-[2rem]
              overflow-hidden
              hover:border-purple-500/40
              transition-all
              group
            "
            >

              {/* THUMBNAIL */}
              <div className="relative h-64 overflow-hidden">

                <img
                  src={`https://picsum.photos/800/500?random=${index}`}
                  alt={recording.title}
                  className="
                  w-full h-full object-cover
                  group-hover:scale-105
                  transition-all duration-500
                "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* PLAY BUTTON */}
                <button
                  className="
                  absolute inset-0
                  flex items-center justify-center
                "
                >

                  <div
                    className="
                    w-20 h-20 rounded-full
                    bg-white/20 backdrop-blur-xl
                    flex items-center justify-center
                    text-4xl
                    hover:scale-110
                    transition-all
                  "
                  >
                    ▶
                  </div>

                </button>

                {/* DURATION */}
                <div
                  className="
                  absolute bottom-4 right-4
                  bg-black/60 backdrop-blur-xl
                  px-4 py-2 rounded-xl
                  text-sm font-medium
                "
                >
                  {recording.duration}
                </div>

              </div>

              {/* CONTENT */}
              <div className="p-6">

                <div className="flex items-start justify-between gap-4">

                  <div>

                    <h3 className="text-2xl font-bold">
                      {recording.title}
                    </h3>

                    <p className="text-gray-400 mt-2">
                      {recording.date}
                    </p>

                  </div>

                  <button className="text-2xl hover:text-purple-400 transition-all">
                    ⋯
                  </button>

                </div>

                {/* INFO */}
                <div className="flex items-center gap-6 mt-6 text-gray-300">

                  <div className="flex items-center gap-2">
                    👥
                    <span>{recording.participants} Participants</span>
                  </div>

                  <div className="flex items-center gap-2">
                    🎙️
                    <span>HD Audio</span>
                  </div>

                </div>

                {/* ACTIONS */}
                <div className="flex gap-3 mt-6">

                  <button
                    className="
                    flex-1 py-3 rounded-2xl
                    bg-gradient-to-r from-blue-600 to-purple-600
                    hover:scale-[1.02]
                    transition-all
                  "
                  >
                    Watch
                  </button>

                  <button
                    className="
                    px-5 rounded-2xl
                    bg-white/10 hover:bg-white/20
                    transition-all
                  "
                  >
                    ⬇
                  </button>

                  <button
                    className="
                    px-5 rounded-2xl
                    bg-white/10 hover:bg-white/20
                    transition-all
                  "
                  >
                    🔗
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}