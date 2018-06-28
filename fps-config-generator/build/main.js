webpackJsonp([0],{

/***/ 106:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FlowAppType; });
var FlowAppType;
(function (FlowAppType) {
    FlowAppType[FlowAppType["SINGLE"] = 'SINGLE'] = "SINGLE";
    FlowAppType[FlowAppType["SINGLE_SELECT"] = 'SINGLE_SELECT'] = "SINGLE_SELECT";
    FlowAppType[FlowAppType["MULTIPLE"] = 'MULTIPLE'] = "MULTIPLE";
    FlowAppType[FlowAppType["NONE"] = 'NONE'] = "NONE";
})(FlowAppType || (FlowAppType = {}));
//# sourceMappingURL=flowAppType.js.map

/***/ }),

/***/ 107:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FlowAppProvider; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__ionic_storage__ = __webpack_require__(104);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_json_object_mapper__ = __webpack_require__(34);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_json_object_mapper___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_2_json_object_mapper__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__models_flowApp__ = __webpack_require__(53);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__apps_json__ = __webpack_require__(413);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__apps_json___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4__apps_json__);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};





var FlowAppProvider = /** @class */ (function () {
    function FlowAppProvider(storage) {
        this.storage = storage;
    }
    FlowAppProvider_1 = FlowAppProvider;
    FlowAppProvider.prototype.getAll = function () {
        var _this = this;
        // TODO - get list of flow apps here either from native scan or DB list
        return this.storage.get(FlowAppProvider_1.FLOWAPPS_KEY).then(function (val) {
            if (val == null) {
                _this.flowApps = __WEBPACK_IMPORTED_MODULE_2_json_object_mapper__["ObjectMapper"].deserializeArray(__WEBPACK_IMPORTED_MODULE_3__models_flowApp__["a" /* FlowApp */], __WEBPACK_IMPORTED_MODULE_4__apps_json__);
            }
            else {
                _this.flowApps = __WEBPACK_IMPORTED_MODULE_2_json_object_mapper__["ObjectMapper"].deserializeArray(__WEBPACK_IMPORTED_MODULE_3__models_flowApp__["a" /* FlowApp */], JSON.parse(val));
            }
            return _this.flowApps.sort(_this.compare);
        });
    };
    FlowAppProvider.prototype.compare = function (a, b) {
        if (a.name < b.name)
            return -1;
        if (a.name > b.name)
            return 1;
        return 0;
    };
    FlowAppProvider.prototype.add = function (flowApp) {
        this.flowApps.push(flowApp);
        return this.save();
    };
    FlowAppProvider.prototype.save = function () {
        var str = __WEBPACK_IMPORTED_MODULE_2_json_object_mapper__["ObjectMapper"].serialize(this.flowApps);
        return this.storage.set(FlowAppProvider_1.FLOWAPPS_KEY, str);
    };
    FlowAppProvider.prototype.delete = function (removeFlowApp) {
        for (var i = 0; i < this.flowApps.length; i++) {
            var flowApp = this.flowApps[i];
            if (flowApp.id === removeFlowApp.id) {
                this.flowApps.splice(i, 1);
            }
        }
        this.save();
    };
    FlowAppProvider.FLOWAPPS_KEY = "flowapps";
    FlowAppProvider = FlowAppProvider_1 = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["A" /* Injectable */])(),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1__ionic_storage__["b" /* Storage */]])
    ], FlowAppProvider);
    return FlowAppProvider;
    var FlowAppProvider_1;
}());

//# sourceMappingURL=flowAppProvider.js.map

/***/ }),

/***/ 116:
/***/ (function(module, exports) {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncatched exception popping up in devtools
	return Promise.resolve().then(function() {
		throw new Error("Cannot find module '" + req + "'.");
	});
}
webpackEmptyAsyncContext.keys = function() { return []; };
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
module.exports = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = 116;

/***/ }),

/***/ 157:
/***/ (function(module, exports) {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncatched exception popping up in devtools
	return Promise.resolve().then(function() {
		throw new Error("Cannot find module '" + req + "'.");
	});
}
webpackEmptyAsyncContext.keys = function() { return []; };
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
module.exports = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = 157;

/***/ }),

/***/ 201:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return HomePage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(16);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__config_config__ = __webpack_require__(202);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__models_config__ = __webpack_require__(206);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_configProvider__ = __webpack_require__(54);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};





var HomePage = /** @class */ (function () {
    function HomePage(navCtrl, configProvider) {
        var _this = this;
        this.navCtrl = navCtrl;
        this.configProvider = configProvider;
        configProvider.getConfigs().then(function (configs) {
            _this.configs = configs;
        });
    }
    HomePage.prototype.openConfig = function (event, config) {
        this.navCtrl.push(__WEBPACK_IMPORTED_MODULE_2__config_config__["a" /* ConfigPage */], { config: config });
    };
    HomePage.prototype.deleteConfig = function (removeConfig) {
        this.configProvider.deleteConfig(removeConfig);
    };
    HomePage.prototype.createConfig = function () {
        var config = new __WEBPACK_IMPORTED_MODULE_3__models_config__["a" /* Config */]();
        this.configProvider.saveConfig(config);
        this.configs.push(config);
        this.navCtrl.push(__WEBPACK_IMPORTED_MODULE_2__config_config__["a" /* ConfigPage */], { config: config });
    };
    HomePage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'page-home',template:/*ion-inline-start:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/pages/home/home.html"*/'<ion-header>\n  <ion-navbar>\n    <button ion-button menuToggle>\n      <ion-icon name="menu"></ion-icon>\n    </button>\n    <ion-title>Configurations</ion-title>\n  </ion-navbar>\n</ion-header>\n\n<ion-content padding>\n  <h3>FPS Flow Configuration Generator</h3>\n\n  <ion-card>\n    <ion-card-header>\n      <ion-row>\n        <ion-col col-12 text-right>\n          <button ion-button item-end icon-start clear (click)="createConfig()"><ion-icon name="add"></ion-icon>Create New Config</button>\n        </ion-col>\n      </ion-row>\n    </ion-card-header>\n    <ion-list>\n      <ion-item *ngFor="let config of configs" >\n        <div (click)="openConfig($event, config)">\n          <h2>{{config.name}}</h2>\n          <p>Created: {{config.created}}</p>\n        </div>\n        <button ion-button clear icon-start item-end (click)="deleteConfig(config)"><ion-icon name="trash"></ion-icon></button>\n      </ion-item>\n    </ion-list>\n    <!--\n    <button ion-button clear item-end>Previous</button>\n    <button ion-button clear item-end>Next</button>\n    -->\n  </ion-card>\n\n</ion-content>\n'/*ion-inline-end:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/pages/home/home.html"*/
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["f" /* NavController */], __WEBPACK_IMPORTED_MODULE_4__providers_configProvider__["a" /* ConfigProvider */]])
    ], HomePage);
    return HomePage;
}());

//# sourceMappingURL=home.js.map

/***/ }),

/***/ 202:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ConfigPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(16);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__models_flowConfig__ = __webpack_require__(42);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__flowconfig_flowconfig__ = __webpack_require__(205);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_configProvider__ = __webpack_require__(54);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_json_object_mapper__ = __webpack_require__(34);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_json_object_mapper___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_json_object_mapper__);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};






var ConfigPage = /** @class */ (function () {
    function ConfigPage(navCtrl, navParams, configProvider) {
        this.navCtrl = navCtrl;
        this.navParams = navParams;
        this.configProvider = configProvider;
        if (navParams.get('config') != null) {
            this.config = navParams.get('config');
        }
    }
    ConfigPage.prototype.openFlowConfig = function (flowConfig) {
        this.navCtrl.push(__WEBPACK_IMPORTED_MODULE_3__flowconfig_flowconfig__["a" /* FlowConfigPage */], { config: this.config, flowConfig: flowConfig });
    };
    ConfigPage.prototype.deleteFlowConfig = function (removeConfig) {
        var _this = this;
        this.config.getFlowConfigs().forEach(function (flowConfig, index) {
            if (flowConfig === removeConfig) {
                _this.config.getFlowConfigs().splice(index, 1);
            }
        });
    };
    ConfigPage.prototype.createFlowConfig = function () {
        var flowConfig = new __WEBPACK_IMPORTED_MODULE_2__models_flowConfig__["a" /* FlowConfig */]();
        flowConfig.type = "sale";
        this.config.getFlowConfigs().push(flowConfig);
        this.navCtrl.push(__WEBPACK_IMPORTED_MODULE_3__flowconfig_flowconfig__["a" /* FlowConfigPage */], { config: this.config, flowConfig: flowConfig });
    };
    ConfigPage.prototype.ionViewDidLoad = function () {
        this.setBackButtonAction();
    };
    ConfigPage.prototype.setBackButtonAction = function () {
        var _this = this;
        this.navBar.backButtonClick = function () {
            _this.configProvider.saveConfig(_this.config);
            _this.navCtrl.pop();
        };
    };
    ConfigPage.prototype.downloadFlowConfig = function (flowConfig) {
        var json = __WEBPACK_IMPORTED_MODULE_5_json_object_mapper__["ObjectMapper"].serialize(flowConfig);
        var filename = "flow-" + flowConfig.type.split(' ').join('-').toLowerCase() + ".json";
        this.download(json.toString(), filename);
    };
    ConfigPage.prototype.downloadFpsSettings = function () {
        var json = __WEBPACK_IMPORTED_MODULE_5_json_object_mapper__["ObjectMapper"].serialize(this.config.getFpsSettings());
        this.download(json.toString(), "fps-settings.json");
    };
    ConfigPage.prototype.download = function (json, filename) {
        var a = document.createElement("a");
        document.body.appendChild(a);
        var blob = new Blob([json], { type: 'text/json' });
        var url = window.URL.createObjectURL(blob);
        a.href = url;
        a.download = filename;
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
    };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["_8" /* ViewChild */])(__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["h" /* Navbar */]),
        __metadata("design:type", __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["h" /* Navbar */])
    ], ConfigPage.prototype, "navBar", void 0);
    ConfigPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'page-config',template:/*ion-inline-start:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/pages/config/config.html"*/'<ion-header>\n  <ion-navbar>\n    <button ion-button menuToggle>\n      <ion-icon name="menu"></ion-icon>\n    </button>\n    <ion-title>Edit Config</ion-title>\n  </ion-navbar>\n</ion-header>\n\n<ion-content padding>\n\n  <h3>Edit Configuration Details</h3>\n\n<ion-card padding>\n  <ion-card-header>\n    General settings\n  </ion-card-header>\n  <ion-card-content>\n    <ion-list>\n      <ion-item>\n        <ion-label stacked>Config name</ion-label>\n        <ion-input type="text" value="" [(ngModel)]="config.name"></ion-input>\n      </ion-item>\n    </ion-list>\n\n    <div padding></div>\n\n    <ion-list>\n      <ion-list-header>\n        FPS settings\n        <button ion-button item-end secondary icon-start (click)="downloadFpsSettings()"><ion-icon name="download"></ion-icon>Download</button>\n      </ion-list-header>\n\n      <ion-item>\n        <ion-label>Can configure flow</ion-label>\n        <ion-toggle checked="false" [(ngModel)]="config.getFpsSettings().canConfigureFlow"></ion-toggle>\n      </ion-item>\n      <ion-item>\n        <ion-label>Can configure timeouts</ion-label>\n        <ion-toggle checked="false" [(ngModel)]="config.getFpsSettings().canConfigureTimeouts"></ion-toggle>\n      </ion-item>\n      <ion-item>\n        <ion-label>Is multi device</ion-label>\n        <ion-toggle checked="false" [(ngModel)]="config.getFpsSettings().isMultiDevice"></ion-toggle>\n      </ion-item>\n\n      <ion-item>\n        <ion-label stacked>Split response timeout (seconds)</ion-label>\n        <ion-input type="text" value="" [(ngModel)]="config.getFpsSettings().splitResponseTimeoutSeconds"></ion-input>\n      </ion-item>\n      <ion-item>\n        <ion-label stacked>Flow app response timeout (seconds)</ion-label>\n        <ion-input type="text" value="" [(ngModel)]="config.getFpsSettings().flowResponseTimeoutSeconds"></ion-input>\n      </ion-item>\n      <ion-item>\n        <ion-label stacked>Payment app response timeout (seconds)</ion-label>\n        <ion-input type="text" value="" [(ngModel)]="config.getFpsSettings().paymentResponseTimeoutSeconds"></ion-input>\n      </ion-item>\n      <ion-item>\n        <ion-label stacked>Status timeout (seconds)</ion-label>\n        <ion-input type="text" value="" [(ngModel)]="config.getFpsSettings().statusTimeoutSeconds"></ion-input>\n      </ion-item>\n      <ion-item>\n        <ion-label stacked>App or device selection timeout (seconds)</ion-label>\n        <ion-input type="text" value="" [(ngModel)]="config.getFpsSettings().appOrDeviceSelectionTimeoutSeconds"></ion-input>\n      </ion-item>\n    </ion-list>\n  </ion-card-content>\n</ion-card>\n\n<ion-card padding>\n  <ion-card-header>\n    Flow Configurations\n    <ion-item>\n      <button ion-button item-end secondary icon-start (click)="createFlowConfig()"><ion-icon name="add"></ion-icon>Add Flow Config</button>\n    </ion-item>\n  </ion-card-header>\n  <ion-card-content>\n    <ion-list>\n      <ion-item *ngFor="let flowConfig of config.getFlowConfigs()" >\n        <div (click)="openFlowConfig(flowConfig)">\n          <h2>Request type - {{flowConfig.type}}</h2>\n        </div>\n        <button ion-button item-end secondary icon-start (click)="downloadFlowConfig(flowConfig)"><ion-icon name="download"></ion-icon>Download</button>\n        <button ion-button clear item-end icon-start (click)="deleteFlowConfig(flowConfig)"><ion-icon name="trash"></ion-icon></button>\n      </ion-item>\n    </ion-list>\n  </ion-card-content>\n</ion-card>\n\n</ion-content>\n'/*ion-inline-end:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/pages/config/config.html"*/
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["f" /* NavController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["g" /* NavParams */], __WEBPACK_IMPORTED_MODULE_4__providers_configProvider__["a" /* ConfigProvider */]])
    ], ConfigPage);
    return ConfigPage;
}());

//# sourceMappingURL=config.js.map

/***/ }),

/***/ 203:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FlowStage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__flowApp__ = __webpack_require__(53);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__flowConfig__ = __webpack_require__(42);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__flowAppType__ = __webpack_require__(106);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__stageName__ = __webpack_require__(204);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_json_object_mapper__ = __webpack_require__(34);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_json_object_mapper___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_json_object_mapper__);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};





var FlowAppArrayDeserializer = /** @class */ (function () {
    function FlowAppArrayDeserializer() {
        this.deserialize = function (value) {
            return __WEBPACK_IMPORTED_MODULE_4_json_object_mapper__["ObjectMapper"].deserializeArray(__WEBPACK_IMPORTED_MODULE_0__flowApp__["a" /* FlowApp */], value);
        };
    }
    FlowAppArrayDeserializer = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_4_json_object_mapper__["CacheKey"])("FlowAppArrayDeserializer")
    ], FlowAppArrayDeserializer);
    return FlowAppArrayDeserializer;
}());
var FlowAppTypeEnumSerializerDeserializer = /** @class */ (function () {
    function FlowAppTypeEnumSerializerDeserializer() {
        this.deserialize = function (value) {
            return __WEBPACK_IMPORTED_MODULE_2__flowAppType__["a" /* FlowAppType */][value];
        };
        this.serialize = function (value) {
            return '"' + __WEBPACK_IMPORTED_MODULE_2__flowAppType__["a" /* FlowAppType */][value] + '"';
        };
    }
    FlowAppTypeEnumSerializerDeserializer = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_4_json_object_mapper__["CacheKey"])("FlowAppTypeEnumSerializerDeserializer")
    ], FlowAppTypeEnumSerializerDeserializer);
    return FlowAppTypeEnumSerializerDeserializer;
}());
var InnerFlowSerializerDeserializer = /** @class */ (function () {
    function InnerFlowSerializerDeserializer() {
        this.deserialize = function (value) {
            if (value === "") {
                return undefined;
            }
            else {
                var flowConfig = __WEBPACK_IMPORTED_MODULE_4_json_object_mapper__["ObjectMapper"].deserialize(__WEBPACK_IMPORTED_MODULE_1__flowConfig__["a" /* FlowConfig */], value);
                flowConfig.inner = true;
                return flowConfig;
            }
        };
        this.serialize = function (value) {
            if (value) {
                return __WEBPACK_IMPORTED_MODULE_4_json_object_mapper__["ObjectMapper"].serialize(value).toString();
            }
            else {
                return "";
            }
        };
    }
    InnerFlowSerializerDeserializer = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_4_json_object_mapper__["CacheKey"])("InnerFlowSerializerDeserializer")
    ], InnerFlowSerializerDeserializer);
    return InnerFlowSerializerDeserializer;
}());
var FlowStage = /** @class */ (function () {
    function FlowStage() {
        this.name = __WEBPACK_IMPORTED_MODULE_3__stageName__["a" /* StageName */].GENERIC.toString();
        this.flowAppType = __WEBPACK_IMPORTED_MODULE_2__flowAppType__["a" /* FlowAppType */].NONE;
        this.flowApps = new Array();
        this.innerFlow = null;
        this.depth = 0;
    }
    FlowStage.prototype.hasApps = function () {
        return this.flowApps.length > 0;
    };
    FlowStage.prototype.hasInnerFlow = function () {
        return !!this.innerFlow;
    };
    FlowStage.prototype.canAddApps = function () {
        return this.flowAppType != __WEBPACK_IMPORTED_MODULE_2__flowAppType__["a" /* FlowAppType */].NONE;
    };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_4_json_object_mapper__["JsonProperty"])({ type: __WEBPACK_IMPORTED_MODULE_2__flowAppType__["a" /* FlowAppType */], deserializer: FlowAppTypeEnumSerializerDeserializer, serializer: FlowAppTypeEnumSerializerDeserializer }),
        __metadata("design:type", Number)
    ], FlowStage.prototype, "flowAppType", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_4_json_object_mapper__["JsonProperty"])({ type: Array, deserializer: FlowAppArrayDeserializer }),
        __metadata("design:type", Array)
    ], FlowStage.prototype, "flowApps", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_4_json_object_mapper__["JsonProperty"])({ type: __WEBPACK_IMPORTED_MODULE_1__flowConfig__["a" /* FlowConfig */], required: false, deserializer: InnerFlowSerializerDeserializer }),
        __metadata("design:type", __WEBPACK_IMPORTED_MODULE_1__flowConfig__["a" /* FlowConfig */])
    ], FlowStage.prototype, "innerFlow", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_4_json_object_mapper__["JsonIgnore"])(),
        __metadata("design:type", Number)
    ], FlowStage.prototype, "depth", void 0);
    return FlowStage;
}());

//# sourceMappingURL=flowStage.js.map

/***/ }),

/***/ 204:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StageName; });
var StageName;
(function (StageName) {
    StageName[StageName["PRE_FLOW"] = 'PRE_FLOW'] = "PRE_FLOW";
    StageName[StageName["SPLIT"] = 'SPLIT'] = "SPLIT";
    StageName[StageName["PRE_TRANSACTION"] = 'PRE_TRANSACTION'] = "PRE_TRANSACTION";
    StageName[StageName["PAYMENT_CARD_READING"] = 'PAYMENT_CARD_READING'] = "PAYMENT_CARD_READING";
    StageName[StageName["POST_CARD_READING"] = 'POST_CARD_READING'] = "POST_CARD_READING";
    StageName[StageName["TRANSACTION_PROCESSING"] = 'TRANSACTION_PROCESSING'] = "TRANSACTION_PROCESSING";
    StageName[StageName["POST_TRANSACTION"] = 'POST_TRANSACTION'] = "POST_TRANSACTION";
    StageName[StageName["POST_FLOW"] = 'POST_FLOW'] = "POST_FLOW";
    StageName[StageName["GENERIC"] = 'GENERIC'] = "GENERIC";
})(StageName || (StageName = {}));
//# sourceMappingURL=stageName.js.map

/***/ }),

/***/ 205:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FlowConfigPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(16);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_configProvider__ = __webpack_require__(54);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};



var FlowConfigPage = /** @class */ (function () {
    function FlowConfigPage(navCtrl, navParams, configProvider) {
        this.navCtrl = navCtrl;
        this.navParams = navParams;
        this.configProvider = configProvider;
        this.configure = 'stages';
        if (navParams.get('config') != null) {
            this.config = navParams.get('config');
        }
        if (navParams.get('flowConfig') != null) {
            this.flowConfig = navParams.get('flowConfig');
        }
    }
    FlowConfigPage.prototype.ionViewDidLoad = function () {
        this.setBackButtonAction();
    };
    FlowConfigPage.prototype.setBackButtonAction = function () {
        var _this = this;
        this.navBar.backButtonClick = function () {
            _this.configProvider.saveConfigs();
            _this.navCtrl.pop();
        };
    };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["_8" /* ViewChild */])(__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["h" /* Navbar */]),
        __metadata("design:type", __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["h" /* Navbar */])
    ], FlowConfigPage.prototype, "navBar", void 0);
    FlowConfigPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'page-flowconfig',template:/*ion-inline-start:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/pages/flowconfig/flowconfig.html"*/'<ion-header>\n  <ion-navbar>\n    <button ion-button menuToggle>\n      <ion-icon name="menu"></ion-icon>\n    </button>\n    <ion-title>Edit Flow Configuration ({{flowConfig.type}})</ion-title>\n  </ion-navbar>\n\n  <ion-toolbar no-border-top>\n    <ion-segment [(ngModel)]="configure">\n      <ion-segment-button value="stages">\n        Stages\n      </ion-segment-button>\n      <ion-segment-button value="apps">\n        Applications\n      </ion-segment-button>\n    </ion-segment>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <div [ngSwitch]="configure">\n    <div padding *ngSwitchCase="\'stages\'">\n      <h3>Edit Flow Config Stages</h3>\n      <flow-config [flowConfig]="flowConfig"></flow-config>\n    </div>\n\n    <div padding *ngSwitchCase="\'apps\'">\n      <h3>Edit Flow Config Applications</h3>\n      <flow-config-apps [flowConfig]="flowConfig"></flow-config-apps>\n    </div>\n  </div>\n</ion-content>\n'/*ion-inline-end:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/pages/flowconfig/flowconfig.html"*/
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["f" /* NavController */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["g" /* NavParams */], __WEBPACK_IMPORTED_MODULE_2__providers_configProvider__["a" /* ConfigProvider */]])
    ], FlowConfigPage);
    return FlowConfigPage;
}());

//# sourceMappingURL=flowconfig.js.map

/***/ }),

/***/ 206:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return Config; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__fpsSettings__ = __webpack_require__(410);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__flowConfig__ = __webpack_require__(42);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_json_object_mapper__ = __webpack_require__(34);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_json_object_mapper___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_2_json_object_mapper__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_moment__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_moment___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_3_moment__);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};




var FlowConfigArrayDeserializer = /** @class */ (function () {
    function FlowConfigArrayDeserializer() {
        this.deserialize = function (value) {
            return __WEBPACK_IMPORTED_MODULE_2_json_object_mapper__["ObjectMapper"].deserializeArray(__WEBPACK_IMPORTED_MODULE_1__flowConfig__["a" /* FlowConfig */], value);
        };
    }
    FlowConfigArrayDeserializer = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_2_json_object_mapper__["CacheKey"])("FlowConfigArrayDeserializer")
    ], FlowConfigArrayDeserializer);
    return FlowConfigArrayDeserializer;
}());
var Config = /** @class */ (function () {
    function Config() {
        this.name = "";
        this.created = __WEBPACK_IMPORTED_MODULE_3_moment__().format("DD MMM YYYY HH:mm");
        this.fpsSettings = new __WEBPACK_IMPORTED_MODULE_0__fpsSettings__["a" /* FpsSettings */]();
        this.flowConfigs = new Array();
    }
    Config.prototype.getFlowConfigs = function () {
        return this.flowConfigs;
    };
    Config.prototype.getFpsSettings = function () {
        return this.fpsSettings;
    };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_2_json_object_mapper__["JsonProperty"])({ type: __WEBPACK_IMPORTED_MODULE_0__fpsSettings__["a" /* FpsSettings */] }),
        __metadata("design:type", __WEBPACK_IMPORTED_MODULE_0__fpsSettings__["a" /* FpsSettings */])
    ], Config.prototype, "fpsSettings", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_2_json_object_mapper__["JsonProperty"])({ type: __WEBPACK_IMPORTED_MODULE_1__flowConfig__["a" /* FlowConfig */], deserializer: FlowConfigArrayDeserializer }),
        __metadata("design:type", Array)
    ], Config.prototype, "flowConfigs", void 0);
    return Config;
}());

//# sourceMappingURL=config.js.map

/***/ }),

/***/ 330:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FlowAppsPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(16);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__models_flowApp__ = __webpack_require__(53);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_flowAppProvider__ = __webpack_require__(107);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};




var FlowAppsPage = /** @class */ (function () {
    function FlowAppsPage(navCtrl, flowAppProvider) {
        this.navCtrl = navCtrl;
        this.flowAppProvider = flowAppProvider;
        this.init();
    }
    FlowAppsPage.prototype.init = function () {
        var _this = this;
        this.newApp = new __WEBPACK_IMPORTED_MODULE_2__models_flowApp__["a" /* FlowApp */]();
        this.flowAppProvider.getAll().then(function (apps) {
            _this.flowApps = apps;
        });
    };
    FlowAppsPage.prototype.deleteApp = function (flowApp) {
        this.flowAppProvider.delete(flowApp);
    };
    FlowAppsPage.prototype.createApp = function () {
        var _this = this;
        this.flowAppProvider.add(this.newApp).then(function () {
            _this.init();
        });
    };
    FlowAppsPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'page-flowapps',template:/*ion-inline-start:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/pages/flowapps/flowapps.html"*/'<ion-header>\n  <ion-navbar>\n    <button ion-button menuToggle>\n      <ion-icon name="menu"></ion-icon>\n    </button>\n    <ion-title>Flow Apps</ion-title>\n  </ion-navbar>\n</ion-header>\n\n<ion-content padding>\n\n  <ion-list padding>\n    <ion-list-header>\n      <h2>Create a new application</h2>\n    </ion-list-header>\n    <ion-item>\n      <ion-label>Name</ion-label>\n      <ion-input type="text" value=""[(ngModel)]="newApp.name"></ion-input>\n    </ion-item>\n    <ion-item>\n      <ion-label>Package/id</ion-label>\n      <ion-input type="text" value=""[(ngModel)]="newApp.id"></ion-input>\n    </ion-item>\n    <ion-item no-lines>\n      <button ion-button item-end icon-start clear (click)="createApp()"><ion-icon name="add"></ion-icon>Save</button>\n    </ion-item>\n  </ion-list>\n\n  <ion-card>\n    <ion-card-header>\n      <h2>Known applications</h2>\n    </ion-card-header>\n    <ion-list>\n      <ion-item *ngFor="let flowApp of flowApps" >\n        <div>\n          <h2>{{flowApp.name}}</h2>\n          <p>{{flowApp.id}}</p>\n        </div>\n        <button ion-button clear icon-start item-end (click)="deleteApp(flowApp)"><ion-icon name="trash"></ion-icon></button>\n      </ion-item>\n    </ion-list>\n    <!--\n    <button ion-button clear item-end>Previous</button>\n    <button ion-button clear item-end>Next</button>\n    -->\n  </ion-card>\n\n</ion-content>\n'/*ion-inline-end:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/pages/flowapps/flowapps.html"*/
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["f" /* NavController */], __WEBPACK_IMPORTED_MODULE_3__providers_flowAppProvider__["a" /* FlowAppProvider */]])
    ], FlowAppsPage);
    return FlowAppsPage;
}());

//# sourceMappingURL=flowapps.js.map

/***/ }),

/***/ 331:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FlowConfigComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return ModalFlowStagePage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(16);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__models_flowStage__ = __webpack_require__(203);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__models_flowConfig__ = __webpack_require__(42);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__models_flowAppType__ = __webpack_require__(106);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__models_stageName__ = __webpack_require__(204);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};






var FlowConfigComponent = /** @class */ (function () {
    function FlowConfigComponent(modalCtrl) {
        this.modalCtrl = modalCtrl;
    }
    FlowConfigComponent.prototype.ngAfterViewInit = function () {
    };
    FlowConfigComponent.prototype.deleteStage = function (stage) {
        var _this = this;
        this.flowConfig.getStages().forEach(function (flowStage, index) {
            if (flowStage === stage) {
                _this.flowConfig.getStages().splice(index, 1);
            }
        });
    };
    FlowConfigComponent.prototype.addStage = function () {
        var stages = this.flowConfig.getStages();
        var stagename = "Stage " + (stages.length + 1);
        var flowStage = new __WEBPACK_IMPORTED_MODULE_2__models_flowStage__["a" /* FlowStage */]();
        flowStage.name = stagename;
        var modal = this.modalCtrl.create(ModalFlowStagePage, { 'flowStage': flowStage });
        modal.present();
        stages.push(flowStage);
    };
    FlowConfigComponent.prototype.editStage = function (flowStage) {
        var modal = this.modalCtrl.create(ModalFlowStagePage, { 'flowStage': flowStage });
        modal.present();
    };
    FlowConfigComponent.prototype.addInnerFlow = function (flowStage) {
        flowStage.flowAppType = __WEBPACK_IMPORTED_MODULE_4__models_flowAppType__["a" /* FlowAppType */].SINGLE;
        flowStage.innerFlow = new __WEBPACK_IMPORTED_MODULE_3__models_flowConfig__["a" /* FlowConfig */]();
        flowStage.innerFlow.type = "inner";
        flowStage.innerFlow.inner = true;
    };
    FlowConfigComponent.prototype.removeInnerFlow = function () {
        if (this.flowStage) {
            this.flowStage.innerFlow = null;
        }
    };
    FlowConfigComponent.prototype.reorderItems = function (indexes) {
        var stages = this.flowConfig.getStages();
        var element = stages[indexes.from];
        stages.splice(indexes.from, 1);
        stages.splice(indexes.to, 0, element);
    };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", __WEBPACK_IMPORTED_MODULE_3__models_flowConfig__["a" /* FlowConfig */])
    ], FlowConfigComponent.prototype, "flowConfig", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", __WEBPACK_IMPORTED_MODULE_2__models_flowStage__["a" /* FlowStage */])
    ], FlowConfigComponent.prototype, "flowStage", void 0);
    FlowConfigComponent = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'flow-config',template:/*ion-inline-start:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/components/flowconfig/flowconfig.html"*/'\n<ion-card>\n  <ion-card-header>\n    <ion-row>\n      <ion-col col-12 text-right>\n        <button ion-button clear icon-start small item-end (click)="addStage()"><ion-icon name="add"></ion-icon> Add stage</button>\n        <button ion-button clear icon-start item-end small (click)="removeInnerFlow()" *ngIf="flowConfig.hasParent()"><ion-icon name="trash"></ion-icon> Remove all</button>\n      </ion-col>\n    </ion-row>\n  </ion-card-header>\n\n  <ion-card-content>\n    <ion-list>\n      <ion-item class="no-reorder" *ngIf="!flowConfig.hasParent()">\n        <ion-label placeholder>Request type</ion-label>\n        <ion-input type="text" [(ngModel)]="flowConfig.type"></ion-input>\n      </ion-item>\n      <ion-item-group reorder="true" side="start" (ionItemReorder)="reorderItems($event)">\n        <div *ngFor="let flowStage of flowConfig.stages">\n          <ion-item>\n            <h2 (click)="editStage(flowStage)">{{flowStage.name}} <ion-icon name="apps" *ngIf="flowStage.hasApps()"></ion-icon></h2>\n            <p (click)="editStage(flowStage)">{{flowStage.flowAppType}}</p>\n            <button ion-button clear icon-only item-end (click)="editStage(flowStage)"><ion-icon name="create"></ion-icon></button>\n            <button ion-button clear icon-only item-end (click)="addInnerFlow(flowStage)" *ngIf="!flowStage.hasInnerFlow()"><ion-icon name="add"></ion-icon><ion-icon name="list-box"></ion-icon></button>\n            <button ion-button clear icon-only item-end (click)="deleteStage(flowStage)"><ion-icon name="trash"></ion-icon></button>\n          </ion-item>\n          <flow-config [flowConfig]="flowStage.innerFlow" [flowStage]="flowStage" *ngIf="flowStage.hasInnerFlow()"></flow-config>\n        </div>\n      </ion-item-group>\n    </ion-list>\n  </ion-card-content>\n</ion-card>\n'/*ion-inline-end:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/components/flowconfig/flowconfig.html"*/
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["d" /* ModalController */]])
    ], FlowConfigComponent);
    return FlowConfigComponent;
}());

var ModalFlowStagePage = /** @class */ (function () {
    function ModalFlowStagePage(platform, params, viewCtrl) {
        this.platform = platform;
        this.params = params;
        this.viewCtrl = viewCtrl;
        this.flowAppTypes = Object.keys(__WEBPACK_IMPORTED_MODULE_4__models_flowAppType__["a" /* FlowAppType */]);
        this.stageNames = Object.keys(__WEBPACK_IMPORTED_MODULE_5__models_stageName__["a" /* StageName */]);
        this.flowStage = params.get('flowStage');
    }
    ModalFlowStagePage.prototype.dismiss = function () {
        this.viewCtrl.dismiss();
    };
    ModalFlowStagePage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'flow-stage',template:/*ion-inline-start:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/components/flowconfig/flowstage.html"*/'<ion-header>\n  <ion-toolbar>\n    <ion-title>\n      Set stage name and type\n    </ion-title>\n    <ion-buttons start>\n      <button ion-button (click)="dismiss()">\n        <span ion-text color="primary" showWhen="ios">Cancel</span>\n        <ion-icon name="md-close" showWhen="android, windows"></ion-icon>\n      </button>\n    </ion-buttons>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-list>\n    <ion-item>\n      <ion-label>Stage name</ion-label>\n      <ion-select [(ngModel)]="flowStage.name" padding>\n        <ion-option *ngFor="let stageName of stageNames" value="{{stageName}}">{{stageName}}</ion-option>\n      </ion-select>\n    </ion-item>\n    <ion-item *ngIf="!flowStage.hasInnerFlow()">\n      <ion-label>Flow app type</ion-label>\n      <ion-select [(ngModel)]="flowStage.flowAppType" padding>\n        <ion-option *ngFor="let flowAppType of flowAppTypes" value="{{flowAppType}}">{{flowAppType}}</ion-option>\n      </ion-select>\n    </ion-item>\n    <ion-item>\n      <button ion-button full primary (click)="dismiss()">Close</button>\n    </ion-item>\n  </ion-list>\n</ion-content>\n'/*ion-inline-end:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/components/flowconfig/flowstage.html"*/
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["i" /* Platform */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["g" /* NavParams */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* ViewController */]])
    ], ModalFlowStagePage);
    return ModalFlowStagePage;
}());

//# sourceMappingURL=flowconfig.js.map

/***/ }),

/***/ 332:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_platform_browser_dynamic__ = __webpack_require__(333);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__app_module__ = __webpack_require__(355);


Object(__WEBPACK_IMPORTED_MODULE_0__angular_platform_browser_dynamic__["a" /* platformBrowserDynamic */])().bootstrapModule(__WEBPACK_IMPORTED_MODULE_1__app_module__["a" /* AppModule */]);
//# sourceMappingURL=main.js.map

/***/ }),

/***/ 355:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return AppModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_platform_browser__ = __webpack_require__(32);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_ionic_angular__ = __webpack_require__(16);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__ionic_storage__ = __webpack_require__(104);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__app_component__ = __webpack_require__(401);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__pages_home_home__ = __webpack_require__(201);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__pages_config_config__ = __webpack_require__(202);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__pages_flowconfig_flowconfig__ = __webpack_require__(205);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__pages_flowapps_flowapps__ = __webpack_require__(330);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__components_flowconfig_flowconfig_module__ = __webpack_require__(414);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__components_flowconfigapps_flowconfigapps_module__ = __webpack_require__(415);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_11__ionic_native_status_bar__ = __webpack_require__(197);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_12__ionic_native_splash_screen__ = __webpack_require__(200);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_13__providers_configProvider__ = __webpack_require__(54);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_14__providers_flowAppProvider__ = __webpack_require__(107);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};















var AppModule = /** @class */ (function () {
    function AppModule() {
    }
    AppModule = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_1__angular_core__["I" /* NgModule */])({
            declarations: [
                __WEBPACK_IMPORTED_MODULE_4__app_component__["a" /* MyApp */],
                __WEBPACK_IMPORTED_MODULE_5__pages_home_home__["a" /* HomePage */],
                __WEBPACK_IMPORTED_MODULE_6__pages_config_config__["a" /* ConfigPage */],
                __WEBPACK_IMPORTED_MODULE_7__pages_flowconfig_flowconfig__["a" /* FlowConfigPage */],
                __WEBPACK_IMPORTED_MODULE_8__pages_flowapps_flowapps__["a" /* FlowAppsPage */],
            ],
            imports: [
                __WEBPACK_IMPORTED_MODULE_9__components_flowconfig_flowconfig_module__["a" /* FlowConfigComponentModule */],
                __WEBPACK_IMPORTED_MODULE_10__components_flowconfigapps_flowconfigapps_module__["a" /* FlowConfigAppsComponentModule */],
                __WEBPACK_IMPORTED_MODULE_0__angular_platform_browser__["a" /* BrowserModule */],
                __WEBPACK_IMPORTED_MODULE_2_ionic_angular__["c" /* IonicModule */].forRoot(__WEBPACK_IMPORTED_MODULE_4__app_component__["a" /* MyApp */], {}, {
                    links: []
                }),
                __WEBPACK_IMPORTED_MODULE_3__ionic_storage__["a" /* IonicStorageModule */].forRoot()
            ],
            bootstrap: [__WEBPACK_IMPORTED_MODULE_2_ionic_angular__["a" /* IonicApp */]],
            entryComponents: [
                __WEBPACK_IMPORTED_MODULE_4__app_component__["a" /* MyApp */],
                __WEBPACK_IMPORTED_MODULE_5__pages_home_home__["a" /* HomePage */],
                __WEBPACK_IMPORTED_MODULE_6__pages_config_config__["a" /* ConfigPage */],
                __WEBPACK_IMPORTED_MODULE_7__pages_flowconfig_flowconfig__["a" /* FlowConfigPage */],
                __WEBPACK_IMPORTED_MODULE_8__pages_flowapps_flowapps__["a" /* FlowAppsPage */],
            ],
            providers: [
                __WEBPACK_IMPORTED_MODULE_11__ionic_native_status_bar__["a" /* StatusBar */],
                __WEBPACK_IMPORTED_MODULE_12__ionic_native_splash_screen__["a" /* SplashScreen */],
                __WEBPACK_IMPORTED_MODULE_13__providers_configProvider__["a" /* ConfigProvider */],
                __WEBPACK_IMPORTED_MODULE_14__providers_flowAppProvider__["a" /* FlowAppProvider */],
                { provide: __WEBPACK_IMPORTED_MODULE_1__angular_core__["u" /* ErrorHandler */], useClass: __WEBPACK_IMPORTED_MODULE_2_ionic_angular__["b" /* IonicErrorHandler */] }
            ]
        })
    ], AppModule);
    return AppModule;
}());

//# sourceMappingURL=app.module.js.map

/***/ }),

/***/ 401:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return MyApp; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(16);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__ionic_native_status_bar__ = __webpack_require__(197);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__ionic_native_splash_screen__ = __webpack_require__(200);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__pages_home_home__ = __webpack_require__(201);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__pages_flowapps_flowapps__ = __webpack_require__(330);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};






var MyApp = /** @class */ (function () {
    function MyApp(platform, statusBar, splashScreen) {
        this.platform = platform;
        this.statusBar = statusBar;
        this.splashScreen = splashScreen;
        this.rootPage = __WEBPACK_IMPORTED_MODULE_4__pages_home_home__["a" /* HomePage */];
        this.initializeApp();
        // used for an example of ngFor and navigation
        this.pages = [
            { title: 'Configurations', component: __WEBPACK_IMPORTED_MODULE_4__pages_home_home__["a" /* HomePage */] },
            { title: 'Flow app management', component: __WEBPACK_IMPORTED_MODULE_5__pages_flowapps_flowapps__["a" /* FlowAppsPage */] }
        ];
    }
    MyApp.prototype.initializeApp = function () {
        var _this = this;
        this.platform.ready().then(function () {
            // Okay, so the platform is ready and our plugins are available.
            // Here you can do any higher level native things you might need.
            _this.statusBar.styleDefault();
            _this.splashScreen.hide();
        });
    };
    MyApp.prototype.openPage = function (page) {
        // Reset the content nav to have just this page
        // we wouldn't want the back button to show in this scenario
        this.nav.setRoot(page.component);
    };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["_8" /* ViewChild */])(__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["e" /* Nav */]),
        __metadata("design:type", __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["e" /* Nav */])
    ], MyApp.prototype, "nav", void 0);
    MyApp = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({template:/*ion-inline-start:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/app/app.html"*/'<ion-menu [content]="content">\n  <ion-header>\n    <ion-toolbar>\n      <ion-title>Menu</ion-title>\n    </ion-toolbar>\n  </ion-header>\n\n  <ion-content>\n    <ion-list>\n      <button menuClose ion-item *ngFor="let p of pages" (click)="openPage(p)">\n        {{p.title}}\n      </button>\n    </ion-list>\n  </ion-content>\n\n</ion-menu>\n\n<!-- Disable swipe-to-go-back because it\'s poor UX to combine STGB with side menus -->\n<ion-nav [root]="rootPage" #content swipeBackEnabled="false"></ion-nav>'/*ion-inline-end:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/app/app.html"*/
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["i" /* Platform */], __WEBPACK_IMPORTED_MODULE_2__ionic_native_status_bar__["a" /* StatusBar */], __WEBPACK_IMPORTED_MODULE_3__ionic_native_splash_screen__["a" /* SplashScreen */]])
    ], MyApp);
    return MyApp;
}());

//# sourceMappingURL=app.component.js.map

/***/ }),

/***/ 410:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FpsSettings; });
var FpsSettings = /** @class */ (function () {
    function FpsSettings() {
        this.canConfigureFlow = false;
        this.canConfigureTimeouts = false;
        this.isMultiDevice = false;
        this.splitResponseTimeoutSeconds = 1200;
        this.flowResponseTimeoutSeconds = 120;
        this.paymentResponseTimeoutSeconds = 120;
        this.statusTimeoutSeconds = 20;
        this.appOrDeviceSelectionTimeoutSeconds = 60;
        this.shouldAbortOnFlowAppError = false;
        this.shouldAbortOnCancelled = true;
        this.shouldAbortOnPaymentError = false;
    }
    return FpsSettings;
}());

//# sourceMappingURL=fpsSettings.js.map

/***/ }),

/***/ 412:
/***/ (function(module, exports, __webpack_require__) {

var map = {
	"./af": 207,
	"./af.js": 207,
	"./ar": 208,
	"./ar-dz": 209,
	"./ar-dz.js": 209,
	"./ar-kw": 210,
	"./ar-kw.js": 210,
	"./ar-ly": 211,
	"./ar-ly.js": 211,
	"./ar-ma": 212,
	"./ar-ma.js": 212,
	"./ar-sa": 213,
	"./ar-sa.js": 213,
	"./ar-tn": 214,
	"./ar-tn.js": 214,
	"./ar.js": 208,
	"./az": 215,
	"./az.js": 215,
	"./be": 216,
	"./be.js": 216,
	"./bg": 217,
	"./bg.js": 217,
	"./bm": 218,
	"./bm.js": 218,
	"./bn": 219,
	"./bn.js": 219,
	"./bo": 220,
	"./bo.js": 220,
	"./br": 221,
	"./br.js": 221,
	"./bs": 222,
	"./bs.js": 222,
	"./ca": 223,
	"./ca.js": 223,
	"./cs": 224,
	"./cs.js": 224,
	"./cv": 225,
	"./cv.js": 225,
	"./cy": 226,
	"./cy.js": 226,
	"./da": 227,
	"./da.js": 227,
	"./de": 228,
	"./de-at": 229,
	"./de-at.js": 229,
	"./de-ch": 230,
	"./de-ch.js": 230,
	"./de.js": 228,
	"./dv": 231,
	"./dv.js": 231,
	"./el": 232,
	"./el.js": 232,
	"./en-au": 233,
	"./en-au.js": 233,
	"./en-ca": 234,
	"./en-ca.js": 234,
	"./en-gb": 235,
	"./en-gb.js": 235,
	"./en-ie": 236,
	"./en-ie.js": 236,
	"./en-il": 237,
	"./en-il.js": 237,
	"./en-nz": 238,
	"./en-nz.js": 238,
	"./eo": 239,
	"./eo.js": 239,
	"./es": 240,
	"./es-do": 241,
	"./es-do.js": 241,
	"./es-us": 242,
	"./es-us.js": 242,
	"./es.js": 240,
	"./et": 243,
	"./et.js": 243,
	"./eu": 244,
	"./eu.js": 244,
	"./fa": 245,
	"./fa.js": 245,
	"./fi": 246,
	"./fi.js": 246,
	"./fo": 247,
	"./fo.js": 247,
	"./fr": 248,
	"./fr-ca": 249,
	"./fr-ca.js": 249,
	"./fr-ch": 250,
	"./fr-ch.js": 250,
	"./fr.js": 248,
	"./fy": 251,
	"./fy.js": 251,
	"./gd": 252,
	"./gd.js": 252,
	"./gl": 253,
	"./gl.js": 253,
	"./gom-latn": 254,
	"./gom-latn.js": 254,
	"./gu": 255,
	"./gu.js": 255,
	"./he": 256,
	"./he.js": 256,
	"./hi": 257,
	"./hi.js": 257,
	"./hr": 258,
	"./hr.js": 258,
	"./hu": 259,
	"./hu.js": 259,
	"./hy-am": 260,
	"./hy-am.js": 260,
	"./id": 261,
	"./id.js": 261,
	"./is": 262,
	"./is.js": 262,
	"./it": 263,
	"./it.js": 263,
	"./ja": 264,
	"./ja.js": 264,
	"./jv": 265,
	"./jv.js": 265,
	"./ka": 266,
	"./ka.js": 266,
	"./kk": 267,
	"./kk.js": 267,
	"./km": 268,
	"./km.js": 268,
	"./kn": 269,
	"./kn.js": 269,
	"./ko": 270,
	"./ko.js": 270,
	"./ky": 271,
	"./ky.js": 271,
	"./lb": 272,
	"./lb.js": 272,
	"./lo": 273,
	"./lo.js": 273,
	"./lt": 274,
	"./lt.js": 274,
	"./lv": 275,
	"./lv.js": 275,
	"./me": 276,
	"./me.js": 276,
	"./mi": 277,
	"./mi.js": 277,
	"./mk": 278,
	"./mk.js": 278,
	"./ml": 279,
	"./ml.js": 279,
	"./mn": 280,
	"./mn.js": 280,
	"./mr": 281,
	"./mr.js": 281,
	"./ms": 282,
	"./ms-my": 283,
	"./ms-my.js": 283,
	"./ms.js": 282,
	"./mt": 284,
	"./mt.js": 284,
	"./my": 285,
	"./my.js": 285,
	"./nb": 286,
	"./nb.js": 286,
	"./ne": 287,
	"./ne.js": 287,
	"./nl": 288,
	"./nl-be": 289,
	"./nl-be.js": 289,
	"./nl.js": 288,
	"./nn": 290,
	"./nn.js": 290,
	"./pa-in": 291,
	"./pa-in.js": 291,
	"./pl": 292,
	"./pl.js": 292,
	"./pt": 293,
	"./pt-br": 294,
	"./pt-br.js": 294,
	"./pt.js": 293,
	"./ro": 295,
	"./ro.js": 295,
	"./ru": 296,
	"./ru.js": 296,
	"./sd": 297,
	"./sd.js": 297,
	"./se": 298,
	"./se.js": 298,
	"./si": 299,
	"./si.js": 299,
	"./sk": 300,
	"./sk.js": 300,
	"./sl": 301,
	"./sl.js": 301,
	"./sq": 302,
	"./sq.js": 302,
	"./sr": 303,
	"./sr-cyrl": 304,
	"./sr-cyrl.js": 304,
	"./sr.js": 303,
	"./ss": 305,
	"./ss.js": 305,
	"./sv": 306,
	"./sv.js": 306,
	"./sw": 307,
	"./sw.js": 307,
	"./ta": 308,
	"./ta.js": 308,
	"./te": 309,
	"./te.js": 309,
	"./tet": 310,
	"./tet.js": 310,
	"./tg": 311,
	"./tg.js": 311,
	"./th": 312,
	"./th.js": 312,
	"./tl-ph": 313,
	"./tl-ph.js": 313,
	"./tlh": 314,
	"./tlh.js": 314,
	"./tr": 315,
	"./tr.js": 315,
	"./tzl": 316,
	"./tzl.js": 316,
	"./tzm": 317,
	"./tzm-latn": 318,
	"./tzm-latn.js": 318,
	"./tzm.js": 317,
	"./ug-cn": 319,
	"./ug-cn.js": 319,
	"./uk": 320,
	"./uk.js": 320,
	"./ur": 321,
	"./ur.js": 321,
	"./uz": 322,
	"./uz-latn": 323,
	"./uz-latn.js": 323,
	"./uz.js": 322,
	"./vi": 324,
	"./vi.js": 324,
	"./x-pseudo": 325,
	"./x-pseudo.js": 325,
	"./yo": 326,
	"./yo.js": 326,
	"./zh-cn": 327,
	"./zh-cn.js": 327,
	"./zh-hk": 328,
	"./zh-hk.js": 328,
	"./zh-tw": 329,
	"./zh-tw.js": 329
};
function webpackContext(req) {
	return __webpack_require__(webpackContextResolve(req));
};
function webpackContextResolve(req) {
	var id = map[req];
	if(!(id + 1)) // check for number or string
		throw new Error("Cannot find module '" + req + "'.");
	return id;
};
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = 412;

/***/ }),

/***/ 413:
/***/ (function(module, exports) {

module.exports = [{"name":"Coffee rewards app","id":"com.aevi.sdk.demo.coffeereward"},{"name":"Demo payment app","id":"com.aevi.sdk.demo.pa"},{"name":"PartPay","id":"com.aevi.sdk.demo.partpay"},{"name":"Split amounts","id":"com.aevi.sdk.demo.split"},{"name":"Square payment app","id":"com.aevi.sdk.demo.squarepa"},{"name":"Flow service sample","id":"com.aevi.sdk.pos.flow.flowservicesample"},{"name":"Payment service sample","id":"com.aevi.sdk.pos.flow.paymentservicesample"}]

/***/ }),

/***/ 414:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FlowConfigComponentModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(16);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__flowconfig__ = __webpack_require__(331);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};



var FlowConfigComponentModule = /** @class */ (function () {
    function FlowConfigComponentModule() {
    }
    FlowConfigComponentModule = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["I" /* NgModule */])({
            declarations: [
                __WEBPACK_IMPORTED_MODULE_2__flowconfig__["a" /* FlowConfigComponent */],
                __WEBPACK_IMPORTED_MODULE_2__flowconfig__["b" /* ModalFlowStagePage */]
            ],
            entryComponents: [
                __WEBPACK_IMPORTED_MODULE_2__flowconfig__["b" /* ModalFlowStagePage */]
            ],
            imports: [
                __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["c" /* IonicModule */].forRoot(__WEBPACK_IMPORTED_MODULE_2__flowconfig__["a" /* FlowConfigComponent */]),
            ],
            exports: [
                __WEBPACK_IMPORTED_MODULE_2__flowconfig__["a" /* FlowConfigComponent */]
            ]
        })
    ], FlowConfigComponentModule);
    return FlowConfigComponentModule;
}());

//# sourceMappingURL=flowconfig.module.js.map

/***/ }),

/***/ 415:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FlowConfigAppsComponentModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(16);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__flowconfigapps__ = __webpack_require__(416);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};



var FlowConfigAppsComponentModule = /** @class */ (function () {
    function FlowConfigAppsComponentModule() {
    }
    FlowConfigAppsComponentModule = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["I" /* NgModule */])({
            declarations: [
                __WEBPACK_IMPORTED_MODULE_2__flowconfigapps__["a" /* FlowConfigAppsComponent */],
                __WEBPACK_IMPORTED_MODULE_2__flowconfigapps__["b" /* ModalFlowAppPage */]
            ],
            entryComponents: [
                __WEBPACK_IMPORTED_MODULE_2__flowconfigapps__["b" /* ModalFlowAppPage */]
            ],
            imports: [
                __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["c" /* IonicModule */].forRoot(__WEBPACK_IMPORTED_MODULE_2__flowconfigapps__["a" /* FlowConfigAppsComponent */]),
            ],
            exports: [
                __WEBPACK_IMPORTED_MODULE_2__flowconfigapps__["a" /* FlowConfigAppsComponent */]
            ]
        })
    ], FlowConfigAppsComponentModule);
    return FlowConfigAppsComponentModule;
}());

//# sourceMappingURL=flowconfigapps.module.js.map

/***/ }),

/***/ 416:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FlowConfigAppsComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return ModalFlowAppPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(16);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__models_flowApp__ = __webpack_require__(53);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__models_flowAppType__ = __webpack_require__(106);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__models_flowConfig__ = __webpack_require__(42);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__flowconfig_flowconfig__ = __webpack_require__(331);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__providers_flowAppProvider__ = __webpack_require__(107);
var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};







var FlowConfigAppsComponent = /** @class */ (function (_super) {
    __extends(FlowConfigAppsComponent, _super);
    function FlowConfigAppsComponent(modalCtrl) {
        var _this = _super.call(this, modalCtrl) || this;
        _this.modalCtrl = modalCtrl;
        return _this;
    }
    FlowConfigAppsComponent.prototype.arrayOne = function (n) {
        return Array(n);
    };
    FlowConfigAppsComponent.prototype.addApp = function (flowStage) {
        this.openSelectApp(flowStage);
    };
    FlowConfigAppsComponent.prototype.openSelectApp = function (flowStage) {
        var modal = this.modalCtrl.create(ModalFlowAppPage, { 'flowStage': flowStage });
        modal.present();
    };
    FlowConfigAppsComponent.prototype.deleteApp = function (flowStage, delFlowApp) {
        flowStage.flowApps.forEach(function (flowApp, index) {
            if (flowApp === delFlowApp) {
                flowStage.flowApps.splice(index, 1);
            }
        });
    };
    FlowConfigAppsComponent.prototype.reorderFlowApps = function (flowStage, indexes) {
        var element = flowStage.flowApps[indexes.from];
        flowStage.flowApps.splice(indexes.from, 1);
        flowStage.flowApps.splice(indexes.to, 0, element);
    };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["D" /* Input */])(),
        __metadata("design:type", __WEBPACK_IMPORTED_MODULE_4__models_flowConfig__["a" /* FlowConfig */])
    ], FlowConfigAppsComponent.prototype, "flowConfig", void 0);
    FlowConfigAppsComponent = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'flow-config-apps',template:/*ion-inline-start:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/components/flowconfigapps/flowconfigapps.html"*/'<ion-card *ngFor="let flowStage of flowConfig.getStagesDeep()">\n  <ion-card-header>\n    <ion-row>\n      <ion-col>\n        <h2>{{flowStage.name}}</h2>\n        <h4>{{flowStage.flowAppType}}</h4>\n      </ion-col>\n      <ion-col col-6 text-right>\n        <button ion-button clear icon-start small item-end (click)="addApp(flowStage)" *ngIf="flowStage.canAddApps()"><ion-icon name="add"></ion-icon> Add app</button>\n      </ion-col>\n    </ion-row>\n  </ion-card-header>\n  <ion-card-content padding>\n    <ion-list reorder>\n      <ion-item-group  reorder="true"  side="start" (ionItemReorder)="reorderFlowApps(flowStage, $event)">\n        <ion-item *ngFor="let flowApp of flowStage.flowApps">\n          <h2>{{flowApp.name}}</h2>\n          <ion-note>{{flowApp.id}}</ion-note>\n          <button ion-button clear icon-start item-end (click)="deleteApp(flowStage, flowApp)"><ion-icon name="trash"></ion-icon> Delete</button>\n        </ion-item>\n      </ion-item-group>\n    </ion-list>\n  <ion-card-content>\n\n<ion-card>\n'/*ion-inline-end:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/components/flowconfigapps/flowconfigapps.html"*/
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["d" /* ModalController */]])
    ], FlowConfigAppsComponent);
    return FlowConfigAppsComponent;
}(__WEBPACK_IMPORTED_MODULE_5__flowconfig_flowconfig__["a" /* FlowConfigComponent */]));

var ModalFlowAppPage = /** @class */ (function () {
    function ModalFlowAppPage(platform, params, viewCtrl, flowAppProvider) {
        var _this = this;
        this.platform = platform;
        this.params = params;
        this.viewCtrl = viewCtrl;
        this.flowAppProvider = flowAppProvider;
        this.newApp = new __WEBPACK_IMPORTED_MODULE_2__models_flowApp__["a" /* FlowApp */]();
        this.flowStage = params.get('flowStage');
        this.flowAppProvider.getAll().then(function (allFlowApps) {
            _this.allFlowApps = _this.filterApps(allFlowApps, _this.flowStage.flowApps);
        });
    }
    ModalFlowAppPage.prototype.dismiss = function () {
        this.viewCtrl.dismiss();
    };
    ModalFlowAppPage.prototype.filterApps = function (allApps, stageApps) {
        return allApps.filter(function (flowApps) {
            return stageApps.filter(function (otherFlowApp) {
                return otherFlowApp.id == flowApps.id;
            }).length == 0;
        });
    };
    ModalFlowAppPage.prototype.selectFlowApp = function (app) {
        switch (this.flowStage.flowAppType) {
            case __WEBPACK_IMPORTED_MODULE_3__models_flowAppType__["a" /* FlowAppType */].SINGLE:
                this.flowStage.flowApps = new Array(app);
                break;
            case __WEBPACK_IMPORTED_MODULE_3__models_flowAppType__["a" /* FlowAppType */].SINGLE_SELECT:
            case __WEBPACK_IMPORTED_MODULE_3__models_flowAppType__["a" /* FlowAppType */].MULTIPLE:
                this.flowStage.flowApps.push(app);
                break;
            case __WEBPACK_IMPORTED_MODULE_3__models_flowAppType__["a" /* FlowAppType */].NONE:
                this.flowStage.flowApps = null;
                break;
        }
        this.dismiss();
    };
    ModalFlowAppPage.prototype.addNewFlowApp = function () {
        this.selectFlowApp(this.newApp);
        this.flowAppProvider.add(this.newApp);
        this.newApp = new __WEBPACK_IMPORTED_MODULE_2__models_flowApp__["a" /* FlowApp */]();
    };
    ModalFlowAppPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'flow-app',template:/*ion-inline-start:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/components/flowconfigapps/flowapp.html"*/'<ion-header>\n  <ion-toolbar>\n    <ion-title>\n      Select Flow App\n    </ion-title>\n    <ion-buttons start>\n      <button ion-button (click)="dismiss()">\n        <span ion-text color="primary" showWhen="ios">Cancel</span>\n        <ion-icon name="close" showWhen="android, windows"></ion-icon>\n      </button>\n    </ion-buttons>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-list>\n    <ion-list-header>\n      <h4>Create a new application manually</h4>\n    </ion-list-header>\n    <ion-item>\n      <ion-label>Name</ion-label>\n      <ion-input type="text" value=""[(ngModel)]="newApp.name"></ion-input>\n    </ion-item>\n    <ion-item>\n      <ion-label>Package/id</ion-label>\n      <ion-input type="text" value=""[(ngModel)]="newApp.id"></ion-input>\n    </ion-item>\n    <ion-item no-lines>\n      <button ion-button item-end primary (click)="addNewFlowApp()">Save and close</button>\n    </ion-item>\n  </ion-list>\n\n  <ion-list>\n    <ion-list-header>\n      <h4>OR Select from known applications below</h4>\n    </ion-list-header>\n    <ion-item *ngFor="let app of allFlowApps" (click)="selectFlowApp(app)">\n      <h2>{{app.name}}</h2>\n      <p>{{app.id}}</p>\n    </ion-item>\n  </ion-list>\n  <ion-item>\n    <button ion-button full primary (click)="dismiss()">Close</button>\n  </ion-item>\n</ion-content>\n'/*ion-inline-end:"/mnt/data/code/Aevi/NGS/FPSConfigurationGenerator/src/components/flowconfigapps/flowapp.html"*/
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["i" /* Platform */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["g" /* NavParams */], __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["j" /* ViewController */], __WEBPACK_IMPORTED_MODULE_6__providers_flowAppProvider__["a" /* FlowAppProvider */]])
    ], ModalFlowAppPage);
    return ModalFlowAppPage;
}());

//# sourceMappingURL=flowconfigapps.js.map

/***/ }),

/***/ 42:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FlowConfig; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__flowStage__ = __webpack_require__(203);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_json_object_mapper__ = __webpack_require__(34);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_json_object_mapper___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_1_json_object_mapper__);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};


var FlowStageArrayDeserializer = /** @class */ (function () {
    function FlowStageArrayDeserializer() {
        this.deserialize = function (value) {
            return __WEBPACK_IMPORTED_MODULE_1_json_object_mapper__["ObjectMapper"].deserializeArray(__WEBPACK_IMPORTED_MODULE_0__flowStage__["a" /* FlowStage */], value);
        };
    }
    FlowStageArrayDeserializer = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_1_json_object_mapper__["CacheKey"])("FlowStageArrayDeserializer")
    ], FlowStageArrayDeserializer);
    return FlowStageArrayDeserializer;
}());
var FlowConfig = /** @class */ (function () {
    function FlowConfig() {
        this.type = "";
        this.stages = new Array();
        this.inner = false;
    }
    FlowConfig.prototype.hasParent = function () {
        return this.inner;
    };
    FlowConfig.prototype.hasStages = function () {
        return this.stages.length > 0;
    };
    FlowConfig.prototype.getStages = function () {
        return this.stages;
    };
    FlowConfig.prototype.getStagesDeep = function () {
        return this.doGetStages(new Array(), this.stages, 0);
    };
    FlowConfig.prototype.doGetStages = function (allStages, fromStages, depth) {
        for (var _i = 0, fromStages_1 = fromStages; _i < fromStages_1.length; _i++) {
            var stage = fromStages_1[_i];
            stage.depth = depth;
            allStages.push(stage);
            if (stage.innerFlow) {
                this.doGetStages(allStages, stage.innerFlow.stages, depth++);
            }
        }
        return allStages;
    };
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_1_json_object_mapper__["JsonProperty"])({ type: __WEBPACK_IMPORTED_MODULE_0__flowStage__["a" /* FlowStage */], deserializer: FlowStageArrayDeserializer }),
        __metadata("design:type", Array)
    ], FlowConfig.prototype, "stages", void 0);
    __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_1_json_object_mapper__["JsonIgnore"])(),
        __metadata("design:type", Boolean)
    ], FlowConfig.prototype, "inner", void 0);
    return FlowConfig;
}());

//# sourceMappingURL=flowConfig.js.map

/***/ }),

/***/ 53:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FlowApp; });
var FlowApp = /** @class */ (function () {
    function FlowApp() {
        this.id = "";
        this.name = "";
    }
    return FlowApp;
}());

//# sourceMappingURL=flowApp.js.map

/***/ }),

/***/ 54:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ConfigProvider; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__ionic_storage__ = __webpack_require__(104);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_json_object_mapper__ = __webpack_require__(34);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2_json_object_mapper___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_2_json_object_mapper__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__models_config__ = __webpack_require__(206);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};




var ConfigProvider = /** @class */ (function () {
    function ConfigProvider(storage) {
        this.storage = storage;
        this.configs = null;
    }
    ConfigProvider_1 = ConfigProvider;
    ConfigProvider.prototype.getConfigs = function () {
        var _this = this;
        return this.storage.get(ConfigProvider_1.CONFIGS_KEY).then(function (val) {
            if (_this.configs === null) {
                if (val == null) {
                    _this.configs = new Array();
                    for (var i = 1; i < 5; i++) {
                        var config = new __WEBPACK_IMPORTED_MODULE_3__models_config__["a" /* Config */]();
                        config.name = "Config " + i;
                        _this.configs.push(config);
                    }
                }
                else {
                    _this.configs = __WEBPACK_IMPORTED_MODULE_2_json_object_mapper__["ObjectMapper"].deserializeArray(__WEBPACK_IMPORTED_MODULE_3__models_config__["a" /* Config */], JSON.parse(val));
                }
            }
            return _this.configs;
        });
    };
    ConfigProvider.prototype.saveConfig = function (updateConfig) {
        if (this.configs != null) {
            for (var i = 0; i < this.configs.length; i++) {
                var config = this.configs[i];
                if (config === updateConfig) {
                    this.configs[i] = updateConfig;
                }
            }
            this.saveConfigs();
        }
        ;
    };
    ConfigProvider.prototype.saveConfigs = function () {
        var str = __WEBPACK_IMPORTED_MODULE_2_json_object_mapper__["ObjectMapper"].serialize(this.configs);
        this.storage.set(ConfigProvider_1.CONFIGS_KEY, str);
    };
    ConfigProvider.prototype.deleteConfig = function (removeConfig) {
        var _this = this;
        this.getConfigs().then(function (configs) {
            for (var i = 0; i < configs.length; i++) {
                var config = configs[i];
                if (config === removeConfig) {
                    configs.splice(i, 1);
                }
            }
            _this.saveConfigs();
        });
    };
    ConfigProvider.CONFIGS_KEY = "configs";
    ConfigProvider = ConfigProvider_1 = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["A" /* Injectable */])(),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1__ionic_storage__["b" /* Storage */]])
    ], ConfigProvider);
    return ConfigProvider;
    var ConfigProvider_1;
}());

//# sourceMappingURL=configProvider.js.map

/***/ })

},[332]);
//# sourceMappingURL=main.js.map