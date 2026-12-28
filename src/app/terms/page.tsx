import Logo from "../Logo";
export default function Terms() {
  return (<main className="legal"><Logo /><h1>Terms</h1>
    <p>Stoshi Wallet is self-custody software. You alone control your recovery phrase and funds; if you lose the phrase, nobody can recover your wallet.</p>
    <p>Always verify the address, amount, network and fee on the approval screen before signing. Transactions on public blockchains are irreversible.</p>
    <p>Offline signed packets expire within 7 days and execute at most once. A relay can delay a packet but cannot change it. Cryptocurrency values can fall as well as rise; nothing here is financial advice.</p></main>);
}
