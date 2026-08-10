const dateInput = document.querySelector('#date');
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
dateInput.min = today.toISOString().slice(0, 10);
dateInput.value = dateInput.min;

document.querySelector('#booking-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const guests = document.querySelector('#guests').value;
  document.querySelector('#form-message').textContent = `已为 ${guests} 记录候选餐桌，请致电 021 6288 0916 完成预订。`;
});
