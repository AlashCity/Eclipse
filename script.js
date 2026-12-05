// Мобильді мәзірді ашу/жабу
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// IP, Port немесе карта нөмірін көшіру функциясы
function copyText(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        const original = btn.innerText;
        btn.innerText = 'Көшірілді!';
        btn.style.background = '#16a34a';
        setTimeout(() => {
            btn.innerText = original;
            btn.style.background = '';
        }, 1500);
    });
}

// Донат/тауар модалды терезесін ашу
function openDonateModal(rankName, rankPrice) {
    const modal = document.getElementById('donateModal');
    if (!modal) return;

    document.getElementById('modalRankName').innerText = rankName;
    document.getElementById('modalRankPrice').innerText = rankPrice;
    modal.style.display = 'flex';
    updateBuyLink();
}

// Донат модалды терезесін жабу
function closeDonateModal() {
    const modal = document.getElementById('donateModal');
    if (modal) modal.style.display = 'none';
}

// Kaspi хабарлама үлгісін және Telegram сілтемесін жаңарту
function updateBuyLink() {
    const rank = document.getElementById('modalRankName')?.innerText || '';
    const price = document.getElementById('modalRankPrice')?.innerText || '';
    const nick = document.getElementById('nickname')?.value.trim() || 'Ник';
    const mode = document.getElementById('serverMode')?.value || 'Анархия';
    const tgLink = document.getElementById('tgBuyLink');
    const kaspiPreview = document.getElementById('kaspiMessagePreview');

    const kaspiNoteText = `${nick} — ${rank}`;
    if (kaspiPreview) {
        kaspiPreview.innerText = kaspiNoteText;
    }

    if (tgLink) {
        const message = encodeURIComponent(
            `Сәлеметсіз бе! ECLIPSE серверінен төлем жасадым:\n` +
            `• Ник: ${nick}\n` +
            `• Режим: ${mode}\n` +
            `• Түрі: ${rank} (${price})\n` +
            `• Kaspi хабарлама: ${kaspiNoteText}`
        );
        tgLink.href = `https://t.me/Userovv?text=${message}`;
    }
}

document.getElementById('nickname')?.addEventListener('input', updateBuyLink);
document.getElementById('serverMode')?.addEventListener('change', updateBuyLink);

window.addEventListener('click', (e) => {
    const modal = document.getElementById('donateModal');
    if (e.target === modal) {
        closeDonateModal();
    }
});
