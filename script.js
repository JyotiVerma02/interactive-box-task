const radios = document.querySelectorAll('input[name="salary"]');
const total = document.getElementById('totalSalary');

radios.forEach(radio => {
  radio.addEventListener('change', () => {
    total.textContent = '₹' + radio.value;
  });
});
