// Rolagem suave para as seções
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Observador de elementos para animações
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            entry.target.classList.remove('show');
        }
    });
});

const hiddenElements = document.querySelectorAll('.benefit-card, .step, .testimonial-card, .features-list li, .pricing-card');
hiddenElements.forEach((el) => observer.observe(el));

// Gerenciamento de seleção de planos
document.addEventListener('DOMContentLoaded', function() {
    // Verifica se há um plano selecionado no localStorage
    const selectedPlan = localStorage.getItem('selectedPlan');
    
    // Se houver um plano selecionado, marca visualmente
    if (selectedPlan) {
        highlightSelectedPlan(selectedPlan);
        showSuccessMessage(`Plano ${selectedPlan} ativado com sucesso!`);
    }

    // Adiciona eventos aos botões de seleção de plano
    document.querySelectorAll('.pricing-card .btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const card = this.closest('.pricing-card');
            const planName = card.querySelector('h3').textContent;
            const currentSelected = localStorage.getItem('selectedPlan');
            
            // Se já houver um plano selecionado, pede confirmação para mudar
            if (currentSelected && currentSelected !== planName) {
                if (confirm(`Você já tem o plano ${currentSelected} ativo. Deseja mudar para o plano ${planName}?`)) {
                    selectPlan(planName);
                }
            } else {
                selectPlan(planName);
            }
        });
    });
});

function selectPlan(planName) {
    // Salva no localStorage
    localStorage.setItem('selectedPlan', planName);
    
    // Atualiza a interface
    highlightSelectedPlan(planName);
    
    // Mostra mensagem de sucesso
    showSuccessMessage(`Plano ${planName} ativado com sucesso!`);
    
    // Rola para o topo para ver a mensagem
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function highlightSelectedPlan(planName) {
    // Remove destaque de todos os planos
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.classList.remove('selected-plan');
    });
    
    // Adiciona destaque ao plano selecionado
    document.querySelectorAll('.pricing-card').forEach(card => {
        if (card.querySelector('h3').textContent === planName) {
            card.classList.add('selected-plan');
        }
    });
}

function showSuccessMessage(message) {
    // Remove mensagens anteriores
    const oldMessage = document.querySelector('.success-message');
    if (oldMessage) oldMessage.remove();
    
    // Cria a mensagem
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div class="message-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Insere no início do body
    document.body.insertBefore(successMessage, document.body.firstChild);
    
    // Remove após 5 segundos
    setTimeout(() => {
        successMessage.style.opacity = '0';
        setTimeout(() => successMessage.remove(), 300);
    }, 5000);
}