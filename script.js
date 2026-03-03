document.addEventListener('DOMContentLoaded', () => {
    // Lógica para ocultar/mostrar saldo
    const toggleBalanceBtn = document.getElementById('toggle-balance');
    const balanceValue = document.getElementById('balance-value');
    
    let isBalanceVisible = true;
    const actualBalance = "R$ 12.240,01";
    const hiddenBalance = "••••";

    toggleBalanceBtn.addEventListener('click', () => {
        isBalanceVisible = !isBalanceVisible;
        
        if (isBalanceVisible) {
            balanceValue.textContent = actualBalance;
            // Aqui você poderia trocar a imagem do olhinho aberto/fechado se quiser
            toggleBalanceBtn.querySelector('img').src = "/icons/olho.png";
        } else {
            balanceValue.textContent = hiddenBalance;
            toggleBalanceBtn.querySelector('img').src = "/icons/olho-f.png";
        }
    });

    // Opcional: Impedir rolagem elástica (overscroll) no body para dar mais cara de App
    document.body.addEventListener('touchmove', function(e) {
        if(e.target.closest('.actions-scroll') || 
           e.target.closest('.notifications-scroll') || 
           e.target.closest('.discover-scroll')) {
            // Permite o scroll horizontal nas áreas específicas
            return;
        }
        // Isso evita que a tela inteira "puxe" pros lados no mobile
    }, { passive: true });
});