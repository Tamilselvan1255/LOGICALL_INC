const corsOptions = {
  origin: "*",
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowdHeaders: ["Content-type", "Authorization"],
};

module.exports = corsOptions;
