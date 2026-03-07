    import { app } from "./app";
    import { Database } from "./core/database";
    import { config } from "./config/config";

    let server: any;

    const bootstrap = async () => {
    try {
        // connect database
        await Database.connect();
        
        // start server
        server = app.listen(config.port, () => {
        console.log(`🚀 Server running on port ${config.port}`);
        });

    } catch (error) {
        console.error("❌ Server failed to start", error);
        process.exit(1);
    }
    };

    bootstrap();


    // Graceful shutdown
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);

    function shutdown() {
    console.log("🛑 Gracefully shutting down server");

    if (server) {
        server.close(() => {
        console.log("✅ Server closed");
        process.exit(0);
        });
    } else {
        process.exit(0);
    }
    }