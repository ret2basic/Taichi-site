'use client'

import { useState } from 'react'

const initialShares = 100
const initialAssets = 125
const deposit = 25
const sharePrice = initialAssets / initialShares
const newShares = deposit / sharePrice

export default function VaultExample() {
  const [deposited, setDeposited] = useState(false)
  const assets = initialAssets + (deposited ? deposit : 0)
  const shares = initialShares + (deposited ? newShares : 0)

  return (
    <figure className="vault-example">
      <figcaption>Vault accounting</figcaption>
      <h2>Who owns the yield?</h2>
      <p>Alice owns all 100 vault shares. Her 100 assets have earned another 25. Bob arrives with 25 assets to deposit.</p>
      <div className="ledger-switch" role="group" aria-label="Bob’s deposit">
        <button type="button" aria-pressed={!deposited} onClick={() => setDeposited(false)}>Before deposit</button>
        <button type="button" aria-pressed={deposited} onClick={() => setDeposited(true)}>After deposit</button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <dl className="ledger-values">
          <div><dt>Vault assets</dt><dd>{assets}</dd></div>
          <div><dt>Total shares</dt><dd>{shares}</dd></div>
          <div><dt>Assets / share</dt><dd>{sharePrice.toFixed(2)}</dd></div>
        </dl>
        <div className="ledger-bar" aria-hidden="true">
          <i style={{ width: (100 * initialShares / shares) + '%' }} />
        </div>
        <div className="ledger-owners"><span>Alice · {initialShares} shares</span><span>Bob · {deposited ? newShares : 0} shares</span></div>
        <p className="ledger-answer">{deposited
          ? 'Bob receives 20 shares. Alice can still redeem hers for 125 assets.'
          : 'Each share is worth 1.25 assets. All 25 assets of yield belong to Alice.'}</p>
      </div>
    </figure>
  )
}
