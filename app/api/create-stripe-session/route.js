export const runtime = "nodejs";
import Stripe from "stripe";

export async function POST(req) {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
      apiVersion: "2022-11-15", // Optional but recommended
    });

    const {
      amount,
      carId,
      successUrl,
      cancelUrl,
      startDate,
      endDate,
      fullName,
      phone,
      email,
      state,
      city,
      address,
      idNumber,
      deliveryPreference,
    } = await req.json();

    if (
      !amount ||
      !carId ||
      !successUrl ||
      !cancelUrl ||
      !startDate ||
      !endDate ||
      (deliveryPreference === "DELIVERY" && !address)
    ) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400 }
      );
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "ngn",
            product_data: {
              name: `Car Booking: ${carId}`,
            },
            unit_amount: amount, // Make sure it's in kobo (e.g., 500000 for ₦5000)
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${successUrl}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl,
      metadata: {
        carId,
        startDate,
        endDate,
        fullName: fullName || "",
        phone: phone || "",
        email: email || "",
        state: state || "",
        city: city || "",
        address: address || "",
        idNumber: idNumber || "",
        deliveryPreference: deliveryPreference || "PICKUP",
      },
    });

    return new Response(JSON.stringify({ id: session.id, url: session.url }), {
      status: 200,
    });
  } catch (error) {
    console.error("Stripe Error:", error); // Add this
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
