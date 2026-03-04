document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculateBtn');
    const backBtn = document.getElementById('backBtn');
    const inputView = document.getElementById('inputView');
    const resultView = document.getElementById('resultView');
    const heroGraphic = document.getElementById('heroGraphic');
    const errorMessage = document.getElementById('errorMessage');
    const calculatorCard = document.querySelector('.calculator-card');

    calculateBtn.addEventListener('click', () => {
        // Get Inputs
        const name = document.getElementById('internName').value.trim();
        const designation = document.getElementById('designation').value.trim();
        const monthInput = document.getElementById('monthSelection').value;
        const month = parseInt(monthInput);
        const prevRevenue = parseFloat(document.getElementById('prevMonthRevenue').value) || 0;
        const currRevenue = parseFloat(document.getElementById('currMonthRevenue').value) || 0;

        // Validation
        if (!name || !designation || !monthInput) {
            errorMessage.textContent = 'Please fill in all mandatory fields.';
            errorMessage.style.animation = 'shake 0.4s ease';
            setTimeout(() => errorMessage.style.animation = '', 400);
            return;
        }
        errorMessage.textContent = '';

        // Salary Logic
        const BASE_SALARY = 8000;
        let requiredRevenue = 0;

        if (month >= 1 && month <= 3) {
            requiredRevenue = 40000;
        } else if (month >= 4 && month <= 5) {
            requiredRevenue = 60000;
        } else if (month === 6) {
            requiredRevenue = 80000;
        }

        const totalRevenue = prevRevenue + currRevenue;
        let paidBaseSalary = 0;
        let incentive = 0;
        const resRevenueLabel = document.getElementById('resRevenueLabel');

        // Default Label
        resRevenueLabel.textContent = "Total Revenue";

        // Logic Priority Order
        if (prevRevenue === 0) {
            // Priority Case: No Pending Revenue
            resRevenueLabel.textContent = "Current Month Only";

            // Stipend Priority
            if (currRevenue >= requiredRevenue) {
                paidBaseSalary = BASE_SALARY;
            }
            // 💰 Mandatory 10% Incentive on Current Revenue
            incentive = currRevenue * 0.10;
        } else {
            // Standard Case: With Pending Revenue
            if (currRevenue >= requiredRevenue) {
                paidBaseSalary = BASE_SALARY;
            }
            // 💰 Mandatory 10% Incentive on Total Revenue
            incentive = totalRevenue * 0.10;
        }

        const finalSalary = paidBaseSalary + incentive;

        // Populate Results
        document.getElementById('resName').textContent = name;
        document.getElementById('resDesignation').textContent = designation;
        document.getElementById('resMonth').textContent = `Month ${month}`;
        document.getElementById('resTotalGenerated').textContent = formatCurrency(prevRevenue === 0 ? currRevenue : totalRevenue);
        document.getElementById('resRequired').textContent = formatCurrency(requiredRevenue);
        document.getElementById('resBaseSalary').textContent = formatCurrency(paidBaseSalary);
        document.getElementById('resIncentive').textContent = formatCurrency(incentive);

        const finalSalaryEl = document.getElementById('resFinalSalary');
        finalSalaryEl.textContent = formatCurrency(finalSalary);

        // Status Feedback
        const statusIcon = document.getElementById('statusIcon');
        const statusTitle = document.getElementById('statusTitle');
        const statusBadge = document.getElementById('salaryStatusBadge');

        if (prevRevenue === 0) {
            // Special Case: No Pending Revenue
            if (currRevenue >= requiredRevenue) {
                statusIcon.textContent = '✅';
                statusTitle.textContent = 'MILESTONE ACHIEVED';
                statusTitle.style.color = '#34d399';
                statusBadge.textContent = '✅ Stipend calculated based only on current month performance.';
                statusBadge.className = 'final-status-badge status-met';
                finalSalaryEl.style.color = '#34d399';
            } else {
                statusIcon.textContent = 'ℹ️';
                statusTitle.textContent = 'PARTIAL CREDIT';
                statusTitle.style.color = '#fbbf24';
                statusBadge.textContent = '⚠️ MILESTONE NOT REACHED| CONTACT : HR (hr@fortumars.com)';
                statusBadge.className = 'final-status-badge status-partial';
                finalSalaryEl.style.color = '#fbbf24';
                calculatorCard.classList.add('partial-success-glow');
            }
        } else if (currRevenue === 0) {
            // SPECIAL CASE: ZERO CURRENT REVENUE
            statusIcon.textContent = 'ℹ️';
            statusTitle.textContent = 'STIPEND VOID';
            statusTitle.style.color = '#fbbf24';
            statusBadge.textContent = '⚠️ STIPEND NOT ELIGIBLE AS NO REVENUE WAS CLOSED THIS MONTH | CONTACT : HR (hr@fortumars.com)';
            statusBadge.className = 'final-status-badge status-partial';
            finalSalaryEl.style.color = '#fbbf24';
            calculatorCard.classList.add('partial-success-glow');
        } else if (currRevenue >= requiredRevenue) {
            statusIcon.textContent = '✅';
            statusTitle.textContent = 'MILESTONE ACHIEVED';
            statusTitle.style.color = '#34d399';
            statusBadge.textContent = '✅ MILESTONE ACHIEVED: FULL STIPEND ELIGIBLE';
            statusBadge.className = 'final-status-badge status-met';
            finalSalaryEl.style.color = '#34d399';
        } else if (totalRevenue >= requiredRevenue) {
            statusIcon.textContent = '⚠️';
            statusTitle.textContent = 'PARTIAL SUCCESS';
            statusTitle.style.color = '#fbbf24';
            statusBadge.textContent = '⚠️ PERFORMANCE GAP: INCENTIVE ONLY (STIPEND VOID) | CONTACT : HR (hr@fortumars.com)';
            statusBadge.className = 'final-status-badge status-partial';
            finalSalaryEl.style.color = '#fbbf24';
            calculatorCard.classList.add('partial-success-glow');
        } else {
            statusIcon.textContent = 'ℹ️';
            statusTitle.textContent = 'PARTIAL CREDIT';
            statusTitle.style.color = '#fbbf24';
            statusBadge.textContent = '⚠️ MILESTONE NOT REACHED: 10% INCENTIVE ONLY | CONTACT : HR (hr@fortumars.com)';
            statusBadge.className = 'final-status-badge status-partial';
            finalSalaryEl.style.color = '#fbbf24';
            calculatorCard.classList.add('partial-success-glow');
        }

        // Transition to Result View
        inputView.classList.add('hidden');
        heroGraphic.style.display = 'none';
        resultView.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Trigger Mind Blowing Animations
        const failureOverlay = document.getElementById('failureOverlay');
        const strikeLine = document.getElementById('strikeLine');

        // Remove previous animation classes
        calculatorCard.classList.remove('success-anim', 'glitch-anim', 'desaturate-anim', 'partial-success-glow');
        failureOverlay.classList.remove('active');
        if (strikeLine) strikeLine.classList.remove('active');

        if (paidBaseSalary > 0) {
            // Success: Stipend + Incentive
            calculatorCard.classList.add('success-anim');
            triggerConfetti('success');
        } else if (incentive > 0) {
            // Partial Success: 10% Incentive Only
            calculatorCard.classList.add('success-anim');
            calculatorCard.classList.add('partial-success-glow');
        } else {
            // Absolute Failure: No revenue at all
            calculatorCard.classList.add('glitch-anim');
            setTimeout(() => {
                calculatorCard.classList.remove('glitch-anim');
                calculatorCard.classList.add('desaturate-anim');
                if (strikeLine) strikeLine.classList.add('active');
            }, 400);

            failureOverlay.classList.add('active');
        }
    });

    function triggerConfetti(type) {
        if (type !== 'success') return; // Only success gets confetti

        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1001 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
    }

    // View Guidelines Modal Logic
    const viewGuidelinesBtn = document.getElementById('viewGuidelinesBtn');
    const guidelinesModal = document.getElementById('guidelinesModal');
    const closeModal = document.getElementById('closeModal');
    const modalOkBtn = document.getElementById('modalOkBtn');

    viewGuidelinesBtn.addEventListener('click', () => {
        guidelinesModal.classList.remove('hidden');
    });

    [closeModal, modalOkBtn].forEach(btn => {
        btn.addEventListener('click', () => {
            guidelinesModal.classList.add('hidden');
        });
    });

    // Close modal on outside click
    guidelinesModal.addEventListener('click', (e) => {
        if (e.target === guidelinesModal) {
            guidelinesModal.classList.add('hidden');
        }
    });



    backBtn.addEventListener('click', () => {
        resultView.classList.add('hidden');
        heroGraphic.style.display = 'block';
        inputView.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Reset Effects
        document.getElementById('failureOverlay').classList.remove('active');
        calculatorCard.classList.remove('success-anim', 'glitch-anim', 'desaturate-anim', 'partial-success-glow');
        const strikeLine = document.getElementById('strikeLine');
        if (strikeLine) strikeLine.classList.remove('active');
    });

    function formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    }
});
