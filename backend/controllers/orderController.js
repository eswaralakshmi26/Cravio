import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

// ================= PLACE ORDER =================

const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    if (!userId || !items || items.length === 0 || !amount || !address) {
      return res.json({
        success: false,
        message: "Invalid order data",
      });
    }

    const newOrder = new orderModel({
      userId,
      items,
      amount,
      address,
      payment: true,
      paymentMethod: "Mock Payment",
      status: "Food Processing",
    });

    await newOrder.save();

    // Clear user's cart
    await userModel.findByIdAndUpdate(userId, {
      cartData: {},
    });

    console.log("✅ Order Saved:", newOrder._id);

    res.json({
      success: true,
      message: "Order placed successfully",
      orderId: newOrder._id,
    });
  } catch (error) {
    console.log("Order Error:", error);

    res.status(500).json({
      success: false,
      message: "Error placing order",
    });
  }
};

// ================= USER ORDERS =================

const userOrders = async (req, res) => {
  try {
    const orders = await orderModel
      .find({ userId: req.body.userId })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: orders,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error fetching orders",
    });
  }
};

// ================= ADMIN - ALL ORDERS =================

const listOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({}).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: orders,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error fetching orders",
    });
  }
};

// ================= UPDATE STATUS =================

const updateStatus = async (req, res) => {
  try {
    await orderModel.findByIdAndUpdate(req.body.orderId, {
      status: req.body.status,
    });

    res.json({
      success: true,
      message: "Status Updated Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error updating status",
    });
  }
};


// ---------------Cancel Order ---------------

const cancelOrder = async (req, res) => {

    try {

        await orderModel.findByIdAndDelete(req.body.orderId);

        res.json({
            success: true,
            message: "Order Cancelled Successfully"
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: "Error Cancelling Order"
        });

    }

};

//-------------export -----------------------------
export {
  placeOrder,
  userOrders,
  listOrders,
  updateStatus,
  cancelOrder
};