// GET /api/health -> tells the owner dashboard whether live saving is connected
const { redis } = require("./_lib");
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try { await redis("PING"); res.status(200).json({ db: true }); }
  catch (e) { res.status(200).json({ db: false, error: e.message === "DB_NOT_CONFIGURED" ? "Live saving is NOT working: database not connected. Follow SETUP.md step 1, then Redeploy." : "Live saving is NOT working: database error." }); }
};
