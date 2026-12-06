(function () {
  var params = new URLSearchParams(window.location.search);
  var fields = document.querySelectorAll("[data-prefill]");
  fields.forEach(function (field) {
    var key = field.getAttribute("data-prefill");
    if (!key) return;
    var value = params.get(key);
    if (!value) return;
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
      if (!field.value) field.value = value;
    }
    if (field instanceof HTMLSelectElement) {
      var match = Array.prototype.some.call(field.options, function (option) {
        return option.value === value;
      });
      if (match) field.value = value;
    }
  });
})();
