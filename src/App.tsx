import React, { useState, useEffect } from 'react';
import './styles/App.css';
import {
  calculateInflation,
  formatCurrency,
  formatPercentage,
  isValidYear,
  isValidAmount,
} from './utils/calculator';
import { MIN_YEAR, MAX_YEAR, TARGET_YEAR } from './data/cpiData';
import type { CalculationResult } from './utils/calculator';

const App: React.FC = () => {
  const [amount, setAmount] = useState<string>('100');
  const [year, setYear] = useState<string>('2000');
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState<string>('');

  // Calculate on mount with default values
  useEffect(() => {
    handleCalculate();
  }, []);

  const handleCalculate = () => {
    setError('');

    // Validate inputs
    const amountNum = parseFloat(amount);
    const yearNum = parseInt(year, 10);

    if (!amount || isNaN(amountNum)) {
      setError('Please enter a valid dollar amount');
      setResult(null);
      return;
    }

    if (!isValidAmount(amountNum)) {
      setError('Amount must be greater than $0 and less than $1 trillion');
      setResult(null);
      return;
    }

    if (!year || isNaN(yearNum)) {
      setError('Please enter a valid year');
      setResult(null);
      return;
    }

    if (!isValidYear(yearNum)) {
      setError(`Year must be between ${MIN_YEAR} and ${MAX_YEAR}`);
      setResult(null);
      return;
    }

    // Calculate inflation
    const calculationResult = calculateInflation(amountNum, yearNum, TARGET_YEAR);

    if (!calculationResult) {
      setError('Unable to calculate inflation for the given inputs');
      setResult(null);
      return;
    }

    setResult(calculationResult);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow only numbers and decimal point
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow only numbers
    if (value === '' || /^\d+$/.test(value)) {
      setYear(value);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCalculate();
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>In 2025 Dollars</h1>
        <p>Calculate the purchasing power of historical dollar amounts in today's money</p>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Input Card */}
          <div className="card">
            <div className="form-group">
              <label className="form-label">Calculate Inflation</label>
              <div className="form-row">
                <div>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter amount (e.g., 100)"
                    value={amount}
                    onChange={handleAmountChange}
                    onKeyPress={handleKeyPress}
                  />
                </div>
                <div>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Year"
                    value={year}
                    onChange={handleYearChange}
                    onKeyPress={handleKeyPress}
                  />
                </div>
              </div>
              <div className="year-range">
                <span className="year-range-label">Available range:</span>
                <span className="year-range-label">{MIN_YEAR} - {MAX_YEAR}</span>
              </div>
            </div>

            <button
              className="btn btn-primary btn-block"
              onClick={handleCalculate}
            >
              Calculate Value in {TARGET_YEAR}
            </button>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}
          </div>

          {/* Results Card */}
          {result && (
            <div className="card results-card fade-in">
              <div className="results-main">
                <div className="results-label">Equivalent Value in {TARGET_YEAR}</div>
                <div className="results-amount">
                  {formatCurrency(result.adjustedAmount)}
                </div>
                <div className="results-description">
                  {formatCurrency(result.originalAmount)} in {result.originalYear} has the same purchasing power as{' '}
                  {formatCurrency(result.adjustedAmount)} in {result.targetYear}
                </div>
              </div>

              <div className="results-grid">
                <div className="result-item">
                  <div className="result-item-label">Total Inflation</div>
                  <div className="result-item-value">
                    {formatPercentage(result.inflationRate)}
                  </div>
                </div>
                <div className="result-item">
                  <div className="result-item-label">Average Annual</div>
                  <div className="result-item-value">
                    {formatPercentage(result.yearlyInflation)}
                  </div>
                </div>
                <div className="result-item">
                  <div className="result-item-label">Time Period</div>
                  <div className="result-item-value">
                    {Math.abs(result.targetYear - result.originalYear)} years
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Info Card */}
          <div className="card">
            <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 600 }}>
              About This Calculator
            </h3>
            <div className="info-box">
              This calculator uses the Consumer Price Index (CPI-U) data from the U.S. Bureau of
              Labor Statistics to accurately calculate inflation. The CPI measures the average
              change in prices paid by urban consumers for a representative basket of goods and
              services.
            </div>
            <div style={{ marginTop: '16px', fontSize: '14px', color: 'var(--win11-text-secondary)', lineHeight: '1.6' }}>
              <p style={{ marginBottom: '12px' }}>
                <strong>How to use:</strong> Enter any dollar amount and select a year from {MIN_YEAR} to {MAX_YEAR}.
                The calculator will show you what that amount would be worth in {TARGET_YEAR} dollars,
                accounting for inflation.
              </p>
              <p>
                <strong>Example:</strong> $100 in the year 2000 had the same purchasing power as approximately
                ${formatCurrency(calculateInflation(100, 2000)?.adjustedAmount || 0).replace('$', '')} in {TARGET_YEAR}.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-links">
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); }}>
            About
          </a>
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); }}>
            Data Source
          </a>
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); }}>
            Methodology
          </a>
        </div>
        <div>
          Data from U.S. Bureau of Labor Statistics • CPI-U (1982-1984=100)
        </div>
      </footer>
    </div>
  );
};

export default App;
