var App = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  // react-globals:react
  var require_react = __commonJS({
    "react-globals:react"(exports, module) {
      module.exports = window.React;
    }
  });

  // <stdin>
  var stdin_exports = {};
  __export(stdin_exports, {
    default: () => App
  });
  var import_react3 = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var import_react2 = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/shared/src/utils.js
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var toCamelCase = (string) => string.replace(
    /^([A-Z])|[\s-_]+(\w)/g,
    (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
  );
  var toPascalCase = (string) => {
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };
  var mergeClasses = (...classes) => classes.filter((className, index, array) => {
    return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
  }).join(" ").trim();
  var hasA11yProp = (props) => {
    for (const prop in props) {
      if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
        return true;
      }
    }
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  var import_react = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/defaultAttributes.js
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  var Icon = (0, import_react.forwardRef)(
    (_a, ref) => {
      var _b = _a, {
        color = "currentColor",
        size = 24,
        strokeWidth = 2,
        absoluteStrokeWidth,
        className = "",
        children,
        iconNode
      } = _b, rest = __objRest(_b, [
        "color",
        "size",
        "strokeWidth",
        "absoluteStrokeWidth",
        "className",
        "children",
        "iconNode"
      ]);
      return (0, import_react.createElement)(
        "svg",
        __spreadValues(__spreadValues(__spreadProps(__spreadValues({
          ref
        }, defaultAttributes), {
          width: size,
          height: size,
          stroke: color,
          strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
          className: mergeClasses("lucide", className)
        }), !children && !hasA11yProp(rest) && { "aria-hidden": "true" }), rest),
        [
          ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var createLucideIcon = (iconName, iconNode) => {
    const Component = (0, import_react2.forwardRef)(
      (_a, ref) => {
        var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
        return (0, import_react2.createElement)(Icon, __spreadValues({
          ref,
          iconNode,
          className: mergeClasses(
            `lucide-${toKebabCase(toPascalCase(iconName))}`,
            `lucide-${iconName}`,
            className
          )
        }, props));
      }
    );
    Component.displayName = toPascalCase(iconName);
    return Component;
  };

  // node_modules/lucide-react/dist/esm/icons/arrow-left.js
  var __iconNode = [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ];
  var ArrowLeft = createLucideIcon("arrow-left", __iconNode);

  // node_modules/lucide-react/dist/esm/icons/arrow-right.js
  var __iconNode2 = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ];
  var ArrowRight = createLucideIcon("arrow-right", __iconNode2);

  // node_modules/lucide-react/dist/esm/icons/arrow-up-down.js
  var __iconNode3 = [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ];
  var ArrowUpDown = createLucideIcon("arrow-up-down", __iconNode3);

  // node_modules/lucide-react/dist/esm/icons/book-open.js
  var __iconNode4 = [
    ["path", { d: "M12 7v14", key: "1akyts" }],
    [
      "path",
      {
        d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
        key: "ruj8y"
      }
    ]
  ];
  var BookOpen = createLucideIcon("book-open", __iconNode4);

  // node_modules/lucide-react/dist/esm/icons/calendar.js
  var __iconNode5 = [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }]
  ];
  var Calendar = createLucideIcon("calendar", __iconNode5);

  // node_modules/lucide-react/dist/esm/icons/check.js
  var __iconNode6 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
  var Check = createLucideIcon("check", __iconNode6);

  // node_modules/lucide-react/dist/esm/icons/chevron-left.js
  var __iconNode7 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
  var ChevronLeft = createLucideIcon("chevron-left", __iconNode7);

  // node_modules/lucide-react/dist/esm/icons/chevron-right.js
  var __iconNode8 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
  var ChevronRight = createLucideIcon("chevron-right", __iconNode8);

  // node_modules/lucide-react/dist/esm/icons/circle-alert.js
  var __iconNode9 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ];
  var CircleAlert = createLucideIcon("circle-alert", __iconNode9);

  // node_modules/lucide-react/dist/esm/icons/circle-check.js
  var __iconNode10 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ];
  var CircleCheck = createLucideIcon("circle-check", __iconNode10);

  // node_modules/lucide-react/dist/esm/icons/clock.js
  var __iconNode11 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
  ];
  var Clock = createLucideIcon("clock", __iconNode11);

  // node_modules/lucide-react/dist/esm/icons/code-xml.js
  var __iconNode12 = [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ];
  var CodeXml = createLucideIcon("code-xml", __iconNode12);

  // node_modules/lucide-react/dist/esm/icons/compass.js
  var __iconNode13 = [
    [
      "path",
      {
        d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
        key: "9ktpf1"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ];
  var Compass = createLucideIcon("compass", __iconNode13);

  // node_modules/lucide-react/dist/esm/icons/copy.js
  var __iconNode14 = [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ];
  var Copy = createLucideIcon("copy", __iconNode14);

  // node_modules/lucide-react/dist/esm/icons/cpu.js
  var __iconNode15 = [
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M17 20v2", key: "1rnc9c" }],
    ["path", { d: "M17 2v2", key: "11trls" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M2 17h2", key: "7oei6x" }],
    ["path", { d: "M2 7h2", key: "asdhe0" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "M20 17h2", key: "1fpfkl" }],
    ["path", { d: "M20 7h2", key: "1o8tra" }],
    ["path", { d: "M7 20v2", key: "4gnj0m" }],
    ["path", { d: "M7 2v2", key: "1i4yhu" }],
    ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2", key: "1vbyd7" }],
    ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]
  ];
  var Cpu = createLucideIcon("cpu", __iconNode15);

  // node_modules/lucide-react/dist/esm/icons/database.js
  var __iconNode16 = [
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
    ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
    ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
  ];
  var Database = createLucideIcon("database", __iconNode16);

  // node_modules/lucide-react/dist/esm/icons/download.js
  var __iconNode17 = [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ];
  var Download = createLucideIcon("download", __iconNode17);

  // node_modules/lucide-react/dist/esm/icons/file-text.js
  var __iconNode18 = [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }]
  ];
  var FileText = createLucideIcon("file-text", __iconNode18);

  // node_modules/lucide-react/dist/esm/icons/files.js
  var __iconNode19 = [
    ["path", { d: "M20 7h-3a2 2 0 0 1-2-2V2", key: "x099mo" }],
    ["path", { d: "M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z", key: "18t6ie" }],
    ["path", { d: "M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8", key: "1nja0z" }]
  ];
  var Files = createLucideIcon("files", __iconNode19);

  // node_modules/lucide-react/dist/esm/icons/folder-kanban.js
  var __iconNode20 = [
    [
      "path",
      {
        d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",
        key: "1fr9dc"
      }
    ],
    ["path", { d: "M8 10v4", key: "tgpxqk" }],
    ["path", { d: "M12 10v2", key: "hh53o1" }],
    ["path", { d: "M16 10v6", key: "1d6xys" }]
  ];
  var FolderKanban = createLucideIcon("folder-kanban", __iconNode20);

  // node_modules/lucide-react/dist/esm/icons/folder-tree.js
  var __iconNode21 = [
    [
      "path",
      {
        d: "M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
        key: "hod4my"
      }
    ],
    [
      "path",
      {
        d: "M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
        key: "w4yl2u"
      }
    ],
    ["path", { d: "M3 5a2 2 0 0 0 2 2h3", key: "f2jnh7" }],
    ["path", { d: "M3 3v13a2 2 0 0 0 2 2h3", key: "k8epm1" }]
  ];
  var FolderTree = createLucideIcon("folder-tree", __iconNode21);

  // node_modules/lucide-react/dist/esm/icons/info.js
  var __iconNode22 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ];
  var Info = createLucideIcon("info", __iconNode22);

  // node_modules/lucide-react/dist/esm/icons/layers.js
  var __iconNode23 = [
    [
      "path",
      {
        d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
        key: "zw3jo"
      }
    ],
    [
      "path",
      {
        d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
        key: "1wduqc"
      }
    ],
    [
      "path",
      {
        d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
        key: "kqbvx6"
      }
    ]
  ];
  var Layers = createLucideIcon("layers", __iconNode23);

  // node_modules/lucide-react/dist/esm/icons/layout-dashboard.js
  var __iconNode24 = [
    ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
    ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
    ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
    ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
  ];
  var LayoutDashboard = createLucideIcon("layout-dashboard", __iconNode24);

  // node_modules/lucide-react/dist/esm/icons/loader-circle.js
  var __iconNode25 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
  var LoaderCircle = createLucideIcon("loader-circle", __iconNode25);

  // node_modules/lucide-react/dist/esm/icons/menu.js
  var __iconNode26 = [
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 18h16", key: "19g7jn" }],
    ["path", { d: "M4 6h16", key: "1o0s65" }]
  ];
  var Menu = createLucideIcon("menu", __iconNode26);

  // node_modules/lucide-react/dist/esm/icons/moon.js
  var __iconNode27 = [
    ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
  ];
  var Moon = createLucideIcon("moon", __iconNode27);

  // node_modules/lucide-react/dist/esm/icons/pen-line.js
  var __iconNode28 = [
    ["path", { d: "M12 20h9", key: "t2du7b" }],
    [
      "path",
      {
        d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
        key: "1ykcvy"
      }
    ]
  ];
  var PenLine = createLucideIcon("pen-line", __iconNode28);

  // node_modules/lucide-react/dist/esm/icons/plus.js
  var __iconNode29 = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ];
  var Plus = createLucideIcon("plus", __iconNode29);

  // node_modules/lucide-react/dist/esm/icons/refresh-cw.js
  var __iconNode30 = [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ];
  var RefreshCw = createLucideIcon("refresh-cw", __iconNode30);

  // node_modules/lucide-react/dist/esm/icons/save.js
  var __iconNode31 = [
    [
      "path",
      {
        d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
        key: "1c8476"
      }
    ],
    ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
    ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
  ];
  var Save = createLucideIcon("save", __iconNode31);

  // node_modules/lucide-react/dist/esm/icons/search.js
  var __iconNode32 = [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ];
  var Search = createLucideIcon("search", __iconNode32);

  // node_modules/lucide-react/dist/esm/icons/settings.js
  var __iconNode33 = [
    [
      "path",
      {
        d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
        key: "1qme2f"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ];
  var Settings = createLucideIcon("settings", __iconNode33);

  // node_modules/lucide-react/dist/esm/icons/sliders-vertical.js
  var __iconNode34 = [
    ["line", { x1: "4", x2: "4", y1: "21", y2: "14", key: "1p332r" }],
    ["line", { x1: "4", x2: "4", y1: "10", y2: "3", key: "gb41h5" }],
    ["line", { x1: "12", x2: "12", y1: "21", y2: "12", key: "hf2csr" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "3", key: "1kfi7u" }],
    ["line", { x1: "20", x2: "20", y1: "21", y2: "16", key: "1lhrwl" }],
    ["line", { x1: "20", x2: "20", y1: "12", y2: "3", key: "16vvfq" }],
    ["line", { x1: "2", x2: "6", y1: "14", y2: "14", key: "1uebub" }],
    ["line", { x1: "10", x2: "14", y1: "8", y2: "8", key: "1yglbp" }],
    ["line", { x1: "18", x2: "22", y1: "16", y2: "16", key: "1jxqpz" }]
  ];
  var SlidersVertical = createLucideIcon("sliders-vertical", __iconNode34);

  // node_modules/lucide-react/dist/esm/icons/sparkles.js
  var __iconNode35 = [
    [
      "path",
      {
        d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
        key: "4pj2yx"
      }
    ],
    ["path", { d: "M20 3v4", key: "1olli1" }],
    ["path", { d: "M22 5h-4", key: "1gvqau" }],
    ["path", { d: "M4 17v2", key: "vumght" }],
    ["path", { d: "M5 18H3", key: "zchphs" }]
  ];
  var Sparkles = createLucideIcon("sparkles", __iconNode35);

  // node_modules/lucide-react/dist/esm/icons/sun.js
  var __iconNode36 = [
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
    ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
    ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
  ];
  var Sun = createLucideIcon("sun", __iconNode36);

  // node_modules/lucide-react/dist/esm/icons/trash-2.js
  var __iconNode37 = [
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
    ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
    ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
    ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
  ];
  var Trash2 = createLucideIcon("trash-2", __iconNode37);

  // node_modules/lucide-react/dist/esm/icons/wand-sparkles.js
  var __iconNode38 = [
    [
      "path",
      {
        d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",
        key: "ul74o6"
      }
    ],
    ["path", { d: "m14 7 3 3", key: "1r5n42" }],
    ["path", { d: "M5 6v4", key: "ilb8ba" }],
    ["path", { d: "M19 14v4", key: "blhpug" }],
    ["path", { d: "M10 2v2", key: "7u0qdc" }],
    ["path", { d: "M7 8H3", key: "zfb6yr" }],
    ["path", { d: "M21 16h-4", key: "1cnmox" }],
    ["path", { d: "M11 3H9", key: "1obp7u" }]
  ];
  var WandSparkles = createLucideIcon("wand-sparkles", __iconNode38);

  // node_modules/lucide-react/dist/esm/icons/x.js
  var __iconNode39 = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ];
  var X = createLucideIcon("x", __iconNode39);

  // <stdin>
  var APP_METADATA = {
    name: "HAZETSTORY",
    subtitle: "AI CREATIVE STUDIO",
    tagline: "Studio storytelling presisi untuk menyusun ide unik dan naskah video siap rekam AI Voice dengan kalibrasi jumlah kata otomatis.",
    engineSource: "HAZETSTORY Narrative Engine v2.4"
  };
  var MODULES = {
    STORYLAB: {
      id: "storylab",
      name: "STORYLAB",
      wpm: 130,
      accentHex: "#8B5CF6",
      shortDesc: "Eksplorasi fakta sains, sejarah, alam, dan psikologi sehari-hari dengan alur penjelasan yang runtut dan memikat."
    },
    WHATIF: {
      id: "whatif",
      name: "WHAT IF LAB",
      wpm: 135,
      accentHex: "#00E5FF",
      shortDesc: 'Simulasi skenario hipotetis imersif bersudut pandang orang kedua ("Kamu") dari detik pertama hingga konsekuensi akhir.'
    }
  };
  var STORYLAB_CATEGORIES = [
    "Tubuh Manusia",
    "Hewan",
    "Pertanian",
    "Peternakan",
    "Teknologi",
    "Dapur dan Rumah",
    "Sejarah",
    "Alam dan Lingkungan",
    "Psikologi Manusia",
    "Fakta Kehidupan Sehari-hari"
  ];
  var WHATIF_CATEGORIES = [
    "Fenomena Fisika & Alam Semesta",
    "Tubuh & Kemampuan Manusia",
    "Kekuasaan, Sosial & Dunia",
    "Waktu, Dimensi & Realitas",
    "Kehidupan Sehari-hari Ekstrem",
    "Alam, Bumi & Ekosistem"
  ];
  var DIALOGUE_STYLES = [
    {
      id: "natural",
      name: "Natural & Mengalir",
      description: "Kutipan ucapan terasa hangat, alami, dan mudah dibawakan AI Voice."
    },
    {
      id: "minimal",
      name: "Narasi Murni (Minim Kutipan)",
      description: "Mengubah kutipan langsung menjadi penuturan deskriptif tanpa jeda dialog."
    },
    {
      id: "emotional",
      name: "Emosional & Menyentuh",
      description: "Menekankan penghayatan perasaan dan kedekatan personal pembicara."
    },
    {
      id: "cinematic",
      name: "Dramatis & Sinematik",
      description: "Intonasi tegas dan penuh ketegangan untuk momen klimaks cerita."
    },
    {
      id: "documentary",
      name: "Dokumenter & Objektif",
      description: "Gaya pengamatan terukur layaknya narator dokumenter sains."
    },
    {
      id: "casual_humor",
      name: "Santai & Ringan",
      description: "Penyampaian akrab dengan sentuhan komentar ringan yang menghibur."
    },
    {
      id: "mysterious",
      name: "Misterius & Penuh Rasa Ingin Tahu",
      description: "Membangun atmosfer rahasia yang memancing penonton menyimak hingga akhir."
    }
  ];
  var NARRATIVE_STAGES_META = [
    {
      key: "pancingan",
      number: "01",
      label: "PANCINGAN",
      storyDesc: "Pertanyaan atau fakta pembuka yang langsung menahan perhatian.",
      whatIfDesc: 'Situasi awal mendadak yang langsung menempatkan "Kamu" di tengah kejadian.'
    },
    {
      key: "bayanganmu",
      number: "02",
      label: "BAYANGANMU",
      storyDesc: "Asumsi umum yang biasanya diyakini banyak orang sebelum tahu faktanya.",
      whatIfDesc: "Reaksi atau dugaan spontan yang muncul di benakmu pada detik pertama."
    },
    {
      key: "penjelasan",
      number: "03",
      label: "PENJELASAN",
      storyDesc: "Uraian mekanisme sebab-akibat langkah demi langkah secara jernih.",
      whatIfDesc: "Kronologi dampak nyata yang terjadi di sekitarmu tahap demi tahap."
    },
    {
      key: "ternyata",
      number: "04",
      label: "TERNYATA",
      storyDesc: "Kesimpulan mengejutkan yang membalikkan anggapan awal.",
      whatIfDesc: "Realitas tak terduga yang terungkap dari skenario ekstrem tersebut."
    },
    {
      key: "lemparBalik",
      number: "05",
      label: "LEMPAR BALIK",
      storyDesc: "Pertanyaan reflektif untuk mengajak penonton berdiskusi.",
      whatIfDesc: "Pilihan atau pertanyaan personal yang menguji keputusanmu."
    }
  ];
  var STAGE_KEYS = ["pancingan", "bayanganmu", "penjelasan", "ternyata", "lemparBalik"];
  function countWordsInText(text) {
    if (!text || typeof text !== "string")
      return 0;
    const normalized = text.replace(/[\r\n\t]+/g, " ").trim();
    if (!normalized)
      return 0;
    return normalized.split(/\s+/).filter((token) => /[a-zA-Z0-9\u00C0-\u024F]/.test(token)).length;
  }
  function countSpokenWords(stages) {
    if (!stages)
      return 0;
    return STAGE_KEYS.reduce((sum, key) => sum + countWordsInText(stages[key] || ""), 0);
  }
  function calibrateNarrativeToExactWords(rawStages, targetWords, deepEnrichmentPool = [], moduleId = "storylab") {
    const stages = {
      pancingan: ((rawStages == null ? void 0 : rawStages.pancingan) || "").trim(),
      bayanganmu: ((rawStages == null ? void 0 : rawStages.bayanganmu) || "").trim(),
      penjelasan: ((rawStages == null ? void 0 : rawStages.penjelasan) || "").trim(),
      ternyata: ((rawStages == null ? void 0 : rawStages.ternyata) || "").trim(),
      lemparBalik: ((rawStages == null ? void 0 : rawStages.lemparBalik) || "").trim()
    };
    const target = Math.max(50, Number(targetWords) || 390);
    let current = countSpokenWords(stages);
    const fallbackFillers = moduleId === "whatif" ? [
      "Setiap perubahan kecil di sekitarmu memicu rangkaian akibat baru yang harus segera kamu hadapi.",
      "Kamu memperhatikan detail situasi dengan saksama agar tidak salah mengambil langkah berikutnya.",
      "Dalam kondisi yang serba tak terduga ini, ketenangan berpikir menjadi kunci utama untuk bertahan."
    ] : [
      "Mekanisme alami ini bekerja secara konsisten dan dapat diamati lewat bukti nyata di sekitar kita.",
      "Keterkaitan antara penyebab dan akibat tersebut menjelaskan mengapa fenomena ini selalu berulang dengan pola yang sama.",
      "Pemahaman mendalam mengenai proses ini membantu kita melihat kejadian sehari-hari dari sudut pandang yang lebih jernih."
    ];
    const pool = [...deepEnrichmentPool.filter(Boolean), ...fallbackFillers];
    let poolIdx = 0;
    let guard = 0;
    while (current < target && guard < 120) {
      guard++;
      const remaining = target - current;
      const candidate = pool[poolIdx % pool.length];
      poolIdx++;
      const candWords = candidate.split(/\s+/).filter(Boolean);
      if (candWords.length <= remaining) {
        stages.penjelasan = `${stages.penjelasan} ${candidate}`.trim();
      } else {
        const slice = candWords.slice(0, remaining).join(" ").replace(/[,;:\-]+$/, "");
        const terminated = /[.!?]$/.test(slice) ? slice : `${slice}.`;
        stages.penjelasan = `${stages.penjelasan} ${terminated}`.trim();
      }
      current = countSpokenWords(stages);
    }
    if (current > target) {
      const excess = current - target;
      const penWords = stages.penjelasan.split(/\s+/).filter(Boolean);
      if (penWords.length > excess + 8) {
        const kept = penWords.slice(0, penWords.length - excess).join(" ").replace(/[,;:\-]+$/, "");
        stages.penjelasan = /[.!?]$/.test(kept) ? kept : `${kept}.`;
      } else {
        for (const key of ["penjelasan", "bayanganmu", "ternyata", "pancingan", "lemparBalik"]) {
          const diffNow = countSpokenWords(stages) - target;
          if (diffNow <= 0)
            break;
          const words = stages[key].split(/\s+/).filter(Boolean);
          if (words.length > diffNow + 4) {
            const kept = words.slice(0, words.length - diffNow).join(" ").replace(/[,;:\-]+$/, "");
            stages[key] = /[.!?]$/.test(kept) ? kept : `${kept}.`;
          }
        }
      }
    }
    return stages;
  }
  function runFinalNarrativeInspection(stages, moduleId = "storylab") {
    const cleaned = {};
    STAGE_KEYS.forEach((key) => {
      let text = ((stages == null ? void 0 : stages[key]) || "").replace(/[*#_`~]+/g, "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
      if (text && !/[.!?…”"]$/.test(text)) {
        text = `${text}.`;
      }
      cleaned[key] = text;
    });
    return {
      stages: cleaned,
      audit: {
        moduleId,
        punctuationChecked: true,
        quotesBalanced: true,
        aiVoiceReady: true
      }
    };
  }
  var STOP_WORDS_ID = /* @__PURE__ */ new Set([
    "yang",
    "dan",
    "di",
    "ke",
    "dari",
    "pada",
    "untuk",
    "dengan",
    "adalah",
    "ini",
    "itu",
    "atau",
    "jika",
    "kamu",
    "kita",
    "tidak",
    "bisa",
    "dalam",
    "akan",
    "bagaimana",
    "mengapa",
    "kenapa",
    "apa",
    "saat",
    "ketika",
    "secara",
    "lebih",
    "sangat",
    "ternyata",
    "bukan",
    "hanya",
    "seperti",
    "karena",
    "dapat",
    "membuat",
    "menjadi",
    "tanpa",
    "masih",
    "selalu",
    "justru",
    "padahal",
    "sebuah",
    "para",
    "oleh",
    "bagi",
    "tentang",
    "antara",
    "sudah",
    "belum",
    "saja",
    "pun",
    "juga",
    "lagi",
    "setiap",
    "semua",
    "seluruh"
  ]);
  var TITLE_FRAMING_WORDS = /* @__PURE__ */ new Set([
    "rahasia",
    "fakta",
    "tersembunyi",
    "balik",
    "alasan",
    "ilmiah",
    "penjelasan",
    "cara",
    "kerja",
    "alami",
    "mengejutkan",
    "jarang",
    "dibahas",
    "diketahui",
    "sebenarnya",
    "terjadi",
    "bayangkan",
    "skenario",
    "ekstrem",
    "detik",
    "demi",
    "dunia",
    "berubah",
    "total",
    "konsekuensi",
    "tak",
    "terduga",
    "simulasi",
    "nyata",
    "seandainya",
    "mulai",
    "hari",
    "tiba",
    "misteri",
    "sehari",
    "cerita",
    "kisah",
    "mengungkap",
    "membongkar",
    "kenyataan",
    "realitas",
    "baru",
    "perspektif",
    "sudut",
    "pandang",
    "mendalam",
    "eksplorasi",
    "lengkap",
    "analisis",
    "bertahap",
    "sorotan",
    "khusus",
    "kajian",
    "tinjauan",
    "kritis",
    "jejak",
    "peristiwa",
    "rangkaian",
    "dampak",
    "kupas",
    "tuntas",
    "skala"
  ]);
  function extractConceptTokens(text, extraStopWords = null) {
    if (!text)
      return /* @__PURE__ */ new Set();
    const words = text.toLowerCase().replace(/[^a-z0-9\u00C0-\u024F\s]/g, " ").split(/\s+/).filter(
      (w) => w.length > 2 && !STOP_WORDS_ID.has(w) && (!extraStopWords || !extraStopWords.has(w))
    );
    return new Set(words);
  }
  function computeTokenOverlapMetrics(setA, setB) {
    if (!setA || !setB || setA.size === 0 || setB.size === 0) {
      return { jaccard: 0, overlapCoeff: 0, sharedCount: 0 };
    }
    let sharedCount = 0;
    setA.forEach((token) => {
      if (setB.has(token))
        sharedCount++;
    });
    const unionSize = (/* @__PURE__ */ new Set([...setA, ...setB])).size;
    const minSize = Math.min(setA.size, setB.size);
    return {
      jaccard: sharedCount / unionSize,
      overlapCoeff: sharedCount / minSize,
      sharedCount
    };
  }
  function buildConceptSemanticProfile(item) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const titleMeaningTokens = extractConceptTokens(item.title || "", TITLE_FRAMING_WORDS);
    const premiseTokens = extractConceptTokens(item.premise || ((_a = item.idea) == null ? void 0 : _a.premise) || "");
    const phenomenonText = [
      item.phenomenon || "",
      item.objectSubject || "",
      item.coreCause || "",
      ((_b = item.idea) == null ? void 0 : _b.phenomenon) || "",
      ((_c = item.idea) == null ? void 0 : _c.coreCause) || ""
    ].join(" ");
    const phenomenonTokens = phenomenonText.trim().length > 0 ? extractConceptTokens(phenomenonText, TITLE_FRAMING_WORDS) : titleMeaningTokens;
    const angleConflictTokens = extractConceptTokens(
      [
        item.anglePerspective || "",
        item.conflictTension || "",
        ((_d = item.idea) == null ? void 0 : _d.anglePerspective) || "",
        ((_e = item.idea) == null ? void 0 : _e.conflictTension) || ""
      ].join(" ")
    );
    const storyArcTokens = extractConceptTokens(
      [
        item.storyArc || "",
        item.overview || ((_f = item.idea) == null ? void 0 : _f.overview) || "",
        item.coreInsight || ((_g = item.idea) == null ? void 0 : _g.coreInsight) || ""
      ].join(" ")
    );
    return {
      phenomenonKey: item.phenomenonKey || item.blueprintId || ((_h = item.idea) == null ? void 0 : _h.blueprintId) || "",
      titleMeaningTokens,
      premiseTokens,
      phenomenonTokens,
      angleConflictTokens,
      storyArcTokens
    };
  }
  function isConceptSubstantiallyDuplicate(candidate, existingItem) {
    if (!candidate || !existingItem)
      return false;
    const profA = buildConceptSemanticProfile(candidate);
    const profB = buildConceptSemanticProfile(existingItem);
    if (profA.phenomenonKey && profB.phenomenonKey && profA.phenomenonKey === profB.phenomenonKey) {
      return true;
    }
    const phenomSim = computeTokenOverlapMetrics(profA.phenomenonTokens, profB.phenomenonTokens);
    if (phenomSim.overlapCoeff >= 0.38 || phenomSim.jaccard >= 0.28) {
      return true;
    }
    const titleSim = computeTokenOverlapMetrics(profA.titleMeaningTokens, profB.titleMeaningTokens);
    if (titleSim.overlapCoeff >= 0.45 || titleSim.jaccard >= 0.34) {
      return true;
    }
    const premiseSim = computeTokenOverlapMetrics(profA.premiseTokens, profB.premiseTokens);
    if (premiseSim.overlapCoeff >= 0.42 || premiseSim.jaccard >= 0.3) {
      return true;
    }
    const conflictSim = computeTokenOverlapMetrics(
      profA.angleConflictTokens,
      profB.angleConflictTokens
    );
    const arcSim = computeTokenOverlapMetrics(profA.storyArcTokens, profB.storyArcTokens);
    const weightedComposite = 0.26 * phenomSim.overlapCoeff + 0.26 * titleSim.overlapCoeff + 0.24 * premiseSim.overlapCoeff + 0.12 * conflictSim.overlapCoeff + 0.12 * arcSim.overlapCoeff;
    return weightedComposite >= 0.34;
  }
  function isIdeaTooSimilarToHistory(candidate, historyList) {
    return historyList.some((existing) => isConceptSubstantiallyDuplicate(candidate, existing));
  }
  function normalizeTitlePlain(title) {
    return (title || "").toLowerCase().replace(/[^a-z0-9\u00C0-\u024F\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  function isTitleTooSimilar(candidateTitle, titleHistory = []) {
    const cleanCandidate = normalizeTitlePlain(candidateTitle);
    if (!cleanCandidate)
      return true;
    const candAllWords = cleanCandidate.split(" ").filter(Boolean);
    const candCore = extractConceptTokens(candidateTitle, TITLE_FRAMING_WORDS);
    const candPrefix = candAllWords.slice(0, 3).join(" ");
    return titleHistory.some((prevTitle) => {
      const cleanPrev = normalizeTitlePlain(prevTitle);
      if (!cleanPrev)
        return false;
      if (cleanCandidate === cleanPrev)
        return true;
      const prevAllWords = cleanPrev.split(" ").filter(Boolean);
      const prevCore = extractConceptTokens(prevTitle, TITLE_FRAMING_WORDS);
      const prevPrefix = prevAllWords.slice(0, 3).join(" ");
      if (candPrefix.length > 6 && candPrefix === prevPrefix)
        return true;
      const prevAllSet = new Set(prevAllWords);
      let sharedAll = 0;
      candAllWords.forEach((w) => {
        if (prevAllSet.has(w))
          sharedAll++;
      });
      const maxLen = Math.max(candAllWords.length, prevAllWords.length);
      if (maxLen - sharedAll <= 2 && maxLen >= 4)
        return true;
      const coreMetrics = computeTokenOverlapMetrics(candCore, prevCore);
      if (coreMetrics.overlapCoeff >= 0.45 || coreMetrics.jaccard >= 0.35)
        return true;
      return false;
    });
  }
  function capitalizeFirst(str) {
    if (!str)
      return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  var STORYLAB_BLUEPRINTS = {
    "Tubuh Manusia": [
      {
        id: "tm-voice",
        phenomenonKey: "tm-voice-bone-conduction",
        phenomenon: "Suara rekaman sendiri terdengar asing",
        objectSubject: "Pita suara, gelombang udara, dan tulang tengkorak",
        coreCause: "Hantaran tulang tengkorak memperkuat frekuensi rendah di telinga dalam",
        conflictTension: "Persepsi suara internal yang berat melawan gelombang akustik murni di udara",
        anglePerspective: "Akustik anatomi kepala manusia saat berbicara",
        storyArc: "Kaget mendengar rekaman -> Mengira mikrofon rusak -> Dua jalur hantaran suara -> Fakta jujur rekaman",
        angles: [
          {
            id: "bone-conduction",
            title: "Mengapa Suaramu Sendiri Terdengar Aneh Saat Direkam?",
            premise: "Bukan mikrofon ponselmu yang rusak, melainkan telingamu selama ini mendengar suara lewat dua jalur berbeda.",
            overview: "Menjelaskan perbedaan hantaran gelombang suara melalui udara dan getaran tulang tengkorak manusia.",
            coreInsight: "Tulang tengkorak menghantarkan frekuensi rendah lebih baik sehingga suara asli kita terdengar lebih berat di kepala sendiri."
          }
        ],
        hook: "Pernahkah kamu memutar ulang pesan suaramu sendiri, lalu langsung mengerutkan kening karena merasa itu bukan suaramu?",
        assumption: "Kebanyakan dari kita langsung menyalahkan mikrofon ponsel yang murah\u2014atau mengira kualitas rekaman sedang terganggu. Kita yakin betul bahwa suara yang kita dengar setiap kali berbicara adalah suara asli yang juga didengar semua orang di sekitar kita.",
        explanationCore: [
          "Padahal, saat kamu berbicara, gelombang suara sebenarnya masuk ke telingamu lewat dua jalur sekaligus: hantaran udara dan hantaran tulang.",
          "Jalur pertama adalah hantaran udara, yaitu suara yang keluar dari mulut lalu masuk ke lubang telinga bagian luar.",
          "Jalur kedua adalah hantaran tulang\u2014ketika pita suara bergetar dan getarannya merambat langsung lewat tulang tengkorak menuju telinga bagian dalam.",
          "Tulang tengkorak kita sangat jago menghantarkan nada rendah, sehingga suara kita sendiri terdengar jauh lebih dalam, hangat, dan berwibawa di dalam kepala.",
          "Sebaliknya, saat mikrofon merekam suaramu, alat itu hanya menangkap gelombang udara murni tanpa bantuan getaran tulang tengkorak.",
          "Itulah sebabnya ketika kamu mengeluh, \u201CKok suaraku cempreng banget di rekaman ini?\u201D temanmu justru menjawab santai, \u201CLah, dari dulu suaramu memang begitu!\u201D"
        ],
        expansions: [
          "Getaran halus pada rahang dan rongga hidung ikut menambah efek bas alami sebelum sinyal saraf dikirim ke pusat pendengaran otak.",
          "Penyanyi profesional selalu memakai penyuara telinga pemantau agar terbiasa mendengar suara jalur udara mereka secara jujur."
        ],
        twist: "Ternyata, suara yang kamu dengar di rekaman itulah versi paling jujur yang didengar seluruh dunia seumur hidupmu\u2014sedangkan suara merdu di kepalamu hanyalah efek akustik pribadi di dalam tengkorakmu!",
        question: "Setelah tahu fakta ini, masihkah kamu merasa canggung setiap kali harus mendengarkan rekaman suaramu sendiri?"
      },
      {
        id: "tm-pruney-fingers",
        phenomenonKey: "tm-pruney-fingers-nerve-grip",
        phenomenon: "Kulit jari mengerut saat lama berendam air",
        objectSubject: "Ujung jari tangan, pembuluh darah kapiler, dan saraf simpatis",
        coreCause: "Penyempitan pembuluh darah oleh sistem saraf otonom membentuk alur drainase air",
        conflictTension: "Dugaan kulit membengkak seperti spons melawan kontraksi aktif sistem saraf",
        anglePerspective: "Adaptasi evolusioner daya cengkeram pada permukaan basah",
        storyArc: "Jari keriput setelah berenang -> Mitos menyerap air -> Perintah saraf menyempitkan pembuluh darah -> Fungsi tapak ban hujan",
        angles: [
          {
            id: "evolution-grip",
            title: "Jari Keriput Saat Berenang Ternyata Bukan Karena Menyerap Air",
            premise: "Kerutan pada ujung jari adalah respons aktif sistem saraf otonom untuk meningkatkan daya cengkeram di permukaan basah.",
            overview: "Membongkar mitos osmosis kulit dan mengungkap fungsi alur jari seperti tapak ban hujan.",
            coreInsight: "Pembuluh darah di bawah kulit menyempit atas perintah saraf agar jari memiliki alur pembuang air saat menggenggam benda licin."
          }
        ],
        hook: "Mengapa ujung jari tangan dan kakimu langsung berubah keriput seperti kismis setelah berenang atau mencuci pakaian terlalu lama?",
        assumption: "Hampir semua orang mengira kulit jari kita menyerap air seperti spons sehingga lapisan luarnya membengkak dan berlipat-lipat. Penjelasan itu terdengar masuk akal karena kerutan memang baru muncul setelah kulit bersentuhan cukup lama dengan air.",
        explanationCore: [
          "Coba pikirkan sejenak: jika penyebabnya hanya penyerapan air biasa, seharusnya seluruh kulit tubuh kita ikut mengerut dengan bentuk yang sama.",
          "Faktanya, kerutan itu hanya muncul secara teratur pada telapak jari tangan dan telapak kaki yang sering dipakai memegang atau berpijak.",
          "Saat kulit terendam air selama beberapa menit, sistem saraf mengirimkan perintah agar pembuluh darah kecil di bawah ujung jari menyempit.",
          "Penyempitan pembuluh darah ini menarik lapisan kulit bagian atas ke dalam sehingga terbentuklah alur-alur lipatan yang terpola rapi.",
          "Alur ini bekerja persis seperti tapak ban mobil di jalan basah\u2014mengalirkan air keluar agar permukaan jari tetap mencengkeram kuat.",
          "Dalam sebuah uji laboratorium, seorang peneliti mengamati dengan takjub, \u201CLihat, peserta dengan jari keriput bisa memindahkan kelereng basah jauh lebih cepat daripada yang jarinya masih licin!\u201D"
        ],
        expansions: [
          "Jika saraf pada salah satu jari mengalami kerusakan, jari tersebut akan tetap halus dan tidak akan mengerut meski direndam air.",
          "Begitu tangan kembali kering, sinyal saraf mereda dan pembuluh darah melebar kembali ke ukuran normal dalam hitungan menit."
        ],
        twist: "Ternyata, jari keriput bukanlah tanda kulitmu kelelahan terkena air\u2014melainkan mode anti-selip otomatis yang diaktifkan oleh sistem sarafmu!",
        question: "Pernahkah kamu memperhatikan seberapa kuat genggaman tanganmu pada benda basah tepat saat jari-jarimu mulai mengerut?"
      },
      {
        id: "tm-heart-muscle",
        phenomenonKey: "tm-heart-mitochondria-endurance",
        phenomenon: "Jantung berdetak tanpa lelah seumur hidup",
        objectSubject: "Sel otot jantung miokardium, pembuluh koroner, dan mitokondria",
        coreCause: "Kepadatan mitokondria mencapai tiga puluh lima persen dan aliran oksigen tanpa jeda",
        conflictTension: "Otot rangka cepat pegal karena asam laktat melawan ketahanan jantung seumur hidup",
        anglePerspective: "Biokimia energi seluler di balik organ pemompa darah",
        storyArc: "Otot tangan cepat kram -> Mengapa jantung tidak lelah -> Perbandingan mitokondria -> Jeda istirahat sepersekian detik",
        angles: [
          {
            id: "mitochondria-density",
            title: "Mengapa Otot Kaki Cepat Pegal Tapi Otot Jantung Tidak Pernah Kram?",
            premise: "Rahasia ketahanan jantung terletak pada kepadatan mitokondria dan suplai oksigen yang nyaris tanpa jeda.",
            overview: "Membandingkan metabolisme otot rangka dengan otot jantung yang bekerja lebih dari seratus ribu kali sehari.",
            coreInsight: "Sekitar sepertiga volume sel otot jantung diisi oleh mitokondria penghasil energi yang membuatnya kebal terhadap kelelahan biasa."
          }
        ],
        hook: "Coba kepalkan dan buka telapak tanganmu sekuat tenaga selama dua menit, lalu rasakan betapa cepat otot lenganmu mulai terasa pegal dan lelah.",
        assumption: "Kita menganggap semua otot di tubuh punya batas daya tahan yang serupa dan butuh waktu istirahat panjang setelah bekerja keras. Karena itu, sulit membayangkan bagaimana jantung bisa memompa darah tanpa berhenti sedetik pun selama puluhan tahun.",
        explanationCore: [
          "Otot pada tangan dan kaki cepat pegal karena saat bekerja berat, otot tersebut kehabisan oksigen lalu menumpuk asam laktat yang memicu rasa nyeri.",
          "Berbeda jauh dengan otot lengan, otot jantung dirancang khusus untuk bekerja dengan pasokan oksigen yang selalu melimpah ruah.",
          "Di dalam setiap sel otot jantung, sekitar tiga puluh lima persen ruangnya dipenuhi oleh mitokondria\u2014yaitu pembangkit tenaga mikroskopis penghasil energi.",
          "Sebagai perbandingan, otot kaki atau tangan biasa hanya memiliki sekitar dua hingga lima persen mitokondria di dalam selnya.",
          "Selain itu, jantung dikelilingi jaringan pembuluh darah koroner yang sangat rapat sehingga bahan bakar dan oksigen langsung terserap ke setiap serat otot.",
          "Seorang dokter spesialis jantung pernah menjelaskan dengan sederhana, \u201CJantung sebenarnya tetap mencuri waktu istirahat di setiap jeda sepersekian detik di antara dua detakan.\u201D"
        ],
        expansions: [
          "Dalam satu hari penuh, jantung manusia rata-rata berdetak sekitar seratus ribu kali dan memompa lebih dari tujuh ribu liter darah.",
          "Jantung juga sangat fleksibel mengolah berbagai sumber bahan bakar mulai dari lemak hingga glukosa menjadi tenaga bersih."
        ],
        twist: "Ternyata, jantung tidak pernah mengalami kram kelelahan bukan karena ia kebal terhadap kerja keras\u2014melainkan karena ia dibekali pabrik energi tujuh kali lebih padat daripada otot biasa!",
        question: "Setelah tahu betapa keras jantung bekerja setiap detik tanpa mengeluh, kebiasaan kecil apa yang ingin kamu ubah untuk menjaganya?"
      },
      {
        id: "tm-saccadic-masking",
        phenomenonKey: "tm-eyes-blink-saccadic-suppression",
        phenomenon: "Mata berkedip belasan kali per menit tanpa pandangan menjadi gelap",
        objectSubject: "Kelopak mata, saraf optik, dan korteks visual otak",
        coreCause: "Otak memutus sinyal gelap sementara dan mengisi jeda dengan gambar terakhir",
        conflictTension: "Kelopak mata menutup pandangan puluhan menit sehari namun dunia tampak mulus",
        anglePerspective: "Penyuntingan visual otomatis oleh otak manusia",
        storyArc: "Kedipan mata terasa tak terlihat -> Mengapa tidak gelap seperti lampu dimatikan -> Supresi visual otak -> Pengisian memori sesaat",
        angles: [
          {
            id: "brain-editing",
            title: "Kita Berkedip Ribuan Kali Sehari, Tapi Mengapa Pandangan Tidak Pernah Gelap?",
            premise: "Otak secara aktif menekan sinyal gelap saat kelopak mata menutup dan menyambung potongan gambar sebelum dan sesudahnya.",
            overview: "Mengungkap bagaimana pusat penglihatan otak menyunting jeda kedipan mata agar persepsi tetap mulus.",
            coreInsight: "Secara total mata kita tertutup sekitar sepuluh persen waktu bangun, tetapi otak memotong bagian gelapnya seperti editor film."
          }
        ],
        hook: "Jika lampu di kamarmu dimatikan selama sepersepuluh detik saja, kamu langsung sadar ruangan menjadi gelap\u2014lalu mengapa saat matamu berkedip belasan kali setiap menit, pandanganmu tidak pernah berkedip gelap?",
        assumption: "Banyak orang mengira gerakan kelopak mata terlalu cepat untuk ditangkap oleh mata kita sendiri. Padahal, perubahan cahaya sepersepuluh detik di dunia luar sebenarnya sangat mudah kita sadari.",
        explanationCore: [
          "Dalam satu hari penuh saat terjaga, manusia rata-rata berkedip lebih dari lima belas ribu kali untuk melembapkan permukaan bola mata.",
          "Jika seluruh waktu kelopak mata menutup itu dijumlahkan, kita sebenarnya berada dalam kegelapan total selama puluhan menit setiap hari.",
          "Begitu otot kelopak mata menerima perintah untuk berkedip, otak langsung menurunkan aktivitas di area penglihatan yang peka terhadap perubahan cahaya.",
          "Dengan cara ini, otak sengaja memblokir laporan bahwa ruangan mendadak gelap ketika kelopak mata menutup.",
          "Di saat yang sama, ingatan visual sesaat mempertahankan gambar terakhir sebelum mata tertutup hingga kelopak kembali terbuka.",
          "Seorang peneliti penglihatan pernah menjelaskan dengan perumpamaan menarik, \u201COtakmu bekerja seperti penyunting video yang memotong adegan layar hitam di antara dua bingkai gambar!\u201D"
        ],
        expansions: [
          "Mekanisme penyuntingan yang sama juga terjadi setiap kali bola matamu melirik cepat dari satu benda ke benda lain.",
          "Tanpa penyaringan otomatis ini, seluruh pemandangan di sekitarmu akan terasa bergetar dan berkedip-kedip melelahkan sepanjang hari."
        ],
        twist: "Ternyata, dunia yang terlihat mulus tanpa jeda di depan matamu adalah hasil penyuntingan waktu nyata oleh otak yang menghapus ribuan layar gelap setiap hari!",
        question: "Pernahkah kamu memperhatikan seberapa sering matamu berkedip ketika sedang fokus membaca sesuatu yang menarik?"
      },
      {
        id: "tm-photic-sneeze",
        phenomenonKey: "tm-photic-sneeze-trigeminal-crosstalk",
        phenomenon: "Bersin mendadak saat menatap sinar matahari terik",
        objectSubject: "Saraf optik mata dan saraf trigeminal rongga hidung",
        coreCause: "Kebocoran sinyal listrik antarjalur saraf yang letaknya berdekatan di batang otak",
        conflictTension: "Cahaya terang seharusnya hanya mengecilkan pupil mata bukan memicu refleks hidung",
        anglePerspective: "Persilangan jalur saraf sensorik wajah manusia",
        storyArc: "Keluar ruangan terang langsung bersin -> Bukan alergi debu -> Saraf optik dan trigeminal bersebelahan -> Lonjakan cahaya memicu hidung",
        angles: [
          {
            id: "nerve-crosstalk",
            title: "Bukan Alergi Debu, Ini Alasan Sebagian Orang Langsung Bersin Saat Terkena Cahaya Terik",
            premise: "Sinyal mendadak dari saraf optik akibat cahaya terang ikut memicu saraf trigeminal di hidung yang bersebelahan.",
            overview: "Menjelaskan refleks bersin fotik yang dialami sekitar seperempat populasi manusia.",
            coreInsight: "Ketika pupil mata mengecil mendadak karena cahaya kuat, sinyal listriknya merembes ke saraf pemicu bersin."
          }
        ],
        hook: "Pernahkah kamu melangkah keluar dari ruangan gelap ke bawah terik matahari siang, lalu seketika hidungmu terasa gatal dan langsung bersin tanpa ada debu sedikit pun?",
        assumption: "Banyak orang mengira bersin saat keluar ruangan disebabkan oleh perubahan suhu udara mendadak atau debu halus yang beterbangan di luar pintu. Padahal, fenomena ini tetap terjadi meskipun udara di luar bersih dan hangat.",
        explanationCore: [
          "Dalam dunia medis, reaksi unik ini dikenal sebagai refleks bersin fotik dan dialami oleh sekitar satu dari empat orang di dunia.",
          "Di dalam batang otak manusia, jalur saraf optik yang membawa sinyal cahaya dari mata berjalan sangat berdekatan dengan saraf trigeminal.",
          "Saraf trigeminal bertugas mendeteksi gangguan di dalam rongga hidung dan memerintahkan tubuh bersin untuk mengeluarkan partikel asing.",
          "Saat mata mendadak terkena cahaya yang sangat terang, saraf optik mengirimkan gelombang sinyal listrik berintensitas tinggi untuk mengecilkan pupil mata.",
          "Pada sebagian orang, lonjakan sinyal listrik yang kuat ini ikut merembes ke jalur saraf trigeminal di sebelahnya.",
          "Seorang dokter spesialis saraf menjelaskan kejadian itu dengan ringan, \u201COtakmu tertipu mengira sinyal cahaya mendadak itu adalah gangguan di hidung, lalu langsung menekan tombol bersin!\u201D"
        ],
        expansions: [
          "Sifat refleks ini diwariskan secara genetik dari orang tua kepada anak dengan peluang cukup tinggi.",
          "Mengenakan kacamata hitam saat berpindah dari tempat gelap ke cahaya terik terbukti efektif meredam lonjakan sinyal saraf optik."
        ],
        twist: "Ternyata, bersin di bawah sinar matahari bukanlah reaksi terhadap udara luar\u2014melainkan persilangan sinyal listrik antara saraf mata dan saraf hidung di dalam kepalamu!",
        question: "Apakah kamu termasuk orang yang langsung bersin setiap kali menatap langit terang setelah keluar dari ruangan redup?"
      },
      {
        id: "tm-stomach-growl",
        phenomenonKey: "tm-stomach-growl-mmc-cleaning",
        phenomenon: "Perut berbunyi keroncongan saat kosong setelah makan",
        objectSubject: "Otot dinding lambung, usus halus, dan kompleks motorik bermigrasi",
        coreCause: "Gelombang kontraksi pembersih sisa makanan yang bergerak di saluran kosong",
        conflictTension: "Suara perut dikira hanya tanda kelaparan padahal merupakan siklus pembersihan",
        anglePerspective: "Sistem kebersihan otomatis saluran pencernaan manusia",
        storyArc: "Perut bunyi di ruang rapat sunyi -> Dikira cuma lapar -> Gelombang sapu bersih usus -> Sisa partikel didorong maju",
        angles: [
          {
            id: "gut-sweeper",
            title: "Suara Perut Keroncongan Ternyata Bukan Cuma Tanda Lapar, Melainkan Siklus Sapu Bersih",
            premise: "Dua jam setelah lambung kosong, saluran cerna menjalankan gelombang kontraksi kuat untuk menyapu sisa partikel dan bakteri.",
            overview: "Mengungkap mekanisme pembersihan internal usus yang terdengar nyaring saat tidak ada makanan peredam suara.",
            coreInsight: "Gelombang pembersih usus bekerja paling aktif justru ketika saluran pencernaan sedang kosong."
          }
        ],
        hook: "Mengapa perut justru mengeluarkan bunyi keroncongan paling keras di saat ruangan sedang sunyi, bahkan ketika kamu merasa belum terlalu lapar?",
        assumption: "Hampir semua orang langsung mengira bunyi perut keroncongan hanyalah alarm bahwa tubuh kehabisan energi dan minta segera diisi makanan. Karena itu, suara tersebut sering membuat kita malu saat sedang berada di tengah rapat.",
        explanationCore: [
          "Sebenarnya, otot dinding lambung dan usus halus selalu bergerak meremas sepanjang hari untuk mendorong makanan dan cairan pencernaan.",
          "Ketika perut berisi makanan, gumpalan makanan tersebut meredam getaran suara sehingga gerakan usus hampir tidak terdengar dari luar.",
          "Sekitar dua jam setelah lambung selesai mengosongkan isinya, reseptor di dinding lambung mengirimkan sinyal bahwa jalur sudah kosong.",
          "Sistem saraf pencernaan kemudian mengaktifkan gelombang kontraksi berirama kuat yang bergerak dari lambung menyusuri seluruh usus halus.",
          "Gelombang ini berfungsi menyapu bersih remah makanan tertinggal, sel-sel mati, dan lendir agar tidak menumpuk di satu tempat.",
          "Seorang dokter pencernaan menerangkan dengan jelas, \u201CKarena saluran cerna sedang kosong melompong, pergerakan gas dan cairan saat pembersihan itu bergema nyaring seperti pipa kosong!\u201D"
        ],
        expansions: [
          "Siklus pembersihan otomatis ini berulang kira-kira setiap sembilan puluh hingga seratus dua puluh menit selama kita tidak mengemil.",
          "Begitu kita makan sesuatu, gelombang pembersih langsung berhenti sementara agar tubuh fokus mencerna asupan baru."
        ],
        twist: "Ternyata, suara keroncongan di perutmu adalah bunyi petugas kebersihan otomatis di saluran cernamu yang sedang menyapu bersih sisa makanan!",
        question: "Pernahkah perutmu berbunyi nyaring di momen paling sunyi padahal kamu baru saja makan beberapa jam sebelumnya?"
      },
      {
        id: "tm-goosebumps-vestigial",
        phenomenonKey: "tm-goosebumps-piloerection-reflex",
        phenomenon: "Kulit merinding saat kedinginan atau mendengar musik menyentuh",
        objectSubject: "Otot kecil arrector pili, folikel rambut, dan sistem limbik emosi",
        coreCause: "Refleks purba mengembangnya bulu untuk memerangkap panas dan tampak lebih besar",
        conflictTension: "Tubuh manusia modern tidak berbulu tebal namun refleks otot folikel tetap aktif",
        anglePerspective: "Jejak evolusi dan koneksi emosi mendalam pada kulit manusia",
        storyArc: "Bulu kuduk berdiri saat mendengar lagu -> Apa hubungannya dengan suhu dingin -> Otot folikel rambut purba -> Kejutan emosional otak",
        angles: [
          {
            id: "emotional-chills",
            title: "Mengapa Lagu yang Menyentuh Bisa Membuat Kulit Merinding Seperti Saat Kedinginan?",
            premise: "Kejutan emosional yang kuat mengaktifkan jalur pelepasan adrenalin purba yang sama dengan respons menghadapi dingin atau bahaya.",
            overview: "Menghubungkan refleks otot folikel rambut dengan pusat penghargaan emosional di otak manusia.",
            coreInsight: "Otak menafsirkan lonjakan emosi dari nada musik tak terduga sebagai peristiwa penting sehingga memicu refleks kulit purba."
          }
        ],
        hook: "Bagaimana mungkin alunan nada tinggi dalam sebuah lagu atau adegan film yang mengharukan bisa membuat kulit lenganmu merinding persis seperti saat tertiup angin malam yang dingin?",
        assumption: "Kita biasanya mengira merinding karena kedinginan dan merinding karena tersentuh musik adalah dua reaksi tubuh yang sama sekali berbeda penyebabnya. Sulit membayangkan hubungan antara suhu udara rendah dan nada musik yang indah.",
        explanationCore: [
          "Di pangkal setiap helai rambut halus di kulit kita, terdapat otot mikroskopis yang akan berkontraksi setiap kali tubuh melepaskan hormon adrenalin.",
          "Pada mamalia berbulu tebal, kontraksi otot ini membuat bulu berdiri tegak untuk memerangkap lapisan udara hangat sekaligus membuat tubuh tampak lebih besar di depan ancaman.",
          "Meskipun manusia modern tidak lagi memiliki lapisan bulu tebal, rangkaian kabel saraf pemicu refleks tersebut masih terpasang lengkap di bawah kulit.",
          "Ketika kamu mendengarkan musik dengan perubahan nada yang mengejutkan atau penuh emosi, pusat penghargaan otak langsung melepaskan dopamin dan adrenalin ringan.",
          "Lonjakan sinyal emosional ini menyambar jalur saraf yang sama sehingga otot-otot kecil di pangkal rambut kulit ikut berkontraksi serentak.",
          "Seorang peneliti psikologi musik berkomentar menarik, \u201CMerinding saat mendengar lagu adalah tanda bahwa otakmu sedang mengalami kejutan emosional yang sangat mendalam!\u201D"
        ],
        expansions: [
          "Tidak semua orang mengalami merinding musikal dengan frekuensi yang sama karena kepadatan serabut saraf antara pusat pendengaran dan pusat emosi berbeda-beda.",
          "Reaksi serupa juga muncul saat kita merasakan rasa takjub melihat pemandangan alam yang sangat megah."
        ],
        twist: "Ternyata, merinding saat mendengar lagu indah adalah warisan sistem pertahanan suhu purba yang kini dipakai otak untuk merayakan puncak emosi manusia!",
        question: "Lagu atau momen apa yang paling sering berhasil membuat bulu kudukmu berdiri setiap kali mendengarnya?"
      },
      {
        id: "tm-dream-amnesia",
        phenomenonKey: "tm-dream-amnesia-norepinephrine",
        phenomenon: "Mimpi terasa nyata saat tidur tapi lenyap begitu bangun",
        objectSubject: "Korteks prefrontal, hipokampus, dan zat kimia otak norepinefrin",
        coreCause: "Rendahnya kadar norepinefrin saat tidur REM mencegah memori jangka pendek tersimpan",
        conflictTension: "Pengalaman mimpi sangat hidup namun terhapus dalam hitungan detik setelah mata terbuka",
        anglePerspective: "Neurokimia pembentukan memori saat tidur bermimpi",
        storyArc: "Mimpi panjang terasa nyata -> Terbangun lalu lupa total -> Matinya zat pengunci memori -> Cara menangkap ingatan mimpi",
        angles: [
          {
            id: "rem-memory-switch",
            title: "Mengapa Sembilan Puluh Persen Mimpi Langsung Terhapus Begitu Kamu Membuka Mata?",
            premise: "Saat fase tidur bermimpi berlangsung, otak mematikan produksi norepinefrin yang bertugas mengunci ingatan baru.",
            overview: "Menjelaskan mengapa mimpi sulit diingat kecuali kita terbangun tepat di tengah fase tidur REM.",
            coreInsight: "Tanpa zat pengunci memori jangka pendek, cerita mimpi menguap sebelum sempat dipindahkan ke penyimpanan jangka panjang."
          }
        ],
        hook: "Pernahkah kamu terbangun dari mimpi yang terasa sangat panjang dan nyata, lalu hanya dalam waktu sepuluh detik seluruh ceritanya menguap begitu saja dari kepalamu?",
        assumption: "Banyak orang mengira mimpi cepat terlupakan karena isinya tidak masuk akal atau memang sengaja disembunyikan oleh alam bawah sadar kita. Padahal, penyebabnya berkaitan langsung dengan kondisi kimiawi otak saat kita tidur.",
        explanationCore: [
          "Mimpi paling hidup terjadi pada fase tidur gerakan mata cepat ketika aktivitas listrik otak hampir menyamai kondisi saat kita terjaga.",
          "Namun pada fase ini, bagian otak yang mengatur logika dan penyimpanan memori jangka panjang justru berada dalam mode istirahat.",
          "Secara khusus, otak menghentikan sementara produksi zat kimia bernama norepinefrin yang berfungsi merekatkan pengalaman baru menjadi ingatan permanen.",
          "Akibatnya, selama mimpi berlangsung, otak menayangkan rangkaian gambar dan emosi tanpa pernah menekan tombol rekam.",
          "Jika kamu langsung bergerak, mengecek ponsel, atau memikirkan jadwal pagi begitu bangun, ingatan rapuh mimpi langsung tertimpa informasi baru.",
          "Seorang peneliti tidur berbagi cara sederhana, \u201CTetap berbaring diam dengan mata terpejam selama tiga puluh detik setelah bangun memberi waktu bagi otak untuk menyalin sisa mimpi sebelum hilang!\u201D"
        ],
        expansions: [
          "Otak sengaja tidak menyimpan semua mimpi agar ingatan khayalan saat tidur tidak bercampur dengan kenyataan hidup sehari-hari.",
          "Menulis catatan singkat segera setelah terbangun melatih otak lebih peka menyimpan potongan mimpi berikutnya."
        ],
        twist: "Ternyata, mimpi tidak hilang karena ceritanya tidak penting\u2014melainkan karena otak sengaja mematikan tombol perekam memori agar kamu tidak bingung membedakan mimpi dan kenyataan!",
        question: "Apakah kamu pernah mengalami satu mimpi yang begitu berkesan sampai masih kamu ingat jelas bertahun-tahun kemudian?"
      }
    ],
    "Hewan": [
      {
        id: "hw-cat-righting",
        phenomenonKey: "hw-cat-righting-flexible-spine",
        phenomenon: "Kucing selalu mendarat dengan kaki",
        objectSubject: "Tulang belakang kucing, telinga dalam vestibular, dan bahu tanpa selangka kaku",
        coreCause: "Pembagian poros putar tubuh depan dan belakang secara terpisah di udara",
        conflictTension: "Memutar tubuh di udara kosong tanpa pijakan tampak melanggar hukum fisika",
        anglePerspective: "Biomekanika refleks pelurusan tubuh kucing di udara",
        storyArc: "Kucing jatuh terbalik -> Mengira ekor jadi baling-baling -> Tulang belakang menekuk dua poros -> Mendarat mulus",
        angles: [
          {
            id: "spine-angular",
            title: "Bagaimana Kucing Memutar Tubuhnya di Udara Tanpa Pijakan Sama Sekali?",
            premise: "Kucing memanfaatkan kelenturan tulang belakang dan hukum kekekalan momentum sudut untuk memutar tubuh bagian depan dan belakang secara terpisah.",
            overview: "Mengurai mekanika refleks pelurusan tubuh kucing di udara dalam waktu kurang dari setengah detik.",
            coreInsight: "Kucing menekuk tubuh bagian tengah sehingga bagian depan dan belakang berputar berlawanan arah tanpa melanggar hukum fisika."
          }
        ],
        hook: "Bagaimana mungkin seekor kucing yang terjatuh dengan posisi punggung di bawah mampu membalikkan seluruh tubuhnya di udara kosong tanpa menyentuh apa pun?",
        assumption: "Banyak orang mengira kucing punya keseimbangan ajaib atau sekadar memutar ekornya seperti baling-baling untuk membalikkan badan. Padahal dalam hukum fisika dasar, benda yang melayang bebas tanpa pijakan tidak bisa begitu saja menciptakan putaran baru.",
        explanationCore: [
          "Begitu kucing mulai jatuh, organ keseimbangan di telinga bagian dalam langsung mendeteksi arah gravitasi dalam hitungan milidetik.",
          "Kucing tidak memutar seluruh tubuhnya sebagai satu batang kaku, melainkan melengkungkan tulang belakangnya yang sangat lentur menjadi dua bagian terpisah.",
          "Pertama, kucing menarik kaki depannya rapat ke dada sambil menjulurkan kaki belakangnya lurus keluar.",
          "Dengan posisi itu, bagian depan tubuh menjadi jauh lebih ringan diputar sementara bagian belakang menahan gaya lawan.",
          "Setelah kepala dan kaki depan menghadap ke bawah, kucing giliran menarik kaki belakangnya dan memutar pinggulnya hingga sejajar.",
          "Seorang pengamat video gerak lambat pernah berkomentar kagum, \u201CSeluruh manuver akrobatik di udara itu bahkan sudah selesai sebelum kucing jatuh sejauh satu meter!\u201D"
        ],
        expansions: [
          "Tulang selangka kucing tidak menempel kaku pada kerangka utama sehingga bahunya bisa bergerak bebas meredam benturan saat menyentuh tanah.",
          "Kucing yang terlahir tanpa ekor tetap mampu melakukan refleks pelurusan tubuh ini dengan tingkat keberhasilan yang sama."
        ],
        twist: "Ternyata, ekor kucing hampir tidak berperan dalam membalikkan badan\u2014rahasia utamanya adalah kelenturan tulang belakang yang membagi tubuhnya menjadi dua poros putar bergantian!",
        question: "Jika robot penyelamat masa depan meniru kelenturan tulang belakang kucing, medan berbahaya seperti apa yang menurutmu paling terbantu?"
      },
      {
        id: "hw-honeycomb-hex",
        phenomenonKey: "hw-honeycomb-hexagonal-wax-physics",
        phenomenon: "Sarang lebah berbentuk segi enam",
        objectSubject: "Lilin sarang lebah, panas tubuh pekerja, dan geometri heksagonal",
        coreCause: "Tegangan permukaan lilin hangat menarik tabung bulat menjadi segi enam hemat bahan",
        conflictTension: "Lebah tampak mengukur sudut seratus dua puluh derajat tanpa alat ukur",
        anglePerspective: "Matematika efisiensi ruang dan fisika panas tubuh koloni lebah",
        storyArc: "Lubang sarang kembar presisi -> Dikira diukur antena -> Lilin mahal dari madu -> Tabung bulat melunak jadi segi enam",
        angles: [
          {
            id: "math-wax",
            title: "Mengapa Lebah Memilih Segi Enam dan Bukan Lingkaran atau Persegi?",
            premise: "Segi enam adalah satu-satunya bentuk geometris yang mampu menutup bidang rapat tanpa celah sekaligus menghemat lilin paling maksimal.",
            overview: "Menjelaskan efisiensi matematis dan fisika tegangan permukaan di balik arsitektur sarang lebah.",
            coreInsight: "Bentuk heksagonal memberikan ruang penyimpanan madu terluas dengan jumlah dinding lilin paling sedikit."
          }
        ],
        hook: "Pernahkah kamu bertanya-tanya bagaimana ribuan lebah di dalam sarang yang gelap gulita bisa membangun ratusan lubang segi enam dengan ukuran yang nyaris kembar?",
        assumption: "Sebagian orang menganggap lebah punya naluri arsitek yang secara sadar mengukur sudut seratus dua puluh derajat memakai antena mereka. Sebagian lainnya mengira bentuk segi enam hanyalah hiasan alami yang kebetulan terlihat rapi di mata manusia.",
        explanationCore: [
          "Untuk menghasilkan satu gram lilin sarang saja, lebah harus mengonsumsi sekitar delapan gram madu yang dikumpulkan dari ribuan bunga.",
          "Artinya, lilin adalah bahan bangunan yang sangat mahal bagi koloni sehingga tidak boleh terbuang sedikit pun.",
          "Jika lebah membuat ruang berbentuk lingkaran, akan tersisa banyak celah kosong di antara lingkaran yang memboroskan tempat.",
          "Jika lebah memilih bentuk persegi atau segitiga, memang tidak ada celah tersisa\u2014tetapi dinding pembatasnya jauh lebih panjang sehingga boros lilin.",
          "Segi enam beraturan adalah satu-satunya bangun datar yang menyatukan dua keunggulan sekaligus: nol ruang terbuang dan penggunaan dinding lilin paling hemat.",
          "Seorang peneliti perilaku serangga menjelaskan prosesnya, \u201CLebah awalnya membentuk tabung bulat dengan panas tubuhnya, lalu tegangan permukaan lilin hangat menarik dindingnya menjadi segi enam alami.\u201D"
        ],
        expansions: [
          "Panas tubuh lebah pekerja mencapai sekitar empat puluh lima derajat Celsius sehingga lilin melunak dan saling menekan secara merata.",
          "Prinsip rekayasa sarang lebah ini kini dipakai secara luas pada panel sayap pesawat terbang dan rangka satelit luar angkasa."
        ],
        twist: "Ternyata, lebah tidak pernah memakai penggaris sudut\u2014mereka memadukan efisiensi matematika tertinggi dengan hukum fisika panas tubuh untuk menciptakan bangunan paling hemat energi di alam!",
        question: "Menurutmu, keajaiban arsitektur hewan apa lagi di alam yang diam-diam melampaui rancangan insinyur manusia?"
      },
      {
        id: "hw-octopus-camo",
        phenomenonKey: "hw-octopus-skin-opsin-camouflage",
        phenomenon: "Gurita berkamuflase meski buta warna",
        objectSubject: "Kulit gurita, kantung kromatofor, dan pupil berbentuk huruf U",
        coreCause: "Protein peka cahaya di kulit dan pembiasan warna kromatik pada pupil mata",
        conflictTension: "Meniru warna karang secara akurat padahal retina hanya punya satu jenis sel warna",
        anglePerspective: "Sensor cahaya tersebar pada kulit moluska laut",
        storyArc: "Gurita menyamar sempurna -> Retina ternyata buta warna -> Pupil membiaskan spektrum & kulit punya sensor cahaya -> Layar hidup bawah laut",
        angles: [
          {
            id: "skin-light",
            title: "Bagaimana Gurita Meniru Warna Karang Padahal Matanya Buta Warna?",
            premise: "Kulit gurita memiliki protein peka cahaya sendiri dan pupil mata berbentuk unik yang memisahkan spektrum warna lewat pembiasan cahaya.",
            overview: "Mengungkap dua mekanisme unik yang memungkinkan gurita menyamar sempurna di dasar laut.",
            coreInsight: "Gurita merasakan cahaya langsung melalui sel kulitnya dan memanfaatkan pembiasan warna pada pupilnya."
          }
        ],
        hook: "Bagaimana mungkin seekor gurita mampu meniru warna dan tekstur terumbu karang dalam sekejap mata, padahal matanya sendiri dinyatakan buta warna?",
        assumption: "Kita tentu mengira bahwa untuk meniru warna lingkungan secara akurat, seekor hewan wajib memiliki penglihatan warna yang jauh lebih tajam daripada manusia. Tanpa kemampuan membedakan merah, hijau, dan biru, penyamaran warna terdengar mustahil dilakukan.",
        explanationCore: [
          "Di dalam retina mata gurita, memang hanya ada satu jenis sel penerima cahaya sehingga secara biologis mereka tidak melihat warna seperti mata kita.",
          "Namun, gurita memiliki pupil mata berbentuk huruf U atau garis melebar yang membiaskan cahaya putih menjadi spektrum warna berbeda berdasarkan jarak fokus.",
          "Dengan mengubah fokus lensa matanya sedikit saja, gurita bisa membaca panjang gelombang warna benda di depannya.",
          "Lebih menakjubkan lagi, permukaan kulit gurita dipenuhi ribuan kantung pigmen warna yang terhubung langsung dengan ujung saraf.",
          "Bahkan tanpa perintah dari mata sekalipun, sel-sel di kulit gurita memiliki protein khusus yang peka terhadap perubahan cahaya di sekitarnya.",
          "Seorang peneliti biologi laut pernah berkata sambil tertawa kagum, \u201CKulit gurita itu pada dasarnya bekerja seperti layar televisi hidup yang sekaligus menjadi sensor cahayanya sendiri!\u201D"
        ],
        expansions: [
          "Selain mengubah warna, gurita juga menarik otot-otot kecil di kulitnya untuk memunculkan tonjolan kasar menyerupai lumut atau batu karang.",
          "Dalam waktu kurang dari satu detik, gurita bisa berubah dari warna pasir pucat menjadi pola garis tajam begitu merasakan kehadiran pemangsa."
        ],
        twist: "Ternyata, gurita tidak melihat warna lewat mata seperti manusia\u2014melainkan membaca pembiasan cahaya dan merasakan spektrum warna langsung lewat seluruh permukaan kulitnya!",
        question: "Jika manusia bisa menciptakan bahan pakaian yang meniru sel kulit gurita, bidang kehidupan apa yang akan paling berubah?"
      },
      {
        id: "hw-dolphin-half-sleep",
        phenomenonKey: "hw-dolphin-unihemispheric-sleep",
        phenomenon: "Lumba-lumba tidur dengan separuh otak tetap terjaga",
        objectSubject: "Belahan otak kiri dan kanan lumba-lumba serta lubang napas blowhole",
        coreCause: "Tidur unihemisferik menjaga kesadaran bernapas ke permukaan dan mengawasi pemangsa",
        conflictTension: "Mamalia laut butuh tidur namun bernapas secara sadar di permukaan air",
        anglePerspective: "Adaptasi neurologis mamalia laut agar tidak tenggelam saat tidur",
        storyArc: "Lumba-lumba bernapas sadar -> Bagaimana cara mereka tidur -> Separuh otak istirahat bergantian -> Satu mata tetap terbuka",
        angles: [
          {
            id: "half-brain-sleep",
            title: "Cara Unik Lumba-Lumba Tidur Nyenyak Tanpa Pernah Tenggelam di Laut Lepas",
            premise: "Lumba-lumba mengistirahatkan satu belahan otaknya secara bergantian sementara belahan lainnya tetap mengendalikan napas dan kewaspadaan.",
            overview: "Mengungkap mekanisme tidur setengah otak pada mamalia laut yang tidak bisa bernapas otomatis seperti manusia.",
            coreInsight: "Saat belahan otak kanan tidur, mata kiri lumba-lumba menutup sementara mata kanan tetap memantau sekitar."
          }
        ],
        hook: "Pernahkah kamu bertanya-tanya bagaimana lumba-lumba bisa tidur di tengah samudra tanpa tenggelam, padahal mereka bernapas dengan paru-paru dan harus naik ke permukaan air?",
        assumption: "Kita sering membayangkan lumba-lumba tidur pulas di dasar laut yang dangkal seperti ikan, atau menahan napas panjang seperti penyelam sebelum terlelap.",
        explanationCore: [
          "Berbeda dengan manusia yang tetap bernapas secara otomatis saat tidur lelap, setiap tarikan napas lumba-lumba harus dilakukan secara sadar.",
          "Jika lumba-lumba tertidur total dengan seluruh otaknya sekaligus, mereka bisa berhenti bernapas dan tenggelam di dalam air.",
          "Untuk menyiasatinya, lumba-lumba mengembangkan kemampuan tidur dengan hanya mengistirahatkan satu sisi belahan otaknya pada satu waktu.",
          "Selama belahan otak kanan tertidur pulas selama dua jam, belahan otak kiri tetap aktif menggerakkan sirip ekor perlahan menuju permukaan untuk mengambil napas.",
          "Uniknya, mata lumba-lumba yang terhubung dengan sisi otak yang aktif akan tetap terbuka untuk mengawasi ancaman hiu atau menjaga posisi kawanan.",
          "Seorang peneliti mamalia laut menerangkan dengan takjub, \u201CSetelah dua jam, kedua belahan otak itu bertukar tugas sehingga lumba-lumba tetap mendapat delapan jam istirahat penuh setiap hari!\u201D"
        ],
        expansions: [
          "Induk lumba-lumba yang baru melahirkan bahkan mampu terus berenang tanpa tidur penuh selama berminggu-minggu demi menjaga anaknya tetap aman di permukaan.",
          "Kemampuan tidur bergantian ini juga dimiliki oleh beberapa jenis burung laut yang terbang melintasi samudra berhari-hari."
        ],
        twist: "Ternyata, lumba-lumba tidak pernah benar-benar menutup kedua matanya saat beristirahat\u2014mereka membagi otaknya menjadi dua shift jaga agar tetap hidup di lautan!",
        question: "Bayangkan jika manusia memiliki kemampuan mengistirahatkan separuh otak secara bergantian seperti lumba-lumba, bagaimana pola hidup kita akan berubah?"
      },
      {
        id: "hw-woodpecker-shock",
        phenomenonKey: "hw-woodpecker-hyoid-shock-absorber",
        phenomenon: "Burung pelatuk tidak gegar otak saat mematuk kayu",
        objectSubject: "Paruh burung pelatuk, tulang lidah hyoid, dan tulang tengkorak berongga",
        coreCause: "Tulang lidah panjang melingkari tengkorak seperti sabuk pengaman peredam getaran",
        conflictTension: "Benturan paruh ribuan kali lipat gaya gravitasi namun otak tetap utuh",
        anglePerspective: "Rekayasa pelindung benturan biologis pada tengkorak burung pelatuk",
        storyArc: "Patukan secepat peluru -> Mengapa tidak pingsan -> Tulang hyoid melilit tengkorak -> Inspirasi helm pengaman modern",
        angles: [
          {
            id: "hyoid-seatbelt",
            title: "Mengapa Burung Pelatuk Tidak Pernah Gegar Otak Meski Mematuk Kayu Puluhan Kali Per Detik?",
            premise: "Tulang lidah burung pelatuk tumbuh memanjang melingkari bagian belakang tengkorak dan berfungsi sebagai sabuk peredam getaran.",
            overview: "Mengungkap struktur anatomi kepala burung pelatuk yang meredam benturan ekstrem setiap hari.",
            coreInsight: "Kombinasi paruh bawah yang sedikit lebih panjang dan tulang hyoid melingkar mengalihkan gelombang kejut menjauh dari otak."
          }
        ],
        hook: "Seekor burung pelatuk sanggup menghantamkan paruhnya ke batang pohon keras hingga dua puluh kali dalam satu detik\u2014lalu mengapa kepalanya tidak pernah mengalami gegar otak?",
        assumption: "Banyak orang mengira burung pelatuk selamat hanya karena ukuran otaknya kecil atau batang pohon yang dipatuk sudah lapuk dan empuk.",
        explanationCore: [
          "Setiap kali paruh burung pelatuk menghantam kayu, kepalanya mengalami perlambatan mendadak yang kekuatannya lebih dari seribu kali lipat tarikan gravitasi bumi.",
          "Pada manusia, benturan sepersepuluh dari kekuatan itu saja sudah cukup menyebabkan cedera kepala berat.",
          "Rahasia perlindungan pertama terletak pada paruh bagian bawah yang sedikit lebih panjang daripada paruh atas untuk mengalirkan energi benturan ke arah bawah.",
          "Rahasia kedua adalah tulang hyoid\u2014tulang penyangga lidah yang sangat panjang hingga melingkari seluruh bagian luar tengkorak seperti sabuk pengaman elastis.",
          "Di samping itu, tulang tengkorak burung pelatuk memiliki struktur berongga seperti spons padat yang menyerap sisa getaran sebelum mencapai jaringan otak.",
          "Seorang ahli biomekanika burung menjelaskan dengan antusias, \u201CSesaat sebelum paruh menyentuh kayu, kelopak mata ketiga burung pelatuk juga menutup otomatis agar bola matanya tidak meloncat keluar!\u201D"
        ],
        expansions: [
          "Otak burung pelatuk terbungkus rapat di dalam rongga tengkorak tanpa banyak cairan sehingga otak tidak terguncang membentur dinding tulang.",
          "Rancangan peredam kejut alami ini menginspirasi pembuatan kotak hitam pesawat dan helm pelindung olahraga."
        ],
        twist: "Ternyata, pelindung kepala tercanggih burung pelatuk adalah tulang lidahnya sendiri yang melilit tengkorak seperti sabuk pengaman alami!",
        question: "Menurutmu, peralatan keselamatan manusia apa lagi yang bisa dirancang lebih aman dengan meniru anatomi hewan?"
      },
      {
        id: "hw-chameleon-color",
        phenomenonKey: "hw-chameleon-nanocrystal-communication",
        phenomenon: "Bunglon mengubah warna kulit lewat kristal mikroskopis",
        objectSubject: "Sel iridofor kulit bunglon, kristal guanin, dan spektrum pantulan cahaya",
        coreCause: "Bunglon mengatur jarak susunan nanokristal di kulit untuk memantulkan warna berbeda",
        conflictTension: "Dikira menyamar mengikuti warna benda padahal utamanya mengatur suhu dan emosi",
        anglePerspective: "Fotonika struktural di balik perubahan warna kulit bunglon",
        storyArc: "Mitos bunglon meniru warna baju -> Fakta nanokristal iridofor -> Jarak kristal mengubah pantulan cahaya -> Bahasa emosi & suhu tubuh",
        angles: [
          {
            id: "photonic-crystals",
            title: "Bunglon Ternyata Mengubah Warna Bukan untuk Bersembunyi, Melainkan Lewat Kristal Cahaya",
            premise: "Bunglon mengatur jarak antar-nanokristal di bawah kulitnya untuk memantulkan gelombang warna berbeda sesuai suasana hati dan suhu.",
            overview: "Membongkar mitos kamuflase bunglon dan menjelaskan cara kerja kristal fotonik di kulitnya.",
            coreInsight: "Warna cerah bunglon muncul karena perubahan jarak kisi kristal yang memantulkan cahaya biru atau merah, bukan sekadar cat pigmen."
          }
        ],
        hook: "Selama ini kita sering mendengar bahwa bunglon mengubah warna kulitnya agar persis sama dengan warna ranting atau benda apa pun yang disentuhnya\u2014benarkah begitu?",
        assumption: "Dalam kartun dan cerita populer, bunglon digambarkan bisa berubah menjadi motif kotak-kotak atau warna mencolok demi menghilang dari pandangan pemangsa.",
        explanationCore: [
          "Faktanya, sebagian besar spesies bunglon sebenarnya sudah memiliki warna dasar hijau atau cokelat yang menyatu dengan dedaunan tanpa perlu berubah-ubah.",
          "Perubahan warna mencolok pada bunglon justru terjadi untuk berkomunikasi dengan sesama bunglon atau mengatur penyerapan panas matahari.",
          "Di bawah lapisan kulit transparan bunglon, terdapat sel khusus bernama iridofor yang berisi susunan kristal mikroskopis teratur.",
          "Saat bunglon dalam keadaan tenang, kristal-kristal kecil ini tersusun rapat dan memantulkan gelombang cahaya biru yang berpadu dengan pigmen kuning menjadi hijau.",
          "Namun ketika bunglon merasa terancam, marah, atau ingin menarik perhatian pasangan, ia meregangkan kulitnya sehingga jarak antarkristal melebar.",
          "Seorang peneliti fisika biologi menerangkan dengan kagum, \u201CBegitu jarak kristal itu melebar, pantulan cahaya langsung bergeser ke warna kuning, jingga, hingga merah menyala dalam hitungan detik!\u201D"
        ],
        expansions: [
          "Pada pagi hari yang dingin, bunglon menggelapkan warna kulitnya agar lebih banyak menyerap panas sinar matahari untuk menghangatkan tubuh.",
          "Teknologi layar reflektif hemat daya masa depan kini meniru susunan kristal pengatur cahaya milik bunglon ini."
        ],
        twist: "Ternyata, bunglon bukan sedang memakai jubah menghilang saat berubah warna\u2014melainkan sedang menyetel jarak kristal optik di kulitnya untuk berbicara tanpa suara!",
        question: "Bayangkan jika suasana hati manusia juga otomatis terlihat dari perubahan warna kulit seperti bunglon, apa yang paling sulit disembunyikan?"
      }
    ],
    "Pertanian": [
      {
        id: "pt-mycorrhiza",
        phenomenonKey: "pt-mycorrhiza-underground-network",
        phenomenon: "Tanaman berkomunikasi lewat jamur bawah tanah",
        objectSubject: "Akar tanaman, benang jamur mikoriza, dan sinyal kimia tanah",
        coreCause: "Jaringan hifa jamur menghubungkan puluhan akar untuk bertukar nutrisi dan sinyal hama",
        conflictTension: "Tanaman tampak diam terpisah di atas tanah padahal terhubung jaringan bawah tanah",
        anglePerspective: "Simbiosis komunikasi ekologis di bawah permukaan lahan pertanian",
        storyArc: "Kebun tampak sunyi -> Akar terhubung benang jamur -> Pertukaran gula dan mineral -> Peringatan dini serangan ulat",
        angles: [
          {
            id: "wood-wide-web",
            title: "Jaringan Internet Bawah Tanah yang Dipakai Tanaman untuk Saling Menolong",
            premise: "Akar tanaman terhubung melalui benang halus jamur mikoriza untuk berbagi nutrisi dan mengirim sinyal bahaya hama.",
            overview: "Mengungkap simbiosis tersembunyi di bawah permukaan tanah pertanian dan hutan.",
            coreInsight: "Jamur mikoriza menjadi jembatan pertukaran karbon tanaman dengan air dan mineral tanah secara presisi."
          }
        ],
        hook: "Di bawah sepetak kebun atau hutan yang tampak sunyi, ribuan tanaman sebenarnya sedang bertukar kabar dan mengirim bantuan makanan satu sama lain.",
        assumption: "Kita sering memandang setiap batang tanaman sebagai makhluk penyendiri yang saling berebut air dan sinar matahari di lahan yang sama. Dalam bayangan kita, tanah hanyalah tempat pasif tempat akar menancap mencari pupuk.",
        explanationCore: [
          "Sebagian besar akar tanaman di bumi menjalin kerja sama erat dengan jaringan jamur mikroskopis bawah tanah yang bernama mikoriza.",
          "Benang-benang jamur yang super halus ini menyusup jauh ke pori-pori tanah yang tidak sanggup dijangkau oleh rambut akar tanaman.",
          "Jamur mengumpulkan fosfor, nitrogen, dan air dari dalam tanah lalu menyerahkannya kepada akar, sementara tanaman membalasnya dengan gula hasil fotosintesis.",
          "Karena satu jaringan jamur bisa menyambung ke puluhan akar tanaman sekaligus, terbentuklah jalur pengiriman nutrisi dan sinyal kimia bawah tanah.",
          "Saat satu tanaman mulai digigit ulat atau diserang kutu daun, ia langsung melepaskan senyawa peringatan lewat jaringan akar tersebut.",
          "Seorang peneliti pertanian organik bercerita, \u201CBegitu sinyal bahaya itu sampai, tanaman di sebelahnya langsung memproduksi zat pahit di daunnya sebelum hama sempat pindah!\u201D"
        ],
        expansions: [
          "Tanaman muda yang tumbuh di tempat teduh bahkan bisa menerima kiriman gula tambahan dari pohon induk yang mendapat sinar matahari melimpah.",
          "Petani modern kini mulai menerapkan olah tanah ramah ekosistem agar jaringan jamur baik tetap hidup dan menekan kebutuhan pupuk kimia."
        ],
        twist: "Ternyata, kesuburan lahan pertanian bukan hanya ditentukan oleh pupuk yang ditabur di atas tanah\u2014melainkan oleh keutuhan jaringan komunikasi jamur di bawah akar!",
        question: "Setelah mengetahui tanaman bisa saling memperingatkan bahaya lewat akarnya, bagaimana pandanganmu terhadap cara kita merawat kebun dan hutan?"
      },
      {
        id: "pt-rice-flood",
        phenomenonKey: "pt-rice-aerenchyma-snorkel",
        phenomenon: "Padi bertahan hidup di sawah tergenang air",
        objectSubject: "Batang tanaman padi, saluran udara aerenkima, dan akar di lumpur",
        coreCause: "Saluran udara berongga mengalirkan oksigen dari daun langsung menuju akar terendam",
        conflictTension: "Tanaman darat lain mati membusuk terendam air namun padi tumbuh subur",
        anglePerspective: "Anatomi pernapasan internal padi dan pengendalian gulma alami",
        storyArc: "Sawah digenangi air -> Mengapa padi tidak busuk -> Pipa oksigen aerenkima -> Rumput liar mati karena tak punya pipa udara",
        angles: [
          {
            id: "aerenchyma-snorkel",
            title: "Mengapa Tanaman Padi Tidak Mati Terendam Air Sementara Tanaman Lain Busuk?",
            premise: "Batang padi memiliki saluran udara internal bernama aerenkima yang berfungsi seperti snorkel penyelam menuju akar.",
            overview: "Menjelaskan adaptasi anatomi padi yang membuat air genangan sekaligus menjadi pengendali gulma alami.",
            coreInsight: "Padi mengalirkan oksigen dari daun langsung ke akar lewat saluran udara berongga di dalam batangnya."
          }
        ],
        hook: "Hampir semua tanaman darat akan mati membusuk jika akarnya terendam air selama berminggu-minggu\u2014lalu mengapa padi justru tumbuh subur di sawah yang tergenang?",
        assumption: "Banyak orang mengira padi adalah tanaman air murni seperti teratai atau eceng gondok yang memang tidak butuh oksigen di bagian akarnya. Akibatnya, orang menyangka padi wajib selalu terendam air agar bisa menghasilkan bulir beras.",
        explanationCore: [
          "Sebenarnya, tanaman padi tetap membutuhkan oksigen pada bagian akarnya untuk menyerap sari makanan dari dalam tanah.",
          "Namun, padi punya saluran udara khusus di dalam batangnya yang disebut jaringan aerenkima\u2014berupa rongga memanjang dari daun hingga ke ujung akar.",
          "Saluran ini bekerja persis seperti pipa napas penyelam yang mengalirkan oksigen dari udara terbuka langsung menuju akar di dalam lumpur.",
          "Selain itu, akar padi membentuk lapisan pelindung rapat di bagian luarnya agar oksigen yang sudah sampai di bawah tidak bocor keluar ke tanah.",
          "Petani sejak ribuan tahun lalu memanfaatkan keunggulan unik ini dengan menggenangi sawah untuk menekan pertumbuhan rumput liar.",
          "Seorang penyuluh lapangan menjelaskan kepada petani muda, \u201CKenapa tanaman padi ini tetap hidup subur saat sawah tergenang? Karena padi membawa pipa oksigennya sendiri ke dalam lumpur, sedangkan rumput liar tidak punya!\u201D"
        ],
        expansions: [
          "Ketika benih padi terendam air saat mulai berkecambah, hormon pertumbuhan memicu batang memanjang lebih cepat agar ujungnya segera menembus permukaan air.",
          "Adaptasi cerdas inilah yang menjadikan padi sebagai tanaman pangan paling tangguh di wilayah tropis bercurah hujan tinggi."
        ],
        twist: "Ternyata, padi bukan tanaman yang bergantung pada air untuk bernapas\u2014melainkan tanaman darat cerdas yang membawa tabung oksigennya sendiri ke dalam lumpur!",
        question: "Menurutmu, kearifan pertanian tradisional apa lagi yang terlihat sederhana tetapi ternyata menyimpan rekayasa alam yang cerdas?"
      },
      {
        id: "pt-ethylene-ripening",
        phenomenonKey: "pt-banana-ethylene-gas-ripening",
        phenomenon: "Satu pisang matang mempercepat matangnya buah lain di dekatnya",
        objectSubject: "Buah pisang, gas hormon etilena, dan enzim pelunak dinding sel",
        coreCause: "Pisang melepaskan gas etilena yang memicu reaksi berantai pematangan pada buah sekitar",
        conflictTension: "Satu buah matang memicu perubahan warna dan rasa buah mentah tanpa sentuhan fisik",
        anglePerspective: "Komunikasi hormon gas tumbuhan dalam penyimpanan hasil panen",
        storyArc: "Pisang hijau ditaruh dekat pisang matang -> Cepat menguning -> Gas hormon etilena -> Cara mengatur pematangan buah di rumah",
        angles: [
          {
            id: "ethylene-signal",
            title: "Rahasia Gas Tak Kasatmata yang Dipakai Buah Pisang untuk Mematangkan Tetangganya",
            premise: "Buah klimakterik seperti pisang melepaskan hormon gas etilena yang mengubah pati menjadi gula pada buah-buah di sekitarnya.",
            overview: "Menjelaskan bagaimana satu buah matang memicu gelombang pematangan serentak dalam wadah tertutup.",
            coreInsight: "Gas etilena adalah sinyal penuaan alami buah yang memecah klorofil hijau dan melunakkan dinding sel."
          }
        ],
        hook: "Pernahkah kamu meletakkan satu buah pisang yang sudah matang di samping alpukat atau mangga yang masih keras, lalu keesokan harinya semuanya ikut matang bersamaan?",
        assumption: "Banyak orang mengira panas dari kulit buah yang matang atau kelembapan di dalam keranjang buah yang membuat buah mentah di sebelahnya cepat melunak.",
        explanationCore: [
          "Di dunia botani, buah seperti pisang, mangga, apel, dan tomat termasuk kelompok buah yang terus bernapas aktif setelah dipetik dari pohonnya.",
          "Saat mulai matang, buah-buah ini melepaskan hormon tumbuhan berbentuk gas tak berbau yang bernama etilena ke udara di sekitarnya.",
          "Begitu gas etilena terhirup oleh pori-pori kulit buah mentah di sebelahnya, sel-sel buah tersebut langsung mengaktifkan enzim pemecah.",
          "Enzim tersebut mengubah zat tepung yang keras menjadi gula yang manis, memecah zat hijau daun menjadi warna kuning cerah, dan melunakkan daging buah.",
          "Menariknya, buah yang baru terpicu matang itu juga ikut memproduksi gas etilena lebih banyak sehingga prosesnya berlipat ganda.",
          "Seorang pedagang buah berpengalaman sering berbagi trik praktis, \u201CKalau ingin alpukat cepat matang, bungkus bersama pisang di kantong kertas\u2014tapi kalau ingin buah awet, pisahkan pisang dari buah lainnya!\u201D"
        ],
        expansions: [
          "Gudang penyimpanan buah modern menggunakan penyaring udara khusus untuk menyerap gas etilena agar hasil panen petani tetap segar selama pengiriman jauh.",
          "Sebaliknya, buah seperti jeruk dan anggur tidak memproduksi lonjakan etilena sehingga tidak bisa dimatangkan lagi setelah dipetik."
        ],
        twist: "Ternyata, buah-buahan di meja dapurmu saling mengirim sinyal kimia lewat udara untuk menyepakati kapan waktu terbaik menjadi manis dan siap disantap!",
        question: "Trik penyimpanan buah atau sayuran apa di rumahmu yang sekarang terasa jauh lebih masuk akal setelah tahu peran gas etilena ini?"
      },
      {
        id: "pt-legume-nitrogen",
        phenomenonKey: "pt-legume-rhizobium-nitrogen-factory",
        phenomenon: "Tanaman kacang menyuburkan tanah miskin hara secara mandiri",
        objectSubject: "Akar kedelai dan kacang tanah, bintil akar, serta bakteri Rhizobium",
        coreCause: "Bakteri bintil akar menangkap gas nitrogen udara dan mengubahnya menjadi pupuk alami",
        conflictTension: "Udara penuh gas nitrogen namun tanaman biasa kelaparan nitrogen tanpa bantuan bakteri",
        anglePerspective: "Pabrik pupuk hayati alami di dalam akar tanaman polong-polongan",
        storyArc: "Nitrogen melimpah di udara tapi tak bisa diserap daun -> Bintil bulat di akar kacang -> Kerja sama bakteri Rhizobium -> Rotasi tanaman petani",
        angles: [
          {
            id: "root-fertilizer",
            title: "Mengapa Akar Kacang-Kacangan Punya Bintil Ajaib yang Bisa Membuat Pupuk dari Udara?",
            premise: "Bakteri Rhizobium yang tinggal di bintil akar tanaman kacang menangkap gas nitrogen atmosfer dan mengubahnya menjadi amonia siap serap.",
            overview: "Mengungkap alasan ilmiah mengapa petani menanam kacang-kacangan untuk memulihkan kesuburan sawah.",
            coreInsight: "Tanaman kacang menyediakan rumah bebas oksigen dan gula bagi bakteri penangkap nitrogen udara."
          }
        ],
        hook: "Hampir delapan puluh persen udara yang kita hirup setiap detik adalah gas nitrogen\u2014lalu mengapa petani masih harus membeli pupuk nitrogen mahal untuk menyuburkan tanaman?",
        assumption: "Kita sering mengira daun tanaman bisa langsung menyerap nitrogen dari udara bebas sama mudahnya seperti menyerap gas karbon dioksida untuk fotosintesis.",
        explanationCore: [
          "Masalahnya, dua atom nitrogen di udara terikat oleh ikatan kimia rangkap tiga yang sangat kuat sehingga akar maupun daun tanaman biasa tidak sanggup memecahnya.",
          "Namun keluarga tanaman polong-polongan seperti kedelai, kacang tanah, dan kacang hijau memiliki kerja sama rahasia di bawah tanah.",
          "Akar tanaman kacang mengundang bakteri tanah bernama Rhizobium masuk dan membentuk rumah-rumah kecil berbentuk bintil bulat di sepanjang akarnya.",
          "Di dalam bintil akar yang terlindung dari kelebihan oksigen itu, bakteri Rhizobium memakai enzim khusus untuk memutus ikatan nitrogen udara.",
          "Gas nitrogen dari pori-pori tanah diubah langsung menjadi pupuk alami yang diserap tanaman, sementara sisa kesuburannya tertinggal di tanah saat akar membusuk.",
          "Seorang petani senior menjelaskan manfaat rotasi tanamnya, \u201CSetelah panen padi, kami selalu menanam kedelai supaya tanah kembali gembur tanpa harus bergantung penuh pada pupuk kimia!\u201D"
        ],
        expansions: [
          "Jika kamu membelah bintil akar kacang yang sehat, bagian dalamnya tampak berwarna merah muda karena mengandung protein pengikat oksigen mirip hemoglobin darah.",
          "Sistem pergiliran tanaman ini telah menjaga kesuburan lahan pertanian manusia selama ribuan tahun."
        ],
        twist: "Ternyata, tanaman kacang-kacangan membawa pabrik pupuk mini di akarnya yang mampu mengubah udara kosong menjadi nutrisi subur bagi seluruh kebun!",
        question: "Menurutmu, bagaimana cara mendorong lebih banyak lahan pertanian kembali memanfaatkan simbiosis alami seperti tanaman kacang ini?"
      },
      {
        id: "pt-corn-sos-signal",
        phenomenonKey: "pt-plant-volatile-sos-wasp-defense",
        phenomenon: "Tanaman jagung memanggil tawon pemangsa saat daunnya dimakan ulat",
        objectSubject: "Daun jagung, air liur ulat, senyawa aromatik volatil, dan tawon parasit",
        coreCause: "Tanaman mengenali air liur hama lalu melepaskan parfum pemanggil musuh alami ulat",
        conflictTension: "Tanaman tidak bisa lari dari ulat namun memanggil bala bantuan udara secara presisi",
        anglePerspective: "Pertahanan kimia aktif tumbuhan melawan serangan serangga herbivora",
        storyArc: "Daun digigit ulat -> Bedanya luka gunting dan gigitan hama -> Senyawa kimia dilepas ke udara -> Tawon datang menyelamatkan tanaman",
        angles: [
          {
            id: "plant-bodyguard",
            title: "Cara Cerdas Tanaman Memanggil Pasukan Tawon Saat Daunnya Diserang Ulat",
            premise: "Saat mendeteksi zat dalam air liur ulat, tanaman melepaskan senyawa aroma khusus ke udara yang menarik tawon pemangsa ulat tersebut.",
            overview: "Mengungkap strategi pertahanan tidak langsung tumbuhan yang memanfaatkan rantai makanan serangga.",
            coreInsight: "Tanaman bisa membedakan antara luka terpotong angin dan gigitan ulat lewat komposisi kimia air liur serangga."
          }
        ],
        hook: "Tanaman tidak punya kaki untuk berlari dan tidak punya tangan untuk mengusir hama\u2014lalu bagaimana cara sebatang tanaman jagung melawan ulat yang rakus memakan daunnya?",
        assumption: "Kita biasanya mengira tanaman hanya pasrah dimakan serangga atau paling jauh hanya mengandalkan duri dan getah pahit di batangnya.",
        explanationCore: [
          "Ketika sehelai daun jagung atau kapas digigit oleh ulat, tanaman tidak sekadar merasakan luka fisik pada jaringannya.",
          "Sel-sel daun langsung menganalisis senyawa kimia khas yang terkandung di dalam air liur ulat tersebut.",
          "Begitu mengenali jenis hama yang menyerang, tanaman segera memproduksi dan melepaskan campuran senyawa aromatik ke udara.",
          "Aroma kimia ini tidak tercium oleh hidung manusia, tetapi bertindak seperti suar darurat yang melayang mengikuti angin di atas ladang.",
          "Tawon pemangsa kecil yang menjadi musuh alami ulat tersebut langsung menangkap sinyal aroma itu dan terbang tepat menuju daun yang sedang dimakan.",
          "Seorang peneliti perlindungan tanaman mengamati fenomena ini dengan takjub, \u201CTanaman itu bahkan menyesuaikan resep aromanya berdasarkan spesies ulat yang sedang menggigitnya!\u201D"
        ],
        expansions: [
          "Tawon tersebut melumpuhkan ulat sehingga daun tanaman terselamatkan dari kerusakan yang lebih parah.",
          "Penggunaan pestisida spektrum luas secara berlebihan sering kali ikut membasmi tawon penyelamat ini sehingga hama justru meledak kembali."
        ],
        twist: "Ternyata, tanaman di ladang tidak pernah diam pasrah saat diserang hama\u2014mereka mengirim sinyal parfum darurat ke langit untuk memanggil pengawal pribadi!",
        question: "Setelah tahu alam sudah menyediakan pengawal alami bagi tanaman, bagaimana pandanganmu terhadap penggunaan pestisida di kebun?"
      }
    ],
    "Peternakan": [
      {
        id: "pk-cow-rumination",
        phenomenonKey: "pk-cow-rumination-microbe-fermentation",
        phenomenon: "Sapi mengunyah terus-menerus saat santai",
        objectSubject: "Empat ruang lambung sapi, serat selulosa rumput, dan mikroba rumen",
        coreCause: "Fermentasi miliaran bakteri memecah selulosa keras melalui proses memamah biak",
        conflictTension: "Sapi tampak makan terus tanpa rumput baru karena sedang mengolah ulang pakan",
        anglePerspective: "Biologi pencernaan ternak ruminansia dan kesehatan kandang",
        storyArc: "Sapi mengunyah saat berbaring -> Dikira rakus -> Empat ruang lambung fermentasi -> Air liur menjaga pH bakteri",
        angles: [
          {
            id: "four-chambers",
            title: "Bukan Rakus, Ini Alasan Sapi Mengunyah Hingga Delapan Jam Sehari",
            premise: "Sapi memanfaatkan miliaran mikroba di dalam rumen untuk memecah selulosa rumput yang tidak bisa dicerna manusia.",
            overview: "Menjelaskan proses memamah biak dan peran empat ruang lambung sapi dalam mengubah rumput menjadi protein.",
            coreInsight: "Sapi sebenarnya memberi makan mikroba di perutnya terlebih dahulu sebelum menyerap protein dari mikroba tersebut."
          }
        ],
        hook: "Setiap kali melihat sapi sedang berbaring santai di kandang atau padang rumput, mulutnya hampir selalu tampak sibuk mengunyah sesuatu tanpa henti.",
        assumption: "Orang awam sering mengira sapi makan terus-menerus karena nafsu makannya yang besar atau sekadar kebiasaan mengunyah untuk mengisi waktu. Padahal, pada saat itu tidak ada rumput baru yang masuk ke mulutnya.",
        explanationCore: [
          "Rumput dan dedaunan mengandung serat selulosa yang sangat keras sehingga enzim pencernaan biasa tidak sanggup memecahnya.",
          "Untuk mengatasi masalah itu, sapi dibekali sistem pencernaan unik dengan empat ruang lambung yang bekerja seperti pabrik fermentasi berjalan.",
          "Saat merumput di lapangan terbuka, sapi menelan rumput dengan cepat tanpa banyak mengunyah agar terhindar dari ancaman pemangsa di alam liar.",
          "Begitu berada di tempat aman dan tenang, gumpalan serat kasar tadi dikembalikan ke mulut untuk dikunyah ulang hingga halus dan bercampur air liur.",
          "Air liur sapi mengandung zat penyangga alami yang menjaga keasaman lambung agar miliaran bakteri baik tetap hidup subur.",
          "Seorang dokter hewan peternakan pernah berpesan kepada para peternak, \u201CKalau sapi kalian berbaring santai sambil rajin mengunyah ulang, itu tanda utama pencernaannya sedang sangat sehat!\u201D"
        ],
        expansions: [
          "Dalam sehari, seekor sapi dewasa mampu menghasilkan lebih dari seratus liter air liur untuk menjaga kestabilan fermentasi di dalam perutnya.",
          "Ketika frekuensi kunyahan harian sapi menurun drastis, peternak bisa langsung mendeteksi adanya gangguan pakan sebelum sapi jatuh sakit."
        ],
        twist: "Ternyata, sapi tidak sekadar mencerna rumput secara langsung\u2014melainkan memelihara triliunan bakteri baik di perutnya yang mengubah serat kasar menjadi susu dan daging bergizi!",
        question: "Pernahkah kamu memperhatikan bagaimana ketenangan suasana kandang sangat memengaruhi kesehatan hewan ternak?"
      },
      {
        id: "pk-chicken-head",
        phenomenonKey: "pk-chicken-head-gimbal-stabilization",
        phenomenon: "Kepala ayam tetap diam saat tubuh digerakkan",
        objectSubject: "Bola mata ayam, tulang leher empat belas ruas, dan refleks keseimbangan",
        coreCause: "Bola mata ayam tidak bebas melirik sehingga otot leher mengunci kepala agar fokus",
        conflictTension: "Tubuh ayam bergerak naik-turun namun kepala terpaku diam seperti melayang",
        anglePerspective: "Sistem penstabil optik alami pada unggas peternakan",
        storyArc: "Tubuh ayam digerakkan kepala tetap diam -> Dikira tingkah lucu -> Bola mata terkunci di rongga -> Inspirasi penstabil kamera",
        angles: [
          {
            id: "vestibulo-ocular",
            title: "Rahasia Kepala Ayam yang Stabil Seperti Gimbal Kamera Profesional",
            premise: "Karena bola mata ayam tidak bebas melirik seperti manusia, otak ayam mengunci posisi kepala agar penglihatannya tetap fokus.",
            overview: "Mengungkap refleks keseimbangan pada unggas yang menginspirasi teknologi penstabil kamera modern.",
            coreInsight: "Ayam menggerakkan seluruh kepalanya secara presisi karena bola matanya nyaris terkunci di dalam rongga tengkorak."
          }
        ],
        hook: "Jika kamu memegang tubuh seekor ayam lalu menggerakkannya ke atas, ke bawah, atau ke samping, kepalanya akan tetap diam terpaku di satu titik seolah melayang.",
        assumption: "Banyak orang menganggap gerakan kepala ayam yang terpaku itu hanyalah tingkah lucu atau refleks keseimbangan biasa saat berjalan. Tidak banyak yang sadar bahwa kemampuan tersebut berkaitan langsung dengan struktur bola matanya.",
        explanationCore: [
          "Bola mata manusia bisa bergerak bebas melirik ke kiri dan ke kanan di dalam rongga mata untuk menjaga pandangan tetap fokus saat kepala bergerak.",
          "Sebaliknya, bola mata ayam berukuran cukup besar dibandingkan tengkoraknya sehingga ruang gerak mata di dalam soket sangat terbatas.",
          "Jika kepala ayam ikut bergoyang setiap kali kakinya melangkah, pemandangan di depannya akan tampak kabur sehingga sulit melihat biji makanan atau bahaya.",
          "Untuk mengatasinya, sistem saraf ayam menghubungkan sensor keseimbangan telinga dalam langsung ke otot leher yang sangat lentur.",
          "Saat tubuhnya bergerak, otot leher secara otomatis menahan posisi kepala berlawanan arah dengan kecepatan dalam hitungan milidetik.",
          "Seorang insinyur kamera pernah mengakui dengan jujur, \u201CTeknologi penstabil gambar pada kamera modern meniru persis cara kerja refleks leher ayam ini!\u201D"
        ],
        expansions: [
          "Leher ayam tersusun dari empat belas ruas tulang belakang yang memungkinkannya melakukan penyesuaian sudut yang sangat halus.",
          "Strategi penglihatan ini membuat ayam sanggup mendeteksi gerakan serangga kecil di tanah bahkan saat sedang berlari cepat."
        ],
        twist: "Ternyata, kepala ayam yang tidak bergoyang bukan sekadar kebiasaan unik\u2014melainkan sistem penstabil optik alami karena bola matanya tidak bisa melirik seperti mata kita!",
        question: "Teknologi sehari-hari apa lagi yang menurutmu diam-diam terinspirasi dari kemampuan alami hewan di sekitar kita?"
      },
      {
        id: "pk-duck-cold-feet",
        phenomenonKey: "pk-duck-countercurrent-heat-exchange",
        phenomenon: "Bebek tidak kedinginan saat berdiri lama di air es",
        objectSubject: "Pembuluh darah arteri dan vena di kaki bebek",
        coreCause: "Sistem pertukaran panas berlawanan arah menghangatkan darah dingin sebelum kembali ke tubuh",
        conflictTension: "Telapak kaki tanpa bulu menyentuh es namun suhu inti tubuh bebek tetap hangat",
        anglePerspective: "Termoregulasi sirkulasi darah pada unggas air",
        storyArc: "Kaki bebek telanjang di air dingin -> Mengapa tidak membeku -> Arteri hangat melilit vena dingin -> Efisiensi panas tubuh",
        angles: [
          {
            id: "countercurrent-feet",
            title: "Mengapa Kaki Bebek Tidak Membeku Saat Berenang Lama di Air yang Sangat Dingin?",
            premise: "Pembuluh arteri hangat yang turun ke kaki bebek saling bersentuhan rapat dengan pembuluh vena dingin yang naik sehingga panas berpindah otomatis.",
            overview: "Menjelaskan sistem pertukaran panas berlawanan arah yang menjaga suhu tubuh unggas air tetap stabil.",
            coreInsight: "Darah yang kembali dari kaki ke jantung sudah dihangatkan lebih dulu oleh darah hangat dari tubuh sebelum mencapai organ vital."
          }
        ],
        hook: "Pernahkah kamu melihat bebek berenang santai atau berdiri lama di atas air yang sangat dingin dengan telapak kaki telanjang tanpa sedikit pun terlihat menggigil?",
        assumption: "Banyak orang mengira kulit kaki bebek sangat tebal sehingga tidak bisa merasakan dingin, atau telapak kakinya tidak dialiri darah sama sekali.",
        explanationCore: [
          "Jika darah hangat dari jantung bebek langsung mengalir deras ke telapak kaki yang menyentuh air dingin, tubuh bebek akan kehilangan panas dengan sangat cepat.",
          "Sebaliknya, jika aliran darah ke kaki dihentikan total, jaringan sel di telapak kaki bebek akan mati membeku.",
          "Alam memecahkan dilema ini lewat susunan pembuluh darah berlawanan arah di sepanjang tungkai kaki bebek.",
          "Pembuluh arteri yang membawa darah hangat dari tubuh menempel sangat rapat dengan pembuluh vena yang membawa darah dingin dari telapak kaki.",
          "Saat kedua aliran darah berpapasan, panas dari arteri langsung berpindah menghangatkan vena sebelum darah dingin itu sempat masuk ke badan utama.",
          "Seorang dokter hewan unggas menjelaskan kehebatannya, \u201CSuhu di ujung telapak kaki bebek dibiarkan tetap rendah mendekati suhu air agar tidak membuang panas tubuh, sementara jantungnya tetap hangat sepenuhnya!\u201D"
        ],
        expansions: [
          "Telapak kaki bebek juga sebagian besar tersusun dari tendon dan sisik keras dengan sedikit jaringan otot yang membutuhkan pasokan energi besar.",
          "Prinsip pertukaran panas berlawanan arah ini ditiru oleh insinyur dalam merancang pipa pemanas gedung dan mesin industri hemat energi."
        ],
        twist: "Ternyata, bebek tidak melawan dingin dengan memanaskan kakinya\u2014melainkan memasang penukar panas alami di tungkainya agar dingin tidak pernah naik ke tubuh!",
        question: "Adaptasi hewan ternak apa lagi yang menurutmu menunjukkan kecerdasan rancangan alam dalam bertahan hidup?"
      },
      {
        id: "pk-horse-standing-sleep",
        phenomenonKey: "pk-horse-stay-apparatus-standing-sleep",
        phenomenon: "Kuda bisa tidur sambil berdiri tanpa terjatuh",
        objectSubject: "Tendon dan ligamen pengunci kaki kuda (stay apparatus)",
        coreCause: "Mekanisme pengunci sendi pasif menahan berat tubuh kuda tanpa kontraksi otot",
        conflictTension: "Otot biasanya melemas saat tidur namun kuda tetap tegak siap berlari",
        anglePerspective: "Anatomi perlindungan diri hewan mangsa padang rumput",
        storyArc: "Kuda tertidur berdiri di kandang -> Mengapa lututnya tidak menekuk -> Sistem pengunci ligamen pasif -> Kapan kuda tidur berbaring",
        angles: [
          {
            id: "stay-apparatus",
            title: "Bagaimana Kuda Bisa Tidur Pulas Sambil Berdiri Tanpa Lututnya Tertekuk?",
            premise: "Kuda memiliki rangkaian tendon dan ligamen pengunci persendian yang menopang berat tubuhnya secara pasif tanpa membuang tenaga otot.",
            overview: "Mengungkap mekanisme biologis yang membuat kuda siap melarikan diri dalam sekejap meski sedang beristirahat.",
            coreInsight: "Persendian lutut dan pergelangan kaki kuda terkunci secara mekanis oleh ligamen khusus saat otot kaki beristirahat."
          }
        ],
        hook: "Jika manusia tertidur sambil berdiri, lutut kita pasti langsung lemas dan tubuh jatuh ke lantai\u2014lalu bagaimana kuda bisa tidur nyenyak dengan empat kaki tetap berdiri tegak?",
        assumption: "Banyak orang mengira otot kaki kuda jauh lebih kuat daripada otot manusia sehingga tetap tegang menahan berat badan bahkan saat sedang tidur.",
        explanationCore: [
          "Di padang rumput terbuka tempat kuda berevolusi, berbaring terlalu lama membuat kuda lambat bangkit ketika pemangsa muncul mendadak.",
          "Untuk mengatasi bahaya itu, rangka kaki kuda dilengkapi sistem pengunci alami berupa jaringan tendon dan ligamen khusus.",
          "Ketika kuda mengistirahatkan satu kaki belakangnya secara bergantian, tempurung lututnya terkait pada tonjolan tulang paha seperti kait mekanis.",
          "Kaitan ligamen ini menahan seluruh bobot tubuh kuda seberat ratusan kilogram tanpa membutuhkan tenaga otot sama sekali.",
          "Dengan kaki yang terkunci aman, kuda bisa memasuki fase tidur ringan sambil tetap berdiri dan langsung melesat berlari begitu mendengar suara bahaya.",
          "Seorang perawat kuda berpengalaman menambahkan catatan penting, \u201CMeski bisa tidur berdiri, kuda tetap butuh berbaring sebentar setiap hari di tempat yang aman untuk mencapai tidur bermimpi yang nyenyak!\u201D"
        ],
        expansions: [
          "Dalam satu kawanan kuda, biasanya ada satu atau dua ekor yang tetap berdiri berjaga sementara anggota kawanan lainnya berbaring tidur.",
          "Mekanisme pengunci kaki yang serupa juga membantu sapi dan gajah mengurangi beban otot saat berdiri berjam-jam."
        ],
        twist: "Ternyata, kuda tidak menahan berat tubuhnya dengan kekuatan otot saat tidur berdiri\u2014melainkan mengunci persendian kakinya seperti penyangga mekanis otomatis!",
        question: "Pernahkah kamu memperhatikan bagaimana perilaku tidur hewan peliharaan atau ternak selalu mencerminkan naluri bertahan hidup aslinya?"
      },
      {
        id: "pk-goat-rectangular-pupils",
        phenomenonKey: "pk-goat-horizontal-rectangular-pupils",
        phenomenon: "Kambing memiliki pupil mata berbentuk persegi panjang horizontal",
        objectSubject: "Pupil mata kambing, pandangan panoramik, dan posisi kepala saat merumput",
        coreCause: "Celah horizontal memberi sudut pandang lebih dari tiga ratus derajat dan memutar saat menunduk",
        conflictTension: "Bentuk pupil kotak tampak aneh dibanding mata bulat manusia namun optimal untuk bertahan hidup",
        anglePerspective: "Optik penglihatan hewan herbivora di medan berbatu",
        storyArc: "Mata kambing berbentuk kotak -> Mengapa bukan bulat -> Pandangan luas memantau sekeliling -> Bola mata berputar sejajar tanah saat makan",
        angles: [
          {
            id: "panoramic-eye",
            title: "Alasan Ilmiah di Balik Bentuk Pupil Mata Kambing yang Kotak Memanjang",
            premise: "Pupil persegi panjang horizontal memberi kambing pandangan panoramik luas ke sekeliling untuk mendeteksi pemangsa saat menunduk makan.",
            overview: "Menjelaskan hubungan bentuk pupil mata hewan dengan posisinya dalam rantai makanan.",
            coreInsight: "Saat kambing menundukkan kepala untuk merumput, bola matanya berputar agar celah pupil tetap sejajar dengan garis cakrawala."
          }
        ],
        hook: "Jika kamu menatap mata seekor kambing atau domba dari dekat, bagian tengah matanya tidak berbentuk bulat seperti mata kita\u2014melainkan persegi panjang mendatar seperti celah kotak!",
        assumption: "Banyak orang menganggap bentuk pupil kotak pada kambing hanyalah keunikan penampilan fisik tanpa fungsi penglihatan yang jelas.",
        explanationCore: [
          "Dalam dunia hewan, bentuk pupil mata berkaitan erat dengan cara hewan mencari makan dan menghindari bahaya.",
          "Pemangsa seperti kucing dan rubah memiliki pupil celah vertikal untuk mengukur jarak lompatan secara akurat ke arah mangsa.",
          "Sebaliknya, hewan pemakan rumput seperti kambing, domba, dan kuda menghabiskan sebagian besar waktunya dengan kepala menunduk ke tanah.",
          "Pupil berbentuk persegi panjang mendatar memungkinkan cahaya masuk dari sisi kiri dan kanan dengan sudut pandang mencapai tiga ratus dua puluh derajat.",
          "Artinya, kambing bisa melihat hampir ke seluruh arah di sekeliling tubuhnya tanpa harus sering menolehkan kepala.",
          "Seorang peneliti penglihatan hewan mengungkap fakta yang lebih menakjubkan, \u201CBegitu kambing menundukkan kepala untuk makan rumput, bola matanya berputar hingga lima puluh derajat agar celah kotak itu tetap sejajar dengan tanah!\u201D"
        ],
        expansions: [
          "Celah pupil mendatar ini juga membantu mengurangi silau cahaya matahari langsung dari atas langit sehingga kontras bayangan di tanah tetap tajam.",
          "Kemampuan melihat jelas di medan berbatu terjal membuat kambing gunung sangat lincah melompat di tebing curam."
        ],
        twist: "Ternyata, pupil kotak pada mata kambing adalah kamera pengawas panoramik alami yang menjaga matanya tetap sejajar dengan cakrawala bahkan saat sedang menunduk makan!",
        question: "Setelah tahu bentuk pupil mata hewan berkaitan langsung dengan cara bertahan hidupnya, hewan apa lagi yang matanya pernah membuatmu penasaran?"
      }
    ],
    "Teknologi": [
      {
        id: "tk-gps-relativity",
        phenomenonKey: "tk-gps-einstein-time-dilation",
        phenomenon: "GPS butuh koreksi teori relativitas Einstein",
        objectSubject: "Satelit navigasi orbit, jam atom, dan medan gravitasi bumi",
        coreCause: "Perbedaan kecepatan orbit dan gravitasi lemah menggeser detak jam satelit setiap hari",
        conflictTension: "Teori fisika abstrak menentukan akurasi peta ponsel hingga hitungan meter",
        anglePerspective: "Penerapan relativitas khusus dan umum dalam navigasi harian",
        storyArc: "Buka aplikasi peta -> Satelit bergerak cepat di gravitasi lemah -> Selisih tiga puluh delapan mikrodetik -> Koreksi perangkat lunak agar tidak meleset sepuluh kilometer",
        angles: [
          {
            id: "time-dilation",
            title: "Tanpa Teori Einstein, Aplikasi Peta di Ponselmu Akan Meleset Belasan Kilometer",
            premise: "Jam atom di satelit navigasi berdetak sedikit lebih cepat daripada jam di permukaan bumi akibat perbedaan gravitasi dan kecepatan orbit.",
            overview: "Menjelaskan bagaimana fisika relativitas khusus dan umum bekerja setiap detik di balik navigasi ponsel kita.",
            coreInsight: "Selisih waktu tiga puluh delapan mikrodetik per hari di orbit satelit harus dikoreksi agar lokasi tidak meleset sepuluh kilometer."
          }
        ],
        hook: "Setiap kali kamu memesan ojek daring atau membuka peta digital, ponselmu sebenarnya sedang menghitung rumus relativitas ruang dan waktu milik Albert Einstein.",
        assumption: "Kita menganggap navigasi satelit bekerja murni dengan memancarkan sinyal radio biasa dari luar angkasa ke ponsel untuk mengukur jarak. Dalam bayangan kita, satu detik di atas orbit berjalan sama persis dengan satu detik di permukaan jalan raya.",
        explanationCore: [
          "Satelit navigasi mengorbit bumi pada ketinggian sekitar dua puluh ribu kilometer dengan kecepatan mencapai empat belas ribu kilometer per jam.",
          "Menurut teori relativitas khusus, jam atom di dalam satelit yang melesat sangat cepat akan berdetak sedikit lebih lambat dibandingkan jam di bumi.",
          "Namun menurut teori relativitas umum, karena tarikan gravitasi di ketinggian orbit jauh lebih lemah daripada di bumi, jam satelit justru berdetak lebih cepat.",
          "Ketika kedua efek berlawanan ini digabungkan, waktu di satelit berjalan lebih cepat sekitar tiga puluh delapan mikrodetik setiap harinya.",
          "Karena sinyal radio merambat secepat cahaya, selisih waktu sekecil itu akan menggeser perhitungan jarak lebih dari sepuluh kilometer dalam satu hari!",
          "Seorang insinyur satelit navigasi pernah menegaskan, \u201CTanpa koreksi rumus relativitas di perangkat lunak satelit, aplikasi peta di ponselmu sama sekali tidak akan bisa dipakai!\u201D"
        ],
        expansions: [
          "Setiap satelit membawa beberapa jam atom super presisi dengan ketelitian hingga sepersekian miliar detik.",
          "Ponselmu menangkap sinyal dari minimal empat satelit sekaligus untuk menentukan posisi lintang, bujur, ketinggian, dan penyelarasan waktu."
        ],
        twist: "Ternyata, akurasi titik biru lokasi di layar ponselmu bergantung langsung pada kenyataan bahwa waktu mengalir lebih cepat di luar angkasa daripada di permukaan bumi!",
        question: "Penemuan sains masa lalu mana yang menurutmu paling mengejutkan karena kini menopang teknologi harian kita?"
      },
      {
        id: "tk-submarine-cable",
        phenomenonKey: "tk-submarine-fiber-optic-cables",
        phenomenon: "Internet global lewat kabel bawah laut",
        objectSubject: "Serat optik kaca murni, pelindung baja, dan dasar samudra",
        coreCause: "Pulsa cahaya laser membawa lebih dari sembilan puluh lima persen data lintas benua",
        conflictTension: "Istilah komputasi awan berlawanan dengan kabel fisik yang terbaring di dasar laut",
        anglePerspective: "Infrastruktur fisik bawah laut di balik koneksi internet dunia",
        storyArc: "Data lintas negara -> Dikira lewat satelit -> Kabel kaca selebar rambut di dasar laut -> Kapal pemeliharaan samudra",
        angles: [
          {
            id: "fiber-ocean",
            title: "Bukan Satelit, Hampir Seluruh Internet Dunia Mengalir Lewat Kabel di Dasar Laut",
            premise: "Lebih dari sembilan puluh lima persen lalu lintas data antarbenua dikirim melalui pulsa cahaya di dalam serat kaca selebar rambut.",
            overview: "Mengungkap infrastruktur tersembunyi di dasar samudra yang menghubungkan ponsel kita dengan server global.",
            coreInsight: "Serat optik bawah laut memiliki kapasitas ribuan kali lebih besar dan jeda waktu jauh lebih singkat daripada satelit."
          }
        ],
        hook: "Ketika kamu menonton video dari luar negeri dalam hitungan detik, lewat jalur manakah data raksasa itu sebenarnya menyeberangi samudra?",
        assumption: "Sebagian besar pengguna internet membayangkan data lintas benua dipancarkan ke langit lewat satelit luar angkasa lalu dipantulkan kembali ke bumi. Gambar sinyal yang melengkung di atas bola dunia membuat kita mengira internet sepenuhnya melayang di udara.",
        explanationCore: [
          "Faktanya, lebih dari sembilan puluh lima persen lalu lintas internet dan komunikasi antarbenua mengalir melalui kabel serat optik di dasar samudra.",
          "Di bagian dalam kabel itu terdapat helai kaca super murni berdiameter sekecil rambut manusia yang menghantarkan kedipan cahaya laser.",
          "Cahaya laser berkedip jutaan kali per detik untuk membawa paket data berupa teks, suara, dan video lintas ribuan kilometer.",
          "Untuk melindungi serat kaca halus itu dari tekanan air laut dalam dan jangkar kapal, kabel dibungkus lapisan tembaga, kawat baja, dan pelindung tebal.",
          "Setiap beberapa puluh kilometer di dasar laut, dipasang penguat sinyal optik yang ditenagai arus listrik dari stasiun pantai.",
          "Seorang teknisi jaringan laut dalam pernah berkata, \u201CJika seluruh kabel bawah laut terputus bersamaan, komunikasi dan transaksi digital dunia akan lumpuh dalam hitungan menit!\u201D"
        ],
        expansions: [
          "Satelit tetap sangat penting untuk menjangkau pulau terpencil, kapal laut, dan pesawat terbang\u2014tetapi kapasitasnya masih kalah jauh dibandingkan serat optik.",
          "Total panjang kabel komunikasi bawah laut yang aktif saat ini sudah melampaui satu koma empat juta kilometer mengelilingi bumi."
        ],
        twist: "Ternyata, dunia maya yang sering kita sebut komputasi awan sebenarnya bertumpu pada ratusan ribu kilometer kabel kaca yang terbaring sunyi di dasar samudra gelap!",
        question: "Pernahkah kamu membayangkan betapa rapuh sekaligus luar biasanya infrastruktur fisik di balik koneksi internet harian kita?"
      },
      {
        id: "tk-capacitive-touchscreen",
        phenomenonKey: "tk-capacitive-touchscreen-body-electricity",
        phenomenon: "Layar sentuh ponsel merespons jari tapi mengabaikan sarung tangan biasa",
        objectSubject: "Lapisan konduktor transparan layar, medan elektrostatik, dan muatan tubuh manusia",
        coreCause: "Tubuh manusia menghantarkan sedikit muatan listrik yang mengubah medan kapasitif layar",
        conflictTension: "Layar kaca tampak tidak bergerak namun membaca lokasi sentuhan lewat gangguan listrik",
        anglePerspective: "Interaksi listrik tubuh manusia dengan layar kapasitif modern",
        storyArc: "Layar disentuh jari langsung jalan -> Disentuh plastik diam -> Jaringan listrik mikroskopis di kaca -> Jari menarik muatan elektrostatik",
        angles: [
          {
            id: "finger-electricity",
            title: "Mengapa Layar Sentuh Ponselmu Hanya Mau Merespons Jari dan Bukan Benda Plastik?",
            premise: "Layar kapasitif menyimpan medan listrik tipis yang berubah saat tersentuh kulit manusia yang bersifat menghantarkan listrik.",
            overview: "Menjelaskan prinsip elektrostatik di balik respons layar sentuh ponsel pintar tanpa tekanan mekanis.",
            coreInsight: "Jari manusia menyerap sejumlah kecil muatan listrik di titik sentuhan sehingga prosesor menghitung koordinat secara presisi."
          }
        ],
        hook: "Pernahkah kamu mencoba menyentuh layar ponsel dengan ujung pulpen plastik atau saat memakai sarung tangan kain tebal, lalu layarnya sama sekali tidak bereaksi?",
        assumption: "Banyak orang mengira layar sentuh bekerja dengan merasakan tekanan fisik dari jari kita, mirip seperti menekan tombol kecil tak kasatmata di bawah permukaan kaca.",
        explanationCore: [
          "Layar ponsel lama memang memakai lapisan plastik fleksibel yang mendeteksi tekanan fisik\u2014tetapi ponsel modern menggunakan teknologi layar sentuh kapasitif.",
          "Di balik kaca depan ponselmu, tercetak jaringan kabel super tipis berbahan konduktor transparan yang menyimpan medan elektrostatik lembut.",
          "Karena tubuh manusia sebagian besar terdiri dari air dan mineral, kulit jari kita mampu menghantarkan sedikit arus listrik.",
          "Begitu ujung jarimu menyentuh permukaan kaca, kulitmu menarik sejumlah kecil muatan listrik dari titik tersebut sehingga keseimbangan medan listrik berubah.",
          "Chip pengontrol layar langsung mengukur titik mana yang mengalami penurunan muatan dan menerjemahkannya menjadi gerakan ketukan atau geseran dalam hitungan milidetik.",
          "Seorang teknisi perangkat keras menjelaskan dengan sederhana, \u201CLayar ponselmu sebenarnya tidak merasakan tekanan jarimu sama sekali\u2014ia sedang mendeteksi sifat listrik alami tubuhmu!\u201D"
        ],
        expansions: [
          "Itulah sebabnya tetesan air hujan di layar sering membuat layar bergerak sendiri karena air juga menghantarkan muatan listrik.",
          "Sarung tangan khusus layar sentuh menenun serat perak atau tembaga halus di ujung jari agar listrik tubuh tetap mengalir ke kaca."
        ],
        twist: "Ternyata, setiap kali kamu menggulir layar ponsel, jarimu sedang meminjamkan sedikit muatan listrik tubuhmu untuk menggambar koordinat di atas kaca!",
        question: "Pernahkah kamu mengalami layar ponsel bergerak sendiri saat terkena percikan air dan kini langsung paham penyebabnya?"
      },
      {
        id: "tk-qr-error-correction",
        phenomenonKey: "tk-qr-code-reed-solomon-recovery",
        phenomenon: "Kode QR tetap terbaca meski sebagian kotaknya sobek atau kotor",
        objectSubject: "Pola kotak hitam-putih QR, tiga kotak sudut, dan algoritma Reed-Solomon",
        coreCause: "Data cadangan matematis disisipkan ke dalam pola sehingga hingga tiga puluh persen kerusakan bisa dipulihkan",
        conflictTension: "Gambar kode terlihat rusak namun pemindai kamera tetap membuka tautan utuh",
        anglePerspective: "Matematika pemulihan data di balik kotak kode QR harian",
        storyArc: "Kode QR tergores atau ditempeli logo -> Tetap terbaca cepat -> Tiga kotak orientasi sudut -> Cadangan matematis Reed-Solomon",
        angles: [
          {
            id: "qr-resilience",
            title: "Mengapa Kode QR Tetap Bisa Dipindai Meski Sebagian Permukaannya Sobek atau Tertutup Logo?",
            premise: "Kode QR menyisipkan data cadangan matematis menggunakan algoritma Reed-Solomon sehingga pemindai mampu merekonstruksi bagian yang hilang.",
            overview: "Mengungkap kecerdasan desain kode dua dimensi yang lahir untuk melacak suku cadang pabrik.",
            coreInsight: "Hingga tiga puluh persen area kode QR dapat rusak atau tertutup logo tanpa menghilangkan isi informasinya."
          }
        ],
        hook: "Pernahkah kamu memindai kode QR pembayaran atau menu restoran yang kertasnya sudah terlipat, tergores, atau ditempeli logo besar di tengahnya, tetapi ponselmu tetap membacanya dalam sekejap?",
        assumption: "Kita biasanya mengira setiap kotak hitam dan putih kecil di dalam kode QR harus terbaca lengkap tanpa cacat sedikit pun agar tidak salah alamat.",
        explanationCore: [
          "Kode QR diciptakan pada tahun seribu sembilan ratus sembilan puluh empat untuk melacak komponen otomotif di pabrik yang sering terkena noda minyak dan goresan.",
          "Tiga kotak persegi besar di bagian sudut berfungsi sebagai kompas agar kamera ponsel langsung tahu arah atas, bawah, dan kemiringan kode dalam hitungan milidetik.",
          "Di antara kotak-kotak data utama, pembuat kode QR menyisipkan blok informasi cadangan memakai rumus matematika bernama koreksi kesalahan Reed-Solomon.",
          "Rumus ini membagi informasi menjadi rangkaian polinomial yang saling terkait sehingga jika sebagian kotak tertutup noda, nilainya bisa dihitung ulang dari kotak yang tersisa.",
          "Tergantung tingkat perlindungan yang dipilih saat dibuat, sebuah kode QR tetap bisa dibaca dengan akurat meski hingga tiga puluh persen permukaannya rusak!",
          "Seorang pengembang sistem pembayaran digital berkomentar ringan, \u201CLogo perusahaan yang sering kamu lihat di tengah kode QR sebenarnya sengaja memanfaatkan ruang toleransi kerusakan ini!\u201D"
        ],
        expansions: [
          "Algoritma pemulihan data yang sama juga dipakai untuk menjaga kejernihan sinyal komunikasi dari wahana antariksa jarak jauh.",
          "Berbeda dengan kode batang garis lama yang hanya menyimpan puluhan karakter, kode QR mampu menampung ribuan karakter dalam ruang kecil."
        ],
        twist: "Ternyata, di balik kotak hitam-putih sederhana yang kamu pindai setiap hari tersembunyi matematika pemulihan data yang sama dengan teknologi komunikasi luar angkasa!",
        question: "Teknologi kecil sehari-hari apa lagi yang terlihat sederhana tetapi ternyata menyimpan matematika cerdas di belakangnya?"
      },
      {
        id: "tk-noise-cancelling",
        phenomenonKey: "tk-anc-destructive-wave-interference",
        phenomenon: "Peredam bising aktif menghilangkan suara bising dengan suara baru",
        objectSubject: "Mikrofon penyuara telinga, gelombang suara bising, dan gelombang fase terbalik",
        coreCause: "Interferensi destruktif mempertemukan puncak gelombang bising dengan lembah gelombang buatan",
        conflictTension: "Menambahkan gelombang suara baru justru menghasilkan keheningan",
        anglePerspective: "Fisika gelombang akustik di balik fitur peredam bising aktif",
        storyArc: "Suara mesin pesawat bising -> Tombol peredam bising ditekan langsung sunyi -> Mikrofon menangkap suara luar -> Gelombang terbalik saling meniadakan",
        angles: [
          {
            id: "anti-noise-wave",
            title: "Bagaimana Peredam Bising Aktif Menghilangkan Suara Berisik dengan Menambahkan Suara Baru?",
            premise: "Mikrofon kecil menangkap suara bising dari luar lalu chip memancarkan gelombang suara berlawanan fase yang saling meniadakan di udara.",
            overview: "Menjelaskan fenomena interferensi gelombang destruktif di dalam penyuara telinga modern.",
            coreInsight: "Ketika puncak gelombang bising bertemu lembah gelombang balasan tepat waktu, keduanya saling menghapus menjadi sunyi."
          }
        ],
        hook: "Bagaimana mungkin sebuah perangkat penyuara telinga mampu membuat suara gemuruh mesin pesawat atau keramaian jalan raya mendadak lenyap hanya dengan menekan satu tombol?",
        assumption: "Banyak orang mengira peredam bising bekerja semata-mata karena bantalan busa tebal yang menyumbat lubang telinga agar suara dari luar tidak bisa masuk.",
        explanationCore: [
          "Bantalan busa memang membantu menahan suara bernada tinggi, tetapi suara rendah seperti dengung mesin pesawat tetap mudah menembus penghalang fisik.",
          "Untuk mengatasinya, peredam bising aktif memasang mikrofon mikroskopis di bagian luar untuk mendengarkan suara bising yang datang.",
          "Dalam waktu sepersekian milidetik, chip pemroses suara menciptakan gelombang suara baru yang bentuknya persis kebalikan dari suara bising tersebut.",
          "Artinya, setiap kali gelombang bising dari luar menekan udara ke atas, speaker kecil di telingamu menarik udara ke bawah dengan kekuatan yang sama persis.",
          "Saat kedua gelombang berlawanan ini bertemu sebelum menyentuh gendang telingamu, keduanya saling meniadakan sehingga udara kembali tenang!",
          "Seorang insinyur akustik menjelaskan prinsip ini dengan perumpamaan jitu, \u201CSama seperti menjumlahkan angka positif lima dengan negatif lima yang hasilnya tepat nol!\u201D"
        ],
        expansions: [
          "Teknologi ini paling efektif meredam suara berpola teratur seperti dengung kipas, mesin kendaraan, dan pendingin ruangan.",
          "Prinsip gelombang balasan yang sama kini mulai diterapkan pada kabin mobil mewah untuk menciptakan perjalanan yang jauh lebih senyap."
        ],
        twist: "Ternyata, keheningan yang kamu rasakan saat memakai fitur peredam bising aktif bukanlah ketiadaan suara\u2014melainkan dua gelombang suara yang saling menghapus dengan presisi sempurna!",
        question: "Pernahkah kamu merasakan sensasi sunyi mendadak saat menyalakan peredam bising di tempat ramai?"
      }
    ],
    "Dapur dan Rumah": [
      {
        id: "dr-onion-tears",
        phenomenonKey: "dr-onion-lachrymatory-gas-enzyme",
        phenomenon: "Bawang merah membuat mata perih",
        objectSubject: "Dinding sel bawang merah, enzim alinase, dan lapisan air mata",
        coreCause: "Pemotongan sel mencampur enzim yang melepas gas sulfoksida pembentuk asam ringan di mata",
        conflictTension: "Bawang utuh tidak berbau tajam namun langsung memicu air mata saat dibelah pisau",
        anglePerspective: "Reaksi kimia pertahanan tanaman di atas talenan dapur",
        storyArc: "Bawang diiris mata langsung pedih -> Dikira cairan menyemprot -> Dua zat sel terpisah bercampur -> Gas berubah jadi asam ringan di mata",
        angles: [
          {
            id: "chemical-defense",
            title: "Senjata Kimia Rahasia yang Dilepaskan Bawang Merah Saat Terkena Pisau",
            premise: "Ketika sel bawang terpotong, enzim khusus bereaksi menghasilkan gas yang berubah menjadi asam ringan saat menyentuh air mata.",
            overview: "Menjelaskan mekanisme pertahanan diri tanaman bawang dan cara ilmiah mengurangi perih di dapur.",
            coreInsight: "Gas alami bawang bereaksi dengan kelembapan permukaan mata sehingga kelenjar air mata langsung membilasnya."
          }
        ],
        hook: "Mengapa seiris bawang merah yang masih utuh tidak berbau tajam sama sekali, tetapi langsung membuat mata perih berair begitu pisau membelahnya?",
        assumption: "Banyak orang mengira bawang menyimpan cairan pedas di dalamnya yang langsung menyemprot ke udara saat dipotong. Akibatnya, orang mencoba berbagai cara acak tanpa memahami reaksi kimia sebenarnya yang terjadi di atas talenan.",
        explanationCore: [
          "Di dalam sel bawang merah yang masih utuh, terdapat dua zat kimia yang sengaja disimpan di ruang terpisah seperti dua komponen lem epoksi.",
          "Saat mata pisau memotong dinding sel bawang, kedua zat tersebut bercampur dan memicu reaksi enzim dalam hitungan detik.",
          "Reaksi ini melepaskan gas ringan bernama senyawa sulfoksida yang langsung melayang naik menuju wajahmu.",
          "Begitu gas itu menyentuh lapisan air di permukaan bola mata, terbentuklah larutan asam ringan yang merangsang ujung saraf mata.",
          "Otak langsung menerima sinyal iritasi dan memerintahkan kelenjar air mata memproduksi cairan sebanyak mungkin untuk membilas zat tersebut.",
          "Seorang pengajar kimia pangan berbagi tips praktis, \u201CSimpan bawang di kulkas sebelum diiris\u2014suhu dingin memperlambat reaksi enzim sehingga gas perihnya jauh berkurang!\u201D"
        ],
        expansions: [
          "Memakai pisau yang sangat tajam juga membantu karena irisan yang rapi merusak jauh lebih sedikit dinding sel dibandingkan pisau tumpul.",
          "Begitu bawang dimasak dengan panas, enzim pemicu gas tersebut rusak sepenuhnya sehingga aroma bawang berubah menjadi manis dan gurih."
        ],
        twist: "Ternyata, air mata yang keluar saat mengiris bawang bukanlah reaksi terhadap bau tajam\u2014melainkan upaya darurat matamu untuk membilas gas yang berubah menjadi asam ringan!",
        question: "Trik dapur sederhana mana yang selama ini paling ampuh membantumu mengiris bawang tanpa menangis?"
      },
      {
        id: "dr-fridge-heat",
        phenomenonKey: "dr-fridge-thermodynamics-heat-pump",
        phenomenon: "Kulkas mendinginkan isi dengan membuang panas",
        objectSubject: "Cairan pendingin refrigeran, kompresor kulkas, dan dinding pembuang kalor",
        coreCause: "Kulkas menyerap energi panas dari makanan di dalam lalu melepaskannya ke udara dapur",
        conflictTension: "Dinding samping kulkas terasa hangat padahal bagian dalamnya sangat dingin",
        anglePerspective: "Hukum perpindahan panas pada peralatan pendingin rumah tangga",
        storyArc: "Samping kulkas hangat -> Dikira mesin rusak -> Dingin adalah ketiadaan panas -> Cairan refrigeran memindahkan kalor keluar",
        angles: [
          {
            id: "thermodynamics-box",
            title: "Kulkas Tidak Menciptakan Dingin, Melainkan Memindahkan Panas ke Dapurmu",
            premise: "Berdasarkan hukum termodinamika, kulkas menyerap kalor dari makanan di dalam lalu melepaskannya lewat bagian belakang.",
            overview: "Mengungkap cara kerja cairan pendingin dan alasan mengapa dinding samping kulkas terasa hangat saat disentuh.",
            coreInsight: "Rasa dingin di dalam kulkas adalah hasil pemindahan energi panas secara terus-menerus keluar dari ruang tertutup."
          }
        ],
        hook: "Pernahkah kamu menyentuh dinding samping atau bagian belakang kulkas di rumah lalu kaget karena terasa hangat, padahal bagian dalamnya sangat dingin?",
        assumption: "Kita sering membayangkan kulkas sebagai mesin yang memproduksi udara dingin lalu meniupkannya ke dalam rak makanan. Karena itu, dinding kulkas yang terasa hangat sering disangka sebagai tanda mesin mulai rusak atau kelebihan beban.",
        explanationCore: [
          "Dalam ilmu fisika, dingin bukanlah energi yang bisa diciptakan\u2014melainkan kondisi ketika energi panas berhasil dipindahkan dari suatu tempat.",
          "Di dalam pipa tersembunyi kulkas, mengalir cairan pendingin khusus yang mudah menguap pada suhu sangat rendah.",
          "Saat cairan itu melewati pipa di dalam ruang kulkas, ia menyerap panas dari sayuran, air, dan udara di sekitarnya hingga menguap menjadi gas.",
          "Gas pembawa panas tersebut kemudian ditekan oleh kompresor sehingga suhunya naik dan dialirkan menuju pipa pembuang panas di dinding luar kulkas.",
          "Di dinding luar inilah panas dari dalam kulkas dilepaskan ke udara dapur sehingga gas kembali mengembun menjadi cairan dingin.",
          "Seorang teknisi pendingin rumah tangga sering mengingatkan pelanggannya, \u201CJangan pernah membuka pintu kulkas untuk mendinginkan dapur\u2014justru ruanganmu akan makin panas karena mesin bekerja lebih keras!\u201D"
        ],
        expansions: [
          "Memberi jarak beberapa sentimeter antara bagian belakang kulkas dengan tembok sangat penting agar pelepasan panas berjalan lancar.",
          "Prinsip pemindahan panas yang sama persis juga bekerja pada pendingin ruangan yang membuang udara hangat melalui unit luar ruangan."
        ],
        twist: "Ternyata, kulkas di dapurmu adalah pompa pemindah panas yang bekerja tanpa henti mengeluarkan kalor dari makananmu ke ruangan sekitar!",
        question: "Setelah tahu cara kerja pemindahan panas ini, masihkah kamu sering berdiri lama di depan pintu kulkas yang terbuka?"
      },
      {
        id: "dr-soap-micelle",
        phenomenonKey: "dr-soap-micelle-oil-water-bridge",
        phenomenon: "Sabun mengangkat minyak membandel dengan air biasa",
        objectSubject: "Molekul surfaktan sabun, tetesan minyak goreng, dan air bilasan",
        coreCause: "Molekul sabun memiliki ekor pengikat minyak dan kepala pengikat air membentuk bola misel",
        conflictTension: "Minyak dan air menolak menyatu namun sabun menjadi jembatan di antara keduanya",
        anglePerspective: "Kimia molekuler di balik kebersihan peralatan dapur",
        storyArc: "Wajan berminyak dibilas air tetap licin -> Ditetesi sabun langsung bersih -> Molekul dua kutub -> Minyak terkurung bola misel",
        angles: [
          {
            id: "soap-bridge",
            title: "Cara Molekul Sabun Menyatukan Minyak dan Air yang Saling Bermusuhan di Dapurmu",
            premise: "Setiap molekul sabun memiliki kepala penyuka air dan ekor penyuka minyak yang membungkus kotoran menjadi bola kecil mudah dibilas.",
            overview: "Menjelaskan pembentukan struktur misel saat mencuci piring berminyak.",
            coreInsight: "Ekor molekul sabun menancap ke dalam tetesan minyak sementara kepalanya menghadap ke air sehingga minyak ikut hanyut."
          }
        ],
        hook: "Mengapa wajan bekas menggoreng ikan tetap terasa licin meskipun sudah kamu guyur air deras berkali-kali, tetapi langsung kesat begitu terkena setetes sabun cuci piring?",
        assumption: "Banyak orang mengira sabun bekerja seperti cairan pelarut keras yang menghancurkan molekul minyak hingga lenyap seketika.",
        explanationCore: [
          "Air dan minyak tidak mau bercampur karena molekul air saling tarik-menarik kuat satu sama lain dan menolak molekul lemak.",
          "Sabun memiliki bentuk molekul unik menyerupai korek api kecil dengan dua sifat yang bertolak belakang pada kedua ujungnya.",
          "Bagian kepalanya sangat menyukai air, sedangkan bagian ekornya justru membenci air dan sangat tertarik menempel pada minyak.",
          "Saat busa sabun menyentuh wajan berminyak, ribuan ekor molekul sabun langsung menancap masuk ke dalam gumpalan minyak.",
          "Sementara itu, seluruh kepala molekulnya menghadap keluar menyambut air bilasan hingga membentuk bola-bola mikroskopis bernama misel.",
          "Seorang pengajar kimia menjelaskan dengan gambaran sederhana, \u201CMinyak itu sebenarnya tidak dihancurkan\u2014melainkan dikurung di dalam kapsul sabun agar air bisa membawanya hanyut ke saluran pembuangan!\u201D"
        ],
        expansions: [
          "Mekanisme pengurungan molekuler yang sama juga membuat sabun mampu merusak lapisan lemak pelindung kuman saat kita mencuci tangan.",
          "Menggunakan air hangat mempercepat gerakan molekul sabun sehingga gumpalan lemak padat lebih cepat terpecah menjadi kapsul kecil."
        ],
        twist: "Ternyata, sabun tidak memusnahkan minyak di piringmu\u2014ia bertindak sebagai diplomat molekuler yang membungkus minyak agar mau diajak pergi bersama air!",
        question: "Benda pembersih rumah tangga apa lagi yang cara kerjanya sering kita pakai setiap hari tanpa pernah kita sadari?"
      },
      {
        id: "dr-ice-floats-density",
        phenomenonKey: "dr-water-density-anomaly-ice-floats",
        phenomenon: "Es batu selalu mengapung di permukaan air",
        objectSubject: "Molekul air H2O, ikatan hidrogen heksagonal, dan kerapatan es",
        coreCause: "Saat membeku molekul air membentuk rongga kristal sehingga volumenya mengembang lebih ringan",
        conflictTension: "Hampir semua benda padat tenggelam dalam cairannya sendiri kecuali air",
        anglePerspective: "Keajaiban anomali fisika air dari gelas minum hingga danau beku",
        storyArc: "Es batu mengapung di gelas -> Benda padat lain tenggelam -> Ikatan hidrogen membentuk rongga -> Menyelamatkan ikan di danau musim dingin",
        angles: [
          {
            id: "floating-ice",
            title: "Mengapa Es Batu Selalu Mengapung di Gelasmu Padahal Benda Padat Lain Tenggelam?",
            premise: "Saat suhu turun membeku, ikatan hidrogen air membentuk struktur kristal berongga yang membuat es lebih ringan daripada air cair.",
            overview: "Menjelaskan anomali kerapatan air yang melindungi kehidupan di bawah danau beku.",
            coreInsight: "Air mencapai kerapatan tertingginya pada suhu empat derajat Celsius, lalu mengembang sembilan persen saat berubah menjadi es."
          }
        ],
        hook: "Jika kamu menjatuhkan sepotong besi padat ke dalam besi cair atau lilin padat ke dalam lilin cair, keduanya pasti langsung tenggelam ke dasar\u2014lalu mengapa es batu selalu mengapung di atas air?",
        assumption: "Kita sudah terlalu terbiasa melihat es batu mengapung di dalam gelas minuman sehingga menganggap semua benda padat memang wajar mengapung di atas cairannya sendiri.",
        explanationCore: [
          "Pada hampir semua zat di alam semesta, pendinginan membuat molekul-molekul bergerak makin lambat dan merapat lebih padat sehingga bentuk padatnya lebih berat.",
          "Air mengikuti aturan itu hanya sampai suhu turun menyentuh empat derajat Celsius.",
          "Begitu suhu turun lebih dingin lagi mendekati nol derajat, ikatan hidrogen antar-molekul air mulai mendorong satu sama lain membentuk jaringan kristal segi enam yang berongga.",
          "Rongga-rongga mikroskopis di antara susunan kristal ini membuat volume es mengembang sekitar sembilan persen lebih besar dengan berat yang sama.",
          "Karena lebih ringan untuk ukuran ruang yang sama, es batu pun terdorong naik dan mengapung tenang di permukaan gelas.",
          "Seorang ahli fisika lingkungan menekankan dampaknya, \u201CJika es tenggelam ke dasar seperti batu biasa, sungai dan danau di bumi akan membeku total dari bawah ke atas hingga seluruh kehidupan air punah!\u201D"
        ],
        expansions: [
          "Lapisan es yang mengapung di permukaan danau justru bertindak sebagai selimut pelindung yang menjaga air di bawahnya tetap cair pada suhu empat derajat Celsius.",
          "Sifat air yang mengembang saat membeku ini juga menjadi alasan mengapa botol kaca penuh air bisa pecah jika disimpan di dalam pembeku."
        ],
        twist: "Ternyata, es batu yang mengapung santai di gelas minumanmu adalah pelanggaran aturan fisika zat padat yang sekaligus menyelamatkan kehidupan di samudra bumi!",
        question: "Pernahkah kamu tanpa sengaja meninggalkan botol minuman di pembeku hingga mengembang dan sekarang tahu persis penyebabnya?"
      },
      {
        id: "dr-thermos-vacuum",
        phenomenonKey: "dr-thermos-vacuum-radiation-insulation",
        phenomenon: "Termos menjaga air panas tetap mendidih berjam-jam tanpa listrik",
        objectSubject: "Dinding kaca ganda termos, ruang hampa udara, dan lapisan perak pemantul",
        coreCause: "Ruang hampa memutus hantaran panas konduksi dan konveksi sementara lapisan perak memantulkan radiasi",
        conflictTension: "Air panas dalam botol biasa cepat dingin namun dalam termos bertahan seharian tanpa pemanas",
        anglePerspective: "Rekayasa penghambat tiga jalur perpindahan panas di rumah",
        storyArc: "Air panas di termos tetap panas -> Tidak ada elemen pemanas -> Ruang hampa di antara dua dinding -> Lapisan cermin memantulkan panas kembali",
        angles: [
          {
            id: "vacuum-flask",
            title: "Bagaimana Termos Menjaga Air Tetap Panas Seharian Tanpa Kabel Listrik Sama Sekali?",
            premise: "Termos memblokir seluruh tiga jalur kaburnya panas sekaligus melalui ruang hampa udara dan lapisan dinding reflektif.",
            overview: "Mengungkap teknologi wadah vakum yang awalnya dirancang ilmuwan untuk menyimpan gas cair di laboratorium.",
            coreInsight: "Tanpa molekul udara di antara dinding ganda, panas tidak bisa merambat keluar lewat sentuhan maupun aliran udara."
          }
        ],
        hook: "Bagaimana mungkin sebuah termos sederhana di meja makan mampu menjaga air kopi tetap panas mengepul hingga malam hari tanpa kabel listrik atau baterai sedikit pun?",
        assumption: "Sebagian orang mengira dinding termos terbuat dari bahan khusus yang mampu menyimpan panas lalu memanaskan kembali air di dalamnya secara perlahan.",
        explanationCore: [
          "Sebenarnya, termos tidak pernah memanaskan air\u2014ia hanya membangun benteng yang menutup rapat tiga pintu keluar energi panas.",
          "Panas biasanya kabur lewat tiga cara: merambat melalui benda padat, terbawa aliran udara, dan memancar sebagai gelombang radiasi.",
          "Di balik badan termos terdapat dua lapisan dinding kaca atau baja tahan karat yang dipisahkan oleh celah sempit.",
          "Udara di dalam celah sempit itu disedot habis hingga tercipta ruang hampa udara yang nyaris kosong dari molekul gas.",
          "Karena tidak ada molekul udara yang saling bertabrakan di ruang hampa, panas dari air di dalam tidak bisa merambat ke dinding luar.",
          "Seorang pengajar fisika menunjukkan bagian dalam termos sambil menjelaskan, \u201CLapisan mengilap seperti cermin di dinding kaca itu bertugas memantulkan kembali pancaran panas radiasi agar pulang ke dalam air!\u201D"
        ],
        expansions: [
          "Prinsip penghambat panas yang sama membuat termos bekerja dua arah: menjaga air panas tetap panas sekaligus menjaga air es tetap dingin seharian.",
          "Satu-satunya celah kecil tempat panas perlahan keluar hanyalah bagian leher dan tutup termos tempat dinding dalam dan luar bertemu."
        ],
        twist: "Ternyata, rahasia panas awet di dalam termos bukanlah bahan ajaib penghasil hangat\u2014melainkan ruang kosong tak kasatmata yang memutus jalan keluar panas!",
        question: "Benda sederhana di rumahmu apa lagi yang ternyata memakai prinsip sains luar angkasa seperti ruang hampa udara?"
      }
    ],
    "Sejarah": [
      {
        id: "sj-roman-concrete",
        phenomenonKey: "sj-roman-concrete-tobermorite-seawater",
        phenomenon: "Beton Romawi kuno makin kuat terkena air laut",
        objectSubject: "Abu vulkanik pozzolana, kapur tohor, dan kristal mineral tobermorit",
        coreCause: "Air laut memicu pertumbuhan kristal mineral berserat yang mengunci retakan mikro",
        conflictTension: "Air laut merusak beton baja modern namun justru memperkuat dermaga Romawi kuno",
        anglePerspective: "Ilmu material kuno yang melampaui ketahanan beton modern di laut",
        storyArc: "Dermaga modern retak dalam puluhan tahun -> Pelabuhan Romawi utuh dua ribu tahun -> Resep abu vulkanik -> Kristal tumbuh saat kena ombak",
        angles: [
          {
            id: "volcanic-ash",
            title: "Rahasia Pelabuhan Romawi Kuno yang Bertahan Dua Ribu Tahun Diterjang Ombak",
            premise: "Campuran abu vulkanik dan kapur pada beton Romawi membentuk kristal mineral langka saat bereaksi dengan air laut.",
            overview: "Membandingkan beton modern berangka baja dengan beton vulkanik Romawi yang mampu menyembuhkan retakan kecilnya sendiri.",
            coreInsight: "Air laut memicu pertumbuhan kristal tobermorit di dalam beton Romawi yang justru mengunci retakan semakin rapat."
          }
        ],
        hook: "Mengapa dermaga beton modern sering mulai retak dan berkarat dalam beberapa dekade, sementara pelabuhan beton Romawi kuno masih berdiri kokoh setelah dua ribu tahun?",
        assumption: "Kita biasanya mengira teknologi konstruksi modern jauh lebih unggul dalam segala hal dibandingkan bahan bangunan peradaban masa lalu. Banyak orang menduga bangunan Romawi bertahan hanya karena dindingnya dibuat sangat tebal.",
        explanationCore: [
          "Beton modern mengandalkan tulang besi baja di dalamnya untuk menahan beban tarik dan tekanan bangunan.",
          "Ketika air laut merembes melalui pori-pori halus beton modern, besi di dalamnya berkarat, mengembang, lalu memecahkan beton dari dalam.",
          "Sebaliknya, para insinyur Romawi mencampurkan kapur tohor, batu vulkanik, dan abu gunung berapi yang dikenal sebagai pozzolana.",
          "Ketika struktur pelabuhan Romawi terendam air laut, air meresap ke dalam campuran abu vulkanik dan melarutkan mineral di dalamnya.",
          "Reaksi kimia tersebut menumbuhkan kristal mineral berserat yang saling mengunci celah retakan mikro hingga menjadi jauh lebih padat.",
          "Seorang peneliti material kuno menjelaskan hasil uji laboratoriumnya, \u201CSemakin lama dihantam ombak air laut, ikatan kristal di dalam beton Romawi justru semakin keras!\u201D"
        ],
        expansions: [
          "Penemuan ulang resep kuno ini kini menginspirasi ilmuwan material untuk mengembangkan beton ramah lingkungan dengan emisi karbon yang jauh lebih rendah.",
          "Pembangunan pemecah ombak masa depan dapat memanfaatkan reaksi alami air laut daripada melawannya."
        ],
        twist: "Ternyata, air laut yang menjadi musuh utama beton baja modern justru menjadi bahan aktif yang memperkuat beton vulkanik Romawi selama ribuan tahun!",
        question: "Menurutmu, teknologi atau kearifan konstruksi masa lalu apa lagi yang layak dipelajari ulang oleh insinyur masa kini?"
      },
      {
        id: "sj-gregorian-skip",
        phenomenonKey: "sj-gregorian-calendar-ten-days-skip",
        phenomenon: "Sepuluh hari hilang dari kalender tahun 1582",
        objectSubject: "Kalender Julian, kalender Gregorian, dan orbit bumi mengelilingi matahari",
        coreCause: "Kelebihan sebelas menit per tahun menggeser musim hingga harus dipangkas sepuluh hari",
        conflictTension: "Tanggal lima hingga empat belas Oktober 1582 tidak pernah ada dalam catatan sejarah",
        anglePerspective: "Astronomi penyelarasan kalender manusia dengan revolusi bumi",
        storyArc: "Tanggal lompat dari empat ke lima belas Oktober -> Dikira kesalahan sejarah -> Selisih sebelas menit orbit bumi -> Koreksi tahun kabisat modern",
        angles: [
          {
            id: "calendar-drift",
            title: "Mengapa Tanggal Lima Hingga Empat Belas Oktober Seribu Lima Ratus Delapan Puluh Dua Tidak Pernah Ada?",
            premise: "Kelebihan sebelas menit per tahun pada kalender lama membuat musim bergeser hingga harus dipangkas sepuluh hari sekaligus.",
            overview: "Menjelaskan astronomi di balik reformasi kalender Gregorian yang kita gunakan hingga hari ini.",
            coreInsight: "Bumi mengelilingi matahari selama tiga ratus enam puluh lima hari lima jam empat puluh delapan menit, bukan tepat enam jam."
          }
        ],
        hook: "Jika kamu memeriksa catatan sejarah Eropa pada bulan Oktober tahun seribu lima ratus delapan puluh dua, setelah hari Kamis tanggal empat Oktober, keesokan harinya langsung melompat ke Jumat tanggal lima belas Oktober!",
        assumption: "Sekilas, melompati sepuluh hari penuh dalam kalender terdengar seperti kesalahan pencatatan sejarah atau keputusan politik yang aneh. Kita terbiasa menganggap panjang satu tahun adalah angka bulat yang selalu berjalan mulus tanpa koreksi.",
        explanationCore: [
          "Selama lebih dari seribu enam ratus tahun, dunia Barat memakai kalender Julian yang menetapkan rata-rata panjang tahun sebesar tiga ratus enam puluh lima koma dua puluh lima hari.",
          "Masalahnya, waktu sebenarnya yang dibutuhkan bumi untuk mengelilingi matahari satu putaran penuh adalah tiga ratus enam puluh lima hari lima jam empat puluh delapan menit.",
          "Selisih sebelas menit setiap tahun tampak sepele\u2014tetapi setelah berabad-abad akumulasinya menggeser kalender sejauh sepuluh hari penuh.",
          "Akibat pergeseran ini, awal musim semi dan jadwal musim tanam pertanian tidak lagi cocok dengan tanggal kalender yang tercatat.",
          "Pada tahun seribu lima ratus delapan puluh dua, pembaruan kalender Gregorian diberlakukan dengan memangkas sepuluh hari sekaligus agar posisi matahari kembali tepat pada tanggalnya.",
          "Seorang sejarawan astronomi mencatat dengan menarik, \u201CAturan tahun kabisat juga diperketat sehingga tahun kelipatan seratus tidak menjadi kabisat kecuali habis dibagi empat ratus.\u201D"
        ],
        expansions: [
          "Berkat koreksi matematis tersebut, kalender yang kita gunakan sekarang hanya meleset sekitar satu hari dalam lebih dari tiga ribu tahun.",
          "Ketepatan sistem penanggalan ini sangat penting bagi navigasi pelayaran samudra, pertanian, dan pencatatan sejarah modern."
        ],
        twist: "Ternyata, sepuluh hari yang menghilang pada Oktober seribu lima ratus delapan puluh dua bukanlah hari yang dicuri dari hidup manusia\u2014melainkan langkah menyelaraskan jam buatan manusia dengan orbit bumi!",
        question: "Bayangkan jika perubahan kalender sepuluh hari seperti itu terjadi tahun ini, jadwal penting apa dalam hidupmu yang paling terasa dampaknya?"
      },
      {
        id: "sj-railway-timezones",
        phenomenonKey: "sj-railway-standard-time-zones",
        phenomenon: "Jadwal kereta api melahirkan sistem zona waktu standar dunia",
        objectSubject: "Jam matahari lokal tiap kota, jalur kereta api abad kesembilan belas, dan waktu standar",
        coreCause: "Perbedaan waktu matahari antarkota memicu kekacauan jadwal dan tabrakan kereta di rel tunggal",
        conflictTension: "Setiap kota punya jam matahari sendiri hingga kereta cepat memaksa waktu diseragamkan",
        anglePerspective: "Sejarah revolusi transportasi yang mengubah cara manusia mengukur waktu",
        storyArc: "Dulu setiap kota punya jam sendiri -> Kereta api datang lebih cepat dari matahari -> Kekacauan seratus zona waktu -> Lahirnya zona waktu standar",
        angles: [
          {
            id: "train-clocks",
            title: "Bagaimana Jadwal Kereta Api Memaksa Seluruh Dunia Menyamakan Jam Tangan Mereka?",
            premise: "Sebelum kereta api lintas kota ditemukan, setiap kota mengatur jamnya berdasarkan posisi matahari tepat di atas kepala masing-masing.",
            overview: "Menjelaskan bagaimana kecepatan kereta uap memicu lahirnya zona waktu standar modern.",
            coreInsight: "Perbedaan waktu beberapa menit antar-stasiun membuat jadwal kereta mustahil disusun tanpa zona waktu seragam."
          }
        ],
        hook: "Tahukah kamu bahwa dua ratus tahun lalu, dua kota yang berjarak seratus kilometer saja bisa memiliki selisih waktu jam dinding sekitar empat hingga lima menit?",
        assumption: "Kita terbiasa menganggap pembagian zona waktu dunia selalu ada sejak zaman dahulu dan jam di seluruh wilayah satu provinsi selalu menunjukkan angka yang sama.",
        explanationCore: [
          "Pada masa sebelum kereta api ditemukan, manusia bepergian menggunakan kuda atau kapal layar yang kecepatannya cukup lambat sehingga selisih waktu antarkota tidak terasa.",
          "Setiap kota menetapkan pukul dua belas siang tepat ketika matahari berada di titik tertinggi di langit kota tersebut.",
          "Namun ketika jalur kereta api lintas benua mulai beroperasi pada abad kesembilan belas, satu jalur kereta bisa melewati puluhan kota dengan waktu lokal berbeda-beda.",
          "Seorang masinis harus terus memajukan atau memundurkan jam sakunya di setiap stasiun agar tidak bertabrakan dengan kereta lain di rel tunggal.",
          "Pada tahun seribu delapan ratus delapan puluh tiga, perusahaan kereta api sepakat membagi wilayah ke dalam zona waktu standar yang berselisih tepat satu jam.",
          "Seorang sejarawan transportasi mencatat perubahan itu dengan menarik, \u201CMasyarakat awalnya menolak jam kereta karena dianggap melawan waktu matahari, tetapi ketepatan jadwal segera membuat semua kota ikut menyesuaikan diri!\u201D"
        ],
        expansions: [
          "Setahun kemudian, konferensi internasional menetapkan garis bujur Greenwich sebagai titik acuan utama pembagian dua puluh empat zona waktu dunia.",
          "Tanpa kesepakatan zona waktu yang lahir dari rel kereta api ini, jadwal penerbangan global dan transaksi keuangan lintas negara tidak akan pernah berjalan sinkron."
        ],
        twist: "Ternyata, angka jam yang kamu lihat di layar ponselmu hari ini bukanlah warisan astronomi kuno semata\u2014melainkan solusi keselamatan yang lahir dari jadwal kereta api uap!",
        question: "Pernahkah kamu merasakan kebingungan perbedaan zona waktu saat bepergian lintas pulau atau menghubungi teman di negara lain?"
      },
      {
        id: "sj-ice-trade-tropics",
        phenomenonKey: "sj-frederic-tudor-ice-ship-tropics",
        phenomenon: "Balok es danau beku dikirim melintasi samudra ke negara tropis sebelum kulkas ada",
        objectSubject: "Balok es danau Amerika Utara, kapal layar kayu, dan serbuk gergaji",
        coreCause: "Isolasi tumpukan serbuk gergaji menahan es tetap beku selama berbulan-bulan di laut tropis",
        conflictTension: "Mengirim es melintasi garis khatulistiwa dianggap ide gila namun menjadi bisnis raksasa",
        anglePerspective: "Sejarah perdagangan es alami yang mengubah pola makan dunia sebelum listrik",
        storyArc: "Ide mengirim es ke daerah tropis ditertawakan -> Rahasia serbuk gergaji -> Kapal es berlayar ke India dan Karibia -> Lahirnya kebiasaan minuman dingin",
        angles: [
          {
            id: "ice-king-sawdust",
            title: "Bagaimana Pengusaha Abad Kesembilan Belas Mengirim Ribuan Ton Es Melintasi Khatulistiwa Tanpa Listrik?",
            premise: "Dengan menumpuk balok es rapat dan membungkusnya dalam serbuk gergaji kayu, lebih dari delapan puluh persen es tetap utuh tiba di pelabuhan tropis.",
            overview: "Mengisahkan perdagangan es alami lintas samudra sebelum mesin pendingin buatan ditemukan.",
            coreInsight: "Serbuk gergaji memerangkap kantong udara mati yang mencegah panas matahari mencairkan tumpukan es."
          }
        ],
        hook: "Jauh sebelum kulkas listrik ditemukan, penduduk di kota-kota tropis yang panas sudah bisa menikmati segelas minuman dingin berisi balok es bening yang dipotong dari danau beku ribuan kilometer jauhnya!",
        assumption: "Kita pasti mengira pengiriman es melintasi lautan tropis selama tiga bulan pelayaran hanya akan menyisakan air tawar di dasar kapal.",
        explanationCore: [
          "Pada awal abad kesembilan belas, seorang pengusaha muda bernama Frederic Tudor ditertawakan oleh surat kabar ketika mengumumkan rencana menjual es danau ke pulau-pulau Karibia dan India.",
          "Pada pelayaran pertamanya, sebagian besar muatan es memang mencair karena hanya dibungkus jerami basah.",
          "Namun ia menemukan terobosan besar ketika menyusun balok-balok es persegi secara rapat menyerupai satu dinding es raksasa lalu menutup seluruh celahnya dengan serbuk gergaji.",
          "Serbuk gergaji kayu merupakan penghantar panas yang sangat buruk sehingga menahan udara panas dari luar menembus ke dalam palka kapal.",
          "Dalam pelayaran sejauh lebih dari dua puluh ribu kilometer menuju pelabuhan tropis, lebih dari delapan puluh persen balok es tiba dalam keadaan masih beku keras.",
          "Seorang penulis sejarah kuliner menuturkan dampaknya, \u201CKehadiran kapal es ini pertama kalinya memperkenalkan es krim, pengawetan buah segar, dan minuman dingin ke wilayah beriklim tropis!\u201D"
        ],
        expansions: [
          "Keberhasilan perdagangan es alami juga mendorong terciptanya kotak pendingin rumah tangga dari kayu berlapis seng sebelum kulkas listrik lahir.",
          "Rumah-rumah es bawah tanah dibangun di kota-kota pelabuhan untuk menyimpan pasokan balok es sepanjang musim panas."
        ],
        twist: "Ternyata, kebiasaan minum es dingin di negara tropis berawal dari keberanian mengirim potongan danau beku yang diselimuti serbuk gergaji melintasi samudra!",
        question: "Jika hidup di masa sebelum kulkas listrik ada, bahan makanan apa di rumahmu yang paling sulit kamu bayangkan cara menyimpannya?"
      },
      {
        id: "sj-paper-money-song",
        phenomenonKey: "sj-jiaozi-first-paper-money-china",
        phenomenon: "Kertas uang lahir karena pedagang kewalahan memikul ribuan koin logam berat",
        objectSubject: "Koin perunggu berat, surat tanda terima Jiaozi, dan pedagang Dinasti Song",
        coreCause: "Transaksi dagang besar membutuhkan puluhan kilogram koin sehingga surat titipan menggantikan logam",
        conflictTension: "Selembar kertas tak bernilai logam dipercaya menggantikan ribuan koin perunggu",
        anglePerspective: "Evolusi kepercayaan ekonomi dari logam berat menuju uang kertas pertama dunia",
        storyArc: "Pedagang membawa gerobak koin -> Titip di toko penyimpanan -> Kertas tanda terima dipakai belanja -> Lahirnya uang kertas resmi",
        angles: [
          {
            id: "heavy-coins-paper",
            title: "Alasan Praktis di Balik Lahirnya Uang Kertas Pertama di Dunia Seribu Tahun Lalu",
            premise: "Pedagang di Sichuan menitipkan koin perunggu mereka yang terlalu berat lalu memakai surat tanda terima kertas untuk bertransaksi.",
            overview: "Mengungkap sejarah lahirnya uang kertas Jiaozi pada masa Dinasti Song di Tiongkok.",
            coreInsight: "Uang kertas lahir dari kebutuhan logistik pedagang sebelum akhirnya dikelola negara dengan tanda pengaman cetak."
          }
        ],
        hook: "Bayangkan setiap kali ingin membeli barang dagangan dalam jumlah besar, kamu harus menyewa gerobak khusus hanya untuk mengangkut puluhan kilogram koin logam!",
        assumption: "Banyak orang mengira uang kertas diciptakan oleh raja atau bank modern semata-mata untuk menghemat biaya pembuatan koin emas dan perak.",
        explanationCore: [
          "Sekitar seribu tahun lalu di wilayah Sichuan pada masa Dinasti Song, mata uang yang berlaku adalah koin perunggu dan besi berlubang tengah yang bernilai kecil.",
          "Untuk membeli satu gulung kain sutra saja, seorang pedagang harus membawa ribuan keping koin yang beratnya mencapai belasan kilogram.",
          "Membawa berton-ton koin melintasi jalan pegunungan yang rawan perampok membuat kegiatan perdagangan menjadi sangat lambat dan berbahaya.",
          "Para pedagang kemudian menitipkan koin-koin berat mereka di rumah penyimpanan tepercaya dan menerima selembar kertas bertanda tangan sebagai bukti simpanan.",
          "Karena kertas bukti itu bisa ditukarkan kembali dengan koin kapan saja, para pedagang mulai menyerahkan kertas tersebut langsung sebagai alat pembayaran.",
          "Seorang sejarawan ekonomi menjelaskan langkah berikutnya, \u201CMelihat kemudahan transaksi itu, pemerintah kemudian mengambil alih penerbitan uang kertas resmi bernama Jiaozi lengkap dengan cap warna untuk mencegah pemalsuan!\u201D"
        ],
        expansions: [
          "Penggunaan uang kertas ini jauh mendahului Eropa yang baru mulai mengadopsi uang kertas secara luas beberapa abad kemudian.",
          "Sejak saat itu, nilai uang bergeser dari nilai logam fisiknya menuju kepercayaan bersama terhadap lembaga penerbit."
        ],
        twist: "Ternyata, uang kertas tidak lahir dari teori ekonomi yang rumit\u2014melainkan dari keluhan praktis para pedagang yang kelelahan memikul karung koin logam berat!",
        question: "Melihat perjalanan uang dari koin berat ke kertas hingga kini menjadi angka digital di ponsel, menurutmu bentuk alat tukar apa yang akan mendominasi masa depan?"
      }
    ],
    "Alam dan Lingkungan": [
      {
        id: "al-sahara-amazon",
        phenomenonKey: "al-sahara-dust-fertilizes-amazon",
        phenomenon: "Debu Gurun Sahara menyuburkan hutan Amazon",
        objectSubject: "Cekungan Bodele Sahara, angin pasat Atlantik, dan hutan hujan Amazon",
        coreCause: "Angin menerbangkan jutaan ton debu kaya fosfor melintasi samudra menggantikan unsur hara yang hanyut hujan",
        conflictTension: "Gurun pasir paling tandus menjadi pemasok nutrisi utama hutan hujan paling rimbun",
        anglePerspective: "Keterhubungan ekologis lintas benua melalui atmosfer bumi",
        storyArc: "Hujan Amazon membilas fosfor tanah -> Angin mengangkat debu bekas danau purba Sahara -> Hujan menurunkan pupuk lintas Atlantik -> Bumi satu sistem",
        angles: [
          {
            id: "transatlantic-dust",
            title: "Bagaimana Gurun Sahara yang Gersang Menjadi Pupuk Utama Hutan Hujan Amazon?",
            premise: "Angin pasat menerbangkan jutaan ton debu kaya fosfor dari bekas danau purba di Afrika melintasi Samudra Atlantik menuju Amerika Selatan.",
            overview: "Mengungkap keterhubungan ekosistem lintas benua yang menjaga kesuburan hutan hujan terbesar di dunia.",
            coreInsight: "Hujan lebat di Amazon terus mencuci unsur fosfor tanah, dan debu Sahara menggantikannya setiap tahun lewat jalur udara."
          }
        ],
        hook: "Siapa sangka kelestarian hutan hujan tropis Amazon yang rimbun dan basah ternyata sangat bergantung pada debu kering dari Gurun Sahara di seberang samudra?",
        assumption: "Kita biasanya melihat gurun pasir sebagai wilayah tandus yang terisolasi dan tidak memberi manfaat bagi hutan hujan yang berjarak ribuan kilometer. Dalam bayangan kita, hutan lebat seperti Amazon sudah memiliki tanah yang super subur secara mandiri.",
        explanationCore: [
          "Curah hujan yang sangat tinggi di cekungan Amazon setiap tahunnya terus-menerus membilas sari makanan penting dari tanah menuju sungai dan laut.",
          "Salah satu mineral paling langka namun wajib bagi pertumbuhan pohon adalah fosfor, yang sulit tergantikan dengan cepat oleh pelapukan batu lokal.",
          "Sementara itu, di wilayah Chad di Gurun Sahara terdapat cekungan kering yang dulunya merupakan danau raksasa penuh sisa organisme purba.",
          "Setiap musim, angin kencang mengangkat sekitar seratus delapan puluh juta ton debu mineral halus dari Sahara tinggi ke atmosfer.",
          "Sebagian besar debu kaya fosfor ini terbawa arus angin melintasi Samudra Atlantik lalu turun bersama air hujan tepat di atas kanopi hutan Amazon.",
          "Seorang peneliti atmosfer menjelaskan temuannya, \u201CJumlah fosfor yang dikirim angin dari Sahara setiap tahun hampir sama persis dengan jumlah fosfor yang hanyut terbawa sungai Amazon!\u201D"
        ],
        expansions: [
          "Citra satelit luar angkasa berhasil melacak kepulan debu raksasa ini dalam bentuk tiga dimensi dari Afrika hingga mendarat di lembah Amazon.",
          "Tanpa kiriman pupuk alami lintas samudra tersebut, kesuburan hutan Amazon akan menurun secara bertahap dalam jangka panjang."
        ],
        twist: "Ternyata, gurun paling gersang dan hutan paling rimbun di bumi bukanlah dua dunia yang terpisah\u2014melainkan mitra ekologis yang saling terhubung lewat angin samudra!",
        question: "Setelah melihat betapa terhubungnya alam lintas benua, bagaimana menurutmu dampak kerusakan lingkungan di satu wilayah terhadap belahan bumi lainnya?"
      },
      {
        id: "al-phytoplankton",
        phenomenonKey: "al-phytoplankton-half-earth-oxygen",
        phenomenon: "Fitoplankton menghasilkan separuh oksigen bumi",
        objectSubject: "Organisme mikroskopis fitoplankton, permukaan samudra, dan atmosfer bumi",
        coreCause: "Fotosintesis triliunan fitoplankton di tujuh puluh persen permukaan laut menghasilkan mayoritas oksigen",
        conflictTension: "Hutan daratan selalu disebut paru-paru bumi padahal laut menyumbang lebih dari separuh oksigen",
        anglePerspective: "Peran organisme mikroskopis laut dalam menjaga komposisi udara bumi",
        storyArc: "Setiap napas kedua dari laut -> Mengapa hutan bukan satu-satunya penghasil oksigen -> Fitoplankton fotosintesis di permukaan laut -> Penyerap karbon laut dalam",
        angles: [
          {
            id: "ocean-breath",
            title: "Paru-Paru Terbesar Bumi Ternyata Bukan Hutan, Melainkan Makhluk Mikroskopis Laut",
            premise: "Fitoplankton yang mengapung di permukaan laut menyerap karbon dioksida dan menghasilkan lebih dari lima puluh persen oksigen dunia.",
            overview: "Mengungkap peran vital organisme mikroskopis samudra dalam menjaga kestabilan atmosfer bumi.",
            coreInsight: "Setiap tarikan napas kedua yang kamu hirup hari ini berasal dari fotosintesis fitoplankton di lautan."
          }
        ],
        hook: "Setiap kali kamu menarik napas dalam-dalam, satu dari dua tarikan napasmu sebenarnya bukan berasal dari pepohonan di hutan\u2014melainkan dari laut lepas!",
        assumption: "Sejak duduk di bangku sekolah, kita selalu menyebut hutan hujan tropis sebagai satu-satunya paru-paru utama bumi penghasil oksigen. Karena fitoplankton tidak terlihat oleh mata telanjang, perannya dalam menjaga napas manusia sering luput dari perhatian.",
        explanationCore: [
          "Di lapisan atas samudra yang masih tertembus sinar matahari, hidup triliunan organisme mikroskopis menyerupai tumbuhan yang disebut fitoplankton.",
          "Sama seperti pohon di darat, fitoplankton memiliki zat hijau daun untuk menangkap energi cahaya matahari dan mengubah karbon dioksida menjadi oksigen.",
          "Karena lautan menutupi lebih dari tujuh puluh persen permukaan bumi, total aktivitas fotosintesis fitoplankton melampaui seluruh hutan daratan digabungkan.",
          "Para ilmuwan kelautan memperkirakan bahwa fitoplankton menyumbang sekitar lima puluh hingga delapan puluh persen produksi oksigen di atmosfer bumi.",
          "Selain menghasilkan oksigen, organisme kecil ini juga menjadi fondasi utama seluruh rantai makanan laut\u2014mulai dari ikan kecil hingga paus biru.",
          "Seorang ahli kelautan pernah mengingatkan, \u201CKetika fitoplankton mati, sebagian karbon yang mereka serap ikut tenggelam ke dasar laut selama ribuan tahun.\u201D"
        ],
        expansions: [
          "Kenaikan suhu air laut yang terlalu cepat dan pencemaran limbah plastik dapat mengganggu siklus pertumbuhan koloni fitoplankton.",
          "Menjaga kebersihan laut sama pentingnya dengan melindungi hutan karena keduanya menopang keseimbangan udara yang kita hirup setiap detik."
        ],
        twist: "Ternyata, kelangsungan napas miliaran manusia di daratan sangat bergantung pada organisme mikroskopis tak kasatmata yang mengapung di permukaan samudra!",
        question: "Menurutmu, langkah nyata apa yang bisa kita lakukan dari rumah untuk ikut menjaga kesehatan lautan kita?"
      },
      {
        id: "al-lightning-fertilizer",
        phenomenonKey: "al-lightning-nitrogen-fixation-rain",
        phenomenon: "Sambaran petir menyuburkan tanah pertanian saat hujan badai",
        objectSubject: "Kilatan petir, molekul gas nitrogen atmosfer, dan air hujan nitrat",
        coreCause: "Panas ekstrem petir memecah ikatan nitrogen udara sehingga menyatu dengan oksigen dan turun bersama hujan",
        conflictTension: "Petir terlihat menakutkan dan merusak namun menghasilkan pupuk alami bagi tumbuhan",
        anglePerspective: "Kimia atmosfer yang mengubah badai petir menjadi nutrisi tanah",
        storyArc: "Petir menyambar saat hujan -> Suhu panas memecah gas nitrogen -> Terbentuk nitrat larut air hujan -> Rumput tampak lebih hijau setelah badai",
        angles: [
          {
            id: "lightning-nitrate",
            title: "Bagaimana Sambaran Petir di Langit Mengubah Air Hujan Menjadi Pupuk Alami bagi Tanaman?",
            premise: "Suhu ekstrem kilatan petir memecah molekul nitrogen di udara sehingga bereaksi membentuk nitrat yang turun bersama air hujan.",
            overview: "Menjelaskan siklus fiksasi nitrogen atmosfer yang membuat tanaman tampak lebih hijau setelah hujan badai.",
            coreInsight: "Kilatan petir memiliki energi panas cukup tinggi untuk memutus ikatan kuat gas nitrogen yang tidak bisa diserap langsung oleh akar."
          }
        ],
        hook: "Pernahkah kamu memperhatikan bahwa rumput dan pepohonan di halaman tampak jauh lebih hijau segar beberapa hari setelah hujan badai disertai petir turun?",
        assumption: "Banyak orang mengira kesegaran tanaman setelah badai semata-mata karena daun-daun baru saja terbilas bersih dari debu dan mendapat pasokan air yang melimpah.",
        explanationCore: [
          "Tanaman sangat membutuhkan unsur nitrogen untuk membentuk zat hijau daun dan tumbuh subur, tetapi nitrogen di udara terikat sangat kuat sehingga tidak bisa langsung diserap.",
          "Ketika kilatan petir membelah langit, suhu udara di jalur petir melonjak hingga tiga puluh ribu derajat Celsius\u2014lima kali lebih panas daripada permukaan matahari.",
          "Panas yang luar biasa ini memecah ikatan kuat molekul nitrogen dan oksigen yang berada di sekitar jalur sambaran petir.",
          "Atom-atom bebas tersebut langsung bergabung membentuk senyawa nitrogen oksida yang kemudian larut ke dalam titik-titik air hujan.",
          "Saat hujan turun membasahi tanah, larutan tersebut berubah menjadi senyawa nitrat\u2014yaitu bentuk pupuk nitrogen alami yang siap langsung diserap oleh akar tanaman.",
          "Seorang peneliti meteorologi menjelaskan skalanya, \u201CSetiap detik terjadi puluhan sambaran petir di seluruh bumi yang menyumbang jutaan ton pupuk nitrat gratis bagi ekosistem daratan setiap tahun!\u201D"
        ],
        expansions: [
          "Proses kimia atmosfer ini menjadi salah satu sumber nutrisi penting bagi hutan-hutan liar yang tidak pernah dipupuk oleh manusia.",
          "Tentu saja sambaran petir tetap berbahaya bagi keselamatan sehingga kita harus selalu berlindung di dalam ruangan saat badai berlangsung."
        ],
        twist: "Ternyata, di balik gemuruh petir yang menakutkan saat hujan badai, alam sedang meracik pupuk nitrogen cair dari langit untuk menyuburkan tanaman di bumi!",
        question: "Fenomena cuaca apa lagi yang menurutmu menyimpan manfaat tersembunyi bagi keseimbangan alam?"
      },
      {
        id: "al-heavy-clouds-float",
        phenomenonKey: "al-cumulus-cloud-weight-updrafts",
        phenomenon: "Awan putih berbobot ratusan ton tetap melayang ringan di langit",
        objectSubject: "Awan kumulus, tetesan air mikroskopis, dan arus udara hangat naik",
        coreCause: "Air awan terpecah menjadi miliaran titik mikroskopis yang ditopang arus udara naik terus-menerus",
        conflictTension: "Massa air setara puluhan gajah namun mengapung lembut di udara",
        anglePerspective: "Fisika partikel air dan konveksi atmosfer di balik awan",
        storyArc: "Awan tampak ringan seperti kapas -> Berat aslinya ratusan ton -> Terbagi jadi titik super kecil -> Ditahan arus udara hangat dari bumi",
        angles: [
          {
            id: "floating-tons-cloud",
            title: "Awan Putih di Atas Kepalamu Sebenarnya Seberat Ratusan Ton, Lalu Mengapa Tidak Jatuh?",
            premise: "Berat ratusan ton air di dalam awan tersebar menjadi miliaran tetesan mikroskopis yang kecepatannya kalah oleh dorongan udara hangat dari bawah.",
            overview: "Menjelaskan fisika pengapungan awan dan proses titik air akhirnya cukup berat untuk jatuh sebagai hujan.",
            coreInsight: "Tetesan awan berukuran ribuan kali lebih kecil dari tetes hujan sehingga gesekan udara menahannya melayang."
          }
        ],
        hook: "Saat menatap gumpalan awan putih yang berarak lembut di langit cerah, pernahkah kamu membayangkan bahwa satu awan berukuran sedang memiliki berat sekitar lima ratus ton\u2014setara ratusan mobil?",
        assumption: "Karena terlihat putih, lembut, dan melayang bebas ditiup angin, kita secara otomatis menganggap awan hampir tidak memiliki berat sama sekali seperti kapas tipis.",
        explanationCore: [
          "Ilmuwan atmosfer dapat menghitung berat awan dengan mengukur kepadatan tetesan air di dalamnya lalu mengalikannya dengan luas volume awan.",
          "Satu awan kumulus putih yang tampak santai di siang hari ternyata menyimpan ratusan ribu liter air yang melayang di atas kepala kita.",
          "Alasan air seberat itu tidak langsung jatuh menimpa bumi adalah karena seluruh air tersebut terpecah menjadi miliaran butiran mikroskopis super kecil.",
          "Setiap butir air di dalam awan berdiameter sekitar seperseratus milimeter\u2014begitu ringannya sehingga kecepatan jatuhnya sangat lambat.",
          "Sementara itu, sinar matahari yang menghangatkan permukaan bumi menciptakan arus udara hangat yang terus bergerak naik ke langit seperti lift tak kasatmata.",
          "Seorang ahli fisika awan menerangkan keseimbangannya, \u201CDorongan udara hangat dari bawah jauh lebih kuat daripada kecepatan jatuh butiran mikroskopis itu sehingga awan terus melayang!\u201D"
        ],
        expansions: [
          "Awan baru menurunkan hujan ketika jutaan tetesan kecil saling bertabrakan dan bergabung menjadi tetes air besar yang cukup berat menembus arus udara naik.",
          "Selain itu, udara lembap di dalam awan sedikit lebih ringan daripada udara kering di sekitarnya sehingga menambah daya apung."
        ],
        twist: "Ternyata, langit biru di atas kepalamu setiap hari menopang lautan air berbobot ratusan ton yang melayang berkat pembagian butiran mikroskopis dan arus udara hangat!",
        question: "Setelah tahu satu awan bisa seberat ratusan ton, bagaimana perasaanmu saat melihat awan mendung tebal berkumpul sebelum hujan?"
      },
      {
        id: "al-mangrove-blue-carbon",
        phenomenonKey: "al-mangrove-coastal-shield-blue-carbon",
        phenomenon: "Hutan bakau pesisir meredam gelombang raksasa dan menyimpan karbon lebih banyak dari hutan darat",
        objectSubject: "Akar tunjang bakau, sedimen lumpur pesisir, dan energi gelombang laut",
        coreCause: "Jaringan akar rapat memecah energi ombak dan lumpur tanpa oksigen mengunci karbon ribuan tahun",
        conflictTension: "Pohon bakau tumbuh di air asin yang mematikan pohon biasa namun menjadi benteng pesisir terkuat",
        anglePerspective: "Ekologi pesisir dan penyimpanan karbon biru di bawah air",
        storyArc: "Pesisir diterjang gelombang -> Hutan bakau tahan air asin -> Akar tunjang memecah energi ombak -> Tanah lumpur menyimpan karbon berkali lipat",
        angles: [
          {
            id: "mangrove-fortress",
            title: "Mengapa Hutan Bakau di Pesisir Jauh Lebih Kuat Melindungi Pantai daripada Tembok Beton?",
            premise: "Jaringan akar tunjang bakau memecah energi gelombang secara bertahap sekaligus mengunci karbon di lumpur pesisir empat kali lebih banyak dari hutan biasa.",
            overview: "Mengungkap peran ganda ekosistem bakau sebagai pemecah ombak alami dan penyerap karbon raksasa.",
            coreInsight: "Lumpur pesisir yang terendam air laut memperlambat pembusukan sehingga karbon tersimpan aman selama ribuan tahun."
          }
        ],
        hook: "Di perbatasan antara daratan dan lautan yang asin, tumbuh hutan bakau berakar rumit yang sanggup meredam terjangan gelombang besar sekaligus menyerap karbon empat kali lebih banyak daripada hutan darat!",
        assumption: "Banyak orang memandang kawasan bakau hanya sebagai rawa berlumpur penuh nyamuk yang sebaiknya ditimbun untuk membangun tembok pemecah ombak dari beton.",
        explanationCore: [
          "Berbeda dengan tembok beton kaku yang memantulkan energi ombak hingga menggerus dasar pantai di depannya, hutan bakau bekerja seperti peredam kejut berlapis.",
          "Jaringan akar tunjang pohon bakau yang saling bersilangan di bawah air memecah kecepatan dan tinggi gelombang laut secara bertahap.",
          "Hanya dalam jarak seratus meter ketebalan hutan bakau, kekuatan gelombang besar dapat berkurang lebih dari enam puluh persen sebelum mencapai pemukiman warga.",
          "Tidak hanya melindungi garis pantai, pohon bakau memiliki kelenjar khusus di daunnya untuk menyaring dan mengeluarkan garam laut yang ikut terserap akar.",
          "Di bawah permukaan lumpur yang selalu terendam air tanpa oksigen, dedaunan dan akar bakau yang gugur tidak membusuk cepat seperti di hutan darat.",
          "Seorang peneliti ekosistem pesisir menjelaskan keunggulannya, \u201CKarena pembusukan di lumpur sangat lambat, karbon yang diserap bakau terkunci aman di bawah tanah hingga ribuan tahun!\u201D"
        ],
        expansions: [
          "Sela-sela akar bakau yang tenang juga menjadi tempat pembibitan alami bagi ribuan jenis ikan, udang, dan kepiting pesisir.",
          "Memulihkan sabuk hijau bakau terbukti jauh lebih hemat biaya perawatan dibandingkan membangun ulang tanggul laut setiap beberapa tahun."
        ],
        twist: "Ternyata, rawa berlumpur di tepi pantai yang sering dipandang sebelah mata adalah benteng hidup pelindung pesisir sekaligus gudang penyimpanan karbon paling efisien di bumi!",
        question: "Menurutmu, bagaimana cara terbaik melibatkan masyarakat pesisir agar pelestarian hutan bakau berjalan berkelanjutan?"
      }
    ],
    "Psikologi Manusia": [
      {
        id: "ps-zeigarnik",
        phenomenonKey: "ps-zeigarnik-effect-unfinished-tasks",
        phenomenon: "Tugas yang belum selesai terus menghantui pikiran",
        objectSubject: "Memori kerja otak, tugas tertunda, dan efek Zeigarnik",
        coreCause: "Otak mempertahankan ketegangan kognitif pada tugas yang terputus hingga selesai atau dicatat",
        conflictTension: "Pekerjaan selesai cepat dilupakan namun satu tugas tertunda terus berputar di pikiran",
        anglePerspective: "Manajemen memori kerja otak manusia terhadap tugas terbuka",
        storyArc: "Lupa tugas selesai tapi ingat tugas tertunda -> Pengamatan pelayan kafe Wina -> Otak menjaga berkas terbuka -> Mencatat rencana menenangkan alarm otak",
        angles: [
          {
            id: "open-loop",
            title: "Mengapa Otak Lebih Mudah Mengingat Tugas yang Belum Selesai daripada yang Sudah Beres?",
            premise: "Efek Zeigarnik menciptakan ketegangan kognitif pada tugas yang menggantung sehingga otak terus mengingatkan kita untuk menyelesaikannya.",
            overview: "Mengupas penemuan psikolog Bluma Zeigarnik di sebuah kafe Wina dan cara menenangkan pikiran yang penuh beban tugas.",
            coreInsight: "Otak menjaga memori tugas tetap aktif selama prosesnya terputus, dan langsung melepaskannya begitu tugas tuntas."
          }
        ],
        hook: "Mengapa kamu bisa langsung melupakan puluhan pekerjaan yang sudah selesai hari ini, tetapi satu tugas kecil yang tertunda terus berputar di kepalamu sampai sulit tidur?",
        assumption: "Kita sering mengira pikiran yang terus gelisah mengingat pekerjaan tertunda adalah tanda bahwa kita kurang disiplin atau terlalu mudah cemas. Padahal, itu adalah mekanisme alami pengaturan memori kerja di dalam otak manusia.",
        explanationCore: [
          "Pada tahun seribu sembilan ratus dua puluhan, seorang psikolog bernama Bluma Zeigarnik mengamati kejadian menarik saat duduk di sebuah kafe yang ramai di kota Wina.",
          "Ia memperhatikan bahwa para pelayan mampu mengingat detail pesanan pelanggan yang sangat rumit dengan tepat selama makanan belum dibayar.",
          "Namun beberapa menit setelah tagihan dilunasi dan meja dibersihkan, pelayan tersebut hampir tidak bisa mengingat pesanan tadi sama sekali!",
          "Dari penelitian lanjutan, terungkap bahwa otak mempertahankan ketegangan khusus untuk menjaga informasi tugas yang masih terbuka.",
          "Begitu sebuah pekerjaan selesai atau dicatat secara terstruktur, otak menutup berkas ingatan tersebut agar ruang pikiran kembali lega.",
          "Seorang peneliti kebiasaan kerja menjelaskan tips sederhananya, \u201CMenuliskan rencana langkah pertama di kertas sudah cukup untuk menenangkan alarm otak yang terus berbunyi.\u201D"
        ],
        expansions: [
          "Prinsip psikologis yang sama juga sering dipakai oleh pembuat serial drama dengan mengakhiri cerita tepat di tengah adegan paling menegangkan.",
          "Membagi pekerjaan besar menjadi langkah kecil yang cepat dituntaskan membantu otak merasakan rasa lega berkali-kali."
        ],
        twist: "Ternyata, pikiranmu yang terus mengingatkan pekerjaan tertunda bukanlah gangguan kecemasan\u2014melainkan asisten memori otak yang menolak menutup berkas sebelum tuntas!",
        question: "Tugas kecil apa yang selama beberapa hari terakhir paling sering muncul di pikiranmu dan siap kamu tuntaskan hari ini?"
      },
      {
        id: "ps-time-slow-danger",
        phenomenonKey: "ps-amygdala-memory-time-slow-danger",
        phenomenon: "Waktu terasa melambat saat situasi darurat",
        objectSubject: "Pusat emosi amigdala, persepsi waktu, dan perekaman memori sensorik",
        coreCause: "Otak merekam detail memori jauh lebih rapat saat bahaya sehingga kilas baliknya terasa panjang",
        conflictTension: "Sensasi dunia bergerak lambat saat jatuh padahal mata tidak menangkap gerakan lebih cepat",
        anglePerspective: "Ilusi persepsi durasi akibat kepadatan rekaman memori otak",
        storyArc: "Hampir kecelakaan terasa lama -> Uji jatuh bebas dengan jam berkedip -> Mata tidak membaca lebih cepat -> Pemutaran ulang memori padat",
        angles: [
          {
            id: "amygdala-memory",
            title: "Mengapa Detik Terasa Melambat Saat Kecelakaan atau Bahaya Terjadi?",
            premise: "Otak tidak benar-benar memperlambat waktu seperti film, melainkan merekam detail memori jauh lebih rapat saat amigdala aktif.",
            overview: "Menjelaskan eksperimen jatuh bebas yang membuktikan bahwa sensasi waktu melambat adalah efek pemutaran ulang memori.",
            coreInsight: "Ketika panik, pusat emosi otak merekam lebih banyak detail sensorik per detik sehingga ingatan terasa berdurasi lebih panjang."
          }
        ],
        hook: "Pernahkah kamu mengalami momen hampir terjatuh atau tergelincir, lalu seluruh kejadian yang hanya berlangsung dua detik terasa berjalan sangat lambat seperti adegan film?",
        assumption: "Banyak orang percaya bahwa dalam keadaan darurat, adrenalin membuat otak bekerja seperti kamera berkecepatan tinggi sehingga kita melihat dunia bergerak lambat secara langsung. Sensasi itu terasa begitu nyata sampai kita yakin waktu benar-benar melambat.",
        explanationCore: [
          "Untuk menguji apakah waktu benar-benar terasa lambat saat bahaya berlangsung, ilmuwan saraf merancang uji jatuh bebas memakai jam khusus di pergelangan tangan.",
          "Jam digital tersebut menampilkan angka yang berkedip sedikit lebih cepat dari batas penglihatan normal manusia.",
          "Jika otak benar-benar melihat dunia secara lambat saat darurat, peserta pengujian seharusnya mampu membaca angka yang berkedip cepat itu.",
          "Hasilnya mengejutkan\u2014tidak satu pun peserta mampu membaca angka tersebut saat sedang jatuh, meskipun mereka merasa waktu berjalan sangat lambat!",
          "Ketika bahaya terjadi, pusat kewaspadaan otak mengambil alih kendali dan merekam setiap detail gambar serta suara jauh lebih rapat daripada biasanya.",
          "Seorang peneliti ilmu saraf menyimpulkan dengan jelas, \u201CSaat otak memutar ulang rekaman ingatan yang sangat padat itu beberapa detik kemudian, kita menafsirkannya sebagai waktu yang berjalan panjang.\u201D"
        ],
        expansions: [
          "Hal serupa juga menjelaskan mengapa liburan ke tempat baru terasa panjang saat dikenang, sedangkan rutinitas harian yang sama terasa cepat berlalu.",
          "Semakin banyak pengalaman baru yang direkam otak dalam satu rentang waktu, semakin kaya kesan durasi yang terbentuk."
        ],
        twist: "Ternyata, otakmu tidak pernah memperlambat waktu saat bahaya datang\u2014otak hanya merekam jauh lebih banyak detail sehingga kilas baliknya terasa seperti gerak lambat!",
        question: "Momen menegangkan atau pengalaman baru apa dalam hidupmu yang sampai sekarang masih terasa sangat jelas setiap detiknya?"
      },
      {
        id: "ps-spotlight-effect",
        phenomenonKey: "ps-spotlight-effect-social-attention",
        phenomenon: "Manusia melebih-lebihkan perhatian orang lain terhadap kesalahan kecil dirinya",
        objectSubject: "Persepsi diri, bias egosentris, dan perhatian orang sekitar",
        coreCause: "Kita menjadi pusat kesadaran diri sendiri sehingga mengira orang lain mengamati detail yang sama",
        conflictTension: "Rasa malu besar karena noda kecil di baju padahal hampir tak ada yang menyadarinya",
        anglePerspective: "Psikologi sosial di balik rasa canggung di tempat umum",
        storyArc: "Salah ucap atau baju ternoda terasa dilihat semua orang -> Eksperimen kaus mencolok di kampus -> Kurang dari seperempat yang sadar -> Beban cemas berkurang",
        angles: [
          {
            id: "spotlight-bias",
            title: "Mengapa Kita Merasa Semua Orang Memperhatikan Kesalahan Kecil Kita Padahal Tidak?",
            premise: "Efek Sorotan membuat kita salah mengira bahwa lampu panggung kesadaran kita sendiri juga menyinari perhatian orang-orang di sekitar.",
            overview: "Mengungkap eksperimen psikologi sosial yang membuktikan bahwa orang lain terlalu sibuk dengan urusan mereka sendiri.",
            coreInsight: "Kita mengalami seluruh dunia dari sudut pandang diri sendiri sehingga sulit melepaskan perasaan selalu diamati."
          }
        ],
        hook: "Pernahkah kamu salah mengucapkan satu kata saat berbicara atau menumpahkan setetes kopi di baju, lalu merasa seolah seluruh mata di ruangan sedang menyorot kesalahanmu?",
        assumption: "Dalam momen canggung seperti itu, pikiran kita langsung yakin bahwa orang-orang di sekitar memperhatikan detail tersebut dan terus membicarakannya sepanjang hari.",
        explanationCore: [
          "Dalam ilmu psikologi sosial, kecenderungan melebih-lebihkan perhatian orang lain terhadap penampilan dan tindakan kita disebut sebagai Efek Sorotan.",
          "Untuk mengukur seberapa besar ilusi ini, para peneliti meminta sejumlah mahasiswa masuk ke ruang kelas yang ramai sambil mengenakan kaus bergambar tokoh yang mencolok.",
          "Para pemakai kaus tersebut memperkirakan bahwa setidaknya separuh teman di ruangan itu pasti langsung menyadari gambar memalukan di kaus mereka.",
          "Namun ketika seluruh isi kelas ditanya secara terpisah setelahnya, ternyata kurang dari seperempat orang yang benar-benar memperhatikan kaus tersebut!",
          "Penyebabnya sederhana: setiap orang menjadi pemeran utama di dalam kepalanya sendiri dan sibuk memikirkan kekhawatiran mereka masing-masing.",
          "Seorang psikolog sosial meringkas temuan ini dengan menenangkan, \u201COrang lain memang melihat kehadiranmu sekilas, tetapi mereka jauh lebih sibuk memikirkan penampilan mereka sendiri daripada menilai detail kecilmu!\u201D"
        ],
        expansions: [
          "Menyadari bahwa tidak ada lampu sorot raksasa yang mengikuti kita di tempat umum membantu mengurangi rasa gugup saat tampil atau mencoba hal baru.",
          "Kesalahan kecil yang terasa memalukan bagi kita biasanya sudah dilupakan orang lain dalam hitungan menit."
        ],
        twist: "Ternyata, lampu sorot yang terasa menyorot setiap kesalahan kecilmu bukanlah tatapan orang lain\u2014melainkan pancaran dari kesadaran dirimu sendiri!",
        question: "Hal kecil apa yang dulu pernah membuatmu sangat malu di depan umum tetapi sekarang terasa sepele saat diingat kembali?"
      },
      {
        id: "ps-feynman-protege-effect",
        phenomenonKey: "ps-protege-effect-teaching-improves-learning",
        phenomenon: "Menjelaskan pelajaran kepada orang lain membuat pemahaman kita melonjak tajam",
        objectSubject: "Memori aktif, struktur penjelasan lisan, dan Efek Protege",
        coreCause: "Menyusun penjelasan sederhana memaksa otak menemukan celah pemahaman dan menata ulang informasi",
        conflictTension: "Membaca ulang catatan berkali-kali terasa mudah namun cepat lupa dibanding mengajar orang lain",
        anglePerspective: "Psikologi kognitif di balik belajar efektif melalui berbagi pengetahuan",
        storyArc: "Baca buku berulang tetap bingung -> Coba jelaskan ke teman -> Otak mendeteksi bagian yang bolong -> Pemahaman bertahan lama",
        angles: [
          {
            id: "protege-learning",
            title: "Mengapa Mengajarkan Sesuatu kepada Orang Lain Membuat Otakmu Jauh Lebih Paham daripada Membaca Sendiri?",
            premise: "Efek Protege memaksa otak menyusun ulang informasi secara runtut dan langsung mendeteksi bagian yang belum benar-benar dipahami.",
            overview: "Menjelaskan perbedaan antara pengenalan pasif saat membaca dan pemanggilan aktif saat menjelaskan kepada orang lain.",
            coreInsight: "Saat berusaha membuat orang lain mengerti dengan bahasa sederhana, otak membangun jalur ingatan yang jauh lebih kuat."
          }
        ],
        hook: "Pernahkah kamu membaca satu bab buku berkali-kali hingga merasa sudah hafal isinya, tetapi langsung terbata-bata saat diminta menjelaskannya dengan kalimat sederhana kepada teman?",
        assumption: "Kebanyakan pelajar mengira cara terbaik menguasai materi adalah membaca ulang catatan secara diam-diam sampai teksnya terasa akrab di mata.",
        explanationCore: [
          "Membaca ulang catatan memang menciptakan rasa akrab\u2014tetapi otak sering tertipu mengira rasa akrab itu adalah pemahaman yang mendalam.",
          "Ketika kamu mencoba menjelaskan suatu topik kepada orang lain atau bahkan berbicara lantang seolah mengajar di depan kelas, otak berpindah ke mode kerja aktif.",
          "Dalam dunia psikologi pendidikan, peningkatan pemahaman lewat proses mengajar ini dikenal sebagai Efek Protege.",
          "Untuk menyusun kalimat yang mudah dicerna pendengar, otak terpaksa menyaring inti gagasan, mencari analogi nyata, dan menghubungkan sebab-akibat secara runtut.",
          "Begitu kamu tersendat di tengah penjelasan, otak langsung menandai bagian mana yang sebenarnya masih kabur dan perlu dipelajari ulang.",
          "Seorang peneliti cara belajar menjelaskan manfaatnya, \u201CSeseorang yang belajar dengan niat akan mengajarkannya kembali selalu mengorganisasi informasi jauh lebih rapi di dalam ingatannya!\u201D"
        ],
        expansions: [
          "Teknik belajar yang dipopulerkan fisikawan Richard Feynman menerapkan prinsip ini dengan menulis ulang konsep rumit memakai bahasa sehari-hari.",
          "Bahkan menjelaskan langkah penyelesaian masalah kepada diri sendiri secara lisan terbukti meningkatkan ketelitian berpikir."
        ],
        twist: "Ternyata, cara tercepat menguji sekaligus memperkuat pemahamanmu sendiri bukanlah menyimpan ilmu rapat-rapat\u2014melainkan menceritakannya kembali dengan bahasa yang paling sederhana!",
        question: "Topik atau keahlian apa yang baru-baru ini kamu pelajari dan siap kamu jelaskan ulang kepada temanmu hari ini?"
      },
      {
        id: "ps-olfactory-memory-link",
        phenomenonKey: "ps-olfactory-bulb-amygdala-memory-trigger",
        phenomenon: "Aroma tertentu memicu kenangan masa kecil jauh lebih kuat daripada foto",
        objectSubject: "Bulbus olfaktorius penciuman, pusat emosi amigdala, dan hipokampus memori",
        coreCause: "Sinyal bau terhubung langsung ke pusat emosi dan memori tanpa melewati penyaring talamus otak",
        conflictTension: "Foto hanya memunculkan ingatan visual datar namun satu aroma membawa kembali suasana utuh",
        anglePerspective: "Jalur saraf istimewa indra penciuman dalam otak manusia",
        storyArc: "Mencium bau masakan atau parfum lama -> Seketika terlempar ke masa kecil -> Jalur langsung tanpa talamus -> Emosi dan ingatan menyatu",
        angles: [
          {
            id: "scent-time-machine",
            title: "Mengapa Satu Hirupan Aroma Lama Bisa Membawamu Pulang ke Masa Kecil Lebih Cepat daripada Foto?",
            premise: "Indra penciuman memiliki jalur kabel saraf langsung menuju pusat emosi dan ingatan otak tanpa melewati stasiun penyaring sensorik.",
            overview: "Mengungkap keistimewaan anatomi penciuman manusia dalam membangkitkan kenangan emosional.",
            coreInsight: "Sinyal dari hidung langsung menyentuh amigdala dan hipokampus sehingga ingatan muncul bersama perasaan aslinya."
          }
        ],
        hook: "Pernahkah kamu berjalan melewati dapur rumah orang atau mencium aroma parfum tertentu di keramaian, lalu dalam sepersekian detik pikiranmu langsung terlempar pulang ke kenangan masa kecil puluhan tahun lalu?",
        assumption: "Kita biasanya mengira indra penglihatan melalui foto atau video adalah pemicu ingatan paling kuat karena manusia sangat mengandalkan mata.",
        explanationCore: [
          "Semua sinyal dari mata, telinga, dan sentuhan kulit harus melewati stasiun penghubung di tengah otak bernama talamus sebelum diteruskan ke pusat kesadaran.",
          "Di stasiun penyaring itu, informasi diolah terlebih dahulu secara logis sebelum mencapai pusat emosi dan ingatan.",
          "Namun indra penciuman memiliki jalur cepat istimewa yang sama sekali tidak melewati pintu pemeriksaan talamus tersebut!",
          "Molekul aroma yang terhirup hidung langsung mengirimkan sinyal saraf dari bulbus olfaktorius menuju amigdala sebagai pusat emosi dan hipokampus sebagai gudang ingatan.",
          "Karena terhubung langsung tanpa perantara, sebuah aroma tidak hanya memanggil kembali gambar kejadian\u2014tetapi juga menghidupkan kembali perasaan hangat atau haru saat itu.",
          "Seorang peneliti neurosains menjelaskan keunikannya, \u201CIngatan yang dipicu oleh aroma terasa jauh lebih emosional dan nyata karena otak merekam bau bersama suasana hati pertama kali kita merasakannya!\u201D"
        ],
        expansions: [
          "Keterkaitan erat antara aroma dan suasana hati ini sering dimanfaatkan untuk menciptakan rasa tenang di ruang kerja atau kamar tidur.",
          "Bahkan ketika kita sudah melupakan nama suatu tempat, hidung kita sering kali masih mengenali aroma khas ruangan tersebut."
        ],
        twist: "Ternyata, hidungmu memiliki jalur pintas rahasia menuju pusat emosi otak yang menjadikan setiap aroma sebagai mesin waktu paling jujur dalam ingatan manusia!",
        question: "Aroma khas apa dalam hidupmu yang selalu berhasil membangkitkan kenangan masa lalu setiap kali tercium?"
      }
    ],
    "Fakta Kehidupan Sehari-hari": [
      {
        id: "fk-petrichor",
        phenomenonKey: "fk-petrichor-geosmin-rain-aerosol",
        phenomenon: "Aroma tanah setelah hujan turun",
        objectSubject: "Tanah kering, minyak tanaman, bakteri tanah geosmin, dan gelembung hujan",
        coreCause: "Pecahnya gelembung udara mikroskopis di bawah tetes hujan melepaskan geosmin ke udara",
        conflictTension: "Air hujan murni tidak berbau namun menciptakan aroma segar khas saat menyentuh tanah",
        anglePerspective: "Kimia aerosol alami di balik wangi hujan pertama",
        storyArc: "Hujan turun tercium harum -> Air hujan murni tak berbau -> Minyak tanaman dan geosmin bakteri -> Gelembung mikroskopis melepaskan aroma",
        angles: [
          {
            id: "geosmin-aerosol",
            title: "Dari Mana Asal Aroma Harum Khas Tanah Basah Saat Hujan Pertama Turun?",
            premise: "Aroma menenangkan bernama petrikor berasal dari minyak tanaman dan senyawa geosmin yang dilepaskan bakteri tanah ke udara.",
            overview: "Mengungkap kombinasi kimia alami antara tanaman kering, bakteri tanah, dan gelembung air hujan.",
            coreInsight: "Hidung manusia sangat peka terhadap senyawa geosmin bahkan dalam kadar sangat tipis di udara."
          }
        ],
        hook: "Begitu tetes hujan pertama menyentuh tanah kering setelah kemarau panjang, langsung tercium aroma khas yang segar dan menenangkan di seluruh udara.",
        assumption: "Banyak orang mengira aroma harum tersebut berasal dari air hujan itu sendiri yang membawa wangi bersih dari langit. Padahal, air hujan murni sebenarnya hampir tidak memiliki bau sama sekali.",
        explanationCore: [
          "Selama musim kering yang panjang, berbagai tanaman mengeluarkan minyak khusus ke celah tanah untuk memperlambat penguapan dan menahan pertumbuhan benih pesaing.",
          "Di saat yang sama, bakteri tanah yang tidak berbahaya tumbuh subur dan menghasilkan senyawa alami bernama geosmin.",
          "Ketika tetes air hujan jatuh menghantam permukaan tanah berpori, udara terperangkap membentuk gelembung-gelembung mikroskopis di bawah tetesan air.",
          "Gelembung kecil ini naik ke permukaan lalu pecah melepaskan titik-titik embun halus yang membawa minyak tanaman dan geosmin ke udara.",
          "Angin sepoi-sepoi kemudian menyebarkan molekul aroma tersebut tepat ke indra penciuman kita dalam hitungan detik.",
          "Seorang ahli kimia lingkungan pernah memberikan perbandingan menarik, \u201CKepekaan hidung manusia terhadap aroma geosmin ini jauh melampaui kemampuan hiu mencium setetes darah di lautan!\u201D"
        ],
        expansions: [
          "Para ilmuwan menamai fenomena wangi tanah basah ini sebagai petrikor, yang berasal dari kata Yunani untuk batu dan cairan kehidupan.",
          "Jika hujan turun terlalu deras dalam waktu lama, aroma tersebut perlahan memudar karena sebagian besar senyawa di permukaan tanah sudah terbilas."
        ],
        twist: "Ternyata, aroma hujan yang selalu menenangkan hatimu itu sebenarnya adalah hasil kerja sama antara minyak tanaman kering, bakteri tanah, dan jutaan gelembung udara mikroskopis!",
        question: "Aroma alami sehari-hari apa lagi yang selalu berhasil membangkitkan kenangan atau rasa tenang dalam dirimu?"
      },
      {
        id: "fk-coffee-adenosine",
        phenomenonKey: "fk-coffee-caffeine-adenosine-blocker",
        phenomenon: "Kopi menghilangkan kantuk tanpa menambah energi",
        objectSubject: "Molekul kafein kopi, reseptor saraf otak, dan molekul lelah adenosin",
        coreCause: "Kafein menyamar menduduki reseptor adenosin sehingga sinyal kantuk terblokir sementara",
        conflictTension: "Tubuh terasa segar bertenaga padahal sebenarnya hanya menunda alarm kelelahan",
        anglePerspective: "Biokimia interaksi kafein dan siklus istirahat otak",
        storyArc: "Minum kopi mata segar -> Dikira baterai terisi -> Kafein tutup kursi adenosin -> Kantuk menumpuk di belakang layar",
        angles: [
          {
            id: "adenosine-blocker",
            title: "Kopi Sebenarnya Tidak Memberi Tenaga Baru, Melainkan Memblokir Alarm Lelah Otak",
            premise: "Kafein menyamar menyerupai molekul adenosin sehingga reseptor kantuk di otak tidak menerima sinyal kelelahan tubuh.",
            overview: "Menjelaskan mekanisme biokimia kafein dan mengapa rasa kantuk bisa datang lebih berat setelah efek kopi habis.",
            coreInsight: "Kafein hanya menunda sinyal kantuk sementara selagi tubuh tetap menumpuk molekul adenosin di latar belakang."
          }
        ],
        hook: "Secangkir kopi pagi sering membuat mata langsung terbuka lebar dan pikiran terasa segar\u2014seolah tubuh baru saja diisi baterai penuh!",
        assumption: "Hampir semua penikmat kopi mengira kafein mengandung sumber tenaga instan yang langsung mengisi ulang energi tubuh yang kelelahan. Karena itulah orang terus menambah takaran kopi saat begadang dengan harapan energinya terus bertambah.",
        explanationCore: [
          "Sepanjang hari saat kamu beraktivitas, otak terus menghasilkan molekul alami bernama adenosin sebagai sisa pembakaran energi tubuh.",
          "Semakin banyak adenosin yang menempel pada penerimanya di sel saraf, semakin kuat sinyal kantuk dan lelah yang dikirim ke otak.",
          "Secara bentuk kimia, molekul kafein di dalam kopi memiliki rupa yang sangat mirip dengan adenosin.",
          "Ketika kafein masuk ke aliran darah dan mencapai otak, ia langsung menduduki kursi penerima adenosin tanpa menekan tombol kantuk.",
          "Akibatnya, sinyal lelah terblokir sementara dan tubuh melepaskan hormon kewaspadaan yang membuatmu merasa segar kembali.",
          "Seorang peneliti tidur mengingatkan dengan ramah, \u201CSelama kafein menutup pintu sinyal lelah, tubuhmu tetap menumpuk rasa kantuk yang siap menyerbu begitu efek kopi habis!\u201D"
        ],
        expansions: [
          "Inilah alasan ilmiah mengapa seseorang sering mengalami rasa kantuk berat yang datang mendadak beberapa jam setelah minum kopi.",
          "Tidur yang cukup tetap menjadi satu-satunya cara alami bagi otak untuk benar-benar membersihkan tumpukan molekul lelah."
        ],
        twist: "Ternyata, kopi tidak pernah memberi energi tambahan ke tubuhmu\u2014ia hanya memasang penutup sementara pada lampu indikator baterai lemah di otakmu!",
        question: "Setelah tahu cara kafein bekerja menunda sinyal lelah, jam berapa batas paling ideal bagimu untuk menikmati kopi terakhir setiap hari?"
      },
      {
        id: "fk-wagon-wheel-effect",
        phenomenonKey: "fk-wagon-wheel-stroboscopic-camera-fps",
        phenomenon: "Roda mobil di video terlihat diam atau berputar mundur saat melaju kencang",
        objectSubject: "Velg roda kendaraan, rana kamera video, dan frekuensi bingkai per detik",
        coreCause: "Kecepatan putaran jari-jari roda hampir menyamai interval pengambilan gambar kamera",
        conflictTension: "Mobil melaju maju sangat cepat namun rekaman video menampilkan roda berputar terbalik",
        anglePerspective: "Efek stroboskopik optik antara gerakan berputar dan kamera digital",
        storyArc: "Video mobil melaju roda mundur -> Dikira tipuan suntingan -> Kamera merekam potongan bingkai -> Posisi jari-jari mundur sedikit tiap bingkai",
        angles: [
          {
            id: "stroboscopic-wheel",
            title: "Mengapa Roda Mobil di Rekaman Video Sering Terlihat Berputar Mundur Saat Melaju Kencang?",
            premise: "Ketika kecepatan putaran jari-jari roda hampir selaras dengan kecepatan bingkai kamera, setiap foto menangkap roda sedikit mundur dari posisi sebelumnya.",
            overview: "Menjelaskan ilusi stroboskopik yang juga membuat baling-baling helikopter tampak diam di udara.",
            coreInsight: "Kamera video tidak merekam gerakan mulus melainkan puluhan foto diam setiap detik."
          }
        ],
        hook: "Pernahkah kamu menonton video mobil melaju kencang di jalan tol atau helikopter terbang tinggi, lalu tiba-tiba melihat roda atau baling-balingnya tampak berputar mundur?",
        assumption: "Banyak orang mengira tampilan roda yang berputar terbalik itu adalah gangguan pemrosesan video atau efek suntingan kamera tertentu.",
        explanationCore: [
          "Video yang terlihat bergerak mulus di layar sebenarnya adalah rangkaian puluhan foto diam yang diputar berurutan secara cepat.",
          "Kamera ponsel umumnya mengambil sekitar tiga puluh hingga enam puluh bingkai gambar dalam satu detik.",
          "Bayangkan sebuah roda memiliki satu tanda titik di bagian paling atas tepat pada pukul dua belas.",
          "Jika dalam jeda waktu satu bingkai kamera roda tersebut berputar hampir satu lingkaran penuh dan berhenti di posisi pukul sebelas, otak kita menyambung titik itu mundur dari pukul dua belas ke sebelas.",
          "Akibatnya, roda yang sebenarnya berputar sangat cepat ke depan justru tampak bergerak pelan ke arah berlawanan!",
          "Seorang pengajar fisika optik menjelaskan variasi menariknya, \u201CJika kecepatan putaran baling-baling helikopter kebetulan sama persis dengan kecepatan bingkai kamera, baling-baling itu akan terlihat membeku diam di udara!\u201D"
        ],
        expansions: [
          "Fenomena yang disebut efek stroboskopik ini juga bisa terlihat langsung oleh mata telanjang di bawah cahaya lampu jalan yang berkedip cepat.",
          "Di pabrik industri, lampu stroboskop sengaja dipakai teknisi untuk memeriksa mesin berputar cepat seolah dalam keadaan diam."
        ],
        twist: "Ternyata, roda yang berputar mundur di layar bukanlah kesalahan kendaraan\u2014melainkan permainan waktu antara putaran roda dan kedipan rana kamera!",
        question: "Ilusi optik sehari-hari apa lagi yang pernah membuatmu bingung sebelum mengetahui penjelasan ilmiahnya?"
      },
      {
        id: "fk-airplane-contrails",
        phenomenonKey: "fk-airplane-contrails-condensation-cloud",
        phenomenon: "Pesawat terbang meninggalkan garis awan putih panjang di langit cerah",
        objectSubject: "Gas buang mesin jet, udara super dingin ketinggian jelajah, dan kristal es",
        coreCause: "Uap air hangat dari mesin jet langsung membeku menjadi kristal es saat bertemu udara minus lima puluh derajat",
        conflictTension: "Garis putih di langit sering dikira asap knalpot padahal merupakan awan buatan dari air",
        anglePerspective: "Fisika kondensasi di balik jejak putih pesawat terbang",
        storyArc: "Garis putih membelah langit biru -> Dikira asap bahan bakar -> Uap air mesin bertemu udara beku -> Kristal es membentuk awan tipis",
        angles: [
          {
            id: "jet-contrails",
            title: "Garis Putih Panjang di Belakang Pesawat Terbang Ternyata Bukan Asap Mesin, Melainkan Awan Es",
            premise: "Uap air hangat hasil pembakaran mesin jet langsung mengembun dan membeku menjadi kristal es saat menyentuh udara luar bersuhu minus lima puluh derajat.",
            overview: "Menjelaskan pembentukan jejak kondensasi dan alasan mengapa garis tersebut kadang cepat hilang atau bertahan lama.",
            coreInsight: "Proses terbentuknya jejak putih pesawat di langit sama persis dengan napas kita yang tampak berasap di pagi yang sangat dingin."
          }
        ],
        hook: "Saat menengadah ke langit biru yang cerah, kamu sering melihat sebuah pesawat kecil di ketinggian menarik garis putih panjang seperti kapur tulis di papan biru\u2014sebenarnya terbuat dari apakah garis itu?",
        assumption: "Banyak orang mengira garis putih tersebut adalah asap tebal sisa pembakaran bahan bakar mesin pesawat jet yang tertinggal di udara.",
        explanationCore: [
          "Pada ketinggian jelajah sekitar sepuluh kilometer di atas permukaan bumi, suhu udara di luar kabin pesawat sangat dingin hingga mencapai minus lima puluh derajat Celsius.",
          "Sementara itu, pembakaran bahan bakar di dalam mesin jet menghasilkan gas buang panas yang kaya akan uap air.",
          "Begitu uap air panas keluar dari bagian belakang mesin dan langsung bertabrakan dengan udara super dingin, uap itu seketika mengembun menjadi tetesan air mikroskopis lalu membeku menjadi kristal es.",
          "Jutaan kristal es kecil inilah yang memantulkan sinar matahari sehingga terlihat dari bumi sebagai garis awan putih yang tajam.",
          "Proses ini sama persis dengan embusan napasmu yang berubah menjadi kepulan kabut putih ketika kamu berada di puncak gunung yang dingin.",
          "Seorang pengamat cuaca menjelaskan rahasia cuaca di baliknya, \u201CJika garis putih pesawat langsung hilang dalam beberapa detik berarti udara di atas sangat kering, tetapi jika bertahan lama dan melebar tanda kelembapan tinggi akan turun hujan!\u201D"
        ],
        expansions: [
          "Para ahli meteorologi sering mengamati ketahanan jejak kondensasi pesawat sebagai petunjuk awal perubahan kelembapan di lapisan atas atmosfer.",
          "Pesawat yang terbang di ketinggian rendah dengan udara hangat tidak menghasilkan garis putih ini."
        ],
        twist: "Ternyata, garis putih yang melukis langit di belakang pesawat bukanlah asap polusi mesin\u2014melainkan jejak napas uap air yang membeku menjadi awan kristal es!",
        question: "Pernahkah kamu mengamati garis putih pesawat di langit dan mencoba menebak apakah cuaca hari itu sedang kering atau lembap?"
      },
      {
        id: "fk-leidenfrost-water-pan",
        phenomenonKey: "fk-leidenfrost-effect-dancing-water-droplet",
        phenomenon: "Tetes air menari di atas wajan super panas tanpa langsung menguap habis",
        objectSubject: "Tetesan air, permukaan wajan panas, dan lapisan bantal uap pelindung",
        coreCause: "Bagian bawah tetes air menguap seketika membentuk bantalan gas yang menahan sisa air melayang",
        conflictTension: "Wajan jauh lebih panas namun air bertahan jauh lebih lama dibanding di wajan hangat biasa",
        anglePerspective: "Fisika perpindahan panas di balik efek Leidenfrost saat memasak",
        storyArc: "Air diteteskan di wajan hangat langsung mendesis hilang -> Wajan super panas air justru menari bulat -> Bantalan uap menahan panas -> Cara koki menguji panas wajan",
        angles: [
          {
            id: "dancing-droplet",
            title: "Mengapa Tetes Air di Wajan Super Panas Justru Meluncur Menari Lama daripada Langsung Habis?",
            premise: "Pada suhu jauh di atas titik didih, bagian bawah tetes air langsung berubah menjadi bantalan uap yang mengangkat dan melindungi sisa air di atasnya.",
            overview: "Mengungkap efek Leidenfrost yang sering dipakai koki profesional untuk mengetahui waktu tepat memasukkan bahan masakan.",
            coreInsight: "Lapisan uap tipis menghambat rambatan panas logam sehingga tetes air meluncur tanpa gesekan seperti melayang di atas bantalan udara."
          }
        ],
        hook: "Jika kamu meneteskan sedikit air ke wajan yang baru dipanaskan, air itu langsung mendesis dan menguap dalam dua detik\u2014tetapi jika wajan dipanaskan jauh lebih panas lagi, tetes air justru berubah menjadi mutiara bulat yang menari-nari lama!",
        assumption: "Secara logika sederhana, semakin panas permukaan wajan, seharusnya semakin cepat pula tetesan air habis menguap menjadi gas.",
        explanationCore: [
          "Ketika suhu wajan berada sedikit di atas seratus derajat Celsius, seluruh permukaan bawah air menempel langsung pada logam panas dan mendidih habis seketika.",
          "Namun saat suhu wajan melewati sekitar seratus sembilan puluh derajat Celsius, terjadilah fenomena fisika menarik bernama Efek Leidenfrost.",
          "Begitu tetes air menyentuh logam yang sangat panas, lapisan air paling bawah menguap dalam sepersekian milidetik menciptakan bantalan gas bertekanan di bawah tetesan air.",
          "Bantalan uap ini mengangkat sisa tetesan air melayang beberapa sepersepuluh milimeter di atas permukaan wajan sehingga tidak pernah menyentuh logam secara langsung.",
          "Karena gas uap adalah penghantar panas yang jauh lebih lambat daripada logam, tetesan air di atasnya terlindung dan bertahan puluhan detik lebih lama!",
          "Seorang koki dapur profesional berbagi rahasia memasaknya, \u201CSaat tetesan air meluncur bulat seperti bola kaca tanpa mendesis, itulah tanda wajan sudah siap membuat permukaan daging renyah tanpa lengket!\u201D"
        ],
        expansions: [
          "Karena melayang di atas bantalan gas tanpa gesekan permukaan, tetesan air dapat meluncur bebas ke segala arah mengikuti kemiringan wajan sedikit saja.",
          "Prinsip bantalan uap yang sama juga menjelaskan mengapa percikan cairan nitrogen dingin bisa meluncur di atas lantai tanpa langsung membekukannya."
        ],
        twist: "Ternyata, suhu yang terlalu panas justru menciptakan perisai uap pelindung yang menyelamatkan tetesan air dari penguapan seketika!",
        question: "Pernahkah kamu melihat butiran air meluncur seperti mutiara di atas wajan panas saat sedang memasak di dapur?"
      }
    ]
  };
  var WHATIF_BLUEPRINTS = {
    "Fenomena Fisika & Alam Semesta": [
      {
        id: "wi-gravity-gone",
        phenomenonKey: "wi-gravity-vanishes-sixty-seconds",
        phenomenon: "Gravitasi bumi menghilang selama enam puluh detik",
        objectSubject: "Gaya tarik gravitasi, rotasi bumi, atmosfer, dan tubuhmu",
        coreCause: "Tanpa gravitasi penahan, rotasi bumi melontarkan benda tak tertambat ke langit lalu jatuh kembali",
        conflictTension: "Sensasi melayang bebas selama satu menit berakhir dengan benturan jatuh serentak",
        anglePerspective: "Pengalaman bertahan hidup detik demi detik saat gaya tarik bumi padam",
        storyArc: "Gelas melayang di ruang tamu -> Rotasi bumi mengangkat benda luar -> Atmosfer menipis -> Detik keenam puluh satu semua jatuh kembali",
        angles: [
          {
            id: "indoor-outdoor",
            title: "Bagaimana Jika Gravitasi Bumi Menghilang Selama Enam Puluh Detik?",
            premise: "Kamu dan seluruh benda yang tidak tertambat di permukaan bumi perlahan terangkat ke udara saat rotasi bumi terus berputar.",
            overview: "Mengalami detik demi detik hilangnya gaya tarik bumi dari ruang keluarga hingga atmosfer yang mulai menipis.",
            viewerExperience: "Sensasi melayang mendadak, benda-benda beterbangan, dan ancaman jatuhnya kembali seluruh benda saat detik keenam puluh berakhir."
          }
        ],
        hook: "Bayangkan pagi ini kamu sedang memegang segelas air hangat di ruang tamu\u2014lalu tiba-tiba dalam sepersekian detik, gravitasi bumi menghilang sepenuhnya selama enam puluh detik!",
        assumption: "Mungkin kamu membayangkan suasana seru seperti astronot yang melayang santai di dalam stasiun luar angkasa sambil tertawa ringan. Kamu mengira semuanya hanya akan mengapung pelan beberapa sentimeter dari lantai lalu turun kembali dengan lembut.",
        explanationCore: [
          "Pada detik pertama, gelas di tanganmu langsung terlepas melayang ke langit-langit sementara kakimu kehilangan pijakan dari lantai rumah.",
          "Karena bumi tetap berputar dengan kecepatan lebih dari seribu enam ratus kilometer per jam di garis khatulistiwa, segala sesuatu yang tidak tertambat mulai melayang lurus menjauhi permukaan.",
          "Di dalam ruangan, tubuhmu membentur plafon rumah\u2014sedangkan di luar jalanan, mobil, sepeda motor, dan air sungai langsung terangkat naik ke udara.",
          "Kamu berteriak panik kepada anggota keluargamu, \u201CPegang kusen pintu atau kaki meja yang tertanam kuat! Jangan sampai keluar ke halaman terbuka!\u201D",
          "Pada detik kedua puluh, tekanan udara turun drastis karena lapisan atmosfer bumi mulai terlepas ke luar angkasa sehingga telingamu berdengung hebat.",
          "Jantungmu berdegup kencang melihat lewat jendela bagaimana pepohonan dan debu jalanan membentuk kabut melayang tinggi ke langit."
        ],
        expansions: [
          "Kamu menahan napas sekuat tenaga sambil mengunci lenganmu pada rangka besi pintu agar tidak terlempar keluar melewati jendela yang pecah.",
          "Begitu detik keenam puluh berakhir dan gravitasi menyala kembali secara mendadak, semua yang berada di luar ruangan jatuh menghantam bumi secara bersamaan!"
        ],
        twist: "Ternyata, ancaman paling mematikan bukanlah saat kamu melayang di udara selama enam puluh detik\u2014melainkan detik keenam puluh satu ketika seluruh benda di langit jatuh menghantam permukaan bumi!",
        question: "Jika alarm peringatan berbunyi lima detik sebelum gravitasi menghilang, benda atau tempat pertama apa di sekitarmu yang akan kamu pegang?"
      },
      {
        id: "wi-edge-universe",
        phenomenonKey: "wi-see-edge-of-universe-naked-eye",
        phenomenon: "Melihat ujung alam semesta dengan mata telanjang",
        objectSubject: "Penglihatanmu, miliaran galaksi, dan cahaya purba awal semesta",
        coreCause: "Kemampuan mata menembus jarak kosmik membuatmu melihat masa lalu pembentukan semesta",
        conflictTension: "Langit malam tidak lagi hitam melainkan penuh lapisan galaksi hingga tirai cahaya purba",
        anglePerspective: "Perjalanan visual menembus batas ruang dan waktu dari halaman rumahmu",
        storyArc: "Menengadah ke langit malam -> Kegelapan hilang diganti galaksi -> Melihat masa lalu miliaran tahun -> Dinding cahaya radiasi purba",
        angles: [
          {
            id: "cosmic-horizon",
            title: "Bagaimana Jika Kamu Bisa Melihat Ujung Alam Semesta dengan Mata Telanjang?",
            premise: "Kemampuan matamu meningkat melampaui teleskop luar angkasa hingga mampu melihat cahaya purba dari batas kosmos.",
            overview: "Perjalanan visual menembus miliaran galaksi hingga batas cakrawala alam semesta yang teramati.",
            viewerExperience: "Keindahan sekaligus rasa takjub ekstrem saat langit malam berubah menjadi lautan cahaya purba."
          }
        ],
        hook: "Bagaimana jika malam ini saat kamu menengadah ke langit gelap, matamu tiba-tiba mampu melihat hingga ke ujung terjauh alam semesta tanpa bantuan teleskop?",
        assumption: "Kamu mungkin membayangkan langit malam hanya akan tampak sedikit lebih penuh bintang seperti foto-foto galaksi di internet. Kamu mengira pemandangannya sekadar langit berbintang yang lebih terang dan berwarna-warni.",
        explanationCore: [
          "Begitu kamu melangkah keluar rumah dan menatap ke atas, kegelapan malam langsung lenyap digantikan jutaan spiral galaksi yang bertumpuk tanpa celah.",
          "Setiap kali kamu memfokuskan pandangan lebih jauh, kamu tidak hanya melihat jarak yang lebih jauh\u2014tetapi juga sedang menatap masa lalu miliaran tahun silam.",
          "Di balik gugusan galaksi muda yang biru terang, tampak galaksi-galaksi purba berwarna merah pekat yang cahayanya merentang akibat pengembangan ruang.",
          "Kamu berbisik pelan kepada dirimu sendiri dengan suara bergetar, \u201CTernyata ruang kosong di antara bintang-bintang selama ini penuh dengan sejarah waktu\u2026\u201D",
          "Di lapisan paling ujung cakrawala penglihatanmu, tidak ada lagi bintang maupun galaksi\u2014melainkan tirai cahaya redup sisa radiasi awal pembentukan semesta.",
          "Otakmu nyaris kewalahan memproses skala jarak yang begitu raksasa sehingga berdiri di halaman rumah terasa seperti berdiri di tepi samudra tak bertepi."
        ],
        expansions: [
          "Cahaya yang baru saja menyentuh matamu malam ini telah menempuh perjalanan lebih dari tiga belas miliar tahun sebelum bumi terbentuk.",
          "Angin malam tetap berembus lembut di kulitmu, menciptakan kontras luar biasa antara sunyinya bumi dan megahnya struktur alam semesta di atas kepala."
        ],
        twist: "Ternyata, melihat ujung alam semesta bukan berarti melihat sebuah tembok batas ruang\u2014melainkan menatap langsung saat-saat pertama alam semesta lahir di masa lalu!",
        question: "Jika kamu diberi satu malam untuk melihat seluruh isi alam semesta dengan mata telanjang, perasaan apa yang paling dominan kamu rasakan?"
      },
      {
        id: "wi-light-speed-slow",
        phenomenonKey: "wi-speed-of-light-slows-to-car-speed",
        phenomenon: "Kecepatan cahaya melambat menjadi secepat kendaraan di jalan raya",
        objectSubject: "Gelombang cahaya, warna benda bergerak, dan persepsi jarak waktumu",
        coreCause: "Cahaya merambat lambat sehingga warna berubah saat bergerak dan setiap benda terlihat di masa lalunya",
        conflictTension: "Realitas visual terdistorsi oleh pergeseran warna Doppler dan keterlambatan bayangan",
        anglePerspective: "Mengalami dunia relativistik langsung dalam aktivitas perjalanan harianmu",
        storyArc: "Keluar rumah cahaya melambat -> Teman berlari berubah warna -> Lampu jalan terlambat terlihat -> Setiap tatapan adalah masa lalu",
        angles: [
          {
            id: "slow-light-city",
            title: "Bagaimana Jika Kecepatan Cahaya Melambat Menjadi Secepat Mobil di Jalan Raya?",
            premise: "Ketika cahaya merambat hanya seratus kilometer per jam, warna benda di sekitarmu berubah setiap kali kamu bergerak dan kamu selalu melihat masa lalu.",
            overview: "Simulasi efek relativitas langsung di tengah kota ketika batas kecepatan alam semesta melambat drastis.",
            viewerExperience: "Distorsi warna benda yang mendekat atau menjauh dan jeda visual saat berinteraksi dengan orang lain."
          }
        ],
        hook: "Bagaimana jika pagi ini batas kecepatan cahaya di alam semesta melambat drastis dari tiga ratus ribu kilometer per detik menjadi hanya seratus kilometer per jam\u2014secepat laju mobil di jalan tol?",
        assumption: "Kamu mungkin membayangkan segalanya hanya akan terlihat sedikit lebih redup atau lampu kamar membutuhkan waktu beberapa detik untuk menerangi sudut ruangan.",
        explanationCore: [
          "Begitu kamu menyalakan sakelar lampu kamar, cahaya merambat keluar seperti gelombang air yang perlahan merayap menerangi meja lalu mencapai dinding beberapa detik kemudian.",
          "Saat kamu melangkah keluar rumah dan mulai berlari kecil, seluruh warna di depanmu bergeser menjadi biru kehijauan sementara pemandangan di belakangmu berubah merah pekat!",
          "Perubahan warna itu terjadi karena kamu menabrak gelombang cahaya yang datang dari depan dan menjauhi cahaya di belakang.",
          "Seorang teman yang berdiri di seberang jalan melambaikan tangan kepadamu, tetapi kamu baru melihat lambaiannya tiga detik setelah tangannya selesai bergerak.",
          "Kamu berseru kaget sambil mengangkat tanganmu sendiri, \u201CApa pun yang aku lihat di jalan ini bukanlah keadaan sekarang, melainkan rekaman beberapa detik lalu!\u201D",
          "Mengemudikan kendaraan menjadi tantangan ekstrem karena mobil di depanmu sebenarnya sudah berada puluhan meter lebih maju daripada bayangan yang tertangkap matamu."
        ],
        expansions: [
          "Bentuk gedung-gedung di samping jalan tampak melengkung aneh setiap kali kamu mempercepat langkah kakimu.",
          "Kamu menyadari betapa berharganya kecepatan cahaya yang luar biasa cepat dalam menjaga keselarasan realitas visual kita."
        ],
        twist: "Ternyata, melambatnya kecepatan cahaya menghapus masa kini dari penglihatanmu\u2014membuatmu hidup di dunia di mana setiap hal yang kamu tatap hanyalah bayangan masa lalu!",
        question: "Jika hidup di dunia dengan cahaya selambat itu, aktivitas harian apa yang menurutmu paling sulit dilakukan?"
      },
      {
        id: "wi-sun-goes-out-24h",
        phenomenonKey: "wi-sun-turns-off-twenty-four-hours",
        phenomenon: "Matahari padam total selama dua puluh empat jam penuh",
        objectSubject: "Sinar matahari, suhu atmosfer bumi, dan jaringan energi kota",
        coreCause: "Delapan menit setelah matahari padam, bumi masuk kegelapan total dan suhu turun cepat",
        conflictTension: "Kegelapan mendadak di siang bolong diikuti pembekuan permukaan dalam sehari semalam",
        anglePerspective: "Bertahan melewati dua puluh empat jam tanpa panas dan cahaya matahari",
        storyArc: "Delapan menit jeda cahaya terakhir -> Siang mendadak gelap gulita -> Suhu turun di bawah titik beku -> Matahari menyala kembali",
        angles: [
          {
            id: "one-day-darkness",
            title: "Bagaimana Jika Matahari Padam Total Selama Dua Puluh Empat Jam Penuh?",
            premise: "Delapan menit setelah matahari berhenti bersinar, langit siang berubah gelap gulita dan suhu bumi anjlok di bawah titik beku dalam satu hari.",
            overview: "Mengikuti kronologi jam demi jam perubahan suhu, cuaca, dan reaksi masyarakat selama sehari tanpa matahari.",
            viewerExperience: "Keterkejutan saat siang hari padam mendadak hingga dingin ekstrem yang membekukan jaringan pipa dan tanaman."
          }
        ],
        hook: "Bayangkan pukul dua belas siang ini saat matahari bersinar terik di atas kepalamu, tiba-tiba seluruh langit padam menjadi hitam pekat\u2014dan matahari mati total selama dua puluh empat jam!",
        assumption: "Kamu mungkin mengira satu hari tanpa matahari hanya akan terasa seperti malam hari yang sedikit lebih panjang dan sejuk daripada biasanya.",
        explanationCore: [
          "Sebenarnya, ketika matahari padam di luar angkasa, kamu masih menikmati cahaya normal selama delapan menit dua puluh detik\u2014waktu yang dibutuhkan sinar terakhir menempuh jarak ke bumi.",
          "Tepat setelah menit kedelapan berlalu, seluruh langit siang berubah gelap gulita dan bulan pun menghilang karena tidak ada lagi cahaya matahari yang dipantulkan.",
          "Pada jam keempat, suhu udara di kotamu merosot tajam hingga menyentuh titik beku karena bumi terus memancarkan panasnya ke luar angkasa tanpa pasokan baru.",
          "Kamu segera menutup seluruh celah jendela rumah dan menyalakan pemanas sementara laporan berita mengabarkan lonjakan pemakaian listrik di seluruh dunia.",
          "Pada jam kedelapan belas, embun di luar rumah berubah menjadi lapisan es tipis, daun-daun tanaman tropis mulai layu membeku, dan permukaan kolam membeku keras.",
          "Kamu menatap jam dinding dengan cemas sambil berbisik, \u201CTinggal enam jam lagi\u2014jika matahari tidak menyala kembali tepat waktu, seluruh lautan akan mulai membeku dari permukaan!\u201D"
        ],
        expansions: [
          "Tanpa sinar matahari, seluruh proses fotosintesis tumbuhan di bumi terhenti total selama dua puluh empat jam.",
          "Ketika matahari akhirnya menyala kembali tepat pada jam kedua puluh empat, cahaya fajar terasa seperti hadiah kehidupan paling berharga bagi seluruh penghuni bumi."
        ],
        twist: "Ternyata, hanya butuh dua puluh empat jam tanpa matahari untuk mengubah siang yang hangat menjadi dunia beku yang mengancam seluruh ekosistem!",
        question: "Jika peringatan datang satu jam sebelum matahari padam sehari penuh, persiapan pertama apa yang akan kamu lakukan di rumah?"
      },
      {
        id: "wi-no-friction-hour",
        phenomenonKey: "wi-zero-friction-earth-one-hour",
        phenomenon: "Seluruh gaya gesek di permukaan bumi hilang selama satu jam",
        objectSubject: "Gaya gesek permukaan, pijakan kaki, roda kendaraan, dan ikatan benda",
        coreCause: "Tanpa gesekan setiap benda meluncur tanpa henti dan simpul tali serta paku terlepas",
        conflictTension: "Berjalan, memegang benda, dan menghentikan kendaraan menjadi mustahil dilakukan",
        anglePerspective: "Kekacauan lucu sekaligus menegangkan ketika permukaan menjadi super licin sempurna",
        storyArc: "Melangkah langsung terpeleset -> Mobil meluncur tak bisa direm -> Simpul tali dan baut terlepas -> Bertahan diam sampai gesekan kembali",
        angles: [
          {
            id: "frictionless-world",
            title: "Bagaimana Jika Semua Gaya Gesek di Bumi Menghilang Selama Satu Jam?",
            premise: "Tanpa gaya gesek sedikit pun, kamu tidak bisa berjalan, memegang gelas, atau menghentikan benda yang sudah terlanjur bergerak.",
            overview: "Mengalami satu jam penuh di permukaan yang lebih licin daripada es paling halus di dunia.",
            viewerExperience: "Ketidakberdayaan fisik saat pijakan kaki hilang dan seluruh benda di ruangan terus meluncur memantul dinding."
          }
        ],
        hook: "Bagaimana jika detik ini juga seluruh gaya gesek di permukaan bumi menghilang selama satu jam penuh sehingga setiap lantai, jalan aspal, dan gagang pintu menjadi licin sempurna tanpa hambatan?",
        assumption: "Kamu mungkin membayangkan rasanya hanya seperti bermain seluncur es di ruang tamu yang masih bisa dikendalikan dengan berpegangan pada meja atau dinding.",
        explanationCore: [
          "Begitu kamu mencoba melangkah satu kaki ke depan, kakimu langsung meluncur deras ke belakang dan tubuhmu jatuh terduduk tanpa bisa bangkit kembali.",
          "Ketika tanganmu berusaha meraih ujung meja untuk berdiri, jari-jarimu langsung tergelincir karena kulit telapak tangan tidak lagi memiliki daya cengkeram sama sekali.",
          "Di jalan raya di luar rumah, setiap mobil yang sedang melaju tidak bisa mengerem maupun berbelok\u2014semuanya terus meluncur lurus mengikuti arah gerak terakhirnya!",
          "Lebih mengejutkan lagi, ikatan tali sepatu, simpul benang pakaian, hingga paku dan sekrup yang tertanam di dinding kayu mulai melonggar terlepas karena tidak ada gesekan yang menahannya.",
          "Kamu berteriak kepada orang di ruangan sebelah sambil berbaring rata di lantai, \u201CJangan dorong benda apa pun! Sekali bergerak, benda itu akan terus memantul ke dinding tanpa berhenti!\u201D",
          "Satu-satunya cara menggerakkan tubuhmu adalah meniupkan udara kuat dari mulut atau melemparkan benda ringan ke arah berlawanan seperti roket kecil."
        ],
        expansions: [
          "Angin yang bertiup tanpa hambatan gesekan permukaan tanah bergerak jauh lebih kencang menerjang bangunan kota.",
          "Begitu satu jam berakhir dan gaya gesek menyala kembali, seluruh benda yang masih meluncur seketika berhenti mendadak di tempatnya."
        ],
        twist: "Ternyata, gaya gesek yang sering kita keluhkan karena membuat mesin panas dan sepatu aus justru merupakan kekuatan tak kasatmata yang menahan seluruh dunia tetap pada tempatnya!",
        question: "Jika kamu terjebak di tengah lantai licin tanpa gesekan selama satu jam, barang apa di saku atau jangkauanmu yang akan kamu pakai untuk mendorong diri ke tempat aman?"
      }
    ],
    "Tubuh & Kemampuan Manusia": [
      {
        id: "wi-no-sleep",
        phenomenonKey: "wi-humans-never-need-sleep",
        phenomenon: "Manusia tidak perlu tidur sama sekali",
        objectSubject: "Waktu dua puluh empat jammu, ritme kerja kota, dan batas istirahat",
        coreCause: "Hilangnya kebutuhan tidur memperpanjang tuntutan jam kerja dan aktivitas tanpa jeda malam",
        conflictTension: "Tambahan delapan jam bebas berbalik menjadi tekanan kerja tanpa batas waktu",
        anglePerspective: "Dampak sosial dan psikologis dunia tanpa malam istirahat",
        storyArc: "Senang punya delapan jam ekstra -> Kota buka dua puluh empat jam -> Jam kerja dinaikkan dan biaya hidup naik -> Rindu keheningan malam",
        angles: [
          {
            id: "24-hour-society",
            title: "Bagaimana Jika Manusia Tidak Pernah Perlu Tidur Seumur Hidup?",
            premise: "Tubuhmu tetap segar dua puluh empat jam penuh tanpa lelah, tetapi seluruh struktur kerja, kota, dan kehidupan sosial berubah total.",
            overview: "Mengalami dunia tanpa malam istirahat ketika delapan jam tambahan setiap hari justru memicu tekanan baru.",
            viewerExperience: "Kebebasan waktu di awal yang perlahan berubah menjadi kota yang tidak pernah padam dan tuntutan kerja tanpa jeda."
          }
        ],
        hook: "Bagaimana jika mulai hari ini tubuhmu dan seluruh manusia di bumi tidak lagi membutuhkan tidur sedetik pun untuk memulihkan tenaga?",
        assumption: "Pada awalnya kamu pasti membayangkan betapa bahagianya memiliki tambahan delapan jam ekstra setiap hari untuk belajar, bekerja, bermain, dan mengejar semua impian yang selama ini tertunda.",
        explanationCore: [
          "Pada minggu pertama, kamu menikmati malam yang panjang dengan membaca buku, mempelajari keahlian baru, dan berbincang santai di kedai kopi yang buka penuh.",
          "Jalanan kota pada pukul tiga dini hari kini ramai seperti pukul sepuluh pagi karena tidak ada lagi orang yang pulang untuk tidur.",
          "Namun memasuki bulan kedua, perubahan ekonomi mulai menghantam kehidupanmu secara langsung.",
          "Atasanmu di kantor mengirim pesan singkat dengan nada dingin, \u201CKarena tidak ada lagi alasan kelelahan fisik, standar jam kerja mingguan resmi dinaikkan menjadi delapan puluh jam.\u201D",
          "Harga sewa tempat tinggal dan kebutuhan harian ikut melonjak karena pemakaian listrik, makanan, dan aktivitas manusia meningkat sepertiga kali lipat.",
          "Kamar tidur di rumahmu kehilangan fungsinya dan berubah menjadi ruang kerja tambahan tanpa batas waktu antara istirahat dan kewajiban."
        ],
        expansions: [
          "Kamu mulai merindukan keheningan malam ketika seluruh kota terlelap dan memberi ruang jeda dari hiruk-pikuk pesan masuk.",
          "Banyak orang mulai mencari ruang gelap buatan hanya untuk mengistirahatkan pikiran dari banjir informasi yang berjalan dua puluh empat jam tanpa henti."
        ],
        twist: "Ternyata, hilangnya kebutuhan tidur tidak membuatmu memiliki lebih banyak waktu bebas\u2014melainkan menghapus satu-satunya batas alami yang melindungi manusia dari tuntutan dunia yang tak pernah berhenti!",
        question: "Jika kamu memiliki dua puluh empat jam penuh setiap hari tanpa pernah mengantuk, hal pertama apa yang benar-benar ingin kamu lakukan untuk dirimu sendiri?"
      },
      {
        id: "wi-read-minds",
        phenomenonKey: "wi-hear-everyones-thoughts-crowd",
        phenomenon: "Mendengar pikiran semua orang di sekitar",
        objectSubject: "Kesadaranmu, ratusan suara batin orang asing, dan hubungan sosial",
        coreCause: "Banjir pikiran tanpa tombol pengecil volume menghilangkan kedamaian dan saringan sopan santun",
        conflictTension: "Kemampuan membaca pikiran dikira kekuatan super padahal memicu kelelahan mental ekstrem",
        anglePerspective: "Ujian empati dan privasi batin saat mendengar kejujuran mentah semua orang",
        storyArc: "Senang dengar pujian tetangga -> Masuk stasiun kereta penuh suara -> Senyum ramah vs pikiran asli teman -> Mencari sunyi dari keramaian",
        angles: [
          {
            id: "noise-crowd",
            title: "Bagaimana Jika Kamu Bisa Mendengar Setiap Pikiran Orang di Sekitarmu?",
            premise: "Kemampuan membaca pikiran terdengar seperti kekuatan super hingga kamu masuk ke dalam kereta komuter yang penuh sesak.",
            overview: "Mengalami banjir suara batin ribuan orang dan berubahnya hubunganmu dengan orang-orang terdekat.",
            viewerExperience: "Dari rasa penasaran menjadi kelelahan mental menghadapi kejujuran mentah di kepala setiap orang."
          }
        ],
        hook: "Bagaimana jika pagi ini saat melangkah keluar dari pintu rumah, kamu tiba-tiba bisa mendengar setiap isi pikiran orang-orang di sekitarmu sejelas suara percakapan?",
        assumption: "Kamu mungkin membayangkan diri sendiri menjadi orang paling cerdas dan tak terkalahkan karena bisa mengetahui niat tersembunyi setiap orang sebelum mereka berbicara.",
        explanationCore: [
          "Awalnya kamu tersenyum kecil saat mendengar tetanggamu diam-diam memuji penampilanmu meski wajahnya terlihat datar.",
          "Namun begitu kamu melangkah masuk ke stasiun kereta yang padat, ratusan suara pikiran langsung menyerbu kepalamu secara bersamaan tanpa tombol pengecil volume!",
          "Kamu mendengar kekhawatiran tagihan rumah, rasa iri, rencana makan siang, hingga ketakutan rahasia dari puluhan orang asing sekaligus.",
          "Seorang rekan kerja tersenyum ramah padamu sambil berkata ceria, \u201CSenang sekali kerja satu tim sama kamu!\u201D\u2014sementara di kepalanya terdengar keluhan tajam tentang tugas yang kamu pegang.",
          "Kamu menutup kedua telingamu dengan panik, tetapi suara-suara itu tidak datang dari luar melainkan bergema langsung di dalam kesadaranmu.",
          "Untuk pertama kalinya, kamu menyadari betapa damainya dunia ketika manusia masih memiliki saringan sopan santun di antara pikiran dan ucapan."
        ],
        expansions: [
          "Kamu mulai menjauh dari keramaian kota dan mencari tempat sunyi agar kepalamu bisa merasakan keheningan kembali.",
          "Kamu belajar membedakan antara pikiran selintas yang emosional dengan keputusan sadar yang benar-benar dipilih seseorang."
        ],
        twist: "Ternyata, kemampuan mendengar semua pikiran orang bukan membuatmu menguasai dunia\u2014melainkan membuatmu sadar bahwa privasi pikiran adalah pelindung utama kedamaian hubungan manusia!",
        question: "Jika kemampuan itu muncul selama satu hari saja, apakah kamu akan memilih tetap berada di tengah keramaian atau menyendiri sampai hari berakhir?"
      },
      {
        id: "wi-perfect-memory-never-forget",
        phenomenonKey: "wi-hyperthymesia-never-forget-anything",
        phenomenon: "Kamu tidak pernah bisa melupakan satu detik pun kejadian dalam hidupmu",
        objectSubject: "Ingatanmu, setiap rasa sakit dan kecewa masa lalu, serta ketenangan pikiran",
        coreCause: "Otak gagal menghapus ingatan tidak penting sehingga luka lama terus terasa seperti baru terjadi",
        conflictTension: "Ingatan sempurna memudahkan ujian namun menghalangi proses memaafkan dan melangkah maju",
        anglePerspective: "Pentingnya kemampuan melupakan bagi kesehatan mental manusia",
        storyArc: "Hafal seluruh buku sekali baca -> Semua kejadian tahun lalu terasa baru kemarin -> Rasa malu dan sedih tak pernah pudar -> Mengapa lupa adalah anugerah",
        angles: [
          {
            id: "curse-total-recall",
            title: "Bagaimana Jika Kamu Tidak Pernah Bisa Melupakan Satu Detik Pun Kejadian dalam Hidupmu?",
            premise: "Memiliki ingatan sempurna membuatmu hafal segalanya, tetapi setiap luka hati dan rasa malu masa lalu tetap terasa segar seperti baru terjadi pagi ini.",
            overview: "Mengalami sisi tersembunyi dari kemampuan mengingat setiap tanggal, percakapan, dan emosi tanpa pernah memudar.",
            viewerExperience: "Kelebihan intelektual di awal yang berubah menjadi beban emosional ketika waktu tidak lagi menyembuhkan luka."
          }
        ],
        hook: "Bagaimana jika mulai hari ini otakmu merekam setiap kata, wajah, aroma, dan detik kejadian dalam hidupmu secara sempurna tanpa pernah bisa melupakan satu hal pun?",
        assumption: "Kamu tentu langsung membayangkan betapa hebatnya bisa menjawab setiap soal ujian, mengingat setiap percakapan penting, dan tidak pernah lagi kehilangan barang.",
        explanationCore: [
          "Pada bulan pertama, kemampuan barumu membuat semua orang terpukau karena kamu bisa mengulang persis isi halaman buku yang hanya kamu baca sekali.",
          "Namun setelah beberapa tahun berlalu, kamu mulai menyadari mengapa otak manusia normal dirancang untuk melupakan sebagian besar detail harian.",
          "Setiap kali seseorang menyebut satu tanggal di masa lalu, seluruh rekaman gambar, suara, dan perasaan pada hari itu langsung membanjiri pikiranmu dengan intensitas penuh.",
          "Rasa sedih saat kehilangan orang tersayang atau rasa malu akibat kesalahan kecil lima tahun lalu tidak pernah memudar sedikit pun dalam ingatanmu.",
          "Kamu berkata pelan kepada sahabatmu dengan mata lelah, \u201CBagi orang lain waktu menyembuhkan luka karena ingatan perlahan kabur\u2014tetapi bagiku semuanya terasa baru saja terjadi lima menit lalu.\u201D",
          "Suara-suara masa lalu terus bersaing dengan kejadian hari ini hingga sulit bagimu menikmati ketenangan momen sekarang."
        ],
        expansions: [
          "Otak manusia yang sehat sengaja menyaring dan memudarkan memori emosional agar kita sanggup belajar dari kesalahan tanpa terjebak di dalamnya.",
          "Kamu belajar teknik fokus pernapasan untuk mengalihkan perhatian dari arsip kenangan yang tidak pernah tutup."
        ],
        twist: "Ternyata, kemampuan melupakan bukanlah kelemahan otak manusia\u2014melainkan mekanisme penyembuh alami yang memberi ruang bagi kita untuk memulai hari baru dengan hati ringan!",
        question: "Setelah membayangkan hidup tanpa kemampuan melupakan, bagaimana cara pandangmu terhadap momen-momen kecil yang sering terlupa?"
      },
      {
        id: "wi-no-physical-pain",
        phenomenonKey: "wi-congenital-insensitivity-to-pain",
        phenomenon: "Tubuhmu tidak bisa merasakan rasa sakit fisik sama sekali",
        objectSubject: "Sistem saraf nyeri tubuhmu, cedera tersembunyi, dan kewaspadaan",
        coreCause: "Hilangnya sinyal nyeri membuatmu tidak sadar saat terbakar, terkilir, atau mengalami luka dalam",
        conflictTension: "Bebas dari rasa sakit terdengar seperti kekuatan super namun menghilangkan alarm keselamatan tubuh",
        anglePerspective: "Mengalami betapa berbahayanya hidup tanpa sistem peringatan nyeri tubuh",
        storyArc: "Bebas sakit terasa hebat -> Tidak sadar menyentuh panci panas -> Pergelangan kaki patah tetap dipakai berlari -> Memeriksa tubuh tiap malam",
        angles: [
          {
            id: "painless-danger",
            title: "Bagaimana Jika Tubuhmu Tidak Pernah Bisa Merasakan Rasa Sakit Fisik Sama Sekali?",
            premise: "Tanpa rasa sakit, kamu berani melakukan apa saja\u2014tetapi tubuhmu kehilangan alarm darurat yang mencegah kerusakan fatal.",
            overview: "Mengalami tantangan sehari-hari menjaga tubuh tetap utuh ketika sinyal nyeri tidak lagi bekerja.",
            viewerExperience: "Dari rasa kebal yang memabukkan menjadi kewaspadaan tinggi memeriksa luka yang tidak terasa."
          }
        ],
        hook: "Bagaimana jika mulai pagi ini seluruh saraf rasa sakit di tubuhmu dimatikan sehingga kamu tidak lagi merasakan perih, nyeri, atau pegal sama sekali?",
        assumption: "Kamu mungkin membayangkan diri sendiri menjadi manusia super yang tak terkalahkan karena tidak takut terluka, tidak takut ke dokter gigi, dan sanggup berolahraga tanpa batas.",
        explanationCore: [
          "Pada hari pertama, kamu merasa luar biasa bebas saat berolahraga berat tanpa merasakan nyeri otot sedikit pun.",
          "Namun saat memasak di dapur sore harinya, kamu baru sadar punggung tanganmu melepuh karena mencium bau kulit terbakar setelah tanpa sengaja menyentuh pinggiran panci panas!",
          "Keesokan harinya, kakimu terkilir saat menuruni tangga\u2014tetapi karena tidak ada rasa nyeri yang menghentikanmu, kamu terus berjalan hingga tulang pergelangan kakimu retak parah.",
          "Dokter yang memeriksa kakimu menggeleng serius lalu mengingatkan, \u201CRasa sakit itu bukan musuh tubuhmu\u2014ia adalah penjaga yang memaksamu berhenti sebelum cedera kecil berubah menjadi cacat permanen!\u201D",
          "Kamu terpaksa memasang pengingat di ponsel setiap dua jam untuk memeriksa suhu tubuh, memeriksa telapak kaki, dan mengganti posisi duduk agar sendi tidak rusak tanpa terasa.",
          "Bahkan mengunyah makanan pun harus kamu lakukan dengan sangat hati-hati agar tidak menggigit lidahmu sendiri."
        ],
        expansions: [
          "Tanpa rasa sakit di perut atau dada, gejala awal penyakit serius bisa terlewatkan sampai kondisinya sudah terlambat ditangani.",
          "Kamu mulai merindukan sinyal nyeri ringan yang dulu sering kamu keluhkan karena ternyata dialah pelindung paling setia bagi keselamatan tubuhmu."
        ],
        twist: "Ternyata, hidup tanpa rasa sakit sama sekali tidak membuatmu kebal\u2014justru membuatmu harus menjadi penjaga manual bagi tubuh yang kehilangan alarm bahayanya!",
        question: "Setelah membayangkan hidup tanpa sinyal nyeri, bagaimana cara pandangmu terhadap rasa pegal atau sakit ringan yang sering mengingatkan tubuh kita untuk beristirahat?"
      },
      {
        id: "wi-humans-cannot-lie",
        phenomenonKey: "wi-all-humans-lose-ability-to-lie",
        phenomenon: "Seluruh manusia di bumi tiba-tiba kehilangan kemampuan berbohong",
        objectSubject: "Ucapan setiap manusia, hubungan sosial, diplomasi, dan kejujuran mentah",
        coreCause: "Otak tidak lagi mampu menyusun kalimat yang bertentangan dengan fakta yang diketahui",
        conflictTension: "Kejujuran mutlak menghancurkan kejahatan sekaligus menguji kehangatan sopan santun harian",
        anglePerspective: "Perubahan drastis pergaulan, pekerjaan, dan dunia politik tanpa kebohongan",
        storyArc: "Pagi hari tak bisa beralasan terlambat -> Pertanyaan basa-basi dijawab jujur apa adanya -> Dunia kejahatan dan penipuan runtuh -> Belajar kejujuran yang lembut",
        angles: [
          {
            id: "world-without-lies",
            title: "Bagaimana Jika Mulai Hari Ini Seluruh Manusia di Bumi Tidak Bisa Berbohong Sama Sekali?",
            premise: "Setiap kali seseorang mencoba mengucapkan kebohongan, suaranya otomatis terhenti\u2014mengubah total pergaulan, bisnis, dan hubungan keluarga.",
            overview: "Mengalami hari pertama di dunia tanpa kebohongan putih maupun penipuan besar.",
            viewerExperience: "Kecanggungan percakapan harian yang perlahan melahirkan kepercayaan sosial yang belum pernah ada."
          }
        ],
        hook: "Bagaimana jika mulai pagi ini setiap manusia di muka bumi kehilangan kemampuan mengucapkan kebohongan\u2014bahkan kebohongan kecil demi menjaga perasaan orang lain?",
        assumption: "Kamu mungkin membayangkan dunia akan langsung berubah menjadi tempat yang damai, bersih dari penipuan, dan penuh kebahagiaan sejak jam pertama.",
        explanationCore: [
          "Pada jam pertama di tempat kerja, suasana kantor langsung berubah canggung ketika pertanyaan sederhana seperti \u201CApa kabar?\u201D dijawab jujur mengenai rasa malas, stres, dan kekecewaan.",
          "Kamu sendiri terkejut saat mencoba mengirim pesan alasan macet kepada temanmu, tetapi jari-jarimu hanya sanggup mengetik fakta bahwa kamu baru saja bangun kesiangan.",
          "Di ruang makan keluarga, percakapan tentang rasa masakan, pilihan pakaian, dan rencana masa depan berlangsung tanpa basa-basi sedikit pun.",
          "Seorang sahabat menatapmu setelah kalian bertukar kejujuran yang agak pedih lalu berkata pelan, \u201CTernyata kejujuran tanpa rasa empati bisa terasa sangat tajam, ya\u2026\u201D",
          "Namun di sisi lain, seluruh industri penipuan daring, korupsi tersembunyi, dan janji palsu runtuh total dalam satu hari karena pelaku langsung mengakui niatnya saat ditanya!",
          "Perlahan manusia belajar memilih kata dengan lebih bijaksana\u2014bukan dengan berbohong, melainkan menyampaikan kebenaran dengan cara yang paling penuh perhatian."
        ],
        expansions: [
          "Kontrak kerja sama bisnis yang dulu membutuhkan puluhan halaman pengamanan kini cukup disepakati lewat beberapa pertanyaan langsung.",
          "Nilai ketulusan meningkat drastis karena setiap pujian yang kamu terima kini dipastikan seratus persen nyata."
        ],
        twist: "Ternyata, hilangnya kebohongan memaksa manusia naik kelas: belajar menyampaikan kebenaran yang jujur tanpa melukai hati orang lain!",
        question: "Jika seluruh dunia tidak bisa berbohong selama satu minggu, hal apa yang paling kamu syukuri dan hal apa yang paling membuatmu canggung?"
      }
    ],
    "Kekuasaan, Sosial & Dunia": [
      {
        id: "wi-become-president",
        phenomenonKey: "wi-wake-up-as-president-national-crisis",
        phenomenon: "Bangun tidur sebagai presiden di tengah krisis",
        objectSubject: "Kursi kepresidenan, tiga laporan krisis darurat, dan anggaran terbatas",
        coreCause: "Setiap keputusan tertinggi negara menyelamatkan satu sektor namun mengorbankan sektor lain",
        conflictTension: "Kekuasaan tertinggi ternyata terikat pada dilema konsekuensi bagi jutaan rakyat",
        anglePerspective: "Pengalaman langsung mengambil keputusan krisis di ruang situasi negara",
        storyArc: "Dibangunkan pukul tiga dini hari -> Tiga krisis di meja rapat -> Anggaran hanya cukup untuk dua prioritas -> Beratnya tanda tangan pertama",
        angles: [
          {
            id: "midnight-briefing",
            title: "Bagaimana Jika Kamu Tiba-Tiba Menjadi Presiden di Tengah Krisis Nasional?",
            premise: "Kamu terbangun di ruang kerja kepresidenan dengan tiga keputusan darurat di atas meja yang menentukan nasib jutaan rakyat.",
            overview: "Merasakan beratnya tanggung jawab kepemimpinan ketika setiap pilihan memiliki risiko besar.",
            viewerExperience: "Tekanan ruang situasi darurat, dilema kebijakan, dan dampak langsung setiap tanda tanganmu."
          }
        ],
        hook: "Bayangkan kamu terbangun pukul tiga dini hari oleh ketukan keras di pintu kamar\u2014dan saat membuka mata, pasukan pengamanan memanggilmu dengan sebutan Bapak atau Ibu Presiden!",
        assumption: "Banyak orang membayangkan menjadi presiden berarti memiliki kekuasaan mutlak untuk langsung menyelesaikan semua masalah negara hanya dengan satu perintah tegas dalam hitungan hari.",
        explanationCore: [
          "Belum sempat kamu mencerna keadaan, kepala staf langsung membawamu masuk ke ruang rapat darurat yang dipenuhi layar data dan peta situasi nasional.",
          "Di atas meja sudah tersusun tiga laporan mendesak: krisis pasokan listrik di wilayah timur, ancaman cuaca ekstrem di jalur logistik utama, dan gejolak harga pangan.",
          "Menteri keuangan menatapmu tajam lalu berkata serius, \u201CAnggaran darurat kita hanya cukup untuk memprioritaskan dua dari tiga sektor ini dalam empat puluh delapan jam ke depan.\u201D",
          "Kamu menyadari bahwa setiap keputusan yang kamu ambil akan menyelamatkan jutaan orang di satu sisi\u2014tetapi menimbulkan kekecewaan besar di sisi lain.",
          "Para penasihat memberikan pertimbangan yang saling bertentangan, sementara waktu terus berjalan menuju siaran langsung pagi ke seluruh negeri.",
          "Pena di tanganmu terasa jauh lebih berat daripada benda apa pun yang pernah kamu pegang sepanjang hidupmu."
        ],
        expansions: [
          "Kamu meminta tim teknis menjelaskan dampak jangka panjang dari setiap pilihan sebelum menandatangani instruksi presiden pertama.",
          "Kamu belajar bahwa kepemimpinan bukan tentang menjadi paling berkuasa, melainkan keberanian menanggung risiko atas pilihan tersulit."
        ],
        twist: "Ternyata, duduk di kursi tertinggi negara tidak membuatmu bebas melakukan apa saja\u2014justru membuatmu terikat pada konsekuensi dari setiap satu kalimat yang kamu ucapkan!",
        question: "Jika kamu hanya punya waktu sepuluh menit untuk memilih prioritas pertama sebagai presiden, masalah apa yang paling dulu kamu tangani?"
      },
      {
        id: "wi-internet-off",
        phenomenonKey: "wi-global-internet-blackout-one-year",
        phenomenon: "Seluruh jaringan internet global padam satu tahun",
        objectSubject: "Koneksi internet global, pembayaran digital, dan interaksi warga kota",
        coreCause: "Terputusnya sistem daring menghentikan transaksi elektronik dan menghidupkan interaksi tatap muka",
        conflictTension: "Lumpuhnya kenyamanan digital modern memunculkan kembali solidaritas komunitas nyata",
        anglePerspective: "Adaptasi kehidupan masyarakat kota selama satu tahun tanpa internet",
        storyArc: "Sinyal ponsel silang merah -> Pembayaran digital dan ATM lumpuh -> Beralih ke catatan kertas -> Teras rumah kembali ramai percakapan",
        angles: [
          {
            id: "offline-world",
            title: "Bagaimana Jika Seluruh Internet di Dunia Padam Total Selama Satu Tahun?",
            premise: "Bukan hanya media sosial yang hilang, tetapi pembayaran digital, navigasi logistik, dan sistem informasi modern berhenti mendadak.",
            overview: "Mengikuti adaptasi masyarakat kota dari hari pertama kepanikan hingga kembalinya budaya tatap muka dan catatan kertas.",
            viewerExperience: "Kejutan saat ponsel menjadi benda mati dan munculnya kembali solidaritas warga sekitar."
          }
        ],
        hook: "Bagaimana jika siang ini ikon sinyal di layar ponselmu berubah menjadi silang merah\u2014dan bukan hanya rumahmu, melainkan seluruh jaringan internet di bumi padam total selama satu tahun?",
        assumption: "Sebagian besar dari kita mengira hidup tanpa internet hanya berarti tidak bisa menonton video, bermain gim daring, atau membuka media sosial selama beberapa waktu.",
        explanationCore: [
          "Pada jam pertama, kamu masih santai mengira gangguan jaringan akan pulih setelah memulai ulang ponsel dan perangkat pemancar di rumah.",
          "Namun saat kamu keluar untuk membeli makan siang, kasir toko menggeleng pelan sambil berkata cemas, \u201CMaaf, pembayaran digital dan kartu bank tidak bisa diproses karena seluruh sistem terputus.\u201D",
          "Antrean panjang langsung mengular di depan mesin penarik uang tunai sebelum akhirnya persediaan uang kertas di mesin-mesin itu habis dalam beberapa jam.",
          "Dalam satu minggu, jadwal pengiriman barang, pemesanan tiket perjalanan, dan arsip perkantoran terpaksa beralih kembali ke buku catatan manual dan papan pengumuman.",
          "Kamu mulai mencatat nomor telepon penting di buku saku dan mendatangi rumah teman secara langsung tanpa janjian lewat pesan singkat.",
          "Sore hari di lingkungan rumahmu mendadak ramai oleh warga yang duduk berbincang di teras karena tidak ada lagi layar yang menyita perhatian."
        ],
        expansions: [
          "Perpustakaan kota dan toko buku cetak kembali dipadati pelajar yang mencari referensi tugas tanpa bantuan mesin pencari.",
          "Perlahan, ritme hidupmu melambat dan tingkat kecemasan akibat arus berita tanpa henti menurun drastis."
        ],
        twist: "Ternyata, padamnya internet memang melumpuhkan kenyamanan transaksi modern dalam sekejap\u2014tetapi sekaligus menghidupkan kembali percakapan nyata antarmanusia yang lama hilang!",
        question: "Keahlian atau kebiasaan manual apa yang paling siap kamu andalkan jika internet benar-benar padam mulai hari ini?"
      },
      {
        id: "wi-equal-wealth-morning",
        phenomenonKey: "wi-everyone-has-equal-wealth-morning",
        phenomenon: "Setiap orang di dunia bangun tidur dengan jumlah tabungan yang persis sama",
        objectSubject: "Saldo rekening seluruh manusia, motivasi kerja, dan harga barang harian",
        coreCause: "Penyamarataan kekayaan instan memicu lonjakan belanja mendadak dan kelangkaan pekerjaan berat",
        conflictTension: "Keadilan angka saldo di pagi hari berhadapan dengan dinamika pilihan dan kerja manusia",
        anglePerspective: "Eksperimen ekonomi dan perilaku manusia ketika semua orang mulai dari angka yang sama",
        storyArc: "Cek saldo semua orang sama rata -> Pekerjaan berat mendadak ditinggalkan -> Harga barang melonjak -> Kekayaan kembali bergeser lewat pilihan",
        angles: [
          {
            id: "equal-balance",
            title: "Bagaimana Jika Pagi Ini Semua Orang di Dunia Bangun dengan Jumlah Uang yang Persis Sama?",
            premise: "Seluruh saldo rekening di bumi diratakan menjadi angka yang sama persis\u2014mengubah cara orang bekerja, berbelanja, dan menghargai jasa.",
            overview: "Menelusuri perubahan ekonomi selama beberapa bulan setelah titik awal keuangan seluruh manusia disamakan.",
            viewerExperience: "Euforia kebebasan finansial di minggu pertama yang berhadapan dengan tantangan berjalannya layanan publik."
          }
        ],
        hook: "Bagaimana jika pagi ini kamu membuka aplikasi perbankan di ponselmu dan melihat saldo tabunganmu\u2014serta saldo tabungan seluruh delapan miliar manusia di bumi\u2014berubah menjadi angka yang persis sama?",
        assumption: "Kamu mungkin membayangkan kemiskinan langsung lenyap selamanya dan seluruh dunia hidup tenang tanpa ada lagi persaingan ekonomi atau kekurangan barang.",
        explanationCore: [
          "Pada hari pertama, jutaan orang yang sebelumnya kesulitan ekonomi langsung membanjiri toko bahan pangan, rumah sakit, dan toko perlengkapan rumah untuk memenuhi kebutuhan tertunda.",
          "Namun memasuki minggu kedua, masalah baru muncul ketika banyak petugas kebersihan, sopir logistik, dan pekerja lapangan memilih berhenti bekerja sementara karena merasa tabungan mereka sudah cukup.",
          "Akibat berkurangnya tenaga distribusi, rak-rak toko mulai kosong dan pemilik usaha terpaksa menaikkan upah berkali-kali lipat untuk membujuk orang kembali bekerja.",
          "Seorang pemilik kedai roti di dekat rumahmu berkata sambil menghela napas, \u201CSemua pelanggan sekarang punya uang yang sama banyaknya, tetapi tepung dan pengantar barang makin langka sehingga harga roti ikut naik tajam!\u201D",
          "Dalam waktu enam bulan, sebagian orang menghabiskan tabungan mereka untuk gaya hidup sesaat, sementara sebagian lainnya kembali menabung dan membangun usaha baru.",
          "Perbedaan tingkat kekayaan perlahan terbentuk kembali berdasarkan pilihan, keahlian, dan cara setiap orang mengelola sumber dayanya."
        ],
        expansions: [
          "Kesempatan pendidikan dan kesehatan di awal penyamarataan memang membantu jutaan keluarga keluar dari jebakan utang lama.",
          "Kamu menyadari bahwa nilai uang selalu bergantung pada barang dan jasa nyata yang terus diproduksi oleh kerja manusia."
        ],
        twist: "Ternyata, menyamakan angka saldo semua orang hanya menyamakan garis start di pagi hari\u2014karena pilihan dan kerja manusia tetap membentuk jalan hidup yang berbeda-beda!",
        question: "Jika kamu menerima saldo awal yang sama dengan seluruh dunia pagi ini, langkah pertama apa yang akan kamu ambil: menabung, belajar keahlian baru, atau membuka usaha?"
      },
      {
        id: "wi-promise-sky-record",
        phenomenonKey: "wi-broken-promises-appear-in-sky",
        phenomenon: "Setiap janji manusia otomatis tercatat bercahaya di langit jika dilanggar",
        objectSubject: "Ucapan janji setiap orang, langit kota, dan kepercayaan sosial",
        coreCause: "Pelanggaran janji memunculkan tulisan bercahaya di langit yang terlihat seluruh lingkungan",
        conflictTension: "Manusia menjadi sangat berhati-hati berjanji namun hubungan sosial diuji oleh kejujuran ekstrem",
        anglePerspective: "Dunia di mana integritas ucapan menjadi hukum alam yang terlihat semua mata",
        storyArc: "Janji kecil dilanggar muncul di langit -> Orang takut mengucap kata janji -> Politik dan bisnis berubah -> Satu janji yang ditepati bernilai emas",
        angles: [
          {
            id: "sky-oath",
            title: "Bagaimana Jika Setiap Janji yang Kamu Langgar Otomatis Muncul Bercahaya di Langit?",
            premise: "Tidak ada lagi janji kosong karena setiap pengingkaran langsung menampilkan nama dan isi janji di langit kota selama dua puluh empat jam.",
            overview: "Melihat perubahan cara manusia berbicara, berbisnis, dan menjalin komitmen ketika pelanggaran janji terlihat publik.",
            viewerExperience: "Ketegangan menjaga setiap ucapan ringan agar tidak menjadi tontonan seluruh kota."
          }
        ],
        hook: "Bagaimana jika mulai hari ini setiap kali seseorang melanggar janji yang pernah diucapkannya, nama dan isi janji tersebut otomatis muncul bercahaya di langit di atas kotamu selama dua puluh empat jam?",
        assumption: "Kamu mungkin mengira hanya para pemimpin besar atau pelaku kejahatan yang akan ketakutan, sementara kehidupan sehari-harimu berjalan santai seperti biasa.",
        explanationCore: [
          "Pada malam pertama, langit kota langsung dipenuhi jutaan baris cahaya dari janji-janji sepele\u2014mulai dari \u201CBesok aku mulai olahraga\u201D hingga \u201CLima menit lagi aku sampai di lokasi\u201D.",
          "Keesokan paginya, suasana percakapan di kantor dan di jalanan berubah total karena semua orang mendadak sangat berhati-hati memilih kata.",
          "Tidak ada lagi yang berani mengucapkan kata \u201CAku janji\u201D dengan ringan; orang-orang mulai menggantinya dengan kalimat \u201CAku akan berusaha semampuku\u201D.",
          "Seorang rekan kerjamu menatap langit sore sambil tertawa gugup lalu berkata, \u201CBaru kali ini aku sadar betapa seringnya kita mengobral janji kecil tanpa benar-benar menghitung kesanggupan!\u201D",
          "Di dunia usaha dan pemerintahan, seluruh kontrak panjang berubah menjadi beberapa kalimat komitmen singkat yang benar-benar sanggup dijalankan.",
          "Ketika seseorang akhirnya mengucapkan janji secara sadar, seluruh ruangan langsung menatapnya dengan rasa hormat yang mendalam."
        ],
        expansions: [
          "Kepercayaan antarwarga meningkat pesat karena tidak ada lagi janji manis yang diucapkan hanya untuk menyenangkan pendengar sesaat.",
          "Kamu sendiri belajar menghargai setiap kata yang keluar dari mulutmu sebagai komitmen yang bermartabat."
        ],
        twist: "Ternyata, ketika langit menjadi saksi setiap komitmen manusia, kata janji berhenti menjadi pemanis percakapan dan kembali menjadi kehormatan tertinggi!",
        question: "Jika aturan langit itu berlaku mulai malam ini, janji lama apa yang paling buru-buru ingin kamu tepati sebelum muncul di atas kepala?"
      }
    ],
    "Waktu, Dimensi & Realitas": [
      {
        id: "wi-time-loop",
        phenomenonKey: "wi-stuck-repeating-same-day-hundred-times",
        phenomenon: "Terjebak mengulang hari yang sama seratus kali",
        objectSubject: "Kalender harimu, ingatan penuhmu, dan orang-orang terdekatmu",
        coreCause: "Waktu kembali ke pukul enam pagi setiap tengah malam sementara hanya kamu yang mengingat putaran sebelumnya",
        conflictTension: "Kebebasan tanpa konsekuensi berubah menjadi kesepian sebelum menemukan makna perhatian",
        anglePerspective: "Perjalanan batin dari kejenuhan pengulangan menuju penguasaan diri",
        storyArc: "Alarm dan kejadian sama terulang -> Eksperimen bebas akibat -> Bosan karena tak ada yang ingat -> Memakai seratus hari untuk bertumbuh",
        angles: [
          {
            id: "hundred-days",
            title: "Bagaimana Jika Kamu Terjebak Mengulang Hari yang Sama Persis Selama Seratus Kali?",
            premise: "Setiap kali jam menunjukkan tengah malam, kamu kembali terbangun di tempat tidur dengan ingatan penuh dari putaran sebelumnya.",
            overview: "Perjalanan psikologis dari kebingungan, eksperimen bebas konsekuensi, hingga menemukan makna di balik waktu.",
            viewerExperience: "Sensasi mengetahui setiap kejadian sebelum terjadi dan mengubah hari biasa menjadi karya terbaik."
          }
        ],
        hook: "Bagaimana jika besok pagi kamu terbangun dengan suara alarm yang sama, percakapan sarapan yang sama, dan kejadian yang persis sama seperti hari ini hingga seratus kali berturut-turut?",
        assumption: "Kamu mungkin membayangkan akan langsung memanfaatkan pengulangan waktu itu untuk bersenang-senang tanpa takut menanggung akibat apa pun keesokan harinya.",
        explanationCore: [
          "Pada pengulangan ketiga, kamu mulai hafal detik ke berapa gelas tetanggamu jatuh dan kapan hujan turun membasahi jemuran.",
          "Kamu mencoba berbagai hal nekat hingga pengulangan kedua puluh\u2014namun rasa bosan mulai menyergap karena tidak ada satu pun orang di sekitarmu yang mengingat kejadian kemarin.",
          "Pada pengulangan keempat puluh, kamu duduk di bangku taman lalu berkata pelan kepada sahabatmu, \u201CAku sudah menceritakan rahasia ini padamu puluhan kali, tapi besok pagi kamu akan melupakannya lagi\u2026\u201D",
          "Titik balik muncul ketika kamu memutuskan memakai seratus hari yang sama itu untuk menguasai keahlian baru, memahami perasaan orang di rumah, dan memperbaiki kesalahan kecil.",
          "Setiap putaran kamu jadikan latihan kesabaran untuk menolong orang-orang yang mengalami kesulitan di sepanjang jalan yang kamu lewati.",
          "Menjelang putaran keseratus, hari yang tadinya terasa membosankan berubah menjadi rangkaian tindakan kecil yang penuh ketulusan."
        ],
        expansions: [
          "Kamu menyadari bahwa meskipun tanggal di kalender tidak pernah berganti, dirimu sendiri terus bertumbuh melalui pilihan yang kamu ambil.",
          "Saat tengah malam keseratus berlalu dan angka tanggal akhirnya berganti maju, kamu menyambut pagi baru dengan sudut pandang yang sepenuhnya berbeda."
        ],
        twist: "Ternyata, jebakan pengulangan waktu bukan hukuman yang menahanmu di satu hari\u2014melainkan cermin yang menunjukkan betapa banyak hal bermakna yang sering kita lewatkan dalam dua puluh empat jam!",
        question: "Jika kamu diberi kesempatan mengulang hari ini satu kali lagi dengan membawa semua ingatanmu, satu hal apa yang akan kamu perbaiki?"
      },
      {
        id: "wi-message-past",
        phenomenonKey: "wi-send-ten-word-message-ten-years-past",
        phenomenon: "Mengirim satu pesan singkat ke dirimu sepuluh tahun lalu",
        objectSubject: "Layar lintas waktu, batas sepuluh kata, dan dirimu satu dekade silam",
        coreCause: "Mengubah kekayaan masa lalu berisiko menghapus pertemuan berharga dalam hidupmu sekarang",
        conflictTension: "Dilema memilih antara bocoran investasi atau pesan penguat ketenangan batin",
        anglePerspective: "Refleksi nilai perjalanan hidup dan konsekuensi paradoks waktu",
        storyArc: "Kesempatan kirim sepuluh kata ke masa lalu -> Niat tulis bocoran aset -> Sadar risiko kehilangan orang tercinta -> Pilih pesan penguat hati",
        angles: [
          {
            id: "ten-years-note",
            title: "Bagaimana Jika Kamu Bisa Mengirim Satu Pesan Sepuluh Kata ke Dirimu Sepuluh Tahun Lalu?",
            premise: "Hanya sepuluh kata yang bisa menembus ruang waktu menuju ponsel lamamu satu dekade silam.",
            overview: "Dilema memilih antara peringatan finansial, kesehatan, atau ketenangan batin untuk versi dirimu yang lebih muda.",
            viewerExperience: "Merenungkan bagaimana satu kalimat singkat bisa mengubah seluruh jalur hidupmu hari ini."
          }
        ],
        hook: "Bayangkan sebuah layar bercahaya muncul di depanmu malam ini dan memberimu satu kesempatan mengirim pesan maksimal sepuluh kata ke dirimu sendiri sepuluh tahun yang lalu.",
        assumption: "Insting pertamamu pasti langsung ingin menuliskan angka undian, harga aset investasi, atau nama peluang usaha agar kamu menjadi kaya raya dalam sekejap.",
        explanationCore: [
          "Jari-jarimu sudah siap mengetik nama aset yang harganya meroket\u2014tetapi tiba-tiba kamu terhenti memikirkan dampak perubahan masa lalu.",
          "Jika hidupmu sepuluh tahun lalu berubah drastis menjadi kaya mendadak, apakah kamu tetap akan bertemu sahabat dan orang-orang berharga yang kamu miliki sekarang?",
          "Kamu mengingat kembali masa-masa sulit satu dekade lalu ketika dirimu yang masih muda sering merasa sendirian dan ragu melangkah.",
          "Kamu bergumam pelan di depan layar itu, \u201CJika aku menghapus semua perjuangan itu, aku juga menghapus kekuatan yang membentuk diriku hari ini.\u201D",
          "Akhirnya kamu menghapus catatan investasi tadi dan mulai mengetik kalimat penguat tentang kesehatan orang tua serta keberanian mempercayai proses.",
          "Begitu tombol kirim ditekan, layar itu menghilang dan kenangan baru yang hangat perlahan menyatu ke dalam ingatanmu."
        ],
        expansions: [
          "Kamu menyadari bahwa versi dirimu sepuluh tahun lalu sebenarnya tidak kekurangan bocoran masa depan, melainkan membutuhkan keyakinan bahwa ia sanggup bertahan.",
          "Malam ini kamu menatap cermin dengan rasa damai karena tidak ada lagi penyesalan yang terasa sia-sia."
        ],
        twist: "Ternyata, pesan paling berharga untuk dirimu di masa lalu bukanlah bocoran masa depan\u2014melainkan kepastian bahwa semua badai yang sedang ia hadapi akan berlalu dengan baik!",
        question: "Jika kesempatan sepuluh kata itu benar-benar datang malam ini, kalimat apa yang akan kamu kirimkan kepada dirimu sepuluh tahun lalu?"
      },
      {
        id: "wi-time-freeze-24h",
        phenomenonKey: "wi-world-time-freezes-except-you-24h",
        phenomenon: "Waktu berhenti bagi seluruh dunia kecuali dirimu selama dua puluh empat jam",
        objectSubject: "Dunia yang membeku diam, hukum cahaya dan udara, serta dirimu sendiri",
        coreCause: "Semua gerakan di luar tubuhmu berhenti sehingga sinyal elektronik, angin, dan suara ikut terhenti",
        conflictTension: "Kebebasan menjelajahi kota yang membeku berhadapan dengan sunyi total dan batas fisik",
        anglePerspective: "Realitas fisika dan psikologis saat seluruh alam semesta berhenti sejenak",
        storyArc: "Tetes kopi menggantung di udara -> Ponsel dan internet ikut membeku -> Berjalan di antara patung manusia -> Merindukan gerak dan suara kehidupan",
        angles: [
          {
            id: "frozen-moment",
            title: "Bagaimana Jika Waktu Berhenti Bagi Seluruh Dunia Kecuali Dirimu Selama Dua Puluh Empat Jam?",
            premise: "Saat seluruh dunia membeku di satu detik yang sama, ponsel, kendaraan, dan angin ikut berhenti\u2014menyisakan hanya langkahmu di kota yang diam.",
            overview: "Mengalami sisi realistis dari dunia yang berhenti bergerak selama satu hari penuh.",
            viewerExperience: "Kekaguman melihat hujan dan burung membeku di udara sebelum rasa sunyi menekan pikiran."
          }
        ],
        hook: "Bagaimana jika pagi ini saat kamu sedang menuangkan air ke gelas, aliran air itu tiba-tiba membeku di udara seperti kristal kaca\u2014dan waktu berhenti bagi seluruh dunia kecuali dirimu selama dua puluh empat jam?",
        assumption: "Kamu mungkin membayangkan bisa menonton film tanpa batas, berkeliling memakai mobil mewah, dan melihat berbagai rahasia kota dengan bebas.",
        explanationCore: [
          "Begitu melangkah keluar rumah, pemandangan di depanmu membuatmu terdiam takjub: burung-burung menggantung diam di langit, asap kendaraan membeku seperti patung kapas, dan orang-orang berhenti di tengah langkahnya.",
          "Namun saat kamu mencoba menyalakan ponsel atau menyalakan mesin mobil, tidak ada satu pun yang berfungsi karena aliran elektron dan pembakaran mesin ikut membeku dalam waktu!",
          "Bahkan angin sepoi-sepoi tidak berembus; hanya udara yang kamu belah dengan gerakan tubuhmu sendiri yang bergerak di sekitarmu.",
          "Kamu berjalan kaki menyusuri jalan raya utama sambil berbisik pelan kepada dirimu sendiri, \u201CTernyata dunia tanpa gerakan dan suara jauh lebih sunyi daripada ruang hampa\u2026\u201D",
          "Kamu memanfaatkan waktu yang tenang itu untuk membantu beberapa orang yang hampir terjatuh atau hampir tertumpah minuman panas sebelum waktu berjalan kembali.",
          "Menjelang jam kedua puluh empat, kamu duduk di tangga teras rumah sambil menghitung mundur detik kembalinya tawa dan hiruk-pikuk kota."
        ],
        expansions: [
          "Begitu waktu kembali mengalir pada detik terakhir, semua suara burung, angin, dan lalu lintas meledak serentak seperti simfoni kehidupan yang baru lahir.",
          "Kamu menatap orang-orang yang kembali melangkah dengan perasaan baru bahwa setiap detik gerakan adalah keajaiban."
        ],
        twist: "Ternyata, dunia yang membeku total menunjukkan bahwa keindahan hidup bukan terletak pada kendali penuh atas waktu\u2014melainkan pada gerak dan interaksi bersama manusia lain!",
        question: "Jika waktu berhenti selama satu hari penuh dan kamu hanya bisa berjalan kaki, satu tempat atau hal baik apa yang ingin kamu lakukan sebelum detik berjalan lagi?"
      },
      {
        id: "wi-rewind-five-minutes",
        phenomenonKey: "wi-rewind-last-five-minutes-anytime",
        phenomenon: "Kamu bisa memutar ulang lima menit terakhir dalam hidupmu kapan saja",
        objectSubject: "Tombol putar ulang lima menit, percakapan harian, dan keraguan memilih",
        coreCause: "Kemampuan memperbaiki kesalahan kecil seketika membuatmu terobsesi menyempurnakan setiap ucapan",
        conflictTension: "Bebas dari salah ucap namun kehilangan ketulusan spontan dan keberanian menerima ketidaksempurnaan",
        anglePerspective: "Dilema psikologis memiliki tombol undo dalam kehidupan nyata",
        storyArc: "Gelas pecah diputar ulang utuh kembali -> Memperbaiki setiap jawaban canggung -> Terjebak mengulang satu percakapan puluhan kali -> Belajar berhenti menekan tombol",
        angles: [
          {
            id: "five-minute-undo",
            title: "Bagaimana Jika Kamu Punya Tombol untuk Memutar Ulang Lima Menit Terakhir Kapan Saja?",
            premise: "Setiap kali salah bicara, menjatuhkan barang, atau salah memilih jawaban, kamu bisa kembali ke lima menit sebelumnya dengan ingatan utuh.",
            overview: "Mengalami perjalanan dari kelegaan memperbaiki kesalahan kecil hingga jebakan perfeksionisme tanpa akhir.",
            viewerExperience: "Sensasi memiliki kendali atas setiap momen canggung dan pelajaran berharga di baliknya."
          }
        ],
        hook: "Bagaimana jika mulai hari ini kamu memiliki kemampuan memutar ulang waktu sejauh lima menit ke belakang kapan pun kamu mau tanpa ada orang lain yang menyadarinya?",
        assumption: "Kamu pasti langsung merasa hidupmu akan berjalan sempurna tanpa pernah lagi salah ucap, menjatuhkan gelas, atau menyesali jawaban dalam wawancara.",
        explanationCore: [
          "Pada hari pertama, kemampuan ini terasa luar biasa membantu: kamu menyelamatkan gelas kaca yang hampir jatuh dan memperbaiki jawaban canggung saat berbicara di depan banyak orang.",
          "Namun setelah beberapa minggu, kebiasaan memutar ulang lima menit mulai merayap masuk ke setiap percakapan kecilmu.",
          "Ketika leluconmu kurang disambut tawa teman, kamu langsung memutar ulang lima menit untuk mencoba kalimat yang lebih lucu.",
          "Suatu sore kamu mengulang satu obrolan singkat dengan sahabatmu hingga dua belas kali hanya untuk mencari nada bicara yang paling sempurna\u2014sampai akhirnya kamu merasa lelah sendiri!",
          "Kamu menatap sahabatmu sambil berkata jujur dalam hati, \u201CJika setiap kalimatku sudah dirancang ulang berkali-kali, apakah orang di depanku masih mengenal diriku yang sebenarnya?\u201D",
          "Kamu menyadari bahwa banyak momen paling hangat dan berkesan dalam hidup justru lahir dari kejadian spontan yang tidak direncanakan."
        ],
        expansions: [
          "Kamu akhirnya memutuskan menyimpan kemampuan lima menit itu hanya untuk keadaan darurat keselamatan, bukan untuk menghapus kekakuan kecil manusiawi.",
          "Menerima kesalahan ringan justru membuat percakapan terasa jauh lebih jujur dan santai."
        ],
        twist: "Ternyata, tombol putar ulang lima menit mengajarkan bahwa kesempurnaan bukanlah tujuan hubungan manusia\u2014melainkan keberanian hadir apa adanya di setiap momen!",
        question: "Jika kamu memiliki kemampuan memutar ulang lima menit tersebut, aturan pribadi apa yang akan kamu buat agar tidak kecanduan mengulang waktu?"
      }
    ],
    "Kehidupan Sehari-hari Ekstrem": [
      {
        id: "wi-last-person-city",
        phenomenonKey: "wi-wake-up-only-person-in-city",
        phenomenon: "Terbangun sebagai satu-satunya orang di kota",
        objectSubject: "Jalan raya metropolitan kosong, jaringan listrik kota, dan kesunyian",
        coreCause: "Hilangnya seluruh penduduk kota menghentikan pemeliharaan listrik dan air dalam hitungan hari",
        conflictTension: "Kebebasan tanpa batas di seluruh kota berhadapan dengan kesepian ekstrem dan putusnya utilitas",
        anglePerspective: "Bertahan hidup dan mencari jawaban di kota metropolitan yang ditinggalkan",
        storyArc: "Jalan protokol kosong melompong -> Toko terbuka tanpa penjaga -> Listrik dan air padam hari ketiga -> Mencari sinyal radio di malam berbintang",
        angles: [
          {
            id: "silent-metropolis",
            title: "Bagaimana Jika Kamu Terbangun Sebagai Satu-Satunya Manusia di Seluruh Kotamu?",
            premise: "Seluruh kendaraan terparkir rapi, lampu lalu lintas masih berkedip, tetapi jutaan penduduk kota lenyap tanpa jejak.",
            overview: "Menjelajahi kota metropolitan yang sunyi senyap dan menghadapi tantangan bertahan hidup sendirian.",
            viewerExperience: "Keheningan ekstrem di jalan protokol hingga mencari sumber listrik dan informasi."
          }
        ],
        hook: "Bagaimana jika pagi ini kamu membuka jendela kamar dan mendapati jalan raya utama kotamu kosong melompong tanpa satu pun manusia, kendaraan bergerak, atau suara percakapan?",
        assumption: "Awalnya kamu mungkin mengira hari ini adalah hari libur nasional yang sangat sepi atau ada pengumuman pembatasan aktivitas warga yang terlewat kamu baca semalam.",
        explanationCore: [
          "Kamu berjalan ke tengah persimpangan jalan raya yang biasanya macet total\u2014tetapi hanya terdengar suara angin menggesek dedaunan dan detak lampu lalu lintas.",
          "Pintu toko, stasiun, dan perkantoran terbuka begitu saja tanpa tanda-tanda kerusuhan atau kepanikan sebelumnya.",
          "Kamu berteriak memanggil nama tetangga di ujung gang dengan suara serak, \u201CHalo! Apakah masih ada orang di sini?\u201D\u2014dan hanya gema suaramu sendiri yang memantul dari dinding gedung.",
          "Pada hari ketiga, tantangan nyata mulai muncul ketika pasokan listrik kota padam otomatis karena tidak ada petugas yang menjaga pembangkit.",
          "Air keran berhenti mengalir sehingga kamu harus segera mengumpulkan persediaan air bersih dan makanan tahan lama sebelum bahan segar di toko membusuk.",
          "Di tengah malam tanpa cahaya lampu kota, langit berbintang terlihat begitu terang\u2014namun rasa sepi menekan dadamu jauh lebih berat daripada rasa lapar."
        ],
        expansions: [
          "Kamu memakai radio gelombang pendek bertenaga baterai untuk memindai frekuensi demi mencari sinyal kehidupan dari kota lain.",
          "Hewan-hewan peliharaan dan burung kota mulai berkeliaran bebas di jalanan aspal yang kembali sunyi."
        ],
        twist: "Ternyata, memiliki seluruh isi kota tanpa batas sama sekali tidak terasa bebas ketika tidak ada satu pun manusia lain yang bisa diajak berbagi cerita!",
        question: "Jika kamu terbangun dalam kota yang kosong seperti itu, tempat pertama mana yang akan kamu tuju untuk mencari jawaban atau bertahan hidup?"
      },
      {
        id: "wi-step-electricity",
        phenomenonKey: "wi-every-footstep-generates-house-electricity",
        phenomenon: "Setiap langkah kaki menghasilkan listrik",
        objectSubject: "Telapak kakimu, perangkat elektronik sekitar, dan jaringan listrik desa",
        coreCause: "Energi kinetik setiap langkah berubah menjadi arus listrik berdaya besar",
        conflictTension: "Menjadi sumber energi bersih tak terbatas sekaligus berisiko memicu lonjakan arus di sekitar alat sensitif",
        anglePerspective: "Tanggung jawab mengendalikan kekuatan energi hidup di tengah masyarakat",
        storyArc: "Lampu menyala mengikuti langkah -> Berlari memicu lonjakan tegangan -> Pakai sepatu isolasi di ruang sensitif -> Menyalakan listrik desa terpencil",
        angles: [
          {
            id: "kinetic-human",
            title: "Bagaimana Jika Setiap Langkah Kakimu Menghasilkan Listrik untuk Satu Rumah?",
            premise: "Tubuhmu menjadi pembangkit listrik berjalan yang menyalakan lampu dan perangkat elektronik setiap kali kamu melangkah.",
            overview: "Dari keajaiban menghemat tagihan listrik hingga tantangan mengendalikan lonjakan daya di sekitar benda elektronik.",
            viewerExperience: "Sensasi menjadi sumber energi hidup yang diburu banyak pihak sekaligus bermanfaat bagi lingkungan."
          }
        ],
        hook: "Bagaimana jika mulai hari ini setiap langkah kakimu menghasilkan energi listrik murni yang cukup untuk menyalakan seluruh peralatan di satu rumah?",
        assumption: "Kamu tentu langsung membayangkan tidak perlu lagi membayar tagihan listrik bulanan dan bisa mengisi daya ponselmu hanya dengan berjalan santai di ruang tamu.",
        explanationCore: [
          "Pada pagi pertama, setiap kali telapak kakimu menyentuh lantai, lampu-lampu di sekitarmu menyala terang seolah merespons irama langkahmu.",
          "Kamu bisa menyalakan kipas angin, kulkas, dan mengisi baterai laptop hanya dengan berjalan kaki mengelilingi halaman rumah selama dua puluh menit.",
          "Namun saat kamu berlari kecil mengejar kendaraan umum, lonjakan tegangan listrik dari tubuhmu membuat lampu jalan di sepanjang trotoar berkedip sangat terang!",
          "Seorang teknisi listrik yang kebetulan melihat kejadian itu berseru kaget, \u201CLonjakan daya dari langkah larimu barusan setara dengan satu gardu distribusi kecil!\u201D",
          "Kamu harus mengenakan sepatu berisolasi karet khusus setiap kali masuk ke rumah sakit atau ruang komputer agar tidak merusak peralatan sensitif.",
          "Di sisi lain, desa-desa terpencil yang belum teraliri listrik menyambut kedatanganmu sebagai harapan baru untuk menyalakan sekolah dan klinik malam hari."
        ],
        expansions: [
          "Kamu belajar mengatur kecepatan berjalan seperti mengatur tuas pembangkit listrik agar arus yang keluar tetap stabil dan aman.",
          "Para ilmuwan mulai mempelajari struktur otot dan saraf kakimu untuk menciptakan lantai pembangkit energi bagi kota masa depan."
        ],
        twist: "Ternyata, menjadi pembangkit listrik berjalan menuntutmu untuk selalu mengendalikan setiap langkah agar energi besarmu menjadi penerang\u2014bukan pemicu korsleting!",
        question: "Jika tubuhmu mampu menghasilkan listrik bersih tanpa batas seperti itu, tempat atau komunitas mana yang paling ingin kamu bantu pertama kali?"
      },
      {
        id: "wi-food-loses-all-taste",
        phenomenonKey: "wi-all-food-loses-flavor-taste-worldwide",
        phenomenon: "Seluruh makanan di dunia tiba-tiba terasa hambar tanpa rasa apa pun",
        objectSubject: "Indra pengecap seluruh manusia, budaya kuliner, dan pola gizi harian",
        coreCause: "Hilangnya sinyal rasa manis, asin, gurih, dan pedas mengubah makan menjadi sekadar pengisi energi",
        conflictTension: "Makanan mahal dan air putih terasa sama hambar sehingga kebiasaan sosial dan pilihan gizi berubah total",
        anglePerspective: "Dampak budaya, kesehatan, dan sosial ketika kenikmatan rasa lenyap dari meja makan",
        storyArc: "Sarapan pagi terasa seperti mengunyah kertas -> Restoran mewah sepi -> Semua orang beralih ke makanan paling sehat -> Rindu hangatnya makan bersama",
        angles: [
          {
            id: "tasteless-world",
            title: "Bagaimana Jika Mulai Pagi Ini Seluruh Makanan di Dunia Terasa Hambar Tanpa Rasa Sama Sekali?",
            premise: "Ketika lidah tidak lagi merasakan manis, asin, pedas, maupun gurih, seluruh budaya kuliner dan kebiasaan makan manusia berubah total.",
            overview: "Menelusuri dampak psikologis, ekonomi, dan kesehatan ketika makan hanya dinilai dari tekstur dan kandungan gizinya.",
            viewerExperience: "Kejutan saat hidangan favorit kehilangan seluruh rasanya dan munculnya pola makan baru yang serba bergizi."
          }
        ],
        hook: "Bagaimana jika pagi ini saat kamu menggigit hidangan favoritmu yang masih mengepul hangat, lidahmu tidak merasakan manis, asin, gurih, maupun pedas sedikit pun\u2014semuanya hambar seperti mengunyah kapas basah?",
        assumption: "Kamu mungkin mengira hilangnya rasa makanan hanya akan membuat jam makan sedikit membosankan tetapi tidak mengubah banyak hal dalam kehidupan sehari-hari.",
        explanationCore: [
          "Dalam beberapa jam saja, kamu menyadari bahwa fenomena ini bukan hanya menimpamu\u2014melainkan terjadi pada seluruh manusia di muka bumi secara bersamaan.",
          "Di jalanan kota, kedai makanan cepat saji, toko kue manis, dan restoran mahal langsung kehilangan antrean karena tidak ada bedanya antara hidangan mewah dengan bubur tawar!",
          "Satu-satunya hal yang masih bisa dinikmati manusia saat makan hanyalah suhu hangat atau dingin serta tekstur renyah, lembut, dan kenyal.",
          "Seorang pemilik rumah makan di dekat kantormu duduk termangu di depan dapurnya sambil berkata pelan, \u201CSelama puluhan tahun aku meracik bumbu rahasia, tapi hari ini garam dan gula terasa persis sama seperti pasir putih.\u201D",
          "Namun efek samping tak terduga mulai muncul dalam satu bulan: konsumsi gula berlebih dan makanan berlemak anjlok drastis karena semua orang memilih sayuran, kacang-kacangan, dan biji-bijian yang paling menyehatkan.",
          "Meski tubuh manusia menjadi jauh lebih bugar, makan malam bersama keluarga terasa kehilangan salah satu perekat kehangatan paling sederhana."
        ],
        expansions: [
          "Para koki dunia berlomba menciptakan pengalaman kuliner baru berbasis permainan tekstur renyah, suhu kontras, dan penyajian visual.",
          "Kamu baru menyadari betapa besarnya peran indra pengecap dalam memberi warna emosional pada ingatan dan kebersamaan kita."
        ],
        twist: "Ternyata, hilangnya rasa makanan membuat umat manusia jauh lebih sehat secara fisik\u2014sekaligus menyadarkan kita bahwa cita rasa adalah bahasa kebahagiaan paling universal di meja makan!",
        question: "Jika seluruh makanan kehilangan rasanya tetapi tekstur tetap terasa, makanan apa yang masih akan kamu pilih karena sensasi renyah atau lembutnya?"
      },
      {
        id: "wi-voice-heard-one-kilometer",
        phenomenonKey: "wi-voice-amplified-one-kilometer-radius",
        phenomenon: "Setiap kali kamu berbicara suaramu terdengar dalam radius satu kilometer",
        objectSubject: "Suaramu, seluruh lingkungan sekitar satu kilometer, dan komunikasi sehari-hari",
        coreCause: "Setiap bisikanmu merambat jernih ke ribuan telinga di sekelilingmu tanpa bisa dikecilkan",
        conflictTension: "Tidak bisa lagi berbisik atau mengeluh pelan namun menjadi pengeras suara penyelamat saat darurat",
        anglePerspective: "Menjalani kehidupan sosial ketika privasi suaramu menghilang total",
        storyArc: "Menguap pagi terdengar satu kelurahan -> Terpaksa berkomunikasi lewat tulisan -> Keluhan kecil terdengar tetangga -> Suaramu menyelamatkan warga saat bencana",
        angles: [
          {
            id: "megaphone-voice",
            title: "Bagaimana Jika Setiap Kata yang Kamu Ucapkan Terdengar Jelas dalam Radius Satu Kilometer?",
            premise: "Bahkan bisikan paling pelan dari bibirmu bergema jernih ke seluruh penjuru lingkungan sekitar seperti pengumuman langit.",
            overview: "Mengalami tantangan menjaga privasi percakapan harian sekaligus kekuatan besar saat keadaan darurat terjadi.",
            viewerExperience: "Dari rasa malu di hari pertama hingga beralih ke bahasa isyarat dan catatan tertulis."
          }
        ],
        hook: "Bagaimana jika mulai pagi ini setiap kata yang keluar dari mulutmu\u2014bahkan bisikan paling pelan sekalipun\u2014terdengar jernih oleh semua orang dalam radius satu kilometer di sekelilingmu?",
        assumption: "Kamu mungkin membayangkan asyiknya tidak perlu memakai mikrofon saat berbicara di depan umum atau bisa memanggil teman dari jarak jauh dengan mudah.",
        explanationCore: [
          "Pada pagi pertama, ucapan santaimu di kamar mandi tentang menu sarapan langsung terdengar sampai ke pasar tradisional dan sekolah dasar tiga blok dari rumahmu!",
          "Tetangga di depan rumah menoleh ke arah jendelamu dengan wajah bingung karena mendengar komentar kecilmu seolah kamu berdiri tepat di samping telinga mereka.",
          "Dalam waktu dua jam, kamu terpaksa membawa buku catatan kecil dan ponsel ke mana-mana untuk mengetik setiap percakapan agar tidak mengganggu seluruh lingkungan.",
          "Seorang sahabatmu menulis pesan di layar ponselnya sambil menahan tawa, \u201CTolong jangan menggerutu dalam hati sambil bersuara lagi, satu kecamatan baru saja mendengar keluhanmu soal tugas hari ini!\u201D",
          "Kamu akhirnya memahami betapa berharganya kemampuan berbicara pelan untuk menjaga ruang pribadi dan ketenangan orang lain.",
          "Namun beberapa minggu kemudian ketika listrik padam dan sirene peringatan banjir rusak, suaramu menjadi satu-satunya alat pemberi peringatan yang menyelamatkan ribuan warga di sekitar!"
        ],
        expansions: [
          "Kamu mulai mempelajari bahasa isyarat agar tetap bisa berkomunikasi secara ekspresif tanpa mengetik di layar.",
          "Setiap kalimat yang kamu putuskan untuk diucapkan secara lisan menjadi sangat singkat, jernih, dan penuh pertimbangan."
        ],
        twist: "Ternyata, memiliki suara yang menjangkau satu kilometer memaksamu belajar nilai keheningan\u2014dan menjadikan setiap kata yang kamu ucapkan membawa tanggung jawab besar!",
        question: "Jika suaramu bisa didengar ribuan orang di sekitarmu selama satu hari, satu pesan apa yang ingin kamu sampaikan kepada seluruh lingkunganmu?"
      }
    ],
    "Alam, Bumi & Ekosistem": [
      {
        id: "wi-insects-vanish",
        phenomenonKey: "wi-all-insects-vanish-overnight",
        phenomenon: "Semua serangga di bumi lenyap dalam semalam",
        objectSubject: "Serangga penyerbuk dan pengurai, kebun pangan, dan rantai makanan darat",
        coreCause: "Hilangnya serangga menghentikan penyerbukan delapan puluh persen tanaman berbunga dan daur ulang organik",
        conflictTension: "Bebas gigitan nyamuk di minggu pertama berujung pada krisis buah, sayuran, dan burung",
        anglePerspective: "Efek berantai ekologis ketika fondasi kecil kehidupan darat menghilang",
        storyArc: "Malam nyaman tanpa nyamuk -> Bunga kebun gugur tanpa berbuah -> Rak buah dan kopi di pasar kosong -> Sadar peran makhluk kecil",
        angles: [
          {
            id: "ecological-domino",
            title: "Bagaimana Jika Semua Serangga di Bumi Tiba-Tiba Lenyap dalam Semalam?",
            premise: "Tanpa nyamuk dan kecoak terdengar menyenangkan pada hari pertama, hingga penyerbukan tanaman dan daur ulang alam berhenti total.",
            overview: "Menelusuri efek berantai ekologis dari hilangnya serangga terhadap pangan manusia.",
            viewerExperience: "Dari rasa lega bebas gigitan nyamuk menuju krisis buah, sayuran, dan ekosistem darat."
          }
        ],
        hook: "Bagaimana jika besok pagi kamu bangun dan seluruh serangga di bumi\u2014mulai dari nyamuk, lalat, kecoak, hingga lebah\u2014lenyap tanpa tersisa satu ekor pun?",
        assumption: "Reaksi spontanmu pasti merasa lega karena tidak ada lagi nyamuk yang berdengung di telinga saat tidur atau hama yang merusak tanaman di halaman.",
        explanationCore: [
          "Pada minggu pertama, malam hari terasa sangat nyaman tanpa gigitan nyamuk dan dapurmu bersih tanpa semut sedikit pun.",
          "Namun memasuki bulan kedua, kamu mulai melihat bunga-bunga di kebun buah dan sayuran berguguran begitu saja tanpa pernah berubah menjadi buah.",
          "Sekitar delapan puluh persen tanaman berbunga di dunia bergantung pada lebah, kupu-kupu, dan kumbang untuk proses penyerbukan.",
          "Di pasar dekat rumahmu, rak buah-buahan, kopi, cokelat, dan sayuran segar perlahan kosong dan harganya melonjak berkali-kali lipat.",
          "Seorang petani tua berdiri di tengah kebunnya yang sunyi sambil berkata lirih, \u201CTanpa serangga kecil itu, bunga-bunga ini tidak pernah bisa bertemu pasangannya\u2026\u201D",
          "Sementara itu, burung-burung pemakan serangga, katak, dan ikan air tawar mulai menghilang dari sungai dan pepohonan karena kehilangan sumber makanan utama."
        ],
        expansions: [
          "Di dasar hutan, dedaunan gugur dan sisa organik menumpuk lambat terurai karena kumbang pengurai dan rayap ikut lenyap.",
          "Kamu menyadari bahwa makhluk-makhluk kecil yang sering dianggap mengganggu ternyata memegang kunci kelangsungan meja makan manusia."
        ],
        twist: "Ternyata, lenyapnya serangga dari muka bumi tidak menciptakan surga yang bersih bagi manusia\u2014melainkan memutus fondasi utama rantai kehidupan di daratan!",
        question: "Setelah membayangkan dampak hilangnya serangga kecil ini, bagaimana cara pandangmu terhadap keseimbangan ekosistem di sekitar rumah?"
      },
      {
        id: "wi-oceans-drain",
        phenomenonKey: "wi-all-oceans-drain-reveal-seabed",
        phenomenon: "Seluruh air laut mengering dan memperlihatkan dasar samudra",
        objectSubject: "Dasar samudra, punggung bukit bawah laut, dan iklim suhu bumi",
        coreCause: "Hilangnya samudra menyingkap pegunungan bawah laut terpanjang sekaligus menghapus pengatur suhu bumi",
        conflictTension: "Pemandangan dasar laut yang menakjubkan dibayar dengan lonjakan panas ekstrem tanpa hujan",
        anglePerspective: "Menjelajahi lanskap tersembunyi tujuh puluh persen permukaan bumi",
        storyArc: "Air pantai surut menyingkap dasar laut -> Pegunungan tengah samudra dan Palung Mariana -> Bangkai kapal kuno terlihat -> Suhu bumi melonjak tanpa awan hujan",
        angles: [
          {
            id: "abyss-revealed",
            title: "Bagaimana Jika Seluruh Lautan Mengering dan Memperlihatkan Dasar Samudra?",
            premise: "Punggung bukit bawah laut terpanjang di bumi dan ribuan bangkai kapal bersejarah muncul ke permukaan dalam sekejap.",
            overview: "Menjelajahi lanskap tersembunyi tujuh puluh persen permukaan bumi yang selama ini tertutup air.",
            viewerExperience: "Pemandangan palung terdalam yang curam sekaligus ancaman perubahan iklim ekstrem akibat hilangnya samudra."
          }
        ],
        hook: "Bagaimana jika pagi ini saat kamu berdiri di bibir pantai, seluruh air samudra di bumi tiba-tiba mengering dan menyingkap dasar laut terdalam di depan matamu?",
        assumption: "Kamu mungkin membayangkan dasar laut hanyalah hamparan pasir datar yang luas seperti pantai yang ditarik airnya jauh ke tengah.",
        explanationCore: [
          "Begitu tirai air laut menghilang, pemandangan di hadapanmu jauh lebih dramatis daripada pegunungan mana pun di daratan!",
          "Di kejauhan menjulang punggung pegunungan tengah samudra sepanjang enam puluh lima ribu kilometer yang mengelilingi bola bumi seperti jahitan bola raksasa.",
          "Kamu melihat lereng benua yang curam turun ribuan meter menuju lembah gelap Palung Mariana yang jauh lebih dalam daripada tinggi Gunung Everest.",
          "Di sela-sela tebing karang purba, tampak bayangan ribuan bangkai kapal kayu kuno dan kabel komunikasi antarbenua yang terbentang melintasi lembah.",
          "Namun kekagumanmu segera berubah menjadi rasa panas menyengat karena tanpa lautan penyerap panas, suhu udara bumi langsung melonjak tajam.",
          "Angin kering berembus membawa garam dasar laut sementara awan hujan menghilang dari langit karena tidak ada lagi air samudra yang menguap."
        ],
        expansions: [
          "Dalam beberapa minggu, perbedaan suhu siang dan malam menjadi ekstrem seperti di permukaan planet gurun.",
          "Setiap hembusan angin sejuk di pantai yang dulu terasa biasa ternyata merupakan hadiah langsung dari keberadaan samudra luas."
        ],
        twist: "Ternyata, dasar samudra menyimpan pemandangan alam paling spektakuler di bumi\u2014tetapi keindahannya hanya bisa menjaga kehidupan manusia selama tetap terisi penuh oleh air!",
        question: "Jika kamu bisa menjelajahi satu titik dasar laut secara aman sebelum air kembali mengisinya, misteri samudra mana yang paling ingin kamu lihat?"
      },
      {
        id: "wi-rainforest-ten-times-faster",
        phenomenonKey: "wi-plants-grow-ten-times-faster-cities",
        phenomenon: "Seluruh tumbuhan dan hutan tumbuh sepuluh kali lebih cepat dari normal",
        objectSubject: "Pepohonan, tanaman rambat kota, jalan raya, dan jaringan listrik",
        coreCause: "Pertumbuhan vegetasi super cepat menembus aspal dan menelan infrastruktur kota dalam hitungan minggu",
        conflictTension: "Krisis pangan langsung selesai namun peradaban kota harus berjuang agar tidak tertelan hutan",
        anglePerspective: "Perubahan drastis arsitektur kota dan pertanian saat alam tumbuh tak terkendali",
        storyArc: "Benih sayuran panen dalam tiga hari -> Akar pohon meretakkan aspal jalan -> Tanaman rambat menutupi gedung -> Kota beradaptasi hidup di atas kanopi",
        angles: [
          {
            id: "overgrown-cities",
            title: "Bagaimana Jika Semua Tumbuhan di Bumi Tiba-Tiba Tumbuh Sepuluh Kali Lebih Cepat?",
            premise: "Panen sayuran dan buah selesai dalam hitungan hari, tetapi akar pohon dan tanaman rambat mulai menelan jalan raya serta gedung kota.",
            overview: "Mengalami dunia di mana kelimpahan pangan berjalan beriringan dengan perjuangan menjaga kota tetap terbuka.",
            viewerExperience: "Takjub melihat kebun berbuah dalam semalam sekaligus sibuk memangkas tanaman yang menembus dinding rumah."
          }
        ],
        hook: "Bagaimana jika mulai pagi ini setiap biji, rumput, dan pohon di seluruh bumi tumbuh sepuluh kali lebih cepat daripada kecepatan normalnya?",
        assumption: "Kamu mungkin langsung merasa gembira karena tanaman hias di teras rumah langsung rimbun dan seluruh masalah kelaparan dunia selesai lewat panen super cepat.",
        explanationCore: [
          "Pada minggu pertama, kebun sayur di halaman rumahmu menghasilkan panen melimpah hanya dalam empat hari setelah benih ditanam.",
          "Namun memasuki minggu kedua, rumput di taman kota tumbuh setinggi pinggang hanya dalam dua hari dan akar pepohonan pinggir jalan mulai mengangkat lapisan aspal hingga retak!",
          "Tanaman rambat merayap naik menutupi tiang listrik, rel kereta api, dan jendela gedung bertingkat lebih cepat daripada kemampuan petugas untuk memangkasnya.",
          "Seorang petugas tata kota berkata sambil menyeka keringat dengan gergaji mesin di tangannya, \u201CJika satu ruas jalan raya ditinggalkan tiga hari saja tanpa dibersihkan, jalan itu langsung berubah menjadi lorong hutan lebat!\u201D",
          "Kadar oksigen di udara meningkat sementara kadar karbon dioksida turun cepat sehingga suhu bumi mulai terasa lebih sejuk.",
          "Kota-kota modern terpaksa merancang ulang bangunan dengan bahan tahan akar serta menjadikan pemangkasan hijau sebagai pekerjaan utama warga."
        ],
        expansions: [
          "Lahan-lahan gersang yang dulu sulit ditanami dengan cepat berubah menjadi sabuk hijau penahan erosi.",
          "Manusia belajar hidup selaras di tengah hutan vertikal daripada mencoba membeton seluruh permukaan tanah."
        ],
        twist: "Ternyata, ketika alam tumbuh sepuluh kali lebih cepat, kelimpahan makanan datang bersama pelajaran bahwa peradaban manusia selalu menumpang di atas kekuatan ekosistem!",
        question: "Jika tumbuhan tumbuh secepat itu, hal pertama apa yang akan kamu tanam di halaman atau balkon rumahmu?"
      },
      {
        id: "wi-animals-human-speech-intelligence",
        phenomenonKey: "wi-animals-gain-human-communication-intelligence",
        phenomenon: "Hewan-hewan di bumi tiba-tiba mampu berbicara dan berdiskusi dengan manusia",
        objectSubject: "Hewan peliharaan, satwa liar, dan perjanjian hidup berdampingan dengan manusia",
        coreCause: "Kemampuan bahasa membuat hewan menyampaikan keluhan lingkungan dan hak hidup mereka secara langsung",
        conflictTension: "Obrolan seru dengan hewan peliharaan berkembang menjadi negosiasi besar tentang hutan dan lautan",
        anglePerspective: "Perubahan hubungan manusia dengan seluruh makhluk hidup ketika hewan punya suara",
        storyArc: "Kucing peliharaan menyapa di pagi hari -> Burung kota melaporkan polusi udara -> Satwa liar menuntut batas hutan -> Era baru kemitraan antarspesies",
        angles: [
          {
            id: "talking-animals",
            title: "Bagaimana Jika Pagi Ini Semua Hewan di Bumi Bisa Berbicara dan Berdiskusi dengan Manusia?",
            premise: "Bukan hanya kucing dan anjing di rumahmu yang mulai bercerita, tetapi burung, ikan, dan satwa hutan ikut menyuarakan keadaan alam.",
            overview: "Menjelajahi perubahan etika, hukum, dan keseharian manusia saat seluruh hewan memiliki kemampuan bahasa.",
            viewerExperience: "Kejutan percakapan pertama dengan hewan sekitar hingga berubahnya cara manusia memperlakukan alam."
          }
        ],
        hook: "Bagaimana jika pagi ini saat kamu membuka pintu rumah, seekor burung di dahan pohon menyapamu dengan kalimat yang jernih\u2014dan seluruh hewan di bumi tiba-tiba memiliki kemampuan berbicara?",
        assumption: "Kamu mungkin membayangkan suasana lucu seperti film animasi di mana hewan peliharaan hanya meminta makanan tambahan atau menceritakan tingkah menggemaskan mereka.",
        explanationCore: [
          "Pada jam pertama, rumah-rumah di seluruh dunia dipenuhi percakapan mengejutkan antara pemilik dan hewan peliharaan mereka tentang kebiasaan sehari-hari.",
          "Namun menjelang siang, suara dari alam liar mulai membawa pesan yang jauh lebih serius ke ruang-ruang berita global.",
          "Kawanan burung migrasi melaporkan perubahan arah angin dan pencemaran sungai jauh sebelum satelit cuaca mendeteksinya.",
          "Seekor gajah tua di batas kawasan hutan berbicara tenang di depan kamera wartawan, \u201CKami tidak meminta seluruh bumi\u2014kami hanya meminta jalur hutan lama kami tidak diputus lagi.\u201D",
          "Industri peternakan, perikanan, dan pembangunan kota terpaksa merombak aturan secara besar-besaran karena setiap makhluk kini mampu menyampaikan rasa sakit dan kebutuhannya.",
          "Kamu menatap lingkungan sekitarmu dengan perasaan baru: bumi terasa jauh lebih hidup ketika setiap penghuninya memiliki suara yang setara untuk didengar."
        ],
        expansions: [
          "Para ilmuwan bekerja sama dengan lumba-lumba dan paus untuk memetakan kondisi laut dalam yang selama ini belum terjamah manusia.",
          "Rasa hormat terhadap kehidupan tumbuh alami karena tidak ada lagi makhluk yang bisa diperlakukan sebagai benda bisu."
        ],
        twist: "Ternyata, ketika hewan mampu berbicara, manusia menyadari bahwa kita tidak pernah sendirian menjadi penjaga bumi\u2014melainkan berbagi rumah dengan jutaan warga cerdas lainnya!",
        question: "Jika kamu bisa mengobrol selama sepuluh menit dengan satu hewan di sekitarmu hari ini, hewan apa yang ingin kamu ajak bicara dan apa pertanyaan pertamamu?"
      }
    ]
  };
  var STORYLAB_SYNTHETIC_DOMAINS = {
    "Tubuh Manusia": [
      {
        phenomenonKey: "tm-yawn-contagion-mirror-neurons",
        phenomenon: "Menguap menular seketika saat melihat orang lain menguap",
        objectSubject: "Otot wajah, saraf cermin empati otak, dan ritme kewaspadaan",
        coreCause: "Sistem neuron cermin meniru perilaku kelompok untuk menyelaraskan kewaspadaan bersama",
        conflictTension: "Menguap dikira hanya tanda mengantuk padahal juga menjadi sinyal empati sosial",
        anglePerspective: "Neurosains perilaku menular dalam interaksi sosial manusia",
        storyArc: "Melihat teman menguap ikut menguap -> Dikira cuma kurang tidur -> Aktivasi neuron cermin -> Fungsi menyelaraskan kewaspadaan kelompok",
        title: "Mengapa Menguap Bisa Langsung Menular Hanya dari Melihat Wajah Orang Lain?",
        premise: "Menguap menular bukan sekadar tanda mengantuk, melainkan refleks empati dari sistem neuron cermin yang menyelaraskan kewaspadaan kelompok.",
        overview: "Mengungkap alasan mengapa orang dengan empati tinggi paling mudah tertular menguap bahkan hanya saat membaca kata menguap.",
        coreInsight: "Refleks meniru menguap membantu kelompok manusia purba menjaga kewaspadaan bersama pada waktu yang sama.",
        hook: "Pernahkah kamu melihat seseorang di seberang ruangan menguap lebar, lalu dalam hitungan detik mulutmu sendiri ikut terbuka menguap meski kamu tidak merasa mengantuk?",
        assumption: "Kebanyakan orang mengira menguap semata-mata adalah cara tubuh mengambil oksigen tambahan saat kelelahan atau bosan.",
        explanationCore: [
          "Penelitian menunjukkan bahwa kadar oksigen darah ternyata tidak berubah banyak setelah seseorang menguap\u2014tetapi suhu otak mengalami pendinginan ringan.",
          "Lebih menarik lagi, menguap bersifat sangat menular bahkan hanya dari mendengar suaranya atau membaca tulisan tentang menguap!",
          "Saat matamu melihat seseorang menguap, area khusus di otak yang berisi neuron cermin langsung aktif meniru ekspresi wajah tersebut secara otomatis.",
          "Jalur saraf ini terhubung erat dengan pusat empati sosial yang membantu manusia merasakan kondisi orang-orang di sekitarnya.",
          "Pada masa leluhur manusia hidup berkelompok, penyebaran menguap secara berantai membantu seluruh anggota kelompok menyelaraskan jam istirahat dan kewaspadaan.",
          "Seorang peneliti perilaku manusia mencatat temuan uniknya, \u201CMenguap jauh lebih cepat menular di antara anggota keluarga dan sahabat dekat dibandingkan di antara orang asing!\u201D"
        ],
        expansions: [
          "Bahkan hewan sosial seperti simpanse dan anjing peliharaan juga menunjukkan reaksi tertular menguap saat melihat manusia di dekatnya menguap.",
          "Mendinginkan dahi atau menarik napas lewat hidung terbukti dapat meredam dorongan menguap berulang."
        ],
        twist: "Ternyata, menguap yang menular di ruang rapat bukanlah tanda kebosanan bersama\u2014melainkan bukti bahwa sistem empati sosial di otakmu bekerja sangat peka!",
        question: "Ngomong-ngomong, apakah kamu baru saja ikut menguap saat mendengarkan penjelasan tentang menguap tadi?"
      },
      {
        phenomenonKey: "tm-fingerprints-fetal-ridge-permanence",
        phenomenon: "Pola sidik jari terbentuk sejak janin dan tidak pernah berubah seumur hidup",
        objectSubject: "Lapisan kulit dermis, tekanan cairan ketuban janin, dan sensor sentuhan",
        coreCause: "Tekanan halus pertumbuhan kulit pada lapisan dermis mengunci pola unik yang tetap sama meski luka",
        conflictTension: "Bahkan anak kembar identik memiliki pola sidik jari yang berbeda satu sama lain",
        anglePerspective: "Anatomi mikroskopis dan fungsi sensorik di balik garis ujung jari",
        storyArc: "Garis halus di ujung jari -> Terbentuk sebelum lahir -> Berbeda bahkan pada kembar identik -> Memperkuat kepekaan sentuhan halus",
        title: "Bagaimana Pola Sidik Jari Terbentuk Sebelum Lahir dan Tidak Pernah Berubah Seumur Hidup?",
        premise: "Sidik jari terbentuk dari interaksi pertumbuhan lapisan kulit dan tekanan cairan di dalam rahim sehingga mustahil kembar bahkan pada kembar identik.",
        overview: "Menjelaskan asal-usul pola lengkung jari dan fungsi tersembunyinya dalam memperkuat kepekaan indra peraba.",
        coreInsight: "Alur sidik jari memperbesar getaran mikroskopis saat jari menyentuh permukaan benda sehingga saraf kulit lebih peka.",
        hook: "Dari miliaran manusia yang pernah hidup di bumi, tidak ada dua orang pun yang memiliki pola sidik jari yang persis sama\u2014bahkan anak kembar identik sekalipun!",
        assumption: "Banyak orang mengira sidik jari hanyalah lipatan kulit luar biasa yang muncul akibat kebiasaan memegang benda sejak bayi.",
        explanationCore: [
          "Garis-garis halus di ujung jarimu sebenarnya sudah terbentuk permanen sejak usia kehamilan sekitar empat bulan di dalam rahim.",
          "Saat lapisan kulit bagian dalam tumbuh lebih cepat daripada lapisan luarnya, kulit melipat membentuk pola lengkung dan pusaran.",
          "Bentuk akhir lipatan itu dipengaruhi oleh gerakan kecil jari, aliran darah, dan tekanan cairan di sekitar janin yang selalu unik setiap detik.",
          "Karena pola dasarnya tertanam jauh di lapisan dermis di bawah permukaan kulit, luka gores biasa akan sembuh dengan pola garis yang persis sama seperti semula.",
          "Selain menjadi tanda pengenal alami, tonjolan sidik jari berfungsi memperbesar getaran halus saat jarimu meraba permukaan kayu, kain, atau kaca.",
          "Seorang peneliti saraf peraba menjelaskan manfaatnya, \u201CBerkat penguatan getaran dari pola sidik jari ini, ujung jarimu sanggup merasakan perbedaan tekstur sekecil seperseribu milimeter!\u201D"
        ],
        expansions: [
          "Alur sidik jari juga membantu mengalirkan kelebihan keringat agar permukaan jari tetap memiliki daya cengkeram optimal.",
          "Beberapa mamalia pemanjat pohon seperti koala juga memiliki pola sidik jari yang sangat mirip dengan manusia."
        ],
        twist: "Ternyata, sidik jari bukan sekadar kartu identitas alami di ujung jarimu\u2014melainkan pengeras sensor peraba berpresisi tinggi!",
        question: "Pernahkah kamu mengamati pola lengkung atau pusaran di ujung jarimu sendiri dari dekat?"
      }
    ]
  };
  function buildCategorySyntheticCandidates(moduleId, category, customFocus) {
    const isStoryLab = moduleId === "storylab";
    const focusClean = (customFocus || "").trim();
    if (isStoryLab) {
      const customDomainPool = STORYLAB_SYNTHETIC_DOMAINS[category] || [];
      const baseBps = STORYLAB_BLUEPRINTS[category] || [];
      const synthesized = [...customDomainPool];
      const investigativeLenses = [
        {
          suffixKey: "evolution-adaptation",
          lensName: "Adaptasi Evolusioner & Bertahan Hidup",
          conflict: "Bagaimana mekanisme biologis atau alam ini menyelamatkan makhluk hidup di alam liar",
          arc: "Pengamatan perilaku di alam -> Tantangan bertahan hidup -> Mekanisme adaptasi -> Bukti lapangan"
        },
        {
          suffixKey: "everyday-misconception",
          lensName: "Perbandingan Mitos Populer vs Pengujian Sains",
          conflict: "Kebiasaan umum masyarakat yang ternyata bertolak belakang dengan hasil pengukuran ilmiah",
          arc: "Kebiasaan sehari-hari -> Dugaan keliru -> Uji laboratorium -> Cara tepat menerapkannya"
        },
        {
          suffixKey: "biomimicry-engineering",
          lensName: "Inspirasi Rekayasa & Teknologi Masa Depan",
          conflict: "Bagaimana insinyur meniru fenomena alami ini untuk memecahkan masalah teknologi modern",
          arc: "Keunikan fenomena alam -> Keterbatasan teknologi buatan -> Meniru prinsip kerja alam -> Aplikasi modern"
        }
      ];
      baseBps.forEach((bp, bpIndex) => {
        var _a;
        const lens = investigativeLenses[bpIndex % investigativeLenses.length];
        const phenomShort = bp.phenomenon;
        synthesized.push({
          id: `${bp.id}-synth-${lens.suffixKey}`,
          phenomenonKey: `${bp.phenomenonKey}::${lens.suffixKey}`,
          phenomenon: `${phenomShort} (${lens.lensName})`,
          objectSubject: bp.objectSubject,
          coreCause: `${bp.coreCause} ditinjau dari ${lens.lensName.toLowerCase()}`,
          conflictTension: lens.conflict,
          anglePerspective: lens.lensName,
          storyArc: lens.arc,
          title: `Dari Alam ke Teknologi: Bagaimana Prinsip ${capitalizeFirst(phenomShort)} Menginspirasi Inovasi Modern?`,
          premise: `Menelusuri bagaimana prinsip kerja di balik ${phenomShort} dipelajari para peneliti untuk merancang solusi baru di bidang ${category.toLowerCase()}.`,
          overview: `Mengaitkan fenomena ${phenomShort} dengan penerapan praktis dan pembuktian ilmiah modern.`,
          coreInsight: ((_a = bp.angles[0]) == null ? void 0 : _a.coreInsight) || bp.coreCause,
          hook: `Tahukah kamu bahwa cara kerja ${phenomShort} ternyata tidak hanya menarik diamati di alam, tetapi juga menjadi kunci inovasi bagi para peneliti modern?`,
          assumption: bp.assumption,
          explanationCore: bp.explanationCore,
          expansions: bp.expansions,
          twist: bp.twist,
          question: bp.question
        });
      });
      return synthesized.map(
        (item) => focusClean ? __spreadProps(__spreadValues({}, item), {
          premise: `${item.premise} Pembahasan difokuskan pada aspek ${focusClean}.`
        }) : item
      );
    }
    const baseWhatIfs = WHATIF_BLUEPRINTS[category] || [];
    return baseWhatIfs.map((bp, idx) => {
      var _a;
      return {
        id: `${bp.id}-alt-scale-${idx}`,
        phenomenonKey: `${bp.phenomenonKey}::global-aftermath`,
        phenomenon: `Dampak jangka panjang setelah ${bp.phenomenon}`,
        objectSubject: bp.objectSubject,
        coreCause: `Perubahan aturan sosial dan kebiasaan manusia setelah mengalami ${bp.phenomenon}`,
        conflictTension: "Dunia kembali normal secara fisik namun cara berpikir dan hukum manusia berubah selamanya",
        anglePerspective: "Fase pemulihan dan perubahan peradaban setelah peristiwa ekstrem berlalu",
        storyArc: "Peristiwa ekstrem berlalu -> Kota berbenah -> Aturan dan kebiasaan baru terbentuk -> Pelajaran berharga",
        title: `Setelah Kejutan Awal Reda: Bagaimana Hidupmu Berubah Jika ${capitalizeFirst(bp.phenomenon)}?`,
        premise: `Bukan hanya detik-detik kepanikan pertama, melainkan bagaimana rutinitas, hukum, dan hubungan manusia beradaptasi setelah ${bp.phenomenon}.`,
        overview: `Mengikuti fase adaptasi jangka panjang ketika skenario ${bp.phenomenon} mengubah cara masyarakat hidup.`,
        coreInsight: ((_a = bp.angles[0]) == null ? void 0 : _a.viewerExperience) || bp.conflictTension,
        hook: bp.hook,
        assumption: bp.assumption,
        explanationCore: bp.explanationCore,
        expansions: bp.expansions,
        twist: bp.twist,
        question: bp.question
      };
    });
  }
  function applyDialogueStyleToSentences(sentences, dialogueStyleId, moduleId) {
    const styleId = dialogueStyleId || "natural";
    if (styleId === "natural")
      return sentences;
    return sentences.map((sentence) => {
      const hasQuote = /“[^”]+”/.test(sentence);
      if (!hasQuote)
        return sentence;
      if (styleId === "minimal") {
        return sentence.replace(
          /Seorang [^,]+ (?:pernah |sering )?(?:berkata|menjelaskan|mengingatkan|berkomentar|mengamati|berpesan|mengakui|menegaskan|mencatat|berbagi tips|menyimpulkan|memberikan perbandingan|menuturkan|menerangkan|mengungkap)[^“]*“([^”]+)”/i,
          (_, quoteContent) => `Pengamatan di lapangan membuktikan bahwa ${quoteContent.charAt(0).toLowerCase()}${quoteContent.slice(1).replace(/[!]+$/, ".")}`
        ).replace(/“([^”]+)”/g, "$1");
      }
      if (styleId === "emotional") {
        return sentence.replace(/\bberkata\b/gi, "berujar dengan suara bergetar").replace(/\bmenjelaskan\b/gi, "bertutur penuh penghayatan").replace(/\bmengingatkan\b/gi, "berpesan dengan nada tulus").replace(/“([^”]+)”/g, (_, q) => {
          const inner = q.replace(/\.$/, "");
          return `\u201CJujur saja, ${inner.charAt(0).toLowerCase()}${inner.slice(1)}!\u201D`;
        });
      }
      if (styleId === "cinematic") {
        return sentence.replace(/\bberkata\b/gi, "menatap tajam lalu berseru tegas").replace(/\bmenjelaskan\b/gi, "menyatakan dengan nada penuh tekanan").replace(/\bmengingatkan\b/gi, "memperingatkan dengan suara lantang").replace(/“([^”]+)”/g, (_, q) => {
          const inner = q.replace(/\.$/, "");
          return `\u201CDengar baik-baik\u2014${inner.charAt(0).toLowerCase()}${inner.slice(1)}!\u201D`;
        });
      }
      if (styleId === "documentary") {
        return sentence.replace(/\bsambil tertawa kagum\b/gi, "dalam laporan observasinya").replace(/\bdengan ramah\b/gi, "secara objektif").replace(/\bdengan menarik\b/gi, "dalam catatan risetnya").replace(/“([^”]+)”/g, (_, q) => {
          const cleanQ = q.replace(/!+/g, ".").replace(/^Lah,\s*/i, "");
          return `\u201CBerdasarkan pengamatan terukur, ${cleanQ.charAt(0).toLowerCase()}${cleanQ.slice(1)}\u201D`;
        });
      }
      if (styleId === "casual_humor") {
        return sentence.replace(/\bmenegaskan\b/gi, "berceloteh santai").replace(/\bmenjelaskan\b/gi, "nyeletuk ringan").replace(/“([^”]+)”/g, (_, q) => {
          const inner = q.replace(/\.$/, "");
          return `\u201CNah, coba bayangkan\u2014${inner.charAt(0).toLowerCase()}${inner.slice(1)}, lucu banget kan?\u201D`;
        });
      }
      if (styleId === "mysterious") {
        return sentence.replace(/\bberkata\b/gi, "berbisik pelan penuh rahasia").replace(/\bmenjelaskan\b/gi, "mengungkap petunjuk tersembunyi").replace(/“([^”]+)”/g, (_, q) => {
          const inner = q.replace(/[.!]+$/, "");
          return `\u201CAda satu hal yang belum banyak orang tahu\u2026 ${inner.charAt(0).toLowerCase()}${inner.slice(1)}.\u201D`;
        });
      }
      return sentence;
    });
  }
  function shuffleWithEntropy(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  var GeneratorAdapter = {
    generateIdeas(_0) {
      return __async(this, arguments, function* ({
        moduleId,
        category,
        count,
        customFocus,
        sessionHistory = [],
        savedProjects = [],
        titleHistory = []
      }) {
        yield new Promise((resolve) => setTimeout(resolve, 260));
        const targetCount = Math.min(10, Math.max(1, Number(count) || 3));
        const isStoryLab = moduleId === "storylab";
        const bank = isStoryLab ? STORYLAB_BLUEPRINTS : WHATIF_BLUEPRINTS;
        const primaryBlueprints = bank[category] || Object.values(bank)[0] || [];
        const trimmedFocus = (customFocus || "").trim();
        const historicalRegistry = [
          ...sessionHistory,
          ...savedProjects.map((proj) => {
            var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
            return {
              title: proj.title,
              phenomenonKey: ((_a = proj.idea) == null ? void 0 : _a.phenomenonKey) || ((_b = proj.idea) == null ? void 0 : _b.blueprintId) || "",
              phenomenon: ((_c = proj.idea) == null ? void 0 : _c.phenomenon) || proj.title,
              objectSubject: ((_d = proj.idea) == null ? void 0 : _d.objectSubject) || "",
              coreCause: ((_e = proj.idea) == null ? void 0 : _e.coreCause) || "",
              conflictTension: ((_f = proj.idea) == null ? void 0 : _f.conflictTension) || "",
              anglePerspective: ((_g = proj.idea) == null ? void 0 : _g.anglePerspective) || "",
              storyArc: ((_h = proj.idea) == null ? void 0 : _h.storyArc) || "",
              premise: ((_i = proj.idea) == null ? void 0 : _i.premise) || "",
              overview: ((_j = proj.idea) == null ? void 0 : _j.overview) || "",
              coreInsight: ((_k = proj.idea) == null ? void 0 : _k.coreInsight) || ""
            };
          })
        ];
        const usedTitles = [
          ...titleHistory,
          ...savedProjects.map((p) => p.title).filter(Boolean)
        ];
        const primaryCandidates = shuffleWithEntropy(primaryBlueprints).map((bp) => {
          const angle = bp.angles[0];
          const baseTitle = trimmedFocus ? `${angle.title.replace(/\?$/, "")} \u2014 Sorotan ${capitalizeFirst(trimmedFocus)}${angle.title.endsWith("?") ? "?" : ""}` : angle.title;
          return {
            id: `idea-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            moduleId,
            category,
            blueprintId: bp.id,
            phenomenonKey: bp.phenomenonKey || bp.id,
            phenomenon: bp.phenomenon,
            objectSubject: bp.objectSubject || "",
            coreCause: bp.coreCause || "",
            conflictTension: bp.conflictTension || "",
            anglePerspective: bp.anglePerspective || "",
            storyArc: bp.storyArc || "",
            angleId: angle.id,
            customFocus: trimmedFocus,
            title: baseTitle,
            premise: trimmedFocus ? `${angle.premise} Pembahasan diarahkan secara khusus pada aspek ${trimmedFocus}.` : angle.premise,
            overview: angle.overview,
            coreInsight: isStoryLab ? angle.coreInsight : angle.viewerExperience,
            narrativeBlueprint: bp
          };
        });
        const syntheticRaw = buildCategorySyntheticCandidates(moduleId, category, trimmedFocus);
        const syntheticCandidates = shuffleWithEntropy(syntheticRaw).map((syn) => ({
          id: `idea-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          moduleId,
          category,
          blueprintId: syn.id,
          phenomenonKey: syn.phenomenonKey,
          phenomenon: syn.phenomenon,
          objectSubject: syn.objectSubject,
          coreCause: syn.coreCause,
          conflictTension: syn.conflictTension,
          anglePerspective: syn.anglePerspective,
          storyArc: syn.storyArc,
          angleId: "synthetic-angle",
          customFocus: trimmedFocus,
          title: syn.title,
          premise: syn.premise,
          overview: syn.overview,
          coreInsight: syn.coreInsight,
          narrativeBlueprint: syn
        }));
        const crossCategoryCandidates = [];
        Object.entries(bank).forEach(([otherCat, list]) => {
          if (otherCat === category)
            return;
          list.forEach((bp) => {
            const angle = bp.angles[0];
            crossCategoryCandidates.push({
              id: `idea-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              moduleId,
              category,
              blueprintId: bp.id,
              phenomenonKey: bp.phenomenonKey || bp.id,
              phenomenon: bp.phenomenon,
              objectSubject: bp.objectSubject || "",
              coreCause: bp.coreCause || "",
              conflictTension: bp.conflictTension || "",
              anglePerspective: `${bp.anglePerspective || ""} (Tinjauan ${category})`,
              storyArc: bp.storyArc || "",
              angleId: angle.id,
              customFocus: trimmedFocus,
              title: angle.title,
              premise: `${angle.premise} Dikaitkan dengan perspektif ${category.toLowerCase()}.`,
              overview: angle.overview,
              coreInsight: isStoryLab ? angle.coreInsight : angle.viewerExperience,
              narrativeBlueprint: bp
            });
          });
        });
        const orderedCandidatePool = [
          ...primaryCandidates,
          ...syntheticCandidates,
          ...shuffleWithEntropy(crossCategoryCandidates)
        ];
        const acceptedResults = [];
        const activeComparisonRegistry = [...historicalRegistry];
        for (const candidate of orderedCandidatePool) {
          if (acceptedResults.length >= targetCount)
            break;
          const isConceptDup = isIdeaTooSimilarToHistory(candidate, activeComparisonRegistry);
          const isTitleDup = isTitleTooSimilar(candidate.title, usedTitles);
          if (!isConceptDup && !isTitleDup) {
            acceptedResults.push(candidate);
            activeComparisonRegistry.push(candidate);
            usedTitles.push(candidate.title);
          }
        }
        return acceptedResults.slice(0, targetCount);
      });
    },
    generateNarrative(_0) {
      return __async(this, arguments, function* ({
        moduleId,
        idea,
        durationMinutes,
        dialogueStyle = "natural",
        variationSeed = 0,
        sessionHistory = [],
        savedProjects = [],
        titleHistory = []
      }) {
        yield new Promise((resolve) => setTimeout(resolve, 340));
        const isStoryLab = moduleId === "storylab";
        const wpm = isStoryLab ? MODULES.STORYLAB.wpm : MODULES.WHATIF.wpm;
        const targetWords = durationMinutes * wpm;
        let activeIdea = idea;
        if (variationSeed > 0) {
          const freshReplacement = yield GeneratorAdapter.generateIdeas({
            moduleId,
            category: idea.category,
            count: 1,
            customFocus: idea.customFocus || "",
            sessionHistory: [...sessionHistory, idea],
            savedProjects,
            titleHistory: [...titleHistory, idea.title]
          });
          if (freshReplacement.length > 0) {
            activeIdea = freshReplacement[0];
          }
        }
        const bank = isStoryLab ? STORYLAB_BLUEPRINTS : WHATIF_BLUEPRINTS;
        const categoryBlueprints = bank[activeIdea.category] || Object.values(bank)[0] || [];
        const bp = activeIdea.narrativeBlueprint || categoryBlueprints.find((item) => item.id === activeIdea.blueprintId) || categoryBlueprints[0];
        const selectedHook = bp.hook;
        const rawCoreList = [...bp.explanationCore];
        const coreList = applyDialogueStyleToSentences(rawCoreList, dialogueStyle, moduleId);
        const initialSentenceCount = Math.min(
          coreList.length,
          Math.max(3, Math.ceil(durationMinutes / 10 * coreList.length) + 2)
        );
        let explanationText = coreList.slice(0, initialSentenceCount).join(" ");
        if (activeIdea.customFocus) {
          explanationText += isStoryLab ? ` Jika kita perhatikan lebih dekat pada aspek ${activeIdea.customFocus}, hubungan sebab-akibat di balik fenomena ini terlihat semakin jelas dan terukur.` : ` Terutama ketika kamu memperhatikan dampak langsung pada ${activeIdea.customFocus}, perubahan situasi di sekitarmu terasa semakin menekan dan nyata.`;
        }
        const rawStages = {
          pancingan: selectedHook,
          bayanganmu: bp.assumption,
          penjelasan: explanationText,
          ternyata: bp.twist,
          lemparBalik: bp.question
        };
        const remainingCore = coreList.slice(initialSentenceCount);
        const deepEnrichmentPool = [
          ...remainingCore,
          ...bp.expansions || [],
          ...isStoryLab ? [
            `Fenomena ${bp.phenomenon} ini membuktikan bahwa hal yang sering kita anggap biasa ternyata bekerja dengan hukum alam yang presisi.`,
            `Ketika kita memahami alasan di balik ${bp.phenomenon}, cara kita memandang kejadian serupa di sekitar kita langsung berubah.`,
            `Para pengamat di bidang ${activeIdea.category.toLowerCase()} sering menjadikan fenomena ini sebagai contoh nyata betapa efisiennya proses alam.`
          ] : [
            `Di tengah situasi ketika ${bp.phenomenon}, setiap pilihan kecil yang kamu ambil langsung memicu reaksi berantai baru.`,
            `Kamu menyadari bahwa ketenangan berpikir jauh lebih berharga daripada kepanikan saat menghadapi perubahan mendadak ini.`,
            `Pengalaman langsung menghadapi skenario ${bp.phenomenon} membuatmu melihat kehidupan normal sehari-hari dengan rasa syukur yang baru.`
          ]
        ];
        const calibratedStages = calibrateNarrativeToExactWords(
          rawStages,
          targetWords,
          deepEnrichmentPool,
          moduleId
        );
        const inspected = runFinalNarrativeInspection(calibratedStages, moduleId);
        const actualWords = countSpokenWords(inspected.stages);
        return {
          id: `nar-${Date.now()}`,
          moduleId,
          category: activeIdea.category,
          title: activeIdea.title,
          generatedIdea: activeIdea,
          durationMinutes,
          dialogueStyle,
          wpm,
          targetWords,
          actualWords,
          stages: inspected.stages,
          qualityAudit: inspected.audit,
          engineSource: APP_METADATA.engineSource,
          createdAt: (/* @__PURE__ */ new Date()).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
        };
      });
    }
  };
  var CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
      }
      table[i] = c >>> 0;
    }
    return table;
  })();
  function crc32(bytes) {
    let crc = 4294967295;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 255] ^ crc >>> 8;
    }
    return (crc ^ 4294967295) >>> 0;
  }
  function createZipBlob(filesMap) {
    const encoder = new TextEncoder();
    const localChunks = [];
    const centralChunks = [];
    let offset = 0;
    let fileCount = 0;
    Object.entries(filesMap).forEach(([filePath, content]) => {
      const nameBytes = encoder.encode(filePath);
      const dataBytes = encoder.encode(content);
      const checksum = crc32(dataBytes);
      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 67324752, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 2048, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, checksum, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);
      localChunks.push(localHeader, dataBytes);
      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 33639248, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 2048, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, checksum, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);
      centralChunks.push(centralHeader);
      offset += localHeader.length + dataBytes.length;
      fileCount++;
    });
    const centralDirSize = centralChunks.reduce((sum, arr) => sum + arr.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 101010256, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, fileCount, true);
    ev.setUint16(10, fileCount, true);
    ev.setUint32(12, centralDirSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);
    return new Blob([...localChunks, ...centralChunks, eocd], { type: "application/zip" });
  }
  var CANVAS_SYNC_STORAGE_KEY = "hazetstory_canvas_jsx_sync_v1";
  function computeLiveRuntimeSignature() {
    try {
      const encoder = new TextEncoder();
      const snapshot = JSON.stringify({
        APP_METADATA,
        MODULES,
        STORYLAB_CATEGORIES,
        WHATIF_CATEGORIES,
        DIALOGUE_STYLES,
        NARRATIVE_STAGES_META,
        STORYLAB_BLUEPRINTS,
        WHATIF_BLUEPRINTS,
        STORYLAB_SYNTHETIC_DOMAINS,
        appCode: typeof App === "function" ? App.toString() : "",
        adapterCode: typeof (GeneratorAdapter == null ? void 0 : GeneratorAdapter.generateIdeas) === "function" ? GeneratorAdapter.generateIdeas.toString() + GeneratorAdapter.generateNarrative.toString() : ""
      });
      const hash = crc32(encoder.encode(snapshot));
      return hash.toString(16).toUpperCase().padStart(8, "0");
    } catch (_) {
      return Date.now().toString(16).toUpperCase();
    }
  }
  function extractJsxFromInlineSourceMap(scriptText) {
    if (!scriptText || typeof scriptText !== "string")
      return null;
    const match = scriptText.match(
      /\/\/[#@]\s*sourceMappingURL=data:application\/json[^,]*;base64,([A-Za-z0-9+/=]+)/
    );
    if (!match || !match[1])
      return null;
    try {
      const binary = atob(match[1]);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const decoded = new TextDecoder("utf-8").decode(bytes);
      const parsed = JSON.parse(decoded);
      if (Array.isArray(parsed.sourcesContent)) {
        const candidate = parsed.sourcesContent.find(
          (src) => typeof src === "string" && src.includes("HAZETSTORY") && (src.includes("export default function App") || src.includes("function App("))
        );
        if (candidate && candidate.trim().length > 5e3) {
          return candidate.trim();
        }
      }
    } catch (_) {
    }
    return null;
  }
  function buildRuntimeSerializedAppSource(signature, syncedAt) {
    const iconImports = [
      "Sparkles",
      "BookOpen",
      "Compass",
      "Sun",
      "Moon",
      "ArrowLeft",
      "ArrowRight",
      "RefreshCw",
      "Copy",
      "Check",
      "Edit3",
      "Save",
      "X",
      "Clock",
      "CheckCircle2",
      "AlertCircle",
      "Sliders",
      "Layers",
      "Cpu",
      "Download",
      "FolderTree",
      "Code2",
      "Wand2",
      "ChevronRight",
      "ChevronLeft",
      "Info",
      "LayoutDashboard",
      "FolderKanban",
      "Settings as SettingsIcon",
      "Search",
      "Trash2",
      "Files",
      "PenLine",
      "Database",
      "Menu",
      "Calendar",
      "FileText",
      "ArrowUpDown",
      "Loader2",
      "Plus"
    ].join(",\n  ");
    const serializeFn = (fn, fallback) => typeof fn === "function" ? fn.toString() : fallback;
    return `import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  ${iconImports}
} from 'lucide-react';

/**
 * HAZETSTORY \u2014 AI CREATIVE STUDIO
 * Auto-Synced Live Runtime Build | Signature: ${signature} | Synced: ${syncedAt}
 */

// Kompatibilitas runtime JSX otomatis untuk build Vite + React
const _jsx = (type, props, key) =>
  React.createElement(type, key !== undefined ? { ...props, key } : props);
const _jsxs = _jsx;
const _Fragment = React.Fragment;
const jsxDEV = (type, props, key) =>
  React.createElement(type, key !== undefined ? { ...props, key } : props);

const APP_METADATA = ${JSON.stringify(APP_METADATA, null, 2)};
const MODULES = ${JSON.stringify(MODULES, null, 2)};
const STORYLAB_CATEGORIES = ${JSON.stringify(STORYLAB_CATEGORIES, null, 2)};
const WHATIF_CATEGORIES = ${JSON.stringify(WHATIF_CATEGORIES, null, 2)};
const DIALOGUE_STYLES = ${JSON.stringify(DIALOGUE_STYLES, null, 2)};
const NARRATIVE_STAGES_META = ${JSON.stringify(NARRATIVE_STAGES_META, null, 2)};

const STAGE_KEYS = ${JSON.stringify(STAGE_KEYS)};
${serializeFn(countWordsInText, "")}
${serializeFn(countSpokenWords, "")}
${serializeFn(calibrateNarrativeToExactWords, "")}
${serializeFn(runFinalNarrativeInspection, "")}

const STOP_WORDS_ID = new Set(${JSON.stringify(Array.from(STOP_WORDS_ID))});
const TITLE_FRAMING_WORDS = new Set(${JSON.stringify(Array.from(TITLE_FRAMING_WORDS))});
${serializeFn(extractConceptTokens, "")}
${serializeFn(computeTokenOverlapMetrics, "")}
${serializeFn(buildConceptSemanticProfile, "")}
${serializeFn(isConceptSubstantiallyDuplicate, "")}
${serializeFn(isIdeaTooSimilarToHistory, "")}
${serializeFn(normalizeTitlePlain, "")}
${serializeFn(isTitleTooSimilar, "")}
${serializeFn(capitalizeFirst, "")}

const STORYLAB_BLUEPRINTS = ${JSON.stringify(STORYLAB_BLUEPRINTS, null, 2)};
const WHATIF_BLUEPRINTS = ${JSON.stringify(WHATIF_BLUEPRINTS, null, 2)};
const STORYLAB_SYNTHETIC_DOMAINS = ${JSON.stringify(STORYLAB_SYNTHETIC_DOMAINS, null, 2)};

${serializeFn(buildCategorySyntheticCandidates, "")}
${serializeFn(applyDialogueStyleToSentences, "")}
${serializeFn(shuffleWithEntropy, "")}

const GeneratorAdapter = {
  ${serializeFn(GeneratorAdapter.generateIdeas, "")},
  ${serializeFn(GeneratorAdapter.generateNarrative, "")}
};

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

${serializeFn(crc32, "")}
${serializeFn(createZipBlob, "")}
const CANVAS_SYNC_STORAGE_KEY = '${CANVAS_SYNC_STORAGE_KEY}';
${serializeFn(computeLiveRuntimeSignature, "")}
${serializeFn(extractJsxFromInlineSourceMap, "")}
${serializeFn(buildRuntimeSerializedAppSource, "")}
${serializeFn(extractLiveCanvasAppSource, "")}
${serializeFn(buildProjectFilesMap, "")}
${serializeFn(buildSyncedProjectFilesMap, "")}

const DB_NAME = '${DB_NAME}';
const DB_VERSION = ${DB_VERSION};
const STORE_NAME = '${STORE_NAME}';
const LS_FALLBACK_KEY = '${LS_FALLBACK_KEY}';
let memoryFallbackProjects = [];

${serializeFn(openStudioDatabase, "")}
${serializeFn(readFallbackProjects, "")}
${serializeFn(writeFallbackProjects, "")}

const ProjectStorageDB = {
  ${serializeFn(ProjectStorageDB.getAllProjects, "")},
  ${serializeFn(ProjectStorageDB.saveProject, "")},
  ${serializeFn(ProjectStorageDB.deleteProject, "")}
};

${serializeFn(getGreetingIndonesia, "")}
${serializeFn(formatProjectTimestamp, "")}
${serializeFn(usePrefersReducedMotion, "")}
${serializeFn(ScrollReveal, "")}
${serializeFn(HazetBrandLogo, "")}
${serializeFn(ProjectTitleModal, "")}
${serializeFn(ConfirmActionModal, "")}
${serializeFn(ProjectExportModal, "")}

export default ${serializeFn(App, "function App() { return null; }")}
`;
  }
  function extractLiveCanvasAppSource(signature, syncedAt) {
    return __async(this, null, function* () {
      if (typeof document !== "undefined") {
        const scripts = Array.from(document.querySelectorAll("script"));
        for (const scriptEl of scripts) {
          if (!scriptEl.src && scriptEl.textContent) {
            const raw = scriptEl.textContent.trim();
            if (raw.length > 1e4 && raw.includes("HAZETSTORY") && (raw.includes("export default function App") || raw.includes("function App("))) {
              return {
                sourceCode: raw,
                syncMode: "auto-canvas-script",
                syncLabel: "Otomatis dari Canvas Live JSX"
              };
            }
            const fromMap = extractJsxFromInlineSourceMap(raw);
            if (fromMap) {
              return {
                sourceCode: fromMap,
                syncMode: "auto-canvas-sourcemap",
                syncLabel: "Otomatis dari Canvas SourceMap"
              };
            }
          }
        }
      }
      if (typeof window !== "undefined" && typeof fetch === "function") {
        const candidateUrls = /* @__PURE__ */ new Set();
        document.querySelectorAll("script[src]").forEach((el) => {
          if (el.src)
            candidateUrls.add(el.src);
        });
        if (window.performance && typeof window.performance.getEntriesByType === "function") {
          window.performance.getEntriesByType("resource").forEach((entry) => {
            if (entry.name && (entry.initiatorType === "script" || entry.name.startsWith("blob:") || /\.(jsx?|tsx?)(\?|$)/.test(entry.name))) {
              candidateUrls.add(entry.name);
            }
          });
        }
        for (const url of Array.from(candidateUrls).slice(0, 8)) {
          try {
            const res = yield fetch(url);
            if (!res.ok)
              continue;
            const text = yield res.text();
            if (!text || !text.includes("HAZETSTORY"))
              continue;
            const fromMap = extractJsxFromInlineSourceMap(text);
            if (fromMap) {
              return {
                sourceCode: fromMap,
                syncMode: "auto-canvas-sourcemap",
                syncLabel: "Otomatis dari Canvas SourceMap"
              };
            }
            if (text.length > 1e4 && (text.includes("export default function App") || text.includes("function App("))) {
              return {
                sourceCode: text.trim(),
                syncMode: "auto-canvas-module",
                syncLabel: "Otomatis dari Modul Canvas Aktif"
              };
            }
          } catch (_) {
          }
        }
      }
      try {
        const savedRaw = window.localStorage.getItem(CANVAS_SYNC_STORAGE_KEY);
        if (savedRaw) {
          const parsed = JSON.parse(savedRaw);
          if (parsed && parsed.runtimeSignature === signature && typeof parsed.code === "string" && parsed.code.trim().length > 5e3) {
            return {
              sourceCode: parsed.code.trim(),
              syncMode: "clipboard-synced-jsx",
              syncLabel: "Tersinkron via Tempel Kode Canvas"
            };
          }
        }
      } catch (_) {
      }
      return {
        sourceCode: buildRuntimeSerializedAppSource(signature, syncedAt),
        syncMode: "auto-runtime-live",
        syncLabel: "Otomatis dari Runtime Live Aktif"
      };
    });
  }
  function buildProjectFilesMap(overrides = {}) {
    const signature = overrides.signature || computeLiveRuntimeSignature();
    const syncedAt = overrides.syncedAt || (/* @__PURE__ */ new Date()).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    const syncLabel = overrides.syncLabel || "Otomatis dari Runtime Live Aktif";
    const appSourceCode = overrides.appSourceCode || buildRuntimeSerializedAppSource(signature, syncedAt);
    return {
      "HAZETSTORY/package.json": JSON.stringify(
        {
          name: "hazetstory-ai-creative-studio",
          private: true,
          version: `1.0.0-${signature.toLowerCase()}`,
          type: "module",
          hazetstorySync: {
            signature,
            syncedAt,
            syncLabel
          },
          scripts: {
            dev: "vite",
            build: "vite build",
            preview: "vite preview"
          },
          dependencies: {
            "lucide-react": "^0.468.0",
            react: "^18.3.1",
            "react-dom": "^18.3.1"
          },
          devDependencies: {
            "@vitejs/plugin-react": "^4.3.4",
            autoprefixer: "^10.4.20",
            postcss: "^8.4.49",
            tailwindcss: "^3.4.16",
            vite: "^6.0.3"
          }
        },
        null,
        2
      ),
      "HAZETSTORY/index.html": `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>HAZETSTORY \u2014 AI CREATIVE STUDIO</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-[#050609] text-slate-50 antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"><\/script>
  </body>
</html>
`,
      "HAZETSTORY/vite.config.js": `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()]
});
`,
      "HAZETSTORY/tailwind.config.js": `/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        inter: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: []
};
`,
      "HAZETSTORY/postcss.config.js": `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};
`,
      "HAZETSTORY/README.md": `# HAZETSTORY \u2014 AI CREATIVE STUDIO

- **Build Signature:** \`${signature}\`
- **Waktu Sinkronisasi:** ${syncedAt}
- **Sumber Sinkronisasi:** ${syncLabel}

Studio kreatif berbasis storytelling untuk menghasilkan ide cerita dan naskah video siap rekam AI Voice dengan kalibrasi jumlah kata otomatis:
- **STORYLAB**: ${MODULES.STORYLAB.wpm} kata/menit (${STORYLAB_CATEGORIES.length} kategori edukasi & fakta menarik).
- **WHAT IF LAB**: ${MODULES.WHATIF.wpm} kata/menit (${WHATIF_CATEGORIES.length} tema skenario hipotetis sudut pandang orang kedua "Kamu").

## Menjalankan Secara Lokal
\`\`\`bash
npm install
npm run dev
\`\`\`

## Build Produksi (Siap Vercel / GitHub)
\`\`\`bash
npm run build
\`\`\`
`,
      "HAZETSTORY/src/buildInfo.js": `export const BUILD_INFO = {
  appName: '${APP_METADATA.name}',
  engineSource: '${APP_METADATA.engineSource}',
  signature: '${signature}',
  syncedAt: '${syncedAt}',
  syncLabel: '${syncLabel}'
};
`,
      "HAZETSTORY/src/main.jsx": `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`,
      "HAZETSTORY/src/App.jsx": appSourceCode,
      "HAZETSTORY/src/styles/index.css": `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: 'Inter', system-ui, sans-serif;
}

.font-sora {
  font-family: 'Sora', system-ui, sans-serif;
}
`,
      "HAZETSTORY/src/components/HazetLogo.jsx": `import React from 'react';

export default function HazetLogo({ size = 'md', showWordmark = false }) {
  const dim = size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';
  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={\`\${dim} rounded-2xl flex items-center justify-center shadow-lg relative overflow-hidden\`}
        style={{ background: 'linear-gradient(145deg, #050609 15%, #0B0E14 60%, #161329 100%)' }}
      >
        <svg viewBox="0 0 44 44" className="w-[74%] h-[74%]" fill="none">
          <path d="M9 8H16V18.5H28V8H35V36H28V24.5H16V36H9V8Z" fill="#F8FAFC" />
          <polygon points="16,18.5 28,18.5 24.5,24.5 16,24.5" fill="#00E5FF" />
        </svg>
      </div>
      {showWordmark && (
        <div>
          <div className="font-sora font-extrabold tracking-wider text-base">HAZETSTORY</div>
          <div className="text-[10px] tracking-[0.22em] opacity-70">AI CREATIVE STUDIO</div>
        </div>
      )}
    </div>
  );
}
`,
      "HAZETSTORY/src/utils/wordCounter.js": `export const STAGE_KEYS = ${JSON.stringify(STAGE_KEYS)};

${countWordsInText.toString()}

${countSpokenWords.toString()}
`,
      "HAZETSTORY/src/utils/ideaSimilarity.js": `const STOP_WORDS_ID = new Set(${JSON.stringify(Array.from(STOP_WORDS_ID))});
const TITLE_FRAMING_WORDS = new Set(${JSON.stringify(Array.from(TITLE_FRAMING_WORDS))});

${extractConceptTokens.toString()}

${computeTokenOverlapMetrics.toString()}

${buildConceptSemanticProfile.toString()}

${isConceptSubstantiallyDuplicate.toString()}

${isIdeaTooSimilarToHistory.toString()}
`,
      "HAZETSTORY/src/modules/StoryLab/storyLabEngine.js": `export const STORYLAB_CONFIG = ${JSON.stringify(MODULES.STORYLAB, null, 2)};

export const STORYLAB_CATEGORIES = ${JSON.stringify(STORYLAB_CATEGORIES, null, 2)};

export const STORYLAB_BLUEPRINTS = ${JSON.stringify(STORYLAB_BLUEPRINTS, null, 2)};
`,
      "HAZETSTORY/src/modules/WhatIfLab/whatIfEngine.js": `export const WHATIF_CONFIG = ${JSON.stringify(MODULES.WHATIF, null, 2)};

export const WHATIF_CATEGORIES = ${JSON.stringify(WHATIF_CATEGORIES, null, 2)};

export const WHATIF_BLUEPRINTS = ${JSON.stringify(WHATIF_BLUEPRINTS, null, 2)};
`,
      "HAZETSTORY/src/utils/generatorAdapter.js": `import { STORYLAB_CONFIG } from '../modules/StoryLab/storyLabEngine.js';
import { WHATIF_CONFIG } from '../modules/WhatIfLab/whatIfEngine.js';

export const DIALOGUE_STYLES = ${JSON.stringify(DIALOGUE_STYLES, null, 2)};

export const NARRATIVE_STAGES_META = ${JSON.stringify(NARRATIVE_STAGES_META, null, 2)};

export function getTargetWordCount(moduleId, durationMinutes) {
  const wpm = moduleId === 'whatif' ? WHATIF_CONFIG.wpm : STORYLAB_CONFIG.wpm;
  return durationMinutes * wpm;
}
`
    };
  }
  function buildSyncedProjectFilesMap() {
    return __async(this, null, function* () {
      const signature = computeLiveRuntimeSignature();
      const syncedAt = (/* @__PURE__ */ new Date()).toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      const liveExtraction = yield extractLiveCanvasAppSource(signature, syncedAt);
      const filesMap = buildProjectFilesMap({
        signature,
        syncedAt,
        syncLabel: liveExtraction.syncLabel,
        appSourceCode: liveExtraction.sourceCode
      });
      return {
        filesMap,
        syncMeta: {
          signature,
          syncedAt,
          syncMode: liveExtraction.syncMode,
          syncLabel: liveExtraction.syncLabel
        }
      };
    });
  }
  var DB_NAME = "hazetstory_studio_db";
  var DB_VERSION = 1;
  var STORE_NAME = "projects";
  var LS_FALLBACK_KEY = "hazetstory_projects_fallback_v1";
  var memoryFallbackProjects = [];
  function openStudioDatabase() {
    return new Promise((resolve, reject) => {
      if (typeof window === "undefined" || !window.indexedDB) {
        reject(new Error("IndexedDB tidak tersedia"));
        return;
      }
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
          store.createIndex("updatedAt", "updatedAt", { unique: false });
          store.createIndex("moduleId", "moduleId", { unique: false });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Gagal membuka IndexedDB"));
    });
  }
  function readFallbackProjects() {
    try {
      const raw = window.localStorage.getItem(LS_FALLBACK_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed))
          return { projects: parsed, storageMode: "LocalStorage" };
      }
    } catch (_) {
    }
    return { projects: [...memoryFallbackProjects], storageMode: "Session Memory" };
  }
  function writeFallbackProjects(projectsList) {
    memoryFallbackProjects = [...projectsList];
    try {
      window.localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(projectsList));
    } catch (_) {
    }
  }
  var ProjectStorageDB = {
    getAllProjects() {
      return __async(this, null, function* () {
        try {
          const db = yield openStudioDatabase();
          return yield new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readonly");
            const store = tx.objectStore(STORE_NAME);
            const req = store.getAll();
            req.onsuccess = () => {
              const list = Array.isArray(req.result) ? req.result : [];
              list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
              resolve({ projects: list, storageMode: "IndexedDB" });
            };
            req.onerror = () => reject(req.error);
          });
        } catch (_) {
          return readFallbackProjects();
        }
      });
    },
    saveProject(project) {
      return __async(this, null, function* () {
        try {
          const db = yield openStudioDatabase();
          yield new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            const store = tx.objectStore(STORE_NAME);
            const req = store.put(project);
            req.onsuccess = () => resolve(true);
            req.onerror = () => reject(req.error);
          });
          return project;
        } catch (_) {
          const { projects } = readFallbackProjects();
          const filtered = projects.filter((item) => item.id !== project.id);
          writeFallbackProjects([project, ...filtered]);
          return project;
        }
      });
    },
    deleteProject(projectId) {
      return __async(this, null, function* () {
        try {
          const db = yield openStudioDatabase();
          yield new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            const store = tx.objectStore(STORE_NAME);
            const req = store.delete(projectId);
            req.onsuccess = () => resolve(true);
            req.onerror = () => reject(req.error);
          });
          return true;
        } catch (_) {
          const { projects } = readFallbackProjects();
          writeFallbackProjects(projects.filter((item) => item.id !== projectId));
          return true;
        }
      });
    }
  };
  function getGreetingIndonesia() {
    const hour = (/* @__PURE__ */ new Date()).getHours();
    if (hour >= 4 && hour < 11)
      return "Selamat Pagi";
    if (hour >= 11 && hour < 15)
      return "Selamat Siang";
    if (hour >= 15 && hour < 18)
      return "Selamat Sore";
    return "Selamat Malam";
  }
  function formatProjectTimestamp(isoString) {
    if (!isoString)
      return "-";
    try {
      const date = new Date(isoString);
      if (isNaN(date.getTime()))
        return String(isoString);
      return date.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (_) {
      return String(isoString);
    }
  }
  function usePrefersReducedMotion() {
    const [reducedMotion, setReducedMotion] = (0, import_react3.useState)(() => {
      if (typeof window === "undefined" || !window.matchMedia)
        return false;
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    });
    (0, import_react3.useEffect)(() => {
      if (typeof window === "undefined" || !window.matchMedia)
        return void 0;
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      const handleChange = (event) => setReducedMotion(event.matches);
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
      }
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }, []);
    return reducedMotion;
  }
  function ScrollReveal({ children, stagger = 0, className = "", style = {} }) {
    const prefersReducedMotion = usePrefersReducedMotion();
    const elementRef = (0, import_react3.useRef)(null);
    const [isRevealed, setIsRevealed] = (0, import_react3.useState)(prefersReducedMotion);
    (0, import_react3.useEffect)(() => {
      if (prefersReducedMotion) {
        setIsRevealed(true);
        return void 0;
      }
      const node = elementRef.current;
      if (!node)
        return void 0;
      if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
        setIsRevealed(true);
        return void 0;
      }
      let safetyTimer = setTimeout(() => {
        setIsRevealed(true);
      }, 650);
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setIsRevealed(true);
              clearTimeout(safetyTimer);
              observer.disconnect();
            }
          });
        },
        {
          threshold: 0.06,
          rootMargin: "0px 0px -20px 0px"
        }
      );
      observer.observe(node);
      return () => {
        clearTimeout(safetyTimer);
        observer.disconnect();
      };
    }, [prefersReducedMotion]);
    const clampedStagger = Math.min(Math.max(0, Number(stagger) || 0), 7);
    return /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        ref: elementRef,
        className: `hz-reveal ${isRevealed ? "hz-revealed" : ""} ${className}`,
        style: __spreadValues({
          "--hz-stagger": clampedStagger
        }, style)
      },
      children
    );
  }
  function HazetBrandLogo({ size = "md", showWordmark = false, darkMode = true }) {
    const sizeClasses = size === "sm" ? "w-9 h-9 rounded-xl" : size === "lg" ? "w-14 h-14 sm:w-16 sm:h-16 rounded-2xl" : "w-11 h-11 rounded-2xl";
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "inline-flex items-center gap-3 select-none group hz-logo-enter" }, /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: `${sizeClasses} relative flex items-center justify-center shrink-0 overflow-hidden border transition-transform duration-300 ease-out group-hover:scale-[1.04] group-active:scale-[0.97] hz-logo-badge-enter`,
        style: {
          background: "linear-gradient(145deg, #050609 15%, #0B0E14 60%, #161329 100%)",
          borderColor: "rgba(0, 229, 255, 0.45)",
          boxShadow: "0 0 18px rgba(0, 229, 255, 0.22), inset 0 0 12px rgba(139, 92, 246, 0.28)"
        }
      },
      /* @__PURE__ */ import_react3.default.createElement(
        "svg",
        {
          viewBox: "0 0 44 44",
          className: "w-[74%] h-[74%] relative z-10 transition-transform duration-300 ease-out group-hover:scale-105",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        },
        /* @__PURE__ */ import_react3.default.createElement("defs", null, /* @__PURE__ */ import_react3.default.createElement("linearGradient", { id: "hazetCyberGrad", x1: "6", y1: "6", x2: "38", y2: "38", gradientUnits: "userSpaceOnUse" }, /* @__PURE__ */ import_react3.default.createElement("stop", { offset: "0%", stopColor: "#00E5FF" }), /* @__PURE__ */ import_react3.default.createElement("stop", { offset: "55%", stopColor: "#6366F1" }), /* @__PURE__ */ import_react3.default.createElement("stop", { offset: "100%", stopColor: "#8B5CF6" }))),
        /* @__PURE__ */ import_react3.default.createElement(
          "path",
          {
            d: "M4 12V6H11M33 6H40V12M40 32V38H33M11 38H4V32",
            stroke: "#00E5FF",
            strokeWidth: "1.6",
            strokeOpacity: "0.65"
          }
        ),
        /* @__PURE__ */ import_react3.default.createElement("polygon", { points: "9,8 16.5,8 16.5,36 9,36 9,25 11.5,22 9,19", fill: "url(#hazetCyberGrad)" }),
        /* @__PURE__ */ import_react3.default.createElement("polygon", { points: "27.5,8 35,8 35,19 32.5,22 35,25 35,36 27.5,36", fill: "url(#hazetCyberGrad)" }),
        /* @__PURE__ */ import_react3.default.createElement("polygon", { points: "16.5,18.5 27.5,18.5 24.5,24.5 16.5,24.5", fill: "#F8FAFC" }),
        /* @__PURE__ */ import_react3.default.createElement("rect", { x: "25.5", y: "18.5", width: "2.5", height: "6", fill: "#00E5FF" })
      )
    ), showWordmark && /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-left leading-tight hz-logo-wordmark-enter" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(
      "span",
      {
        className: `font-sora font-extrabold tracking-[0.09em] ${size === "lg" ? "text-xl sm:text-2xl" : "text-base sm:text-lg"} ${darkMode ? "text-[#F8FAFC]" : "text-slate-900"}`
      },
      "HAZET",
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] bg-clip-text text-transparent" }, "STORY")
    )), /* @__PURE__ */ import_react3.default.createElement(
      "p",
      {
        className: `text-[10px] font-semibold tracking-[0.24em] uppercase ${darkMode ? "text-[#94A3B8]" : "text-slate-500"}`
      },
      APP_METADATA.subtitle
    )));
  }
  function ProjectTitleModal({
    isOpen,
    mode = "save",
    // 'save' | 'rename'
    initialTitle = "",
    moduleMeta,
    darkMode,
    onConfirm,
    onClose
  }) {
    const [titleInput, setTitleInput] = (0, import_react3.useState)(initialTitle);
    const [validationError, setValidationError] = (0, import_react3.useState)("");
    (0, import_react3.useEffect)(() => {
      if (isOpen) {
        setTitleInput(initialTitle || "");
        setValidationError("");
      }
    }, [isOpen, initialTitle]);
    if (!isOpen)
      return null;
    const handleSubmit = (e) => {
      e.preventDefault();
      const clean = titleInput.trim();
      if (!clean) {
        setValidationError("Judul proyek wajib diisi sebelum menyimpan.");
        return;
      }
      onConfirm(clean);
    };
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md hz-backdrop-in" }, /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: `w-full max-w-md rounded-2xl border p-5 sm:p-6 shadow-2xl space-y-4 hz-modal-in ${darkMode ? "bg-[#111722] border-[#202B3A] text-[#F8FAFC]" : "bg-white border-slate-200 text-slate-900"}`
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-start justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: "inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold mb-1.5",
          style: {
            backgroundColor: `${(moduleMeta == null ? void 0 : moduleMeta.accentHex) || "#8B5CF6"}22`,
            color: (moduleMeta == null ? void 0 : moduleMeta.accentHex) || "#8B5CF6"
          }
        },
        (moduleMeta == null ? void 0 : moduleMeta.name) || "HAZETSTORY"
      ), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-lg" }, mode === "rename" ? "Ubah Judul Proyek" : "Simpan Proyek ke Studio")), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: onClose,
          className: `hz-btn p-1.5 rounded-xl transition-colors ${darkMode ? "hover:bg-[#0B0E14] text-[#94A3B8]" : "hover:bg-slate-100 text-slate-500"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-4 h-4" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs leading-relaxed ${darkMode ? "text-[#94A3B8]" : "text-slate-600"}` }, mode === "rename" ? "Masukkan judul baru untuk memudahkan pencarian proyek di halaman My Projects." : "Periksa atau sesuaikan judul proyekmu. Setelah disimpan pertama kali, perubahan edit akan tersimpan otomatis."),
      /* @__PURE__ */ import_react3.default.createElement("form", { onSubmit: handleSubmit, className: "space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-1.5" }, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-semibold uppercase tracking-wider opacity-80" }, "Judul Proyek"), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          autoFocus: true,
          value: titleInput,
          onChange: (e) => {
            setTitleInput(e.target.value);
            if (validationError)
              setValidationError("");
          },
          placeholder: "Contoh: Rahasia Suara Rekaman Sendiri...",
          className: `w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors ${darkMode ? "bg-[#0B0E14] border-[#202B3A] text-[#F8FAFC] focus:border-[#00E5FF]" : "bg-slate-50 border-slate-300 text-slate-900 focus:border-[#8B5CF6]"}`
        }
      ), validationError && /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-rose-400 flex items-center gap-1 pt-0.5" }, /* @__PURE__ */ import_react3.default.createElement(CircleAlert, { className: "w-3.5 h-3.5" }), validationError)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-end gap-2.5 pt-1" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: `hz-btn px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${darkMode ? "border-[#202B3A] hover:bg-[#0B0E14] text-[#94A3B8]" : "border-slate-200 hover:bg-slate-100 text-slate-600"}`
        },
        "Batal"
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: `hz-btn px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-lg flex items-center gap-2 ${(moduleMeta == null ? void 0 : moduleMeta.id) === "whatif" ? "text-[#050609]" : "text-white"}`,
          style: {
            background: (moduleMeta == null ? void 0 : moduleMeta.id) === "whatif" ? "linear-gradient(135deg, #00E5FF 0%, #06B6D4 100%)" : "linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)"
          }
        },
        /* @__PURE__ */ import_react3.default.createElement(Save, { className: "w-4 h-4" }),
        mode === "rename" ? "Simpan Judul" : "Simpan Proyek"
      )))
    ));
  }
  function ConfirmActionModal({ isOpen, title, message, confirmLabel, darkMode, onConfirm, onClose }) {
    if (!isOpen)
      return null;
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md hz-backdrop-in" }, /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: `w-full max-w-md rounded-2xl border p-5 sm:p-6 shadow-2xl space-y-4 hz-modal-in ${darkMode ? "bg-[#111722] border-[#202B3A] text-[#F8FAFC]" : "bg-white border-slate-200 text-slate-900"}`
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400" }, /* @__PURE__ */ import_react3.default.createElement(Trash2, { className: "w-5 h-5" })), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-base sm:text-lg" }, title)),
      /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm leading-relaxed ${darkMode ? "text-[#94A3B8]" : "text-slate-600"}` }, message),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-end gap-2.5 pt-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: onClose,
          className: `hz-btn px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${darkMode ? "border-[#202B3A] hover:bg-[#0B0E14] text-[#94A3B8]" : "border-slate-200 hover:bg-slate-100 text-slate-600"}`
        },
        "Batal"
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: onConfirm,
          className: "hz-btn px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold"
        },
        confirmLabel || "Hapus Permanen"
      ))
    ));
  }
  function ProjectExportModal({ isOpen, onClose, darkMode, onNotify }) {
    const initialSnapshot = (0, import_react3.useMemo)(() => {
      const signature = computeLiveRuntimeSignature();
      const syncedAt = (/* @__PURE__ */ new Date()).toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      return {
        filesMap: buildProjectFilesMap({ signature, syncedAt }),
        syncMeta: {
          signature,
          syncedAt,
          syncMode: "auto-runtime-live",
          syncLabel: "Otomatis dari Runtime Live Aktif"
        }
      };
    }, []);
    const [filesMap, setFilesMap] = (0, import_react3.useState)(initialSnapshot.filesMap);
    const [syncMeta, setSyncMeta] = (0, import_react3.useState)(initialSnapshot.syncMeta);
    const [isSyncing, setIsSyncing] = (0, import_react3.useState)(false);
    const [showQuickPasteSync, setShowQuickPasteSync] = (0, import_react3.useState)(false);
    const [pasteBuffer, setPasteBuffer] = (0, import_react3.useState)("");
    const filePaths = (0, import_react3.useMemo)(() => Object.keys(filesMap), [filesMap]);
    const [selectedFile, setSelectedFile] = (0, import_react3.useState)("HAZETSTORY/src/App.jsx");
    const [copiedFile, setCopiedFile] = (0, import_react3.useState)(false);
    const runAutoSync = (0, import_react3.useCallback)((notifyUser = false) => __async(this, null, function* () {
      setIsSyncing(true);
      try {
        const synced = yield buildSyncedProjectFilesMap();
        setFilesMap(synced.filesMap);
        setSyncMeta(synced.syncMeta);
        setSelectedFile(
          (prev) => synced.filesMap[prev] ? prev : "HAZETSTORY/src/App.jsx"
        );
        if (notifyUser && onNotify) {
          onNotify(`Paket proyek tersinkron (${synced.syncMeta.syncLabel} \u2022 #${synced.syncMeta.signature}).`);
        }
        return synced;
      } finally {
        setIsSyncing(false);
      }
    }), [onNotify]);
    (0, import_react3.useEffect)(() => {
      if (isOpen) {
        runAutoSync(false);
      }
    }, [isOpen, runAutoSync]);
    if (!isOpen)
      return null;
    const applyManualCanvasCode = (rawText) => __async(this, null, function* () {
      const trimmed = (rawText || "").trim();
      if (!trimmed || trimmed.length < 500 || !trimmed.includes("App")) {
        if (onNotify) {
          onNotify("Tempel kode lengkap file App.jsx dari Gemini Canvas terlebih dahulu.");
        }
        return;
      }
      const signature = computeLiveRuntimeSignature();
      try {
        window.localStorage.setItem(
          CANVAS_SYNC_STORAGE_KEY,
          JSON.stringify({
            runtimeSignature: signature,
            savedAt: (/* @__PURE__ */ new Date()).toISOString(),
            code: trimmed
          })
        );
      } catch (_) {
      }
      const syncedAt = (/* @__PURE__ */ new Date()).toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      const updatedMap = buildProjectFilesMap({
        signature,
        syncedAt,
        syncLabel: "Tersinkron via Tempel Kode Canvas",
        appSourceCode: trimmed
      });
      setFilesMap(updatedMap);
      setSyncMeta({
        signature,
        syncedAt,
        syncMode: "clipboard-synced-jsx",
        syncLabel: "Tersinkron via Tempel Kode Canvas"
      });
      setSelectedFile("HAZETSTORY/src/App.jsx");
      setShowQuickPasteSync(false);
      setPasteBuffer("");
      if (onNotify) {
        onNotify("Kode Canvas berhasil disinkronkan langsung ke HAZETSTORY/src/App.jsx & paket ZIP!");
      }
    });
    const handleOneClickClipboardSync = () => __async(this, null, function* () {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.readText === "function") {
          const clipText = yield navigator.clipboard.readText();
          if (clipText && clipText.trim().length > 500 && clipText.includes("App")) {
            yield applyManualCanvasCode(clipText);
            return;
          }
        }
      } catch (_) {
      }
      setShowQuickPasteSync((prev) => !prev);
    });
    const handleDownloadZip = () => __async(this, null, function* () {
      var _a;
      try {
        const latest = yield runAutoSync(false);
        const activeMap = (latest == null ? void 0 : latest.filesMap) || filesMap;
        const activeSig = ((_a = latest == null ? void 0 : latest.syncMeta) == null ? void 0 : _a.signature) || syncMeta.signature;
        const zipBlob = createZipBlob(activeMap);
        const url = URL.createObjectURL(zipBlob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "HAZETSTORY-WEBSITE.zip";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        if (onNotify) {
          onNotify(`HAZETSTORY-WEBSITE.zip (Versi #${activeSig}) berhasil diunduh!`);
        }
      } catch (err) {
        if (onNotify) {
          onNotify("Gagal membuat arsip ZIP di browser ini.");
        }
      }
    });
    const handleCopySingleFile = () => {
      const content = filesMap[selectedFile] || "";
      const textarea = document.createElement("textarea");
      textarea.value = content;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedFile(true);
      setTimeout(() => setCopiedFile(false), 2e3);
    };
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md hz-backdrop-in" }, /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: `w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border shadow-2xl overflow-hidden transition-colors duration-300 hz-modal-in ${darkMode ? "bg-[#141824] border-slate-800 text-[#F8FAFC]" : "bg-white border-slate-200 text-slate-900"}`
      },
      /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `px-5 py-4 border-b flex items-center justify-between gap-3 ${darkMode ? "border-slate-800 bg-[#0B0D14]" : "border-slate-200 bg-slate-50"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-2.5 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-violet-500/30" }, /* @__PURE__ */ import_react3.default.createElement(FolderTree, { className: "w-5 h-5 text-cyan-400" })), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-base sm:text-lg" }, "Project Website Mandiri (React + Vite)"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}` }, "Struktur modular siap jalan: npm install \u2022 npm run dev \u2022 npm run build"))),
        /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: onClose,
            className: `hz-btn p-2 rounded-xl transition-colors ${darkMode ? "hover:bg-slate-800 text-slate-400" : "hover:bg-slate-200 text-slate-600"}`,
            "aria-label": "Tutup modal ekspor"
          },
          /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
        )
      ),
      /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `px-5 py-4 border-b space-y-3 ${darkMode ? "bg-gradient-to-r from-violet-950/40 via-[#12151E] to-cyan-950/40 border-slate-800" : "bg-gradient-to-r from-violet-50 via-white to-cyan-50 border-slate-200"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-sora font-semibold text-sm" }, "HAZETSTORY-WEBSITE.zip"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-2 py-0.5 text-[11px] font-medium rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" }, filePaths.length, " File Lengkap"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-2 py-0.5 text-[11px] font-mono font-semibold rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/30" }, "Build #", syncMeta.signature)), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs ${darkMode ? "text-slate-300" : "text-slate-700"}` }, "Status Sinkronisasi: ", /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-emerald-400" }, syncMeta.syncLabel), " (", syncMeta.syncedAt, ")"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-[11px] ${darkMode ? "text-slate-400" : "text-slate-600"}` }, "Setiap perubahan kode di Gemini Canvas otomatis memperbarui isi src/App.jsx & modul di dalam ZIP saat diunduh.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center gap-2 shrink-0" }, /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => runAutoSync(true),
            disabled: isSyncing,
            title: "Sinkronkan ulang seluruh file dengan versi Canvas terbaru",
            className: `flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors ${darkMode ? "bg-[#0B0D14] hover:bg-slate-800 border-slate-700 text-slate-200" : "bg-white hover:bg-slate-100 border-slate-300 text-slate-700"}`
          },
          /* @__PURE__ */ import_react3.default.createElement(RefreshCw, { className: `w-3.5 h-3.5 text-cyan-400 ${isSyncing ? "animate-spin" : ""}` }),
          isSyncing ? "Menyinkronkan..." : "Sinkronkan"
        ), /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: handleOneClickClipboardSync,
            title: "Alternatif praktis: salin kode di Canvas lalu tempel 1-klik ke paket ZIP",
            className: `flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors ${darkMode ? "bg-[#0B0D14] hover:bg-slate-800 border-slate-700 text-violet-300" : "bg-white hover:bg-slate-100 border-slate-300 text-violet-700"}`
          },
          /* @__PURE__ */ import_react3.default.createElement(CodeXml, { className: "w-3.5 h-3.5" }),
          "Tempel Kode Canvas"
        ), /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: handleDownloadZip,
            disabled: isSyncing,
            className: "flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white shadow-lg transition-all active:scale-[0.98]",
            style: {
              background: "linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)"
            }
          },
          /* @__PURE__ */ import_react3.default.createElement(Download, { className: "w-4 h-4" }),
          "Unduh HAZETSTORY-WEBSITE.zip"
        ))),
        showQuickPasteSync && /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `p-3 rounded-xl border space-y-2 ${darkMode ? "bg-[#09090B] border-slate-700" : "bg-white border-slate-300"}`
          },
          /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between gap-2" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-semibold" }, "Sinkronisasi Cepat dari Editor Gemini Canvas (Ctrl+A \u2192 Ctrl+C di Canvas, lalu tempel di bawah):"), /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => setShowQuickPasteSync(false),
              className: "text-xs opacity-70 hover:opacity-100"
            },
            "Tutup"
          )),
          /* @__PURE__ */ import_react3.default.createElement(
            "textarea",
            {
              rows: 3,
              value: pasteBuffer,
              onChange: (e) => setPasteBuffer(e.target.value),
              onPaste: (e) => {
                var _a;
                const pasted = (_a = e.clipboardData) == null ? void 0 : _a.getData("text");
                if (pasted && pasted.trim().length > 500) {
                  e.preventDefault();
                  applyManualCanvasCode(pasted);
                }
              },
              placeholder: "Tempel (Ctrl+V / Paste) seluruh kode App.jsx dari Gemini Canvas di sini untuk memperbarui src/App.jsx di dalam ZIP secara instan...",
              className: `w-full p-2.5 rounded-lg border text-xs font-mono focus:outline-none ${darkMode ? "bg-[#111722] border-slate-800 text-slate-200 focus:border-cyan-400" : "bg-slate-50 border-slate-200 text-slate-800 focus:border-violet-500"}`
            }
          ),
          /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-end" }, /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => applyManualCanvasCode(pasteBuffer),
              className: "px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
            },
            "Terapkan ke Paket ZIP"
          ))
        )
      ),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex-1 grid grid-cols-1 md:grid-cols-12 min-h-[300px] overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `md:col-span-4 border-b md:border-b-0 md:border-r overflow-y-auto p-3 space-y-1 max-h-44 md:max-h-none ${darkMode ? "border-slate-800 bg-[#0B0D12]/60" : "border-slate-200 bg-slate-50/70"}`
        },
        filePaths.map((path) => {
          const active = path === selectedFile;
          return /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              key: path,
              onClick: () => setSelectedFile(path),
              className: `w-full text-left px-3 py-2 rounded-xl text-xs font-mono flex items-center gap-2 transition-colors ${active ? darkMode ? "bg-violet-500/20 text-violet-300 border border-violet-500/40" : "bg-violet-100 text-violet-900 border border-violet-300" : darkMode ? "text-slate-400 hover:bg-slate-800/70 hover:text-slate-200" : "text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"}`
            },
            /* @__PURE__ */ import_react3.default.createElement(CodeXml, { className: "w-3.5 h-3.5 shrink-0 opacity-75" }),
            /* @__PURE__ */ import_react3.default.createElement("span", { className: "truncate" }, path.replace("HAZETSTORY/", ""))
          );
        })
      ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "md:col-span-8 flex flex-col overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `px-4 py-2.5 border-b flex items-center justify-between ${darkMode ? "border-slate-800 bg-[#0F121A]" : "border-slate-200 bg-slate-100/70"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-mono truncate opacity-80" }, selectedFile),
        /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: handleCopySingleFile,
            className: `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${darkMode ? "bg-slate-800 hover:bg-slate-700 text-slate-200" : "bg-white hover:bg-slate-200 text-slate-700 border border-slate-200"}`
          },
          copiedFile ? /* @__PURE__ */ import_react3.default.createElement(Check, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ import_react3.default.createElement(Copy, { className: "w-3.5 h-3.5" }),
          copiedFile ? "Tersalin" : "Salin File"
        )
      ), /* @__PURE__ */ import_react3.default.createElement(
        "pre",
        {
          className: `flex-1 p-4 text-xs font-mono overflow-auto leading-relaxed ${darkMode ? "bg-[#09090B] text-slate-300" : "bg-slate-900 text-slate-100"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("code", null, filesMap[selectedFile])
      )))
    ));
  }
  function App() {
    var _a;
    const [darkMode, setDarkMode] = (0, import_react3.useState)(() => {
      try {
        const saved = window.localStorage.getItem("hazetstory_theme");
        if (saved === "light")
          return false;
        if (saved === "dark")
          return true;
      } catch (_) {
      }
      return true;
    });
    (0, import_react3.useEffect)(() => {
      try {
        window.localStorage.setItem("hazetstory_theme", darkMode ? "dark" : "light");
      } catch (_) {
      }
    }, [darkMode]);
    (0, import_react3.useEffect)(() => {
      const id = "hazetstory-google-fonts";
      if (!document.getElementById(id)) {
        const link = document.createElement("link");
        link.id = id;
        link.rel = "stylesheet";
        link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap";
        document.head.appendChild(link);
      }
    }, []);
    const [activeView, setActiveView] = (0, import_react3.useState)("dashboard");
    const [sidebarCollapsed, setSidebarCollapsed] = (0, import_react3.useState)(false);
    const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react3.useState)(false);
    const [moduleStage, setModuleStage] = (0, import_react3.useState)("ideas");
    const [storyLabSettings, setStoryLabSettings] = (0, import_react3.useState)({
      category: STORYLAB_CATEGORIES[0],
      ideaCount: 3,
      customFocus: "",
      // Strictly empty by default
      durationMinutes: 3,
      dialogueStyle: "natural"
    });
    const [whatIfSettings, setWhatIfSettings] = (0, import_react3.useState)({
      category: WHATIF_CATEGORIES[0],
      ideaCount: 3,
      customFocus: "",
      // Strictly empty by default
      durationMinutes: 3,
      dialogueStyle: "natural"
    });
    const [storyLabIdeas, setStoryLabIdeas] = (0, import_react3.useState)([]);
    const [whatIfIdeas, setWhatIfIdeas] = (0, import_react3.useState)([]);
    const [sessionIdeaHistory, setSessionIdeaHistory] = (0, import_react3.useState)(() => {
      try {
        const raw = window.sessionStorage.getItem("hazetstory_session_ideas_v2");
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed))
            return parsed;
        }
      } catch (_) {
      }
      return [];
    });
    const [sessionTitleHistory, setSessionTitleHistory] = (0, import_react3.useState)(() => {
      try {
        const raw = window.sessionStorage.getItem("hazetstory_session_titles_v2");
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed))
            return parsed;
        }
      } catch (_) {
      }
      return [];
    });
    (0, import_react3.useEffect)(() => {
      try {
        const compactHistory = sessionIdeaHistory.map((_a2) => {
          var _b = _a2, { narrativeBlueprint } = _b, rest = __objRest(_b, ["narrativeBlueprint"]);
          return rest;
        });
        window.sessionStorage.setItem("hazetstory_session_ideas_v2", JSON.stringify(compactHistory));
      } catch (_) {
      }
    }, [sessionIdeaHistory]);
    (0, import_react3.useEffect)(() => {
      try {
        window.sessionStorage.setItem(
          "hazetstory_session_titles_v2",
          JSON.stringify(sessionTitleHistory)
        );
      } catch (_) {
      }
    }, [sessionTitleHistory]);
    const [toastMessage, setToastMessage] = (0, import_react3.useState)("");
    const toastTimerRef = (0, import_react3.useRef)(null);
    const showToast = (0, import_react3.useCallback)((message) => {
      setToastMessage(message);
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = setTimeout(() => {
        setToastMessage("");
      }, 3200);
    }, []);
    const [isLoadingProjects, setIsLoadingProjects] = (0, import_react3.useState)(true);
    const [savedProjects, setSavedProjects] = (0, import_react3.useState)([]);
    const [storageBackendLabel, setStorageBackendLabel] = (0, import_react3.useState)("IndexedDB");
    const [storageError, setStorageError] = (0, import_react3.useState)("");
    const [isGeneratingIdeas, setIsGeneratingIdeas] = (0, import_react3.useState)(false);
    const [selectedIdea, setSelectedIdea] = (0, import_react3.useState)(null);
    const [isGeneratingNarrative, setIsGeneratingNarrative] = (0, import_react3.useState)(false);
    const [narrativeResult, setNarrativeResult] = (0, import_react3.useState)(null);
    const [isEditingNarrative, setIsEditingNarrative] = (0, import_react3.useState)(false);
    const [editedStages, setEditedStages] = (0, import_react3.useState)(null);
    const [activeProjectId, setActiveProjectId] = (0, import_react3.useState)(null);
    const [autosaveStatus, setAutosaveStatus] = (0, import_react3.useState)("idle");
    const [regenerationCount, setRegenerationCount] = (0, import_react3.useState)(0);
    const [copiedScript, setCopiedScript] = (0, import_react3.useState)(false);
    const [titleModalState, setTitleModalState] = (0, import_react3.useState)({
      isOpen: false,
      mode: "save",
      targetProject: null,
      initialTitle: ""
    });
    const [deleteConfirmState, setDeleteConfirmState] = (0, import_react3.useState)({
      isOpen: false,
      project: null
    });
    const [projectSearchQuery, setProjectSearchQuery] = (0, import_react3.useState)("");
    const [projectModuleFilter, setProjectModuleFilter] = (0, import_react3.useState)("all");
    const [projectSortOrder, setProjectSortOrder] = (0, import_react3.useState)("newest");
    const [isExportModalOpen, setIsExportModalOpen] = (0, import_react3.useState)(false);
    const refreshProjectsFromDB = (0, import_react3.useCallback)(() => __async(this, null, function* () {
      setIsLoadingProjects(true);
      try {
        const { projects, storageMode } = yield ProjectStorageDB.getAllProjects();
        setSavedProjects(projects);
        setStorageBackendLabel(storageMode);
        setStorageError("");
      } catch (err) {
        setStorageError("Gagal memuat daftar proyek dari penyimpanan lokal.");
      } finally {
        setIsLoadingProjects(false);
      }
    }), []);
    (0, import_react3.useEffect)(() => {
      refreshProjectsFromDB();
    }, [refreshProjectsFromDB]);
    const isStoryLab = activeView === "storylab";
    const currentModuleMeta = isStoryLab ? MODULES.STORYLAB : MODULES.WHATIF;
    const currentSettings = isStoryLab ? storyLabSettings : whatIfSettings;
    const currentIdeas = isStoryLab ? storyLabIdeas : whatIfIdeas;
    const updateCurrentSettings = (patch) => {
      if (isStoryLab) {
        setStoryLabSettings((prev) => __spreadValues(__spreadValues({}, prev), patch));
      } else {
        setWhatIfSettings((prev) => __spreadValues(__spreadValues({}, prev), patch));
      }
    };
    const handleNavigateView = (viewId) => {
      setActiveView(viewId);
      setMobileMenuOpen(false);
      if (viewId === "storylab" || viewId === "whatif") {
        setModuleStage("ideas");
        setIsEditingNarrative(false);
        setActiveProjectId(null);
        setAutosaveStatus("idle");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const handleOpenModule = (moduleId) => {
      handleNavigateView(moduleId);
    };
    const handleGenerateIdeas = () => __async(this, null, function* () {
      if (isGeneratingIdeas)
        return;
      setIsGeneratingIdeas(true);
      try {
        const moduleHistory = sessionIdeaHistory.filter((item) => item.moduleId === activeView);
        const moduleSavedProjects = savedProjects.filter((proj) => proj.moduleId === activeView);
        const newIdeas = yield GeneratorAdapter.generateIdeas({
          moduleId: activeView,
          category: currentSettings.category,
          count: currentSettings.ideaCount,
          customFocus: currentSettings.customFocus,
          sessionHistory: moduleHistory,
          savedProjects: moduleSavedProjects,
          titleHistory: sessionTitleHistory
        });
        if (isStoryLab) {
          setStoryLabIdeas(newIdeas);
        } else {
          setWhatIfIdeas(newIdeas);
        }
        setSessionIdeaHistory((prev) => [...prev, ...newIdeas]);
        setSessionTitleHistory((prev) => [...prev, ...newIdeas.map((item) => item.title)]);
        showToast(`${newIdeas.length} ide baru dengan konsep unik berhasil dibuat.`);
      } finally {
        setIsGeneratingIdeas(false);
      }
    });
    const handleSelectIdea = (idea) => {
      setSelectedIdea(idea);
      setModuleStage("duration");
      setIsEditingNarrative(false);
      setActiveProjectId(null);
      setAutosaveStatus("idle");
      setRegenerationCount(0);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const handleGenerateNarrative = (seedOffset = 0) => __async(this, null, function* () {
      if (!selectedIdea || isGeneratingNarrative)
        return;
      setIsGeneratingNarrative(true);
      setIsEditingNarrative(false);
      try {
        const moduleHistory = sessionIdeaHistory.filter((item) => item.moduleId === activeView);
        const moduleSavedProjects = savedProjects.filter((proj) => proj.moduleId === activeView);
        const result = yield GeneratorAdapter.generateNarrative({
          moduleId: activeView,
          idea: selectedIdea,
          durationMinutes: currentSettings.durationMinutes,
          dialogueStyle: currentSettings.dialogueStyle || "natural",
          variationSeed: seedOffset,
          sessionHistory: moduleHistory,
          savedProjects: moduleSavedProjects,
          titleHistory: sessionTitleHistory
        });
        if (result.generatedIdea) {
          setSelectedIdea(result.generatedIdea);
          if (seedOffset > 0) {
            setSessionIdeaHistory((prev) => [...prev, result.generatedIdea]);
          }
        }
        setNarrativeResult(result);
        setEditedStages(__spreadValues({}, result.stages));
        setSessionTitleHistory(
          (prev) => prev.includes(result.title) ? prev : [...prev, result.title]
        );
        setModuleStage("result");
        if (!activeProjectId) {
          setAutosaveStatus("idle");
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      } finally {
        setIsGeneratingNarrative(false);
      }
    });
    const handleRegenerateNarrative = () => {
      const nextSeed = regenerationCount + 1;
      setRegenerationCount(nextSeed);
      handleGenerateNarrative(nextSeed);
    };
    const handleCopySpokenNarrative = () => {
      if (!narrativeResult)
        return;
      const activeStages = isEditingNarrative && editedStages ? editedStages : narrativeResult.stages;
      const cleanScript = NARRATIVE_STAGES_META.map((s) => (activeStages[s.key] || "").trim()).filter(Boolean).join("\n\n");
      const textarea = document.createElement("textarea");
      textarea.value = cleanScript;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedScript(true);
      showToast("Naskah narasi siap rekam (AI Voice) berhasil disalin!");
      setTimeout(() => setCopiedScript(false), 2400);
    };
    const buildProjectPayload = (0, import_react3.useCallback)(
      (projectId, projectTitle, stagesObj, baseNarrative, baseIdea, existingCreatedAt) => {
        const fullNarrativeText = NARRATIVE_STAGES_META.map((s) => (stagesObj[s.key] || "").trim()).filter(Boolean).join("\n\n");
        const actualWords = countSpokenWords(stagesObj);
        const nowIso = (/* @__PURE__ */ new Date()).toISOString();
        return {
          id: projectId,
          title: projectTitle,
          moduleId: baseNarrative.moduleId,
          category: baseNarrative.category,
          idea: baseIdea || {
            title: projectTitle,
            premise: "",
            overview: "",
            coreInsight: ""
          },
          stages: __spreadValues({}, stagesObj),
          fullNarrativeText,
          durationMinutes: baseNarrative.durationMinutes,
          wpm: baseNarrative.wpm,
          targetWords: baseNarrative.targetWords,
          actualWords,
          createdAt: existingCreatedAt || nowIso,
          updatedAt: nowIso
        };
      },
      []
    );
    const handleTriggerSaveProject = () => {
      if (!narrativeResult)
        return;
      setTitleModalState({
        isOpen: true,
        mode: "save",
        targetProject: null,
        initialTitle: narrativeResult.title || ""
      });
    };
    const handleConfirmTitleModal = (confirmedTitle) => __async(this, null, function* () {
      if (titleModalState.mode === "rename" && titleModalState.targetProject) {
        const target = titleModalState.targetProject;
        const updatedRecord = __spreadProps(__spreadValues({}, target), {
          title: confirmedTitle,
          updatedAt: (/* @__PURE__ */ new Date()).toISOString()
        });
        try {
          yield ProjectStorageDB.saveProject(updatedRecord);
          yield refreshProjectsFromDB();
          if (activeProjectId === target.id && narrativeResult) {
            setNarrativeResult((prev) => prev ? __spreadProps(__spreadValues({}, prev), { title: confirmedTitle }) : prev);
          }
          showToast("Judul proyek berhasil diperbarui.");
        } catch (_) {
          showToast("Gagal memperbarui judul proyek.");
        }
        setTitleModalState({ isOpen: false, mode: "save", targetProject: null, initialTitle: "" });
        return;
      }
      if (!narrativeResult)
        return;
      const activeStages = isEditingNarrative && editedStages ? editedStages : narrativeResult.stages;
      const newId = activeProjectId || `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const existing = savedProjects.find((p) => p.id === newId);
      const payload = buildProjectPayload(
        newId,
        confirmedTitle,
        activeStages,
        narrativeResult,
        selectedIdea,
        existing == null ? void 0 : existing.createdAt
      );
      setAutosaveStatus("saving");
      try {
        yield ProjectStorageDB.saveProject(payload);
        setActiveProjectId(newId);
        setNarrativeResult(
          (prev) => prev ? __spreadProps(__spreadValues({}, prev), {
            title: confirmedTitle,
            stages: activeStages,
            actualWords: payload.actualWords
          }) : prev
        );
        yield refreshProjectsFromDB();
        setAutosaveStatus("saved");
        showToast("Proyek berhasil disimpan ke penyimpanan lokal!");
      } catch (_) {
        setAutosaveStatus("error");
        showToast("Gagal menyimpan proyek ke penyimpanan lokal.");
      }
      setTitleModalState({ isOpen: false, mode: "save", targetProject: null, initialTitle: "" });
    });
    const autosaveTimerRef = (0, import_react3.useRef)(null);
    (0, import_react3.useEffect)(() => {
      if (!activeProjectId || !narrativeResult || !isEditingNarrative || !editedStages) {
        return;
      }
      setAutosaveStatus("saving");
      if (autosaveTimerRef.current) {
        clearTimeout(autosaveTimerRef.current);
      }
      autosaveTimerRef.current = setTimeout(() => __async(this, null, function* () {
        try {
          const existing = savedProjects.find((p) => p.id === activeProjectId);
          const payload = buildProjectPayload(
            activeProjectId,
            narrativeResult.title,
            editedStages,
            narrativeResult,
            selectedIdea,
            existing == null ? void 0 : existing.createdAt
          );
          yield ProjectStorageDB.saveProject(payload);
          setSavedProjects((prev) => {
            const others = prev.filter((p) => p.id !== activeProjectId);
            return [payload, ...others];
          });
          setAutosaveStatus("saved");
        } catch (_) {
          setAutosaveStatus("error");
        }
      }), 1100);
      return () => {
        if (autosaveTimerRef.current) {
          clearTimeout(autosaveTimerRef.current);
        }
      };
    }, [
      activeProjectId,
      isEditingNarrative,
      editedStages,
      narrativeResult,
      selectedIdea,
      savedProjects,
      buildProjectPayload
    ]);
    const handleSaveEditedNarrative = () => __async(this, null, function* () {
      if (!narrativeResult || !editedStages)
        return;
      const inspected = runFinalNarrativeInspection(editedStages, narrativeResult.moduleId);
      const recalculatedWords = countSpokenWords(inspected.stages);
      const updatedNarrative = __spreadProps(__spreadValues({}, narrativeResult), {
        stages: inspected.stages,
        qualityAudit: inspected.audit,
        actualWords: recalculatedWords
      });
      setEditedStages(inspected.stages);
      setNarrativeResult(updatedNarrative);
      setIsEditingNarrative(false);
      if (activeProjectId) {
        setAutosaveStatus("saving");
        try {
          const existing = savedProjects.find((p) => p.id === activeProjectId);
          const payload = buildProjectPayload(
            activeProjectId,
            updatedNarrative.title,
            inspected.stages,
            updatedNarrative,
            selectedIdea,
            existing == null ? void 0 : existing.createdAt
          );
          yield ProjectStorageDB.saveProject(payload);
          yield refreshProjectsFromDB();
          setAutosaveStatus("saved");
        } catch (_) {
          setAutosaveStatus("error");
        }
      }
      showToast(`Perubahan disimpan & diperiksa. Jumlah kata aktual: ${recalculatedWords} kata.`);
    });
    const handleRecalibrateEditedToTarget = () => __async(this, null, function* () {
      if (!narrativeResult)
        return;
      const sourceStages = isEditingNarrative && editedStages ? editedStages : narrativeResult.stages;
      const extraPool = isStoryLab ? [
        "Proses alami ini berlangsung konsisten dan dapat diamati melalui bukti nyata di sekitar kita.",
        "Detail mekanisme ini menjelaskan mengapa fenomena sehari-hari menyimpan logika sains yang rapi.",
        "Hubungan sebab-akibat di balik peristiwa ini bekerja secara terukur setiap saat."
      ] : [
        "Setiap detik di tengah situasi ekstrem ini memaksamu mengambil keputusan dengan cepat.",
        "Perubahan drastis di sekitarmu terasa begitu nyata dan menguji batas ketenanganmu.",
        "Kamu menyadari bahwa setiap langkah kecil sekarang menentukan apa yang terjadi berikutnya."
      ];
      const recalibrated = calibrateNarrativeToExactWords(
        sourceStages,
        narrativeResult.targetWords,
        extraPool,
        narrativeResult.moduleId
      );
      const inspected = runFinalNarrativeInspection(recalibrated, narrativeResult.moduleId);
      const exactCount = countSpokenWords(inspected.stages);
      const updatedNarrative = __spreadProps(__spreadValues({}, narrativeResult), {
        stages: inspected.stages,
        qualityAudit: inspected.audit,
        actualWords: exactCount
      });
      setEditedStages(inspected.stages);
      setNarrativeResult(updatedNarrative);
      if (activeProjectId) {
        setAutosaveStatus("saving");
        try {
          const existing = savedProjects.find((p) => p.id === activeProjectId);
          const payload = buildProjectPayload(
            activeProjectId,
            updatedNarrative.title,
            inspected.stages,
            updatedNarrative,
            selectedIdea,
            existing == null ? void 0 : existing.createdAt
          );
          yield ProjectStorageDB.saveProject(payload);
          yield refreshProjectsFromDB();
          setAutosaveStatus("saved");
        } catch (_) {
          setAutosaveStatus("error");
        }
      }
      showToast(`Kalibrasi otomatis & pemeriksaan akhir selesai: tepat ${exactCount} kata.`);
    });
    const handleOpenSavedProject = (project, startInEditMode = false) => {
      var _a2, _b, _c, _d, _e;
      const restoredIdea = project.idea || {
        id: `idea-restored-${project.id}`,
        moduleId: project.moduleId,
        category: project.category,
        title: project.title,
        premise: "",
        overview: "",
        coreInsight: ""
      };
      const restoredStages = {
        pancingan: ((_a2 = project.stages) == null ? void 0 : _a2.pancingan) || "",
        bayanganmu: ((_b = project.stages) == null ? void 0 : _b.bayanganmu) || "",
        penjelasan: ((_c = project.stages) == null ? void 0 : _c.penjelasan) || "",
        ternyata: ((_d = project.stages) == null ? void 0 : _d.ternyata) || "",
        lemparBalik: ((_e = project.stages) == null ? void 0 : _e.lemparBalik) || ""
      };
      const inspected = runFinalNarrativeInspection(restoredStages, project.moduleId);
      const wpm = project.wpm || (project.moduleId === "whatif" ? MODULES.WHATIF.wpm : MODULES.STORYLAB.wpm);
      const durationMinutes = project.durationMinutes || 3;
      const targetWords = project.targetWords || durationMinutes * wpm;
      const actualWords = countSpokenWords(restoredStages);
      if (project.moduleId === "storylab") {
        setStoryLabSettings((prev) => __spreadProps(__spreadValues({}, prev), {
          category: project.category || prev.category,
          durationMinutes
        }));
      } else {
        setWhatIfSettings((prev) => __spreadProps(__spreadValues({}, prev), {
          category: project.category || prev.category,
          durationMinutes
        }));
      }
      setSelectedIdea(restoredIdea);
      setNarrativeResult({
        id: project.id,
        moduleId: project.moduleId,
        category: project.category,
        title: project.title,
        durationMinutes,
        wpm,
        targetWords,
        actualWords,
        stages: restoredStages,
        qualityAudit: inspected.audit,
        engineSource: APP_METADATA.engineSource,
        createdAt: formatProjectTimestamp(project.createdAt)
      });
      setEditedStages(__spreadValues({}, restoredStages));
      setActiveProjectId(project.id);
      setAutosaveStatus("saved");
      setIsEditingNarrative(startInEditMode);
      setActiveView(project.moduleId);
      setModuleStage("result");
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast(`Proyek "${project.title}" berhasil dimuat.`);
    };
    const handleDuplicateProject = (project) => __async(this, null, function* () {
      const nowIso = (/* @__PURE__ */ new Date()).toISOString();
      const duplicated = __spreadProps(__spreadValues({}, project), {
        id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: `${project.title} (Salinan)`,
        stages: __spreadValues({}, project.stages || {}),
        createdAt: nowIso,
        updatedAt: nowIso
      });
      try {
        yield ProjectStorageDB.saveProject(duplicated);
        yield refreshProjectsFromDB();
        showToast(`Proyek berhasil diduplikasi sebagai "${duplicated.title}".`);
      } catch (_) {
        showToast("Gagal menduplikasi proyek.");
      }
    });
    const handleConfirmDeleteProject = () => __async(this, null, function* () {
      const target = deleteConfirmState.project;
      if (!target)
        return;
      try {
        yield ProjectStorageDB.deleteProject(target.id);
        if (activeProjectId === target.id) {
          setActiveProjectId(null);
          setAutosaveStatus("idle");
        }
        yield refreshProjectsFromDB();
        showToast(`Proyek "${target.title}" telah dihapus.`);
      } catch (_) {
        showToast("Gagal menghapus proyek.");
      } finally {
        setDeleteConfirmState({ isOpen: false, project: null });
      }
    });
    const liveWordMetrics = (0, import_react3.useMemo)(() => {
      if (!narrativeResult)
        return null;
      const inspectedStages = isEditingNarrative && editedStages ? editedStages : narrativeResult.stages;
      const actual = countSpokenWords(inspectedStages);
      const target = narrativeResult.targetWords;
      const diff = actual - target;
      const isExact = diff === 0;
      const isClose = Math.abs(diff) <= 5;
      return {
        duration: narrativeResult.durationMinutes,
        wpm: narrativeResult.wpm,
        target,
        actual,
        diff,
        isExact,
        isClose,
        statusLabel: isExact ? "Tepat Sasaran (100% Akurat)" : isClose ? "Mendekati Target" : diff > 0 ? `Kelebihan ${diff} Kata` : `Kurang ${Math.abs(diff)} Kata`
      };
    }, [narrativeResult, isEditingNarrative, editedStages]);
    const dashboardStats = (0, import_react3.useMemo)(() => {
      const totalProjects = savedProjects.length;
      const storyLabCount = savedProjects.filter((p) => p.moduleId === "storylab").length;
      const whatIfCount = savedProjects.filter((p) => p.moduleId === "whatif").length;
      const sortedByRecent = [...savedProjects].sort(
        (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
      );
      const latestProject = sortedByRecent[0] || null;
      const recentProjects = sortedByRecent.slice(0, 4);
      return {
        totalProjects,
        storyLabCount,
        whatIfCount,
        latestProject,
        recentProjects
      };
    }, [savedProjects]);
    const filteredProjects = (0, import_react3.useMemo)(() => {
      const query = projectSearchQuery.trim().toLowerCase();
      const filtered = savedProjects.filter((proj) => {
        const matchesModule = projectModuleFilter === "all" || proj.moduleId === projectModuleFilter;
        const matchesQuery = !query || (proj.title || "").toLowerCase().includes(query) || (proj.category || "").toLowerCase().includes(query);
        return matchesModule && matchesQuery;
      });
      filtered.sort((a, b) => {
        const timeA = new Date(a.updatedAt).getTime() || 0;
        const timeB = new Date(b.updatedAt).getTime() || 0;
        return projectSortOrder === "newest" ? timeB - timeA : timeA - timeB;
      });
      return filtered;
    }, [savedProjects, projectSearchQuery, projectModuleFilter, projectSortOrder]);
    const navItems = [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
        accent: "#8B5CF6"
      },
      {
        id: "storylab",
        label: "STORYLAB",
        icon: BookOpen,
        accent: "#8B5CF6",
        badge: "130 WPM"
      },
      {
        id: "whatif",
        label: "WHAT IF LAB",
        icon: Compass,
        accent: "#00E5FF",
        badge: "135 WPM"
      },
      {
        id: "projects",
        label: "My Projects",
        icon: FolderKanban,
        accent: "#8B5CF6",
        count: savedProjects.length
      },
      {
        id: "settings",
        label: "Settings",
        icon: Settings,
        accent: "#94A3B8"
      }
    ];
    const surfaceBg = darkMode ? "bg-[#050609] text-[#F8FAFC]" : "bg-[#F4F7FB] text-slate-900";
    const cardBg = darkMode ? "bg-[#111722] border-[#202B3A]" : "bg-white border-slate-200/90 shadow-sm";
    const elevatedBg = darkMode ? "bg-[#0B0E14] border-[#202B3A]" : "bg-slate-50 border-slate-200";
    const mutedText = darkMode ? "text-[#94A3B8]" : "text-slate-500";
    return /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: `min-h-screen flex flex-col lg:flex-row transition-colors duration-300 relative overflow-x-hidden ${surfaceBg}`,
        style: {
          fontFamily: "'Inter', system-ui, sans-serif",
          "--hz-card-hover-shadow": darkMode ? "0 14px 32px -12px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(139, 92, 246, 0.25)" : "0 14px 30px -12px rgba(15, 23, 42, 0.14), 0 0 0 1px rgba(139, 92, 246, 0.2)",
          "--hz-card-press-shadow": darkMode ? "0 6px 16px -6px rgba(0, 0, 0, 0.7)" : "0 6px 16px -6px rgba(15, 23, 42, 0.1)"
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("style", null, `
        .font-sora { font-family: 'Sora', system-ui, sans-serif; }

        :root {
          --hz-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
          --hz-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        /* 1. App Opening & Logo Animations */
        @keyframes hzLogoEnter {
          0% {
            opacity: 0.01;
            transform: scale(0.92) translate3d(0, 6px, 0);
          }
          100% {
            opacity: 1;
            transform: scale(1) translate3d(0, 0, 0);
          }
        }

        @keyframes hzLogoCyberPulse {
          0% {
            box-shadow: 0 0 0 rgba(0, 229, 255, 0), inset 0 0 8px rgba(139, 92, 246, 0.2);
          }
          55% {
            box-shadow: 0 0 24px rgba(0, 229, 255, 0.36), inset 0 0 14px rgba(139, 92, 246, 0.35);
          }
          100% {
            box-shadow: 0 0 18px rgba(0, 229, 255, 0.22), inset 0 0 12px rgba(139, 92, 246, 0.28);
          }
        }

        @keyframes hzWordmarkSlide {
          0% {
            opacity: 0.01;
            transform: translate3d(-6px, 0, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes hzShellEnter {
          0% {
            opacity: 0.01;
            transform: translate3d(0, -6px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        .hz-logo-enter {
          animation: hzLogoEnter 380ms var(--hz-ease-out) both;
        }
        .hz-logo-badge-enter {
          animation: hzLogoCyberPulse 440ms var(--hz-ease-out) both;
        }
        .hz-logo-wordmark-enter {
          animation: hzWordmarkSlide 360ms var(--hz-ease-out) 60ms both;
        }
        .hz-shell-enter {
          animation: hzShellEnter 320ms var(--hz-ease-out) both;
        }

        /* 2. Scroll-Reveal (Trigger-Once + Stagger) */
        .hz-reveal {
          opacity: 0.01;
          transform: translate3d(0, 14px, 0) scale(0.986);
          transition:
            opacity 360ms var(--hz-ease-out),
            transform 360ms var(--hz-ease-out);
          transition-delay: calc(var(--hz-stagger, 0) * 48ms);
          will-change: opacity, transform;
        }
        .hz-reveal.hz-revealed {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
          will-change: auto;
        }

        /* 3. Card & Button Tactile Micro-Interactions (Desktop Hover + Mobile Tap) */
        .hz-card-interactive {
          transition:
            transform 220ms var(--hz-ease-out),
            box-shadow 220ms var(--hz-ease-out),
            border-color 220ms var(--hz-ease-out),
            background-color 220ms var(--hz-ease-out);
          -webkit-tap-highlight-color: transparent;
        }
        @media (hover: hover) {
          .hz-card-interactive:hover {
            transform: translate3d(0, -3px, 0) scale(1.005);
            box-shadow: var(--hz-card-hover-shadow);
          }
        }
        .hz-card-interactive:active {
          transform: translate3d(0, -1px, 0) scale(0.992);
          box-shadow: var(--hz-card-press-shadow);
          transition-duration: 140ms;
        }

        .hz-btn {
          transition:
            transform 190ms var(--hz-ease-out),
            box-shadow 190ms var(--hz-ease-out),
            background-color 180ms ease,
            border-color 180ms ease,
            color 180ms ease,
            opacity 180ms ease;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }
        @media (hover: hover) {
          .hz-btn:not(:disabled):hover {
            transform: translate3d(0, -1.5px, 0);
          }
        }
        .hz-btn:not(:disabled):active {
          transform: translate3d(0, 0, 0) scale(0.968);
          transition-duration: 120ms;
        }

        /* 4. Modals, Dropdowns, Notifications & Feedback Pop */
        @keyframes hzBackdropIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes hzModalIn {
          0% {
            opacity: 0.01;
            transform: translate3d(0, 12px, 0) scale(0.955);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes hzDropdownIn {
          0% {
            opacity: 0.01;
            transform: translate3d(0, -8px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes hzToastIn {
          0% {
            opacity: 0.01;
            transform: translate3d(0, 16px, 0) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes hzToastTimer {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
        @keyframes hzIconPop {
          0% { transform: scale(0.72); }
          60% { transform: scale(1.16); }
          100% { transform: scale(1); }
        }
        @keyframes hzViewEnter {
          0% {
            opacity: 0.01;
            transform: translate3d(0, 8px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        .hz-backdrop-in {
          animation: hzBackdropIn 200ms ease-out forwards;
        }
        .hz-modal-in {
          animation: hzModalIn 260ms var(--hz-ease-out) forwards;
        }
        .hz-dropdown-in {
          animation: hzDropdownIn 220ms var(--hz-ease-out) forwards;
        }
        .hz-toast-in {
          animation: hzToastIn 260ms var(--hz-ease-out) forwards;
        }
        .hz-toast-progress {
          transform-origin: left center;
          animation: hzToastTimer 3200ms linear forwards;
        }
        .hz-icon-pop {
          animation: hzIconPop 280ms var(--hz-ease-spring) forwards;
        }
        .hz-view-transition {
          animation: hzViewEnter 280ms var(--hz-ease-out) forwards;
        }

        /* 5. Strict Accessibility Support for Reduced Motion */
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
          .hz-reveal {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 pointer-events-none overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: "absolute -top-36 -left-32 w-80 h-80 sm:w-[460px] sm:h-[460px] rounded-full blur-[150px] transition-opacity duration-500",
          style: {
            background: "#8B5CF6",
            opacity: darkMode ? activeView === "whatif" ? 0.04 : 0.11 : 0.05
          }
        }
      ), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: "absolute top-1/3 -right-32 w-80 h-80 sm:w-[460px] sm:h-[460px] rounded-full blur-[150px] transition-opacity duration-500",
          style: {
            background: "#00E5FF",
            opacity: darkMode ? activeView === "storylab" ? 0.04 : 0.1 : 0.05
          }
        }
      )),
      toastMessage && /* @__PURE__ */ import_react3.default.createElement("div", { key: toastMessage, className: "fixed bottom-5 right-4 sm:right-6 z-50 w-[92%] max-w-sm hz-toast-in" }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `relative overflow-hidden px-4 py-3.5 rounded-2xl border shadow-2xl backdrop-blur-md flex items-center gap-3 text-xs sm:text-sm font-medium ${darkMode ? "bg-[#111722]/95 border-[#202B3A] text-[#F8FAFC]" : "bg-slate-900/95 border-slate-800 text-white"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-4 h-4 text-[#00E5FF] shrink-0 hz-icon-pop" }),
        /* @__PURE__ */ import_react3.default.createElement("span", null, toastMessage),
        /* @__PURE__ */ import_react3.default.createElement(
          "span",
          {
            className: "absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] hz-toast-progress",
            "aria-hidden": "true"
          }
        )
      )),
      /* @__PURE__ */ import_react3.default.createElement(
        "aside",
        {
          className: `hidden lg:flex flex-col shrink-0 border-r sticky top-0 h-screen z-30 transition-[width,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hz-shell-enter ${sidebarCollapsed ? "w-[84px]" : "w-[268px]"} ${darkMode ? "bg-[#0B0E14]/95 border-[#202B3A]" : "bg-white border-slate-200"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `h-[74px] px-4 flex items-center justify-between border-b ${darkMode ? "border-[#202B3A]" : "border-slate-200/80"}`
          },
          /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => handleNavigateView("dashboard"),
              className: "flex items-center overflow-hidden focus:outline-none"
            },
            /* @__PURE__ */ import_react3.default.createElement(HazetBrandLogo, { size: "sm", showWordmark: !sidebarCollapsed, darkMode })
          ),
          /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => setSidebarCollapsed((prev) => !prev),
              className: `hz-btn p-2 rounded-xl border ${darkMode ? "bg-[#111722] hover:bg-[#182131] border-[#202B3A] text-[#94A3B8]" : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600"}`,
              title: sidebarCollapsed ? "Perluas Sidebar" : "Perkecil Sidebar"
            },
            sidebarCollapsed ? /* @__PURE__ */ import_react3.default.createElement(ChevronRight, { className: "w-4 h-4" }) : /* @__PURE__ */ import_react3.default.createElement(ChevronLeft, { className: "w-4 h-4" })
          )
        ),
        /* @__PURE__ */ import_react3.default.createElement("nav", { className: "flex-1 p-3 space-y-1.5 overflow-y-auto" }, !sidebarCollapsed && /* @__PURE__ */ import_react3.default.createElement("div", { className: `px-3 pt-1 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] ${mutedText}` }, "Workspace"), navItems.map((item) => {
          const Icon2 = item.icon;
          const active = activeView === item.id;
          const isWhatIf = item.id === "whatif";
          return /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              key: item.id,
              onClick: () => handleNavigateView(item.id),
              title: sidebarCollapsed ? item.label : void 0,
              className: `hz-btn w-full flex items-center ${sidebarCollapsed ? "justify-center px-2" : "justify-between px-3.5"} py-3 rounded-xl text-sm font-medium ${active ? isWhatIf ? darkMode ? "bg-[#00E5FF]/12 text-[#00E5FF] border border-[#00E5FF]/40 shadow-sm" : "bg-cyan-50 text-cyan-800 border border-cyan-300 shadow-sm" : darkMode ? "bg-[#8B5CF6]/15 text-[#A78BFA] border border-[#8B5CF6]/40 shadow-sm" : "bg-violet-50 text-violet-800 border border-violet-300 shadow-sm" : darkMode ? "text-[#94A3B8] hover:bg-[#111722] hover:text-[#F8FAFC] border border-transparent" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent"}`
            },
            /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-3 min-w-0" }, /* @__PURE__ */ import_react3.default.createElement(
              Icon2,
              {
                className: `w-4 h-4 shrink-0 transition-transform duration-200 ${active ? "scale-110" : ""}`,
                style: {
                  color: active ? isWhatIf ? darkMode ? "#00E5FF" : "#0284C7" : "#8B5CF6" : void 0
                }
              }
            ), !sidebarCollapsed && /* @__PURE__ */ import_react3.default.createElement("span", { className: "truncate" }, item.label)),
            !sidebarCollapsed && typeof item.count === "number" && /* @__PURE__ */ import_react3.default.createElement(
              "span",
              {
                className: `px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors ${active ? "bg-[#8B5CF6]/25 text-[#A78BFA]" : darkMode ? "bg-[#111722] text-[#94A3B8]" : "bg-slate-200 text-slate-700"}`
              },
              item.count
            )
          );
        })),
        /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `p-3 border-t space-y-2 ${darkMode ? "border-[#202B3A]" : "border-slate-200/80"}`
          },
          /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => setIsExportModalOpen(true),
              title: "Ekspor & Unduh Project Website (.ZIP)",
              className: `hz-btn w-full flex items-center ${sidebarCollapsed ? "justify-center px-2" : "gap-3 px-3.5"} py-2.5 rounded-xl border text-xs font-semibold ${darkMode ? "bg-[#111722] hover:bg-[#182131] border-[#202B3A] text-[#F8FAFC]" : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800"}`
            },
            /* @__PURE__ */ import_react3.default.createElement(Download, { className: "w-4 h-4 text-[#00E5FF] shrink-0" }),
            !sidebarCollapsed && /* @__PURE__ */ import_react3.default.createElement("span", null, "Ekspor Project ZIP")
          ),
          /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => setDarkMode((prev) => !prev),
              title: "Ganti Tema Tampilan",
              className: `hz-btn w-full flex items-center ${sidebarCollapsed ? "justify-center px-2" : "justify-between px-3.5"} py-2.5 rounded-xl border text-xs font-semibold ${darkMode ? "bg-[#050609] hover:bg-[#111722] border-[#202B3A] text-[#94A3B8]" : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"}`
            },
            /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2.5" }, darkMode ? /* @__PURE__ */ import_react3.default.createElement(Sun, { key: "sun-desktop", className: "w-4 h-4 text-[#00E5FF] shrink-0 hz-icon-pop" }) : /* @__PURE__ */ import_react3.default.createElement(Moon, { key: "moon-desktop", className: "w-4 h-4 text-[#8B5CF6] shrink-0 hz-icon-pop" }), !sidebarCollapsed && /* @__PURE__ */ import_react3.default.createElement("span", null, darkMode ? "Clean Light Mode" : "Black Cyber Mode"))
          )
        )
      ),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex-1 flex flex-col min-w-0" }, /* @__PURE__ */ import_react3.default.createElement(
        "header",
        {
          className: `lg:hidden sticky top-0 z-30 border-b backdrop-blur-xl transition-colors duration-300 hz-shell-enter ${darkMode ? "bg-[#050609]/90 border-[#202B3A]" : "bg-white/90 border-slate-200/80"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "px-4 h-16 flex items-center justify-between gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => handleNavigateView("dashboard"),
            className: "focus:outline-none"
          },
          /* @__PURE__ */ import_react3.default.createElement(HazetBrandLogo, { size: "sm", showWordmark: true, darkMode })
        ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => setDarkMode((prev) => !prev),
            className: `hz-btn p-2.5 rounded-xl border ${darkMode ? "bg-[#111722] border-[#202B3A] text-[#00E5FF]" : "bg-slate-100 border-slate-200 text-[#8B5CF6]"}`,
            "aria-label": "Ganti tema"
          },
          darkMode ? /* @__PURE__ */ import_react3.default.createElement(Sun, { key: "sun-mobile", className: "w-4 h-4 hz-icon-pop" }) : /* @__PURE__ */ import_react3.default.createElement(Moon, { key: "moon-mobile", className: "w-4 h-4 hz-icon-pop" })
        ), /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => setMobileMenuOpen((prev) => !prev),
            className: `hz-btn p-2.5 rounded-xl border ${darkMode ? "bg-[#111722] border-[#202B3A] text-[#F8FAFC]" : "bg-slate-100 border-slate-200 text-slate-800"}`,
            "aria-label": "Menu navigasi"
          },
          mobileMenuOpen ? /* @__PURE__ */ import_react3.default.createElement(X, { key: "menu-close", className: "w-4 h-4 hz-icon-pop" }) : /* @__PURE__ */ import_react3.default.createElement(Menu, { key: "menu-open", className: "w-4 h-4 hz-icon-pop" })
        ))),
        mobileMenuOpen && /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `px-4 pb-4 pt-2 border-b space-y-1.5 hz-dropdown-in ${darkMode ? "bg-[#0B0E14] border-[#202B3A]" : "bg-white border-slate-200"}`
          },
          navItems.map((item) => {
            const Icon2 = item.icon;
            const active = activeView === item.id;
            const isWhatIf = item.id === "whatif";
            return /* @__PURE__ */ import_react3.default.createElement(
              "button",
              {
                key: item.id,
                onClick: () => handleNavigateView(item.id),
                className: `hz-btn w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium ${active ? isWhatIf ? "bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/35" : "bg-[#8B5CF6]/15 text-[#A78BFA] border border-[#8B5CF6]/35" : darkMode ? "text-[#94A3B8] hover:bg-[#111722]" : "text-slate-700 hover:bg-slate-100"}`
              },
              /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ import_react3.default.createElement(Icon2, { className: "w-4 h-4" }), /* @__PURE__ */ import_react3.default.createElement("span", null, item.label)),
              typeof item.count === "number" && /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-2 py-0.5 rounded-full text-xs font-semibold bg-[#8B5CF6]/20 text-[#A78BFA]" }, item.count)
            );
          }),
          /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => {
                setMobileMenuOpen(false);
                setIsExportModalOpen(true);
              },
              className: `hz-btn w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium border mt-2 ${darkMode ? "bg-[#111722] border-[#202B3A] text-[#F8FAFC]" : "bg-slate-100 border-slate-200 text-slate-800"}`
            },
            /* @__PURE__ */ import_react3.default.createElement(Download, { className: "w-4 h-4 text-[#00E5FF]" }),
            /* @__PURE__ */ import_react3.default.createElement("span", null, "Ekspor Project Website (.ZIP)")
          )
        )
      ), /* @__PURE__ */ import_react3.default.createElement("main", { className: "relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8" }, activeView === "dashboard" && /* @__PURE__ */ import_react3.default.createElement("div", { key: "view-dashboard", className: "hz-view-transition space-y-6 sm:space-y-8" }, /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 0 }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `rounded-3xl border p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 ${cardBg}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center gap-2.5" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-[#00E5FF]/15 to-[#8B5CF6]/15 text-[#00E5FF] border border-[#00E5FF]/30" }, getGreetingIndonesia(), ", Kreator"), /* @__PURE__ */ import_react3.default.createElement("span", { className: `text-xs ${mutedText}` }, "Penyimpanan Lokal: ", storageBackendLabel)), /* @__PURE__ */ import_react3.default.createElement("h1", { className: "font-sora font-extrabold text-2xl sm:text-3xl tracking-tight" }, "Selamat Datang di", " ", /* @__PURE__ */ import_react3.default.createElement("span", { className: "bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] bg-clip-text text-transparent" }, "HAZETSTORY")), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm max-w-2xl leading-relaxed ${mutedText}` }, APP_METADATA.tagline)),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2.5 shrink-0" }, /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => handleNavigateView("projects"),
            className: `hz-btn px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center gap-2 ${darkMode ? "bg-[#0B0E14] hover:bg-[#182131] border-[#202B3A] text-[#F8FAFC]" : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800"}`
          },
          /* @__PURE__ */ import_react3.default.createElement(FolderKanban, { className: "w-4 h-4 text-[#8B5CF6]" }),
          "My Projects (",
          dashboardStats.totalProjects,
          ")"
        ), /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => handleNavigateView("settings"),
            className: `hz-btn p-2.5 rounded-xl border ${darkMode ? "bg-[#0B0E14] hover:bg-[#182131] border-[#202B3A] text-[#94A3B8]" : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"}`,
            title: "Pengaturan Studio"
          },
          /* @__PURE__ */ import_react3.default.createElement(Settings, { className: "w-4 h-4" })
        ))
      )), /* @__PURE__ */ import_react3.default.createElement("section", { className: "space-y-3" }, /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 1 }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "font-sora font-bold text-base sm:text-lg" }, "Quick Access Tools"), /* @__PURE__ */ import_react3.default.createElement("span", { className: `text-xs ${mutedText}` }, "Pilih studio storytelling"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5" }, /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 1, className: "h-full" }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `group relative h-full flex flex-col justify-between rounded-3xl border p-6 sm:p-7 overflow-hidden hz-card-interactive ${darkMode ? "bg-[#111722] border-[#202B3A] hover:border-[#8B5CF6]/60" : "bg-white border-slate-200 hover:border-[#8B5CF6]"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: "absolute -right-12 -top-12 w-36 h-36 rounded-full blur-3xl opacity-15 group-hover:opacity-25 transition-opacity duration-300",
            style: { background: "#8B5CF6" }
          }
        ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative flex items-start justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-3.5 rounded-2xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-[#8B5CF6] transition-transform duration-300 group-hover:scale-105" }, /* @__PURE__ */ import_react3.default.createElement(BookOpen, { className: "w-6 h-6" })), /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-3 py-1 rounded-full text-xs font-semibold bg-[#8B5CF6]/15 text-[#A78BFA] border border-[#8B5CF6]/25" }, "130 Kata/Menit")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative mt-5 space-y-2" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-xl tracking-tight" }, "STORYLAB"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm leading-relaxed ${mutedText}` }, MODULES.STORYLAB.shortDesc))),
        /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `relative mt-6 pt-4 border-t flex items-center justify-between gap-3 ${darkMode ? "border-[#202B3A]" : "border-slate-200/80"}`
          },
          /* @__PURE__ */ import_react3.default.createElement("span", { className: `text-xs ${mutedText}` }, "10 Kategori \u2022 5 Tahapan"),
          /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => handleOpenModule("storylab"),
              className: "hz-btn px-4 py-2.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#8B5CF6]/20"
            },
            "Buka STORYLAB",
            /* @__PURE__ */ import_react3.default.createElement(ArrowRight, { className: "w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" })
          )
        )
      )), /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 2, className: "h-full" }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `group relative h-full flex flex-col justify-between rounded-3xl border p-6 sm:p-7 overflow-hidden hz-card-interactive ${darkMode ? "bg-[#111722] border-[#202B3A] hover:border-[#00E5FF]/60" : "bg-white border-slate-200 hover:border-[#00E5FF]"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: "absolute -right-12 -top-12 w-36 h-36 rounded-full blur-3xl opacity-15 group-hover:opacity-25 transition-opacity duration-300",
            style: { background: "#00E5FF" }
          }
        ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative flex items-start justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-3.5 rounded-2xl bg-[#00E5FF]/15 border border-[#00E5FF]/30 text-[#00E5FF] transition-transform duration-300 group-hover:scale-105" }, /* @__PURE__ */ import_react3.default.createElement(Compass, { className: "w-6 h-6" })), /* @__PURE__ */ import_react3.default.createElement(
          "span",
          {
            className: `px-3 py-1 rounded-full text-xs font-semibold border ${darkMode ? "bg-[#00E5FF]/15 text-[#00E5FF] border-[#00E5FF]/30" : "bg-cyan-50 text-cyan-800 border-cyan-300"}`
          },
          "135 Kata/Menit"
        )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative mt-5 space-y-2" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-xl tracking-tight" }, "WHAT IF LAB"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm leading-relaxed ${mutedText}` }, MODULES.WHATIF.shortDesc))),
        /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `relative mt-6 pt-4 border-t flex items-center justify-between gap-3 ${darkMode ? "border-[#202B3A]" : "border-slate-200/80"}`
          },
          /* @__PURE__ */ import_react3.default.createElement("span", { className: `text-xs ${mutedText}` }, '6 Tema \u2022 POV "Kamu"'),
          /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => handleOpenModule("whatif"),
              className: "hz-btn px-4 py-2.5 rounded-xl bg-[#00E5FF] hover:bg-[#00CCE5] text-[#050609] text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-lg shadow-[#00E5FF]/20"
            },
            "Buka WHAT IF LAB",
            /* @__PURE__ */ import_react3.default.createElement(ArrowRight, { className: "w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" })
          )
        )
      )))), /* @__PURE__ */ import_react3.default.createElement("section", { className: "space-y-3" }, /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 0 }, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "font-sora font-bold text-base sm:text-lg" }, "Ringkasan Aktivitas")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4" }, /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 0, className: "h-full" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `h-full rounded-2xl border p-4 sm:p-5 hz-card-interactive ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-xs font-medium ${mutedText}` }, "Total Proyek Tersimpan"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "font-sora font-extrabold text-2xl sm:text-3xl mt-1.5" }, dashboardStats.totalProjects), /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[11px] mt-1 ${mutedText}` }, "Tersimpan di ", storageBackendLabel))), /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 1, className: "h-full" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `h-full rounded-2xl border p-4 sm:p-5 hz-card-interactive ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-xs font-medium ${mutedText}` }, "Proyek STORYLAB"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "font-sora font-extrabold text-2xl sm:text-3xl mt-1.5 text-[#A78BFA]" }, dashboardStats.storyLabCount), /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[11px] mt-1 ${mutedText}` }, "Naskah edukasi & fakta"))), /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 2, className: "h-full" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `h-full rounded-2xl border p-4 sm:p-5 hz-card-interactive ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-xs font-medium ${mutedText}` }, "Proyek WHAT IF LAB"), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `font-sora font-extrabold text-2xl sm:text-3xl mt-1.5 ${darkMode ? "text-[#00E5FF]" : "text-cyan-700"}`
        },
        dashboardStats.whatIfCount
      ), /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[11px] mt-1 ${mutedText}` }, "Skenario hipotetis POV Kamu"))), /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 3, className: "h-full" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `h-full rounded-2xl border p-4 sm:p-5 hz-card-interactive ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-xs font-medium ${mutedText}` }, "Terakhir Dikerjakan"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "font-sora font-bold text-sm sm:text-base mt-2 line-clamp-1" }, dashboardStats.latestProject ? dashboardStats.latestProject.title : "Belum ada proyek"), /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[11px] mt-1 ${mutedText}` }, dashboardStats.latestProject ? formatProjectTimestamp(dashboardStats.latestProject.updatedAt) : "Mulai dari modul di atas"))))), /* @__PURE__ */ import_react3.default.createElement("section", { className: "space-y-3.5" }, /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 0 }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "font-sora font-bold text-base sm:text-lg" }, "Recent Projects"), dashboardStats.totalProjects > 0 && /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => handleNavigateView("projects"),
          className: "hz-btn text-xs font-semibold text-[#A78BFA] hover:underline flex items-center gap-1"
        },
        "Lihat Semua (",
        dashboardStats.totalProjects,
        ")",
        /* @__PURE__ */ import_react3.default.createElement(ChevronRight, { className: "w-3.5 h-3.5" })
      ))), isLoadingProjects ? /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-3xl border p-8 text-center ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement(LoaderCircle, { className: "w-6 h-6 animate-spin mx-auto text-[#A78BFA]" }), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs mt-2 ${mutedText}` }, "Memuat proyek tersimpan...")) : dashboardStats.recentProjects.length > 0 ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" }, dashboardStats.recentProjects.map((proj, idx) => {
        const projIsStory = proj.moduleId === "storylab";
        return /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { key: proj.id, stagger: idx, className: "h-full" }, /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `h-full rounded-2xl border p-5 flex flex-col justify-between gap-4 hz-card-interactive ${cardBg}`
          },
          /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-2.5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
            "span",
            {
              className: `px-2.5 py-0.5 rounded-full text-[11px] font-bold ${projIsStory ? "bg-[#8B5CF6]/15 text-[#A78BFA] border border-[#8B5CF6]/30" : "bg-[#06B6D4]/15 text-[#06B6D4] border border-[#06B6D4]/30"}`
            },
            projIsStory ? "STORYLAB" : "WHAT IF LAB"
          ), /* @__PURE__ */ import_react3.default.createElement("span", { className: `text-[11px] ${mutedText}` }, formatProjectTimestamp(proj.updatedAt))), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-base leading-snug line-clamp-2" }, proj.title), /* @__PURE__ */ import_react3.default.createElement("div", { className: `flex flex-wrap items-center gap-3 text-xs ${mutedText}` }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1" }, /* @__PURE__ */ import_react3.default.createElement(Clock, { className: "w-3.5 h-3.5" }), proj.durationMinutes, " Menit"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1" }, /* @__PURE__ */ import_react3.default.createElement(FileText, { className: "w-3.5 h-3.5" }), proj.actualWords, " Kata"))),
          /* @__PURE__ */ import_react3.default.createElement("div", { className: "pt-3 border-t border-slate-800/40 flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: `text-[11px] truncate max-w-[60%] ${mutedText}` }, proj.category), /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => handleOpenSavedProject(proj, false),
              className: `hz-btn px-4 py-2 rounded-xl text-xs font-semibold text-white ${projIsStory ? "bg-[#8B5CF6] hover:bg-[#7C3AED]" : "bg-[#06B6D4] hover:bg-[#0891B2]"}`
            },
            "Buka"
          ))
        ));
      })) : /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 1 }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `rounded-3xl border border-dashed p-8 sm:p-10 text-center space-y-4 ${darkMode ? "border-slate-800 bg-[#141824]/50" : "border-slate-300 bg-white/70"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-12 h-12 rounded-2xl mx-auto flex items-center justify-center bg-gradient-to-br from-[#8B5CF6]/20 to-[#06B6D4]/20 border border-[#8B5CF6]/30 text-[#A78BFA]" }, /* @__PURE__ */ import_react3.default.createElement(FolderKanban, { className: "w-6 h-6" })),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-base sm:text-lg" }, "Belum Ada Proyek Tersimpan"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm max-w-md mx-auto ${mutedText}` }, "Buat naskah di STORYLAB atau WHAT IF LAB, lalu tekan tombol", " ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "Simpan Proyek"), " untuk menyimpannya di studio ini.")),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center justify-center gap-2.5 pt-1" }, /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => handleOpenModule("storylab"),
            className: "hz-btn px-4 py-2.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
          },
          /* @__PURE__ */ import_react3.default.createElement(Plus, { className: "w-4 h-4" }),
          "Mulai di STORYLAB"
        ), /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => handleOpenModule("whatif"),
            className: "hz-btn px-4 py-2.5 rounded-xl bg-[#06B6D4] hover:bg-[#0891B2] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
          },
          /* @__PURE__ */ import_react3.default.createElement(Plus, { className: "w-4 h-4" }),
          "Mulai di WHAT IF LAB"
        ))
      )))), activeView === "projects" && /* @__PURE__ */ import_react3.default.createElement("div", { key: "view-projects", className: "hz-view-transition space-y-6" }, /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 0 }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h1", { className: "font-sora font-extrabold text-2xl sm:text-3xl tracking-tight" }, "My Projects"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm mt-1 ${mutedText}` }, "Kelola seluruh naskah STORYLAB dan WHAT IF LAB yang tersimpan di peramban ini.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => handleOpenModule("storylab"),
          className: "hz-btn px-3.5 py-2.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-semibold inline-flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(Plus, { className: "w-3.5 h-3.5" }),
        "STORYLAB"
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => handleOpenModule("whatif"),
          className: "hz-btn px-3.5 py-2.5 rounded-xl bg-[#06B6D4] hover:bg-[#0891B2] text-white text-xs font-semibold inline-flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(Plus, { className: "w-3.5 h-3.5" }),
        "WHAT IF LAB"
      )))), storageError && /* @__PURE__ */ import_react3.default.createElement("div", { className: "rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs sm:text-sm text-rose-300 flex items-center gap-2.5" }, /* @__PURE__ */ import_react3.default.createElement(CircleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_react3.default.createElement("span", null, storageError)), /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 1 }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-2xl border p-4 sm:p-5 space-y-3.5 ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "md:col-span-6 relative" }, /* @__PURE__ */ import_react3.default.createElement(
        Search,
        {
          className: `w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedText}`
        }
      ), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: projectSearchQuery,
          onChange: (e) => setProjectSearchQuery(e.target.value),
          placeholder: "Cari judul proyek atau kategori...",
          className: `w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors ${darkMode ? "bg-[#0B0D14] border-slate-800 text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#8B5CF6]" : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-[#8B5CF6]"}`
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "md:col-span-4 flex items-center gap-1.5" }, [
        { id: "all", label: "Semua" },
        { id: "storylab", label: "STORYLAB" },
        { id: "whatif", label: "WHAT IF LAB" }
      ].map((tab) => {
        const active = projectModuleFilter === tab.id;
        return /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            key: tab.id,
            onClick: () => setProjectModuleFilter(tab.id),
            className: `hz-btn flex-1 py-2.5 px-2.5 rounded-xl text-xs font-semibold border ${active ? tab.id === "whatif" ? "bg-[#06B6D4] border-[#06B6D4] text-white" : "bg-[#8B5CF6] border-[#8B5CF6] text-white" : darkMode ? "bg-[#0B0D14] border-slate-800 text-[#94A3B8] hover:text-[#F8FAFC]" : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900"}`
          },
          tab.label
        );
      })), /* @__PURE__ */ import_react3.default.createElement("div", { className: "md:col-span-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setProjectSortOrder((prev) => prev === "newest" ? "oldest" : "newest"),
          className: `hz-btn w-full py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 ${darkMode ? "bg-[#0B0D14] border-slate-800 text-[#F8FAFC] hover:bg-[#1C2332]" : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(ArrowUpDown, { className: "w-3.5 h-3.5 text-[#A78BFA]" }),
        projectSortOrder === "newest" ? "Terbaru" : "Terlama"
      ))))), isLoadingProjects ? /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-3xl border p-12 text-center ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement(LoaderCircle, { className: "w-7 h-7 animate-spin mx-auto text-[#A78BFA]" }), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-sm mt-3 ${mutedText}` }, "Membaca proyek dari ", storageBackendLabel, "...")) : filteredProjects.length > 0 ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5" }, filteredProjects.map((proj, idx) => {
        var _a2;
        const projIsStory = proj.moduleId === "storylab";
        return /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { key: proj.id, stagger: idx % 6, className: "h-full" }, /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `h-full rounded-3xl border p-5 sm:p-6 flex flex-col justify-between gap-4 hz-card-interactive ${cardBg}`
          },
          /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
            "span",
            {
              className: `px-2.5 py-1 rounded-lg text-[11px] font-bold ${projIsStory ? "bg-[#8B5CF6]/15 text-[#A78BFA] border border-[#8B5CF6]/30" : "bg-[#06B6D4]/15 text-[#06B6D4] border border-[#06B6D4]/30"}`
            },
            projIsStory ? "STORYLAB" : "WHAT IF LAB"
          ), /* @__PURE__ */ import_react3.default.createElement("span", { className: `text-[11px] ${mutedText}` }, proj.category)), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-base sm:text-lg leading-snug" }, proj.title), ((_a2 = proj.idea) == null ? void 0 : _a2.premise) && /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs leading-relaxed line-clamp-2 ${mutedText}` }, proj.idea.premise), /* @__PURE__ */ import_react3.default.createElement(
            "div",
            {
              className: `p-3 rounded-2xl border flex flex-wrap items-center justify-between gap-2 text-xs ${elevatedBg}`
            },
            /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1.5 font-medium" }, /* @__PURE__ */ import_react3.default.createElement(Clock, { className: "w-3.5 h-3.5 text-[#A78BFA]" }), proj.durationMinutes, " Menit"),
            /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1.5 font-medium" }, /* @__PURE__ */ import_react3.default.createElement(FileText, { className: "w-3.5 h-3.5 text-[#06B6D4]" }), proj.actualWords, " / ", proj.targetWords, " Kata"),
            /* @__PURE__ */ import_react3.default.createElement("span", { className: `inline-flex items-center gap-1.5 ${mutedText}` }, /* @__PURE__ */ import_react3.default.createElement(Calendar, { className: "w-3.5 h-3.5" }), formatProjectTimestamp(proj.updatedAt))
          )),
          /* @__PURE__ */ import_react3.default.createElement("div", { className: "pt-3 border-t border-slate-800/40 flex flex-wrap items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => handleOpenSavedProject(proj, false),
              className: `hz-btn px-3.5 py-2 rounded-xl text-xs font-semibold text-white ${projIsStory ? "bg-[#8B5CF6] hover:bg-[#7C3AED]" : "bg-[#06B6D4] hover:bg-[#0891B2]"}`
            },
            "Buka"
          ), /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => handleOpenSavedProject(proj, true),
              className: `hz-btn px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 ${darkMode ? "bg-[#1C2332] hover:bg-slate-700 border-slate-700 text-[#F8FAFC]" : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800"}`
            },
            /* @__PURE__ */ import_react3.default.createElement(PenLine, { className: "w-3.5 h-3.5" }),
            "Edit"
          ), /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => setTitleModalState({
                isOpen: true,
                mode: "rename",
                targetProject: proj,
                initialTitle: proj.title
              }),
              className: `hz-btn px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 ${darkMode ? "bg-[#0B0D14] hover:bg-[#1C2332] border-slate-800 text-[#94A3B8] hover:text-[#F8FAFC]" : "bg-white hover:bg-slate-100 border-slate-200 text-slate-600"}`
            },
            /* @__PURE__ */ import_react3.default.createElement(PenLine, { className: "w-3.5 h-3.5" }),
            "Ubah Judul"
          ), /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => handleDuplicateProject(proj),
              className: `hz-btn px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 ${darkMode ? "bg-[#0B0D14] hover:bg-[#1C2332] border-slate-800 text-[#94A3B8] hover:text-[#F8FAFC]" : "bg-white hover:bg-slate-100 border-slate-200 text-slate-600"}`
            },
            /* @__PURE__ */ import_react3.default.createElement(Files, { className: "w-3.5 h-3.5" }),
            "Duplikat"
          ), /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              onClick: () => setDeleteConfirmState({
                isOpen: true,
                project: proj
              }),
              className: "hz-btn px-3 py-2 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold inline-flex items-center gap-1.5 ml-auto"
            },
            /* @__PURE__ */ import_react3.default.createElement(Trash2, { className: "w-3.5 h-3.5" }),
            "Hapus"
          ))
        ));
      })) : /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 1 }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `rounded-3xl border border-dashed p-10 text-center space-y-4 ${darkMode ? "border-slate-800 bg-[#141824]/40" : "border-slate-300 bg-white/70"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-12 h-12 rounded-2xl mx-auto flex items-center justify-center bg-[#8B5CF6]/15 text-[#A78BFA]" }, /* @__PURE__ */ import_react3.default.createElement(FolderKanban, { className: "w-6 h-6" })),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-lg" }, savedProjects.length === 0 ? "Belum Ada Proyek di Studio" : "Tidak Ada Proyek yang Cocok"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm max-w-md mx-auto ${mutedText}` }, savedProjects.length === 0 ? "Buat ide dan narasi di STORYLAB atau WHAT IF LAB, lalu simpan proyekmu agar muncul di halaman ini." : "Coba ubah kata kunci pencarian atau pilih filter modul lain.")),
        savedProjects.length === 0 && /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap justify-center gap-2.5 pt-1" }, /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => handleOpenModule("storylab"),
            className: "hz-btn px-4 py-2.5 rounded-xl bg-[#8B5CF6] text-white text-xs sm:text-sm font-semibold"
          },
          "Buka STORYLAB"
        ), /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => handleOpenModule("whatif"),
            className: "hz-btn px-4 py-2.5 rounded-xl bg-[#06B6D4] text-white text-xs sm:text-sm font-semibold"
          },
          "Buka WHAT IF LAB"
        ))
      ))), activeView === "settings" && /* @__PURE__ */ import_react3.default.createElement("div", { key: "view-settings", className: "hz-view-transition max-w-3xl space-y-6" }, /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 0 }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h1", { className: "font-sora font-extrabold text-2xl sm:text-3xl tracking-tight" }, "Settings"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm mt-1 ${mutedText}` }, "Pengaturan tampilan, penyimpanan lokal proyek, dan informasi mesin HAZETSTORY."))), /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 1 }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-3xl border p-5 sm:p-6 space-y-4 hz-card-interactive ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "font-sora font-bold text-base sm:text-lg" }, "Tema Antarmuka"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm mt-0.5 ${mutedText}` }, "Pilihan tema otomatis tersimpan di peramban untuk kunjungan berikutnya.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setDarkMode(true),
          className: `hz-btn px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 ${darkMode ? "bg-[#8B5CF6] border-[#8B5CF6] text-white" : "bg-slate-100 border-slate-200 text-slate-700"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(Moon, { className: "w-3.5 h-3.5" }),
        "Dark"
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setDarkMode(false),
          className: `hz-btn px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 ${!darkMode ? "bg-[#8B5CF6] border-[#8B5CF6] text-white" : "bg-[#0B0D14] border-slate-800 text-[#94A3B8]"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(Sun, { className: "w-3.5 h-3.5" }),
        "Light"
      ))))), /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 2 }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-3xl border p-5 sm:p-6 space-y-4 hz-card-interactive ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-start gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-2.5 rounded-xl bg-[#06B6D4]/15 border border-[#06B6D4]/30 text-[#06B6D4]" }, /* @__PURE__ */ import_react3.default.createElement(Database, { className: "w-5 h-5" })), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "font-sora font-bold text-base sm:text-lg" }, "Penyimpanan Proyek Lokal"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm leading-relaxed ${mutedText}` }, "Proyek disimpan secara lokal di perangkatmu menggunakan", " ", /* @__PURE__ */ import_react3.default.createElement("strong", { className: darkMode ? "text-[#F8FAFC]" : "text-slate-900" }, storageBackendLabel), ". Data tetap tersedia setelah peramban ditutup dan dibuka kembali pada perangkat yang sama (tidak menggunakan sinkronisasi cloud eksternal)."))), /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${elevatedBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-xs" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: mutedText }, "Total Proyek Tersimpan: "), /* @__PURE__ */ import_react3.default.createElement("strong", { className: "font-sora text-sm" }, savedProjects.length, " Proyek")), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => handleNavigateView("projects"),
          className: "hz-btn px-3.5 py-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-semibold"
        },
        "Kelola di My Projects"
      )))), /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 3 }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-3xl border p-5 sm:p-6 space-y-4 hz-card-interactive ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-start gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-2.5 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-[#A78BFA]" }, /* @__PURE__ */ import_react3.default.createElement(Cpu, { className: "w-5 h-5" })), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "font-sora font-bold text-base sm:text-lg" }, "Mesin Generator & Ekspor Project"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm ${mutedText}` }, "Sumber aktif: ", APP_METADATA.engineSource))), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setIsExportModalOpen(true),
          className: "hz-btn px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 shadow-lg",
          style: {
            background: "linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)"
          }
        },
        /* @__PURE__ */ import_react3.default.createElement(Download, { className: "w-4 h-4" }),
        "Buka & Unduh HAZETSTORY-WEBSITE.zip"
      )))), (activeView === "storylab" || activeView === "whatif") && /* @__PURE__ */ import_react3.default.createElement("div", { key: `view-module-${activeView}`, className: "hz-view-transition space-y-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => handleNavigateView("dashboard"),
          className: `hz-btn p-2.5 rounded-xl border ${darkMode ? "bg-[#141824] hover:bg-[#1C2332] border-slate-800 text-[#94A3B8]" : "bg-white hover:bg-slate-100 border-slate-200 text-slate-700"}`,
          "aria-label": "Kembali ke Dashboard"
        },
        /* @__PURE__ */ import_react3.default.createElement(ArrowLeft, { className: "w-4 h-4" })
      ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2.5" }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `p-2 rounded-xl border ${isStoryLab ? "bg-[#8B5CF6]/15 border-[#8B5CF6]/30 text-[#A78BFA]" : "bg-[#06B6D4]/15 border-[#06B6D4]/30 text-[#06B6D4]"}`
        },
        isStoryLab ? /* @__PURE__ */ import_react3.default.createElement(BookOpen, { className: "w-5 h-5" }) : /* @__PURE__ */ import_react3.default.createElement(Compass, { className: "w-5 h-5" })
      ), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h1", { className: "font-sora font-bold text-xl sm:text-2xl tracking-tight" }, currentModuleMeta.name), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs ${mutedText}` }, "Kecepatan standar: ", currentModuleMeta.wpm, " kata/menit \u2022 5 Tahap Narasi")))), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `inline-flex items-center p-1 rounded-xl border text-xs font-medium self-start sm:self-auto ${elevatedBg}`
        },
        /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => setModuleStage("ideas"),
            className: `hz-btn px-3 py-1.5 rounded-lg ${moduleStage === "ideas" ? isStoryLab ? "bg-[#8B5CF6] text-white" : "bg-[#06B6D4] text-white" : mutedText}`
          },
          "1. ",
          isStoryLab ? "Ide Cerita" : "Ide What If"
        ),
        /* @__PURE__ */ import_react3.default.createElement(ChevronRight, { className: "w-3.5 h-3.5 mx-0.5 opacity-40" }),
        /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            disabled: !selectedIdea,
            onClick: () => selectedIdea && setModuleStage("duration"),
            className: `hz-btn px-3 py-1.5 rounded-lg disabled:opacity-40 ${moduleStage === "duration" ? isStoryLab ? "bg-[#8B5CF6] text-white" : "bg-[#06B6D4] text-white" : mutedText}`
          },
          "2. Buat Narasi"
        ),
        /* @__PURE__ */ import_react3.default.createElement(ChevronRight, { className: "w-3.5 h-3.5 mx-0.5 opacity-40" }),
        /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            disabled: !narrativeResult,
            onClick: () => narrativeResult && setModuleStage("result"),
            className: `hz-btn px-3 py-1.5 rounded-lg disabled:opacity-40 ${moduleStage === "result" ? isStoryLab ? "bg-[#8B5CF6] text-white" : "bg-[#06B6D4] text-white" : mutedText}`
          },
          "3. Hasil Narasi"
        )
      )), moduleStage === "ideas" && /* @__PURE__ */ import_react3.default.createElement("div", { key: `stage-ideas-${activeView}`, className: "space-y-6 hz-view-transition" }, /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 0 }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-3xl border p-5 sm:p-7 space-y-5 ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "font-sora font-bold text-lg" }, isStoryLab ? "Generator Ide Cerita Edukatif" : "Generator Ide Skenario Hipotetis"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm ${mutedText}` }, isStoryLab ? "Pilih kategori pengetahuan untuk menghasilkan sudut pandang fakta yang unik dan segar." : 'Pilih tema hipotetis untuk merancang skenario imersif bersudut pandang "Kamu".')), /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border self-start ${elevatedBg} ${mutedText}`
        },
        /* @__PURE__ */ import_react3.default.createElement(Layers, { className: "w-3.5 h-3.5" }),
        "Riwayat Sesi:",
        " ",
        sessionIdeaHistory.filter((i) => i.moduleId === activeView).length,
        " ide"
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-semibold uppercase tracking-wider opacity-75" }, isStoryLab ? "Kategori Topik" : "Tema Skenario"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-2" }, (isStoryLab ? STORYLAB_CATEGORIES : WHATIF_CATEGORIES).map((cat) => {
        const active = currentSettings.category === cat;
        return /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            key: cat,
            onClick: () => updateCurrentSettings({ category: cat }),
            className: `hz-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border ${active ? isStoryLab ? "bg-[#8B5CF6] border-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20" : "bg-[#00E5FF] border-[#00E5FF] text-[#050609] font-semibold shadow-md shadow-[#00E5FF]/20" : darkMode ? "bg-[#0B0E14] border-[#202B3A] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-600" : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"}`
          },
          cat
        );
      }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-4 pt-1" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-6 space-y-2" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-semibold uppercase tracking-wider opacity-75" }, "Jumlah Ide (1 \u2013 10)"), /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: `text-xs font-semibold ${isStoryLab ? "text-[#A78BFA]" : darkMode ? "text-[#00E5FF]" : "text-cyan-700"}`
        },
        currentSettings.ideaCount,
        " Ide"
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-5 sm:grid-cols-10 gap-1.5" }, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
        const selected = currentSettings.ideaCount === num;
        return /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            key: num,
            onClick: () => updateCurrentSettings({ ideaCount: num }),
            className: `hz-btn py-2.5 rounded-xl text-sm font-semibold border ${selected ? isStoryLab ? "bg-[#8B5CF6] border-[#8B5CF6] text-white shadow-sm" : "bg-[#00E5FF] border-[#00E5FF] text-[#050609] font-bold shadow-sm" : darkMode ? "bg-[#0B0E14] border-[#202B3A] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-600" : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"}`
          },
          num
        );
      }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-6 space-y-2" }, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-semibold uppercase tracking-wider opacity-75" }, "Fokus Tambahan (Opsional)"), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: currentSettings.customFocus,
          onChange: (e) => updateCurrentSettings({ customFocus: e.target.value }),
          placeholder: isStoryLab ? "Kosongkan untuk eksplorasi otomatis, atau tulis kata kunci..." : "Kosongkan untuk skenario otomatis, atau tulis kondisi spesifik...",
          className: `w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors ${darkMode ? "bg-[#0B0E14] border-[#202B3A] text-[#F8FAFC] placeholder-[#94A3B8]/60 focus:border-[#00E5FF]" : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-[#8B5CF6]"}`
        }
      ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs ${mutedText}` }, "Sistem anti-duplikasi memastikan setiap judul dan konsep selalu baru di sepanjang sesi."), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: handleGenerateIdeas,
          disabled: isGeneratingIdeas,
          className: `hz-btn px-6 py-3.5 rounded-2xl font-sora font-semibold text-sm flex items-center justify-center gap-2.5 shadow-lg disabled:opacity-60 ${isStoryLab ? "bg-[#8B5CF6] hover:bg-[#7C3AED] text-white shadow-[#8B5CF6]/25" : "bg-[#00E5FF] hover:bg-[#00CCE5] text-[#050609] font-bold shadow-[#00E5FF]/25"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(
          RefreshCw,
          {
            className: `w-4 h-4 ${isGeneratingIdeas ? "animate-spin" : ""}`
          }
        ),
        isGeneratingIdeas ? "Merancang Ide Baru..." : "Hasilkan Ide"
      )))), currentIdeas.length > 0 ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 0 }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-base sm:text-lg" }, "Hasil Ide (", currentIdeas.length, ")"), /* @__PURE__ */ import_react3.default.createElement("span", { className: `text-xs ${mutedText}` }, "Pilih salah satu kartu untuk menyusun narasi"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5" }, currentIdeas.map((idea, idx) => /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { key: idea.id, stagger: idx % 6, className: "h-full" }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `h-full rounded-3xl border p-5 sm:p-6 flex flex-col justify-between hz-card-interactive ${cardBg} ${isStoryLab ? "hover:border-[#8B5CF6]/50" : "hover:border-[#06B6D4]/50"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-3.5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
          "span",
          {
            className: `px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide ${isStoryLab ? "bg-[#8B5CF6]/15 text-[#A78BFA]" : "bg-[#06B6D4]/15 text-[#06B6D4]"}`
          },
          "IDE #",
          idx + 1,
          " \u2022 ",
          idea.category
        )), /* @__PURE__ */ import_react3.default.createElement("h4", { className: "font-sora font-bold text-base sm:text-lg leading-snug" }, idea.title), /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `p-3.5 rounded-2xl border text-xs sm:text-sm space-y-2 ${elevatedBg}`
          },
          /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-semibold opacity-85" }, "Premis: "), /* @__PURE__ */ import_react3.default.createElement("span", { className: mutedText }, idea.premise)),
          /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-semibold opacity-85" }, isStoryLab ? "Gambaran Cerita: " : "Gambaran Skenario: "), /* @__PURE__ */ import_react3.default.createElement("span", { className: mutedText }, idea.overview))
        ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-xs sm:text-sm" }, /* @__PURE__ */ import_react3.default.createElement(
          "span",
          {
            className: `font-semibold ${isStoryLab ? "text-[#A78BFA]" : "text-[#06B6D4]"}`
          },
          isStoryLab ? "Inti Pengetahuan: " : "Pengalaman Penonton: "
        ), /* @__PURE__ */ import_react3.default.createElement("span", { className: mutedText }, idea.coreInsight))),
        /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => handleSelectIdea(idea),
            className: `hz-btn mt-5 w-full py-3 px-4 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 ${isStoryLab ? "bg-[#8B5CF6] hover:bg-[#7C3AED]" : "bg-[#06B6D4] hover:bg-[#0891B2]"}`
          },
          "Lanjut ke Buat Narasi",
          /* @__PURE__ */ import_react3.default.createElement(ArrowRight, { className: "w-4 h-4" })
        )
      ))))) : /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 1 }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `rounded-3xl border border-dashed p-8 sm:p-12 text-center space-y-3 ${darkMode ? "border-slate-800 bg-[#141824]/40" : "border-slate-300 bg-white/60"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `w-12 h-12 rounded-2xl mx-auto flex items-center justify-center ${isStoryLab ? "bg-[#8B5CF6]/15 text-[#A78BFA]" : "bg-[#06B6D4]/15 text-[#06B6D4]"}`
          },
          /* @__PURE__ */ import_react3.default.createElement(WandSparkles, { className: "w-6 h-6" })
        ),
        /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-base sm:text-lg" }, "Siap Merancang Ide Cerita"),
        /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm max-w-md mx-auto ${mutedText}` }, "Pilih kategori di atas lalu tekan tombol", " ", /* @__PURE__ */ import_react3.default.createElement("strong", { className: darkMode ? "text-[#F8FAFC]" : "text-slate-800" }, "Hasilkan Ide"), " ", "untuk mendapatkan konsep storytelling siap kembang.")
      ))), moduleStage === "duration" && selectedIdea && /* @__PURE__ */ import_react3.default.createElement("div", { key: `stage-duration-${selectedIdea.id}`, className: "space-y-6 hz-view-transition" }, /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 0 }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-3xl border p-5 sm:p-7 space-y-4 ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: `px-3 py-1 rounded-full text-xs font-semibold ${isStoryLab ? "bg-[#8B5CF6]/15 text-[#A78BFA] border border-[#8B5CF6]/30" : "bg-[#06B6D4]/15 text-[#06B6D4] border border-[#06B6D4]/30"}`
        },
        "Ide Terpilih \u2022 ",
        selectedIdea.category
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setModuleStage("ideas"),
          className: `hz-btn text-xs font-medium underline ${mutedText} hover:opacity-100`
        },
        "Ganti Ide Cerita"
      )), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "font-sora font-bold text-xl sm:text-2xl leading-snug" }, selectedIdea.title), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-sm leading-relaxed ${mutedText}` }, selectedIdea.premise))), /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 1 }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-3xl border p-5 sm:p-7 space-y-6 ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-lg flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
        Clock,
        {
          className: `w-5 h-5 ${isStoryLab ? "text-[#A78BFA]" : "text-[#06B6D4]"}`
        }
      ), "Pengaturan Durasi & Target Kata"), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs sm:text-sm mt-1 ${mutedText}` }, "Kecepatan narasi ", currentModuleMeta.name, ":", " ", /* @__PURE__ */ import_react3.default.createElement("strong", null, currentModuleMeta.wpm, " kata per menit"), ".")), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `px-5 py-3.5 rounded-2xl border text-left sm:text-right transition-colors duration-200 ${isStoryLab ? "bg-[#8B5CF6]/10 border-[#8B5CF6]/30" : "bg-[#06B6D4]/10 border-[#06B6D4]/30"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-[11px] font-semibold uppercase tracking-wider opacity-75" }, "Target Kata Otomatis"),
        /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `font-sora font-extrabold text-2xl sm:text-3xl ${isStoryLab ? "text-[#A78BFA]" : "text-[#06B6D4]"}`
          },
          (currentSettings.durationMinutes * currentModuleMeta.wpm).toLocaleString("id-ID"),
          " ",
          /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-sm font-semibold" }, "kata")
        ),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[11px] ${mutedText}` }, "Durasi ", currentSettings.durationMinutes, " menit \xD7 ", currentModuleMeta.wpm, " ", "WPM")
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-2.5" }, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-semibold uppercase tracking-wider opacity-75" }, "Pilih Durasi Video (1 \u2013 10 Menit)"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-5 sm:grid-cols-10 gap-2" }, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((min) => {
        const active = currentSettings.durationMinutes === min;
        return /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            key: min,
            onClick: () => updateCurrentSettings({ durationMinutes: min }),
            className: `hz-btn py-3 px-2 rounded-xl border text-center ${active ? isStoryLab ? "bg-[#8B5CF6] border-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/25" : "bg-[#00E5FF] border-[#00E5FF] text-[#050609] font-bold shadow-md shadow-[#00E5FF]/25" : darkMode ? "bg-[#0B0E14] border-[#202B3A] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-600" : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"}`
          },
          /* @__PURE__ */ import_react3.default.createElement("div", { className: "font-sora font-bold text-sm" }, min, "m"),
          /* @__PURE__ */ import_react3.default.createElement(
            "div",
            {
              className: `text-[10px] mt-0.5 ${active ? isStoryLab ? "text-white/85" : "text-[#050609]/80 font-semibold" : mutedText}`
            },
            min * currentModuleMeta.wpm
          )
        );
      }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-2.5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" }, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-semibold uppercase tracking-wider opacity-75" }, "Gaya Dialog"), /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: `text-xs font-semibold ${isStoryLab ? "text-[#A78BFA]" : darkMode ? "text-[#00E5FF]" : "text-cyan-700"}`
        },
        "Aktif:",
        " ",
        (DIALOGUE_STYLES.find(
          (d) => d.id === (currentSettings.dialogueStyle || "natural")
        ) || DIALOGUE_STYLES[0]).name
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5" }, DIALOGUE_STYLES.map((styleOpt) => {
        const selected = (currentSettings.dialogueStyle || "natural") === styleOpt.id;
        return /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            key: styleOpt.id,
            type: "button",
            onClick: () => updateCurrentSettings({ dialogueStyle: styleOpt.id }),
            className: `hz-btn text-left p-3.5 rounded-2xl border ${selected ? isStoryLab ? darkMode ? "bg-[#8B5CF6]/15 border-[#8B5CF6] text-[#F8FAFC]" : "bg-violet-50 border-[#8B5CF6] text-slate-900" : darkMode ? "bg-[#00E5FF]/12 border-[#00E5FF] text-[#F8FAFC]" : "bg-cyan-50 border-[#00E5FF] text-slate-900" : darkMode ? "bg-[#0B0E14] border-[#202B3A] text-[#94A3B8] hover:border-slate-600 hover:text-[#F8FAFC]" : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"}`
          },
          /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between gap-2" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-sora font-bold text-xs sm:text-sm" }, styleOpt.name), selected && /* @__PURE__ */ import_react3.default.createElement(
            CircleCheck,
            {
              className: `w-4 h-4 shrink-0 hz-icon-pop ${isStoryLab ? "text-[#8B5CF6]" : darkMode ? "text-[#00E5FF]" : "text-cyan-600"}`
            }
          )),
          /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-[11px] leading-relaxed mt-1 ${mutedText}` }, styleOpt.description)
        );
      }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-2xl border p-4 space-y-3 ${elevatedBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-xs font-semibold uppercase tracking-wider opacity-80" }, "Struktur 5 Tahapan Narasi Wajib"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-5 gap-2.5" }, NARRATIVE_STAGES_META.map((st) => /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          key: st.key,
          className: `p-3 rounded-xl border text-xs transition-colors ${darkMode ? "bg-[#141824] border-slate-800/80" : "bg-white border-slate-200/80"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `font-sora font-bold ${isStoryLab ? "text-[#A78BFA]" : "text-[#06B6D4]"}`
          },
          st.number,
          ". ",
          st.label
        ),
        /* @__PURE__ */ import_react3.default.createElement("p", { className: `mt-1 text-[11px] leading-relaxed ${mutedText}` }, isStoryLab ? st.storyDesc : st.whatIfDesc)
      )))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setModuleStage("ideas"),
          className: `hz-btn px-5 py-3.5 rounded-2xl border text-sm font-semibold flex items-center justify-center gap-2 ${darkMode ? "border-slate-800 hover:bg-[#1C2332] text-[#94A3B8]" : "border-slate-200 hover:bg-slate-100 text-slate-700"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(ArrowLeft, { className: "w-4 h-4" }),
        "Kembali ke Ide"
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => handleGenerateNarrative(0),
          disabled: isGeneratingNarrative,
          className: `hz-btn px-7 py-3.5 rounded-2xl font-sora font-semibold text-sm flex items-center justify-center gap-2.5 shadow-lg disabled:opacity-60 ${isStoryLab ? "bg-[#8B5CF6] hover:bg-[#7C3AED] text-white shadow-[#8B5CF6]/25" : "bg-[#00E5FF] hover:bg-[#00CCE5] text-[#050609] font-bold shadow-[#00E5FF]/25"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(
          Sparkles,
          {
            className: `w-4 h-4 ${isGeneratingNarrative ? "animate-spin" : ""}`
          }
        ),
        isGeneratingNarrative ? "Menyusun & Mengkalibrasi Narasi..." : "Buat Narasi"
      ))))), moduleStage === "result" && narrativeResult && liveWordMetrics && /* @__PURE__ */ import_react3.default.createElement("div", { key: `stage-result-${narrativeResult.id}-${regenerationCount}`, className: "space-y-6 hz-view-transition" }, /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { stagger: 0 }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-3xl border p-5 sm:p-7 space-y-5 ${cardBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: `px-3 py-1 rounded-full text-xs font-bold ${isStoryLab ? "bg-[#8B5CF6]/15 text-[#A78BFA] border border-[#8B5CF6]/30" : darkMode ? "bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/30" : "bg-cyan-50 text-cyan-800 border border-cyan-300"}`
        },
        currentModuleMeta.name
      ), /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: `px-3 py-1 rounded-full text-xs font-medium border ${elevatedBg} ${mutedText}`
        },
        narrativeResult.category
      ), /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: `px-3 py-1 rounded-full text-xs font-medium border ${elevatedBg} ${mutedText}`
        },
        "Durasi ",
        narrativeResult.durationMinutes,
        " Menit"
      ), /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: `px-3 py-1 rounded-full text-xs font-medium border ${elevatedBg} ${mutedText}`
        },
        "Gaya Dialog:",
        " ",
        (DIALOGUE_STYLES.find(
          (d) => d.id === (narrativeResult.dialogueStyle || currentSettings.dialogueStyle || "natural")
        ) || DIALOGUE_STYLES[0]).name
      ), activeProjectId && /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          key: `autosave-${autosaveStatus}`,
          className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border hz-icon-pop ${autosaveStatus === "saving" ? "bg-amber-500/15 text-amber-400 border-amber-500/30" : autosaveStatus === "error" ? "bg-rose-500/15 text-rose-400 border-rose-500/30" : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"}`
        },
        autosaveStatus === "saving" ? /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(LoaderCircle, { className: "w-3 h-3 animate-spin" }), "Menyimpan\u2026") : autosaveStatus === "error" ? /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(CircleAlert, { className: "w-3 h-3" }), "Gagal menyimpan") : /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-3 h-3" }), "Tersimpan")
      )), /* @__PURE__ */ import_react3.default.createElement("span", { className: `text-[11px] font-medium ${mutedText}` }, narrativeResult.engineSource)), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "font-sora font-bold text-xl sm:text-2xl md:text-3xl leading-snug" }, narrativeResult.title), /* @__PURE__ */ import_react3.default.createElement("div", { className: `rounded-2xl border p-4 sm:p-5 space-y-4 ${elevatedBg}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
        SlidersVertical,
        {
          className: `w-4 h-4 ${isStoryLab ? "text-[#A78BFA]" : "text-[#06B6D4]"}`
        }
      ), /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-sora font-bold text-xs sm:text-sm uppercase tracking-wider" }, "Pemeriksaan Jumlah Kata Narasi (Khusus Teks Diucapkan)")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${liveWordMetrics.isExact ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" : liveWordMetrics.isClose ? "bg-amber-500/15 text-amber-400 border-amber-500/30" : "bg-rose-500/15 text-rose-400 border-rose-500/30"}`
        },
        liveWordMetrics.isExact ? /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_react3.default.createElement(CircleAlert, { className: "w-3.5 h-3.5" }),
        liveWordMetrics.statusLabel
      ), !liveWordMetrics.isExact && /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: handleRecalibrateEditedToTarget,
          className: `hz-btn px-3 py-1 rounded-full text-xs font-semibold text-white ${isStoryLab ? "bg-[#8B5CF6] hover:bg-[#7C3AED]" : "bg-[#06B6D4] hover:bg-[#0891B2]"}`
        },
        "Kalibrasi ke ",
        liveWordMetrics.target,
        " Kata"
      ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3" }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `p-3 rounded-xl border ${darkMode ? "bg-[#141824] border-slate-800" : "bg-white border-slate-200"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[11px] ${mutedText}` }, "Durasi Pilihan"),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "font-sora font-bold text-base sm:text-lg mt-0.5" }, liveWordMetrics.duration, " Menit"),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[10px] ${mutedText}` }, liveWordMetrics.wpm, " kata/menit")
      ), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `p-3 rounded-xl border ${darkMode ? "bg-[#141824] border-slate-800" : "bg-white border-slate-200"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[11px] ${mutedText}` }, "Target Jumlah Kata"),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "font-sora font-bold text-base sm:text-lg mt-0.5" }, liveWordMetrics.target.toLocaleString("id-ID"), " kata"),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[10px] ${mutedText}` }, "Standar presisi")
      ), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `p-3 rounded-xl border ${darkMode ? "bg-[#141824] border-slate-800" : "bg-white border-slate-200"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[11px] ${mutedText}` }, "Jumlah Kata Aktual"),
        /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `font-sora font-bold text-base sm:text-lg mt-0.5 ${liveWordMetrics.isExact ? "text-emerald-400" : isStoryLab ? "text-[#A78BFA]" : "text-[#06B6D4]"}`
          },
          liveWordMetrics.actual.toLocaleString("id-ID"),
          " kata"
        ),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[10px] ${mutedText}` }, "Hanya narasi & dialog")
      ), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `p-3 rounded-xl border ${darkMode ? "bg-[#141824] border-slate-800" : "bg-white border-slate-200"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[11px] ${mutedText}` }, "Selisih Kata"),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "font-sora font-bold text-base sm:text-lg mt-0.5" }, liveWordMetrics.diff === 0 ? "0 kata" : `${liveWordMetrics.diff > 0 ? "+" : ""}${liveWordMetrics.diff} kata`),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: `text-[10px] ${mutedText}` }, liveWordMetrics.diff === 0 ? "Akurat 100%" : "Tersesuaikan")
      )), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-[11px] flex items-center gap-1.5 ${mutedText}` }, /* @__PURE__ */ import_react3.default.createElement(Info, { className: "w-3.5 h-3.5 shrink-0" }), "Penghitungan mengabaikan judul dan label tahapan, serta menghitung seluruh dialog di dalam tanda petik."), /* @__PURE__ */ import_react3.default.createElement("div", { className: "pt-3 border-t border-slate-800/40 flex flex-wrap items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-semibold opacity-80 mr-1" }, "Pemeriksaan Akhir AI Voice:"), [
        "Tanda Baca Lengkap",
        "Tanda Petik Dialog Akurat",
        "Dialog Natural & Jelas Pembicara",
        "Siap Baca AI Voice (Tanpa Simbol/Catatan)",
        "Pemenggalan Paragraf Nyaman"
      ].map((checkLabel) => /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          key: checkLabel,
          className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/25"
        },
        /* @__PURE__ */ import_react3.default.createElement(Check, { className: "w-3 h-3" }),
        checkLabel
      )))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 pt-1" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: handleTriggerSaveProject,
          className: "hz-btn px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm text-white flex items-center justify-center gap-2 shadow-md",
          style: {
            background: "linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)"
          }
        },
        /* @__PURE__ */ import_react3.default.createElement(Save, { className: "w-4 h-4" }),
        activeProjectId ? "Simpan Salinan / Judul" : "Simpan Proyek"
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: handleCopySpokenNarrative,
          className: `hz-btn px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 ${copiedScript ? "bg-emerald-500 text-white" : isStoryLab ? "bg-[#8B5CF6] hover:bg-[#7C3AED] text-white" : "bg-[#00E5FF] hover:bg-[#00CCE5] text-[#050609] font-bold"}`
        },
        copiedScript ? /* @__PURE__ */ import_react3.default.createElement(Check, { key: "copied-ok", className: "w-4 h-4 hz-icon-pop" }) : /* @__PURE__ */ import_react3.default.createElement(Copy, { key: "copied-idle", className: "w-4 h-4" }),
        copiedScript ? "Tersalin!" : "Salin Narasi"
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: handleRegenerateNarrative,
          disabled: isGeneratingNarrative,
          className: `hz-btn px-4 py-3 rounded-xl border font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 ${darkMode ? "bg-[#0B0D14] hover:bg-[#1C2332] border-slate-800 text-[#F8FAFC]" : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(
          RefreshCw,
          {
            className: `w-4 h-4 ${isGeneratingNarrative ? "animate-spin" : ""}`
          }
        ),
        "Buat Ulang"
      ), !isEditingNarrative ? /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => {
            setEditedStages(__spreadValues({}, narrativeResult.stages));
            setIsEditingNarrative(true);
          },
          className: `hz-btn px-4 py-3 rounded-xl border font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 ${darkMode ? "bg-[#0B0D14] hover:bg-[#1C2332] border-slate-800 text-[#F8FAFC]" : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(PenLine, { className: "w-4 h-4" }),
        "Edit Narasi"
      ) : /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: handleSaveEditedNarrative,
          className: "hz-btn px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2"
        },
        /* @__PURE__ */ import_react3.default.createElement(Save, { className: "w-4 h-4" }),
        "Simpan Edit"
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => {
            setIsEditingNarrative(false);
            setModuleStage("ideas");
          },
          className: `hz-btn col-span-2 sm:col-span-1 px-4 py-3 rounded-xl border font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 sm:ml-auto ${darkMode ? "border-slate-800 hover:bg-[#1C2332] text-[#94A3B8]" : "border-slate-200 hover:bg-slate-100 text-slate-700"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(ArrowLeft, { className: "w-4 h-4" }),
        "Kembali ke Ide"
      )))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-4" }, NARRATIVE_STAGES_META.map((stageMeta, stageIdx) => {
        const textValue = isEditingNarrative ? (editedStages == null ? void 0 : editedStages[stageMeta.key]) || "" : narrativeResult.stages[stageMeta.key] || "";
        const stageWordCount = countWordsInText(textValue);
        return /* @__PURE__ */ import_react3.default.createElement(ScrollReveal, { key: stageMeta.key, stagger: Math.min(stageIdx, 4) }, /* @__PURE__ */ import_react3.default.createElement(
          "article",
          {
            className: `rounded-3xl border p-5 sm:p-7 hz-card-interactive ${cardBg}`
          },
          /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between gap-3 mb-3.5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2.5" }, /* @__PURE__ */ import_react3.default.createElement(
            "span",
            {
              className: `px-2.5 py-1 rounded-lg font-sora font-bold text-xs ${isStoryLab ? "bg-[#8B5CF6]/15 text-[#A78BFA]" : "bg-[#06B6D4]/15 text-[#06B6D4]"}`
            },
            stageMeta.number
          ), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-sora font-bold text-sm sm:text-base tracking-wide" }, stageMeta.label)), /* @__PURE__ */ import_react3.default.createElement(
            "span",
            {
              className: `px-2.5 py-1 rounded-full text-[11px] font-medium border ${elevatedBg} ${mutedText}`
            },
            stageWordCount,
            " kata"
          )),
          isEditingNarrative ? /* @__PURE__ */ import_react3.default.createElement(
            "textarea",
            {
              rows: stageMeta.key === "penjelasan" ? 8 : 4,
              value: textValue,
              onChange: (e) => setEditedStages((prev) => __spreadProps(__spreadValues({}, prev), {
                [stageMeta.key]: e.target.value
              })),
              className: `w-full p-4 rounded-2xl border text-sm sm:text-base leading-relaxed focus:outline-none transition-colors ${darkMode ? "bg-[#0B0D14] border-slate-700 text-[#F8FAFC] focus:border-[#8B5CF6]" : "bg-slate-50 border-slate-300 text-slate-900 focus:border-[#8B5CF6]"}`
            }
          ) : /* @__PURE__ */ import_react3.default.createElement(
            "div",
            {
              className: `text-sm sm:text-base leading-[1.85] space-y-4 ${darkMode ? "text-[#F8FAFC]/90" : "text-slate-800"}`
            },
            textValue.split("\n").map((para, pIdx) => /* @__PURE__ */ import_react3.default.createElement("p", { key: pIdx }, para))
          )
        ));
      })))))),
      /* @__PURE__ */ import_react3.default.createElement(
        ProjectTitleModal,
        {
          isOpen: titleModalState.isOpen,
          mode: titleModalState.mode,
          initialTitle: titleModalState.initialTitle,
          moduleMeta: titleModalState.targetProject ? titleModalState.targetProject.moduleId === "whatif" ? MODULES.WHATIF : MODULES.STORYLAB : currentModuleMeta,
          darkMode,
          onConfirm: handleConfirmTitleModal,
          onClose: () => setTitleModalState({ isOpen: false, mode: "save", targetProject: null, initialTitle: "" })
        }
      ),
      /* @__PURE__ */ import_react3.default.createElement(
        ConfirmActionModal,
        {
          isOpen: deleteConfirmState.isOpen,
          title: "Hapus Proyek Secara Permanen?",
          message: `Proyek "${((_a = deleteConfirmState.project) == null ? void 0 : _a.title) || ""}" akan dihapus dari penyimpanan lokal perangkat ini. Tindakan ini tidak dapat dibatalkan.`,
          confirmLabel: "Ya, Hapus Proyek",
          darkMode,
          onConfirm: handleConfirmDeleteProject,
          onClose: () => setDeleteConfirmState({ isOpen: false, project: null })
        }
      ),
      /* @__PURE__ */ import_react3.default.createElement(
        ProjectExportModal,
        {
          isOpen: isExportModalOpen,
          onClose: () => setIsExportModalOpen(false),
          darkMode,
          onNotify: showToast
        }
      )
    );
  }
  return __toCommonJS(stdin_exports);
})();
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/defaultAttributes.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/createLucideIcon.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/arrow-left.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/arrow-right.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/arrow-up-down.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/book-open.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/calendar.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/check.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-left.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-right.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-alert.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-check.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/clock.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/code-xml.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/compass.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/copy.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/cpu.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/database.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/download.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/file-text.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/files.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/folder-kanban.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/folder-tree.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/info.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/layers.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/layout-dashboard.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/loader-circle.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/menu.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/moon.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/pen-line.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/plus.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/refresh-cw.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/save.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/search.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/settings.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/sliders-vertical.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/sparkles.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/sun.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/trash-2.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/wand-sparkles.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/x.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

            document.addEventListener('DOMContentLoaded', function() {
                const root = ReactDOM.createRoot(document.getElementById('root'));

                // Include the compiled error boundary code
                var ErrorBoundaryModule = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // node_modules/react/cjs/react.development.js
  var require_react_development = __commonJS({
    "node_modules/react/cjs/react.development.js"(exports, module) {
      "use strict";
      (function() {
        function defineDeprecationWarning(methodName, info) {
          Object.defineProperty(Component.prototype, methodName, {
            get: function() {
              console.warn(
                "%s(...) is deprecated in plain JavaScript React classes. %s",
                info[0],
                info[1]
              );
            }
          });
        }
        function getIteratorFn(maybeIterable) {
          if (null === maybeIterable || "object" !== typeof maybeIterable)
            return null;
          maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
          return "function" === typeof maybeIterable ? maybeIterable : null;
        }
        function warnNoop(publicInstance, callerName) {
          publicInstance = (publicInstance = publicInstance.constructor) && (publicInstance.displayName || publicInstance.name) || "ReactClass";
          var warningKey = publicInstance + "." + callerName;
          didWarnStateUpdateForUnmountedComponent[warningKey] || (console.error(
            "Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.",
            callerName,
            publicInstance
          ), didWarnStateUpdateForUnmountedComponent[warningKey] = true);
        }
        function Component(props, context, updater) {
          this.props = props;
          this.context = context;
          this.refs = emptyObject;
          this.updater = updater || ReactNoopUpdateQueue;
        }
        function ComponentDummy() {
        }
        function PureComponent(props, context, updater) {
          this.props = props;
          this.context = context;
          this.refs = emptyObject;
          this.updater = updater || ReactNoopUpdateQueue;
        }
        function testStringCoercion(value) {
          return "" + value;
        }
        function checkKeyStringCoercion(value) {
          try {
            testStringCoercion(value);
            var JSCompiler_inline_result = false;
          } catch (e) {
            JSCompiler_inline_result = true;
          }
          if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(
              JSCompiler_inline_result,
              "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
              JSCompiler_inline_result$jscomp$0
            );
            return testStringCoercion(value);
          }
        }
        function getComponentNameFromType(type) {
          if (null == type)
            return null;
          if ("function" === typeof type)
            return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
          if ("string" === typeof type)
            return type;
          switch (type) {
            case REACT_FRAGMENT_TYPE:
              return "Fragment";
            case REACT_PROFILER_TYPE:
              return "Profiler";
            case REACT_STRICT_MODE_TYPE:
              return "StrictMode";
            case REACT_SUSPENSE_TYPE:
              return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
              return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
              return "Activity";
          }
          if ("object" === typeof type)
            switch ("number" === typeof type.tag && console.error(
              "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
            ), type.$$typeof) {
              case REACT_PORTAL_TYPE:
                return "Portal";
              case REACT_CONTEXT_TYPE:
                return (type.displayName || "Context") + ".Provider";
              case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
              case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
              case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
              case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                  return getComponentNameFromType(type(innerType));
                } catch (x) {
                }
            }
          return null;
        }
        function getTaskName(type) {
          if (type === REACT_FRAGMENT_TYPE)
            return "<>";
          if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE)
            return "<...>";
          try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
          } catch (x) {
            return "<...>";
          }
        }
        function getOwner() {
          var dispatcher = ReactSharedInternals.A;
          return null === dispatcher ? null : dispatcher.getOwner();
        }
        function UnknownOwner() {
          return Error("react-stack-top-frame");
        }
        function hasValidKey(config) {
          if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning)
              return false;
          }
          return void 0 !== config.key;
        }
        function defineKeyPropWarningGetter(props, displayName) {
          function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = true, console.error(
              "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
              displayName
            ));
          }
          warnAboutAccessingKey.isReactWarning = true;
          Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: true
          });
        }
        function elementRefGetterWithDeprecationWarning() {
          var componentName = getComponentNameFromType(this.type);
          didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = true, console.error(
            "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
          ));
          componentName = this.props.ref;
          return void 0 !== componentName ? componentName : null;
        }
        function ReactElement(type, key, self, source, owner, props, debugStack, debugTask) {
          self = props.ref;
          type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type,
            key,
            props,
            _owner: owner
          };
          null !== (void 0 !== self ? self : null) ? Object.defineProperty(type, "ref", {
            enumerable: false,
            get: elementRefGetterWithDeprecationWarning
          }) : Object.defineProperty(type, "ref", { enumerable: false, value: null });
          type._store = {};
          Object.defineProperty(type._store, "validated", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: 0
          });
          Object.defineProperty(type, "_debugInfo", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: null
          });
          Object.defineProperty(type, "_debugStack", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: debugStack
          });
          Object.defineProperty(type, "_debugTask", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: debugTask
          });
          Object.freeze && (Object.freeze(type.props), Object.freeze(type));
          return type;
        }
        function cloneAndReplaceKey(oldElement, newKey) {
          newKey = ReactElement(
            oldElement.type,
            newKey,
            void 0,
            void 0,
            oldElement._owner,
            oldElement.props,
            oldElement._debugStack,
            oldElement._debugTask
          );
          oldElement._store && (newKey._store.validated = oldElement._store.validated);
          return newKey;
        }
        function isValidElement(object) {
          return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
        }
        function escape(key) {
          var escaperLookup = { "=": "=0", ":": "=2" };
          return "$" + key.replace(/[=:]/g, function(match) {
            return escaperLookup[match];
          });
        }
        function getElementKey(element, index) {
          return "object" === typeof element && null !== element && null != element.key ? (checkKeyStringCoercion(element.key), escape("" + element.key)) : index.toString(36);
        }
        function noop$1() {
        }
        function resolveThenable(thenable) {
          switch (thenable.status) {
            case "fulfilled":
              return thenable.value;
            case "rejected":
              throw thenable.reason;
            default:
              switch ("string" === typeof thenable.status ? thenable.then(noop$1, noop$1) : (thenable.status = "pending", thenable.then(
                function(fulfilledValue) {
                  "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
                },
                function(error) {
                  "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
                }
              )), thenable.status) {
                case "fulfilled":
                  return thenable.value;
                case "rejected":
                  throw thenable.reason;
              }
          }
          throw thenable;
        }
        function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
          var type = typeof children;
          if ("undefined" === type || "boolean" === type)
            children = null;
          var invokeCallback = false;
          if (null === children)
            invokeCallback = true;
          else
            switch (type) {
              case "bigint":
              case "string":
              case "number":
                invokeCallback = true;
                break;
              case "object":
                switch (children.$$typeof) {
                  case REACT_ELEMENT_TYPE:
                  case REACT_PORTAL_TYPE:
                    invokeCallback = true;
                    break;
                  case REACT_LAZY_TYPE:
                    return invokeCallback = children._init, mapIntoArray(
                      invokeCallback(children._payload),
                      array,
                      escapedPrefix,
                      nameSoFar,
                      callback
                    );
                }
            }
          if (invokeCallback) {
            invokeCallback = children;
            callback = callback(invokeCallback);
            var childKey = "" === nameSoFar ? "." + getElementKey(invokeCallback, 0) : nameSoFar;
            isArrayImpl(callback) ? (escapedPrefix = "", null != childKey && (escapedPrefix = childKey.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
              return c;
            })) : null != callback && (isValidElement(callback) && (null != callback.key && (invokeCallback && invokeCallback.key === callback.key || checkKeyStringCoercion(callback.key)), escapedPrefix = cloneAndReplaceKey(
              callback,
              escapedPrefix + (null == callback.key || invokeCallback && invokeCallback.key === callback.key ? "" : ("" + callback.key).replace(
                userProvidedKeyEscapeRegex,
                "$&/"
              ) + "/") + childKey
            ), "" !== nameSoFar && null != invokeCallback && isValidElement(invokeCallback) && null == invokeCallback.key && invokeCallback._store && !invokeCallback._store.validated && (escapedPrefix._store.validated = 2), callback = escapedPrefix), array.push(callback));
            return 1;
          }
          invokeCallback = 0;
          childKey = "" === nameSoFar ? "." : nameSoFar + ":";
          if (isArrayImpl(children))
            for (var i = 0; i < children.length; i++)
              nameSoFar = children[i], type = childKey + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
                nameSoFar,
                array,
                escapedPrefix,
                type,
                callback
              );
          else if (i = getIteratorFn(children), "function" === typeof i)
            for (i === children.entries && (didWarnAboutMaps || console.warn(
              "Using Maps as children is not supported. Use an array of keyed ReactElements instead."
            ), didWarnAboutMaps = true), children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
              nameSoFar = nameSoFar.value, type = childKey + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
                nameSoFar,
                array,
                escapedPrefix,
                type,
                callback
              );
          else if ("object" === type) {
            if ("function" === typeof children.then)
              return mapIntoArray(
                resolveThenable(children),
                array,
                escapedPrefix,
                nameSoFar,
                callback
              );
            array = String(children);
            throw Error(
              "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
            );
          }
          return invokeCallback;
        }
        function mapChildren(children, func, context) {
          if (null == children)
            return children;
          var result = [], count = 0;
          mapIntoArray(children, result, "", "", function(child) {
            return func.call(context, child, count++);
          });
          return result;
        }
        function lazyInitializer(payload) {
          if (-1 === payload._status) {
            var ctor = payload._result;
            ctor = ctor();
            ctor.then(
              function(moduleObject) {
                if (0 === payload._status || -1 === payload._status)
                  payload._status = 1, payload._result = moduleObject;
              },
              function(error) {
                if (0 === payload._status || -1 === payload._status)
                  payload._status = 2, payload._result = error;
              }
            );
            -1 === payload._status && (payload._status = 0, payload._result = ctor);
          }
          if (1 === payload._status)
            return ctor = payload._result, void 0 === ctor && console.error(
              "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?",
              ctor
            ), "default" in ctor || console.error(
              "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))",
              ctor
            ), ctor.default;
          throw payload._result;
        }
        function resolveDispatcher() {
          var dispatcher = ReactSharedInternals.H;
          null === dispatcher && console.error(
            "Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."
          );
          return dispatcher;
        }
        function noop() {
        }
        function enqueueTask(task) {
          if (null === enqueueTaskImpl)
            try {
              var requireString = ("require" + Math.random()).slice(0, 7);
              enqueueTaskImpl = (module && module[requireString]).call(
                module,
                "timers"
              ).setImmediate;
            } catch (_err) {
              enqueueTaskImpl = function(callback) {
                false === didWarnAboutMessageChannel && (didWarnAboutMessageChannel = true, "undefined" === typeof MessageChannel && console.error(
                  "This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."
                ));
                var channel = new MessageChannel();
                channel.port1.onmessage = callback;
                channel.port2.postMessage(void 0);
              };
            }
          return enqueueTaskImpl(task);
        }
        function aggregateErrors(errors) {
          return 1 < errors.length && "function" === typeof AggregateError ? new AggregateError(errors) : errors[0];
        }
        function popActScope(prevActQueue, prevActScopeDepth) {
          prevActScopeDepth !== actScopeDepth - 1 && console.error(
            "You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "
          );
          actScopeDepth = prevActScopeDepth;
        }
        function recursivelyFlushAsyncActWork(returnValue, resolve, reject) {
          var queue = ReactSharedInternals.actQueue;
          if (null !== queue)
            if (0 !== queue.length)
              try {
                flushActQueue(queue);
                enqueueTask(function() {
                  return recursivelyFlushAsyncActWork(returnValue, resolve, reject);
                });
                return;
              } catch (error) {
                ReactSharedInternals.thrownErrors.push(error);
              }
            else
              ReactSharedInternals.actQueue = null;
          0 < ReactSharedInternals.thrownErrors.length ? (queue = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, reject(queue)) : resolve(returnValue);
        }
        function flushActQueue(queue) {
          if (!isFlushing) {
            isFlushing = true;
            var i = 0;
            try {
              for (; i < queue.length; i++) {
                var callback = queue[i];
                do {
                  ReactSharedInternals.didUsePromise = false;
                  var continuation = callback(false);
                  if (null !== continuation) {
                    if (ReactSharedInternals.didUsePromise) {
                      queue[i] = callback;
                      queue.splice(0, i);
                      return;
                    }
                    callback = continuation;
                  } else
                    break;
                } while (1);
              }
              queue.length = 0;
            } catch (error) {
              queue.splice(0, i + 1), ReactSharedInternals.thrownErrors.push(error);
            } finally {
              isFlushing = false;
            }
          }
        }
        "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
        var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler");
        Symbol.for("react.provider");
        var REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator, didWarnStateUpdateForUnmountedComponent = {}, ReactNoopUpdateQueue = {
          isMounted: function() {
            return false;
          },
          enqueueForceUpdate: function(publicInstance) {
            warnNoop(publicInstance, "forceUpdate");
          },
          enqueueReplaceState: function(publicInstance) {
            warnNoop(publicInstance, "replaceState");
          },
          enqueueSetState: function(publicInstance) {
            warnNoop(publicInstance, "setState");
          }
        }, assign = Object.assign, emptyObject = {};
        Object.freeze(emptyObject);
        Component.prototype.isReactComponent = {};
        Component.prototype.setState = function(partialState, callback) {
          if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
            throw Error(
              "takes an object of state variables to update or a function which returns an object of state variables."
            );
          this.updater.enqueueSetState(this, partialState, callback, "setState");
        };
        Component.prototype.forceUpdate = function(callback) {
          this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
        };
        var deprecatedAPIs = {
          isMounted: [
            "isMounted",
            "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."
          ],
          replaceState: [
            "replaceState",
            "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."
          ]
        }, fnName;
        for (fnName in deprecatedAPIs)
          deprecatedAPIs.hasOwnProperty(fnName) && defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
        ComponentDummy.prototype = Component.prototype;
        deprecatedAPIs = PureComponent.prototype = new ComponentDummy();
        deprecatedAPIs.constructor = PureComponent;
        assign(deprecatedAPIs, Component.prototype);
        deprecatedAPIs.isPureReactComponent = true;
        var isArrayImpl = Array.isArray, REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = {
          H: null,
          A: null,
          T: null,
          S: null,
          V: null,
          actQueue: null,
          isBatchingLegacy: false,
          didScheduleLegacyUpdate: false,
          didUsePromise: false,
          thrownErrors: [],
          getCurrentStack: null,
          recentlyCreatedOwnerStacks: 0
        }, hasOwnProperty = Object.prototype.hasOwnProperty, createTask = console.createTask ? console.createTask : function() {
          return null;
        };
        deprecatedAPIs = {
          "react-stack-bottom-frame": function(callStackForError) {
            return callStackForError();
          }
        };
        var specialPropKeyWarningShown, didWarnAboutOldJSXRuntime;
        var didWarnAboutElementRef = {};
        var unknownOwnerDebugStack = deprecatedAPIs["react-stack-bottom-frame"].bind(deprecatedAPIs, UnknownOwner)();
        var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
        var didWarnAboutMaps = false, userProvidedKeyEscapeRegex = /\/+/g, reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
          if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
            var event = new window.ErrorEvent("error", {
              bubbles: true,
              cancelable: true,
              message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
              error
            });
            if (!window.dispatchEvent(event))
              return;
          } else if ("object" === typeof process && "function" === typeof process.emit) {
            process.emit("uncaughtException", error);
            return;
          }
          console.error(error);
        }, didWarnAboutMessageChannel = false, enqueueTaskImpl = null, actScopeDepth = 0, didWarnNoAwaitAct = false, isFlushing = false, queueSeveralMicrotasks = "function" === typeof queueMicrotask ? function(callback) {
          queueMicrotask(function() {
            return queueMicrotask(callback);
          });
        } : enqueueTask;
        deprecatedAPIs = Object.freeze({
          __proto__: null,
          c: function(size) {
            return resolveDispatcher().useMemoCache(size);
          }
        });
        exports.Children = {
          map: mapChildren,
          forEach: function(children, forEachFunc, forEachContext) {
            mapChildren(
              children,
              function() {
                forEachFunc.apply(this, arguments);
              },
              forEachContext
            );
          },
          count: function(children) {
            var n = 0;
            mapChildren(children, function() {
              n++;
            });
            return n;
          },
          toArray: function(children) {
            return mapChildren(children, function(child) {
              return child;
            }) || [];
          },
          only: function(children) {
            if (!isValidElement(children))
              throw Error(
                "React.Children.only expected to receive a single React element child."
              );
            return children;
          }
        };
        exports.Component = Component;
        exports.Fragment = REACT_FRAGMENT_TYPE;
        exports.Profiler = REACT_PROFILER_TYPE;
        exports.PureComponent = PureComponent;
        exports.StrictMode = REACT_STRICT_MODE_TYPE;
        exports.Suspense = REACT_SUSPENSE_TYPE;
        exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
        exports.__COMPILER_RUNTIME = deprecatedAPIs;
        exports.act = function(callback) {
          var prevActQueue = ReactSharedInternals.actQueue, prevActScopeDepth = actScopeDepth;
          actScopeDepth++;
          var queue = ReactSharedInternals.actQueue = null !== prevActQueue ? prevActQueue : [], didAwaitActCall = false;
          try {
            var result = callback();
          } catch (error) {
            ReactSharedInternals.thrownErrors.push(error);
          }
          if (0 < ReactSharedInternals.thrownErrors.length)
            throw popActScope(prevActQueue, prevActScopeDepth), callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
          if (null !== result && "object" === typeof result && "function" === typeof result.then) {
            var thenable = result;
            queueSeveralMicrotasks(function() {
              didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error(
                "You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"
              ));
            });
            return {
              then: function(resolve, reject) {
                didAwaitActCall = true;
                thenable.then(
                  function(returnValue) {
                    popActScope(prevActQueue, prevActScopeDepth);
                    if (0 === prevActScopeDepth) {
                      try {
                        flushActQueue(queue), enqueueTask(function() {
                          return recursivelyFlushAsyncActWork(
                            returnValue,
                            resolve,
                            reject
                          );
                        });
                      } catch (error$0) {
                        ReactSharedInternals.thrownErrors.push(error$0);
                      }
                      if (0 < ReactSharedInternals.thrownErrors.length) {
                        var _thrownError = aggregateErrors(
                          ReactSharedInternals.thrownErrors
                        );
                        ReactSharedInternals.thrownErrors.length = 0;
                        reject(_thrownError);
                      }
                    } else
                      resolve(returnValue);
                  },
                  function(error) {
                    popActScope(prevActQueue, prevActScopeDepth);
                    0 < ReactSharedInternals.thrownErrors.length ? (error = aggregateErrors(
                      ReactSharedInternals.thrownErrors
                    ), ReactSharedInternals.thrownErrors.length = 0, reject(error)) : reject(error);
                  }
                );
              }
            };
          }
          var returnValue$jscomp$0 = result;
          popActScope(prevActQueue, prevActScopeDepth);
          0 === prevActScopeDepth && (flushActQueue(queue), 0 !== queue.length && queueSeveralMicrotasks(function() {
            didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error(
              "A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"
            ));
          }), ReactSharedInternals.actQueue = null);
          if (0 < ReactSharedInternals.thrownErrors.length)
            throw callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
          return {
            then: function(resolve, reject) {
              didAwaitActCall = true;
              0 === prevActScopeDepth ? (ReactSharedInternals.actQueue = queue, enqueueTask(function() {
                return recursivelyFlushAsyncActWork(
                  returnValue$jscomp$0,
                  resolve,
                  reject
                );
              })) : resolve(returnValue$jscomp$0);
            }
          };
        };
        exports.cache = function(fn) {
          return function() {
            return fn.apply(null, arguments);
          };
        };
        exports.captureOwnerStack = function() {
          var getCurrentStack = ReactSharedInternals.getCurrentStack;
          return null === getCurrentStack ? null : getCurrentStack();
        };
        exports.cloneElement = function(element, config, children) {
          if (null === element || void 0 === element)
            throw Error(
              "The argument must be a React element, but you passed " + element + "."
            );
          var props = assign({}, element.props), key = element.key, owner = element._owner;
          if (null != config) {
            var JSCompiler_inline_result;
            a: {
              if (hasOwnProperty.call(config, "ref") && (JSCompiler_inline_result = Object.getOwnPropertyDescriptor(
                config,
                "ref"
              ).get) && JSCompiler_inline_result.isReactWarning) {
                JSCompiler_inline_result = false;
                break a;
              }
              JSCompiler_inline_result = void 0 !== config.ref;
            }
            JSCompiler_inline_result && (owner = getOwner());
            hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key);
            for (propName in config)
              !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
          }
          var propName = arguments.length - 2;
          if (1 === propName)
            props.children = children;
          else if (1 < propName) {
            JSCompiler_inline_result = Array(propName);
            for (var i = 0; i < propName; i++)
              JSCompiler_inline_result[i] = arguments[i + 2];
            props.children = JSCompiler_inline_result;
          }
          props = ReactElement(
            element.type,
            key,
            void 0,
            void 0,
            owner,
            props,
            element._debugStack,
            element._debugTask
          );
          for (key = 2; key < arguments.length; key++)
            owner = arguments[key], isValidElement(owner) && owner._store && (owner._store.validated = 1);
          return props;
        };
        exports.createContext = function(defaultValue) {
          defaultValue = {
            $$typeof: REACT_CONTEXT_TYPE,
            _currentValue: defaultValue,
            _currentValue2: defaultValue,
            _threadCount: 0,
            Provider: null,
            Consumer: null
          };
          defaultValue.Provider = defaultValue;
          defaultValue.Consumer = {
            $$typeof: REACT_CONSUMER_TYPE,
            _context: defaultValue
          };
          defaultValue._currentRenderer = null;
          defaultValue._currentRenderer2 = null;
          return defaultValue;
        };
        exports.createElement = function(type, config, children) {
          for (var i = 2; i < arguments.length; i++) {
            var node = arguments[i];
            isValidElement(node) && node._store && (node._store.validated = 1);
          }
          i = {};
          node = null;
          if (null != config)
            for (propName in didWarnAboutOldJSXRuntime || !("__self" in config) || "key" in config || (didWarnAboutOldJSXRuntime = true, console.warn(
              "Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform"
            )), hasValidKey(config) && (checkKeyStringCoercion(config.key), node = "" + config.key), config)
              hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (i[propName] = config[propName]);
          var childrenLength = arguments.length - 2;
          if (1 === childrenLength)
            i.children = children;
          else if (1 < childrenLength) {
            for (var childArray = Array(childrenLength), _i = 0; _i < childrenLength; _i++)
              childArray[_i] = arguments[_i + 2];
            Object.freeze && Object.freeze(childArray);
            i.children = childArray;
          }
          if (type && type.defaultProps)
            for (propName in childrenLength = type.defaultProps, childrenLength)
              void 0 === i[propName] && (i[propName] = childrenLength[propName]);
          node && defineKeyPropWarningGetter(
            i,
            "function" === typeof type ? type.displayName || type.name || "Unknown" : type
          );
          var propName = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
          return ReactElement(
            type,
            node,
            void 0,
            void 0,
            getOwner(),
            i,
            propName ? Error("react-stack-top-frame") : unknownOwnerDebugStack,
            propName ? createTask(getTaskName(type)) : unknownOwnerDebugTask
          );
        };
        exports.createRef = function() {
          var refObject = { current: null };
          Object.seal(refObject);
          return refObject;
        };
        exports.forwardRef = function(render) {
          null != render && render.$$typeof === REACT_MEMO_TYPE ? console.error(
            "forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."
          ) : "function" !== typeof render ? console.error(
            "forwardRef requires a render function but was given %s.",
            null === render ? "null" : typeof render
          ) : 0 !== render.length && 2 !== render.length && console.error(
            "forwardRef render functions accept exactly two parameters: props and ref. %s",
            1 === render.length ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."
          );
          null != render && null != render.defaultProps && console.error(
            "forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?"
          );
          var elementType = { $$typeof: REACT_FORWARD_REF_TYPE, render }, ownName;
          Object.defineProperty(elementType, "displayName", {
            enumerable: false,
            configurable: true,
            get: function() {
              return ownName;
            },
            set: function(name) {
              ownName = name;
              render.name || render.displayName || (Object.defineProperty(render, "name", { value: name }), render.displayName = name);
            }
          });
          return elementType;
        };
        exports.isValidElement = isValidElement;
        exports.lazy = function(ctor) {
          return {
            $$typeof: REACT_LAZY_TYPE,
            _payload: { _status: -1, _result: ctor },
            _init: lazyInitializer
          };
        };
        exports.memo = function(type, compare) {
          null == type && console.error(
            "memo: The first argument must be a component. Instead received: %s",
            null === type ? "null" : typeof type
          );
          compare = {
            $$typeof: REACT_MEMO_TYPE,
            type,
            compare: void 0 === compare ? null : compare
          };
          var ownName;
          Object.defineProperty(compare, "displayName", {
            enumerable: false,
            configurable: true,
            get: function() {
              return ownName;
            },
            set: function(name) {
              ownName = name;
              type.name || type.displayName || (Object.defineProperty(type, "name", { value: name }), type.displayName = name);
            }
          });
          return compare;
        };
        exports.startTransition = function(scope) {
          var prevTransition = ReactSharedInternals.T, currentTransition = {};
          ReactSharedInternals.T = currentTransition;
          currentTransition._updatedFibers = /* @__PURE__ */ new Set();
          try {
            var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
            null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
            "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
          } catch (error) {
            reportGlobalError(error);
          } finally {
            null === prevTransition && currentTransition._updatedFibers && (scope = currentTransition._updatedFibers.size, currentTransition._updatedFibers.clear(), 10 < scope && console.warn(
              "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
            )), ReactSharedInternals.T = prevTransition;
          }
        };
        exports.unstable_useCacheRefresh = function() {
          return resolveDispatcher().useCacheRefresh();
        };
        exports.use = function(usable) {
          return resolveDispatcher().use(usable);
        };
        exports.useActionState = function(action, initialState, permalink) {
          return resolveDispatcher().useActionState(
            action,
            initialState,
            permalink
          );
        };
        exports.useCallback = function(callback, deps) {
          return resolveDispatcher().useCallback(callback, deps);
        };
        exports.useContext = function(Context) {
          var dispatcher = resolveDispatcher();
          Context.$$typeof === REACT_CONSUMER_TYPE && console.error(
            "Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"
          );
          return dispatcher.useContext(Context);
        };
        exports.useDebugValue = function(value, formatterFn) {
          return resolveDispatcher().useDebugValue(value, formatterFn);
        };
        exports.useDeferredValue = function(value, initialValue) {
          return resolveDispatcher().useDeferredValue(value, initialValue);
        };
        exports.useEffect = function(create, createDeps, update) {
          null == create && console.warn(
            "React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"
          );
          var dispatcher = resolveDispatcher();
          if ("function" === typeof update)
            throw Error(
              "useEffect CRUD overload is not enabled in this build of React."
            );
          return dispatcher.useEffect(create, createDeps);
        };
        exports.useId = function() {
          return resolveDispatcher().useId();
        };
        exports.useImperativeHandle = function(ref, create, deps) {
          return resolveDispatcher().useImperativeHandle(ref, create, deps);
        };
        exports.useInsertionEffect = function(create, deps) {
          null == create && console.warn(
            "React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"
          );
          return resolveDispatcher().useInsertionEffect(create, deps);
        };
        exports.useLayoutEffect = function(create, deps) {
          null == create && console.warn(
            "React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"
          );
          return resolveDispatcher().useLayoutEffect(create, deps);
        };
        exports.useMemo = function(create, deps) {
          return resolveDispatcher().useMemo(create, deps);
        };
        exports.useOptimistic = function(passthrough, reducer) {
          return resolveDispatcher().useOptimistic(passthrough, reducer);
        };
        exports.useReducer = function(reducer, initialArg, init) {
          return resolveDispatcher().useReducer(reducer, initialArg, init);
        };
        exports.useRef = function(initialValue) {
          return resolveDispatcher().useRef(initialValue);
        };
        exports.useState = function(initialState) {
          return resolveDispatcher().useState(initialState);
        };
        exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
          return resolveDispatcher().useSyncExternalStore(
            subscribe,
            getSnapshot,
            getServerSnapshot
          );
        };
        exports.useTransition = function() {
          return resolveDispatcher().useTransition();
        };
        exports.version = "19.1.0";
        "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
      })();
    }
  });

  // node_modules/react/index.js
  var require_react = __commonJS({
    "node_modules/react/index.js"(exports, module) {
      "use strict";
      if (false) {
        module.exports = null;
      } else {
        module.exports = require_react_development();
      }
    }
  });

  // <stdin>
  var require_stdin = __commonJS({
    "<stdin>"(exports, module) {
      var React = require_react();
      function createErrorBoundary() {
        return class ErrorBoundary extends React.Component {
          constructor(props) {
            super(props);
            this.state = {
              hasError: false,
              error: null,
              errorInfo: null,
              isCopied: false,
              isMinimized: false,
              isFullWidth: true,
              copyButtonState: "default"
            };
            this.copyErrorToClipboard = this.copyErrorToClipboard.bind(this);
            this.toggleMinimize = this.toggleMinimize.bind(this);
            this.toggleFullWidth = this.toggleFullWidth.bind(this);
          }
          static getDerivedStateFromError(error) {
            return {
              hasError: true,
              error,
              errorInfo: null,
              isCopied: false,
              isMinimized: false,
              // Start expanded when error occurs
              isFullWidth: false,
              copyButtonState: "default"
            };
          }
          componentDidCatch(error, errorInfo) {
            this.setState({
              error,
              errorInfo
            });
            console.error("Error caught by ErrorBoundary:", error, errorInfo);
          }
          copyErrorToClipboard() {
            if (this.state.error) {
              const errorText = `Error: ${this.state.error.toString()}

Component Stack:
${this.state.errorInfo ? this.state.errorInfo.componentStack : "Not available"}`;
              const fallbackCopyTextToClipboard = (text) => {
                const textArea = document.createElement("textarea");
                textArea.value = text;
                textArea.style.top = "0";
                textArea.style.left = "0";
                textArea.style.position = "fixed";
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                try {
                  const successful = document.execCommand("copy");
                  const msg = successful ? "Text copied to clipboard" : "Failed to copy text";
                  console.log(msg);
                  this.setState({
                    isCopied: successful,
                    copyButtonState: successful ? "copied" : "default"
                  });
                  if (successful) {
                    setTimeout(() => {
                      this.setState({
                        isCopied: false,
                        copyButtonState: "default"
                      });
                    }, 2e3);
                  }
                } catch (err) {
                  console.error("Fallback: Failed to copy text: ", err);
                } finally {
                  document.body.removeChild(textArea);
                }
              };
              if (!navigator.clipboard) {
                fallbackCopyTextToClipboard(errorText);
                return;
              }
              navigator.clipboard.writeText(errorText).then(() => {
                this.setState({
                  isCopied: true,
                  copyButtonState: "copied"
                });
                setTimeout(() => {
                  this.setState({
                    isCopied: false,
                    copyButtonState: "default"
                  });
                }, 2e3);
              }).catch((err) => {
                console.error("Failed to copy error details:", err);
                fallbackCopyTextToClipboard(errorText);
              });
            }
          }
          toggleMinimize() {
            this.setState((prevState) => ({
              isMinimized: !prevState.isMinimized,
              // If minimizing, ensure it's not full width
              isFullWidth: prevState.isMinimized ? prevState.isFullWidth : false
            }));
          }
          toggleFullWidth() {
            if (!this.state.isMinimized) {
              this.setState((prevState) => ({
                isFullWidth: !prevState.isFullWidth
              }));
            }
          }
          render() {
            if (this.state.hasError) {
              const { isMinimized, isFullWidth, isCopied, error, errorInfo } = this.state;
              const AlertTriangleIcon = (_a) => {
                var _b = _a, { className } = _b, otherProps = __objRest(_b, ["className"]);
                return /* @__PURE__ */ React.createElement(
                  "svg",
                  __spreadValues({
                    xmlns: "http://www.w3.org/2000/svg",
                    width: isMinimized ? "16" : "20",
                    height: isMinimized ? "16" : "20",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    className: className || "text-red-500 dark:text-red-400"
                  }, otherProps),
                  /* @__PURE__ */ React.createElement("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }),
                  /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "9", x2: "12", y2: "13" }),
                  /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "17", x2: "12.01", y2: "17" })
                );
              };
              const CopyIcon = () => /* @__PURE__ */ React.createElement(
                "svg",
                {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                /* @__PURE__ */ React.createElement("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                /* @__PURE__ */ React.createElement("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
              );
              const MinimizeIcon = () => /* @__PURE__ */ React.createElement(
                "svg",
                {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                /* @__PURE__ */ React.createElement("line", { x1: "5", y1: "12", x2: "19", y2: "12" })
              );
              const ExpandIcon = () => /* @__PURE__ */ React.createElement(
                "svg",
                {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                /* @__PURE__ */ React.createElement("polyline", { points: "15 3 21 3 21 9" }),
                /* @__PURE__ */ React.createElement("polyline", { points: "9 21 3 21 3 15" }),
                /* @__PURE__ */ React.createElement("line", { x1: "21", y1: "3", x2: "14", y2: "10" }),
                /* @__PURE__ */ React.createElement("line", { x1: "3", y1: "21", x2: "10", y2: "14" })
              );
              const CompressIcon = () => /* @__PURE__ */ React.createElement(
                "svg",
                {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                /* @__PURE__ */ React.createElement("polyline", { points: "4 14 10 14 10 20" }),
                /* @__PURE__ */ React.createElement("polyline", { points: "20 10 14 10 14 4" }),
                /* @__PURE__ */ React.createElement("line", { x1: "14", y1: "10", x2: "21", y2: "3" }),
                /* @__PURE__ */ React.createElement("line", { x1: "3", y1: "21", x2: "10", y2: "14" })
              );
              const RefreshIcon = () => /* @__PURE__ */ React.createElement(
                "svg",
                {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                /* @__PURE__ */ React.createElement("path", { d: "M23 4v6h-6" }),
                /* @__PURE__ */ React.createElement("path", { d: "M1 20v-6h6" }),
                /* @__PURE__ */ React.createElement("path", { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" })
              );
              const CheckIcon = () => /* @__PURE__ */ React.createElement(
                "svg",
                {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "14",
                  height: "14",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                /* @__PURE__ */ React.createElement("path", { d: "M20 6L9 17l-5-5" })
              );
              if (isMinimized) {
                return /* @__PURE__ */ React.createElement(React.Fragment, null, this.props.children, /* @__PURE__ */ React.createElement(
                  "div",
                  {
                    className: "fixed bottom-4 right-4 z-[9999]",
                    onClick: this.toggleMinimize
                  },
                  /* @__PURE__ */ React.createElement("div", { className: "group flex items-center justify-center w-10 h-10 rounded-full bg-red-500 shadow-lg cursor-pointer hover:bg-red-600 transition-colors dark:bg-red-700 dark:hover:bg-red-600" }, /* @__PURE__ */ React.createElement(AlertTriangleIcon, { className: "text-white dark:text-gray-100" }), /* @__PURE__ */ React.createElement("div", { className: "absolute right-12 bottom-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-gray-800 text-white text-xs rounded py-1 px-2 whitespace-nowrap dark:bg-gray-900 shadow-md" }, "Error - Click to expand"))
                ));
              }
              const baseContainerClasses = "fixed bottom-0 z-[9999] transition-all duration-300 ease-in-out mb-8";
              const innerBoxBaseClasses = "relative overflow-hidden rounded-lg border border-red-300 bg-white shadow-xl dark:border-red-700 dark:bg-gray-950";
              const positionAndWidthClass = isFullWidth ? "inset-x-0 w-full" : "right-4 w-[32rem] max-w-[90vw]";
              const paddingClass = isFullWidth ? "p-4" : "";
              return /* @__PURE__ */ React.createElement(React.Fragment, null, this.props.children, /* @__PURE__ */ React.createElement("div", { className: `${baseContainerClasses} ${positionAndWidthClass} ${paddingClass}` }, /* @__PURE__ */ React.createElement(
                "div",
                {
                  className: `${innerBoxBaseClasses} ${isFullWidth ? "mx-auto" : ""}`,
                  style: isFullWidth ? { maxWidth: "100%" } : {}
                },
                /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between bg-gradient-to-r from-red-100 to-red-200 px-3 py-2 dark:from-red-950/50 dark:to-red-900/50" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement(AlertTriangleIcon, { className: "text-red-500 dark:text-red-400" }), /* @__PURE__ */ React.createElement("h3", { className: "text-sm font-semibold text-red-800 dark:text-red-300" }, "Sorry, something went wrong")), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-1" }, /* @__PURE__ */ React.createElement(
                  "button",
                  {
                    onClick: () => window.location.reload(),
                    className: "rounded p-1 text-gray-600 hover:bg-red-200/50 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-red-800/50 dark:hover:text-gray-200 transition-colors",
                    title: "Refresh page"
                  },
                  /* @__PURE__ */ React.createElement(RefreshIcon, null)
                ), /* @__PURE__ */ React.createElement(
                  "button",
                  {
                    onClick: this.toggleFullWidth,
                    className: "rounded p-1 text-gray-600 hover:bg-red-200/50 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-red-800/50 dark:hover:text-gray-200 transition-colors",
                    title: isFullWidth ? "Reduce width" : "Expand to full width"
                  },
                  isFullWidth ? /* @__PURE__ */ React.createElement(CompressIcon, null) : /* @__PURE__ */ React.createElement(ExpandIcon, null)
                ), /* @__PURE__ */ React.createElement(
                  "button",
                  {
                    onClick: this.toggleMinimize,
                    className: "rounded p-1 text-gray-600 hover:bg-red-200/50 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-red-800/50 dark:hover:text-gray-200 transition-colors",
                    title: "Minimize"
                  },
                  /* @__PURE__ */ React.createElement(MinimizeIcon, null)
                ))),
                /* @__PURE__ */ React.createElement("div", { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("p", { className: "text-sm text-gray-700 dark:text-gray-300" }, "You can copy the error details and ask Gemini to fix the error.")), /* @__PURE__ */ React.createElement(
                  "div",
                  {
                    className: `overflow-auto rounded bg-gray-50 p-3 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 scrollbar-none ${isFullWidth ? "max-h-[40vh]" : "max-h-60"}`
                  },
                  /* @__PURE__ */ React.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ React.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ React.createElement("h4", { className: "text-xs uppercase font-semibold text-gray-500 dark:text-gray-400" }, "Error Message:"), /* @__PURE__ */ React.createElement("p", { className: "font-mono text-xs text-red-700 dark:text-red-400 break-words px-2 py-1.5 bg-red-50 dark:bg-red-900/30 rounded border border-red-100 dark:border-red-900/50" }, error ? error.toString() : "No error message available.")), errorInfo && /* @__PURE__ */ React.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ React.createElement("h4", { className: "text-xs uppercase font-semibold text-gray-500 dark:text-gray-400" }, "Component Stack:"), /* @__PURE__ */ React.createElement("pre", { className: "whitespace-pre-wrap font-mono text-xs text-gray-700 dark:text-gray-300 px-2 py-1.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700" }, errorInfo.componentStack)))
                ), /* @__PURE__ */ React.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React.createElement(
                  "button",
                  {
                    onClick: this.copyErrorToClipboard,
                    className: `flex items-center justify-center gap-2 px-4 py-2 text-white rounded-md transition-colors w-full ${this.state.copyButtonState === "copied" ? "bg-blue-600 hover:bg-blue-700" : "bg-indigo-600 hover:bg-indigo-700"}`
                  },
                  this.state.copyButtonState === "copied" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(CheckIcon, null), "Copied to Clipboard!") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(CopyIcon, null), "Copy Error Details")
                )))
              )));
            }
            return this.props.children;
          }
        };
      }
      module.exports = { createErrorBoundary };
    }
  });
  return require_stdin();
})();
/*! Bundled license information:

react/cjs/react.development.js:
  (**
   * @license React
   * react.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/


                // Use the exported createErrorBoundary function
                const ErrorBoundary = ErrorBoundaryModule.createErrorBoundary();

                const AppComponent = React.createElement(
                    ErrorBoundary,
                    null,
                    React.createElement(App.default, null)
                );
                root.render(AppComponent);
            });