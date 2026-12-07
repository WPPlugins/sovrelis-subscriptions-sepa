=== Sovrelis Subscriptions & SEPA ===
Contributors: sovrelis
Tags: woocommerce, subscriptions, sepa, stripe, recurring payments
Requires at least: 6.4
Tested up to: 7.1
Requires PHP: 8.1
WC requires at least: 8.5
WC tested up to: 11.3
Stable tag: 1.0.0
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Lightweight HPOS-compatible WooCommerce subscription engine with strict SEPA Direct Debit filtering, mixed-cart guard, and SEPA mandate compliance.

== Description ==

**Sovrelis Subscriptions & SEPA** is a native WooCommerce subscription engine built for speed, High-Performance Order Storage (HPOS) compatibility, and SEPA Direct Debit compliance across France and Europe.

= Key Features =

* **Native HPOS architecture:** dedicated `wp_sovrelis_subscriptions` relational table with zero reliance on legacy `wp_posts`.
* **Flexible recurring schedules:** configurable billing intervals and periods (daily, weekly, monthly, or yearly) on simple and variable products.
* **Mixed-cart guard:** automatically prevents mixing a SEPA subscription with a one-time purchase in the same cart.
* **Strict payment gateway filtering:** displays only SEPA Direct Debit for subscription checkouts while keeping Credit Card and other gateways available on one-time orders (compatible with WooCommerce Stripe 11.2+ and Block Checkout).
* **SEPA mandate legal notice & timestamped proof:** displays the recurring mandate authorization before checkout submission and stores UTC timestamp + customer IP on the HPOS order.
* **Automated renewals:** creates subscriptions upon payment completion and schedules recurring off-session SEPA debits via WooCommerce Action Scheduler.
* **Admin & My Account portal:** manage subscriptions under *WooCommerce > SEPA Subscriptions* and let customers view and cancel subscriptions under *My Account > SEPA Subscriptions*.

= Optional Pro Add-on =

An optional companion add-on is available at [sovrelis.fr](https://sovrelis.fr) for advanced B2B workflows: automatic 1st-of-month billing alignment with proration, sign-up fees, free trials, automated Day +3 / Day +7 failed-payment retries, and self-service plan switching or IBAN updates.

== Installation ==

1. Upload the plugin folder to `/wp-content/plugins/sovrelis-subscriptions-sepa/` or install the `.zip` file via *Plugins > Add New*.
2. Activate the plugin in WordPress.
3. Configure checkout rules under *WooCommerce > Settings > Sovrelis SEPA*.
4. Enable *SEPA Subscription* in the *Product Data* panel on your subscription products.

== Changelog ==

= 1.0.0 =
* Initial release compatible with WordPress 6.4+, PHP 8.1+, WooCommerce HPOS, and Stripe Block Checkout.