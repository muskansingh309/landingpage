'use client';
import { useEffect, useRef, memo } from 'react';

function TradingViewWidget() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;
    
    // Clear any existing content
    container.current.innerHTML = '';
    
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `
      {
        "autosize": true,
        "symbol": "NASDAQ:AAPL",
        "interval": "D",
        "timezone": "Etc/UTC",
        "theme": "light",
        "style": "1",
        "locale": "en",
        "backgroundColor": "rgba(255, 255, 255, 0)",
        "gridColor": "rgba(200, 200, 200, 0.1)",
        "hide_top_toolbar": true,
        "hide_legend": true,
        "hide_side_toolbar": true,
        "allow_symbol_change": false,
        "save_image": false,
        "calendar": false,
        "hide_volume": true,
        "support_host": "https://www.tradingview.com"
      }`;
    container.current.appendChild(script);
  }, []);

  return (
    <div 
      className="tradingview-widget-container" 
      ref={container} 
      style={{ 
        height: "100%", 
        width: "100%",
        position: "absolute",
        top: 0,
        left: 0,
        opacity: 0.25,
        pointerEvents: "none"
      }}
    >
      <div 
        className="tradingview-widget-container__widget" 
        style={{ height: "100%", width: "100%" }}
      />
    </div>
  );
}

export default memo(TradingViewWidget);
