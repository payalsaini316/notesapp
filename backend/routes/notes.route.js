
const express = require("express");
const mongoose = require("mongoose");
const { notesModel } = require("../model/notes.model");

const notesRouter = express.Router();

// CREATE NOTE
notesRouter.post("/create", async (req, res) => {
  const { title, description, isTodo, reminderAt } = req.body;

  try {
    if (!title || !description) {
      return res.status(400).send({
        msg: "Title and description are required"
      });
    }

    const note = new notesModel({
      title,
      description,
      userID: req.userID,
      isTodo: Boolean(isTodo),
      reminderAt: reminderAt || null
    });

    await note.save();

    res.status(201).send({
      msg: "Note Created Successfully",
      note
    });
  } catch (error) {
    res.status(500).send({
      msg: "Can't Create Note",
      error: error.message
    });
  }
});

// READ ALL NOTES
notesRouter.get("/read", async (req, res) => {
  try {
    const notes = await notesModel.find({
      userID: req.userID
    }).sort({ createdAt: -1 });

    res.send(notes);
  } catch (error) {
    res.status(500).send({
      msg: "Can't Read Notes",
      error: error.message
    });
  }
});

// READ NOTE BY ID
notesRouter.get("/read/:id", async (req, res) => {
  const { id } = req.params;

  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).send({ msg: "Invalid Note ID" });
    }

    const note = await notesModel.findOne({
      _id: id,
      userID: req.userID
    });

    if (!note) {
      return res.status(404).send({ msg: "Note Not Found" });
    }

    res.send(note);
  } catch (error) {
    res.status(500).send({
      msg: "Can't Read Note",
      error: error.message
    });
  }
});

// UPDATE NOTE
notesRouter.patch("/update/:id", async (req, res) => {
  const { id } = req.params;

  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).send({ msg: "Invalid Note ID" });
    }

    const allowedFields = [
      "title",
      "description",
      "isArchived",
      "isFavorite",
      "reminderAt",
      "isTodo",
      "isCompleted"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    });

    if (updates.reminderAt === "") {
      updates.reminderAt = null;
    }

    const note = await notesModel.findOneAndUpdate(
      {
        _id: id,
        userID: req.userID
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!note) {
      return res.status(404).send({ msg: "Note Not Found" });
    }

    res.send({
      msg: "Note Updated Successfully",
      note
    });
  } catch (error) {
    res.status(500).send({
      msg: "Can't Update Note",
      error: error.message
    });
  }
});

// DELETE NOTE
notesRouter.delete("/delete/:id", async (req, res) => {
  const { id } = req.params;

  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).send({ msg: "Invalid Note ID" });
    }

    const note = await notesModel.findOneAndDelete({
      _id: id,
      userID: req.userID
    });

    if (!note) {
      return res.status(404).send({ msg: "Note Not Found" });
    }

    res.send({
      msg: "Note Deleted Successfully"
    });
  } catch (error) {
    res.status(500).send({
      msg: "Can't Delete Note",
      error: error.message
    });
  }
});

module.exports = { notesRouter };
