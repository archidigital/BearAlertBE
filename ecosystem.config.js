// pm2 start ecosystem.config.js --no-daemon
module.exports = {
    apps: [
        {
            script: "bundle/bundle.js",
            name: "main-app"
        }
    ]
};
