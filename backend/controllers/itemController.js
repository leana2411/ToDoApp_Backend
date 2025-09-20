import Item from "../models/Item.js";

// Get all items for the logged-in user
export const getItems = async (req, res) => {
  try {
    const items = await Item.find({ userId: req.user._id });
    res.json(items); // Return all tasks for this user
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create a new item for the logged-in user
export const createItem = async (req, res) => {
  try {
    const newItem = new Item({
      ...req.body,         // fields like name, description
      userId: req.user._id // associate item with logged-in user
    });
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update an item for the logged-in user
export const updateItem = async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, userId: req.user._id });
    if (!item) return res.status(404).json({ error: "Item not found" });

    // Update fields if provided
    item.name = req.body.name || item.name;
    item.description = req.body.description || item.description;

    const updatedItem = await item.save();
    res.json(updatedItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete an item for the logged-in user
export const deleteItem = async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, userId: req.user._id });
    if (!item) return res.status(404).json({ error: "Item not found" });

    await item.deleteOne();
    res.json({ message: "Item deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
