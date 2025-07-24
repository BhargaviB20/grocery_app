const mongoose = require('mongoose');

const GroceryItemSchema = new mongoose.Schema({
    name: String,
    price: Number,
    userId: String,
    purchased: { type: Boolean, default: false },
    category: { type: String, default: 'Other' }
});

module.exports = mongoose.model('GroceryItem', GroceryItemSchema);
