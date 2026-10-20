const router = require("express").Router();
const {
  getItems,
  createItem,
  deleteItem,
  likeItem,
  dislikeItem,
} = require("../controllers/clothingItems");

// CRUD routes for clothing items
router.get("/", getItems);
router.post("/", createItem);
router.delete("/:itemId", deleteItem);

// Like / Dislike routes
router.put("/:itemId/likes", likeItem);
router.delete("/:itemId/likes", dislikeItem);

module.exports = router;
