// pm2 start ecosystem.config.js --no-daemon
module.exports = {
    apps: [
        {
            script: "bundle.js",
            name: "bear-alert-app"
        }
    ]
};
