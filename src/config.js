if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable must be set to a non-empty value");
}

module.exports = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET,
  coupons: { WELCOME20: 0.8 },
};
