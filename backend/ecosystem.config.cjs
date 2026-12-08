module.exports = {
  apps: [{
    name: 'fletespro-backend',
    script: 'index.js',
    cwd: '/var/www/html/fletesproweb/backend',
    instances: 1,
    exec_mode: 'fork',
    env: { NODE_ENV: 'production', PORT: 3001 },
    error_file: 'logs/err.log',
    out_file: 'logs/out.log',
    merge_logs: true,
    max_memory_restart: '800M'
  }]
}
