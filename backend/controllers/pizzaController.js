const Pizza = require("../models/Pizza");

exports.getPizzas = async (req, res) => {
  try {
    const pizzas = await Pizza.find();
    res.json(pizzas);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

exports.addPizza = async (req, res) => {
  try {
    const { name, description, price, image } = req.body;
    const newPizza = new Pizza({ name, description, price, image });
    await newPizza.save();
    res.status(201).json(newPizza);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
