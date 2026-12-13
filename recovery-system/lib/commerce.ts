/**
 * Sales switch.
 *
 * Noctip does not hold stock yet. While this is true the product page shows a
 * waitlist instead of add-to-cart and checkout refuses to take money.
 * Flip it to false the moment there are real units to ship.
 */
export const SALES_PAUSED = false
