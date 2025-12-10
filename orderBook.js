export default class OrderBook {
  constructor(containerId, levels=8){
    this.container = document.getElementById(containerId);
    this.levels = levels;
    this.onBuy = null;
    this.onSell = null;
  }

  setCallbacks(buyCallback, sellCallback){
    this.onBuy = buyCallback;
    this.onSell = sellCallback;
  }

  render(currentPrice){
    this.container.innerHTML = "";
    for(let i=0;i<this.levels;i++){
      const bidPrice = +(currentPrice - Math.random()*5).toFixed(2);
      const askPrice = +(currentPrice + Math.random()*5).toFixed(2);
      const bidQty = Math.floor(Math.random()*10)+1;
      const askQty = Math.floor(Math.random()*10)+1;

      const bidBtn = document.createElement("button");
      bidBtn.textContent = `${bidQty} @ ${bidPrice}`;
      bidBtn.className = "orderBtn";
      bidBtn.style.backgroundColor=`rgba(76,175,80,${0.3+0.07*bidQty})`;
      bidBtn.onclick = ()=> this.onBuy && this.onBuy(bidPrice,bidQty);

      const askBtn = document.createElement("button");
      askBtn.textContent = `${askQty} @ ${askPrice}`;
      askBtn.className = "orderBtn";
      askBtn.style.backgroundColor=`rgba(244,67,54,${0.3+0.07*askQty})`;
      askBtn.onclick = ()=> this.onSell && this.onSell(askPrice,askQty);

      const row = document.createElement("div");
      row.className = "ladderRow";
      row.appendChild(bidBtn);
      row.appendChild(askBtn);
      this.container.appendChild(row);
    }
  }
}
