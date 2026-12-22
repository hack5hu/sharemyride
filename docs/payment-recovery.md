# Payment recovery

The mobile app saves the booking reference before opening checkout. After checkout it checks the booking and payment status, and it checks again on startup or when the app becomes active. While the outcome is unresolved, the app offers a status check and prevents another checkout for the same account.

## Backend behavior to confirm

- `/payment/checkout/{rideId}` returns `paymentRequired: false` only for bookings that need no payment. A paid checkout returns a booking ID, order ID, amount in paise, and INR currency.
- `/payment/status/{bookingId}` returns the same booking ID, `paid`, `paymentStatus`, and `bookingStatus`. The app recognizes `PAID` with `CONFIRMED` as a completed paid booking. The optional amount is treated as paise.
- Failed or cancelled attempts must reach a final cancelled or rejected booking status before the app allows another payment. These terminal responses must accurately reflect the provider's final outcome.
- Callback submission to `/payment/verify` must tolerate retries. A payment completed while the app is closed must eventually be reflected in the status endpoint even if the app never receives the checkout callback.
- Repeated checkout requests should reuse or consistently resolve an existing booking and order. The mobile tap lock cannot cover a response lost after the server creates an order.

## Release checks

Exercise checkout on a device with a delayed confirmation, a lost connection after payment, an app restart during checkout, a cancelled checkout, and a changed fare. Confirm that the booking and payment history agree with the provider's final outcome and that support can look up the displayed booking reference.
