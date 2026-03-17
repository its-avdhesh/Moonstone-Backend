const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    eventType: {
      type: String,
      enum: ["techno", "cultural", "sports"],
      required: true,
    },
     
    eventCategory: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    time: {
      type: String,
      required: true,
    },

    lastRegistrationDate: {
      type: Date,
    },

    fee: {
      type: Number,
      required: true,
      min: 0,
    },

    maxParticipants: {
      type: Number,
      required: true,
      min: 1,
    },

    minParticipants: {
      type: Number,
      required: true,
      min: 1,
    },

    clubId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Club',
    required: true
    },

    eventAt: String,
    convener: String,
    convenerNumber: String,
    organizedBy: String,
    studentCoordinator: String,
    studentNumber: String,
  },
  { timestamps: true }
);

eventSchema.index({ date: 1 });

module.exports = mongoose.model("Event", eventSchema);