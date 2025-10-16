import mongoose from "mongoose";
const paymentSchema = new mongoose.Schema(
    {
        rental: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Rental",
            required: true,
            index: true,
        },
        amount: {
            type: Number,
            required: true,
            min: 0,
        },
        paymentDate: {
            type: Date,
            required: true,
            default: Date.now,
            index: true,
        },
        paymentMethod: {
            type: String,
            enum: ["credit card", "debit card", "paypal", "bank transfer"],
            required: true,
        },  
        status: {
            type: String,
            enum: ["pending", "completed", "failed"],
            default: "pending",
            index: true,
        },
    },
    { timestamps: true }    
);
const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
