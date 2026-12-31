$(function () {
  $("#year").text(new Date().getFullYear());
  $(".card").hide().fadeIn(700);
  $("#toggle").on("click", function () { $("#skills").slideToggle(); });
  $("#copy").on("click", function () {
    navigator.clipboard.writeText("srushtinagaraj363@gmail.com")
      .then(function () { $("#msg").text("Email copied!"); })
      .catch(function () { $("#msg").text("Could not copy. Please copy it manually."); });
  });
});
