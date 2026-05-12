
console.log("🔥 iPhone 11 FF Ultra Script Loaded");

function onRequest(context, request) {
    const host = request.host || "";
    
    if (host.includes("ff.garena") || 
        host.includes("freefire") || 
        host.includes("garena") || 
        host.includes("ff-") || 
        host.includes("dts") || 
        host.includes("api")) {
        
        request.headers["Connection"] = "keep-alive";
        request.headers["Cache-Control"] = "no-cache";
        request.headers["Pragma"] = "no-cache";
        request.headers["X-Forwarded-For"] = "127.0.0.1";
        request.headers["X-Real-IP"] = "127.0.0.1";
        request.headers["User-Agent"] = "Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15";
        
        if (request.method === "POST" && request.body) {
            const path = request.path.toLowerCase();
            if (path.includes("aim") || 
                path.includes("shoot") || 
                path.includes("fire") || 
                path.includes("move") || 
                path.includes("rotation") || 
                path.includes("player") || 
                path.includes("attack")) {
                
                console.log("🎯 Bám Đầu Priority: " + path);
            }
        }
        
        console.log(`✅ REQ: ${request.method} ${request.path}`);
    }
    return request;
}

function onResponse(context, response) {
    const host = context.request.host || "";
    
    if (host.includes("ff.garena") || 
        host.includes("freefire") || 
        host.includes("garena")) {
        
        response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate";
        response.headers["Pragma"] = "no-cache";
        response.headers["Expires"] = "0";
        
        if (response.statusCode === 200) {
            console.log(`🚀 RES OK: ${context.request.path}`);
        }
    }
    return response;
}