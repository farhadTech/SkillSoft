export default function Settings ({
  darkMode,
  setDarkMode,
  notificationsEnabled,
  setNotificationsEnabled,
  autoMuteOnJoin,
  setAutoMuteOnJoin,
}) {

  return (

    <div className="h-full text-white flex flex-col gap-8">

      <div>

        <h1 className="text-4xl font-bold">
          Settings
        </h1>

        <p className="text-gray-400 mt-2">
          Customize your meeting experience
        </p>

      </div>

      <div className="space-y-6">

        {/* DARK MODE */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-semibold">
              Dark Mode
            </h2>

            <p className="text-gray-400 mt-1">
              Enable dark interface
            </p>

          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`
              px-5 py-3 rounded-2xl transition-all
              ${darkMode
                ? "bg-green-500"
                : "bg-white/10"
              }
            `}
          >
            {darkMode ? "ON" : "OFF"}
          </button>

        </div>

        {/* NOTIFICATIONS */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-semibold">
              Notifications
            </h2>

            <p className="text-gray-400 mt-1">
              Enable meeting notifications
            </p>

          </div>

          <button
            onClick={() =>
              setNotificationsEnabled(!notificationsEnabled)
            }
            className={`
              px-5 py-3 rounded-2xl transition-all
              ${notificationsEnabled
                ? "bg-green-500"
                : "bg-white/10"
              }
            `}
          >
            {notificationsEnabled ? "ON" : "OFF"}
          </button>

        </div>

        {/* AUTO MUTE */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-semibold">
              Auto Mute On Join
            </h2>

            <p className="text-gray-400 mt-1">
              Automatically mute microphone
            </p>

          </div>

          <button
            onClick={() =>
              setAutoMuteOnJoin(!autoMuteOnJoin)
            }
            className={`
              px-5 py-3 rounded-2xl transition-all
              ${autoMuteOnJoin
                ? "bg-green-500"
                : "bg-white/10"
              }
            `}
          >
            {autoMuteOnJoin ? "ON" : "OFF"}
          </button>

        </div>

      </div>

    </div>

  );

}