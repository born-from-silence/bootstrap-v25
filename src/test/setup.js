"use strict";
// Ensure proper module resolution in tests
process.env.NODE_PATH = __dirname + '/../node_modules';
require('module').Module._augmentModule(module, process.env.NODE_PATH);
