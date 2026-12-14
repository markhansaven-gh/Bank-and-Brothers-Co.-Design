import React, { useEffect, useState } from 'react';
import './App.css';

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});
const signedCurrency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  signDisplay: 'exceptZero',
});
const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

function formatDate(value) {
  const date = new Date(value);
  return value && !Number.isNaN(date.getTime()) ? dateFormat.format(date) : (value || '—');
}

function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch('http://localhost:3333/api/transactions', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        return response.json();
      })
      .then((data) => {
        setTransactions(data);
        setLoading(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setError('Transaction history is unavailable. Refresh the page to try again.');
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  let deposits = 0;
  let withdrawals = 0;
  for (const { amount } of transactions) {
    if (amount > 0) {
      deposits += amount;
    } else if (amount < 0) {
      withdrawals -= amount;
    }
  }

  const hasActivity = !loading && !error;
  const transactionCount = transactions.length;
  const flowTotal = deposits + withdrawals;

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner page-width">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span id="bank-name">Bank &amp; Brothers <span className="brand-suffix">Co.</span></span>
          </div>
          <div className="profile">
            <span className="profile-avatar" aria-hidden="true">MC</span>
            <span id="acc-name">Mr. Crocket</span>
          </div>
        </div>
      </header>

      <main className="page-width overview">
        <h1 className="overview-heading">Account overview</h1>

        <section className="summary" aria-label="Account activity summary">
          <div className="net-card">
            <div className="net-card-content">
              <h2>Net activity</h2>
              <p className="net-amount">{hasActivity ? signedCurrency.format(deposits - withdrawals) : '—'}</p>
              <p className="net-caption">Across all recorded transactions</p>
            </div>
          </div>

          <div className="flow-card">
            <h2>Cash flow</h2>
            <dl className="flow-list">
              <div className="flow-row">
                <dt><span className="flow-icon flow-icon-in" aria-hidden="true">↙</span>Deposits</dt>
                <dd>{hasActivity ? currency.format(deposits) : '—'}</dd>
              </div>
              <div className="flow-row">
                <dt><span className="flow-icon flow-icon-out" aria-hidden="true">↗</span>Withdrawals</dt>
                <dd>{hasActivity ? currency.format(withdrawals) : '—'}</dd>
              </div>
            </dl>
            {flowTotal > 0 && (
              <div className="flow-bar" aria-hidden="true">
                <div style={{ width: `${100 * deposits / flowTotal}%` }} />
              </div>
            )}
          </div>
        </section>

        <section className="activity-card" aria-labelledby="activity-title" aria-busy={loading}>
          <div className="activity-header">
            <h2 id="activity-title">Transaction history</h2>
            {hasActivity && (
              <span className="activity-count">
                {transactionCount} {transactionCount === 1 ? 'transaction' : 'transactions'}
              </span>
            )}
          </div>

          {loading && <p className="table-message" role="status">Loading transactions…</p>}
          {error && <p className="table-message table-error" role="alert">{error}</p>}
          {hasActivity && transactionCount === 0 && <p className="table-message">No transactions have been recorded.</p>}
          {hasActivity && transactionCount > 0 && (
            <table id="acc-transaction-history-table" aria-labelledby="activity-title">
              <thead>
                <tr>
                  <th scope="col">Vendor</th>
                  <th scope="col">Date</th>
                  <th scope="col">ID</th>
                  <th scope="col" className="amount-column">Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(({ id, date, vendor, amount }) => (
                  <tr key={id}>
                    <th scope="row" className="vendor-cell">{vendor}</th>
                    <td>{formatDate(date)}</td>
                    <td>#{id}</td>
                    <td className={amount > 0 ? 'amount-column deposit-amount' : 'amount-column'}>
                      {amount === null ? '—' : signedCurrency.format(amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </>
  );
}

export default App;
