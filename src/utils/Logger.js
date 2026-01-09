export class Logger {
    static getTime() {
        return new Date().toLocaleString();
    }

    static info(message) {
        console.log(`\x1b[37m[${this.getTime()}] INFO: ${message}\x1b[0m`);
    }

    static success(message) {
        console.log(`\x1b[32m[${this.getTime()}] SUCCESS: ${message}\x1b[0m`);
    }

    static warn(message) {
        console.log(`\x1b[33m[${this.getTime()}] WARN: ${message}\x1b[0m`);
    }

    static error(message) {
        console.log(`\x1b[31m[${this.getTime()}] ERROR: ${message}\x1b[0m`);
    }

    static debug(message) {
        console.log(`\x1b[36m[${this.getTime()}] DEBUG: ${message}\x1b[0m`);
    }
}
