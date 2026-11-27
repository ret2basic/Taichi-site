---
title: "Morpho Internals Part 1: Lending, collateral and the last liquid USDC"
slug: "morpho-internals-part-1-morpho-blue"
excerpt: "One lender supplies 1,000 USDC and one borrower takes 860. Follow their separate positions through a withdrawal, a price change and interest accrual."
author: "ret2basic.eth (reviewed by jesjupyter)"
date: "2025-12-24"
updated: "2026-11-27"
readTime: "26 min read"
category: "DeFi"
tags: ["Morpho", "Lending", "Source Code Walkthrough"]
featured: false
image: "/images/blog/Morpho.jpg"
---

A lender supplies 1,000 USDC to a Morpho Blue market. A borrower posts one unit of collateral and borrows 860 USDC. The lender still owns a claim on the market, but only 140 USDC of the original deposit is available to withdraw. The borrower's collateral sits in a separate balance. That distinction explains why a well-backed loan and a failed lender withdrawal can coexist.

## Read the two balances before the next transaction

Suppose the oracle values the collateral at 1,000 USDC, the market’s liquidation loan-to-value ratio (LLTV) is 86%, and there is no interest, fee or other activity during these calls. The borrower's 860 USDC debt exactly equals the limit and passes the health check. A lender request for 141 USDC would still exceed the available 140. Now change only the oracle valuation to 999 USDC. The borrow limit becomes **859.14 USDC**, so the same debt is eligible for liquidation. A price change alone transfers no collateral and supplies no new cash.

The market ID selects the ledgers and rules for these checks. From that ID we can trace who pays on supply, who receives on borrow, and who absorbs a loss if collateral is exhausted. [Morpho Blue core implementation](https://github.com/morpho-org/morpho-blue/blob/f8631a27a2ee76ccd63abb945014d31d9efb0aca/src/Morpho.sol)

## Action 1: Market Creation

Morpho Blue is a singleton contract: all markets live inside the same deployed contract rather than being separate market-specific contracts. As a result, creating a new market is just writing a new `MarketParams` entry into storage—cheap compared to deploying a new pool. This also explains why features like flashloans are shared at the protocol level: a single contract can access all supplied liquidity across markets in one transaction.

```solidity
    function createMarket(MarketParams memory marketParams) external {
        Id id = marketParams.id();
        require(isIrmEnabled[marketParams.irm], ErrorsLib.IRM_NOT_ENABLED);
        require(isLltvEnabled[marketParams.lltv], ErrorsLib.LLTV_NOT_ENABLED);
        require(market[id].lastUpdate == 0, ErrorsLib.MARKET_ALREADY_CREATED);

        // Safe "unchecked" cast.
        market[id].lastUpdate = uint128(block.timestamp);
        idToMarketParams[id] = marketParams;

        emit EventsLib.CreateMarket(id, marketParams);

        // Call to initialize the IRM in case it is stateful.
        if (marketParams.irm != address(0)) IIrm(marketParams.irm).borrowRate(marketParams, market[id]);
    }
```

### ID calculation

The code takes `MarketParams` from the user as a `memory` parameter. The market ID (unique identifier representing which market we are working with) is computed as a hash of this input. This design avoids SLOADs in subsequent calls: if the code accepted only a market ID from the user, it would need to perform an `idToMarketParams[id]` storage lookup every time, which is expensive. Instead, the code lets the user provide the entire `MarketParams` struct and only performs a keccak256 computation, using that hash as the ID. If the user "lies" about an entry in the `MarketParams` struct, the ID will be completely different and will map to a market whose `lastUpdate` is zero, causing the transaction to revert. Therefore the security isn’t compromised.

```solidity
Id id = marketParams.id();
...
idToMarketParams[id] = marketParams;
```

`MarketParams` type is handled by MarketParamsLib where it defines the algorithm for computing ID. It is just a simple keccak256 over the in-memory struct with a fixed byte length:

```solidity
library MarketParamsLib {
    /// @notice The length of the data used to compute the id of a market.
    /// @dev The length is 5 * 32 because `MarketParams` has 5 variables of 32 bytes each.
    uint256 internal constant MARKET_PARAMS_BYTES_LENGTH = 5 * 32;

    /// @notice Returns the id of the market `marketParams`.
    function id(MarketParams memory marketParams) internal pure returns (Id marketParamsId) {
        assembly ("memory-safe") {
            marketParamsId := keccak256(marketParams, MARKET_PARAMS_BYTES_LENGTH)
        }
    }
}
```

Note that `marketParams` resides in memory so each field in struct MarketParams occupies 32 bytes (there is no "compact" optimization as in storage), therefore the length is fixed 5 * 32 bytes. The struct is defined in interface IMorpho.sol:

```solidity
struct MarketParams {
    address loanToken;
    address collateralToken;
    address oracle;
    address irm;
    uint256 lltv;
}
```

You will see this pattern in all external functions of this contract.

### IRM initialization

In `createMarket()`, the very last line `if (marketParams.irm != address(0)) IIrm(marketParams.irm).borrowRate(marketParams, market[id]);` is for initializing the IRM. The actual source code of `borrowRate()` can be found under the morpho-blue-irm repo:

```solidity
    function borrowRate(MarketParams memory marketParams, Market memory market) external returns (uint256) {
        require(msg.sender == MORPHO, ErrorsLib.NOT_MORPHO);

        Id id = marketParams.id();

        (uint256 avgRate, int256 endRateAtTarget) = _borrowRate(id, market);

        rateAtTarget[id] = endRateAtTarget;

        // Safe "unchecked" cast because endRateAtTarget >= 0.
        emit BorrowRateUpdate(id, avgRate, uint256(endRateAtTarget));

        return avgRate;
    }
```

The initialization is setting `rateAtTarget[id]` to `ConstantsLib.INITIAL_RATE_AT_TARGET` . The logic is from `_borrowRate()`:

```solidity
        if (startRateAtTarget == 0) {
            // First interaction.
            avgRateAtTarget = ConstantsLib.INITIAL_RATE_AT_TARGET;
            endRateAtTarget = ConstantsLib.INITIAL_RATE_AT_TARGET;
        }
```

`INITIAL_RATE_AT_TARGET` is just 4% per year converted into a per-second rate by dividing by the number of seconds in a year (`365 days`).

```solidity
    /// @notice Initial rate at target per second (scaled by WAD).
    /// @dev Initial rate at target = 4% (rate between 1% and 16%).
    int256 public constant INITIAL_RATE_AT_TARGET = 0.04 ether / int256(365 days);
```

### An example market: wstETH/WETH

To get an intuitive understanding of what a market does, let’s use the [wstETH/WETH](https://app.morpho.org/ethereum/market/0xb8fc70e82bc5bb53e773626fcc6a23f7eefa036918d7ef216ecfb1950a94a85e/wsteth-weth) market (ID is 0xb8fc70e82bc5bb53e773626fcc6a23f7eefa036918d7ef216ecfb1950a94a85e) as an example.

The archived Overview screenshot provides an example of one wstETH/WETH market. Its utilization and displayed yields are historical observations.

![Morpho market Overview tab showing collateral, loan token, oracle price, and utilization](/images/blog/Overview_Tab.png)

- **Collateral token** is wstETH, which is a yield-bearing token.
    - The screenshot shows 2.62% per year for the underlying staking yield. That yield belongs to the collateral asset.
    - Borrowers have to deposit collateral in order to borrow the loan token from the same market. How much they can borrow depends on the "Liquidation LTV": borrowers can borrow up to 96.5% loan-to-value before the position becomes liquidatable, so they have to monitor the position to stay below this threshold.
    - Note that depositing collateral into the market doesn’t generate interest: it only gives you borrowing capacity.
- **Loan token** is WETH.
    - Suppliers earn loan interest and take this market’s liquidity and bad-debt exposure.
    - Again, depositing the loan token into the market does not give you borrowing capacity: "supplying" and "supplying collateral" are two different notions in Morpho.
- **Oracle price** expresses loan units per collateral unit. For this market the human-readable unit is WETH per wstETH.
- **Utilization** in the screenshot is 90.69%.
    - This means 90.69% of supplied loan token is currently being borrowed by borrowers (that portion of supplied loan isn’t sitting in the market).
    - This market uses an adaptive interest-rate model with a 90% target. Its rate responds to utilization. Available cash still depends on the assets actually supplied and borrowed.

In "Advanced" tab, we see more information about the underlying components used by the market:

![Morpho market Advanced tab showing the oracle, interest rate model, and liquidation parameters](/images/blog/Advanced_Tab.png)

- The interface also displays a reference price. The core reads the configured oracle’s `price()` when it needs a collateral valuation. [Part 3 follows the price into a health check.](/blog/morpho-internals-part-3-oracle)
- **IRM** (interest rate model) is the engine behind the scenes that pushes utilization towards target utilization, as we already discussed.
- Liquidation has concepts of **"penalty"** and **"bad debt"**.
    - Penalty is the portion that the borrower loses when a liquidator liquidates the position. The borrower’s penalty is the liquidator’s incentive. We will discuss this in depth in the LIF part of this article.
    - An unhealthy loan is eligible for liquidation. The core books bad debt when liquidation leaves unpaid borrow shares after the borrower’s collateral has been exhausted. The write-down reduces the assets backing supply shares in that market.

## Action 2: Supply and Withdraw

The supply / withdraw flow is related to interest earning only — the supplied assets cannot be used as collateral for borrowing. Note that this design is different from other lending protocols such as Compound and Aave. The collateral-related functions (`supplyCollateral()` and `withdrawCollateral()`) will be discussed in Action 3.

A supplier holds internal shares. When interest accrues, the loan assets backing those shares grow. An enabled market fee can also mint supply shares to the fee recipient. `SharesMathLib` adds one virtual asset unit and one million virtual share units when converting between assets and shares. Token balances use each token’s decimals, LLTV and the fee fraction use $10^{18}$, and the oracle price uses $10^{36}$. These scales enter different parts of the same health calculation.

### Supply

```solidity
    function supply(
        MarketParams memory marketParams,
        uint256 assets,
        uint256 shares,
        address onBehalf,
        bytes calldata data
    ) external returns (uint256, uint256) {
        Id id = marketParams.id();
        require(market[id].lastUpdate != 0, ErrorsLib.MARKET_NOT_CREATED);
        require(UtilsLib.exactlyOneZero(assets, shares), ErrorsLib.INCONSISTENT_INPUT);
        require(onBehalf != address(0), ErrorsLib.ZERO_ADDRESS);

        _accrueInterest(marketParams, id);

        if (assets > 0) shares = assets.toSharesDown(market[id].totalSupplyAssets, market[id].totalSupplyShares);
        else assets = shares.toAssetsUp(market[id].totalSupplyAssets, market[id].totalSupplyShares);

        position[id][onBehalf].supplyShares += shares;
        market[id].totalSupplyShares += shares.toUint128();
        market[id].totalSupplyAssets += assets.toUint128();

        emit EventsLib.Supply(id, msg.sender, onBehalf, assets, shares);

        if (data.length > 0) IMorphoSupplyCallback(msg.sender).onMorphoSupply(assets, data);

        IERC20(marketParams.loanToken).safeTransferFrom(msg.sender, address(this), assets);

        return (assets, shares);
    }
```

The user is expected to pass in `marketParams` to save gas since reading from storage is expensive. The code computes the ID on-chain from the struct so that a malicious user cannot make the contract operate on an unregistered market.

`UtilsLib.exactlyOneZero()` is a small assembly function that returns true if and only if exactly one of the two inputs is zero. It works by XOR-ing the boolean results of `iszero(x)` and `iszero(y)`:

```solidity
    function exactlyOneZero(uint256 x, uint256 y) internal pure returns (bool z) {
        assembly {
            z := xor(iszero(x), iszero(y))
        }
    }
```

This check is needed because the code expects the user to either supply by asset amount or by share amount — it wouldn't make sense to provide both. This pattern merges two similar operations into a single function, avoiding the need for separate functions like `supplyByAsset` and `supplyByShare`.

`onBehalf` allows a user to supply on behalf of another address. This is the standard operator pattern used by integrators (e.g., vaults, aggregators).

We will go over `_accrueInterest()` at the end of this article; ignore it for now.

Then the code either converts assets to shares or shares to assets depending on what the user specified. Both asset and share are needed for updating some state variables (supplyShares, totalSupplyShares, totalSupplyAssets). Here shares are rounded down and assets are rounded up. In general, the contract picks rounding modes case-by-case to be conservative: mint fewer shares than the assets justify, burn more shares than the assets being withdrawn, require more borrow shares when borrowing, and accept more assets when repaying. The golden rule is that rounding direction must favor the protocol.

Next the code updates 3 state variables for reflecting the change:

- `position[id][onBehalf].supplyShares += shares;` ← User-level accounting of supplied shares of this user. The definition for struct Position is in IMorpho.sol:
    
    ```solidity
    struct Position {
        uint256 supplyShares;
        uint128 borrowShares;
        uint128 collateral;
    }
    ```
    
- `market[id].totalSupplyShares += shares.toUint128();` ← Market-level accounting of shares total
- `market[id].totalSupplyAssets += assets.toUint128();` ← Market-level accounting of assets total

Then there is an optional callback (useful for flash-supply patterns). Finally, the code pulls the supplied tokens from the user (the user must have approved the Morpho contract beforehand).

### Withdraw

`withdraw()` is just a mirror of `supply()` with one additional `_isSenderAuthorized()` check:

```solidity
    function withdraw(
        MarketParams memory marketParams,
        uint256 assets,
        uint256 shares,
        address onBehalf,
        address receiver
    ) external returns (uint256, uint256) {
        Id id = marketParams.id();
        require(market[id].lastUpdate != 0, ErrorsLib.MARKET_NOT_CREATED);
        require(UtilsLib.exactlyOneZero(assets, shares), ErrorsLib.INCONSISTENT_INPUT);
        require(receiver != address(0), ErrorsLib.ZERO_ADDRESS);
        // No need to verify that onBehalf != address(0) thanks to the following authorization check.
        require(_isSenderAuthorized(onBehalf), ErrorsLib.UNAUTHORIZED);

        _accrueInterest(marketParams, id);

        if (assets > 0) shares = assets.toSharesUp(market[id].totalSupplyAssets, market[id].totalSupplyShares);
        else assets = shares.toAssetsDown(market[id].totalSupplyAssets, market[id].totalSupplyShares);

        position[id][onBehalf].supplyShares -= shares;
        market[id].totalSupplyShares -= shares.toUint128();
        market[id].totalSupplyAssets -= assets.toUint128();

        require(market[id].totalBorrowAssets <= market[id].totalSupplyAssets, ErrorsLib.INSUFFICIENT_LIQUIDITY);

        emit EventsLib.Withdraw(id, msg.sender, onBehalf, receiver, assets, shares);

        IERC20(marketParams.loanToken).safeTransfer(receiver, assets);

        return (assets, shares);
    }
```

`supply()` doesn't have this check because a user can supply for any other user, but `withdraw()` must have this check for obvious reasons:

```solidity
    function _isSenderAuthorized(address onBehalf) internal view returns (bool) {
        return msg.sender == onBehalf || isAuthorized[onBehalf][msg.sender];
    }
```

Authorization is set by `setAuthorization()` and `setAuthorizationWithSig()`, pretty much the same idea as ERC20 approval and permit.

After that the code performs a liquidity check: `market[id].totalBorrowAssets <= market[id].totalSupplyAssets` (you can’t withdraw assets currently borrowed) and transfers assets back to the user.

## Action 3: supplyCollateral and withdrawCollateral

As we mentioned earlier, `supply()` and `withdraw()` are related to the interest-earning functionality only — the tokens provided via `supply()` cannot be used as collateral. The collateral-related functions are `supplyCollateral()` and `withdrawCollateral()`.

### supplyCollateral

```solidity
    function supplyCollateral(MarketParams memory marketParams, uint256 assets, address onBehalf, bytes calldata data)
        external
    {
        Id id = marketParams.id();
        require(market[id].lastUpdate != 0, ErrorsLib.MARKET_NOT_CREATED);
        require(assets != 0, ErrorsLib.ZERO_ASSETS);
        require(onBehalf != address(0), ErrorsLib.ZERO_ADDRESS);

        // Don't accrue interest because it's not required and it saves gas.

        position[id][onBehalf].collateral += assets.toUint128();

        emit EventsLib.SupplyCollateral(id, msg.sender, onBehalf, assets);

        if (data.length > 0) IMorphoSupplyCollateralCallback(msg.sender).onMorphoSupplyCollateral(assets, data);

        IERC20(marketParams.collateralToken).safeTransferFrom(msg.sender, address(this), assets);
    }
```

`position[id][onBehalf].collateral` is a field of struct Position defined in IMorpho.sol. Again, from this definition we can clearly see supply/borrow and collateral are handled separately and `collateral` is an independent accounting in storage:

```solidity
struct Position {
    uint256 supplyShares;
    uint128 borrowShares;
    uint128 collateral;
}
```

A natural question to ask is: why do most market-level functions in Morpho.sol call `_accrueInterest(marketParams, id);`, but `supplyCollateral()` does not? (Note that `flashLoan()` also skips interest accrual, but that function is not market-specific.) The reason is that `supplyCollateral()` essentially only performs `position[id][onBehalf].collateral += assets.toUint128();`, and this state variable update does not depend on interest accrual or any state variable that is updated during interest accrual.

### withdrawCollateral

`withdrawCollateral()` is a mirror of `supplyCollateral()` but with additional authorization check and health check:

```solidity
    function withdrawCollateral(MarketParams memory marketParams, uint256 assets, address onBehalf, address receiver)
        external
    {
        Id id = marketParams.id();
        require(market[id].lastUpdate != 0, ErrorsLib.MARKET_NOT_CREATED);
        require(assets != 0, ErrorsLib.ZERO_ASSETS);
        require(receiver != address(0), ErrorsLib.ZERO_ADDRESS);
        // No need to verify that onBehalf != address(0) thanks to the following authorization check.
        require(_isSenderAuthorized(onBehalf), ErrorsLib.UNAUTHORIZED);

        _accrueInterest(marketParams, id);

        position[id][onBehalf].collateral -= assets.toUint128();

        require(_isHealthy(marketParams, id, onBehalf), ErrorsLib.INSUFFICIENT_COLLATERAL);

        emit EventsLib.WithdrawCollateral(id, msg.sender, onBehalf, receiver, assets);

        IERC20(marketParams.collateralToken).safeTransfer(receiver, assets);
    }
```

Health check is needed here to avoid the situation where the user withdraws collateral and the position becomes liquidatable immediately.

`_isHealthy()` is an overloaded function; the outer level fetches the oracle price and forwards the price to the inner level:

```solidity
    function _isHealthy(MarketParams memory marketParams, Id id, address borrower) internal view returns (bool) {
        if (position[id][borrower].borrowShares == 0) return true;

        uint256 collateralPrice = IOracle(marketParams.oracle).price();

        return _isHealthy(marketParams, id, borrower, collateralPrice);
    }

    function _isHealthy(MarketParams memory marketParams, Id id, address borrower, uint256 collateralPrice)
        internal
        view
        returns (bool)
    {
        uint256 borrowed = uint256(position[id][borrower].borrowShares)
            .toAssetsUp(market[id].totalBorrowAssets, market[id].totalBorrowShares);
        uint256 maxBorrow = uint256(position[id][borrower].collateral).mulDivDown(collateralPrice, ORACLE_PRICE_SCALE)
            .wMulDown(marketParams.lltv);

        return maxBorrow >= borrowed;
    }
```

Here collateral price is the price of the collateral token denominated in the loan token — in other words, the collateral : loan token exchange rate. More precisely, `IOracle.sol` specifies that this price "returns the price of 1 asset of collateral token quoted in 1 asset of loan token, scaled by 1e36." (The `ORACLE_PRICE_SCALE` constant is $10^{36}$.) The price fetched from the oracle is used to compute the max borrow amount for a given user.

Part 3 follows the oracle's price from collateral units to loan units. [Morpho Internals Part 3](/blog/morpho-internals-part-3-oracle)

The inner level of `_isHealthy()` computes the current asset amount that the user borrowed and the maximum that the user can borrow. If the former doesn't exceed the latter then the position is still healthy. The formula used here is:

- `borrowed = "borrowShares converted to assets"`, rounding up ← this rounding direction favors the protocol because more "borrowed" means more debt for the user
- `maxBorrow = collateral * collateralPrice / ORACLE_PRICE_SCALE * LLTV / WAD`, rounding down at each step ← this rounding direction favors the protocol too because a smaller max-borrow amount is a tighter restriction on the user. (In the code, `mulDivDown` handles the price conversion and `wMulDown` handles the LLTV multiplication, both rounding down.)
- The liquidation loan-to-value ratio is an immutable parameter of this market. `createMarket` checks `isLltvEnabled[marketParams.lltv]`. The contract owner can enable additional ratios for new markets. Check the registry on the intended deployment when selecting one.
    - A frontend can show a percentage LTV or a health factor. The contract compares the rounded maximum borrow with outstanding debt directly. That comparison remains meaningful even for an account with no debt.

## Action 4: Borrow and Repay

By this point you should be very familiar with the coding pattern of Morpho Blue. The borrow/repay flow is very similar to the supply/withdraw flow and you should be able to understand the code readily.

### Borrow

```solidity
    function borrow(
        MarketParams memory marketParams,
        uint256 assets,
        uint256 shares,
        address onBehalf,
        address receiver
    ) external returns (uint256, uint256) {
        Id id = marketParams.id();
        require(market[id].lastUpdate != 0, ErrorsLib.MARKET_NOT_CREATED);
        require(UtilsLib.exactlyOneZero(assets, shares), ErrorsLib.INCONSISTENT_INPUT);
        require(receiver != address(0), ErrorsLib.ZERO_ADDRESS);
        // No need to verify that onBehalf != address(0) thanks to the following authorization check.
        require(_isSenderAuthorized(onBehalf), ErrorsLib.UNAUTHORIZED);

        _accrueInterest(marketParams, id);

        if (assets > 0) shares = assets.toSharesUp(market[id].totalBorrowAssets, market[id].totalBorrowShares);
        else assets = shares.toAssetsDown(market[id].totalBorrowAssets, market[id].totalBorrowShares);

        position[id][onBehalf].borrowShares += shares.toUint128();
        market[id].totalBorrowShares += shares.toUint128();
        market[id].totalBorrowAssets += assets.toUint128();

        require(_isHealthy(marketParams, id, onBehalf), ErrorsLib.INSUFFICIENT_COLLATERAL);
        require(market[id].totalBorrowAssets <= market[id].totalSupplyAssets, ErrorsLib.INSUFFICIENT_LIQUIDITY);

        emit EventsLib.Borrow(id, msg.sender, onBehalf, receiver, assets, shares);

        IERC20(marketParams.loanToken).safeTransfer(receiver, assets);

        return (assets, shares);
    }
```

The only thing worth discussing here is the rounding direction:

- `shares = assets.toSharesUp(market[id].totalBorrowAssets, market[id].totalBorrowShares);` ← This is borrowed shares, so rounding up favors protocol (more borrowed shares means more debt for user).
- `assets = shares.toAssetsDown(market[id].totalBorrowAssets, market[id].totalBorrowShares);` ← `assets` is the token amount sent to `receiver`; rounding down favors the protocol (the borrower gets slightly fewer assets for a given number of shares).

The rest of the code (the health check and liquidity check) is straightforward for a lending protocol.

### Repay

```solidity
    function repay(
        MarketParams memory marketParams,
        uint256 assets,
        uint256 shares,
        address onBehalf,
        bytes calldata data
    ) external returns (uint256, uint256) {
        Id id = marketParams.id();
        require(market[id].lastUpdate != 0, ErrorsLib.MARKET_NOT_CREATED);
        require(UtilsLib.exactlyOneZero(assets, shares), ErrorsLib.INCONSISTENT_INPUT);
        require(onBehalf != address(0), ErrorsLib.ZERO_ADDRESS);

        _accrueInterest(marketParams, id);

        if (assets > 0) shares = assets.toSharesDown(market[id].totalBorrowAssets, market[id].totalBorrowShares);
        else assets = shares.toAssetsUp(market[id].totalBorrowAssets, market[id].totalBorrowShares);

        position[id][onBehalf].borrowShares -= shares.toUint128();
        market[id].totalBorrowShares -= shares.toUint128();
        market[id].totalBorrowAssets = UtilsLib.zeroFloorSub(market[id].totalBorrowAssets, assets).toUint128();

        // `assets` may be greater than `totalBorrowAssets` by 1.
        emit EventsLib.Repay(id, msg.sender, onBehalf, assets, shares);

        if (data.length > 0) IMorphoRepayCallback(msg.sender).onMorphoRepay(assets, data);

        IERC20(marketParams.loanToken).safeTransferFrom(msg.sender, address(this), assets);

        return (assets, shares);
    }
```

The new thing here is `UtilsLib.zeroFloorSub()`. This util function returns `max(0, x - y)` but the algorithm isn’t immediately understandable:

```solidity
    function zeroFloorSub(uint256 x, uint256 y) internal pure returns (uint256 z) {
        assembly {
            z := mul(gt(x, y), sub(x, y))
        }
    }

```

Let’s write out all the possible cases:

- If x > y, `gt(x, y)` returns 1, `sub(x, y)` is a positive integer, `mul(gt(x, y), sub(x, y)) = x - y`.
- If x ≤ y, `gt(x, y)` returns 0, `sub(x, y)` underflows (wraps) in `uint256`, but `mul(0, <anything>) = 0`.
- Therefore this assembly returns either x - y or 0 but never returns anything negative.

Back to `repay()`, the line `market[id].totalBorrowAssets = UtilsLib.zeroFloorSub(market[id].totalBorrowAssets, assets).toUint128();` computes `market[id].totalBorrowAssets - assets` but clamps the result to 0 if it would underflow. The code allows the user to repay slightly more than necessary and this clamp prevents a revert. (As the code comment notes, `assets` may exceed `totalBorrowAssets` by 1 due to rounding.)

## Action 5: Flashloan

No fee, no need to repay manually: the code sends you tokens, then pulls them back. This is probably the most minimalist flashloan you will ever see:

```solidity
    function flashLoan(address token, uint256 assets, bytes calldata data) external {
        require(assets != 0, ErrorsLib.ZERO_ASSETS);

        emit EventsLib.FlashLoan(msg.sender, token, assets);

        IERC20(token).safeTransfer(msg.sender, assets);

        IMorphoFlashLoanCallback(msg.sender).onMorphoFlashLoan(assets, data);

        IERC20(token).safeTransferFrom(msg.sender, address(this), assets);
    }
```

**WARNING:** The easy part of the codebase ends here. Actions 6 and 7 are more involved — be prepared.

## Action 6: Liquidation

The most crucial functions in this codebase are `liquidate()` and `_accrueInterest()`. Looking at `liquidate()`, the beginning of this function is the same as `supply()` where it expects a positive `seizedAssets` or `repaidShares` but not both:

```solidity
    function liquidate(
        MarketParams memory marketParams,
        address borrower,
        uint256 seizedAssets,
        uint256 repaidShares,
        bytes calldata data
    ) external returns (uint256, uint256) {
        Id id = marketParams.id();
        require(market[id].lastUpdate != 0, ErrorsLib.MARKET_NOT_CREATED);
        require(UtilsLib.exactlyOneZero(seizedAssets, repaidShares), ErrorsLib.INCONSISTENT_INPUT);

        _accrueInterest(marketParams, id);
```

Next you will see some code enclosed in bare curly braces `{ ... }` (this is a scoping block to prevent the "Stack Too Deep" compiler error). Inside the block the code performs the following computations:

- Fetch collateral price from oracle
- Perform health check to make sure the position isn’t healthy
- Compute liquidation incentive factor (LIF) ← will discuss this in depth in a moment
- Compute `seizedAssets` or `repaidShares` depending on whichever branch the user chose. This computation considers the LIF. In short, the amount of collateral that a liquidator can get is the debt being liquidated multiplied by the liquidation incentive factor.

```solidity
        {
            uint256 collateralPrice = IOracle(marketParams.oracle).price();

            require(!_isHealthy(marketParams, id, borrower, collateralPrice), ErrorsLib.HEALTHY_POSITION);

            // The liquidation incentive factor is min(maxLiquidationIncentiveFactor, 1/(1 - cursor*(1 - lltv))).
            uint256 liquidationIncentiveFactor = UtilsLib.min(
                MAX_LIQUIDATION_INCENTIVE_FACTOR,
                WAD.wDivDown(WAD - LIQUIDATION_CURSOR.wMulDown(WAD - marketParams.lltv))
            );

            if (seizedAssets > 0) {
                uint256 seizedAssetsQuoted = seizedAssets.mulDivUp(collateralPrice, ORACLE_PRICE_SCALE);

                repaidShares = seizedAssetsQuoted.wDivUp(liquidationIncentiveFactor)
                    .toSharesUp(market[id].totalBorrowAssets, market[id].totalBorrowShares);
            } else {
                seizedAssets = repaidShares.toAssetsDown(market[id].totalBorrowAssets, market[id].totalBorrowShares)
                    .wMulDown(liquidationIncentiveFactor).mulDivDown(ORACLE_PRICE_SCALE, collateralPrice);
            }
        }
        uint256 repaidAssets = repaidShares.toAssetsUp(market[id].totalBorrowAssets, market[id].totalBorrowShares);

        position[id][borrower].borrowShares -= repaidShares.toUint128();
        market[id].totalBorrowShares -= repaidShares.toUint128();
        market[id].totalBorrowAssets = UtilsLib.zeroFloorSub(market[id].totalBorrowAssets, repaidAssets).toUint128();

        position[id][borrower].collateral -= seizedAssets.toUint128();
```

Exiting the block, the code converts `repaidShares` to `repaidAssets` (rounding up since `repaidAssets` is the token amount pulled from the liquidator) and updates some state variables like always.

### Liquidation incentive factors (LIF)

**Doc:** https://docs.morpho.org/learn/concepts/liquidation/#liquidation-incentive-factor-lif

The liquidation incentive can compensate a liquidator for costs and price movement. This incentive is paid by the borrower indirectly: Morpho adjusts the exchange rate between repaid debt and seized collateral by `liquidationIncentiveFactor`.

- If the liquidator specifies `seizedAssets`, the contract computes `repaidShares` by dividing the collateral value (quoted in loan token) by `liquidationIncentiveFactor`, so the liquidator repays less debt for the same collateral seized.
- If the liquidator specifies `repaidShares`, the contract computes `seizedAssets` by multiplying by `liquidationIncentiveFactor`, so the liquidator seizes more collateral for the same debt repaid.

Although not explicitly mentioned in the code, `liquidationIncentiveFactor - 1` is also called "liquidation penalty" in Morpho’s frontend.

```solidity
            if (seizedAssets > 0) {
                uint256 seizedAssetsQuoted = seizedAssets.mulDivUp(collateralPrice, ORACLE_PRICE_SCALE);

                repaidShares = seizedAssetsQuoted.wDivUp(liquidationIncentiveFactor)
                    .toSharesUp(market[id].totalBorrowAssets, market[id].totalBorrowShares);
            } else {
                seizedAssets = repaidShares.toAssetsDown(market[id].totalBorrowAssets, market[id].totalBorrowShares)
                    .wMulDown(liquidationIncentiveFactor).mulDivDown(ORACLE_PRICE_SCALE, collateralPrice);
            }
```

The formula for LIF is:

$$
LIF = \min\left(M, \frac{1}{\beta \ast LLTV + (1 - \beta)}\right), \text{ with } \beta = 0.3 \text{ and } M = 1.15
$$

Here $\beta = 0.3$ is called `LIQUIDATION_CURSOR` in code and $M = 1.15$ is called `MAX_LIQUIDATION_INCENTIVE_FACTOR` in code.

The following graph from the docs visualizes this relationship:

![Liquidation incentive factor curve as liquidation LTV increases](/images/blog/LIF.png)

Just from the graph you can tell:

1. The incentive increases as LLTV decreases, up to the 1.15 cap. The implementation uses integer WAD arithmetic.
2. It stays constant at 1.15 until LLTV is around 0.565, then it starts to decrease (the formula is a hyperbola $1/(ax+b)$, though it looks roughly linear over the visible range)
3. The higher the LLTV, the lower the LIF

Simply speaking, the formula shows that LIF is capped by $M$ and otherwise decreases as LLTV increases. In practice, more volatile / riskier collateral is usually assigned a lower LLTV: this makes positions become liquidatable earlier (more time to liquidate before collateral is exhausted) and, through the formula, yields a higher LIF (higher liquidator incentive). The goal is to encourage timely liquidations so that large price drops or execution/oracle delays are less likely to translate into realized bad debt.

### Bad debt

Bad Debt occurs when a borrower's collateral is completely seized (reduced to zero) during a liquidation, but they still have remaining debt (borrow shares). This happens when the value of the collateral drops so significantly that even seizing 100% of it is not enough to repay the entire loan plus the liquidation incentive. The remaining debt is "bad" because there is no collateral backing it anymore:

```solidity
        uint256 badDebtShares;
        uint256 badDebtAssets;
        if (position[id][borrower].collateral == 0) {
            badDebtShares = position[id][borrower].borrowShares;
            badDebtAssets = UtilsLib.min(
                market[id].totalBorrowAssets,
                badDebtShares.toAssetsUp(market[id].totalBorrowAssets, market[id].totalBorrowShares)
            );

            market[id].totalBorrowAssets -= badDebtAssets.toUint128();
            market[id].totalSupplyAssets -= badDebtAssets.toUint128();
            market[id].totalBorrowShares -= badDebtShares.toUint128();
            position[id][borrower].borrowShares = 0;
        }
```

When bad debt occurs, the code reduces 4 state variables:

- `market[id].totalBorrowAssets` is decreased ← eliminate bad debt from market-level accounting
- `market[id].totalSupplyAssets` is decreased ← this is crucial: it reduces share price for everyone
- `market[id].totalBorrowShares` is decreased ← eliminate bad debt from market-level accounting
- `position[id][borrower].borrowShares` is set to 0 ← eliminate bad debt from user-level accounting

The write-down reduces the asset value of outstanding supply shares for this market. Suppliers in other market IDs have separate totals.

$$
Share Price = \frac{TotalSupplyAssets}{TotalSupplyShares}
$$

So when total supply assets goes down while total supply shares stays the same, the share price decreases — meaning every supplier absorbs a proportional loss.

Interest can change both a borrower’s debt and a lender’s claim even when neither submits a transaction. The next call brings those balances up to date.

## Action 7: Interest accrual

The design of interest accrual is similar to Compound: almost all state-changing market functions invoke `_accrueInterest()` (the exceptions being `supplyCollateral()` and `flashLoan()`).

First, the code determines how many seconds have passed since the last time interest was accrued. If zero seconds have elapsed, it returns immediately. With a nonzero IRM it calls the contract associated with the market to get the current per-second borrow rate (scaled by WAD) (this part will be explained in Part 2 of this series). **At the very end of the function** (not shown in this snippet), the code updates `market[id].lastUpdate = uint128(block.timestamp)` so the next call knows when interest was last accrued.

```solidity
    // morpho-blue/src/Morpho.sol
    function _accrueInterest(MarketParams memory marketParams, Id id) internal {
        uint256 elapsed = block.timestamp - market[id].lastUpdate;
        if (elapsed == 0) return;

        if (marketParams.irm != address(0)) {
            uint256 borrowRate = IIrm(marketParams.irm).borrowRate(marketParams, market[id]);
```

### wTaylorCompounded

```solidity
           uint256 interest = market[id].totalBorrowAssets.wMulDown(borrowRate.wTaylorCompounded(elapsed));

```

Instead of simple interest (`rate * time`), the code uses continuous compounding: `MathLib.wTaylorCompounded()`:

```solidity
    /// @dev Returns the sum of the first three non-zero terms of a Taylor expansion of e^(nx) - 1, to approximate a
    /// continuous compound interest rate.
    function wTaylorCompounded(uint256 x, uint256 n) internal pure returns (uint256) {
        uint256 firstTerm = x * n;
        uint256 secondTerm = mulDivDown(firstTerm, firstTerm, 2 * WAD);
        uint256 thirdTerm = mulDivDown(secondTerm, firstTerm, 3 * WAD);

        return firstTerm + secondTerm + thirdTerm;
    }
```

As the comment says, this is an approximation of the Taylor expansion of $e^{rt} - 1$. In the code, the parameter `x` is $r$ (the per-second borrow rate, WAD-scaled, returned by the IRM) and `n` is $t$ (the elapsed time in seconds). So `firstTerm = x * n` computes $rt$ in WAD.

Recall from elementary math that discrete compounding can be written as $A = P\left(1 + \frac{R}{m}\right)^{mt}$ where $P$ is principal, $R$ is an annual interest rate, $m$ is the number of compounding periods per year, and $t$ is time in years. (We use $m$ for periods here to avoid confusion with the code's `n`.) Taking the limit as $m \to \infty$:

$$
\lim_{m \to \infty} \left(1 + \frac{R}{m}\right)^{mt} = e^{Rt}
$$

This follows from the definition $e = \lim_{k \to \infty} \left(1 + \frac{1}{k}\right)^k$: substitute $k = \frac{m}{R}$ so the expression becomes $\left(\left(1 + \frac{1}{k}\right)^k\right)^{Rt} \to e^{Rt}$. With this limit, the total amount becomes $A = P \cdot e^{Rt}$.

Calculating $e^{rt}$ directly on-chain is tough. The way Morpho does it is through an approximation of $e^{rt} - 1$ (minus one since we are computing interest only excluding the principal) using Taylor expansion, but only up to the precision of first 3 terms:

$$
\begin{aligned}
e^x &\approx 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots \\ e^x - 1 &\approx x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots \\ e^{rt} - 1 &\approx rt + \frac{(rt)^2}{2!} + \frac{(rt)^3}{3!} + \dots
\end{aligned}
$$

The last equation is what `wTaylorCompounded()` computes. Back to upper level code `_accrueInterest()`, the code computes:

$$
\text{Interest} = P \times (e^{rt} - 1) \approx P \times \left( rt + \frac{(rt)^2}{2} + \frac{(rt)^3}{6} \right)
$$

This approximation is accurate enough for typical interest rates and accrual periods, and saves gas compared to a more complete series. After computing the interest, the code increments `market[id].totalBorrowAssets` and `market[id].totalSupplyAssets` to reflect the change.

### Share system

```solidity
            market[id].totalBorrowAssets += interest.toUint128();
            market[id].totalSupplyAssets += interest.toUint128();
```

Although not entirely explicit in the code, you should already notice that interest is distributed through the ERC4626-style share system we described at the start. Throughout the codebase, "assets" represent the actual token amount and "shares" represent a claim on a portion of the total assets in the pool.

When you supply assets, you receive shares (represented by an increment in `position[id][onBehalf].supplyShares`). When interest accrues, the total assets in the pool increase (because borrowers owe more), but the total shares remain constant (excluding new deposits/withdrawals). This means the value of each share increases over time. The formula is (as we already saw in the bad debt section):

$$
SharePrice = \frac{TotalAssets}{TotalShares}
$$

In `_accrueInterest()`, `market[id].totalSupplyAssets` is the numerator in the formula above. It goes up while total shares stays the same, so the share price goes up.

It is worth mentioning that `market[id].totalBorrowAssets` is also incremented because accrued interest becomes new debt. When interest accrues:

- **For Borrowers:** The interest is added to their debt load. If the total debt was 100 and 1 unit of interest accrues, the total debt is now 101. This is why `totalBorrowAssets` increases. When borrowers call `repay()`, they will have to repay the interest portion too and `totalBorrowAssets` gets decremented.
- **For Suppliers:** That same interest is revenue. It increases the total pool of assets backing the supply shares. This is why `totalSupplyAssets` is also incremented on the next line. When suppliers call `withdraw()`, they will receive the interest portion too and `totalSupplyAssets` gets decremented.

### Fee handling

```solidity
            uint256 feeShares;
            if (market[id].fee != 0) {
                uint256 feeAmount = interest.wMulDown(market[id].fee);
                // The fee amount is subtracted from the total supply in this calculation to compensate for the fact
                // that total supply is already increased by the full interest (including the fee amount).
                feeShares =
                    feeAmount.toSharesDown(market[id].totalSupplyAssets - feeAmount, market[id].totalSupplyShares);
                position[id][feeRecipient].supplyShares += feeShares;
                market[id].totalSupplyShares += feeShares.toUint128();
            }
```

If the fee feature is turned on, the code mints new supply shares to `feeRecipient`, diluting existing suppliers proportionally. The key subtlety is the `totalSupplyAssets - feeAmount` in the denominator: at this point in the code, `totalSupplyAssets` has already been incremented by the *full* interest amount (which includes the fee portion). To price the fee shares correctly, we must use the supply total *before* the fee was added — otherwise the fee recipient would receive fewer shares than they deserve. This design avoids having a separate entry in struct `Position` for tracking fees; it reuses the share system elegantly.
