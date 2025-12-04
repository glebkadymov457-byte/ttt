const wallet = "UQDshc_H_RAJNi5CG1oBQfUQ1lQBB6tz54Kf2h756Xp1461q";
const container = document.getElementById("list");

// Генерируем каталог
let items = [];

// ⭐ Звезды 50–1000
for(let stars=50; stars<=1000; stars+=50){
    const price = (0.65 * (stars/50)).toFixed(2);
    items.push({title: ${stars} ⭐, price});
}

// Telegram Premium
const premiumItems = [
    { title: "Telegram Premium — 1 месяц", price: 2.5 },
    { title: "Telegram Premium — 3 месяца", price: 7.5 },
    { title: "Telegram Premium — 12 месяцев", price: 36 }
];
items = items.concat(premiumItems);

// Добавляем карточки и плавно показываем
items.forEach((item, index)=>{
    let div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
        <span>${item.title} — <b>${item.price} TON</b></span>
        <button onclick="pay(${item.price})">Создать оплату</button>
    `;
    container.appendChild(div);
    // Плавное появление
    setTimeout(()=>{ div.classList.add("show"); }, index*100);
});

// Открытие CryptoBot
function pay(amount){
    const url =
        tg://resolve?domain=CryptoBot&start=send +
        &asset=TON&amount=${amount}&address=${wallet};
    window.location.href = url;
}