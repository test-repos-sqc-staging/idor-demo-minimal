const express = require("express");
const { coupons } = require("../config");
const { orders } = require("../data/store");

const router = express.Router();

router.post("/:id/coupon", (req, res) => {
  const order = orders[req.params.id];
  if (!order) return res.sendStatus(404);
  if (order.ownerId !== req.user.id) return res.sendStatus(403);
  if (order.couponUsed) {
    return res.status(409).json({ error: "Coupon already redeemed" });
  }
  if (order.status === "fulfilled") {
    return res.status(409).json({ error: "Order already fulfilled" });
  }

  const discount = coupons[req.body.code];
  if (!discount) {
    return res.status(400).json({ error: "Invalid coupon" });
  }

  order.total *= discount;
  order.couponUsed = true;
  res.json(order);
});

router.post("/:id/fulfill", (req, res) => {
  const order = orders[req.params.id];
  if (!order) return res.sendStatus(404);
  if (order.ownerId !== req.user.id) return res.sendStatus(403);
  if (order.paymentStatus !== "paid") {
    return res.status(409).json({ error: "Order has not been paid" });
  }

  order.status = "fulfilled";
  res.json(order);
});

module.exports = router;
