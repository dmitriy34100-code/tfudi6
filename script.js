// Закрытие окна соглашения
function closeSafety() {
    document.getElementById('safety-overlay').style.fadeOut = "slow";
    document.getElementById('safety-overlay').style.display = 'none';
}

// Открытие формы покупки
function openBuy(btn) {
    const card = btn.closest('.product-card');
    card.querySelector('.buy-form').style.display = 'block';
    btn.style.display = 'none';
}

// Процесс "оплаты" и вывод данных покупателя
function processOrder(btn) {
    const card = btn.closest('.product-card');
    const inputField = card.querySelector('.buyer-input');
    const userData = inputField.value;

    if (userData.trim() === "") {
        alert("Пожалуйста, оставьте свои данные (ник или почту)!");
        return;
    }

    // Имитация успешного действия
    alert("Оплата подтверждена! Ваши данные переданы продавцу.");

    // Скрываем форму
    card.querySelector('.buy-form').style.display = 'none';

    // Показываем блок с данными для "продавца"
    const sellerBox = card.querySelector('.seller-info-box');
    const dataDisplay = card.querySelector('.res-data');
    
    sellerBox.style.display = 'block';
    dataDisplay.innerText = userData;
}

// Переключение табов (визуальное)
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});
