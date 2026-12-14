# Bank & Brothers Co.

This is a simple (VERY simple) banking app that makes use of React and SQLite as a sample of how one might use JavaScript and React to read from an SQLite database and display account activity and transaction history.

React shows the account summary and transaction history. CSS styles the page. SQLite stores the transactions in a file called `banking.db`. The server reads that file when the app asks for the transaction history.

## Running the Project

Install the dependencies and start the SQLite/Express server:

```bash
cd banking-mysql-server
npm install
npm start
```

In a second terminal, install and start the React frontend:

```bash
cd account-overview
npm install
npm start
```

Open `http://localhost:3000`. The backend API runs at `http://localhost:3333`.
