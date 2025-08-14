module.exports = {
  createSession: () => {
    const SessionManager = require("./blogit-login-session");
    return new SessionManager();
  },
};
