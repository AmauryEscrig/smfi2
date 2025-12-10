import MarketChart from "./marketChart.js";
import OrderBook from "./orderBook.js";
import Portfolio from "./portfolio.js";

document.addEventListener("DOMContentLoaded",()=>{

  const market = new MarketChart(100);
  const portfolio = new Portfolio(10000);
  const orderBook = new OrderBook("orderBook",8);

  market.init("priceChart");
  orderBook.setCallbacks(
    (price,qty)=>{ if(portfolio.buy(price,qty)) portfolio.updateUI(market.getCurrentPrice()); },
    (price,qty)=>{ if(portfolio.sell(price,qty)) portfolio.updateUI(market.getCurrentPrice()); }
  );

  function tick(){
    const price = market.tick();
    orderBook.render(price);
    portfolio.updateUI(price);
  }

  setInterval(tick,1000);
});
