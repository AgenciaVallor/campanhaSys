document.addEventListener('DOMContentLoaded', () => {
    // 1. AOS Initialization
    AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60
    });

    // 2. Navbar Scroll Behavior
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 3. Counter Up Logic
    const animateValue = (obj, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start).toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endValue = parseInt(target.getAttribute('data-count'));
                animateValue(target, 0, endValue, 2000);
                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.kpi-value').forEach(v => counterObserver.observe(v));

    // 4. Features Tabs Logic
    const featuresData = {
        crm: {
            title: "CRM de Eleitores",
            headline: "Conheça cada eleitor pelo nome, bairro e intenção de voto.",
            body: "Cadastre eleitores com nome, telefone, ocupação, categoria e status no funil. Registre cada interação — visita, ligação, WhatsApp, reunião — com histórico completo.",
            benefits: [
                "Funil completo: Não Contatado → Voto Confirmado",
                "Link público para cadastro porta a porta sem login",
                "Análise de Persona por IA com base no perfil"
            ],
            statValue: "12.450",
            statLabel: "Eleitores gerenciados"
        },
        mapa: {
            title: "Mapa Estratégico",
            headline: "Veja onde estão seus votos. E onde você está perdendo terreno.",
            body: "Heatmap por bairro com dados reais do TSE. Visualize potencial eleitoral, cadastros realizados e votos confirmados por território.",
            benefits: [
                "Dados do TSE integrados para eleições 2026",
                "Polígonos reais de bairros com geolocalização",
                "Identifica zonas quentes e frias em segundos"
            ],
            statValue: "100%",
            statLabel: "Cobertura territorial TSE"
        },
        equipe: {
            title: "Gestão de Equipe",
            headline: "Sua equipe tem meta. Você tem visibilidade total.",
            body: "Hierarquia clara: Candidato → Coordenador → Liderança. Cada membro com meta de votos e prazo. Acompanhe em tempo real quem entrega.",
            benefits: [
                "Hierarquia em árvore com níveis de acesso",
                "Metas individuais com acompanhamento diário",
                "Gamificação: ranking de produção da equipe"
            ],
            statValue: "3.2x",
            statLabel: "Aumento de produtividade"
        },
        ia: {
            title: "Estúdio IA Político",
            headline: "Seu redator político disponível 24 horas por dia.",
            body: "Gera discursos, posts, roteiros para vídeo e respostas para eleitores — tudo no tom de voz do candidato, com persuasão política.",
            benefits: [
                "Adaptado por plataforma: Instagram, WhatsApp",
                "Gatilhos mentais e estrutura de persuasão",
                "Motor Google Gemini com prompt especializado"
            ],
            statValue: "10x",
            statLabel: "Mais conteúdo produzido"
        },
        comunicacao: {
            title: "Comunicação Segmentada",
            headline: "Mensagem certa. Para o eleitor certo. Na hora certa.",
            body: "Crie campanhas de mensagem com filtros por status no funil, cidade e bairro. Agende disparos em massa para o segmento exato.",
            benefits: [
                "Filtros por funil e território",
                "Agendamento de disparos em massa",
                "Integração direta com ferramenta de envio"
            ],
            statValue: "87%",
            statLabel: "Taxa de abertura média"
        },
        whatsapp: {
            title: "Fidelidade WhatsApp IA",
            headline: "Você sabe quem está realmente do seu lado?",
            body: "O sistema analisa o histórico de conversa via IA e calcula um score de fidelidade de 0 a 100. Classifica eleitores em Pró ou Indeciso.",
            benefits: [
                "Score de 0 a 100 por eleitor",
                "Análise automática de sentimento e intenção",
                "Integração com principais APIs do mercado"
            ],
            statValue: "0–100",
            statLabel: "Score de fidelidade IA"
        }
    };

    const tabs = document.querySelectorAll('.feature-tab');
    const detailPanel = document.getElementById('feature-detail');
    const title = document.getElementById('feature-title');
    const headline = document.getElementById('feature-headline');
    const body = document.getElementById('feature-body');
    const benefitsList = document.getElementById('feature-benefits');
    const statValue = document.getElementById('feature-stat-value');
    const statLabel = document.getElementById('feature-stat-label');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const feature = tab.getAttribute('data-feature');
            const data = featuresData[feature];

            // Update tabs
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Animate content change
            detailPanel.classList.remove('animate-in');
            void detailPanel.offsetWidth; // trigger reflow
            detailPanel.classList.add('animate-in');

            // Update content
            title.textContent = data.title;
            headline.textContent = data.headline;
            body.textContent = data.body;
            statValue.textContent = data.statValue;
            statLabel.textContent = data.statLabel;

            benefitsList.innerHTML = data.benefits.map(b => `<li><i class="fas fa-check"></i> ${b}</li>`).join('');
        });
    });

    // 5. Hero Chart (Chart.js)
    const ctx = document.getElementById('hero-chart').getContext('2d');

    const chartData = {
        labels: ["D-15", "D-14", "D-13", "D-12", "D-11", "D-10", "D-9", "D-8", "D-7", "D-6", "D-5", "D-4", "D-3", "D-2", "Hoje"],
        datasets: [{
            label: "Crescimento de Cadastros",
            data: [120, 145, 132, 178, 210, 198, 245, 312, 289, 367, 401, 445, 478, 523, 580],
            borderColor: '#C9A84C',
            borderWidth: 2,
            fill: true,
            backgroundColor: (context) => {
                const chart = context.chart;
                const { ctx, chartArea } = chart;
                if (!chartArea) return null;
                const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                gradient.addColorStop(0, 'rgba(201, 168, 76, 0.25)');
                gradient.addColorStop(1, 'rgba(201, 168, 76, 0)');
                return gradient;
            },
            tension: 0.4,
            pointRadius: 0
        }]
    };

    new Chart(ctx, {
        type: 'line',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: {
                        color: 'rgba(255,255,255,0.25)',
                        font: { family: 'DM Mono', size: 9 }
                    }
                },
                y: {
                    display: false
                }
            }
        }
    });

    // 6. Dashboard Charts Logic
    const initDashboardCharts = () => {
        // Funnel Chart
        const funnelCtx = document.getElementById('funnel-chart').getContext('2d');
        new Chart(funnelCtx, {
            type: 'bar',
            data: {
                labels: ["Não Contatado", "1º Contato", "Indeciso", "Voto Confirmado", "Engajado"],
                datasets: [{
                    data: [3200, 2100, 890, 3847, 1240],
                    backgroundColor: ["#2A3A8C", "#3D52B0", "#6B7FCC", "#C9A84C", "#E2C46E"],
                    borderRadius: 6
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: 'rgba(255,255,255,0.35)' } },
                    y: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.7)' } }
                }
            }
        });

        // Growth Chart
        const growthCtx = document.getElementById('growth-chart').getContext('2d');
        new Chart(growthCtx, {
            type: 'line',
            data: {
                labels: Array.from({ length: 30 }, (_, i) => `D-${30 - i}`),
                datasets: [{
                    data: [80, 95, 88, 120, 145, 132, 178, 210, 198, 245, 312, 289, 367, 401, 445, 478, 523, 498, 540, 580, 612, 589, 640, 671, 698, 720, 745, 710, 780, 847],
                    borderColor: '#C9A84C',
                    backgroundColor: 'rgba(201,168,76,0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { display: false },
                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: 'rgba(255,255,255,0.35)' } }
                }
            }
        });

        // Territory Chart
        const territoryCtx = document.getElementById('territory-chart').getContext('2d');
        new Chart(territoryCtx, {
            type: 'bar',
            data: {
                labels: ["Centro", "Aldeota", "Meireles", "Benfica", "Messejana", "Pajuçara", "Montese", "B. Jardim"],
                datasets: [{
                    data: [620, 480, 390, 540, 310, 420, 280, 350],
                    backgroundColor: (ctx) => ctx.index === 0 ? '#C9A84C' : '#2A3A8C',
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.7)' } },
                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: 'rgba(255,255,255,0.35)' } }
                }
            }
        });
    };

    const chartsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            initDashboardCharts();
            chartsObserver.unobserve(entries[0].target);
        }
    }, { threshold: 0.1 });

    document.querySelectorAll('#charts-dashboard').forEach(el => chartsObserver.observe(el));

    // 7. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all
            faqItems.forEach(i => i.classList.remove('active'));

            // Toggle clicked
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});
