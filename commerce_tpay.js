(function($) {
  Drupal.behaviors.commerce_tpay = {
    attach: function(context, settings) {
      if (!settings.commerce_tpay || context !== document) {
        return;
      }

      var cfg = settings.commerce_tpay;
      var amount = cfg.amount;
      var key = cfg.key;
      var logo = cfg.logo;
      var merchant_order_id = cfg.order_id;
      var commerce_order_id = cfg.commerce_order_id;
      var billing_address = cfg.billing_address || {};
      var name = ((billing_address.first_name || '') + ' ' + (billing_address.last_name || '')).trim();
      var address = [
        name,
        billing_address.thoroughfare || '',
        billing_address.locality || '',
        billing_address.sub_administrative_area || '',
        billing_address.country || ''
      ].join(' ').trim();

      var options = {
        "key": key,
        "amount": amount,
        "currency": cfg.currency || "INR",
        "name": cfg.site_name || "Merchant",
        "description": "Order #" + commerce_order_id,
        "image": logo,
        "order_id": merchant_order_id,
        "handler": function(response) {
          window.location = '/capture-payment?amount=' + encodeURIComponent(amount)
            + '&order_id=' + encodeURIComponent(commerce_order_id)
            + '&response=' + encodeURIComponent(JSON.stringify(response));
          $('#tpay-payment-id').val(response.tpay_payment_id || '');
        },
        "prefill": {
          "name": name,
          "email": cfg.email || ""
        },
        "notes": {
          "address": address
        },
        "theme": {
          "color": "#F58220"
        }
      };

      var tpay1 = new Tpay(options);
      tpay1.open();

      var btn = document.getElementById("tpay-button1");
      if (btn) {
        btn.onclick = function(e) {
          e.preventDefault();
          tpay1.open();
        };
      }
    }
  };
}(jQuery));
