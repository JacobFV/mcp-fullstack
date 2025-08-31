/**
 * Type declarations for node-windows, node-mac, node-linux
 */

declare module 'node-windows' {
  export class Service {
    constructor(options: any);
    on(event: string, callback: Function): void;
    install(): void;
    uninstall(): void;
    start(): void;
    stop(): void;
  }
}

declare module 'node-mac' {
  export class Service {
    constructor(options: any);
    on(event: string, callback: Function): void;
    install(): void;
    uninstall(): void;
    start(): void;
    stop(): void;
  }
}

declare module 'node-linux' {
  export class Service {
    constructor(options: any);
    on(event: string, callback: Function): void;
    install(): void;
    uninstall(): void;
    start(): void;
    stop(): void;
  }
}
