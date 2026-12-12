CONTENTS OF THIS FILE
---------------------

 * Introduction
 * Requirements
 * Installation
 * Configuration
 * Support

INTRODUCTION
------------
This module integrates the Tpay Payment Gateway (UPI, QR, cards, netbanking,
and crypto) with Drupal Commerce.

REQUIREMENTS
------------
* Drupal 7.x
* Drupal Commerce module (`commerce`, `commerce_payment`, `commerce_order`)
* PHP 5.6+ with `php-curl` and `php-json` extensions

INSTALLATION
------------
1. Copy the entire `tpay-drupal` folder to your Drupal modules
   directory (e.g. `sites/all/modules/commerce_tpay`).
   The Tpay PHP SDK is already bundled under `libraries/tpay-php/`.
   (Optional) If installing via Composer, run `composer update` in the module
   directory.
2. Log in to Drupal Admin -> **Modules** (`admin/modules`), locate **Commerce
   Tpay**, enable it, and click **Save configuration**.

GET YOUR API CREDENTIALS
------------------------
Obtain your **Key ID** and **Key Secret** from:
https://21t.cc/payment-gateway/apis/apikey

CONFIGURATION
-------------
1. Navigate to **Store -> Configuration -> Payment methods**
   (`admin/commerce/config/payment-methods`).
2. Enable the **TPay** payment method rule and click **Edit** on the payment
   action.
3. Enter your **Key ID** and **Key Secret** from
   https://21t.cc/payment-gateway/apis/apikey.
4. Select **Base URI**: choose **Test** for sandbox testing or **Production**
   for live payments.
5. Click **Save**.

SUPPORT
-------
Visit https://support.21t.cc or https://21t.cc for support requests.
