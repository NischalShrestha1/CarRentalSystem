import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
    {
    make: {
      type: String,
      required: [true, "Please enter car name"],
    },
    model: {
      type: String,
      required: [true, "Please enter car model"],
    },
    year: {
      type: Number,
      required: [true, "Please enter car year"],
        min: 1886,
        max: new Date().getFullYear() + 1,
    },
    color: {
        type: String,
        required: [true, "Please enter car color"],
    },
    rentalPricePerDay: {
        type: Number,
        required: [true, "Please enter rental price per day"],
        min: 0,
    },
    dailyprice: {
        type: Number,
        required: [true, "Please enter daily price"],
        min: 0,
    },
    status: {
        type: String,
        enum: ["available", "not available"],
        default: "available",
    },
    seatcapacity: {
        type: Number,
        enum: [1, 2, 3, 4, 5],
        default: 1,
    },
    transmission: {
        type: String,
        enum: ["manual", "automatic"],
        default: "manual",
    },
    fueltype: {
        type: String,
        enum: ["petrol", "diesel", "electric", "hybrid"],
        default: "petrol",
    },
    description: {
        type: String,
        maxlength: 500,
        default: "",
    },
    location: {
        type: String,
        required: [true, "Please enter car location"],
    },
    laltitude: {
        type: Number,
        required: [true, "Please enter car latitude"],
        min: -90,
        max: 90,
    },
    longitude: {
        type: Number,
        required: [true, "Please enter car longitude"],
        min: -180,
        max: 180,
    },
    imageUrl: {
        type: String,
        required: [true, "Please enter car image URL"],
        match: [/^https?:\/\/.+\.(jpg|jpeg|png|webp|avif|gif|svg)$/, "Please enter a valid image URL"],
    },
    isAvailable: {
        type: Boolean,
        default: true,
    },
    },
    {timestamps: true }  
);

const Car = mongoose.model("Car", carSchema);
export default Car;
