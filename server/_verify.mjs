import 'dotenv/config'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
const id = process.argv[2]
const s = await stripe.checkout.sessions.retrieve(id)
console.log('amount', s.amount_total, s.currency, JSON.stringify(s.payment_method_types))
await stripe.checkout.sessions.expire(id)
console.log('expired')
