import asyncHandler from "express-async-handler"
import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
const processPayment = asyncHandler(async (req, res) => {
  const { amount, currency, paymentMethodId } = req.body
    try {
        const paymentIntent = await stripe.paymentIntents.create({
            amount,
            currency,
            payment_method: paymentMethodId,
            confirm: true,
        })
        res.status(200).json({ success: true, paymentIntent })
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
})
export { processPayment }
