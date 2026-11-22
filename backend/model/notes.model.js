
const mongoose = require("mongoose");

const notesSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    userID: {
      type: String,
      required: true
    },

    isArchived: {
      type: Boolean,
      default: false
    },

    isFavorite: {
      type: Boolean,
      default: false
    },

    reminderAt: {
      type: Date,
      default: null
    },

    isTodo: {
      type: Boolean,
      default: false
    },

    isCompleted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

const notesModel = mongoose.model("notes", notesSchema);

module.exports = { notesModel };
