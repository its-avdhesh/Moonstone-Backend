const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: true,
      trim: true,
    },

    enrollmentNumber: {
      type: String,
      required: true,
      trim: true,
    },

    studentEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },

    mobileNumber: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 10,
    },

    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },

    registrationId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    paymentProof: {
    type: String,
    required: true,
},
    utrNumber: {
        type: String,
        trim: true,
        minlength: 5,
        maxlength: 22
    },
  },
  { timestamps: true }
);

registrationSchema.index({studentEmail: 1, eventId: 1},
    {unique: true}
)

module.exports = mongoose.model("Registration", registrationSchema);