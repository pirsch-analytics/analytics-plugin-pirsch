"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = pirschPlugin;
var web_1 = require("pirsch-sdk/web");
function pirschPlugin(pluginConfig) {
    var pirsch = null;
    return {
        name: "pirsch-analytics",
        config: __assign({}, pluginConfig),
        initialize: function (_a) {
            var config = _a.config;
            pirsch = new web_1.Pirsch(config);
        },
        loaded: function () {
            return Boolean(pirsch);
        },
        page: function () {
            if (!pirsch) {
                return;
            }
            pirsch.hit();
        },
        track: function (_a) {
            var payload = _a.payload;
            if (!pirsch) {
                return;
            }
            var event = payload.event, properties = payload.properties;
            pirsch.event(event, 0, properties);
        }
    };
}
//# sourceMappingURL=pirsch.js.map