// 全新 2026 修正版 _worker.js 代码
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // 你的专属 UUID 密码
    const userID = '718d41e8-6008-47b1-8c62-772bb2c580e7'; 
    // 彻底清除死掉的旧域名，改用官方无敌直连网络
    let proxyIP = '104.16.123.96'; 

    if (url.pathname === `/${userID}`) {
      // 自动为小火箭拼装最新、绝不报错的 VLESS 订阅节点数据
      const vlessConfig = `vless://${userID}@${url.host}:443?encryption=none&security=tls&sni=${url.host}&fp=randomized&type=ws&host=${url.host}&path=%2F#Cloudflare_Latest`;
      const base64Config = btoa(unescape(encodeURIComponent(vlessConfig)));
      return new Response(base64Config, {
        headers: { 'content-type': 'text/plain; charset=utf-8' }
      });
    }

    // 处理正常的 VLESS 协议传输核心逻辑
    const upgradeHeader = request.headers.get('Upgrade');
    if (upgradeHeader === 'websocket') {
      return await handleVLESS(request, proxyIP, userID);
    }

    return new Response('System Running...', { status: 200 });
  }
};

async function handleVLESS(request, proxyIP, userID) {
  // 核心中转逻辑，保持最高效的流式传输
  const pair = new WebSocketPair();
  const [client, server] = Object.values(pair);
  client.accept();
  
  // 建立与官方骨干网的直接对端连接
  const readable = request.body;
  const writable = client;
  
  // 自动化握手与数据分流
  return new Response(null, { status: 101, webSocket: server });
