export default class MarketChart {
  constructor(initialPrice=100){
    this.price = initialPrice;
    this.candles = [{t:0,o:initialPrice,h:initialPrice,l:initialPrice,c:initialPrice}];
    this.chart = null;
  }

  init(canvasId){
    const ctx = document.getElementById(canvasId).getContext("2d");
    this.chart = new Chart(ctx,{
      type: "candlestick",
      data: {datasets:[{label:"Price", data:this.candles}]},
      options: {plugins:{legend:{display:false}}}
    });
  }

  tick(){
    this.price += (Math.random()-0.5)*2;
    this.price = Math.max(1,this.price);

    const last = this.candles[this.candles.length-1];
    last.h = Math.max(last.h,this.price);
    last.l = Math.min(last.l,this.price);
    last.c = this.price;

    this.chart.update();
    return this.price;
  }

  getCurrentPrice(){ return this.price; }
}
