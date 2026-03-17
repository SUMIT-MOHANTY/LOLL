/**
 * Logging utility
 * @module logger
 */

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogOptions {
  timestamp?: boolean;
  prefix?: string;
}

class Logger {
  private defaultOptions: LogOptions = {
    timestamp: true,
    prefix: 'APP'
  };

  /**
   * Format a log message with timestamp and prefix
   */
  private formatMessage(message: string, level: LogLevel, options: LogOptions = {}): string {
    const opts = { ...this.defaultOptions, ...options };
    const timestamp = opts.timestamp ? `[${new Date().toISOString()}]` : '';
    const prefix = opts.prefix ? `[${opts.prefix}]` : '';
    const levelTag = `[${level.toUpperCase()}]`;

    return `${timestamp}${prefix}${levelTag} ${message}`;
  }

  /**
   * Log an info message
   */
  info(message: string, options?: LogOptions): void {
    console.info(this.formatMessage(message, 'info', options));
  }

  /**
   * Log a warning message
   */
  warn(message: string, options?: LogOptions): void {
    console.warn(this.formatMessage(message, 'warn', options));
  }

  /**
   * Log an error message
   */
  error(message: string, options?: LogOptions): void {
    console.error(this.formatMessage(message, 'error', options));
  }

  /**
   * Log a debug message
   */
  debug(message: string, options?: LogOptions): void {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(this.formatMessage(message, 'debug', options));
    }
  }
}

export const logger = new Logger();
