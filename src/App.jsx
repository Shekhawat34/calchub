import React, { useState } from 'react';
import { Calculator, DollarSign, Heart, PiggyBank, Utensils, TrendingUp } from 'lucide-react';

const CalcHub = () => {
  const [activeCalc, setActiveCalc] = useState('mortgage');

  // Mortgage Calculator State
  const [loanAmount, setLoanAmount] = useState('300000');
  const [interestRate, setInterestRate] = useState('6.5');
  const [loanTerm, setLoanTerm] = useState('30');
  const [mortgageResult, setMortgageResult] = useState(null);

  // Tip Calculator State
  const [billAmount, setBillAmount] = useState('');
  const [tipPercent, setTipPercent] = useState('15');
  const [numPeople, setNumPeople] = useState('1');
  const [tipResult, setTipResult] = useState(null);

  // Calorie Calculator State
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [activity, setActivity] = useState('1.2');
  const [calorieResult, setCalorieResult] = useState(null);

  // Budget Planner State
  const [income, setIncome] = useState('');
  const [expenses, setExpenses] = useState({
    housing: '',
    food: '',
    transport: '',
    utilities: '',
    entertainment: '',
    savings: '',
    other: ''
  });
  const [budgetResult, setBudgetResult] = useState(null);

  // Investment Calculator State
  const [principal, setPrincipal] = useState('10000');
  const [monthlyContribution, setMonthlyContribution] = useState('500');
  const [investYears, setInvestYears] = useState('20');
  const [returnRate, setReturnRate] = useState('8');
  const [investResult, setInvestResult] = useState(null);

  const calculateMortgage = () => {
    const P = parseFloat(loanAmount);
    const r = parseFloat(interestRate) / 100 / 12;
    const n = parseFloat(loanTerm) * 12;
    
    const M = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = M * n;
    const totalInterest = totalPayment - P;
    
    setMortgageResult({
      monthly: M.toFixed(2),
      total: totalPayment.toFixed(2),
      interest: totalInterest.toFixed(2)
    });
  };

  const calculateTip = () => {
    const bill = parseFloat(billAmount);
    const tip = bill * (parseFloat(tipPercent) / 100);
    const total = bill + tip;
    const people = parseInt(numPeople);
    
    setTipResult({
      tip: tip.toFixed(2),
      total: total.toFixed(2),
      perPerson: (total / people).toFixed(2)
    });
  };

  const calculateCalories = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    const activityLevel = parseFloat(activity);
    
    let bmr;
    if (gender === 'male') {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }
    
    const tdee = bmr * activityLevel;
    
    setCalorieResult({
      bmr: Math.round(bmr),
      maintain: Math.round(tdee),
      lose: Math.round(tdee - 500),
      gain: Math.round(tdee + 500)
    });
  };

  const calculateBudget = () => {
    const totalIncome = parseFloat(income) || 0;
    const totalExpenses = Object.values(expenses).reduce((sum, val) => sum + (parseFloat(val) || 0), 0);
    const remaining = totalIncome - totalExpenses;
    const savingsRate = totalIncome > 0 ? ((parseFloat(expenses.savings) || 0) / totalIncome * 100) : 0;
    
    setBudgetResult({
      income: totalIncome.toFixed(2),
      expenses: totalExpenses.toFixed(2),
      remaining: remaining.toFixed(2),
      savingsRate: savingsRate.toFixed(1)
    });
  };

  const calculateInvestment = () => {
    const P = parseFloat(principal);
    const PMT = parseFloat(monthlyContribution);
    const r = parseFloat(returnRate) / 100 / 12;
    const n = parseFloat(investYears) * 12;
    
    const futureValuePrincipal = P * Math.pow(1 + r, n);
    const futureValueContributions = PMT * ((Math.pow(1 + r, n) - 1) / r);
    const totalFutureValue = futureValuePrincipal + futureValueContributions;
    const totalContributed = P + (PMT * n);
    const totalEarnings = totalFutureValue - totalContributed;
    
    setInvestResult({
      futureValue: totalFutureValue.toFixed(2),
      contributed: totalContributed.toFixed(2),
      earnings: totalEarnings.toFixed(2)
    });
  };

  const calculators = [
    { id: 'mortgage', name: 'Mortgage Calculator', icon: DollarSign },
    { id: 'tip', name: 'Tip Calculator', icon: Utensils },
    { id: 'calorie', name: 'Calorie Calculator', icon: Heart },
    { id: 'budget', name: 'Budget Planner', icon: PiggyBank },
    { id: 'investment', name: 'Investment Calculator', icon: TrendingUp }
  ];

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html, body, #root {
          margin: 0;
          padding: 0;
          width: 100%;
          height: 100%;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }

        .app-container {
          min-height: 100vh;
          background: linear-gradient(to bottom right, #eff6ff, #e0e7ff);
        }

        .header {
          background: white;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .header-content {
          max-width: 1280px;
          margin: 0 auto;
          padding: 24px 16px;
        }

        .header-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .header-title h1 {
          font-size: 30px;
          font-weight: bold;
          color: #1f2937;
        }

        .header-title svg {
          color: #4f46e5;
        }

        .header-subtitle {
          color: #6b7280;
          margin-top: 8px;
        }

        .main-content {
          max-width: 1280px;
          margin: 0 auto;
          padding: 32px 16px;
        }

        .ad-space {
          background: #e5e7eb;
          border: 2px dashed #9ca3af;
          border-radius: 8px;
          padding: 32px;
          margin-bottom: 32px;
          text-align: center;
        }

        .ad-space p:first-child {
          color: #4b5563;
          font-weight: 600;
        }

        .ad-space p:last-child {
          color: #6b7280;
          font-size: 14px;
        }

        .grid-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }

        @media (min-width: 1024px) {
          .grid-container {
            grid-template-columns: 1fr 3fr;
          }
        }

        .sidebar {
          background: white;
          border-radius: 8px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          padding: 16px;
        }

        @media (min-width: 1024px) {
          .sidebar {
            position: sticky;
            top: 16px;
          }
        }

        .sidebar h2 {
          font-weight: bold;
          font-size: 18px;
          margin-bottom: 16px;
          color: #1f2937;
        }

        .nav-buttons {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .nav-button {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 14px;
          font-weight: 500;
        }

        .nav-button.active {
          background: #4f46e5;
          color: white;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .nav-button:not(.active) {
          background: #f9fafb;
          color: #374151;
        }

        .nav-button:not(.active):hover {
          background: #f3f4f6;
        }

        .calculator-card {
          background: white;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          padding: 24px;
        }

        .calculator-card h2 {
          font-size: 24px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 24px;
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-label {
          display: block;
          font-size: 14px;
          font-weight: 500;
          color: #374151;
          margin-bottom: 8px;
        }

        .form-input, .form-select {
          width: 100%;
          padding: 10px 16px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 16px;
          transition: all 0.2s;
        }

        .form-input:focus, .form-select:focus {
          outline: none;
          border-color: #4f46e5;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
        }

        .tip-buttons {
          display: flex;
          gap: 8px;
          margin-bottom: 8px;
        }

        .tip-button {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .tip-button.active {
          background: #4f46e5;
          color: white;
        }

        .tip-button:not(.active) {
          background: #f3f4f6;
          color: #374151;
        }

        .tip-button:not(.active):hover {
          background: #e5e7eb;
        }

        .calculate-button {
          width: 100%;
          background: #4f46e5;
          color: white;
          padding: 14px;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          font-size: 16px;
          cursor: pointer;
          transition: background 0.2s;
        }

        .calculate-button:hover {
          background: #4338ca;
        }

        .result-box {
          margin-top: 24px;
          padding: 24px;
          background: #eef2ff;
          border-radius: 8px;
        }

        .result-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .result-row:last-child {
          margin-bottom: 0;
        }

        .result-label {
          color: #374151;
          font-weight: 500;
        }

        .result-value {
          font-weight: bold;
          font-size: 18px;
        }

        .result-value.large {
          font-size: 24px;
          color: #4f46e5;
        }

        .result-value.green {
          color: #059669;
        }

        .result-value.red {
          color: #dc2626;
        }

        .expense-section {
          border-top: 1px solid #e5e7eb;
          padding-top: 16px;
        }

        .expense-section h3 {
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 12px;
        }

        .expense-inputs {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer {
          background: white;
          margin-top: 48px;
          border-top: 1px solid #e5e7eb;
        }

        .footer-content {
          max-width: 1280px;
          margin: 0 auto;
          padding: 32px 16px;
          text-align: center;
          color: #6b7280;
        }

        .footer-content p:first-child {
          font-weight: 600;
          margin-bottom: 8px;
        }

        .footer-content p:last-child {
          font-size: 14px;
        }
      `}</style>

      <div className="app-container">
        {/* Header */}
        <header className="header">
          <div className="header-content">
            <div className="header-title">
              <Calculator size={32} />
              <h1>CalcHub</h1>
            </div>
            <p className="header-subtitle">Free online calculators for everyday use</p>
          </div>
        </header>

        <div className="main-content">
          {/* Ad Space Placeholder */}
          <div className="ad-space">
            <p>Advertisement Space (728x90)</p>
            <p>Google AdSense or other ads go here</p>
          </div>

          <div className="grid-container">
            {/* Sidebar Navigation */}
            <div className="sidebar">
              <h2>Calculators</h2>
              <div className="nav-buttons">
                {calculators.map((calc) => {
                  const Icon = calc.icon;
                  return (
                    <button
                      key={calc.id}
                      onClick={() => setActiveCalc(calc.id)}
                      className={`nav-button ${activeCalc === calc.id ? 'active' : ''}`}
                    >
                      <Icon size={20} />
                      <span>{calc.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Calculator Area */}
            <div>
              <div className="calculator-card">
                {/* Mortgage Calculator */}
                {activeCalc === 'mortgage' && (
                  <div>
                    <h2>Mortgage Calculator</h2>
                    <div className="form-group">
                      <label className="form-label">Loan Amount ($)</label>
                      <input
                        type="number"
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Interest Rate (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={interestRate}
                        onChange={(e) => setInterestRate(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Loan Term (years)</label>
                      <input
                        type="number"
                        value={loanTerm}
                        onChange={(e) => setLoanTerm(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <button onClick={calculateMortgage} className="calculate-button">
                      Calculate
                    </button>
                    {mortgageResult && (
                      <div className="result-box">
                        <div className="result-row">
                          <span className="result-label">Monthly Payment:</span>
                          <span className="result-value large">${mortgageResult.monthly}</span>
                        </div>
                        <div className="result-row">
                          <span className="result-label">Total Payment:</span>
                          <span className="result-value">${mortgageResult.total}</span>
                        </div>
                        <div className="result-row">
                          <span className="result-label">Total Interest:</span>
                          <span className="result-value">${mortgageResult.interest}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Tip Calculator */}
                {activeCalc === 'tip' && (
                  <div>
                    <h2>Tip Calculator</h2>
                    <div className="form-group">
                      <label className="form-label">Bill Amount ($)</label>
                      <input
                        type="number"
                        value={billAmount}
                        onChange={(e) => setBillAmount(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Tip Percentage (%)</label>
                      <div className="tip-buttons">
                        {[10, 15, 18, 20].map((percent) => (
                          <button
                            key={percent}
                            onClick={() => setTipPercent(percent.toString())}
                            className={`tip-button ${tipPercent === percent.toString() ? 'active' : ''}`}
                          >
                            {percent}%
                          </button>
                        ))}
                      </div>
                      <input
                        type="number"
                        value={tipPercent}
                        onChange={(e) => setTipPercent(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Number of People</label>
                      <input
                        type="number"
                        value={numPeople}
                        onChange={(e) => setNumPeople(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <button onClick={calculateTip} className="calculate-button">
                      Calculate
                    </button>
                    {tipResult && (
                      <div className="result-box">
                        <div className="result-row">
                          <span className="result-label">Tip Amount:</span>
                          <span className="result-value large">${tipResult.tip}</span>
                        </div>
                        <div className="result-row">
                          <span className="result-label">Total:</span>
                          <span className="result-value">${tipResult.total}</span>
                        </div>
                        <div className="result-row">
                          <span className="result-label">Per Person:</span>
                          <span className="result-value">${tipResult.perPerson}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Calorie Calculator */}
                {activeCalc === 'calorie' && (
                  <div>
                    <h2>Daily Calorie Calculator</h2>
                    <div className="form-group">
                      <label className="form-label">Gender</label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="form-select"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Age (years)</label>
                      <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Weight (kg)</label>
                      <input
                        type="number"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Height (cm)</label>
                      <input
                        type="number"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Activity Level</label>
                      <select
                        value={activity}
                        onChange={(e) => setActivity(e.target.value)}
                        className="form-select"
                      >
                        <option value="1.2">Sedentary (little to no exercise)</option>
                        <option value="1.375">Light (exercise 1-3 days/week)</option>
                        <option value="1.55">Moderate (exercise 3-5 days/week)</option>
                        <option value="1.725">Active (exercise 6-7 days/week)</option>
                        <option value="1.9">Very Active (intense exercise daily)</option>
                      </select>
                    </div>
                    <button onClick={calculateCalories} className="calculate-button">
                      Calculate
                    </button>
                    {calorieResult && (
                      <div className="result-box">
                        <div className="result-row">
                          <span className="result-label">Base Metabolic Rate:</span>
                          <span className="result-value">{calorieResult.bmr} cal/day</span>
                        </div>
                        <div className="result-row">
                          <span className="result-label">Maintain Weight:</span>
                          <span className="result-value large">{calorieResult.maintain} cal/day</span>
                        </div>
                        <div className="result-row">
                          <span className="result-label">Lose Weight:</span>
                          <span className="result-value">{calorieResult.lose} cal/day</span>
                        </div>
                        <div className="result-row">
                          <span className="result-label">Gain Weight:</span>
                          <span className="result-value">{calorieResult.gain} cal/day</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Budget Planner */}
                {activeCalc === 'budget' && (
                  <div>
                    <h2>Monthly Budget Planner</h2>
                    <div className="form-group">
                      <label className="form-label">Monthly Income ($)</label>
                      <input
                        type="number"
                        value={income}
                        onChange={(e) => setIncome(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="expense-section">
                      <h3>Monthly Expenses</h3>
                      <div className="expense-inputs">
                        {Object.entries({
                          housing: 'Housing/Rent',
                          food: 'Food/Groceries',
                          transport: 'Transportation',
                          utilities: 'Utilities',
                          entertainment: 'Entertainment',
                          savings: 'Savings',
                          other: 'Other'
                        }).map(([key, label]) => (
                          <div key={key} className="form-group">
                            <label className="form-label">{label} ($)</label>
                            <input
                              type="number"
                              value={expenses[key]}
                              onChange={(e) => setExpenses({...expenses, [key]: e.target.value})}
                              className="form-input"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    <button onClick={calculateBudget} className="calculate-button">
                      Calculate Budget
                    </button>
                    {budgetResult && (
                      <div className="result-box">
                        <div className="result-row">
                          <span className="result-label">Total Income:</span>
                          <span className="result-value green">${budgetResult.income}</span>
                        </div>
                        <div className="result-row">
                          <span className="result-label">Total Expenses:</span>
                          <span className="result-value red">${budgetResult.expenses}</span>
                        </div>
                        <div className="result-row">
                          <span className="result-label">Remaining:</span>
                          <span className={`result-value large ${parseFloat(budgetResult.remaining) >= 0 ? 'green' : 'red'}`}>
                            ${budgetResult.remaining}
                          </span>
                        </div>
                        <div className="result-row">
                          <span className="result-label">Savings Rate:</span>
                          <span className="result-value" style={{color: '#4f46e5'}}>{budgetResult.savingsRate}%</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Investment Calculator */}
                {activeCalc === 'investment' && (
                  <div>
                    <h2>Investment Calculator</h2>
                    <div className="form-group">
                      <label className="form-label">Initial Investment ($)</label>
                      <input
                        type="number"
                        value={principal}
                        onChange={(e) => setPrincipal(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Monthly Contribution ($)</label>
                      <input
                        type="number"
                        value={monthlyContribution}
                        onChange={(e) => setMonthlyContribution(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Investment Period (years)</label>
                      <input
                        type="number"
                        value={investYears}
                        onChange={(e) => setInvestYears(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Expected Return Rate (% per year)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={returnRate}
                        onChange={(e) => setReturnRate(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <button onClick={calculateInvestment} className="calculate-button">
                      Calculate Returns
                    </button>
                    {investResult && (
                      <div className="result-box">
                        <div className="result-row">
                          <span className="result-label">Future Value:</span>
                          <span className="result-value large">${investResult.futureValue}</span>
                        </div>
                        <div className="result-row">
                          <span className="result-label">Total Contributed:</span>
                          <span className="result-value">${investResult.contributed}</span>
                        </div>
                        <div className="result-row">
                          <span className="result-label">Total Earnings:</span>
                          <span className="result-value green">${investResult.earnings}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom Ad Space */}
              <div className="ad-space" style={{marginTop: '24px'}}>
                <p>Advertisement Space (728x90)</p>
                <p>Google AdSense or other ads go here</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <p>CalcHub - Free Online Calculators</p>
            <p>All calculators are provided for informational purposes only. Always consult with professionals for financial, health, or legal decisions.</p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default CalcHub;