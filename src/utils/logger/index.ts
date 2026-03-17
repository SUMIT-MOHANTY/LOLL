/**
 * Logger utility for consistent application logging
 */
enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

class Logger {
  private context: string;
  private enableConsole: boolean = true;

  constructor(context: string) {
    this.context = context;
  }

  debug(message: string, ...meta: any[]): void {
    this.log(LogLevel.DEBUG, message, meta);
  }

  info(message: string, ...meta: any[]): void {
    this.log(LogLevel.INFO, message, meta);
  }

  warn(message: string, ...meta: any[]): void {
    this.log(LogLevel.WARN, message, meta);
  }

  error(message: string, error?: Error, ...meta: any[]): void {
    this.log(LogLevel.ERROR, message, [...meta, error ? { error: error.stack || error.message } : null]);
  }

  private log(level: LogLevel, message: string, meta: any[] = []): void {
    const timestamp = new Date().toISOString();
    const formattedMeta = meta.length ? JSON.stringify(meta) : '';

    const logMessage = `[${timestamp}] [${level}] [${this.context}] ${message} ${formattedMeta}`;

    if (this.enableConsole) {
      switch(level) {
        case LogLevel.DEBUG:
          console.debug(logMessage);
          break;
        case LogLevel.INFO:
          console.info(logMessage);
          break;
        case LogLevel.WARN:
          console.warn(logMessage);
          break;
        case LogLevel.ERROR:
          console.error(logMessage);
          break;
      }
    }
  }
}

export const createLogger = (context: string): Logger => {
  return new Logger(context);
};

export default Logger;
