const GroceryItem = require('../models/GroceryItem');

exports.addItem = async (req, res) => {
    console.log('addItem req.body:', req.body);
    const { name, price, category } = req.body;
    const item = await GroceryItem.create({ name, price, category, userId: req.user.id });
    res.json(item);
};

exports.getItems = async (req, res) => {
    const items = await GroceryItem.find({ userId: req.user.id });
    res.json(items);
};

exports.getPurchaseHistory = async (req, res) => {
    const items = await GroceryItem.find({ userId: req.user.id, purchased: true });
    res.json(items);
};

exports.deleteItem = async (req, res) => {
    try {
        const item = await GroceryItem.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
        if (!item) {
            return res.status(404).json({ message: "Item not found" });
        }
        res.json({ message: "Item deleted" });
    } catch (err) {
        res.status(500).json({ message: "Error deleting item" });
    }
};

exports.updateItem = async (req, res) => {
    const { id } = req.params;
    console.log('PUT /api/grocery/:id called with id:', id);
    console.log('Request body:', req.body);
    console.log('User ID:', req.user.id);
    
    const { name, price, purchased, category } = req.body;
    const updateFields = {};
    if (name !== undefined) updateFields.name = name;
    if (price !== undefined) updateFields.price = price;
    if (purchased !== undefined) updateFields.purchased = purchased;
    if (category !== undefined) updateFields.category = category;
    
    console.log('Update fields:', updateFields);
    
    try {
        const item = await GroceryItem.findOneAndUpdate(
            { _id: id, userId: req.user.id },
            updateFields,
            { new: true }
        );
        if (!item) {
            console.log('Item not found for ID:', id);
            return res.status(404).json({ message: 'Item not found' });
        }
        console.log('Updated item:', item);
        res.json(item);
    } catch (err) {
        console.error('Error updating item:', err);
        res.status(500).json({ message: 'Error updating item', error: err.message });
    }
};
