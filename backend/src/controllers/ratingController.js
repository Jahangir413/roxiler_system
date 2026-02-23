const { Rating } = require('../models');

const submitRating = async (req, res) => {
  const userId = req.user.id;
  const { storeId, score } = req.body;
  try {
    let rating = await Rating.findOne({ where: { userId, storeId } });
    if (rating) {
      rating.score = score;
      await rating.save();
    } else {
      rating = await Rating.create({ userId, storeId, score });
    }
    res.json(rating);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getUserRating = async (req, res) => {
  const userId = req.user.id;
  const storeId = req.params.storeId;
  const rating = await Rating.findOne({ where: { userId, storeId } });
  res.json(rating);
};

module.exports = { submitRating, getUserRating };