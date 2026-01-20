// src/api/gas.js

export const server = new Proxy({}, {
  get: (_, funcName) => {
    return (...args) => {
      return new Promise((resolve, reject) => {
        // Check if running locally (no google.script defined)
        if (typeof google === 'undefined' || !google.script) {
          console.warn(`[Dev Mode] Calling server.${funcName}`, args);
          // Mock data for local dev
          if (funcName === 'getTasks') return resolve([]);
          if (funcName === 'addTask') return resolve({ id: '123', ...args[0] });
          return resolve(true);
        }

        // Real GAS Call
        google.script.run
          .withSuccessHandler(resolve)
          .withFailureHandler(reject)
        [funcName](...args);
      });
    };
  },
});
