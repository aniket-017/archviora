// PM2 process for the ARCHVIORA website. Started by scripts/deploy.sh.
module.exports = {
  apps: [
    {
      name: "archviora",
      cwd: __dirname,
      script: "node_modules/next/dist/bin/next",
      args: "start -p 7452 -H 127.0.0.1",
      env: { NODE_ENV: "production", PORT: "7452" },
      instances: 1,
      autorestart: true,
      max_memory_restart: "600M",
    },
  ],
};
