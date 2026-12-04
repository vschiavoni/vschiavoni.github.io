// Keep the sticky sidebar and section headings below the masthead.
jQuery(function ($) {
  var masthead = document.querySelector(".masthead");
  var root = document.documentElement;

  function updateMastheadHeight() {
    root.style.setProperty("--masthead-height", masthead.offsetHeight + "px");
  }

  updateMastheadHeight();
  if (window.ResizeObserver) {
    new ResizeObserver(updateMastheadHeight).observe(masthead);
  } else {
    window.addEventListener("resize", updateMastheadHeight);
  }

  $("a").smoothScroll("options", {
    beforeScroll: function (options) {
      options.offset = -parseFloat(window.getComputedStyle(root).scrollPaddingTop);
    }
  });

  $("#site-nav .hidden-links").on("click", "a", function () {
    $("#site-nav .hidden-links").addClass("hidden");
    $("#site-nav button").removeClass("close");
  });
});
