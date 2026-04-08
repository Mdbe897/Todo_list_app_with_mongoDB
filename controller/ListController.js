const List = require("../model/List");

// GET all
const getList = async (req, res) => {
  try {
    const lists = await List.find();

    if (lists.length === 0) {
      return res.status(404).send("you have nothing today");
    }

    res.status(200).json(lists);
  } catch (error) {
    res.status(500).json(error);
  }
};

// CREATE
const createList = async (req, res) => {
  try {
    const newList = await List.create(req.body);
    res.status(201).json(newList);
  } catch (error) {
    res.status(400).json(error);
  }
};

// UPDATE
const updateList = async (req, res) => {
  try {
    const updated = await List.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).send("list not found");
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json(error);
  }
};

// DELETE
const deleteList = async (req, res) => {
  try {
    const deleted = await List.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).send("list not found");
    }

    res.status(200).send("list deleted successfully");
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = { getList, createList, updateList, deleteList };