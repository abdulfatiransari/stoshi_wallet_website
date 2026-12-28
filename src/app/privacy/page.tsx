import Logo from "../Logo";
export default function Privacy() {
  return (<main className="legal"><Logo /><h1>Privacy</h1>
    <p>This website runs no analytics and sets no tracking cookies. The wallet app stores your recovery phrase and keys only in your device keychain; they are never sent to our servers.</p>
    <p>The wallet backend is used for public data only — balances, prices, market data and transaction history for addresses you look up — and to relay already-signed offline transactions. A signed packet cannot be altered by the relay.</p>
    <p>Blockchain transactions are public by nature. Anyone can see activity for a public address.</p></main>);
}
