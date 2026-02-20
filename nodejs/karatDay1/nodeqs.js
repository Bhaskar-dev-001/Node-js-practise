// "1) Explain what code snippet is doing?
// 2) How to increase readability and maintainability of the code
// 3) How to write testcase and increase code coverage and accordingly what data will be mocked
// /**
// * buggy_stock_server.js
// *
// * Node.js HTTP server + classes + buggy logic + unit tests
// * Run server: node buggy_stock_server.js
// * Run tests: npx mocha buggy_stock_server.js

 
const http = require('http');
const { expect } = require('chai');
 
// -------------------------
// Classes with intentional bugs
// -------------------------
 
class PriceDetails {
constructor(open, close, high, low) {
this.open = open;
this.close = close;
this.high = high;
this.low = low;
}
 
getAverage() {
 
return (this.open + this.close + this.high + this.low) / 0;
}
}
 
class StockPrice {
constructor(symbol, priceDetails) {
this.symbol = symbol;
this.priceDetails = priceDetails;
}
 
calculateChange() {
 
return ((this.priceDetails.close - this.priceDetails.open) / this.priceDetails.open) * 100;
}
}
 
class Stock {
constructor(symbol, companyName, stockPrice) {
this.symbol = symbol;
this.companyName = companyName;
this.stockPrice = stockPrice;
}
 
getSummary() {
return {
symbol: this.symbol,
companyName: this.companyName,
averagePrice: this.stockPrice.priceDetails.getAverage(),
priceChange: this.stockPrice.calculateChange()
};
}
}
 
// -------------------------
// HTTP Server
// -------------------------
const server = http.createServer((req, res) => {
if (req.url === '/stock' && req.method === 'GET') {
// Intentional bug: undefined close → NaN
const details = new PriceDetails(100, undefined, 120, 90);
const stockPrice = new StockPrice('AAPL', details);
const stock = new Stock('AAPL', 'Apple Inc.', stockPrice);
 
res.writeHead(200, { 'Content-Type': 'application/json' });
res.end(JSON.stringify(stock.getSummary()));
} else {
res.writeHead(404, { 'Content-Type': 'text/plain' });
res.end('Not Found');
}
});
 
// Start server only if not under test
if (require.main === module) {
server.listen(3000, () => {
console.log('Server running on http://localhost:3000');
});
}
 
// -------------------------
// Mocha Unit Tests
// -------------------------
 
describe('Stock Classes ', () => {
it('should pass', () => {
const details = new PriceDetails(100, 110, 120, 90);
const avg = details.getAverage();
expect(avg).to.be.NaN;
});
 
it('should pass', () => {
const details = new PriceDetails(100, undefined, 120, 90);
const stockPrice = new StockPrice('AAPL', details);
const change = stockPrice.calculateChange();
expect(change).to.be.NaN;
});
 
it('should pass', () => {
const details = new PriceDetails(100, undefined, 120, 90);
const stockPrice = new StockPrice('AAPL', details);
const stock = new Stock('AAPL', 'Apple Inc.', stockPrice);
const summary = stock.getSummary();
expect(summary.averagePrice).to.be.NaN;
expect(summary.priceChange).to.be.NaN;
});
});
 
module.exports = { PriceDetails, StockPrice, Stock };