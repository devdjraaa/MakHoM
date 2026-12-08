// Configuration PM2 : garde MakHom en marche et le relance après un redémarrage.
module.exports = {
  apps: [
    {
      name: "makhom",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3000 -H 127.0.0.1",
      cwd: __dirname,
      env: { NODE_ENV: "production" },
      max_memory_restart: "512M",
    },
  ],
};
