const loanEl = document.getElementById('loan');
const rateEl = document.getElementById('rate');
const yearsEl = document.getElementById('years');
const loanValueEl = document.getElementById('loanValue');
const rateValueEl = document.getElementById('rateValue');
const yearsValueEl = document.getElementById('yearsValue');
const calculateEl = document.getElementById('calculateBtn');
const resetEl = document.getElementById('resetBtn');
const resultEl = document.getElementById('result');
const totalPaymentEl = document.getElementById('totalPayment');
const totalInterestEl = document.getElementById('totalInterest');
let mortgageChart;
loanEl.addEventListener('input', () => {
	loanValueEl.textContent = formatCurrency(loanEl.value);
});

rateEl.addEventListener('input', () => {
	rateValueEl.textContent = rateEl.value;
});

yearsEl.addEventListener('input', () => {
	yearsValueEl.textContent = yearsEl.value;
});
calculateEl.disabled = true;

[loanEl, rateEl, yearsEl].forEach((el) => {
	el.addEventListener('input', () => {
		calculateEl.disabled = false;
	});
});

calculateEl.addEventListener('click', function (e) {
	e.preventDefault();
	calculateMortgage();
});
resetEl.addEventListener('click', function (e) {
	e.preventDefault();
	resetForm();
});

function renderChart(principal, interest) {
	const ctx = document.getElementById('chart').getContext('2d');

	if (mortgageChart) {
		mortgageChart.destroy();
	}

	mortgageChart = new Chart(ctx, {
		type: 'doughnut',
		data: {
			labels: ['Principal', 'Interest'],
			datasets: [
				{
					data: [principal, interest],
				},
			],
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
		},
	});
}

function resetForm() {
	loanEl.value = 50000;
	rateEl.value = 10;
	yearsEl.value = 20;

	loanValueEl.textContent = formatCurrency(50000);
	rateValueEl.textContent = 10;
	yearsValueEl.textContent = 20;

	resultEl.textContent = '';
	totalPaymentEl.textContent = '';
	totalInterestEl.textContent = '';
	if (mortgageChart) {
		mortgageChart.destroy();
		mortgageChart = null;
	}
	calculateEl.disabled = true;
}
function formatCurrency(value) {
	return new Intl.NumberFormat('en-IN', {
		style: 'currency',
		currency: 'INR',
		minimumFractionDigits: 2,
	}).format(value);
}
function calculateMortgage() {
	const P = Number(loanEl.value);
	const annualRate = Number(rateEl.value);
	const years = Number(yearsEl.value);
	if (!P || !annualRate || !years) {
		resultEl.textContent = 'Please Enter all values';
		totalPaymentEl.textContent = '';
		totalInterestEl.textContent = '';
		return;
	}
	const r = annualRate / 12 / 100;
	const n = years * 12;
	let emi;
	if (r === 0) {
		emi = P / n;
	} else {
		emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
	}
	const totalPayment = emi * n;
	const totalInterest = totalPayment - P;
	resultEl.textContent = `Monthly EMI : ${formatCurrency(emi)}`;
	totalPaymentEl.textContent = `Total Payment : ${formatCurrency(totalPayment)}`;
	totalInterestEl.textContent = `Total Interest : ${formatCurrency(totalInterest)}`;
	renderChart(P, totalInterest);
}
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach((header) => {
	header.addEventListener('click', () => {
		const currentItem = header.parentElement;

		document.querySelectorAll('.accordion-item').forEach((item) => {
			if (item !== currentItem) {
				item.classList.remove('active');
				item.querySelector('.accordion-content').style.maxHeight = null;
			}
		});

		currentItem.classList.toggle('active');
		const content = header.nextElementSibling;

		if (currentItem.classList.contains('active')) {
			content.style.maxHeight = content.scrollHeight + 'px';
		} else {
			content.style.maxHeight = null;
		}
	});
});
