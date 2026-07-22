/* ==========================================
   BMW APEX - DYNAMIC FINANCING CALCULATOR
   ========================================== */

class FinanceCalculator {
  constructor() {
    this.modelSelect = document.getElementById('calc-model');
    this.termSlider = document.getElementById('calc-term');
    this.termValue = document.getElementById('term-val');
    this.downSlider = document.getElementById('calc-downpayment');
    this.downValue = document.getElementById('down-val');
    this.interestSlider = document.getElementById('calc-interest');
    this.interestValue = document.getElementById('interest-val');
    
    // Outputs
    this.monthlyOutput = document.getElementById('monthly-payment');
    this.principalOutput = document.getElementById('res-principal');
    this.interestOutput = document.getElementById('res-interest');
    this.totalOutput = document.getElementById('res-total');
    
    if (!this.modelSelect) return;
    
    // Car Prices Map
    this.carPrices = {
      'm8': 138500,
      'm4': 78100,
      'ix': 87100,
      'x7': 81900,
      'z4': 53600,
      'i7': 124200
    };
    
    this.init();
  }
  
  init() {
    // Event listeners
    this.modelSelect.addEventListener('change', () => this.calculate());
    
    this.termSlider.addEventListener('input', (e) => {
      this.termValue.textContent = `${e.target.value} Mos`;
      this.calculate();
    });
    
    this.downSlider.addEventListener('input', (e) => {
      const formatted = Number(e.target.value).toLocaleString('en-US');
      this.downValue.textContent = `$${formatted}`;
      this.calculate();
    });
    
    this.interestSlider.addEventListener('input', (e) => {
      this.interestValue.textContent = `${e.target.value}%`;
      this.calculate();
    });
    
    // Initial run
    this.calculate();
  }
  
  calculate() {
    const model = this.modelSelect.value;
    const basePrice = this.carPrices[model] || 50000;
    
    // Configure down payment slider max dynamically
    const maxDown = Math.floor(basePrice * 0.8); // max 80% down
    this.downSlider.max = maxDown;
    if (Number(this.downSlider.value) > maxDown) {
      this.downSlider.value = maxDown;
      this.downValue.textContent = `$${maxDown.toLocaleString('en-US')}`;
    }
    
    const downPayment = Number(this.downSlider.value);
    const termMonths = Number(this.termSlider.value);
    const annualInterest = Number(this.interestSlider.value);
    
    const principal = basePrice - downPayment;
    const monthlyRate = (annualInterest / 12) / 100;
    
    let monthlyPayment = 0;
    if (monthlyRate === 0) {
      monthlyPayment = principal / termMonths;
    } else {
      monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / (Math.pow(1 + monthlyRate, termMonths) - 1);
    }
    
    const totalCost = (monthlyPayment * termMonths) + downPayment;
    const totalInterest = (monthlyPayment * termMonths) - principal;
    
    // Render
    this.monthlyOutput.textContent = `$${Math.round(monthlyPayment).toLocaleString('en-US')}`;
    this.principalOutput.textContent = `$${Math.round(principal).toLocaleString('en-US')}`;
    this.interestOutput.textContent = `$${Math.round(totalInterest).toLocaleString('en-US')}`;
    this.totalOutput.textContent = `$${Math.round(totalCost).toLocaleString('en-US')}`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new FinanceCalculator();
});
