/**
 * Centralized Booking Engine Configuration
 * Updating window.BOOKING_URL here updates all [data-booking-link] CTAs across the website.
 */
(function () {
  var BOOKING_URL =
    "https://www.secure-booking-engine.com/accounts/5FRTSy24dVUoVvTgOxzepQ/properties/dj4o_lnAFLYGGBPj3sbRrw/booking-engine/web/source/4wsctBw6Oq6j-g9XuxeRzQ/cart/rkZjvZ5TZNfoZ2bkMkp6mg/#!/rooms";
  var PANCHVATI_BOOKING_URL =
    "https://www.secure-booking-engine.com/accounts/5FRTSy24dVUoVvTgOxzepQ/properties/jc0pZMtPUeuwoNnV50rlpw/booking-engine/web/source/4wsctBw6Oq6j-g9XuxeRzQ/cart/kssKafTRRGwsGx_UKelv6Q/#!/rooms";

  window.BOOKING_URL = BOOKING_URL;
  window.DJUBO_BOOKING_URL = BOOKING_URL;
  window.PANCHVATI_BOOKING_URL = PANCHVATI_BOOKING_URL;

  function syncBookingLinks() {
    var links = document.querySelectorAll("[data-booking-link]");
    for (var i = 0; i < links.length; i++) {
      var el = links[i];
      if (el.tagName === "A") {
        el.setAttribute("href", window.BOOKING_URL);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.setAttribute("data-booking-url", window.BOOKING_URL);
      }
    }

    var panchvatiLinks = document.querySelectorAll("[data-panchvati-booking-link]");
    for (var j = 0; j < panchvatiLinks.length; j++) {
      var pEl = panchvatiLinks[j];
      if (pEl.tagName === "A") {
        pEl.setAttribute("href", window.PANCHVATI_BOOKING_URL);
        pEl.setAttribute("target", "_blank");
        pEl.setAttribute("rel", "noopener noreferrer");
      } else {
        pEl.setAttribute("data-booking-url", window.PANCHVATI_BOOKING_URL);
      }
    }
  }

  window.syncBookingLinks = syncBookingLinks;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncBookingLinks);
  } else {
    syncBookingLinks();
  }
})();
