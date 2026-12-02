/* NexusPlay demo storage.
   Stores profile data in this browser only. This is not a secure authentication system. */
(function () {
  const USER_KEY = "nexusplay_user";
  const SESSION_KEY = "nexusplay_session";

  const demoUser = {
    fname: "Alex",
    lname: "Hunter",
    username: "ShadowHunter99",
    email: "alex@nexusplay.gg",
    bio: "Elite gamer. FPS specialist. Always playing to win. If you can dream it, you can game it. 🎮",
    country: "UG",
    avatar: "🎮"
  };

  function readUser() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? { ...demoUser, ...JSON.parse(raw) } : { ...demoUser };
    } catch (_) {
      return { ...demoUser };
    }
  }

  window.NexusPlay = {
    currentUser() {
      if (localStorage.getItem(SESSION_KEY) === "logged_out") return null;
      return readUser();
    },
    updateProfile(changes) {
      const updated = { ...readUser(), ...changes };
      localStorage.setItem(USER_KEY, JSON.stringify(updated));
      localStorage.setItem(SESSION_KEY, "active");
      return updated;
    },
    logout() {
      localStorage.setItem(SESSION_KEY, "logged_out");
      const alertBox = document.getElementById("saveAlert");
      if (alertBox) {
        alertBox.textContent = "You have signed out of this local demo. Refresh to start a new demo session.";
        alertBox.className = "alert success show";
      }
    }
  };
})();
