export interface ServerConfig {
  port: number;
  env: string;
  logLevel: string;
}

const serverConfig: ServerConfig = {
  port: parseInt(process.env.PORT || '8000', 10),
  env: process.env.NODE_ENV || 'development',
  logLevel: process.env.LOG_LEVEL || 'info',
};

export default serverConfig;
