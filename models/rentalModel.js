import mongoose from "mongoose";
const rentalSchema = new mongoose.Schema(
    {
        car: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Car",
            required: true,
            index: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true, 
            index: true,
        },
        rentalStartDate: {
            type: Date,
            required: true,
        },
        rentalEndDate: {
            type: Date,
            required: true,
            validate: {
                validator: function(value) {
                    return value > this.rentalStartDate;    
                },
                message: "Rental end date must be after rental start date",
            },
        },
        totalPrice: {
            type: Number,
            required: true,
            min: 0,
        },
        status: {
            type: String,
            enum: ["booked", "ongoing", "completed", "canceled"],
            default: "booked",
            index: true,
        },
    },
    { timestamps: true }
);
const Rental = mongoose.model("Rental", rentalSchema);
export default Rental;
