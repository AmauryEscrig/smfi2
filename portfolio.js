export default class Portfolio {
  constructor(cash=10000){
    this.cash = cash;
    this.stocksOwned = 0;
    this.historyContainer = document.getElementById("tradeHistory");
  }

  buy(price,qty){
    const cost = price*qty;
    if(cost>this.cash) {alert("Not enough cash"); return false;}
    this.cash -= cost;
    this.stocksOwned += qty;
    this.logTrade("BUY",qty,price);
    return true;
  }

  sell(price,qty){
    if(qty>this.stocksOwned){alert("Not enough stocks"); return false;}
    this.cash += price*qty;
    this.stocksOwned -= qty;
    this.logTrade("SELL",qty,price);
    return true;
  }

  updateUI(currentPrice){
    const val = this.cash + this.stocksOwned*currentPrice;
    const pnl = val - 10000;
    document.getElementById("cashDisplay").textContent = this.cash.toFixed(2);
    document.getElementById("stocksDisplay").textContent = this.stocksOwned;
    document.getElementById("portfolioValue").textContent = val.toFixed(2);
    const elem = document.getElementById("unrealPnL");
    elem.textContent = pnl.toFixed(2);
    elem.className = pnl>=0?"positive":"negative";
  }

  logTrade(side,qty,price){
    const li = document.createElement("li");
    li.textContent = `${side} ${qty} @ ${price}`;
    this.historyContainer.appendChild(li);
  }
}
