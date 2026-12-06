(function () {
  var form = document.getElementById("quote-wizard");
  if (!form) return;

  var steps = Array.prototype.slice.call(form.querySelectorAll("[data-step]"));
  if (!steps.length) return;

  var nextButton = form.querySelector("[data-wizard-next]");
  var backButton = form.querySelector("[data-wizard-back]");
  var submitButton = form.querySelector("[data-wizard-submit]");
  var progress = form.querySelector("[data-wizard-progress]");
  var index = 0;

  var show = function (nextIndex, moveFocus) {
    index = nextIndex;
    steps.forEach(function (step, stepIndex) {
      var current = stepIndex === index;
      step.hidden = !current;
      if (current && moveFocus) {
        var focusable = step.querySelector("input, select, textarea, button");
        if (focusable) focusable.focus();
      }
    });
    if (backButton) backButton.hidden = index === 0;
    if (nextButton) nextButton.hidden = index === steps.length - 1;
    if (submitButton) submitButton.hidden = index !== steps.length - 1;
    if (progress) {
      progress.textContent = "Step " + (index + 1) + " of " + steps.length;
    }
    var place = form.querySelector("[data-place-fields]");
    var placeChoice = form.querySelector('input[name="where"]:checked');
    if (place) {
      place.hidden = !(placeChoice && placeChoice.value === "on-site");
    }
  };

  form.classList.add("is-wizard");
  if (nextButton) {
    nextButton.addEventListener("click", function () {
      var fields = steps[index].querySelectorAll("input, select, textarea");
      var valid = true;
      fields.forEach(function (field) {
        if (field.closest("[hidden]")) return;
        if (typeof field.reportValidity === "function" && !field.reportValidity()) valid = false;
      });
      if (valid && index < steps.length - 1) show(index + 1, true);
    });
  }
  if (backButton) {
    backButton.addEventListener("click", function () {
      if (index > 0) show(index - 1, true);
    });
  }
  form.addEventListener("change", function (event) {
    var target = event.target;
    if (target && target.name === "where") show(index, false);
  });
  show(0, false);
})();
