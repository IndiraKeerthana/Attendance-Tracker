const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (typeof secret !== "string" || secret.length < 32 || !secret.trim()) {
    throw new Error("Set JWT_SECRET to a private random value of at least 32 characters.");
  }
  return secret;
};

module.exports = { getJwtSecret };
