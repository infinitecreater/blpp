// Name: lpp Beta
// ID: lpp
// Description: A high-level programming language based on Scratch.
// By: FurryR <https://scratch.mit.edu/users/FurryR/>
// License: LGPL-3.0
"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // src/impl/l10n/en-us.ts
  var en_us_default = {
    // Name
    "lpp.name": "lpp",
    // Documentation
    "lpp.documentation": "Open documentation",
    "lpp.documentation.url": "https://github.com/FurryR/lpp-scratch/blob/main/README.md",
    // Block
    /// Construction
    "lpp.block.construct.Number": "Number",
    "lpp.block.construct.String": "String",
    "lpp.block.construct.Function": "function",
    "lpp.block.construct.AsyncFunction": "async function",
    /// Operator
    "lpp.block.operator.var": "var",
    /// Statement
    "lpp.block.statement.scope": "scope",
    // Error
    "lpp.error.useAfterDispose.summary": "Cannot operate sprite on a disposed target.",
    "lpp.error.useAfterDispose.detail": "This error happens when you call a function which belongs to a disposed target, whose sprite is operated on. Please review your code.",
    "lpp.error.useOutsideFunction.summary": "Cannot use this block outside a function context.",
    "lpp.error.useOutsideFunction.detail": "Please note that this block must be used in function contexts.",
    "lpp.error.useOutsideContext.summary": "Cannot use this block outside a lpp context.",
    "lpp.error.useOutsideContext.detail": 'Please create a lpp context use "scope" block first.',
    "lpp.error.syntaxError.summary": "Syntax error.",
    "lpp.error.syntaxError.detail": "You used the block incorrectly. Please recheck if you used Scratch literals directly or misused expand operator.",
    "lpp.error.accessOfNull.summary": "Invalid access of null.",
    "lpp.error.accessOfNull.detail": "Please validate the object before you use.",
    "lpp.error.assignOfConstant.summary": "Assigning to a constant is not allowed.",
    "lpp.error.assignOfConstant.detail": "Please note that you cannot assign a value to a constant.",
    "lpp.error.invalidIndex.summary": "Invalid index.",
    "lpp.error.invalidIndex.detail": "Please note that you cannot use complex objects like Array, Object or Function as index.",
    "lpp.error.notCallable.summary": "Object is not callable.",
    "lpp.error.notCallable.detail": "Please note that you can only call Function objects.",
    "lpp.error.recursivePrototype.summary": "Recursive prototype is not allowed.",
    "lpp.error.recursivePrototype.detail": "Please resolve recursive dependency.",
    "lpp.error.uncaughtException.summary": "Uncaught exception.",
    "lpp.error.uncaughtException.detail": "Please use try-catch block to catch exceptions or the code will stop execution.",
    "lpp.error.uncaughtException.exception": "Exception:",
    "lpp.error.uncaughtException.traceback": "Traceback:",
    "lpp.error.releaseMode.summary": "The code encountered an error while running.",
    "lpp.error.releaseMode.detail": "The program may not work as intended. Please contact project maintainers with this message for help.",
    "lpp.error.blockNotFound": "Unable to find the block in Blockly workspace. The block might not belong to the target that you are currently editing.",
    "lpp.error.position": "Position:",
    "lpp.error.context": "Context:",
    "lpp.error.self": "This:",
    "lpp.error.arguments": "Arguments:",
    "lpp.error.hint": "For further information please check DevTools Console.",
    // Category
    "lpp.category.builtin": "Builtin",
    "lpp.category.construct": "Construction",
    "lpp.category.operator": "Operator",
    "lpp.category.statement": "Statement",
    "lpp.category.flow": "Flow",
    // Tooltip
    "lpp.tooltip.builtin.type": "Predefined builtin data types. Includes everything which language feature requires.",
    "lpp.tooltip.builtin.error": "Predefined builtin error types. Includes all errors which builtin classes throw.",
    "lpp.tooltip.builtin.utility": "Predefined builtin utility types. Includes JSON, Math, Canvas for stage drawing and costume rendering, plus Mouse and Keyboard input objects.",
    "lpp.tooltip.construct.literal": "Construct special literals in lpp.",
    "lpp.tooltip.construct.Number": "Construct a Number object by Scratch literal.",
    "lpp.tooltip.construct.String": "Construct a String object by Scratch literal.",
    "lpp.tooltip.construct.Array": 'Construct an Array object with specified structure. Use "+" to add or "-" to remove an element.',
    "lpp.tooltip.construct.Object": 'Construct an Object object with specified structure. Use "+" to add or "-" to remove an element.',
    "lpp.tooltip.construct.Function": 'Construct an Function object. Use "+" to add or "-" to remove an argument.',
    "lpp.tooltip.construct.AsyncFunction": 'Construct an asynchronous Function object. Use "+" to add or "-" to remove an argument.',
    "lpp.tooltip.operator.get": "Get specified member of specified object.",
    "lpp.tooltip.operator.binaryOp": "Do binary operations.",
    "lpp.tooltip.operator.unaryOp": "Do unary operations.",
    "lpp.tooltip.operator.call": 'Call function with given arguments. Use "+" to add or "-" to remove an argument.',
    "lpp.tooltip.operator.new": 'Construct an instance with given constructor and arguments. Use "+" to add or "-" to remove an argument.',
    "lpp.tooltip.operator.self": "Get the reference of self object in function context.",
    "lpp.tooltip.operator.var": "Get the reference of a specified local variable or an argument.",
    "lpp.tooltip.statement.return": "Return a value from the function.",
    "lpp.tooltip.statement.throw": "Throw a value. It will interrupt current control flow immediately.",
    "lpp.tooltip.statement.scope": "Create a lpp scope and execute the code in it.",
    "lpp.tooltip.statement.try": "Try capturing exceptions in specified statements. If an exception is thrown, set the specified reference to error object, then execute exception handling code.",
    "lpp.tooltip.statement.nop": "Does nothing. It is used to convert a Scratch reporter into a statement.",
    // Flow
    "lpp.label.flow.main": "define main",
    "lpp.tooltip.flow.main": "Define the main function; its body runs once when the project starts.",
    "lpp.tooltip.flow.wait": "Wait for the given number of seconds.",
    "lpp.tooltip.flow.repeat": "Run the statements the given number of times.",
    "lpp.tooltip.flow.forever": "Run the statements forever.",
    "lpp.tooltip.flow.if": "Run the statements if the condition is true.",
    "lpp.tooltip.flow.ifElse": "Run one of the two branches by condition.",
    "lpp.tooltip.flow.waitUntil": "Wait until the condition becomes true.",
    "lpp.tooltip.flow.repeatUntil": "Run the statements until the condition becomes true.",
    "lpp.tooltip.button.close": "Close this hint.",
    "lpp.tooltip.button.help.more": "Show detail.",
    "lpp.tooltip.button.help.less": "Hide detail.",
    "lpp.tooltip.button.scrollToBlockEnabled": "Scroll to this block.",
    "lpp.tooltip.button.scrollToBlockDisabled": "Unable to find this block in project.",
    "lpp.tooltip.button.nativeFn": "This is native function. For further information please check DevTools Console.",
    // About
    "lpp.about.summary": "lpp is a high-level programming language developed by @FurryR.",
    "lpp.about.github": "GitHub repository",
    "lpp.about.afdian": "Sponsor",
    "lpp.about.staff.1": "lpp developers staff",
    "lpp.about.staff.2": "lpp won't be created without their effort."
  };

  // src/impl/l10n/zh-cn.ts
  var zh_cn_default = {
    // 名称
    "lpp.name": "lpp",
    // 文档
    "lpp.documentation": "\u6253\u5F00\u6587\u6863",
    "lpp.documentation.url": "https://github.com/FurryR/lpp-scratch/blob/main/README-zh_CN.md",
    // 积木
    /// 构造
    "lpp.block.construct.Number": "\u6570\u5B57",
    "lpp.block.construct.String": "\u5B57\u7B26\u4E32",
    "lpp.block.construct.Function": "\u51FD\u6570",
    "lpp.block.construct.AsyncFunction": "\u5F02\u6B65\u51FD\u6570",
    /// 运算符
    "lpp.block.operator.var": "\u53D8\u91CF",
    /// 语句
    "lpp.block.statement.scope": "\u4F5C\u7528\u57DF",
    // 报错
    "lpp.error.useAfterDispose.summary": "\u65E0\u6CD5\u5728\u5DF2\u9500\u6BC1\u7684\u76EE\u6807\u4E0A\u64CD\u4F5C\u89D2\u8272\u3002",
    "lpp.error.useAfterDispose.detail": "\u5982\u679C\u60A8\u8C03\u7528\u4E00\u4E2A\u5C5E\u4E8E\u5DF2\u9500\u6BC1\u89D2\u8272\u7684\u51FD\u6570\u5E76\u5728\u5176\u4E0A\u64CD\u4F5C\u89D2\u8272\uFF0C\u5219\u4F1A\u53D1\u751F\u6B64\u9519\u8BEF\u3002\u8BF7\u68C0\u67E5\u60A8\u7684\u4EE3\u7801\u3002",
    "lpp.error.useOutsideFunction.summary": "\u65E0\u6CD5\u5728\u51FD\u6570\u4E4B\u5916\u4F7F\u7528\u6B64\u79EF\u6728\u3002",
    "lpp.error.useOutsideFunction.detail": "\u8BF7\u6CE8\u610F\u4E00\u5B9A\u8981\u5728\u51FD\u6570\u5185\u4F7F\u7528\u6B64\u7C7B\u79EF\u6728\u3002",
    "lpp.error.useOutsideContext.summary": "\u65E0\u6CD5\u5728 lpp \u4E0A\u4E0B\u6587\u4EE5\u5916\u4F7F\u7528\u6B64\u79EF\u6728\u3002",
    "lpp.error.useOutsideContext.detail": "\u8BF7\u9996\u5148\u4F7F\u7528\u4F5C\u7528\u57DF\u79EF\u6728\u6765\u521B\u5EFA\u4F5C\u7528\u57DF\u3002",
    "lpp.error.syntaxError.summary": "\u79EF\u6728\u8BED\u6CD5\u9519\u8BEF\u3002",
    "lpp.error.syntaxError.detail": "\u60A8\u9519\u8BEF\u5730\u4F7F\u7528\u4E86\u79EF\u6728\u3002\u8BF7\u91CD\u65B0\u68C0\u67E5\u662F\u5426\u6709\u76F4\u63A5\u4F7F\u7528 Scratch \u5B57\u9762\u91CF\u6216\u9519\u8BEF\u4F7F\u7528\u5C55\u5F00\u8FD0\u7B97\u7B26\u7684\u60C5\u51B5\u3002",
    "lpp.error.accessOfNull.summary": "\u8BBF\u95EE\u4E86 null \u7684\u6210\u5458\u3002",
    "lpp.error.accessOfNull.detail": "\u8BF7\u5728\u4F7F\u7528\u5BF9\u8C61\u524D\u68C0\u67E5\u5BF9\u8C61\u662F\u5426\u4E3A\u7A7A\u3002",
    "lpp.error.assignOfConstant.summary": "\u5BF9\u5E38\u91CF\u8FDB\u884C\u4E86\u8D4B\u503C\u64CD\u4F5C\u3002",
    "lpp.error.assignOfConstant.detail": "\u60A8\u53EF\u80FD\u6DF7\u6DC6\u4E86\u5DE6\u503C\u548C\u53F3\u503C\u3002\u8BF7\u6CE8\u610F\u60A8\u65E0\u6CD5\u5BF9\u53F3\u503C\u8FDB\u884C\u8D4B\u503C\u64CD\u4F5C\u3002",
    "lpp.error.invalidIndex.summary": "\u5BF9\u8C61\u4E0B\u6807\u65E0\u6548\u3002",
    "lpp.error.invalidIndex.detail": "\u8BF7\u6CE8\u610F\u8BF8\u5982 Array\uFF0CObject\uFF0CFunction \u7B49\u590D\u6742\u6570\u636E\u7C7B\u578B\u65E0\u6CD5\u4F5C\u4E3A\u4E0B\u6807\u4F7F\u7528\u3002",
    "lpp.error.notCallable.summary": "\u5BF9\u8C61\u4E0D\u53EF\u8C03\u7528\u3002",
    "lpp.error.notCallable.detail": "\u60A8\u4E0D\u53EF\u8C03\u7528\u9664\u4E86 Function \u7C7B\u578B\u4EE5\u5916\u7684\u5BF9\u8C61\u3002",
    "lpp.error.recursivePrototype.summary": "\u5FAA\u73AF\u4F9D\u8D56 prototype \u4E0D\u88AB\u5141\u8BB8\u3002",
    "lpp.error.recursivePrototype.detail": "\u8BF7\u89E3\u51B3\u5FAA\u73AF\u4F9D\u8D56\u3002",
    "lpp.error.uncaughtException.summary": "\u6709\u672A\u88AB\u6355\u83B7\u7684\u5F02\u5E38\u3002",
    "lpp.error.uncaughtException.detail": "\u8BF7\u4F7F\u7528\u5C1D\u8BD5/\u6355\u83B7\u79EF\u6728\u5BF9\u9519\u8BEF\u8FDB\u884C\u6355\u83B7\uFF0C\u5426\u5219\u4EE3\u7801\u5C06\u7EC8\u6B62\u8FD0\u884C\u3002",
    "lpp.error.uncaughtException.exception": "\u9519\u8BEF\u5185\u5BB9\uFF1A",
    "lpp.error.uncaughtException.traceback": "\u6808\u56DE\u6EAF\uFF1A",
    "lpp.error.releaseMode.summary": "\u4EE3\u7801\u5728\u8FD0\u884C\u8FC7\u7A0B\u4E2D\u53D1\u751F\u9519\u8BEF\u3002",
    "lpp.error.releaseMode.detail": "\u7A0B\u5E8F\u53EF\u80FD\u65E0\u6CD5\u6309\u9884\u671F\u6B63\u5E38\u8FD0\u884C\u3002\u8BF7\u8054\u7CFB\u9879\u76EE\u7EF4\u62A4\u8005\u4EE5\u83B7\u5F97\u5E2E\u52A9\u3002\u8BF7\u6CE8\u610F\u540C\u65F6\u9644\u4E0A\u6B64\u6D88\u606F\u3002",
    "lpp.error.blockNotFound": "\u65E0\u6CD5\u5728 Blockly \u5DE5\u4F5C\u533A\u4E2D\u627E\u5230\u79EF\u6728\u3002\u8BE5\u79EF\u6728\u53EF\u80FD\u5E76\u4E0D\u5C5E\u4E8E\u5F53\u524D\u6B63\u7F16\u8F91\u7684\u89D2\u8272\u3002",
    "lpp.error.position": "\u4F4D\u7F6E\uFF1A",
    "lpp.error.context": "\u4E0A\u4E0B\u6587\uFF1A",
    "lpp.error.self": "\u81EA\u8EAB\uFF1A",
    "lpp.error.arguments": "\u53C2\u6570\uFF1A",
    "lpp.error.hint": "\u8BE6\u7EC6\u5185\u5BB9\u5728 DevTools Console \u5185\u3002",
    // 分类
    "lpp.category.builtin": "\u5185\u5D4C",
    "lpp.category.construct": "\u6784\u9020",
    "lpp.category.operator": "\u8FD0\u7B97",
    "lpp.category.statement": "\u8BED\u53E5",
    "lpp.category.flow": "\u6D41\u7A0B",
    // 帮助
    "lpp.tooltip.builtin.type": "\u9884\u5B9A\u4E49\u7684\u5185\u5D4C\u6570\u636E\u7C7B\u578B\u3002\u5305\u542B\u4E86\u8BED\u8A00\u7279\u6027\u6240\u9700\u8981\u7684\u5168\u90E8\u7C7B\u3002",
    "lpp.tooltip.builtin.error": "\u9884\u5B9A\u4E49\u7684\u5185\u5D4C\u9519\u8BEF\u7C7B\u578B\u3002\u5305\u542B\u4E86\u8BED\u8A00\u5185\u5D4C\u7C7B\u4F1A\u629B\u51FA\u7684\u5168\u90E8\u9519\u8BEF\u3002",
    "lpp.tooltip.builtin.utility": "\u9884\u5B9A\u4E49\u7684\u5B9E\u7528\u5DE5\u5177\u7C7B\u578B\u3002\u5305\u542B JSON\u3001Math\u3001\u7528\u4E8E\u821E\u53F0\u7ED8\u56FE\u4E0E\u9020\u578B\u6E32\u67D3\u7684 Canvas\uFF0C\u4EE5\u53CA\u9F20\u6807/\u952E\u76D8\u8F93\u5165\u5BF9\u8C61 Mouse\u3001Keyboard\u3002",
    "lpp.tooltip.construct.literal": "\u6784\u9020 lpp \u4E2D\u7279\u6B8A\u7684\u5B57\u9762\u91CF\u3002",
    "lpp.tooltip.construct.Number": "\u4EE5 Scratch \u5B57\u9762\u91CF\u6784\u9020\u4E00\u4E2A Number \u5BF9\u8C61\u3002",
    "lpp.tooltip.construct.String": "\u4EE5 Scratch \u5B57\u9762\u91CF\u6784\u9020\u4E00\u4E2A String \u5BF9\u8C61\u3002",
    "lpp.tooltip.construct.Array": "\u4EE5\u6307\u5B9A\u7ED3\u6784\u6784\u9020 Array \u5BF9\u8C61\u3002\u53EF\u4F7F\u7528\u201C+\u201D\u6216\u201C-\u201D\u5BF9\u5143\u7D20\u8FDB\u884C\u589E\u51CF\u3002",
    "lpp.tooltip.construct.Object": "\u4EE5\u6307\u5B9A\u7ED3\u6784\u6784\u9020 Object \u5BF9\u8C61\u3002\u53EF\u4F7F\u7528\u201C+\u201D\u6216\u201C-\u201D\u5BF9\u5143\u7D20\u8FDB\u884C\u589E\u51CF\u3002",
    "lpp.tooltip.construct.Function": "\u6784\u9020 Function \u5BF9\u8C61\u3002\u53EF\u4F7F\u7528\u201C+\u201D\u6216\u201C-\u201D\u5BF9\u53C2\u6570\u8FDB\u884C\u589E\u51CF\u3002",
    "lpp.tooltip.construct.AsyncFunction": "\u6784\u9020\u5F02\u6B65 Function \u5BF9\u8C61\u3002\u53EF\u4F7F\u7528\u201C+\u201D\u6216\u201C-\u201D\u5BF9\u53C2\u6570\u8FDB\u884C\u589E\u51CF\u3002",
    "lpp.tooltip.operator.get": "\u83B7\u5F97\u5BF9\u8C61\u4E0B\u7684\u67D0\u4E2A\u6210\u5458\u3002",
    "lpp.tooltip.operator.binaryOp": "\u8FDB\u884C\u4E8C\u5143\u8FD0\u7B97\u3002",
    "lpp.tooltip.operator.unaryOp": "\u8FDB\u884C\u4E00\u5143\u8FD0\u7B97\u3002",
    "lpp.tooltip.operator.call": "\u4EE5\u7ED9\u5B9A\u7684\u53C2\u6570\u8C03\u7528\u51FD\u6570\u3002\u53EF\u4F7F\u7528\u201C+\u201D\u6216\u201C-\u201D\u5BF9\u53C2\u6570\u8FDB\u884C\u589E\u51CF\u3002",
    "lpp.tooltip.operator.new": "\u4EE5\u6307\u5B9A\u7684\u53C2\u6570\u548C\u6784\u9020\u5668\u6784\u9020\u4E00\u4E2A\u5B9E\u4F8B\u3002\u53EF\u4F7F\u7528\u201C+\u201D\u6216\u201C-\u201D\u5BF9\u53C2\u6570\u8FDB\u884C\u589E\u51CF\u3002",
    "lpp.tooltip.operator.self": "\u83B7\u5F97 Function \u5BF9\u8C61\u4E0A\u4E0B\u6587\u4E2D\u81EA\u8EAB\u7684\u5F15\u7528\u3002",
    "lpp.tooltip.operator.var": "\u83B7\u5F97\u5F53\u524D\u4F5C\u7528\u57DF\u4E2D\u5C40\u90E8\u53D8\u91CF\u6216\u53C2\u6570\u7684\u5F15\u7528\u3002",
    "lpp.tooltip.statement.return": "\u4ECE\u51FD\u6570\u8FD4\u56DE\u4E00\u4E2A\u503C\u3002",
    "lpp.tooltip.statement.throw": "\u629B\u51FA\u4E00\u4E2A\u503C\u3002\u8FD9\u5C06\u7ACB\u5373\u4E2D\u65AD\u5F53\u524D\u63A7\u5236\u6D41\u3002",
    "lpp.tooltip.statement.scope": "\u65B0\u5EFA lpp \u4F5C\u7528\u57DF\uFF0C\u5E76\u5728\u4F5C\u7528\u57DF\u5185\u6267\u884C\u4EE3\u7801\u3002",
    "lpp.tooltip.statement.try": "\u5C1D\u8BD5\u5728\u6307\u5B9A\u7684\u8BED\u53E5\u5757\u4E2D\u6355\u83B7\u9519\u8BEF\u3002\u82E5\u6709\u9519\u8BEF\u88AB\u629B\u51FA\uFF0C\u5C06\u6307\u5B9A\u7684\u53D8\u91CF\u5F15\u7528\u8D4B\u503C\u4E3A\u9519\u8BEF\u5BF9\u8C61\uFF0C\u7136\u540E\u6267\u884C\u9519\u8BEF\u5904\u7406\u4EE3\u7801\u3002",
    "lpp.tooltip.statement.nop": "\u65E0\u4EFB\u4F55\u6548\u679C\u3002\u7528\u4E8E\u5C06\u8FD4\u56DE\u503C\u79EF\u6728\u8F6C\u6362\u4E3A\u8BED\u53E5\u3002",
    /// 流程
    "lpp.label.flow.main": "\u5B9A\u4E49 main \u51FD\u6570",
    "lpp.tooltip.flow.main": "\u5B9A\u4E49 main \u51FD\u6570\uFF1B\u9879\u76EE\u542F\u52A8\u65F6\u8FD0\u884C\u4E00\u6B21\u5176\u5185\u90E8\u8BED\u53E5\u3002",
    "lpp.tooltip.flow.wait": "\u7B49\u5F85\u6307\u5B9A\u7684\u79D2\u6570\u3002",
    "lpp.tooltip.flow.repeat": "\u5C06\u5185\u90E8\u8BED\u53E5\u8FD0\u884C\u6307\u5B9A\u7684\u6B21\u6570\u3002",
    "lpp.tooltip.flow.forever": "\u6C38\u8FDC\u91CD\u590D\u8FD0\u884C\u5185\u90E8\u8BED\u53E5\u3002",
    "lpp.tooltip.flow.if": "\u5F53\u6761\u4EF6\u4E3A\u771F\u65F6\u8FD0\u884C\u5185\u90E8\u8BED\u53E5\u3002",
    "lpp.tooltip.flow.ifElse": "\u6839\u636E\u6761\u4EF6\u5728\u4E24\u4E2A\u5206\u652F\u4E2D\u9009\u62E9\u4E00\u4E2A\u8FD0\u884C\u3002",
    "lpp.tooltip.flow.waitUntil": "\u4E00\u76F4\u7B49\u5F85\uFF0C\u76F4\u5230\u6761\u4EF6\u53D8\u4E3A\u771F\u3002",
    "lpp.tooltip.flow.repeatUntil": "\u91CD\u590D\u8FD0\u884C\u5185\u90E8\u8BED\u53E5\uFF0C\u76F4\u5230\u6761\u4EF6\u53D8\u4E3A\u771F\u3002",
    "lpp.tooltip.button.close": "\u5173\u95ED\u8FD9\u4E2A\u63D0\u793A\u3002",
    "lpp.tooltip.button.help.more": "\u663E\u793A\u8BE6\u7EC6\u4FE1\u606F\u3002",
    "lpp.tooltip.button.help.less": "\u9690\u85CF\u8BE6\u7EC6\u4FE1\u606F\u3002",
    "lpp.tooltip.button.scrollToBlockEnabled": "\u8F6C\u5230\u8FD9\u4E2A\u79EF\u6728\u3002",
    "lpp.tooltip.button.scrollToBlockDisabled": "\u65E0\u6CD5\u5728\u9879\u76EE\u4E2D\u627E\u5230\u6B64\u79EF\u6728\u3002",
    "lpp.tooltip.button.nativeFn": "\u8FD9\u662F\u539F\u751F\u51FD\u6570\u3002\u8BE6\u7EC6\u5185\u5BB9\u5728 DevTools Console \u5185\u3002",
    // 关于
    "lpp.about.summary": "lpp \u662F\u7531 @FurryR \u5F00\u53D1\u7684\u9AD8\u7EA7\u7A0B\u5E8F\u8BBE\u8BA1\u8BED\u8A00\u3002",
    "lpp.about.github": "\u672C\u9879\u76EE\u7684 GitHub \u4ED3\u5E93",
    "lpp.about.afdian": "\u8D5E\u52A9\u8005",
    "lpp.about.staff.1": "lpp \u5F00\u53D1\u8005\u540D\u5355",
    "lpp.about.staff.2": "\u5982\u679C\u6CA1\u6709\u4ED6/\u5979\u4EEC\uFF0Clpp \u5C06\u4E0D\u590D\u5B58\u5728\u3002"
  };

  // src/impl/l10n/index.ts
  var l10n_default = {
    en: en_us_default,
    "zh-cn": zh_cn_default
  };

  // src/core/index.ts
  var core_exports = {};
  __export(core_exports, {
    Global: () => Global,
    LppArray: () => LppArray,
    LppAsyncFunctionContext: () => LppAsyncFunctionContext,
    LppClosure: () => LppClosure,
    LppConstant: () => LppConstant,
    LppContext: () => LppContext,
    LppError: () => LppError,
    LppException: () => LppException,
    LppFunction: () => LppFunction,
    LppFunctionContext: () => LppFunctionContext,
    LppHandle: () => LppHandle,
    LppObject: () => LppObject,
    LppPromise: () => LppPromise,
    LppReference: () => LppReference,
    LppReturn: () => LppReturn,
    LppTraceback: () => LppTraceback,
    LppValue: () => LppValue,
    asBoolean: () => asBoolean,
    asValue: () => asValue,
    async: () => async,
    ffi: () => ffi_exports,
    isPromise: () => isPromise,
    raise: () => raise
  });

  // src/core/type/base.ts
  var LppError = class extends Error {
    /**
     * Construct a new Lpp error.
     * @param id Error ID.
     */
    constructor(id) {
      super(`lpp: Error ${id}`);
      this.id = id;
    }
  };
  var LppValue = class {
  };

  // src/core/helper/cast.ts
  function asValue(obj) {
    return obj instanceof LppReference ? obj.value : obj;
  }
  function asBoolean(value) {
    if (value instanceof LppConstant) {
      if (value.value === null) return false;
      switch (typeof value.value) {
        case "number":
          return value.value !== 0;
        case "boolean":
          return value.value;
        case "string":
          return value.value.length !== 0;
      }
      return false;
    } else if (value instanceof LppArray) {
      return value.value.length !== 0;
    } else if (value instanceof LppObject) {
      return value.value.size !== 0;
    } else if (value instanceof LppFunction) {
      return true;
    }
    return false;
  }

  // src/core/helper/promise.ts
  function isPromise(value) {
    return typeof value === "object" && value !== null && typeof value.then === "function";
  }
  function async(fn, ...args) {
    const generator = fn(...args);
    function next(v) {
      const res = generator.next(v);
      if (isPromise(res.value)) {
        return res.done ? res.value : res.value.then((v2) => next(v2));
      }
      return res.done ? res.value : next(res.value);
    }
    return next();
  }

  // src/core/helper/math.ts
  function mathOp(lhs, op, rhs) {
    if (!(lhs instanceof LppConstant && rhs instanceof LppConstant)) return NaN;
    const left = typeof lhs.value === "boolean" ? +lhs.value : lhs.value;
    const right = typeof rhs.value === "boolean" ? +rhs.value : rhs.value;
    const math = /* @__PURE__ */ new Map([
      ["+", (a, b) => a + b],
      ["-", (a, b) => a - b],
      ["*", (a, b) => a * b],
      ["**", (a, b) => a ** b],
      ["/", (a, b) => a / b],
      ["<<", (a, b) => a << b],
      [">>", (a, b) => a >> b],
      [">>>", (a, b) => a >>> b],
      ["&", (a, b) => a & b],
      ["|", (a, b) => a | b],
      ["^", (a, b) => a ^ b]
    ]);
    const fn = math.get(op);
    if (!fn) throw new Error("lpp: not implemented");
    return fn(left, right);
  }
  function equal(lhs, rhs) {
    if (lhs instanceof LppConstant && rhs instanceof LppConstant)
      return lhs.value === rhs.value;
    return lhs === rhs;
  }
  function compare(lhs, op, rhs) {
    function compareInternal(fn2, lhs2, rhs2) {
      if (lhs2 instanceof LppConstant) {
        if (rhs2 instanceof LppConstant) {
          if (lhs2.value === null || rhs2.value === null) return false;
          switch (typeof lhs2.value) {
            case "boolean": {
              switch (typeof rhs2.value) {
                case "boolean": {
                  return fn2(+lhs2.value, +rhs2.value);
                }
                case "number": {
                  return fn2(+lhs2.value, rhs2.value);
                }
                case "string": {
                  return fn2(+lhs2.value, rhs2.value.length ? 1 : 0);
                }
                default:
                  throw new Error("lpp: unknown rhs");
              }
            }
            case "number": {
              switch (typeof rhs2.value) {
                case "boolean": {
                  return fn2(lhs2.value, +rhs2.value);
                }
                case "number": {
                  return fn2(lhs2.value, rhs2.value);
                }
                case "string": {
                  return fn2(lhs2.value ? 1 : 0, rhs2.value.length ? 1 : 0);
                }
                default:
                  throw new Error("lpp: unknown rhs");
              }
            }
            case "string": {
              switch (typeof rhs2.value) {
                case "boolean": {
                  return fn2(lhs2.value.length ? 1 : 0, +rhs2.value);
                }
                case "number": {
                  return fn2(lhs2.value.length ? 1 : 0, rhs2.value ? 1 : 0);
                }
                case "string": {
                  return fn2(lhs2.value, rhs2.value);
                }
                default:
                  throw new Error("lpp: unknown rhs");
              }
            }
            default:
              throw new Error("lpp: unknown lhs");
          }
        }
        return compareInternal(fn2, lhs2, new LppConstant(asBoolean(rhs2)));
      }
      return compareInternal(fn2, new LppConstant(asBoolean(lhs2)), rhs2);
    }
    const math = /* @__PURE__ */ new Map([
      [">", (a, b) => a > b],
      ["<", (a, b) => a < b],
      [">=", (a, b) => a >= b],
      ["<=", (a, b) => a <= b]
    ]);
    const fn = math.get(op);
    if (!fn) throw new Error("lpp: not implemented");
    return compareInternal(fn, lhs, rhs);
  }

  // src/core/helper/index.ts
  function processThenReturn(returnValue, resolve, reject) {
    if (returnValue instanceof LppReturn) {
      const value = returnValue.value;
      if (!(value instanceof LppConstant) || value.value !== null) {
        const then = asValue(value.get("then"));
        if (then instanceof LppFunction) {
          return async(function* () {
            const res = yield then.apply(value, [
              new LppFunction(({ args }) => {
                return async(function* () {
                  yield processThenReturn(
                    new LppReturn(args[0] ?? new LppConstant(null)),
                    resolve,
                    reject
                  );
                  return new LppReturn(new LppConstant(null));
                });
              }),
              new LppFunction(({ args }) => {
                reject(args[0] ?? new LppConstant(null));
                return new LppReturn(new LppConstant(null));
              })
            ]);
            return res instanceof LppException ? void reject(res.value) : void 0;
          });
        }
      }
      return void resolve(returnValue.value);
    }
    return void reject(returnValue.value);
  }
  function raise(res) {
    return res instanceof LppException ? res : new LppException(res.value);
  }

  // src/core/helper/prototype.ts
  function lookupPrototype(proto, name) {
    const cache = /* @__PURE__ */ new WeakSet();
    function lookupPrototypeInternal(proto2, name2) {
      if (proto2 instanceof LppObject) {
        const res = proto2.value.get(name2);
        if (res) {
          return res;
        } else {
          const constructor = asValue(proto2.get("constructor"));
          if (constructor instanceof LppFunction) {
            const v = asValue(constructor.get("prototype"));
            if (v instanceof LppObject) {
              if (cache.has(v)) return null;
              else cache.add(v);
              return lookupPrototypeInternal(v, name2);
            }
          }
        }
      }
      return null;
    }
    return lookupPrototypeInternal(proto, name);
  }
  function comparePrototype(prototype1, prototype2) {
    const cache = /* @__PURE__ */ new WeakSet();
    function comparePrototypeInternal(prototype12, prototype22) {
      if (prototype12 === prototype22) return true;
      else if (cache.has(prototype12)) return false;
      else cache.add(prototype12);
      const constructor1 = asValue(prototype12.get("constructor"));
      if (constructor1 instanceof LppFunction) {
        const v = asValue(constructor1.get("prototype"));
        if (v instanceof LppObject) return comparePrototypeInternal(v, prototype22);
      }
      return false;
    }
    return comparePrototypeInternal(prototype1, prototype2);
  }

  // src/core/type/object.ts
  var LppObject = class _LppObject extends LppValue {
    /**
     * Construct a object value.
     * @param value Object content.
     * @param constructor Constructor function. Defaults to Object.
     */
    constructor(value = /* @__PURE__ */ new Map(), constructor) {
      super();
      this.value = value;
      this.value = value ?? /* @__PURE__ */ new Map();
      if (constructor) this.value.set("constructor", constructor);
    }
    /**
     * Get a value.
     * @param key Value to get.
     * @returns Child object.
     */
    get(key) {
      if (key === "constructor") {
        return this.value.get(key) ?? global_default.Object;
      } else {
        const res = this.value.get(key);
        if (res) return new LppReference(this, key, res);
        const constructor = asValue(this.get("constructor"));
        if (!(constructor instanceof LppFunction))
          throw new Error(
            "lpp: unexpected constructor -- must be a LppFunction instance"
          );
        const proto = asValue(constructor.get("prototype"));
        if (!(proto instanceof _LppObject))
          return new LppReference(this, key, new LppConstant(null));
        const member = lookupPrototype(proto, key);
        if (member === null)
          return new LppReference(this, key, new LppConstant(null));
        return new LppReference(this, key, member);
      }
    }
    /**
     * Set a value.
     * @param key Key to set.
     * @param value Value to set.
     * @returns Value.
     */
    set(key, value) {
      this.value.set(key, value);
      return new LppReference(this, key, value);
    }
    /**
     * Detect whether a value exists.
     * @param key Key to detect.
     * @returns Whether the value exists.
     */
    has(key) {
      if (key === "constructor" || this.value.has(key)) return true;
      const constructor = asValue(this.get("constructor"));
      if (!(constructor instanceof LppFunction))
        throw new Error(
          "lpp: unexpected constructor -- must be a LppFunction instance"
        );
      const proto = asValue(constructor.get("prototype"));
      if (!(proto instanceof _LppObject)) return false;
      return lookupPrototype(proto, key) !== null;
    }
    /**
     * Delete a value from the object.
     * @param key Key to delete.
     * @returns Whether the value exists.
     */
    delete(key) {
      return this.value.delete(key);
    }
    /**
     * Detect whether a value is constructed from fn.
     * @param fn Function.
     * @returns Whether the value is constructed from fn.
     */
    instanceof(fn) {
      const constructor = this.get("constructor");
      const prototype1 = asValue(constructor.get("prototype"));
      const prototype2 = asValue(fn.get("prototype"));
      if (prototype1 instanceof _LppObject && prototype2 instanceof _LppObject)
        return comparePrototype(prototype1, prototype2);
      return false;
    }
    /**
     * @returns toString for visualReport.
     */
    toString() {
      return "<Lpp Object>";
    }
    /**
     * Do arithmetic operations.
     * @param op Binary operator.
     * @param rhs Right hand side of the operation.
     */
    calc(op, rhs) {
      if (rhs) {
        switch (op) {
          case "=": {
            throw new LppError("assignOfConstant");
          }
          case "+": {
            if (rhs instanceof _LppObject && !(rhs instanceof LppFunction)) {
              const ret = new _LppObject();
              for (const [key, value] of this.value.entries()) {
                if (key !== "constructor") ret.set(key, value);
              }
              for (const [key, value] of rhs.value.entries()) {
                if (key !== "constructor") ret.set(key, value);
              }
              return ret;
            }
            return new LppConstant(NaN);
          }
          case "==": {
            return new LppConstant(equal(this, rhs));
          }
          case "!=": {
            return new LppConstant(!equal(this, rhs));
          }
          case ">":
          case "<":
          case ">=":
          case "<=": {
            return new LppConstant(compare(this, op, rhs));
          }
          case "&&":
          case "||": {
            const left = asBoolean(this);
            const right = asBoolean(rhs);
            return new LppConstant(op === "&&" ? left && right : left || right);
          }
          case "instanceof": {
            if (rhs instanceof LppFunction) {
              return new LppConstant(this.instanceof(rhs));
            }
            throw new LppError("notCallable");
          }
          // (Pure) math operands
          case "*":
          case "**":
          case "-":
          case "/":
          case "%":
          case "<<":
          case ">>":
          case ">>>":
          case "&":
          case "|":
          case "^": {
            return new LppConstant(NaN);
          }
        }
      } else {
        switch (op) {
          case "delete": {
            throw new LppError("assignOfConstant");
          }
          case "!": {
            return new LppConstant(!asBoolean(this));
          }
          case "+":
          case "-":
          case "~": {
            return new LppConstant(NaN);
          }
        }
      }
      throw new Error("lpp: unknown operand");
    }
    /**
     * Create a new object, using an existing object as the prototype of the newly created object.
     * @param prototype Prototype.
     * @returns New object.
     */
    static create(prototype) {
      return new _LppObject(
        /* @__PURE__ */ new Map(),
        new LppFunction(() => new LppReturn(new LppConstant(null)), prototype)
      );
    }
    static assign(dest, ...args) {
      for (const v of args) {
        for (const [key, value] of v.value.entries()) {
          if (key !== "constructor") dest.value.set(key, value);
        }
      }
      return dest;
    }
  };

  // src/core/type/promise.ts
  var LppPromise = class _LppPromise extends LppObject {
    constructor(pm) {
      super(/* @__PURE__ */ new Map(), global_default.Promise);
      this.pm = pm;
    }
    /**
     * then() function.
     * @param resolveFn
     * @param rejectFn
     * @returns
     */
    done(resolveFn, rejectFn) {
      return _LppPromise.generate((resolve, reject) => {
        const rejectJS = (err) => reject(
          new LppConstant(err instanceof Error ? err.message : String(err))
        );
        void this.pm.then(
          (value) => {
            if (!(value instanceof LppValue)) {
              throw new Error("lpp: unknown result");
            }
            if (resolveFn) {
              return async(function* () {
                return processThenReturn(
                  yield resolveFn.apply(this, [value]),
                  resolve,
                  reject
                );
              }.bind(this));
            }
            return processThenReturn(new LppReturn(value), resolve, reject);
          },
          (err) => {
            if (!(err instanceof LppValue)) throw err;
            if (rejectFn) {
              return async(function* () {
                return processThenReturn(
                  yield rejectFn.apply(this, [err]),
                  resolve,
                  reject
                );
              }.bind(this));
            }
            return reject(err);
          }
        ).catch(rejectJS);
        return void 0;
      });
    }
    /**
     * catch() function.
     * @param rejectFn
     * @returns
     */
    error(rejectFn) {
      return _LppPromise.generate((resolve, reject) => {
        const rejectJS = (err) => reject(
          new LppConstant(err instanceof Error ? err.message : String(err))
        );
        void this.pm.catch((err) => {
          if (!(err instanceof LppValue)) throw err;
          return async(function* () {
            return processThenReturn(
              yield rejectFn.apply(this, [err]),
              resolve,
              reject
            );
          }.bind(this));
        }).catch(rejectJS);
        return void 0;
      });
    }
    static generate(fn) {
      let resolveFn;
      let rejectFn;
      resolveFn = rejectFn = () => {
        throw new Error("not initialized");
      };
      const pm = new Promise((resolve, reject) => {
        resolveFn = resolve;
        rejectFn = reject;
      });
      return async(function* () {
        yield fn(resolveFn, rejectFn);
        return new _LppPromise(pm);
      });
    }
  };

  // src/core/type/function.ts
  var LppHandle = class {
    constructor(fn, self, args) {
      this.fn = fn;
      this.self = self;
      this.args = args;
    }
  };
  var LppFunction = class _LppFunction extends LppObject {
    /**
     * Construct a function object.
     * @warning Do not use this function directly unless you know what you are doing! Use LppFunction.native instead.
     * @param caller Function to execute.
     * @param prototype Function prototype.
     */
    constructor(caller, prototype = new LppObject()) {
      super(/* @__PURE__ */ new Map(), void 0);
      this.caller = caller;
      this.value.set("prototype", prototype);
    }
    /**
     * Construct a native function.
     * @param caller Function to execute.
     * @param prototype Function prototype.
     * @returns Constructed function.
     */
    static native(caller, prototype) {
      function addNativeTraceback(exception, ctx) {
        if (exception instanceof LppException)
          exception.pushStack(
            new LppTraceback.NativeFn(ctx.fn, ctx.self, ctx.args)
          );
        return exception;
      }
      return new _LppFunction((ctx) => {
        return async(function* () {
          return addNativeTraceback(yield caller(ctx), ctx);
        });
      }, prototype);
    }
    /**
     * Get a value.
     * @param key Value to get.
     * @returns Child object.
     */
    get(key) {
      if (key === "constructor") {
        return global_default.Function;
      } else {
        const res = this.value.get(key);
        if (res) return new LppReference(this, key, res);
        const constructor = asValue(this.get("constructor"));
        if (!(constructor instanceof _LppFunction))
          throw new Error(
            "lpp: unexpected constructor -- must be a LppFunction instance"
          );
        const proto = asValue(constructor.get("prototype"));
        if (!(proto instanceof LppObject))
          return new LppReference(this, key, new LppConstant(null));
        const member = lookupPrototype(proto, key);
        if (member === null)
          return new LppReference(this, key, new LppConstant(null));
        return new LppReference(this, key, member);
      }
    }
    /**
     * Set a value.
     * @param key Key to set.
     * @param value Value to set.
     * @returns Value.
     */
    set(key, value) {
      this.value.set(key, value);
      return new LppReference(this, key, value);
    }
    /**
     * Detect whether a value exists.
     * @param key Key to detect.
     * @returns Whether the value exists.
     */
    has(key) {
      if (key === "constructor" || this.value.has(key)) return true;
      const constructor = asValue(this.get("constructor"));
      if (!(constructor instanceof _LppFunction))
        throw new Error(
          "lpp: unexpected constructor -- must be a LppFunction instance"
        );
      const proto = asValue(constructor.get("prototype"));
      if (!(proto instanceof LppObject)) return false;
      return lookupPrototype(proto, key) !== null;
    }
    /**
     * Delete a value from the object.
     * @param key Key to delete.
     * @returns Whether the value exists.
     */
    delete(key) {
      if (key === "prototype") {
        throw new LppError("assignOfConstant");
      }
      return this.value.delete(key);
    }
    /**
     * Call function with arguments.
     * @param self Function self object. Might be null.
     * @param args Function arguments.
     * @returns Return value.
     */
    apply(self, args) {
      return this.caller(new LppHandle(this, self, args));
    }
    /**
     * Do arithmetic operations.
     * @param op Binary operator.
     * @param rhs Right hand side of the operation.
     */
    calc(op, rhs) {
      if (rhs) {
        switch (op) {
          case "=": {
            throw new LppError("assignOfConstant");
          }
          case "==": {
            return new LppConstant(equal(this, rhs));
          }
          case "!=": {
            return new LppConstant(!equal(this, rhs));
          }
          case ">":
          case "<":
          case ">=":
          case "<=": {
            return new LppConstant(compare(this, op, rhs));
          }
          case "&&":
          case "||": {
            const left = asBoolean(this);
            const right = asBoolean(rhs);
            return new LppConstant(op === "&&" ? left && right : left || right);
          }
          case "instanceof": {
            if (rhs instanceof _LppFunction) {
              return new LppConstant(this.instanceof(rhs));
            }
            throw new LppError("notCallable");
          }
          // (Pure) math operands
          case "+":
          case "*":
          case "**":
          case "-":
          case "/":
          case "%":
          case "<<":
          case ">>":
          case ">>>":
          case "&":
          case "|":
          case "^": {
            return new LppConstant(NaN);
          }
        }
      } else {
        switch (op) {
          case "delete": {
            throw new LppError("assignOfConstant");
          }
          case "!": {
            return new LppConstant(!asBoolean(this));
          }
          case "+":
          case "-":
          case "~": {
            return new LppConstant(NaN);
          }
        }
      }
      throw new Error("lpp: unknown operand");
    }
    /**
     * Call function as a constructor.
     * @param args Function arguments.
     * @returns Return value.
     */
    construct(args) {
      if (this === global_default.Number || this === global_default.String || this === global_default.Boolean || this === global_default.Array || this === global_default.Function || this === global_default.Object)
        return this.apply(new LppConstant(null), args);
      const obj = this === global_default.Promise ? new LppPromise(new Promise(() => {
      })) : new LppObject(/* @__PURE__ */ new Map(), this);
      return async(function* () {
        const result = yield this.apply(obj, args);
        if (result instanceof LppException) return result;
        return new LppReturn(obj);
      }.bind(this));
    }
    /**
     * @returns toString for visualReport.
     */
    toString() {
      return "<Lpp Function>";
    }
  };

  // src/core/type/array.ts
  var LppArray = class _LppArray extends LppValue {
    /**
     * Construct an array object.
     * @param value Array of values.
     */
    constructor(value = []) {
      super();
      this.value = value;
    }
    /**
     * Get a value.
     * @param key Value to get.
     * @returns Child object.
     */
    get(key) {
      if (key === "constructor") {
        return global_default.Array;
      } else {
        const idx = parseInt(key, 10);
        if (idx >= 0) {
          const res = this.value[idx];
          if (res) return new LppReference(this, key, res);
          else return new LppReference(this, key, new LppConstant(null));
        } else {
          const constructor = asValue(this.get("constructor"));
          if (!(constructor instanceof LppFunction))
            throw new Error(
              "lpp: unexpected constructor -- must be a LppFunction instance"
            );
          const proto = asValue(constructor.get("prototype"));
          if (!(proto instanceof LppObject))
            return new LppReference(this, key, new LppConstant(null));
          const member = lookupPrototype(proto, key);
          if (member === null) throw new LppError("invalidIndex");
          return new LppReference(this, key, member);
        }
      }
    }
    /**
     * Set a value.
     * @param key Key to set.
     * @param value Value to set.
     * @returns Value.
     */
    set(key, value) {
      const idx = parseInt(key, 10);
      if (idx >= 0) {
        this.value[idx] = value;
        return new LppReference(this, key, value);
      } else throw new LppError("invalidIndex");
    }
    /**
     * Detect whether a value exists.
     * @param key Key to detect.
     * @returns Whether the value exists.
     */
    has(key) {
      if (key === "constructor") return true;
      const idx = parseInt(key, 10);
      if (idx >= 0 && idx in this.value) return true;
      const constructor = asValue(this.get("constructor"));
      if (!(constructor instanceof LppFunction))
        throw new Error(
          "lpp: unexpected constructor -- must be a LppFunction instance"
        );
      const proto = asValue(constructor.get("prototype"));
      if (!(proto instanceof LppObject)) return false;
      return lookupPrototype(proto, key) !== null;
    }
    /**
     * Delete a value from the object.
     * @param key Key to delete.
     * @returns Whether the value exists.
     */
    delete(key) {
      const idx = parseInt(key, 10);
      if (idx >= 0 && idx in this.value) {
        delete this.value[idx];
        return true;
      }
      return false;
    }
    /**
     * Detect whether a value is constructed from fn.
     * @param fn Function.
     * @returns Whether the value is constructed from fn.
     */
    instanceof(fn) {
      return fn === global_default.Array;
    }
    /**
     * @returns toString for visualReport.
     */
    toString() {
      return "<Lpp Array>";
    }
    /**
     * Do arithmetic operations.
     * @param op Binary operator.
     * @param rhs Right hand side of the operation.
     */
    calc(op, rhs) {
      if (rhs) {
        switch (op) {
          case "=": {
            throw new LppError("assignOfConstant");
          }
          case "+": {
            if (rhs instanceof _LppArray) {
              return new _LppArray(this.value.concat(rhs.value));
            }
            return new LppConstant(NaN);
          }
          case "*": {
            if (rhs instanceof LppConstant && (typeof rhs.value === "boolean" || typeof rhs.value === "number")) {
              const time = typeof rhs.value === "boolean" ? +rhs.value : rhs.value;
              if (Number.isInteger(time)) {
                const ret = new _LppArray();
                for (let i = 0; i < time; i++) {
                  ret.value = ret.value.concat(this.value);
                }
                return ret;
              }
            }
            return new LppConstant(NaN);
          }
          case "==": {
            return new LppConstant(equal(this, rhs));
          }
          case "!=": {
            return new LppConstant(!equal(this, rhs));
          }
          case ">":
          case "<":
          case ">=":
          case "<=": {
            return new LppConstant(compare(this, op, rhs));
          }
          case "&&":
          case "||": {
            const left = asBoolean(this);
            const right = asBoolean(rhs);
            return new LppConstant(op === "&&" ? left && right : left || right);
          }
          case "instanceof": {
            if (rhs instanceof LppFunction) {
              return new LppConstant(this.instanceof(rhs));
            }
            throw new LppError("notCallable");
          }
          // (Pure) math operands
          case "-":
          case "**":
          case "/":
          case "%":
          case "<<":
          case ">>":
          case ">>>":
          case "&":
          case "|":
          case "^": {
            return new LppConstant(NaN);
          }
        }
      } else {
        switch (op) {
          case "delete": {
            throw new LppError("assignOfConstant");
          }
          case "!": {
            return new LppConstant(!asBoolean(this));
          }
          case "+":
          case "-":
          case "~": {
            return new LppConstant(NaN);
          }
        }
      }
      throw new Error("lpp: unknown operand");
    }
  };

  // src/core/type/constant.ts
  var LppConstant = class _LppConstant extends LppValue {
    /**
     * Construct a value.
     * @param _value The stored value.
     */
    constructor(_value) {
      super();
      this._value = _value;
    }
    /**
     * @returns The stored value.
     */
    get value() {
      return this._value;
    }
    /**
     * Get a value.
     * @param key Value to get.
     * @returns Child object.
     */
    get(key) {
      if (this.value === null) throw new LppError("accessOfNull");
      if (key === "constructor") {
        switch (typeof this.value) {
          case "string":
            return global_default.String;
          case "number":
            return global_default.Number;
          case "boolean":
            return global_default.Boolean;
        }
      } else if (key === "prototype") {
        return new _LppConstant(null);
      } else {
        if (typeof this.value === "string") {
          const idx = parseInt(key);
          if (!isNaN(idx)) {
            const v = this.value[idx];
            return v !== void 0 ? new _LppConstant(v) : new _LppConstant(null);
          }
        }
        const constructor = asValue(this.get("constructor"));
        if (!(constructor instanceof LppFunction))
          throw new Error(
            "lpp: unexpected constructor -- must be a LppFunction instance"
          );
        const proto = asValue(constructor.get("prototype"));
        if (!(proto instanceof LppObject)) return new _LppConstant(null);
        const member = lookupPrototype(proto, key);
        if (member === null) return new _LppConstant(null);
        return new LppReference(this, key, member);
      }
    }
    /**
     * LppConstant instances are not able to set properties.
     */
    set() {
      throw new LppError("assignOfConstant");
    }
    /**
     * Detect whether a value exists.
     * @param key Key to detect.
     * @returns Whether the value exists.
     */
    has(key) {
      if (this.value === null) return false;
      if (key === "constructor") return true;
      const constructor = asValue(this.get("constructor"));
      if (!(constructor instanceof LppFunction))
        throw new Error(
          "lpp: unexpected constructor -- must be a LppFunction instance"
        );
      const proto = asValue(constructor.get("prototype"));
      if (!(proto instanceof LppObject)) return false;
      return lookupPrototype(proto, key) !== null;
    }
    /**
     * LppConstant instances are not able to set properties.
     */
    delete() {
      if (this.value === null) throw new LppError("accessOfNull");
      throw new LppError("assignOfConstant");
    }
    /**
     * Detect whether a value is constructed from fn.
     * @param fn Function.
     * @returns Whether the value is constructed from fn.
     */
    instanceof(fn) {
      if (this.value === null) return false;
      switch (typeof this.value) {
        case "string":
          return fn === global_default.String;
        case "number":
          return fn === global_default.Number;
        case "boolean":
          return fn === global_default.Boolean;
      }
    }
    /**
     * toString for visualReport.
     * @returns Human readable string.
     */
    toString() {
      return `${this.value}`;
    }
    /**
     * Do arithmetic operations.
     * @param op Binary operator.
     * @param rhs Right hand side of the operation.
     */
    calc(op, rhs) {
      if (rhs) {
        switch (op) {
          case "=": {
            throw new LppError("assignOfConstant");
          }
          case "+": {
            if (this.value !== null) {
              if (rhs instanceof _LppConstant) {
                if (rhs.value !== null)
                  return new _LppConstant(mathOp(this, op, rhs));
              }
            }
            return new _LppConstant(NaN);
          }
          case "*": {
            if (this.value !== null) {
              if (rhs instanceof _LppConstant) {
                if (typeof this.value === "string" && typeof rhs.value === "number") {
                  if (Number.isInteger(rhs.value))
                    return new _LppConstant(this.value.repeat(rhs.value));
                } else if (typeof this.value === "number" && typeof rhs.value === "string") {
                  if (Number.isInteger(this.value))
                    return new _LppConstant(rhs.value.repeat(this.value));
                }
                return new _LppConstant(mathOp(this, op, rhs));
              } else if (rhs instanceof LppArray && (typeof this.value === "boolean" || typeof this.value === "number")) {
                const time = typeof this.value === "boolean" ? +this.value : this.value;
                if (Number.isInteger(time)) {
                  const ret = new LppArray();
                  for (let i = 0; i < time; i++) {
                    ret.value = ret.value.concat(rhs.value);
                  }
                  return ret;
                }
              }
            }
            return new _LppConstant(NaN);
          }
          case "==": {
            return new _LppConstant(equal(this, rhs));
          }
          case "!=": {
            return new _LppConstant(!equal(this, rhs));
          }
          case ">":
          case "<":
          case ">=":
          case "<=": {
            return new _LppConstant(compare(this, op, rhs));
          }
          case "&&":
          case "||": {
            const left = asBoolean(this);
            const right = asBoolean(rhs);
            return new _LppConstant(op === "&&" ? left && right : left || right);
          }
          // (Pure) math operands
          case "-":
          case "**":
          case "/":
          case "%":
          case "<<":
          case ">>":
          case ">>>":
          case "&":
          case "|":
          case "^": {
            if (!(rhs instanceof _LppConstant) || this.value === null || rhs.value === null || typeof this.value === "string" || typeof rhs.value === "string")
              return new _LppConstant(NaN);
            return new _LppConstant(mathOp(this, op, rhs));
          }
          case "instanceof": {
            if (rhs instanceof LppFunction) {
              return new _LppConstant(this.instanceof(rhs));
            }
            throw new LppError("notCallable");
          }
        }
      } else {
        switch (op) {
          case "delete": {
            throw new LppError("assignOfConstant");
          }
          case "+": {
            if (!(typeof this.value === "boolean" || typeof this.value === "number" || typeof this.value === "string"))
              return new _LppConstant(NaN);
            return new _LppConstant(+this.value);
          }
          case "-": {
            if (!(typeof this.value === "boolean" || typeof this.value === "number" || typeof this.value === "string"))
              return new _LppConstant(NaN);
            return new _LppConstant(-this.value);
          }
          case "!": {
            return new _LppConstant(!asBoolean(this));
          }
          case "~": {
            if (!(typeof this.value === "boolean" || typeof this.value === "number" || typeof this.value === "string"))
              return new _LppConstant(NaN);
            const v = +this.value;
            if (isNaN(v)) return new _LppConstant(NaN);
            return new _LppConstant(~v);
          }
        }
      }
      throw new Error("lpp: unknown operand");
    }
  };

  // src/core/type/reference.ts
  var LppReference = class {
    /**
     * Construct a new LppChildObject object.
     * @param parent parent.
     * @param name key in parent.
     * @param value value.
     */
    constructor(parent, name, value) {
      this.name = name;
      this.value = value;
      this.parent = new WeakRef(parent);
      this.parentStrong = parent;
    }
    /**
     * Parent object (weak view for compatibility).
     */
    parent;
    /**
     * Strong reference to the parent object. A live LppReference must keep its
     * parent alive so `assign` / `delete` cannot fail spuriously after GC.
     * Cycles (parent -> reference -> parent) are still collectable by GC.
     */
    parentStrong;
    getParent() {
      const parent = this.parent.deref() ?? this.parentStrong;
      if (!parent) throw new LppError("assignOfConstant");
      return parent;
    }
    /**
     * Get a value.
     * @param key Value to get.
     * @param key Child object.
     */
    get(key) {
      return this.value.get(key);
    }
    /**
     * Set a value.
     * @param key Key to set.
     * @param value Value to set.
     * @returns Value.
     */
    set(key, value) {
      return this.value.set(key, value);
    }
    /**
     * Detect whether a value exists.
     * @param key Key to detect.
     * @returns Whether the value exists.
     */
    has(key) {
      return this.value.has(key);
    }
    /**
     * Delete a value from the object or just delete itself.
     * @param key Key to delete. May be undefined.
     * @returns Whether the value exists.
     */
    delete(key) {
      const parent = this.getParent();
      if (!key) {
        const res = parent.delete(this.name);
        this.parentStrong = void 0;
        return res;
      }
      return this.value.delete(key);
    }
    /**
     * Detect whether a value is constructed from fn.
     * @param fn Function.
     * @returns Whether the value is constructed from fn.
     */
    instanceof(fn) {
      return this.value.instanceof(fn);
    }
    /**
     * Assign current value.
     * @param value Value to set.
     * @returns New value.
     */
    assign(value) {
      const parent = this.getParent();
      parent.set(this.name, value);
      this.value = value;
      return this;
    }
    /**
     * toString for visualReport.
     * @returns Human readable string.
     */
    toString() {
      return this.value.toString();
    }
    /**
     * Do arithmetic operations.
     * @param op Binary operator.
     * @param rhs Right hand side of the operation.
     */
    calc(op, rhs) {
      if (op === "=" && rhs) {
        return this.assign(rhs);
      } else if (op === "delete" && !rhs) {
        return new LppConstant(this.delete());
      }
      return this.value.calc(op, rhs);
    }
  };

  // src/core/context.ts
  var LppReturn = class {
    /**
     * Construct a new LppReturn instance.
     * @param value Result.
     */
    constructor(value) {
      this.value = value;
      this.value = value;
    }
  };
  var LppException = class {
    /**
     * Construct a new LppException instance.
     * @param value Result.
     */
    constructor(value) {
      this.value = value;
      this.stack = [];
    }
    /**
     * Traceback.
     */
    stack;
    /**
     * Push stack into traceback.
     * @param stack Current stack.
     */
    pushStack(stack) {
      this.stack.push(stack);
    }
  };
  var LppTraceback;
  ((LppTraceback3) => {
    class Base {
    }
    LppTraceback3.Base = Base;
    class NativeFn extends Base {
      /**
       * Construct a traceback object.
       * @param fn Called function.
       * @param self Self.
       * @param args Arguments.
       */
      constructor(fn, self, args) {
        super();
        this.fn = fn;
        this.self = self;
        this.args = args;
      }
      toString() {
        return "<Native Function>";
      }
    }
    LppTraceback3.NativeFn = NativeFn;
  })(LppTraceback || (LppTraceback = {}));
  var LppClosure = class extends LppValue {
    value = /* @__PURE__ */ new Map();
    /**
     * Get a value.
     * @param key Value to get.
     * @returns Child object.
     */
    get(key) {
      return new LppReference(
        this,
        key,
        this.value.get(key) ?? new LppConstant(null)
      );
    }
    /**
     * Set a value.
     * @param key Key to set.
     * @param value Value to set.
     * @returns Value.
     */
    set(key, value) {
      this.value.set(key, value);
      return new LppReference(this, key, value);
    }
    /**
     * Detect whether a value exists.
     * @param key Key to detect.
     * @returns Whether the value exists.
     */
    has(key) {
      return this.value.has(key);
    }
    /**
     * Delete a value from the object.
     * @param key Key to delete.
     * @returns Whether the value exists.
     */
    delete(key) {
      return this.value.delete(key);
    }
    instanceof() {
      throw new Error("lpp: invalid usage of instanceof on LppClosure");
    }
    toString() {
      return "<Lpp Closure>";
    }
    calc() {
      throw new Error("lpp: invalid usage of calc on LppClosure");
    }
    constructor() {
      super();
    }
  };
  var LppContext = class {
    /**
     * Construct a new context.
     * @param parent Parent closure.
     * @param callback Callback for return / exception.
     */
    constructor(parent, callback) {
      this.parent = parent;
      this.callback = callback;
      this.closure = new LppClosure();
      this.parent = parent;
    }
    /**
     * Closure.
     */
    closure = new LppClosure();
    /**
     * Callback wrapper.
     * @param value Exception.
     */
    resolve(value) {
      const callback = this.callback;
      this.callback = () => {
      };
      callback(value);
    }
    /**
     * Get variable.
     * @param name Variable name.
     * @returns Variable result.
     */
    get(name) {
      if (this.closure.has(name)) return this.closure.get(name);
      else return this.parent ? this.parent.get(name) : this.closure.get(name);
    }
    /**
     * Unwind to a parent function context.
     * @returns Result.
     */
    unwind() {
      return this.parent ? this.parent.unwind() : null;
    }
  };
  var LppFunctionContext = class extends LppContext {
    /**
     * @param parent Parent context.
     * @param self Self object.
     * @param callback Callback for return / exception.
     */
    constructor(parent, self, callback) {
      super(parent, callback);
      this.self = self;
    }
    /**
     * Unwind to a parent function context.
     * @returns Result.
     */
    unwind() {
      return this;
    }
  };
  var LppAsyncFunctionContext = class extends LppFunctionContext {
    promise;
    detach() {
      if (!this.promise) {
        let resolveFn;
        let rejectFn;
        resolveFn = rejectFn = () => {
          throw new Error("not initialized");
        };
        const pm = new Promise((resolve, reject) => {
          resolveFn = resolve;
          rejectFn = reject;
        });
        this.promise = {
          promise: pm,
          resolve: resolveFn,
          reject: rejectFn
        };
        this.resolve(new LppReturn(new LppPromise(pm)));
      }
    }
  };

  // src/core/global/type/Array.ts
  function Array_default(global2) {
    global2.Array = LppFunction.native(
      ({ args }) => {
        function convertToArray(args2) {
          if (args2.length < 1) return new LppArray();
          if (args2.length === 1 && args2[0] instanceof LppArray) {
            return args2[0];
          }
          return new LppArray(args2);
        }
        return new LppReturn(convertToArray(args));
      },
      new LppObject(
        /* @__PURE__ */ new Map([
          [
            "length",
            LppFunction.native(({ self }) => {
              if (!(self instanceof LppArray)) {
                return async(function* () {
                  return raise(
                    yield global2.IllegalInvocationError.construct([])
                  );
                });
              }
              return new LppReturn(new LppConstant(self.value.length));
            })
          ],
          [
            "slice",
            LppFunction.native(({ self, args }) => {
              return async(function* () {
                if (!(self instanceof LppArray)) {
                  return raise(
                    yield global2.IllegalInvocationError.construct([])
                  );
                }
                const start = args[0];
                const end = args[1];
                if (start && !(start instanceof LppConstant) || end && !(end instanceof LppConstant)) {
                  return raise(
                    yield global2.IllegalInvocationError.construct([])
                  );
                }
                return new LppReturn(
                  new LppArray(
                    self.value.slice(
                      start?.value ?? void 0,
                      end?.value ?? void 0
                    )
                  )
                );
              });
            })
          ],
          [
            "map",
            LppFunction.native(({ self, args }) => {
              return async(function* () {
                if (!(self instanceof LppArray) || !(args[0] instanceof LppFunction)) {
                  return raise(
                    yield global2.IllegalInvocationError.construct([])
                  );
                }
                const result = new LppArray();
                const predict = args[0];
                for (const [k, v] of self.value.entries()) {
                  const res = yield predict.apply(self, [
                    v ?? new LppConstant(null),
                    new LppConstant(k)
                  ]);
                  if (res instanceof LppException) return res;
                  else result.value.push(res.value);
                }
                return new LppReturn(result);
              });
            })
          ],
          [
            "every",
            LppFunction.native(({ self, args }) => {
              return async(function* () {
                if (!(self instanceof LppArray) || !(args[0] instanceof LppFunction)) {
                  return raise(
                    yield global2.IllegalInvocationError.construct([])
                  );
                }
                const predict = args[0];
                for (const [k, v] of self.value.entries()) {
                  const res = yield predict.apply(self, [
                    v ?? new LppConstant(null),
                    new LppConstant(k)
                  ]);
                  if (res instanceof LppException) return res;
                  else if (!asBoolean(res.value)) {
                    return new LppReturn(new LppConstant(false));
                  }
                }
                return new LppReturn(new LppConstant(true));
              });
            })
          ],
          [
            "any",
            LppFunction.native(({ self, args }) => {
              return async(function* () {
                if (!(self instanceof LppArray) || !(args[0] instanceof LppFunction)) {
                  return raise(
                    yield global2.IllegalInvocationError.construct([])
                  );
                }
                const predict = args[0];
                for (const [k, v] of self.value.entries()) {
                  const res = yield predict.apply(self, [
                    v ?? new LppConstant(null),
                    new LppConstant(k)
                  ]);
                  if (res instanceof LppException) return res;
                  else if (asBoolean(res.value)) {
                    return new LppReturn(new LppConstant(true));
                  }
                }
                return new LppReturn(new LppConstant(false));
              });
            })
          ]
        ])
      )
    );
  }

  // src/core/global/type/Boolean.ts
  function Boolean_default(global2) {
    global2.Boolean = LppFunction.native(({ args }) => {
      if (args.length < 1) return new LppReturn(new LppConstant(false));
      return new LppReturn(new LppConstant(asBoolean(args[0])));
    }, new LppObject(/* @__PURE__ */ new Map()));
  }

  // src/core/global/type/Number.ts
  function Number_default(global2) {
    global2.Number = LppFunction.native(({ args }) => {
      function convertToNumber(args2) {
        if (args2.length < 1) return new LppConstant(0);
        const v = args2[0];
        if (v instanceof LppConstant) {
          if (v.value === null) return new LppConstant(0);
          switch (typeof v.value) {
            case "string":
              return new LppConstant(globalThis.Number(v.value));
            case "number":
              return new LppConstant(v.value);
            case "boolean":
              return v.value ? new LppConstant(1) : new LppConstant(0);
          }
        } else if (v instanceof LppFunction) {
          return new LppConstant(NaN);
        } else if (v instanceof LppObject) {
          return new LppConstant(NaN);
        }
        return new LppConstant(NaN);
      }
      return new LppReturn(convertToNumber(args));
    }, new LppObject(/* @__PURE__ */ new Map()));
    global2.Number.set("EPLISON", new LppConstant(globalThis.Number.EPSILON));
    global2.Number.set("MAX_VALUE", new LppConstant(globalThis.Number.MAX_VALUE));
    global2.Number.set(
      "MAX_SAFE_INTEGER",
      new LppConstant(globalThis.Number.MAX_SAFE_INTEGER)
    );
    global2.Number.set("MIN_VALUE", new LppConstant(globalThis.Number.MIN_VALUE));
    global2.Number.set(
      "MIN_SAFE_INTEGER",
      new LppConstant(globalThis.Number.MIN_SAFE_INTEGER)
    );
    global2.Number.set(
      "isNaN",
      LppFunction.native(({ args }) => {
        return new LppReturn(
          new LppConstant(
            args.length > 0 && args[0] instanceof LppConstant && globalThis.Number.isNaN(args[0].value)
          )
        );
      })
    );
    global2.Number.set(
      "isFinite",
      LppFunction.native(({ args }) => {
        return new LppReturn(
          new LppConstant(
            args.length > 0 && args[0] instanceof LppConstant && globalThis.Number.isFinite(args[0].value)
          )
        );
      })
    );
    global2.Number.set(
      "isSafeInteger",
      LppFunction.native(({ args }) => {
        return new LppReturn(
          new LppConstant(
            args.length > 0 && args[0] instanceof LppConstant && globalThis.Number.isSafeInteger(args[0].value)
          )
        );
      })
    );
    global2.Number.set("EPSILON", new LppConstant(globalThis.Number.EPSILON));
  }

  // src/core/global/type/Object.ts
  function Object_default(global2) {
    const Object2 = global2.Object = LppFunction.native(({ args }) => {
      function convertToObject(args2) {
        if (args2.length < 1) return new LppObject();
        return args2[0];
      }
      return new LppReturn(convertToObject(args));
    }, new LppObject(/* @__PURE__ */ new Map()));
    Object2.set(
      "create",
      LppFunction.native(({ args }) => {
        return async(function* () {
          if (args.length !== 1 || !(args[0] instanceof LppObject))
            return raise(
              yield global2.IllegalInvocationError.construct([])
            );
          return new LppReturn(LppObject.create(args[0]));
        });
      })
    );
  }

  // src/core/global/type/String.ts
  function String_default(global2) {
    global2.String = LppFunction.native(
      ({ args }) => {
        function convertToString(args2) {
          if (args2.length < 1) return new LppConstant("");
          const v = args2[0];
          return new LppConstant(v.toString());
        }
        return new LppReturn(convertToString(args));
      },
      new LppObject(
        /* @__PURE__ */ new Map([
          [
            "length",
            LppFunction.native(({ self }) => {
              if (self instanceof LppConstant && typeof self.value === "string") {
                return new LppReturn(new LppConstant(self.value.length));
              }
              return async(function* () {
                return raise(
                  yield global2.IllegalInvocationError.construct(
                    []
                  )
                );
              });
            })
          ]
        ])
      )
    );
  }

  // src/core/global/type/Function.ts
  function Function_default(global2) {
    const base = asValue(global2.Object.get("prototype"));
    if (!(base instanceof LppObject))
      throw new Error("lpp: unexpected prototype -- should be Object");
    global2.Function = LppFunction.native(
      ({ args }) => {
        if (args.length < 1)
          return new LppReturn(
            new LppFunction(() => {
              return new LppReturn(new LppConstant(null));
            })
          );
        if (args[0] instanceof LppFunction) return new LppReturn(args[0]);
        return async(function* () {
          return raise(
            yield global2.IllegalInvocationError.construct([])
          );
        });
      },
      LppObject.assign(
        LppObject.create(base),
        new LppObject(
          /* @__PURE__ */ new Map([
            [
              "bind",
              LppFunction.native(({ self, args }) => {
                if (!(self instanceof LppFunction) || args.length < 1) {
                  return async(function* () {
                    return raise(
                      yield global2.IllegalInvocationError.construct([])
                    );
                  });
                }
                const selfArg = args[0];
                return new LppReturn(
                  new LppFunction((ctx) => {
                    return self.apply(selfArg, ctx.args);
                  })
                );
              })
            ]
          ])
        )
      )
    );
  }

  // src/core/global/type/Promise.ts
  function processPromise(self, res) {
    self.pm = res.pm;
    return new LppReturn(new LppConstant(null));
  }
  function Promise_default(global2) {
    global2.Promise = LppFunction.native(
      ({ self, args }) => {
        if (self instanceof LppPromise && args.length > 0 && args[0] instanceof LppFunction) {
          const fn = args[0];
          return async(function* () {
            return processPromise(
              self,
              yield LppPromise.generate((resolve, reject) => {
                return async(function* () {
                  yield fn.apply(self, [
                    new LppFunction(({ args: args2 }) => {
                      return async(function* () {
                        yield processThenReturn(
                          new LppReturn(args2[0] ?? new LppConstant(null)),
                          resolve,
                          reject
                        );
                        return new LppReturn(new LppConstant(null));
                      });
                    }),
                    new LppFunction(({ args: args2 }) => {
                      reject(args2[0] ?? new LppConstant(null));
                      return new LppReturn(new LppConstant(null));
                    })
                  ]);
                  return void 0;
                });
              })
            );
          });
        } else {
          return async(function* () {
            return raise(
              yield global2.IllegalInvocationError.construct(
                []
              )
            );
          });
        }
      },
      new LppObject(
        /* @__PURE__ */ new Map([
          [
            "then",
            LppFunction.native(({ self, args }) => {
              if (self instanceof LppPromise) {
                return new LppReturn(
                  self.done(
                    args[0] instanceof LppFunction ? args[0] : void 0,
                    args[1] instanceof LppFunction ? args[1] : void 0
                  )
                );
              } else {
                return async(function* () {
                  return raise(
                    yield global2.IllegalInvocationError.construct([])
                  );
                });
              }
            })
          ],
          [
            "catch",
            LppFunction.native(({ self, args }) => {
              if (self instanceof LppPromise && args.length > 0 && args[0] instanceof LppFunction) {
                return new LppReturn(self.error(args[0]));
              } else {
                return async(function* () {
                  return raise(
                    yield global2.IllegalInvocationError.construct([])
                  );
                });
              }
            })
          ]
        ])
      )
    );
    global2.Promise.set(
      "resolve",
      LppFunction.native(({ args }) => {
        return async(function* () {
          return new LppReturn(
            yield LppPromise.generate((resolve, reject) => {
              return async(function* () {
                yield processThenReturn(
                  new LppReturn(args[0] ?? new LppConstant(null)),
                  resolve,
                  reject
                );
                return void 0;
              });
            })
          );
        });
      })
    );
    global2.Promise.set(
      "reject",
      LppFunction.native(({ args }) => {
        return new LppReturn(
          new LppPromise(
            globalThis.Promise.reject(args[0] ?? new LppConstant(null))
          )
        );
      })
    );
  }

  // src/core/global/type/index.ts
  function type_default(global2) {
    Number_default(global2);
    Boolean_default(global2);
    String_default(global2);
    Array_default(global2);
    Object_default(global2);
    Function_default(global2);
    Promise_default(global2);
  }

  // src/core/global/error/Error.ts
  function Error_default(global2) {
    const Error2 = global2.Error = LppFunction.native(({ self, args }) => {
      if (self.instanceof(Error2)) {
        self.set("value", args[0] ?? new LppConstant(null));
        self.set("stack", new LppConstant(null));
        return new LppReturn(new LppArray());
      } else {
        return async(function* () {
          return raise(
            yield global2.IllegalInvocationError.construct([])
          );
        });
      }
    }, new LppObject(/* @__PURE__ */ new Map()));
  }

  // src/core/global/error/IllegalInvocationError.ts
  function IllegalInvocationError_default(global2) {
    const base = asValue(global2.Error.get("prototype"));
    if (!(base instanceof LppObject))
      throw new Error("lpp: unexpected prototype -- should be Object");
    const IllegalInvocationError = global2.IllegalInvocationError = LppFunction.native(({ self, args }) => {
      if (self.instanceof(IllegalInvocationError)) {
        return async(function* () {
          const v = yield global2.Error.apply(self, args);
          if (v instanceof LppException) return v;
          return new LppReturn(new LppConstant(null));
        });
      } else {
        return async(function* () {
          return raise(yield IllegalInvocationError.construct([]));
        });
      }
    }, LppObject.create(base));
  }

  // src/core/global/error/SyntaxError.ts
  function SyntaxError_default(global2) {
    const base = asValue(global2.Error.get("prototype"));
    if (!(base instanceof LppObject))
      throw new Error("lpp: unexpected prototype -- should be Object");
    const SyntaxError = global2.SyntaxError = LppFunction.native(
      ({ self, args }) => {
        if (self.instanceof(SyntaxError)) {
          return async(function* () {
            const v = yield global2.Error.apply(self, args);
            if (v instanceof LppException) return v;
            return new LppReturn(new LppConstant(null));
          });
        } else {
          return async(function* () {
            return raise(
              yield global2.IllegalInvocationError.construct([])
            );
          });
        }
      },
      LppObject.create(base)
    );
  }

  // src/core/global/error/index.ts
  function error_default(global2) {
    Error_default(global2);
    IllegalInvocationError_default(global2);
    SyntaxError_default(global2);
  }

  // src/core/ffi/index.ts
  var ffi_exports = {};
  __export(ffi_exports, {
    fromObject: () => fromObject,
    toObject: () => toObject
  });
  function toObject(value) {
    const map = /* @__PURE__ */ new WeakMap();
    function deserializeInternal(value2) {
      if (value2 instanceof LppConstant) return value2.value;
      if (value2 instanceof LppArray) {
        const cache = map.get(value2);
        if (cache) return cache;
        const res = value2.value.map((v) => v ? deserializeInternal(v) : null);
        map.set(value2, res);
        return res;
      }
      if (value2 instanceof LppObject) {
        const cache = map.get(value2);
        if (cache) return cache;
        const res = {};
        for (const [k, v] of value2.value.entries()) {
          if (k === "constructor") continue;
          res[k] = deserializeInternal(v);
        }
        map.set(value2, res);
        return res;
      }
      return null;
    }
    return deserializeInternal(value);
  }
  function fromObject(value) {
    const map = /* @__PURE__ */ new WeakMap();
    function serializeInternal(value2) {
      if (value2 === null || value2 === void 0) return new LppConstant(null);
      switch (typeof value2) {
        case "string":
        case "number":
        case "boolean":
          return new LppConstant(value2);
        case "object": {
          const v = map.get(value2);
          if (v) return v;
          if (value2 instanceof globalThis.Array) {
            const res = new LppArray(value2.map((value3) => serializeInternal(value3)));
            map.set(value2, res);
            return res;
          }
          const obj = new LppObject();
          for (const [k, v2] of globalThis.Object.entries(value2)) {
            obj.set(k, serializeInternal(v2));
          }
          map.set(value2, obj);
          return obj;
        }
      }
      return new LppConstant(null);
    }
    return serializeInternal(value);
  }

  // src/core/global/JSON.ts
  function JSON_default(global2) {
    global2.JSON = new LppObject(
      /* @__PURE__ */ new Map([
        [
          "parse",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "string")) {
              return async(function* () {
                return raise(
                  yield global2.SyntaxError.construct([
                    new LppConstant("Invalid JSON")
                  ])
                );
              });
            }
            try {
              return new LppReturn(
                fromObject(globalThis.JSON.parse(args[0].value))
              );
            } catch (e) {
              return async(function* () {
                if (e instanceof globalThis.Error) {
                  return raise(
                    yield global2.SyntaxError.construct([
                      new LppConstant(e.message)
                    ])
                  );
                }
                throw e;
              });
            }
          })
        ],
        [
          "stringify",
          LppFunction.native(({ args }) => {
            if (args.length < 1) {
              return async(function* () {
                return raise(
                  yield global2.SyntaxError.construct([
                    new LppConstant("Invalid value")
                  ])
                );
              });
            }
            try {
              return new LppReturn(
                new LppConstant(globalThis.JSON.stringify(toObject(args[0])))
              );
            } catch (e) {
              return async(function* () {
                if (e instanceof globalThis.Error) {
                  return raise(
                    yield global2.SyntaxError.construct([
                      new LppConstant(e.message)
                    ])
                  );
                }
                throw e;
              });
            }
          })
        ]
      ])
    );
  }

  // src/core/global/Math.ts
  function Math_default(global2) {
    global2.Math = new LppObject(
      /* @__PURE__ */ new Map([
        ["E", new LppConstant(globalThis.Math.E)],
        ["PI", new LppConstant(globalThis.Math.PI)],
        [
          "sin",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.sin(args[0].value))
            );
          })
        ],
        [
          "sinh",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.sinh(args[0].value))
            );
          })
        ],
        [
          "asin",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.asin(args[0].value))
            );
          })
        ],
        [
          "asinh",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.asinh(args[0].value))
            );
          })
        ],
        [
          "cos",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.cos(args[0].value))
            );
          })
        ],
        [
          "cosh",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.cosh(args[0].value))
            );
          })
        ],
        [
          "acos",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.acos(args[0].value))
            );
          })
        ],
        [
          "acosh",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.acosh(args[0].value))
            );
          })
        ],
        [
          "tan",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.tan(args[0].value))
            );
          })
        ],
        [
          "tanh",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.tanh(args[0].value))
            );
          })
        ],
        [
          "atan",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.atan(args[0].value))
            );
          })
        ],
        [
          "atanh",
          LppFunction.native(({ args }) => {
            if (args.length < 1 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.atanh(args[0].value))
            );
          })
        ],
        [
          "atan2",
          LppFunction.native(({ args }) => {
            if (args.length < 2 || !(args[0] instanceof LppConstant) || !(typeof args[0].value === "number") || !(args[1] instanceof LppConstant) || !(typeof args[0].value === "number")) {
              return new LppReturn(new LppConstant(NaN));
            }
            return new LppReturn(
              new LppConstant(globalThis.Math.atan2(args[0].value, args[1].value))
            );
          })
        ],
        [
          "random",
          LppFunction.native(() => {
            return new LppReturn(new LppConstant(globalThis.Math.random()));
          })
        ]
      ])
    );
  }

  // src/core/canvas/stage.ts
  var DEFAULT_STYLE = {
    fill: "#ffffff",
    stroke: "#000000",
    lineWidth: 1,
    alpha: 1,
    font: "sans-serif",
    size: 16,
    align: "center",
    baseline: "middle",
    bold: false,
    dash: [],
    close: true,
    radius: 0
  };
  var DEFAULT_COSTUME_OPTIONS = {
    x: 0,
    y: 0,
    scale: 1,
    rotation: 0,
    alpha: 1,
    flipX: false,
    flipY: false,
    smooth: true
  };
  var stageOverlays = /* @__PURE__ */ new WeakMap();
  var coordMode = "scratch";
  var defaultStyle = { ...DEFAULT_STYLE };
  var costumeCache = /* @__PURE__ */ new WeakMap();
  var lastTargetId = null;
  function setActiveTarget(target) {
    lastTargetId = target && typeof target.id === "string" ? target.id : null;
  }
  function getActiveTarget() {
    const runtime = globalThis.vm?.runtime;
    if (!runtime) return null;
    const activeThread = runtime.sequencer?.activeThread;
    if (activeThread?.target) return activeThread.target;
    if (lastTargetId && typeof runtime.getTargetById === "function") {
      const target = runtime.getTargetById(lastTargetId);
      if (target) return target;
      lastTargetId = null;
    }
    if (runtime._editingTarget) return runtime._editingTarget;
    if (typeof runtime.getTargetForStage === "function") {
      return runtime.getTargetForStage();
    }
    return null;
  }
  function getStageCanvas() {
    const canvas = globalThis.vm?.runtime?.renderer?.canvas;
    if (!canvas) throw new Error("Canvas: stage renderer is not ready");
    return canvas;
  }
  function syncOverlay(stage, overlayCanvas) {
    const parent = overlayCanvas.parentElement;
    if (parent && parent !== stage) {
      const parentRect = parent.getBoundingClientRect();
      const stageRect2 = stage.getBoundingClientRect();
      overlayCanvas.style.left = `${stageRect2.left - parentRect.left}px`;
      overlayCanvas.style.top = `${stageRect2.top - parentRect.top}px`;
      overlayCanvas.style.width = `${stageRect2.width}px`;
      overlayCanvas.style.height = `${stageRect2.height}px`;
    }
    const w = stage.width || 480;
    const h = stage.height || 360;
    if (overlayCanvas.width !== w) overlayCanvas.width = w;
    if (overlayCanvas.height !== h) overlayCanvas.height = h;
  }
  function ensureCanvas() {
    const stage = getStageCanvas();
    const parent = stage.parentElement ?? stage;
    let overlayCanvas = stageOverlays.get(stage);
    if (!overlayCanvas || overlayCanvas.parentElement !== parent) {
      if (overlayCanvas) overlayCanvas.remove();
      overlayCanvas = document.createElement("canvas");
      overlayCanvas.className = "lpp-canvas-overlay";
      overlayCanvas.dataset.lppCanvas = "stage";
      overlayCanvas.style.position = "absolute";
      overlayCanvas.style.pointerEvents = "none";
      overlayCanvas.style.zIndex = "10";
      if (parent !== stage && typeof getComputedStyle === "function" && getComputedStyle(parent).position === "static") {
        parent.style.position = "relative";
      }
      parent.appendChild(overlayCanvas);
      stageOverlays.set(stage, overlayCanvas);
    }
    syncOverlay(stage, overlayCanvas);
    const ctx = overlayCanvas.getContext("2d");
    if (!ctx) throw new Error("Canvas: unable to acquire 2d context");
    return { canvas: overlayCanvas, ctx };
  }
  function getMetrics() {
    const { canvas, ctx } = ensureCanvas();
    return {
      canvas,
      ctx,
      sx: (canvas.width || 480) / 480,
      sy: (canvas.height || 360) / 360
    };
  }
  function getStageInfo() {
    const m = getMetrics();
    return {
      width: m.canvas.width,
      height: m.canvas.height,
      scaleX: m.sx,
      scaleY: m.sy
    };
  }
  function clearCanvas() {
    const { canvas, ctx } = ensureCanvas();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    return true;
  }
  function setVisible(visible) {
    const { canvas } = ensureCanvas();
    const next = visible ?? canvas.style.display !== "none";
    canvas.style.display = next ? "" : "none";
    return next;
  }
  function setOpacity(opacity) {
    const { canvas } = ensureCanvas();
    const clamped = Math.max(0, Math.min(1, Number(opacity) || 0));
    canvas.style.opacity = String(clamped);
    return clamped;
  }
  function setZIndex(zIndex) {
    const { canvas } = ensureCanvas();
    const value = Math.trunc(Number(zIndex) || 0);
    canvas.style.zIndex = String(value);
    return value;
  }
  function setCoordMode(mode) {
    if (mode === "scratch" || mode === "pixel") coordMode = mode;
    return coordMode;
  }
  function getDefaultStyle() {
    return { ...defaultStyle, dash: [...defaultStyle.dash] };
  }
  function setDefaultStyle(partial) {
    defaultStyle = { ...defaultStyle, ...partial };
    return getDefaultStyle();
  }
  function resetDefaultStyle() {
    defaultStyle = { ...DEFAULT_STYLE, dash: [] };
    return getDefaultStyle();
  }
  function mergeStyle(partial) {
    const base = getDefaultStyle();
    if (typeof partial === "number") {
      base.alpha = Math.max(0, Math.min(1, partial));
      return base;
    }
    if (partial && typeof partial === "object") {
      return { ...base, ...partial };
    }
    return base;
  }
  function resolveStyle(override) {
    return mergeStyle(override);
  }
  function toPoint(x, y, m) {
    if (coordMode === "pixel") return [x, y];
    return [(x + 240) * m.sx, (180 - y) * m.sy];
  }
  function toLengthX(v, m) {
    return coordMode === "pixel" ? v : v * m.sx;
  }
  function toLengthY(v, m) {
    return coordMode === "pixel" ? v : v * m.sy;
  }
  function applyPaintStyle(ctx, style, m) {
    ctx.globalAlpha = Math.max(0, Math.min(1, Number(style.alpha) || 0));
    ctx.fillStyle = style.fill && style.fill !== "none" ? style.fill : "transparent";
    ctx.strokeStyle = style.stroke && style.stroke !== "none" ? style.stroke : "transparent";
    const lw = Number(style.lineWidth) || 0;
    ctx.lineWidth = coordMode === "pixel" ? lw : lw * ((m.sx + m.sy) / 2);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const dash = Array.isArray(style.dash) ? style.dash : [];
    ctx.setLineDash(
      coordMode === "pixel" ? dash : dash.map((v) => v * ((m.sx + m.sy) / 2))
    );
  }
  function paintPath(ctx, style) {
    if (style.fill && style.fill !== "none") ctx.fill();
    if (style.stroke && style.stroke !== "none" && (Number(style.lineWidth) || 0) > 0) {
      ctx.stroke();
    }
  }
  function drawRect(x, y, w, h, radius = 0, override) {
    const m = getMetrics();
    const style = resolveStyle(override);
    const [cx, cy] = toPoint(x, y, m);
    const pw = Math.abs(toLengthX(w, m));
    const ph = Math.abs(toLengthY(h, m));
    const r = Math.max(0, Math.min(Math.abs(toLengthX(radius, m)), pw / 2, ph / 2));
    const left = cx - pw / 2;
    const top = cy - ph / 2;
    m.ctx.save();
    applyPaintStyle(m.ctx, style, m);
    m.ctx.beginPath();
    if (r > 0 && typeof m.ctx.roundRect === "function") {
      m.ctx.roundRect(left, top, pw, ph, r);
    } else if (r > 0) {
      m.ctx.moveTo(left + r, top);
      m.ctx.lineTo(left + pw - r, top);
      m.ctx.quadraticCurveTo(left + pw, top, left + pw, top + r);
      m.ctx.lineTo(left + pw, top + ph - r);
      m.ctx.quadraticCurveTo(left + pw, top + ph, left + pw - r, top + ph);
      m.ctx.lineTo(left + r, top + ph);
      m.ctx.quadraticCurveTo(left, top + ph, left, top + ph - r);
      m.ctx.lineTo(left, top + r);
      m.ctx.quadraticCurveTo(left, top, left + r, top);
      m.ctx.closePath();
    } else {
      m.ctx.rect(left, top, pw, ph);
    }
    paintPath(m.ctx, style);
    m.ctx.restore();
    return true;
  }
  function drawCircle(x, y, r, override) {
    const m = getMetrics();
    const style = resolveStyle(override);
    const [cx, cy] = toPoint(x, y, m);
    const rx = Math.abs(coordMode === "pixel" ? r : r * m.sx);
    const ry = Math.abs(coordMode === "pixel" ? r : r * m.sy);
    m.ctx.save();
    applyPaintStyle(m.ctx, style, m);
    m.ctx.beginPath();
    m.ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    paintPath(m.ctx, style);
    m.ctx.restore();
    return true;
  }
  function drawEllipse(x, y, rx, ry, override) {
    const m = getMetrics();
    const style = resolveStyle(override);
    const [cx, cy] = toPoint(x, y, m);
    m.ctx.save();
    applyPaintStyle(m.ctx, style, m);
    m.ctx.beginPath();
    m.ctx.ellipse(
      cx,
      cy,
      Math.abs(toLengthX(rx, m)),
      Math.abs(toLengthY(ry, m)),
      0,
      0,
      Math.PI * 2
    );
    paintPath(m.ctx, style);
    m.ctx.restore();
    return true;
  }
  function drawArc(x, y, r, startDeg, endDeg, override) {
    const m = getMetrics();
    const style = resolveStyle(override);
    const [cx, cy] = toPoint(x, y, m);
    const rx = Math.abs(coordMode === "pixel" ? r : r * m.sx);
    const ry = Math.abs(coordMode === "pixel" ? r : r * m.sy);
    const start = startDeg * Math.PI / 180;
    const end = endDeg * Math.PI / 180;
    m.ctx.save();
    applyPaintStyle(m.ctx, style, m);
    m.ctx.beginPath();
    m.ctx.ellipse(cx, cy, rx, ry, 0, start, end);
    if (style.close) m.ctx.closePath();
    paintPath(m.ctx, style);
    m.ctx.restore();
    return true;
  }
  function drawLine(x1, y1, x2, y2, override) {
    const m = getMetrics();
    const base = resolveStyle(override);
    const style = {
      ...base,
      stroke: base.stroke && base.stroke !== "none" ? base.stroke : base.fill && base.fill !== "none" ? base.fill : null
    };
    const [px1, py1] = toPoint(x1, y1, m);
    const [px2, py2] = toPoint(x2, y2, m);
    m.ctx.save();
    applyPaintStyle(m.ctx, style, m);
    m.ctx.beginPath();
    m.ctx.moveTo(px1, py1);
    m.ctx.lineTo(px2, py2);
    if (style.stroke && (Number(style.lineWidth) || 0) > 0) {
      m.ctx.stroke();
    }
    m.ctx.restore();
    return true;
  }
  function drawPolygon(points, override) {
    const m = getMetrics();
    const style = resolveStyle(override);
    m.ctx.save();
    applyPaintStyle(m.ctx, style, m);
    m.ctx.beginPath();
    points.forEach((pair, index) => {
      const [px, py] = toPoint(pair[0], pair[1], m);
      if (index === 0) m.ctx.moveTo(px, py);
      else m.ctx.lineTo(px, py);
    });
    if (style.close) m.ctx.closePath();
    paintPath(m.ctx, style);
    m.ctx.restore();
    return true;
  }
  function drawText(text, x, y, override) {
    const m = getMetrics();
    const style = resolveStyle(override);
    const [px, py] = toPoint(x, y, m);
    const fontSize = Math.max(1, Number(style.size) || 16) * (coordMode === "pixel" ? 1 : m.sy);
    const bold = style.bold ? "bold " : "";
    m.ctx.save();
    applyPaintStyle(m.ctx, style, m);
    m.ctx.font = `${bold}${fontSize}px ${style.font || "sans-serif"}`;
    m.ctx.textAlign = style.align || "center";
    m.ctx.textBaseline = style.baseline || "middle";
    if (style.fill && style.fill !== "none") m.ctx.fillText(text, px, py);
    if (style.stroke && style.stroke !== "none" && (Number(style.lineWidth) || 0) > 0) {
      m.ctx.strokeText(text, px, py);
    }
    m.ctx.restore();
    return true;
  }
  function resolveCostume(target, key) {
    const costumes = target?.sprite?.costumes;
    if (!Array.isArray(costumes) || costumes.length === 0) {
      throw new Error("Canvas: current sprite has no costumes");
    }
    if (key === void 0 || key === null) {
      return costumes[target.currentCostume ?? 0] ?? costumes[0];
    }
    if (typeof key === "number") {
      const idx = Math.trunc(key);
      if (idx < 0 || idx >= costumes.length) {
        throw new Error(`Canvas: costume index ${idx} out of range (0-${costumes.length - 1})`);
      }
      return costumes[idx];
    }
    const found = costumes.find((c) => c.name === key);
    if (!found) throw new Error(`Canvas: costume "${key}" not found on current sprite`);
    return found;
  }
  async function costumeToBlob(costume) {
    let asset = costume.asset;
    const runtime = globalThis.vm?.runtime;
    if (!asset?.data && runtime?.storage && costume.assetId) {
      try {
        asset = await runtime.storage.load(costume.assetId);
      } catch (e) {
        throw new Error(`Canvas: unable to load costume asset (${String(e)})`);
      }
    }
    let data = asset?.data;
    if (!data) throw new Error("Canvas: costume has no image data");
    if (data instanceof ArrayBuffer) data = new Uint8Array(data);
    const fmt = costume.dataFormat || asset?.assetType?.split("/")[1] || "png";
    const isSvg = fmt === "svg" || String(asset?.assetType || "").includes("svg") || String(costume.md5ext || "").endsWith(".svg");
    const mime = isSvg ? "image/svg+xml" : "image/png";
    if (isSvg) {
      let text = typeof data === "string" ? data : new TextDecoder("utf-8").decode(data);
      if (!/\bwidth\s*=/.test(text) || !/\bheight\s*=/.test(text)) {
        let w = Math.max(1, (costume.rotationCenterX ?? 240) * 2);
        let h = Math.max(1, (costume.rotationCenterY ?? 180) * 2);
        const vb = text.match(/viewBox\s*=\s*["']([^"']+)["']/i);
        if (vb) {
          const parts = vb[1].trim().split(/[\s,]+/).map(Number);
          if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
            w = parts[2];
            h = parts[3];
          }
        }
        text = text.replace(/<svg\b/i, `<svg width="${w}" height="${h}"`);
      }
      return new Blob([text], { type: mime });
    }
    return new Blob([data], { type: mime });
  }
  function loadCostumeImage(costume) {
    const cached = costumeCache.get(costume);
    if (cached?.ready) return Promise.resolve(cached.image);
    if (cached?.pending) return cached.pending;
    const entry = cached ?? { image: new Image(), ready: false };
    costumeCache.set(costume, entry);
    const pending = costumeToBlob(costume).then((blob) => {
      const url = URL.createObjectURL(blob);
      entry.url = url;
      return new Promise((resolve, reject) => {
        entry.image.onload = () => {
          entry.ready = true;
          resolve(entry.image);
        };
        entry.image.onerror = () => {
          if (entry.url) URL.revokeObjectURL(entry.url);
          entry.url = void 0;
          entry.pending = void 0;
          reject(new Error("Canvas: failed to decode costume image"));
        };
        entry.image.src = url;
      });
    }).catch((err) => {
      if (entry.url) URL.revokeObjectURL(entry.url);
      entry.url = void 0;
      entry.pending = void 0;
      throw err;
    });
    entry.pending = pending;
    return pending;
  }
  function paintCostume(image, costume, opts, m) {
    const [px, py] = toPoint(opts.x, opts.y, m);
    const res = Number(costume.bitmapResolution) || 1;
    const imgW = image.naturalWidth || (costume.rotationCenterX ?? 240) * 2 * res || 480;
    const imgH = image.naturalHeight || (costume.rotationCenterY ?? 180) * 2 * res || 360;
    const logicalW = imgW / res;
    const logicalH = imgH / res;
    const rcx = Number(costume.rotationCenterX) || logicalW / 2;
    const rcy = Number(costume.rotationCenterY) || logicalH / 2;
    const scale = Number(opts.scale);
    const unitX = coordMode === "pixel" ? 1 : m.sx;
    const unitY = coordMode === "pixel" ? 1 : m.sy;
    m.ctx.save();
    m.ctx.globalAlpha = Math.max(0, Math.min(1, opts.alpha));
    m.ctx.imageSmoothingEnabled = opts.smooth;
    m.ctx.translate(px, py);
    if (opts.rotation) m.ctx.rotate(opts.rotation * Math.PI / 180);
    m.ctx.scale(
      unitX * scale * (opts.flipX ? -1 : 1),
      unitY * scale * (opts.flipY ? -1 : 1)
    );
    m.ctx.drawImage(image, -rcx, -rcy, logicalW, logicalH);
    m.ctx.restore();
  }
  function drawCostume(costume, opts) {
    const options = { ...DEFAULT_COSTUME_OPTIONS, ...opts };
    const cached = costumeCache.get(costume);
    if (cached?.ready) {
      const m = getMetrics();
      paintCostume(cached.image, costume, options, m);
      return true;
    }
    return loadCostumeImage(costume).then((image) => {
      const m = getMetrics();
      paintCostume(image, costume, options, m);
      return true;
    });
  }

  // src/core/global/Canvas.ts
  function toLpp(value) {
    if (value instanceof LppValue) return value;
    if (value === null || value === void 0 || typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      return new LppConstant(value ?? null);
    }
    return fromObject(value);
  }
  function num(value) {
    return value instanceof LppConstant && typeof value.value === "number" ? value.value : void 0;
  }
  function str(value) {
    return value instanceof LppConstant && typeof value.value === "string" ? value.value : void 0;
  }
  function bool(value) {
    if (value instanceof LppConstant && typeof value.value === "boolean") {
      return value.value;
    }
    return void 0;
  }
  function plain(value) {
    if (!value) return void 0;
    if (value instanceof LppConstant) {
      return value.value === null ? void 0 : value.value;
    }
    if (value instanceof LppObject || value instanceof LppArray) {
      return toObject(value);
    }
    return void 0;
  }
  function sanitizeStyle(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
    const src = raw;
    const out = {};
    const readColor = (v) => {
      if (v === null || v === false || v === "none" || v === "transparent") return null;
      if (typeof v === "string") return v;
      return void 0;
    };
    if ("fill" in src) {
      const c = readColor(src.fill);
      if (c !== void 0) out.fill = c;
    }
    if ("stroke" in src) {
      const c = readColor(src.stroke);
      if (c !== void 0) out.stroke = c;
    }
    if ("color" in src) {
      const c = readColor(src.color);
      if (c !== void 0) {
        if (out.fill === void 0) out.fill = c;
        if (out.stroke === void 0) out.stroke = c;
      }
    }
    const lw = Number(src.lineWidth);
    if (Number.isFinite(lw)) out.lineWidth = lw;
    const alpha = Number(src.alpha ?? src.opacity);
    if (Number.isFinite(alpha)) out.alpha = Math.max(0, Math.min(1, alpha));
    if (typeof src.font === "string") out.font = src.font;
    const size = Number(src.size ?? src.fontSize);
    if (Number.isFinite(size)) out.size = size;
    if (typeof src.align === "string") out.align = src.align;
    if (typeof src.baseline === "string") {
      out.baseline = src.baseline;
    }
    if (typeof src.bold === "boolean") out.bold = src.bold;
    if (Array.isArray(src.dash)) out.dash = src.dash.map(Number);
    if (typeof src.close === "boolean") out.close = src.close;
    const radius = Number(src.radius);
    if (Number.isFinite(radius)) out.radius = radius;
    if (typeof src.flipX === "boolean") out.flipX = src.flipX;
    if (typeof src.flipY === "boolean") out.flipY = src.flipY;
    if (typeof src.smooth === "boolean") out.smooth = src.smooth;
    const rotation = Number(src.rotation);
    if (Number.isFinite(rotation)) out.rotation = rotation;
    const scale = Number(src.scale);
    if (Number.isFinite(scale)) out.scale = scale;
    return out;
  }
  function parseStyleOverride(value) {
    const p = plain(value);
    if (typeof p === "number") return p;
    return sanitizeStyle(p);
  }
  function pointsFromValue(value) {
    const raw = plain(value);
    if (!Array.isArray(raw)) throw new Error("Canvas: points must be an Array");
    const nums = [];
    const pairs = [];
    for (const item of raw) {
      if (Array.isArray(item) && item.length >= 2) {
        pairs.push([Number(item[0]), Number(item[1])]);
      } else if (typeof item === "number") {
        nums.push(item);
      }
    }
    if (pairs.length > 0) return pairs;
    if (nums.length >= 6 && nums.length % 2 === 0) {
      const result = [];
      for (let i = 0; i < nums.length; i += 2) result.push([nums[i], nums[i + 1]]);
      return result;
    }
    throw new Error("Canvas: points must be [x, y] pairs or a flat [x1, y1, ...] array");
  }
  function requireNumber(value, name) {
    if (value === void 0 || !Number.isFinite(value)) {
      throw new Error(`Canvas: "${name}" must be a number`);
    }
    return value;
  }
  function Canvas_default(global2) {
    const native = (fn) => LppFunction.native(
      ({ args }) => async(function* () {
        try {
          const result = fn(args);
          if (isPromise(result)) {
            const settled = yield result.then(
              (value) => ({ ok: true, value }),
              (err) => ({ ok: false, err })
            );
            if (!settled.ok) {
              const message = settled.err instanceof Error ? settled.err.message : String(settled.err);
              return raise(
                yield global2.Error.construct([
                  new LppConstant(message)
                ])
              );
            }
            return new LppReturn(toLpp(settled.value));
          }
          return new LppReturn(toLpp(result));
        } catch (e) {
          const message = e instanceof Error ? e.message : String(e);
          return raise(
            yield global2.Error.construct([
              new LppConstant(message)
            ])
          );
        }
      })
    );
    const methods = [
      // ---- overlay management ----
      ["init", () => getStageInfo()],
      ["size", () => getStageInfo()],
      ["clear", () => clearCanvas()],
      [
        "show",
        () => {
          setVisible(true);
          return true;
        }
      ],
      [
        "hide",
        () => {
          setVisible(false);
          return false;
        }
      ],
      [
        "visible",
        (args) => setVisible(args.length ? Boolean(bool(args[0]) ?? true) : void 0)
      ],
      ["opacity", (args) => setOpacity(requireNumber(num(args[0]), "opacity"))],
      ["zIndex", (args) => setZIndex(requireNumber(num(args[0]), "zIndex"))],
      [
        "coord",
        (args) => {
          const mode = str(args[0]);
          if (mode !== "scratch" && mode !== "pixel" && mode !== void 0) {
            throw new Error('Canvas: coord mode must be "scratch" or "pixel"');
          }
          return setCoordMode(mode);
        }
      ],
      // ---- shared style / default state ----
      [
        "style",
        (args) => {
          const p = plain(args[0]);
          if (p === void 0) return getDefaultStyle();
          return setDefaultStyle(sanitizeStyle(p));
        }
      ],
      ["resetStyle", () => resetDefaultStyle()],
      [
        "fill",
        (args) => {
          const color = str(args[0]);
          if (color === void 0) throw new Error("Canvas: fill expects a color string");
          return setDefaultStyle({
            fill: color === "none" || color === "transparent" ? null : color
          });
        }
      ],
      [
        "stroke",
        (args) => {
          const color = str(args[0]);
          if (color === void 0) throw new Error("Canvas: stroke expects a color string");
          return setDefaultStyle({
            stroke: color === "none" || color === "transparent" ? null : color
          });
        }
      ],
      [
        "lineWidth",
        (args) => setDefaultStyle({ lineWidth: requireNumber(num(args[0]), "lineWidth") })
      ],
      [
        "alpha",
        (args) => setDefaultStyle({
          alpha: Math.max(0, Math.min(1, requireNumber(num(args[0]), "alpha")))
        })
      ],
      // ---- shapes ----
      [
        "rect",
        (args) => drawRect(
          requireNumber(num(args[0]), "x"),
          requireNumber(num(args[1]), "y"),
          requireNumber(num(args[2]), "w"),
          requireNumber(num(args[3]), "h"),
          num(args[4]) ?? 0,
          parseStyleOverride(args[5])
        )
      ],
      [
        "roundRect",
        (args) => drawRect(
          requireNumber(num(args[0]), "x"),
          requireNumber(num(args[1]), "y"),
          requireNumber(num(args[2]), "w"),
          requireNumber(num(args[3]), "h"),
          requireNumber(num(args[4]), "radius"),
          parseStyleOverride(args[5])
        )
      ],
      [
        "circle",
        (args) => drawCircle(
          requireNumber(num(args[0]), "x"),
          requireNumber(num(args[1]), "y"),
          requireNumber(num(args[2]), "r"),
          parseStyleOverride(args[3])
        )
      ],
      [
        "ellipse",
        (args) => drawEllipse(
          requireNumber(num(args[0]), "x"),
          requireNumber(num(args[1]), "y"),
          requireNumber(num(args[2]), "rx"),
          requireNumber(num(args[3]), "ry"),
          parseStyleOverride(args[4])
        )
      ],
      [
        "arc",
        (args) => drawArc(
          requireNumber(num(args[0]), "x"),
          requireNumber(num(args[1]), "y"),
          requireNumber(num(args[2]), "r"),
          requireNumber(num(args[3]), "startDeg"),
          requireNumber(num(args[4]), "endDeg"),
          parseStyleOverride(args[5])
        )
      ],
      [
        "line",
        (args) => drawLine(
          requireNumber(num(args[0]), "x1"),
          requireNumber(num(args[1]), "y1"),
          requireNumber(num(args[2]), "x2"),
          requireNumber(num(args[3]), "y2"),
          parseStyleOverride(args[4])
        )
      ],
      [
        "triangle",
        (args) => drawPolygon(
          [
            [requireNumber(num(args[0]), "x1"), requireNumber(num(args[1]), "y1")],
            [requireNumber(num(args[2]), "x2"), requireNumber(num(args[3]), "y2")],
            [requireNumber(num(args[4]), "x3"), requireNumber(num(args[5]), "y3")]
          ],
          parseStyleOverride(args[6])
        )
      ],
      [
        "polygon",
        (args) => drawPolygon(pointsFromValue(args[0]), parseStyleOverride(args[1]))
      ],
      [
        "point",
        (args) => drawCircle(
          requireNumber(num(args[0]), "x"),
          requireNumber(num(args[1]), "y"),
          num(args[2]) ?? 2,
          // Only suppress the stroke when no style override was supplied.
          // parseStyleOverride(undefined) yields {} (truthy), so `??` here
          // would never fall through to the no-stroke default.
          args[3] === void 0 ? { stroke: null } : parseStyleOverride(args[3])
        )
      ],
      [
        "text",
        (args) => {
          const text = str(args[0]);
          if (text === void 0) throw new Error("Canvas: text must be a string");
          return drawText(
            text,
            requireNumber(num(args[1]), "x"),
            requireNumber(num(args[2]), "y"),
            parseStyleOverride(args[3])
          );
        }
      ],
      // ---- costume rendering ----
      [
        "costumeName",
        () => resolveCostume(getActiveTarget()).name ?? ""
      ],
      [
        "costumeCount",
        () => getActiveTarget()?.sprite?.costumes?.length ?? 0
      ],
      [
        "costumes",
        () => (getActiveTarget()?.sprite?.costumes ?? []).map(
          (c) => c.name ?? ""
        )
      ],
      [
        "costume",
        (args) => {
          const target = getActiveTarget();
          const keyRaw = plain(args[0]);
          const key = typeof keyRaw === "string" || typeof keyRaw === "number" ? keyRaw : void 0;
          const costume = resolveCostume(target, key);
          const styleRaw = plain(args[5]);
          const styleOverride = typeof styleRaw === "number" ? { alpha: Math.max(0, Math.min(1, styleRaw)) } : sanitizeStyle(styleRaw);
          const options = {
            x: num(args[1]) ?? 0,
            y: num(args[2]) ?? 0,
            scale: num(args[3]) ?? 1,
            rotation: num(args[4]) ?? 0,
            alpha: styleOverride.alpha ?? 1,
            flipX: Boolean(styleOverride.flipX),
            flipY: Boolean(styleOverride.flipY),
            smooth: styleOverride.smooth !== false
          };
          if (styleOverride.rotation !== void 0) {
            options.rotation = styleOverride.rotation;
          }
          if (styleOverride.scale !== void 0) options.scale = styleOverride.scale;
          return drawCostume(costume, options);
        }
      ]
    ];
    const canvas = new LppObject(
      new Map(
        methods.map(([name, fn]) => [name, native(fn)])
      )
    );
    global2.Canvas = canvas;
  }

  // src/core/input/tracker.ts
  var mouseState = null;
  var keyboardState = null;
  var installed = false;
  function stageRect() {
    const canvas = globalThis.vm?.runtime?.renderer?.canvas;
    if (!canvas || typeof canvas.getBoundingClientRect !== "function") return null;
    return canvas.getBoundingClientRect();
  }
  function computePosition(clientX, clientY, m) {
    m.clientX = clientX;
    m.clientY = clientY;
    const rect = stageRect();
    if (!rect || rect.width === 0 || rect.height === 0) {
      m.pixelX = clientX;
      m.pixelY = clientY;
      m.stageX = clientX - 240;
      m.stageY = 180 - clientY;
      m.inside = false;
      return;
    }
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    m.pixelX = px / rect.width * rect.width;
    m.pixelY = py / rect.height * rect.height;
    m.inside = px >= 0 && py >= 0 && px <= rect.width && py <= rect.height;
    m.stageX = px / rect.width * 480 - 240;
    m.stageY = 180 - py / rect.height * 360;
  }
  function ensureMouse() {
    if (!mouseState) {
      mouseState = {
        clientX: 0,
        clientY: 0,
        stageX: 0,
        stageY: 0,
        pixelX: 0,
        pixelY: 0,
        inside: false,
        buttons: /* @__PURE__ */ new Set(),
        clickQueue: [],
        wheelDelta: 0
      };
    }
    return mouseState;
  }
  function ensureKeyboard() {
    if (!keyboardState) {
      keyboardState = { down: /* @__PURE__ */ new Set(), pressedQueue: [], lastKey: null };
    }
    return keyboardState;
  }
  var KEY_ALIASES = {
    " ": "space",
    spacebar: "space",
    esc: "escape",
    escape: "escape",
    del: "delete",
    backspace: "backspace",
    enter: "enter",
    tab: "tab",
    shift: "shift",
    control: "control",
    ctrl: "control",
    alt: "alt",
    meta: "meta",
    command: "meta",
    arrowup: "arrowup",
    arrowdown: "arrowdown",
    arrowleft: "arrowleft",
    arrowright: "arrowright",
    pageup: "pageup",
    pagedown: "pagedown",
    home: "home",
    end: "end",
    insert: "insert",
    capslock: "capslock",
    numlock: "numlock",
    scrolllock: "scrolllock"
  };
  function normalizeKey(key) {
    if (key === "") return "";
    const lower = key.toLowerCase();
    return KEY_ALIASES[lower] ?? lower;
  }
  function buttonFromEvent(e) {
    if (e.button === 1) return "middle";
    if (e.button === 2) return "right";
    return "left";
  }
  function updateMouse(clientX, clientY) {
    computePosition(clientX, clientY, ensureMouse());
  }
  function install() {
    if (installed) return;
    if (typeof window === "undefined" || typeof document === "undefined") return;
    installed = true;
    window.addEventListener("mousemove", (e) => updateMouse(e.clientX, e.clientY), true);
    window.addEventListener(
      "mousedown",
      (e) => {
        updateMouse(e.clientX, e.clientY);
        ensureMouse().buttons.add(buttonFromEvent(e));
      },
      true
    );
    window.addEventListener(
      "mouseup",
      (e) => {
        updateMouse(e.clientX, e.clientY);
        ensureMouse().buttons.delete(buttonFromEvent(e));
      },
      true
    );
    window.addEventListener(
      "click",
      (e) => {
        updateMouse(e.clientX, e.clientY);
        ensureMouse().clickQueue.push(buttonFromEvent(e));
      },
      true
    );
    window.addEventListener(
      "wheel",
      (e) => {
        ensureMouse().wheelDelta += Number(e.deltaY) || 0;
      },
      { capture: true, passive: true }
    );
    window.addEventListener("blur", () => reset(), true);
    document.addEventListener(
      "contextmenu",
      () => ensureMouse().buttons.delete("right"),
      true
    );
    window.addEventListener(
      "keydown",
      (e) => {
        const k = ensureKeyboard();
        const name = normalizeKey(e.key || "");
        if (!k.down.has(name)) k.pressedQueue.push(name);
        k.down.add(name);
        k.lastKey = name;
      },
      true
    );
    window.addEventListener(
      "keyup",
      (e) => {
        ensureKeyboard().down.delete(normalizeKey(e.key || ""));
      },
      true
    );
  }
  function getMouse() {
    install();
    return ensureMouse();
  }
  function getKeyboard() {
    install();
    return ensureKeyboard();
  }
  function reset() {
    if (mouseState) {
      mouseState.buttons.clear();
      mouseState.clickQueue.length = 0;
      mouseState.wheelDelta = 0;
    }
    if (keyboardState) {
      keyboardState.down.clear();
      keyboardState.pressedQueue.length = 0;
      keyboardState.lastKey = null;
    }
  }
  function mouseButtonDown(button) {
    return getMouse().buttons.has(button);
  }
  function consumeClick(button) {
    const m = getMouse();
    if (!m.clickQueue.length) return false;
    if (button === void 0) {
      m.clickQueue.length = 0;
      return true;
    }
    const idx = m.clickQueue.indexOf(button);
    if (idx === -1) return false;
    m.clickQueue.splice(idx, 1);
    return true;
  }
  function consumeWheel() {
    const m = getMouse();
    const value = m.wheelDelta;
    m.wheelDelta = 0;
    return value;
  }
  function keyDown(key) {
    return getKeyboard().down.has(normalizeKey(key));
  }
  function consumePress(key) {
    const k = getKeyboard();
    if (!k.pressedQueue.length) return key === void 0 ? null : false;
    if (key === void 0) {
      return k.pressedQueue.shift() ?? null;
    }
    const name = normalizeKey(key);
    const idx = k.pressedQueue.indexOf(name);
    if (idx === -1) return false;
    k.pressedQueue.splice(idx, 1);
    return true;
  }
  function pressedKeys() {
    return [...getKeyboard().pressedQueue];
  }
  function downKeys() {
    return [...getKeyboard().down];
  }
  function lastKey() {
    return getKeyboard().lastKey;
  }

  // src/core/global/Mouse.ts
  function toLpp2(value) {
    if (value instanceof LppValue) return value;
    if (value === null || value === void 0 || typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      return new LppConstant(value ?? null);
    }
    return new LppArray(
      Array.isArray(value) ? value.map((v) => toLpp2(v)) : [toLpp2(value)]
    );
  }
  function str2(value) {
    return value instanceof LppConstant && typeof value.value === "string" ? value.value : void 0;
  }
  function buttonArg(value) {
    const lower = str2(value)?.toLowerCase();
    if (lower === "left" || lower === "middle" || lower === "right") return lower;
    return void 0;
  }
  function Mouse_default(global2) {
    const native = (fn) => LppFunction.native(
      ({ args }) => async(function* () {
        try {
          const result = fn(args);
          if (isPromise(result)) {
            const settled = yield result.then(
              (value) => ({ ok: true, value }),
              (err) => ({ ok: false, err })
            );
            if (!settled.ok) {
              const message = settled.err instanceof Error ? settled.err.message : String(settled.err);
              return raise(
                yield global2.Error.construct([
                  new LppConstant(message)
                ])
              );
            }
            return new LppReturn(toLpp2(settled.value));
          }
          return new LppReturn(toLpp2(result));
        } catch (e) {
          const message = e instanceof Error ? e.message : String(e);
          return raise(
            yield global2.Error.construct([
              new LppConstant(message)
            ])
          );
        }
      })
    );
    const methods = [
      ["x", () => getMouse().stageX],
      ["y", () => getMouse().stageY],
      ["pixelX", () => getMouse().pixelX],
      ["pixelY", () => getMouse().pixelY],
      ["clientX", () => getMouse().clientX],
      ["clientY", () => getMouse().clientY],
      ["inside", () => getMouse().inside],
      [
        "down",
        (args) => {
          const button = buttonArg(args[0]) ?? "left";
          return mouseButtonDown(button);
        }
      ],
      ["left", () => mouseButtonDown("left")],
      ["middle", () => mouseButtonDown("middle")],
      ["right", () => mouseButtonDown("right")],
      [
        "clicked",
        (args) => consumeClick(args.length ? buttonArg(args[0]) : void 0)
      ],
      ["click", () => consumeClick()],
      ["wheel", () => consumeWheel()],
      ["buttons", () => [...getMouse().buttons]],
      ["reset", () => {
        reset();
        return true;
      }]
    ];
    global2.Mouse = new LppObject(
      new Map(
        methods.map(([name, fn]) => [name, native(fn)])
      )
    );
  }

  // src/core/global/Keyboard.ts
  function toLpp3(value) {
    if (value instanceof LppValue) return value;
    if (value === null || value === void 0 || typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      return new LppConstant(value ?? null);
    }
    return new LppArray(
      Array.isArray(value) ? value.map((v) => toLpp3(v)) : [toLpp3(value)]
    );
  }
  function str3(value) {
    return value instanceof LppConstant && typeof value.value === "string" ? value.value : void 0;
  }
  function keyArg(value) {
    const raw = str3(value);
    return raw === void 0 ? void 0 : normalizeKey(raw);
  }
  function Keyboard_default(global2) {
    const native = (fn) => LppFunction.native(
      ({ args }) => async(function* () {
        try {
          const result = fn(args);
          if (isPromise(result)) {
            const settled = yield result.then(
              (value) => ({ ok: true, value }),
              (err) => ({ ok: false, err })
            );
            if (!settled.ok) {
              const message = settled.err instanceof Error ? settled.err.message : String(settled.err);
              return raise(
                yield global2.Error.construct([
                  new LppConstant(message)
                ])
              );
            }
            return new LppReturn(toLpp3(settled.value));
          }
          return new LppReturn(toLpp3(result));
        } catch (e) {
          const message = e instanceof Error ? e.message : String(e);
          return raise(
            yield global2.Error.construct([
              new LppConstant(message)
            ])
          );
        }
      })
    );
    const methods = [
      [
        "down",
        (args) => {
          const key = keyArg(args[0]);
          if (!key) throw new Error("Keyboard: down(key) requires a key name");
          return keyDown(key);
        }
      ],
      [
        "pressed",
        (args) => args.length ? consumePress(keyArg(args[0])) : consumePress()
      ],
      ["pressedKeys", () => pressedKeys()],
      ["downKeys", () => downKeys()],
      ["last", () => lastKey()],
      [
        "shift",
        () => keyDown("shift") || keyDown("shiftleft") || keyDown("shiftright")
      ],
      [
        "ctrl",
        () => keyDown("control") || keyDown("controlleft") || keyDown("controlright")
      ],
      [
        "alt",
        () => keyDown("alt") || keyDown("altleft") || keyDown("altright")
      ],
      ["reset", () => {
        reset();
        return true;
      }]
    ];
    global2.Keyboard = new LppObject(
      new Map(
        methods.map(([name, fn]) => [name, native(fn)])
      )
    );
  }

  // src/core/global/index.ts
  var global = {};
  type_default(global);
  error_default(global);
  JSON_default(global);
  Math_default(global);
  Canvas_default(global);
  Mouse_default(global);
  Keyboard_default(global);
  var global_default = global;

  // src/core/index.ts
  var Global = global_default;

  // package.json
  var version = "1.0.0";

  // src/impl/traceback/dialog.ts
  var dialog_exports = {};
  __export(dialog_exports, {
    CloseIcon: () => CloseIcon,
    Div: () => Div,
    HelpIcon: () => HelpIcon,
    IconGroup: () => IconGroup,
    Text: () => Text,
    Title: () => Title,
    globalStyle: () => globalStyle,
    show: () => show
  });
  function show(Blockly, id, value, textAlign) {
    const workspace = Blockly.getMainWorkspace();
    const block = workspace.getBlockById(id);
    if (!block) return;
    Blockly.DropDownDiv.hideWithoutAnimation();
    Blockly.DropDownDiv.clearContent();
    const contentDiv = Blockly.DropDownDiv.getContentDiv(), elem = document.createElement("div");
    elem.setAttribute("class", "valueReportBox");
    elem.append(...value);
    elem.style.maxWidth = "none";
    elem.style.maxHeight = "none";
    elem.style.textAlign = textAlign;
    elem.style.userSelect = "none";
    contentDiv.append(elem);
    Blockly.DropDownDiv.setColour(
      Blockly.Colours.valueReportBackground,
      Blockly.Colours.valueReportBorder
    );
    Blockly.DropDownDiv.showPositionedByBlock(
      workspace,
      block
    );
    return elem;
  }
  function IconGroup(icons) {
    const iconGroup = document.createElement("div");
    iconGroup.style.float = "right";
    iconGroup.append(...icons);
    return iconGroup;
  }
  function CloseIcon(Blockly, title) {
    const icon = document.createElement("span");
    icon.classList.add("lpp-traceback-icon");
    icon.addEventListener("click", () => {
      Blockly.DropDownDiv.hide();
    });
    icon.title = `\u274C ${title}`;
    icon.textContent = "\u274C";
    return icon;
  }
  function HelpIcon(title, hideTitle, onShow, onHide) {
    let state = false;
    const icon = document.createElement("span");
    icon.classList.add("lpp-traceback-icon");
    icon.textContent = "\u2753";
    icon.title = `\u2753 ${title}`;
    icon.addEventListener("click", () => {
      if (state) {
        icon.textContent = "\u2753";
        icon.title = `\u2753 ${title}`;
        onHide();
      } else {
        icon.textContent = "\u2796";
        icon.title = `\u2796 ${hideTitle}`;
        onShow();
      }
      state = !state;
    });
    return icon;
  }
  function Title(value) {
    const text = document.createElement("div");
    text.style.textAlign = "left";
    text.style.whiteSpace = "nowrap";
    text.style.overflow = "hidden";
    text.style.textOverflow = "ellipsis";
    text.title = text.textContent = value;
    return text;
  }
  function Text(value, className) {
    const text = document.createElement("span");
    if (className) text.className = className;
    text.textContent = value;
    return text;
  }
  function Div(value, className) {
    const div = document.createElement("div");
    if (className) div.className = className;
    div.append(...value);
    return div;
  }
  var globalStyle = document ? document.createElement("style") : void 0;
  if (globalStyle) {
    globalStyle.id = "lpp-traceback-style";
    globalStyle.textContent = `
.lpp-traceback-icon {
  transition: text-shadow 0.25s ease-out;
  color: transparent;
  text-shadow: 0 0 0 gray;
}
.lpp-traceback-icon:hover {
  cursor: pointer;
  text-shadow: 0 0 0 gray, 0px 0px 5px silver;
}
`;
    document.head.append(globalStyle);
  }

  // src/impl/context.ts
  var LppTraceback2;
  ((LppTraceback3) => {
    LppTraceback3.Base = LppTraceback.Base;
    LppTraceback3.NativeFn = LppTraceback.NativeFn;
    class Block2 extends LppTraceback.Base {
      /**
       * Construct a traceback object.
       * @param target Target ID.
       * @param block Block ID.
       * @param context Context.
       */
      constructor(target, block, context) {
        super();
        this.target = target;
        this.block = block;
        this.context = context;
      }
      toString() {
        return this.block;
      }
    }
    LppTraceback3.Block = Block2;
  })(LppTraceback2 || (LppTraceback2 = {}));

  // src/impl/metadata/index.ts
  var metadata_exports = {};
  __export(metadata_exports, {
    TypeMetadata: () => TypeMetadata,
    attach: () => attach,
    hasMetadata: () => hasMetadata
  });
  var TypeMetadata = class {
    /**
     * Construct a type metadata object.
     * @param signature Function's signature.
     */
    constructor(type, signature) {
      this.type = type;
      this.signature = signature;
    }
  };
  function hasMetadata(obj) {
    const v = obj;
    return !!v.metadata;
  }
  function attach(obj, metadata) {
    const v = obj;
    v.metadata = metadata;
    return v;
  }

  // src/impl/serialization.ts
  var ScratchMetadata = class extends TypeMetadata {
    /**
     * Construct a Scratch metadata object.
     * @param type Function type.
     * @param signature Function's signature.
     * @param blocks Runtime blocks instance (for serialize/deserialize) and Block ID (refers to lpp_constructFunction).
     * @param sprite Original sprite ID of block container.
     * @param target Target ID.
     * @param closure Function's closure.
     */
    constructor(type, signature, blocks, sprite, target, closure) {
      super(type, signature);
      this.blocks = blocks;
      this.sprite = sprite;
      this.target = target;
      this.closure = closure;
    }
  };
  function serializeBlock(container, block) {
    function serializeBlockInternal(container2, block2) {
      const v = {};
      v[block2.id] = structuredClone(block2);
      for (const elem of Object.values(block2.inputs)) {
        const subBlock = container2.getBlock(elem.block);
        if (subBlock)
          Object.assign(v, serializeBlockInternal(container2, subBlock));
      }
      if (block2.next) {
        const nextBlock = container2.getBlock(block2.next);
        if (nextBlock)
          Object.assign(v, serializeBlockInternal(container2, nextBlock));
      }
      return v;
    }
    const res = serializeBlockInternal(container, block);
    res[block.id].parent = null;
    return res;
  }
  function deserializeBlock(container, blocks) {
    container._blocks = blocks;
  }
  var Validator;
  ((Validator2) => {
    function isField(value) {
      if (!(typeof value === "object" && value !== null)) return false;
      const v = value;
      if (v.id !== null && typeof v.id !== "string") return false;
      if (typeof v.name !== "string") return false;
      if (typeof v.value !== "string") return false;
      return true;
    }
    Validator2.isField = isField;
    function isInput(container, value) {
      if (!(typeof value === "object" && value !== null)) return false;
      const v = value;
      if (v.shadow !== null && typeof v.shadow !== "string") return false;
      if (typeof v.name !== "string") return false;
      if (typeof v.block !== "string" || !(v.block in container)) return false;
      return true;
    }
    Validator2.isInput = isInput;
    function isBlock(container, id, value) {
      if (!(typeof value === "object" && value !== null)) return false;
      const v = value;
      if (v.id !== id) return false;
      if (typeof v.opcode !== "string") return false;
      if (v.parent !== null) {
        if (typeof v.parent !== "string" || !(v.parent in container) || v.parent === id)
          return false;
      }
      if (v.next !== null) {
        if (typeof v.next !== "string" || !(v.next in container) || v.next === id)
          return false;
      }
      if (typeof v.shadow !== "boolean") return false;
      if (typeof v.topLevel !== "boolean") return false;
      if (!(typeof v.inputs === "object" && v.inputs !== null) || !Object.values(v.inputs).every((elem) => isInput(container, elem)) && Object.keys(v.inputs).length !== 0)
        return false;
      if (!(typeof v.fields === "object" && v.fields !== null) || !Object.values(v.fields).every((v2) => isField(v2)) && Object.keys(v.fields).length !== 0)
        return false;
      if (v.mutation !== void 0 && !(typeof v.mutation === "object" && v.mutation !== null))
        return false;
      return true;
    }
    Validator2.isBlock = isBlock;
    function isInfo(value) {
      if (!(typeof value === "object" && value !== null)) return false;
      const v = value;
      if (!(v.signature instanceof Array) || !v.signature.every((v2) => typeof v2 === "string") && v.signature.length !== 0)
        return false;
      if (!(typeof v.script === "object" && v.script !== null) || !Object.entries(v.script).every(
        (elem) => isBlock(v.script, elem[0], elem[1])
      ) && Object.keys(v.script).length !== 0)
        return false;
      if (typeof v.block !== "string" || !(v.block in v.script)) return false;
      return true;
    }
    Validator2.isInfo = isInfo;
  })(Validator || (Validator = {}));

  // src/impl/boundarg.ts
  var LppBoundArg = class {
    /**
     * Construct a bound arg for lpp.
     * @param value
     */
    constructor(value) {
      this.value = value;
    }
    toString() {
      return "<Lpp BoundArg>";
    }
  };

  // src/impl/traceback/inspector.ts
  function Inspector(Blockly, vm, translate, value) {
    function ExtendIcon(title, hideTitle, onShow, onHide) {
      let state = false;
      const icon = document.createElement("span");
      icon.classList.add("lpp-traceback-icon");
      icon.textContent = "\u2B13";
      icon.title = `\u2B13 ${title}`;
      icon.addEventListener("click", () => {
        if (state) {
          icon.textContent = "\u2B13";
          icon.title = `\u2B13 ${title}`;
          onHide();
        } else {
          icon.textContent = "\u2B14";
          icon.title = `\u2B14 ${hideTitle}`;
          onShow();
        }
        state = !state;
      });
      return icon;
    }
    function objView(value2) {
      function keyValue(index, value3, isArray) {
        const subelem = document.createElement("li");
        subelem.append(
          isArray ? dialog_exports.Text(index, "lpp-code lpp-inspector-number lpp-inspector-key") : /^[$_a-zA-Z][$_0-9a-zA-Z]*$/.test(index) ? dialog_exports.Text(
            index,
            `lpp-code lpp-inspector-key${["constructor", "prototype"].includes(String(index)) ? `-${index}` : ""}`
          ) : dialog_exports.Text(
            JSON.stringify(index),
            "lpp-code lpp-inspector-string lpp-inspector-key"
          ),
          dialog_exports.Text(" \u2192 ")
        );
        subelem.append(Inspector(Blockly, vm, translate, value3));
        return subelem;
      }
      const metadata = (value2 instanceof LppObject || value2 instanceof LppFunction) && hasMetadata(value2);
      const div = document.createElement("ul");
      div.classList.add("lpp-list");
      for (const [index, v] of value2.value.entries()) {
        if ((!(value2 instanceof LppFunction) || index !== "prototype") && index !== "constructor")
          div.append(
            keyValue(
              String(index),
              v ?? new LppConstant(null),
              value2 instanceof LppArray || value2 instanceof LppBoundArg
            )
          );
      }
      if (value2 instanceof LppFunction)
        div.append(
          keyValue(
            "prototype",
            value2.value.get("prototype") ?? new LppConstant(null),
            false
          )
        );
      if (value2 instanceof LppArray || value2 instanceof LppFunction || value2 instanceof LppObject) {
        div.append(
          keyValue(
            "constructor",
            value2 instanceof LppArray ? Global.Array : value2.value.get("constructor") ?? (value2 instanceof LppFunction ? Global.Function : Global.Object),
            false
          )
        );
      }
      if (metadata && value2.metadata instanceof ScratchMetadata) {
        const subelem = document.createElement("li");
        subelem.append(
          dialog_exports.Text(
            "[[FunctionLocation]]",
            "lpp-code lpp-inspector-key-constructor"
          ),
          dialog_exports.Text(" \u2192 ")
        );
        const traceback = document.createElement("span");
        traceback.classList.add("lpp-code");
        if (Blockly && value2.metadata.sprite && vm.runtime.getTargetById(value2.metadata.sprite)) {
          const workspace = Blockly.getMainWorkspace();
          traceback.classList.add("lpp-traceback-stack-enabled");
          const { sprite, blocks } = value2.metadata;
          traceback.textContent = blocks[1];
          traceback.title = translate({
            id: "lpp.tooltip.button.scrollToBlockEnabled",
            default: "Scroll to this block.",
            description: "Scroll button text."
          });
          traceback.addEventListener("click", () => {
            const box = Blockly.DropDownDiv.getContentDiv().getElementsByClassName(
              "valueReportBox"
            )[0];
            vm.setEditingTarget(sprite);
            workspace.centerOnBlock(blocks[1], true);
            if (box) {
              Blockly.DropDownDiv.hideWithoutAnimation();
              Blockly.DropDownDiv.clearContent();
              Blockly.DropDownDiv.getContentDiv().append(box);
              Blockly.DropDownDiv.showPositionedByBlock(
                workspace,
                workspace.getBlockById(blocks[1])
              );
            }
          });
        } else {
          traceback.classList.add("lpp-inspector-null");
          traceback.textContent = "null";
        }
        subelem.append(traceback);
        div.append(subelem);
      }
      return div;
    }
    if (value instanceof LppConstant) {
      if (value.value === null)
        return Text("null", "lpp-code lpp-inspector-null");
      switch (typeof value.value) {
        case "boolean":
        case "number":
          return Text(
            String(value.value),
            "lpp-code lpp-inspector-number"
          );
        case "string":
          return Text(
            JSON.stringify(value.value),
            "lpp-code lpp-inspector-string"
          );
        case "object": {
          const v = value.value;
          if (typeof Node !== "undefined" && v instanceof Node) {
            const tag = "tagName" in v && typeof v.tagName === "string" ? v.tagName.toLowerCase() : v.constructor.name;
            return Text(
              `<${tag}>`,
              "lpp-code lpp-inspector-null"
            );
          }
          try {
            return Text(
              String(v),
              "lpp-code lpp-inspector-string"
            );
          } catch {
            return Text(
              "[object]",
              "lpp-code lpp-inspector-null"
            );
          }
        }
        case "function": {
          const v = value.value;
          return Text(
            `<function ${v.name || "anonymous"}>`,
            "lpp-code lpp-inspector-null"
          );
        }
        case "symbol":
          return Text(
            String(value.value),
            "lpp-code lpp-inspector-string"
          );
      }
    } else if (value instanceof LppArray || value instanceof LppObject || value instanceof LppFunction || value instanceof LppBoundArg) {
      const generateSummary = (value2) => {
        let code2;
        if (value2 instanceof LppArray) {
          code2 = dialog_exports.Text(
            value2.value.length === 0 ? "[]" : "[...]",
            "lpp-code"
          );
        } else if (value2 instanceof LppFunction) {
          const metadata = hasMetadata(value2);
          code2 = dialog_exports.Text(
            `${metadata && value2.metadata instanceof TypeMetadata && (value2.metadata.type === "asyncFunction" || value2.metadata.type === "asyncGeneratorFunction") ? "async " : ""}f${metadata && value2.metadata instanceof TypeMetadata && (value2.metadata.type === "generatorFunction" || value2.metadata.type === "asyncGeneratorFunction") ? "*" : ""} (${metadata && value2.metadata instanceof TypeMetadata ? value2.metadata.signature.join(", ") : ""})`,
            "lpp-code"
          );
          code2.style.fontStyle = "italic";
        } else if (value2 instanceof LppObject) {
          code2 = dialog_exports.Text(value2.value.size === 0 ? "{}" : "{...}", "lpp-code");
        } else {
          code2 = dialog_exports.Text(
            value2.value.length === 0 ? "()" : "(...)",
            "lpp-code"
          );
        }
        if (Blockly && (value2 instanceof LppFunction || value2 instanceof LppObject) && hasMetadata(value2) && value2.metadata instanceof ScratchMetadata && value2.metadata.sprite && vm.runtime.getTargetById(value2.metadata.sprite)) {
          const workspace = Blockly.getMainWorkspace();
          const { sprite, blocks } = value2.metadata;
          code2.title = translate({
            id: "lpp.tooltip.button.scrollToBlockEnabled",
            default: "Scroll to this block.",
            description: "Scroll button text."
          });
          code2.classList.add("lpp-traceback-stack-enabled");
          code2.addEventListener("click", () => {
            const box = Blockly.DropDownDiv.getContentDiv().getElementsByClassName(
              "valueReportBox"
            )[0];
            vm.setEditingTarget(sprite);
            workspace.centerOnBlock(blocks[1], true);
            if (box) {
              Blockly.DropDownDiv.hideWithoutAnimation();
              Blockly.DropDownDiv.clearContent();
              Blockly.DropDownDiv.getContentDiv().append(box);
              Blockly.DropDownDiv.showPositionedByBlock(
                workspace,
                workspace.getBlockById(blocks[1])
              );
            }
          });
        } else {
          code2.addEventListener("click", () => {
            btn.click();
          });
        }
        return code2;
      };
      let v;
      const btn = ExtendIcon(
        translate({
          id: "lpp.tooltip.button.help.more",
          default: "Show detail.",
          description: "Show detail button."
        }),
        translate({
          id: "lpp.tooltip.button.help.less",
          default: "Hide detail.",
          description: "Hide detail button."
        }),
        () => {
          if (code) {
            code.remove();
            code = generateSummary(value);
            span.append(code);
          }
          span.append(v = objView(value));
        },
        () => {
          v?.remove();
          if (code) {
            code.remove();
            code = generateSummary(value);
            span.append(code);
          }
        }
      );
      let code = generateSummary(value);
      const span = document.createElement("span");
      span.style.lineHeight = "80%";
      span.append(btn, dialog_exports.Text(" "), code);
      return span;
    }
    throw new Error("lpp: unknown value");
  }
  if (dialog_exports.globalStyle) {
    dialog_exports.globalStyle.textContent += `
.lpp-inspector-null { color: gray; user-select: text; }
.lpp-inspector-key { font-weight: bold; user-select: text; }
.lpp-inspector-key-prototype { font-weight: bold; color: gray; user-select: text; }
.lpp-inspector-key-constructor { color: gray; user-select: text; }
.lpp-inspector-number { color: blue; user-select: text; }
.lpp-inspector-string { color: green; user-select: text; }
`;
  }

  // src/impl/traceback/index.ts
  var lastNotification;
  function notificationAlert({
    title,
    body,
    tag,
    silent
  }) {
    Notification.requestPermission().then((value) => {
      if (value === "granted") {
        if (lastNotification) {
          lastNotification.close();
          lastNotification = void 0;
          setTimeout(() => notificationAlert({ title, body, tag, silent }));
        } else {
          lastNotification = new Notification(title, {
            body,
            tag,
            silent
          });
          lastNotification.addEventListener("close", () => {
            lastNotification = void 0;
          });
        }
      }
    });
  }
  function showTraceback(svgRoot) {
    let container = document.getElementById("tmpSVGContainer");
    const temp = svgRoot.outerHTML.replace(/&nbsp;/g, " ");
    if (!container) {
      container = document.createElement("div");
      container.id = "tmpSVGContainer";
      container.innerHTML = '<svg id="tmpSVG" xmlns="http://www.w3.org/2000/svg" xmlns:html="http://www.w3.org/1999/xhtml" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" class="blocklySvg"><style type="text/css" ><![CDATA[.blocklyDraggable{font-family: "Helvetica Neue", Helvetica, sans-serif;font-size: 12pt;font-weight: 500;}.blocklyText {fill: #fff;box-sizing: border-box;}.blocklyEditableText .blocklyText{fill: #000;}.blocklyDropdownText.blocklyText{fill: #fff;}]]></style><g id="tmpSVGContent"></g></svg>';
      document.body.append(container);
    }
    const content = document.getElementById("tmpSVGContent");
    if (content && content instanceof SVGGElement) {
      content.innerHTML = temp;
      content.children[0].setAttribute("transform", "");
      const shape = content.children[0].getAttribute("data-shapes") ?? "", shape_hat = shape.includes("hat"), ishat = "hat" !== shape && shape_hat, bbox = content.getBBox();
      let length = shape_hat ? 18 : 0;
      length = ishat ? 21 : length;
      const width = Math.max(750, bbox.width + 1), height = bbox.height + length, svg = document.getElementById("tmpSVG");
      if (svg) {
        svg.setAttribute("width", width.toString());
        svg.setAttribute("height", height.toString());
        svg.setAttribute(
          "viewBox",
          `-1 ${shape_hat ? -length : 0} ${width} ${height}`
        );
        let html = svg.outerHTML;
        html = (html = (html = (html = (html = html.replace(
          /"[\S]+?dropdown-arrow\.svg"/gm,
          '"data:image/svg+xml;base64,PHN2ZyBpZD0iTGF5ZXJfMSIgZGF0YS1uYW1lPSJMYXllciAxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMi43MSIgaGVpZ2h0PSI4Ljc5IiB2aWV3Qm94PSIwIDAgMTIuNzEgOC43OSI+PHRpdGxlPmRyb3Bkb3duLWFycm93PC90aXRsZT48ZyBvcGFjaXR5PSIwLjEiPjxwYXRoIGQ9Ik0xMi43MSwyLjQ0QTIuNDEsMi40MSwwLDAsMSwxMiw0LjE2TDguMDgsOC4wOGEyLjQ1LDIuNDUsMCwwLDEtMy40NSwwTDAuNzIsNC4xNkEyLjQyLDIuNDIsMCwwLDEsMCwyLjQ0LDIuNDgsMi40OCwwLDAsMSwuNzEuNzFDMSwwLjQ3LDEuNDMsMCw2LjM2LDBTMTEuNzUsMC40NiwxMiwuNzFBMi40NCwyLjQ0LDAsMCwxLDEyLjcxLDIuNDRaIiBmaWxsPSIjMjMxZjIwIi8+PC9nPjxwYXRoIGQ9Ik02LjM2LDcuNzlhMS40MywxLjQzLDAsMCwxLTEtLjQyTDEuNDIsMy40NWExLjQ0LDEuNDQsMCwwLDEsMC0yYzAuNTYtLjU2LDkuMzEtMC41Niw5Ljg3LDBhMS40NCwxLjQ0LDAsMCwxLDAsMkw3LjM3LDcuMzdBMS40MywxLjQzLDAsMCwxLDYuMzYsNy43OVoiIGZpbGw9IiNmZmYiLz48L3N2Zz4="'
        )).replace(
          /"[\S]+?green-flag\.svg"/gm,
          '"data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDIxLjAuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9ImdyZWVuZmxhZyIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgeD0iMHB4IiB5PSIwcHgiCgkgdmlld0JveD0iMCAwIDI0IDI0IiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCAyNCAyNDsiIHhtbDpzcGFjZT0icHJlc2VydmUiPgo8c3R5bGUgdHlwZT0idGV4dC9jc3MiPgoJLnN0MHtmaWxsOiM0NTk5M0Q7fQoJLnN0MXtmaWxsOiM0Q0JGNTY7fQo8L3N0eWxlPgo8dGl0bGU+Z3JlZW5mbGFnPC90aXRsZT4KPHBhdGggY2xhc3M9InN0MCIgZD0iTTIwLjgsMy43Yy0wLjQtMC4yLTAuOS0wLjEtMS4yLDAuMmMtMiwxLjYtNC44LDEuNi02LjgsMGMtMi4zLTEuOS01LjYtMi4zLTguMy0xVjIuNWMwLTAuNi0wLjUtMS0xLTEKCXMtMSwwLjQtMSwxdjE4LjhjMCwwLjUsMC41LDEsMSwxaDAuMWMwLjUsMCwxLTAuNSwxLTF2LTYuNGMxLTAuNywyLjEtMS4yLDMuNC0xLjNjMS4yLDAsMi40LDAuNCwzLjQsMS4yYzIuOSwyLjMsNywyLjMsOS44LDAKCWMwLjMtMC4yLDAuNC0wLjUsMC40LTAuOVY0LjdDMjEuNiw0LjIsMjEuMywzLjgsMjAuOCwzLjd6IE0yMC41LDEzLjlDMjAuNSwxMy45LDIwLjUsMTMuOSwyMC41LDEzLjlDMTgsMTYsMTQuNCwxNiwxMS45LDE0CgljLTEuMS0wLjktMi41LTEuNC00LTEuNGMtMS4yLDAuMS0yLjMsMC41LTMuNCwxLjFWNEM3LDIuNiwxMCwyLjksMTIuMiw0LjZjMi40LDEuOSw1LjcsMS45LDguMSwwYzAuMSwwLDAuMSwwLDAuMiwwCgljMCwwLDAuMSwwLjEsMC4xLDAuMUwyMC41LDEzLjl6Ii8+CjxwYXRoIGNsYXNzPSJzdDEiIGQ9Ik0yMC42LDQuOGwtMC4xLDkuMWMwLDAsMCwwLjEsMCwwLjFjLTIuNSwyLTYuMSwyLTguNiwwYy0xLjEtMC45LTIuNS0xLjQtNC0xLjRjLTEuMiwwLjEtMi4zLDAuNS0zLjQsMS4xVjQKCUM3LDIuNiwxMCwyLjksMTIuMiw0LjZjMi40LDEuOSw1LjcsMS45LDguMSwwYzAuMSwwLDAuMSwwLDAuMiwwQzIwLjUsNC43LDIwLjYsNC43LDIwLjYsNC44eiIvPgo8L3N2Zz4K"'
        )).replace(
          /"[\S]+?repeat\.svg"/gm,
          '"data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDIxLjAuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9InJlcGVhdCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgeD0iMHB4IiB5PSIwcHgiCgkgdmlld0JveD0iMCAwIDI0IDI0IiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCAyNCAyNDsiIHhtbDpzcGFjZT0icHJlc2VydmUiPgo8c3R5bGUgdHlwZT0idGV4dC9jc3MiPgoJLnN0MHtmaWxsOiNDRjhCMTc7fQoJLnN0MXtmaWxsOiNGRkZGRkY7fQo8L3N0eWxlPgo8dGl0bGU+cmVwZWF0PC90aXRsZT4KPHBhdGggY2xhc3M9InN0MCIgZD0iTTIzLjMsMTFjLTAuMywwLjYtMC45LDEtMS41LDFoLTEuNmMtMC4xLDEuMy0wLjUsMi41LTEuMSwzLjZjLTAuOSwxLjctMi4zLDMuMi00LjEsNC4xCgljLTEuNywwLjktMy42LDEuMi01LjUsMC45Yy0xLjgtMC4zLTMuNS0xLjEtNC45LTIuM2MtMC43LTAuNy0wLjctMS45LDAtMi42YzAuNi0wLjYsMS42LTAuNywyLjMtMC4ySDdjMC45LDAuNiwxLjksMC45LDIuOSwwLjkKCXMxLjktMC4zLDIuNy0wLjljMS4xLTAuOCwxLjgtMi4xLDEuOC0zLjVoLTEuNWMtMC45LDAtMS43LTAuNy0xLjctMS43YzAtMC40LDAuMi0wLjksMC41LTEuMmw0LjQtNC40YzAuNy0wLjYsMS43LTAuNiwyLjQsMEwyMyw5LjIKCUMyMy41LDkuNywyMy42LDEwLjQsMjMuMywxMXoiLz4KPHBhdGggY2xhc3M9InN0MSIgZD0iTTIxLjgsMTFoLTIuNmMwLDEuNS0wLjMsMi45LTEsNC4yYy0wLjgsMS42LTIuMSwyLjgtMy43LDMuNmMtMS41LDAuOC0zLjMsMS4xLTQuOSwwLjhjLTEuNi0wLjItMy4yLTEtNC40LTIuMQoJYy0wLjQtMC4zLTAuNC0wLjktMC4xLTEuMmMwLjMtMC40LDAuOS0wLjQsMS4yLTAuMWwwLDBjMSwwLjcsMi4yLDEuMSwzLjQsMS4xczIuMy0wLjMsMy4zLTFjMC45LTAuNiwxLjYtMS41LDItMi42CgljMC4zLTAuOSwwLjQtMS44LDAuMi0yLjhoLTIuNGMtMC40LDAtMC43LTAuMy0wLjctMC43YzAtMC4yLDAuMS0wLjMsMC4yLTAuNGw0LjQtNC40YzAuMy0wLjMsMC43LTAuMywwLjksMEwyMiw5LjgKCWMwLjMsMC4zLDAuNCwwLjYsMC4zLDAuOVMyMiwxMSwyMS44LDExeiIvPgo8L3N2Zz4K"'
        )).replace(
          /"[\S]+?rotate-left\.svg"/gm,
          '"data:image/svg+xml;base64,PHN2ZyBpZD0icm90YXRlLWNsb2Nrd2lzZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgMjQgMjQiPjxkZWZzPjxzdHlsZT4uY2xzLTF7ZmlsbDojM2Q3OWNjO30uY2xzLTJ7ZmlsbDojZmZmO308L3N0eWxlPjwvZGVmcz48dGl0bGU+cm90YXRlLWNsb2Nrd2lzZTwvdGl0bGU+PHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMjAuMzQsMTguMjFhMTAuMjQsMTAuMjQsMCwwLDEtOC4xLDQuMjIsMi4yNiwyLjI2LDAsMCwxLS4xNi00LjUyaDBhNS41OCw1LjU4LDAsMCwwLDQuMjUtMi41Myw1LjA2LDUuMDYsMCwwLDAsLjU0LTQuNjJBNC4yNSw0LjI1LDAsMCwwLDE1LjU1LDlhNC4zMSw0LjMxLDAsMCwwLTItLjhBNC44Miw0LjgyLDAsMCwwLDEwLjQsOWwxLjEyLDEuNDFBMS41OSwxLjU5LDAsMCwxLDEwLjM2LDEzSDIuNjdhMS41NiwxLjU2LDAsMCwxLTEuMjYtLjYzQTEuNTQsMS41NCwwLDAsMSwxLjEzLDExTDIuODUsMy41N0ExLjU5LDEuNTksMCwwLDEsNC4zOCwyLjQsMS41NywxLjU3LDAsMCwxLDUuNjIsM0w2LjcsNC4zNWExMC42NiwxMC42NiwwLDAsMSw3LjcyLTEuNjhBOS44OCw5Ljg4LDAsMCwxLDE5LDQuODEsOS42MSw5LjYxLDAsMCwxLDIxLjgzLDksMTAuMDgsMTAuMDgsMCwwLDEsMjAuMzQsMTguMjFaIi8+PHBhdGggY2xhc3M9ImNscy0yIiBkPSJNMTkuNTYsMTcuNjVhOS4yOSw5LjI5LDAsMCwxLTcuMzUsMy44MywxLjMxLDEuMzEsMCwwLDEtLjA4LTIuNjIsNi41Myw2LjUzLDAsMCwwLDUtMi45Miw2LjA1LDYuMDUsMCwwLDAsLjY3LTUuNTEsNS4zMiw1LjMyLDAsMCwwLTEuNjQtMi4xNiw1LjIxLDUuMjEsMCwwLDAtMi40OC0xQTUuODYsNS44NiwwLDAsMCw5LDguODRMMTAuNzQsMTFhLjU5LjU5LDAsMCwxLS40MywxSDIuN2EuNi42LDAsMCwxLS42LS43NUwzLjgxLDMuODNhLjU5LjU5LDAsMCwxLDEtLjIxbDEuNjcsMi4xYTkuNzEsOS43MSwwLDAsMSw3Ljc1LTIuMDcsOC44NCw4Ljg0LDAsMCwxLDQuMTIsMS45Miw4LjY4LDguNjgsMCwwLDEsMi41NCwzLjcyQTkuMTQsOS4xNCwwLDAsMSwxOS41NiwxNy42NVoiLz48L3N2Zz4="'
        )).replace(
          /"[\S]+?rotate-right\.svg"/gm,
          '"data:image/svg+xml;base64,PHN2ZyBpZD0icm90YXRlLWNvdW50ZXItY2xvY2t3aXNlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PGRlZnM+PHN0eWxlPi5jbHMtMXtmaWxsOiMzZDc5Y2M7fS5jbHMtMntmaWxsOiNmZmY7fTwvc3R5bGU+PC9kZWZzPjx0aXRsZT5yb3RhdGUtY291bnRlci1jbG9ja3dpc2U8L3RpdGxlPjxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTIyLjY4LDEyLjJhMS42LDEuNiwwLDAsMS0xLjI3LjYzSDEzLjcyYTEuNTksMS41OSwwLDAsMS0xLjE2LTIuNThsMS4xMi0xLjQxYTQuODIsNC44MiwwLDAsMC0zLjE0LS43Nyw0LjMxLDQuMzEsMCwwLDAtMiwuOCw0LjI1LDQuMjUsMCwwLDAtMS4zNCwxLjczLDUuMDYsNS4wNiwwLDAsMCwuNTQsNC42MkE1LjU4LDUuNTgsMCwwLDAsMTIsMTcuNzRoMGEyLjI2LDIuMjYsMCwwLDEtLjE2LDQuNTJBMTAuMjUsMTAuMjUsMCwwLDEsMy43NCwxOCwxMC4xNCwxMC4xNCwwLDAsMSwyLjI1LDguNzgsOS43LDkuNywwLDAsMSw1LjA4LDQuNjQsOS45Miw5LjkyLDAsMCwxLDkuNjYsMi41YTEwLjY2LDEwLjY2LDAsMCwxLDcuNzIsMS42OGwxLjA4LTEuMzVhMS41NywxLjU3LDAsMCwxLDEuMjQtLjYsMS42LDEuNiwwLDAsMSwxLjU0LDEuMjFsMS43LDcuMzdBMS41NywxLjU3LDAsMCwxLDIyLjY4LDEyLjJaIi8+PHBhdGggY2xhc3M9ImNscy0yIiBkPSJNMjEuMzgsMTEuODNIMTMuNzdhLjU5LjU5LDAsMCwxLS40My0xbDEuNzUtMi4xOWE1LjksNS45LDAsMCwwLTQuNy0xLjU4LDUuMDcsNS4wNywwLDAsMC00LjExLDMuMTdBNiw2LDAsMCwwLDcsMTUuNzdhNi41MSw2LjUxLDAsMCwwLDUsMi45MiwxLjMxLDEuMzEsMCwwLDEtLjA4LDIuNjIsOS4zLDkuMywwLDAsMS03LjM1LTMuODJBOS4xNiw5LjE2LDAsMCwxLDMuMTcsOS4xMiw4LjUxLDguNTEsMCwwLDEsNS43MSw1LjQsOC43Niw4Ljc2LDAsMCwxLDkuODIsMy40OGE5LjcxLDkuNzEsMCwwLDEsNy43NSwyLjA3bDEuNjctMi4xYS41OS41OSwwLDAsMSwxLC4yMUwyMiwxMS4wOEEuNTkuNTksMCwwLDEsMjEuMzgsMTEuODNaIi8+PC9zdmc+"'
        );
        const svgUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
          html
        )}`;
        document.body.removeChild(container);
        console.log(
          "%c ",
          `font-size: 1px; padding-right: ${width}px; padding-bottom: ${height}px; background-image: url('${svgUrl}'); background-repeat: no-repeat; background-size: contain; color: transparent;`
        );
      }
    }
  }
  function warnError(Blockly, vm, translate, error, id, target) {
    if (Blockly) {
      if (vm.runtime.getEditingTarget()?.id !== target && vm.runtime.getTargetById(target)) {
        vm.setEditingTarget(target);
      }
      const workspace = Blockly.getMainWorkspace();
      workspace.centerOnBlock(id, true);
      let original = "";
      const div = show(
        Blockly,
        id,
        [
          IconGroup([
            HelpIcon(
              translate({
                id: "lpp.tooltip.button.help.more",
                default: "Show detail.",
                description: "Show detail button."
              }),
              translate({
                id: "lpp.tooltip.button.help.less",
                default: "Hide detail.",
                description: "Hide detail button."
              }),
              () => {
                if (div) {
                  const v = div.getElementsByClassName("lpp-hint")[0];
                  if (v) {
                    original = v.textContent ?? "";
                    v.textContent = `\u{1F4A1} ${translate({
                      id: `lpp.error.${error}.detail`,
                      default: `Text [lpp.error.${error}.detail]`,
                      description: "Error detail message."
                    })}`;
                  }
                }
              },
              () => {
                if (div) {
                  const v = div.getElementsByClassName("lpp-hint")[0];
                  if (v) {
                    v.textContent = original;
                  }
                }
              }
            ),
            CloseIcon(
              Blockly,
              translate({
                id: "lpp.tooltip.button.close",
                default: "Close this hint.",
                description: "Close button."
              })
            )
          ]),
          Title(
            `\u2139\uFE0F ${translate({
              id: `lpp.error.${error}.summary`,
              default: `Text [lpp.error.${error}.summary]`,
              description: "Error summary message."
            })}`
          ),
          document.createElement("br"),
          Text(
            `\u{1F50D} ${translate({ id: "lpp.error.hint", default: "For further information please check DevTools Console.", description: "Open DevTools hint." })}`,
            "lpp-hint"
          )
        ],
        "left"
      );
      if (!div) {
        notificationAlert({
          title: `\u274C ${translate({
            id: `lpp.error.${error}.summary`,
            default: `Text [lpp.error.${error}.summary]`,
            description: "Error summary message."
          })}`,
          body: `\u{1F4CC} ${translate({
            id: "lpp.error.position",
            default: "Position:",
            description: "Position indicator."
          })} ${id}
\u{1F50D} ${translate({ id: "lpp.error.hint", default: "For further information please check DevTools Console.", description: "Open DevTools hint." })}`,
          tag: "lppError",
          silent: false
        });
      }
    } else {
      notificationAlert({
        title: `\u274C ${translate({ id: "lpp.error.releaseMode.summary", default: "The code encountered an error while running.", description: "Release mode error message." })}`,
        body: `\u2139\uFE0F ${translate({
          id: "lpp.error.releaseMode.detail",
          default: "The program may not work as intended. Please contact project maintainers with this message for help.",
          description: "Release mode error hint."
        })}
\u{1F50D} ${translate({ id: "lpp.error.hint", default: "For further information please check DevTools Console.", description: "Open DevTools hint." })}`,
        tag: "lppError",
        silent: true
      });
    }
    console.groupCollapsed(
      `\u274C ${translate({
        id: `lpp.error.${error}.summary`,
        default: `Text [lpp.error.${error}.summary]`,
        description: "Error summary message."
      })}`
    );
    if (Blockly) {
      console.log(
        `\u{1F4A1} ${translate({
          id: `lpp.error.${error}.detail`,
          default: `Text [lpp.error.${error}.detail]`,
          description: "Error detail message."
        })}`
      );
      const block = Blockly.getMainWorkspace()?.getBlockById(id);
      const svgRoot = block?.getSvgRoot();
      console.groupCollapsed(
        `\u{1F4CC} ${translate({
          id: "lpp.error.position",
          default: "Position:",
          description: "Position indicator."
        })} ${id}`
      );
      if (svgRoot) {
        showTraceback(svgRoot);
        console.log(svgRoot);
      } else {
        console.log(
          `\u2753 ${translate({ id: "lpp.error.blockNotFound", default: "Unable to find the block in Blockly workspace. The block might not belong to the target that you are currently editing.", description: "Block not found hint." })}`
        );
      }
      console.groupEnd();
    } else {
      console.log(
        `\u2139\uFE0F ${translate({
          id: "lpp.error.releaseMode.detail",
          default: "The program may not work as intended. Please contact project maintainers with this message for help.",
          description: "Release mode error hint."
        })}`
      );
      console.log(
        `\u{1F4CC} ${translate({
          id: "lpp.error.position",
          default: "Position:",
          description: "Position indicator."
        })} ${id}`
      );
    }
    console.groupEnd();
  }
  function warnException(Blockly, vm, translate, exception) {
    if (Blockly) {
      const getTraceback = () => {
        const text = [];
        text.push(
          `\u{1F4A1} ${translate({
            id: "lpp.error.uncaughtException.detail",
            default: "Please use try-catch block to catch exceptions or the code will stop execution.",
            description: "Uncaught exception summary."
          })}`,
          document.createElement("br"),
          document.createElement("br")
        );
        text.push(
          `\u{1F914} ${translate({ id: "lpp.error.uncaughtException.exception", default: "Exception:", description: "Exception hint." })}`,
          document.createElement("br"),
          Inspector(Blockly, vm, translate, exception.value),
          // TODO: Better design
          document.createElement("br")
        );
        text.push(
          `\u{1F47E} ${translate({ id: "lpp.error.uncaughtException.traceback", default: "Traceback:", description: "Traceback hint." })}`
        );
        const list = document.createElement("ul");
        list.classList.add("lpp-list");
        for (const [index, value] of exception.stack.entries()) {
          const li = document.createElement("li");
          const traceback = document.createElement("span");
          traceback.classList.add("lpp-code");
          if (Blockly && value instanceof LppTraceback2.Block) {
            if (vm.runtime.getTargetById(value.target)) {
              const workspace = Blockly.getMainWorkspace();
              traceback.classList.add("lpp-traceback-stack-enabled");
              traceback.title = translate({
                id: "lpp.tooltip.button.scrollToBlockEnabled",
                default: "Scroll to this block.",
                description: "Scroll button text."
              });
              traceback.addEventListener("click", () => {
                const box = Blockly.DropDownDiv.getContentDiv().getElementsByClassName(
                  "valueReportBox"
                )[0];
                vm.setEditingTarget(value.target);
                workspace.centerOnBlock(value.block, true);
                Blockly.DropDownDiv.hideWithoutAnimation();
                Blockly.DropDownDiv.clearContent();
                Blockly.DropDownDiv.getContentDiv().append(box);
                Blockly.DropDownDiv.showPositionedByBlock(
                  workspace,
                  workspace.getBlockById(value.block)
                );
              });
            } else {
              traceback.classList.add("lpp-traceback-stack-disabled");
              traceback.title = translate({
                id: "lpp.tooltip.button.scrollToBlockDisabled",
                default: "Unable to find this block in project.",
                description: "Block not found (for serialized fn) hint."
              });
            }
          } else if (value instanceof LppTraceback2.NativeFn) {
            traceback.title = translate({
              id: "lpp.tooltip.button.nativeFn",
              default: "This is native function. For further information please check DevTools Console.",
              description: "Native function hint."
            });
          }
          traceback.textContent = value.toString();
          li.append(`\u{1F4CC} ${index} \u27A1\uFE0F `, traceback);
          list.append(li);
        }
        text.push(list);
        return text;
      };
      let flag = false;
      for (const stack of exception.stack.toReversed()) {
        if (stack instanceof LppTraceback2.Block && vm.runtime.getTargetById(stack.target)) {
          vm.setEditingTarget(stack.target);
          const workspace = Blockly.getMainWorkspace();
          workspace.centerOnBlock(stack.block, true);
          let original = "";
          const div = show(
            Blockly,
            stack.block,
            [
              IconGroup([
                HelpIcon(
                  translate({
                    id: "lpp.tooltip.button.help.more",
                    default: "Show detail.",
                    description: "Show detail button."
                  }),
                  translate({
                    id: "lpp.tooltip.button.help.less",
                    default: "Hide detail.",
                    description: "Hide detail button."
                  }),
                  () => {
                    if (div) {
                      const v = div.getElementsByClassName("lpp-hint")[0];
                      if (v) {
                        original = v.textContent ?? "";
                        while (v.firstChild) v.removeChild(v.firstChild);
                        v.append(...getTraceback());
                      }
                    }
                  },
                  () => {
                    if (div) {
                      const v = div.getElementsByClassName("lpp-hint")[0];
                      if (v) {
                        v.textContent = original;
                      }
                    }
                  }
                ),
                CloseIcon(
                  Blockly,
                  translate({
                    id: "lpp.tooltip.button.close",
                    default: "Close this hint.",
                    description: "Close button."
                  })
                )
              ]),
              Title(
                `\u2139\uFE0F ${translate({ id: "lpp.error.uncaughtException.summary", default: "Uncaught exception.", description: "Uncaught exception hint." })}`
              ),
              document.createElement("br"),
              Text(
                `\u{1F50D} ${translate({ id: "lpp.error.hint", default: "For further information please check DevTools Console.", description: "Open DevTools hint." })}`,
                "lpp-hint"
              )
            ],
            "left"
          );
          flag = !!div;
          break;
        }
      }
      if (!flag)
        notificationAlert({
          title: `\u274C ${translate({ id: "lpp.error.uncaughtException.summary", default: "Uncaught exception.", description: "Uncaught exception hint." })}`,
          body: `\u{1F4A1} ${translate({
            id: "lpp.error.uncaughtException.detail",
            default: "Please use try-catch block to catch exceptions or the code will stop execution.",
            description: "Uncaught exception summary."
          })}
\u{1F50D} ${translate({ id: "lpp.error.hint", default: "For further information please check DevTools Console.", description: "Open DevTools hint." })}`,
          tag: "lppError",
          silent: false
        });
    } else {
      notificationAlert({
        title: `\u274C ${translate({ id: "lpp.error.releaseMode.summary", default: "The code encountered an error while running.", description: "Release mode error message." })}`,
        body: `\u2139\uFE0F ${translate({
          id: "lpp.error.releaseMode.detail",
          default: "The program may not work as intended. Please contact project maintainers with this message for help.",
          description: "Release mode error hint."
        })}
\u{1F50D} ${translate({ id: "lpp.error.hint", default: "For further information please check DevTools Console.", description: "Open DevTools hint." })}`,
        tag: "lppError",
        silent: true
      });
    }
    console.groupCollapsed(
      `\u274C ${translate({ id: "lpp.error.uncaughtException.summary", default: "Uncaught exception.", description: "Uncaught exception hint." })}`
    );
    if (Blockly)
      console.log(
        `\u{1F4A1} ${translate({
          id: "lpp.error.uncaughtException.detail",
          default: "Please use try-catch block to catch exceptions or the code will stop execution.",
          description: "Uncaught exception summary."
        })}`
      );
    else
      console.log(
        `\u2139\uFE0F ${translate({
          id: "lpp.error.releaseMode.detail",
          default: "The program may not work as intended. Please contact project maintainers with this message for help.",
          description: "Release mode error hint."
        })}`
      );
    console.log(
      `\u{1F914} ${translate({ id: "lpp.error.uncaughtException.exception", default: "Exception:", description: "Exception hint." })}`,
      exception.value
    );
    console.groupCollapsed(
      `\u{1F47E} ${translate({ id: "lpp.error.uncaughtException.traceback", default: "Traceback:", description: "Traceback hint." })}`
    );
    for (const [idx, value] of exception.stack.entries()) {
      if (Blockly) {
        if (value instanceof LppTraceback2.Block) {
          const block = Blockly.getMainWorkspace()?.getBlockById(
            value.block
          );
          const svgRoot = block?.getSvgRoot();
          console.groupCollapsed(`\u{1F4CC} ${idx + 1} \u27A1\uFE0F`, value.block);
          if (svgRoot) {
            showTraceback(svgRoot);
            console.log(svgRoot);
          } else {
            console.log(
              `\u2753 ${translate({ id: "lpp.error.blockNotFound", default: "Unable to find the block in Blockly workspace. The block might not belong to the target that you are currently editing.", description: "Block not found hint." })}`
            );
          }
          if (value.context)
            console.log(
              `\u{1F6E0}\uFE0F ${translate({ id: "lpp.error.context", default: "Context:", description: "Context hint." })}`,
              value.context
            );
          console.groupEnd();
        } else if (value instanceof LppTraceback2.NativeFn) {
          console.groupCollapsed(`\u{1F4CC} ${idx + 1} \u27A1\uFE0F`, value.fn);
          console.log(
            `\u{1F6E0}\uFE0F ${translate({ id: "lpp.error.self", default: "This:", description: "Self object hint." })}`,
            value.self
          );
          console.log(
            `\u{1F6E0}\uFE0F ${translate({ id: "lpp.error.arguments", default: "Arguments:", description: "Arguments hint." })}`,
            value.args
          );
          console.groupEnd();
        } else {
          console.log(`\u{1F4CC} ${idx + 1} \u27A1\uFE0F`, value.toString());
        }
      } else {
        console.log(`\u{1F4CC} ${idx + 1} \u27A1\uFE0F`, value.toString());
      }
    }
    console.groupEnd();
    console.groupEnd();
  }
  if (globalStyle) {
    globalStyle.textContent += `
.lpp-list {
  list-style-type: disc;
  padding: 0;
  margin-left: 19.5px;
  margin-top: 4px;
  margin-bottom: 0;
}
.lpp-list li {
  line-height: 100%;
  margin-top: 0;
  margin-bottom: 4px;
}
.lpp-code {
  font-family: "Source Code Pro", "Fira Code", "DejaVu Sans Mono", "Cascadia Code", "Jetbrains Mono", "Lucida Console", Consolas, monospace;
}
.lpp-traceback-stack-enabled {
  transition: color 0.25s ease-out;
}
.lpp-traceback-stack-disabled {
  transition: color 0.25s ease-out;
}
.lpp-traceback-stack-enabled:hover {
  cursor: pointer;
  color: gray;
  user-select: text;
}
.lpp-traceback-stack-disabled:hover {
  cursor: not-allowed;
  color: red;
  user-select: text;
}
`;
  }

  // src/impl/blockly/extension.ts
  var Button = class {
    /**
     * Construct a button.
     * @param id Button ID.
     * @param lazyText A function that returns button text.
     */
    constructor(id, lazyText) {
      this.id = id;
      this.lazyText = lazyText;
    }
    inject() {
    }
    export() {
      return [
        {
          func: this.id,
          // Turbowarp extension
          blockType: "button",
          text: this.lazyText()
        }
      ];
    }
  };
  var Category = class {
    /**
     * Construct a category.
     * @param lazyLabel A function that returns category label.
     */
    constructor(lazyLabel) {
      this.lazyLabel = lazyLabel;
      this.block = /* @__PURE__ */ new Map();
    }
    block;
    /**
     * Inject blocks to Blockly. Can be called multiple times for mixin.
     * @param Blockly Blockly instance.
     * @param extension Parent extension.
     */
    inject(Blockly, extension) {
      const prepatch = (block) => {
        block.setCategory(extension.id);
        block.setInputsInline(true);
        block.setColour(extension.color);
      };
      for (const [key, value] of this.block.entries()) {
        const map = value.init(Blockly, null);
        const res = {};
        if (typeof map === "function") {
          res.init = function(...args) {
            if (!(this instanceof Blockly.Block)) {
              return;
            }
            prepatch(this);
            const fn = value.init(Blockly, this);
            return fn(...args);
          };
        } else {
          for (const method of Object.keys(map)) {
            res[method] = function(...args) {
              if (!(this instanceof Blockly.Block)) {
                return;
              }
              if (method === "init") {
                prepatch(this);
              }
              const map2 = value.init(Blockly, this);
              return map2[method].apply(window, args);
            };
          }
        }
        Reflect.defineProperty(Blockly.Blocks, `${extension.id}_${key}`, {
          get() {
            return res;
          },
          set() {
          },
          configurable: true
        });
      }
    }
    /**
     * Register a block under a category.
     * @param name Block name (ID).
     * @param block Block descriptor.
     * @returns This for chaining.
     */
    register(name, block) {
      this.block.set(name, block);
      return this;
    }
    /**
     * Export blocks as Scratch metadata.
     * @returns Scratch metadata.
     */
    export() {
      return [
        {
          blockType: "label",
          text: this.lazyLabel()
        }
      ].concat(
        Array.from(this.block.entries()).map(
          ([opcode, value]) => value.type === "hat" ? {
            blockType: "hat",
            opcode,
            text: "",
            arguments: {},
            isEdgeActivated: false,
            shouldRestartExistingThreads: true
          } : {
            blockType: value.type,
            opcode,
            text: "",
            arguments: {}
          }
        )
      );
    }
  };
  var Extension = class {
    /**
     * Construct an extension.
     * @param id Extension id.
     * @param color Block color (experimental).
     */
    constructor(id, color) {
      this.id = id;
      this.color = color;
    }
    blocks = [];
    /**
     * Register an button, category, etc.
     * @param block Object to register.
     * @returns This for chaining.
     */
    register(block) {
      this.blocks.push(block);
      return this;
    }
    /**
     * Inject blocks to Blockly. Can be called multiple times for mixin.
     * @param Blockly
     */
    inject(Blockly) {
      for (const v of this.blocks) {
        v.inject(Blockly, this);
      }
    }
    /**
     * Export blocks as Scratch metadata.
     * @returns Scratch metadata.
     */
    export() {
      return this.blocks.map((v) => v.export()).flat(1);
    }
  };

  // src/impl/blockly/middleware.ts
  function _ReporterBase(fn, type) {
    const prepatch = (Blockly, block) => {
      const SHAPE_MAP = {
        square: Blockly.OUTPUT_SHAPE_SQUARE,
        round: Blockly.OUTPUT_SHAPE_ROUND,
        hexagon: Blockly.OUTPUT_SHAPE_HEXAGONAL
      };
      block.setOutput(true, type === "hexagon" ? "Boolean" : "String");
      block.setOutputShape(SHAPE_MAP[type]);
    };
    return {
      init(Blockly, block) {
        const map = fn(Blockly, block);
        if (typeof map === "function") {
          return (...args) => {
            prepatch(Blockly, block);
            return map(...args);
          };
        } else if (map.init) {
          const _init = map.init;
          map.init = (...args) => {
            prepatch(Blockly, block);
            return _init(...args);
          };
        }
        return map;
      },
      type: "reporter"
    };
  }
  function Command(fn, isTerminal = false) {
    const prepatch = (Blockly, block) => {
      block.setNextStatement(!isTerminal);
      block.setPreviousStatement(true);
      block.setOutputShape(Blockly.OUTPUT_SHAPE_SQUARE);
    };
    return {
      init(Blockly, block) {
        const map = fn(Blockly, block);
        if (typeof map === "function") {
          return (...args) => {
            prepatch(Blockly, block);
            return map(...args);
          };
        } else if (map.init) {
          const _init = map.init;
          map.init = (...args) => {
            prepatch(Blockly, block);
            return _init(...args);
          };
        }
        return map;
      },
      type: "command"
    };
  }
  function Hat(fn, isTerminal = false) {
    const prepatch = (Blockly, block) => {
      block.setNextStatement(!isTerminal);
      block.setOutputShape(Blockly.OUTPUT_SHAPE_SQUARE);
    };
    return {
      init(Blockly, block) {
        const map = fn(Blockly, block);
        if (typeof map === "function") {
          return (...args) => {
            prepatch(Blockly, block);
            return map(...args);
          };
        } else if (map.init) {
          const _init = map.init;
          map.init = (...args) => {
            prepatch(Blockly, block);
            return _init(...args);
          };
        }
        return map;
      },
      type: "hat"
    };
  }
  var Reporter;
  ((Reporter2) => {
    function Square(fn) {
      return _ReporterBase(fn, "square");
    }
    Reporter2.Square = Square;
    function Round(fn) {
      return _ReporterBase(fn, "round");
    }
    Reporter2.Round = Round;
    function Hexagon(fn) {
      return _ReporterBase(fn, "hexagon");
    }
    Reporter2.Hexagon = Hexagon;
  })(Reporter || (Reporter = {}));

  // src/impl/blockly/input.ts
  var input_exports = {};
  __export(input_exports, {
    Any: () => Any,
    Statement: () => Statement,
    String: () => String2,
    Text: () => Text2
  });
  function addShadow(field, value) {
    const elem = document.createElement("shadow");
    const child = document.createElement("field");
    elem.setAttribute("type", "text");
    child.setAttribute("name", "TEXT");
    child.textContent = value;
    elem.append(child);
    field.connection.setShadowDom(elem);
    field.connection.respawnShadow_();
    return field;
  }
  function addNullShadow(field) {
    field.connection.setShadowDom(null);
    field.connection.respawnShadow_();
    return field;
  }
  function String2(block, name, value) {
    const field = block.appendValueInput(name);
    const workspace = block.workspace;
    if (block.isInsertionMarker() || workspace.currentGesture_?.isDraggingBlock_ && workspace.currentGesture_?.targetBlock_?.type === block.type)
      return field;
    return addShadow(field, value);
  }
  function Any(block, name) {
    const field = block.appendValueInput(name);
    const workspace = block.workspace;
    if (block.isInsertionMarker() || workspace.currentGesture_?.isDraggingBlock_ && workspace.currentGesture_?.targetBlock_?.type === block.type)
      return field;
    return addNullShadow(field);
  }
  function Text2(block, name, value) {
    if (typeof value === "string") return Text2(block, name, [value]);
    const input = block.appendDummyInput(name);
    value.forEach((value2) => input.appendField(value2));
    return input;
  }
  function Statement(block, name) {
    return block.appendStatementInput(name);
  }

  // src/impl/block.ts
  function isMutableBlock(block) {
    const v = block;
    return typeof v.length === "number";
  }
  var initalizeField = /* @__PURE__ */ (() => {
    let cache;
    return function initalizeField2(Blockly) {
      const scratchBlocks = Blockly;
      const v = Blockly.FieldImage;
      return cache ?? (cache = class FieldImageButton extends v {
        constructor(src, width, height, callback, opt_alt, flip_rtl, padding) {
          super(src, width, height, opt_alt, flip_rtl);
          this.callback = callback;
          this.padding = padding;
        }
        init() {
          if (this.fieldGroup_) {
            return;
          }
          super.init();
          this.mouseDownWrapper_ = scratchBlocks.bindEventWithChecks_(
            this.getSvgRoot(),
            "mousedown",
            this,
            this.onMouseDown_
          );
          const svgRoot = this.getSvgRoot();
          if (svgRoot) {
            svgRoot.style.cursor = "pointer";
          }
        }
        showEditor_() {
          if (this.callback) {
            this.callback();
          }
        }
        getSize() {
          if (!this.size_.width) {
            this.render_();
          }
          if (this.padding) return this.size_;
          return new this.size_.constructor(
            Math.max(1, this.size_.width - scratchBlocks.BlockSvg.SEP_SPACE_X),
            this.size_.height
          );
        }
        EDITABLE = true;
      });
    };
  })();
  var plusImage = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0Ij48cGF0aCBkPSJNMTggMTBoLTR2LTRjMC0xLjEwNC0uODk2LTItMi0ycy0yIC44OTYtMiAybC4wNzEgNGgtNC4wNzFjLTEuMTA0IDAtMiAuODk2LTIgMnMuODk2IDIgMiAybDQuMDcxLS4wNzEtLjA3MSA0LjA3MWMwIDEuMTA0Ljg5NiAyIDIgMnMyLS44OTYgMi0ydi00LjA3MWw0IC4wNzFjMS4xMDQgMCAyLS44OTYgMi0ycy0uODk2LTItMi0yeiIgZmlsbD0id2hpdGUiIC8+PC9zdmc+Cg==";
  var minusImage = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0Ij48cGF0aCBkPSJNMTggMTFoLTEyYy0xLjEwNCAwLTIgLjg5Ni0yIDJzLjg5NiAyIDIgMmgxMmMxLjEwNCAwIDItLjg5NiAyLTJzLS44OTYtMi0yLTJ6IiBmaWxsPSJ3aGl0ZSIgLz48L3N2Zz4K";
  function defineExtension(id, color, runtime, translate) {
    const Plus = (Blockly, block) => {
      const FieldImageButton = initalizeField(Blockly);
      return new FieldImageButton(
        plusImage,
        15,
        15,
        () => {
          if (block.mutationToDom && block.domToMutation) {
            Blockly.Events.setGroup(true);
            const state = block.mutationToDom();
            const oldExtraState = Blockly.Xml.domToText(state);
            const length = state.getAttribute("length");
            if (length !== null) {
              state.setAttribute("length", String(parseInt(length, 10) + 1));
            }
            block.domToMutation(state);
            block.initSvg();
            block.render();
            Blockly.Events.fire(
              new Blockly.Events.BlockChange(
                block,
                "mutation",
                "length",
                oldExtraState,
                Blockly.Xml.domToText(block.mutationToDom())
              )
            );
            Blockly.Events.setGroup(false);
          }
        },
        "+",
        false,
        true
      );
    };
    const Minus = (Blockly, block) => {
      const FieldImageButton = initalizeField(Blockly);
      return new FieldImageButton(
        minusImage,
        15,
        15,
        () => {
          if (block.mutationToDom && block.domToMutation) {
            Blockly.Events.setGroup(true);
            const state = block.mutationToDom();
            const oldExtraState = Blockly.Xml.domToText(state);
            const length = state.getAttribute("length");
            if (length !== null) {
              state.setAttribute(
                "length",
                String(Math.max(0, parseInt(length, 10) - 1))
              );
            }
            block.domToMutation(state);
            block.initSvg();
            block.render();
            Blockly.Events.fire(
              new Blockly.Events.BlockChange(
                block,
                "mutation",
                "length",
                oldExtraState,
                Blockly.Xml.domToText(block.mutationToDom())
              )
            );
            Blockly.Events.setGroup(false);
          }
        },
        "-",
        false,
        true
      );
    };
    const updateButton = (Blockly, block, minValue = 0, maxValue = Infinity) => {
      if (block.length !== void 0) {
        block.removeInput("MINUS", true);
        block.removeInput("PLUS", true);
        const start = block.inputList[0]?.name;
        if (block.length < maxValue) {
          block.appendDummyInput("PLUS").appendField(Plus(Blockly, block));
          if (start) block.moveInputBefore("PLUS", start);
        }
        if (block.length > minValue) {
          block.appendDummyInput("MINUS").appendField(Minus(Blockly, block));
          if (start) block.moveInputBefore("MINUS", start);
        }
      }
    };
    function cleanInputs(id2, targetInput) {
      const target = runtime.getEditingTarget();
      if (!target) return;
      const block = target.blocks.getBlock(id2);
      if (!block) return;
      const inputs = block.inputs;
      for (const name of Object.keys(inputs)) {
        const input = inputs[name];
        if (targetInput.includes(name)) {
          const blocks = target.blocks;
          const targetBlock = blocks.getBlock(input.block);
          if (!targetBlock || targetBlock.opcode === "text") {
            blocks.deleteBlock(input.block);
            blocks.deleteBlock(input.shadow);
          } else {
            targetBlock.parent = null;
            targetBlock.topLevel = true;
          }
          delete inputs[name];
        }
      }
    }
    return new Extension(id, color).register(
      new Button(
        "documentation",
        () => `\u{1F4EB} ${translate({ id: "lpp.documentation", default: "Open documentation", description: "Documentation button." })}`
      )
    ).register(
      new Category(
        () => `#\uFE0F ${translate({ id: "lpp.category.builtin", default: "Builtin", description: "Builtin category." })}`
      ).register(
        "builtinType",
        Reporter.Round((Blockly, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.builtin.type",
              default: "Predefined builtin data types. Includes everything which language feature requires.",
              description: "Builtin types tooltip."
            })
          );
          block.appendDummyInput().appendField(
            new Blockly.FieldDropdown([
              ["Boolean", "Boolean"],
              ["Number", "Number"],
              ["String", "String"],
              ["Array", "Array"],
              ["Object", "Object"],
              ["Function", "Function"],
              ["Promise", "Promise"]
            ]),
            "value"
          );
        })
      ).register(
        "builtinError",
        Reporter.Round((Blockly, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.builtin.error",
              default: "Predefined builtin error types. Includes all errors which builtin classes throw.",
              description: "Builtin errors tooltip."
            })
          );
          block.appendDummyInput().appendField(
            new Blockly.FieldDropdown([
              ["Error", "Error"],
              ["IllegalInvocationError", "IllegalInvocationError"],
              ["SyntaxError", "SyntaxError"]
            ]),
            "value"
          );
        })
      ).register(
        "builtinUtility",
        Reporter.Round((Blockly, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.builtin.utility",
              default: "Predefined builtin utility types. Includes methods to process data.",
              description: "Builtin utilities tooltip."
            })
          );
          block.appendDummyInput().appendField(
            new Blockly.FieldDropdown([
              ["JSON", "JSON"],
              ["Math", "Math"],
              ["Canvas", "Canvas"],
              ["Mouse", "Mouse"],
              ["Keyboard", "Keyboard"]
            ]),
            "value"
          );
        })
      )
    ).register(
      new Category(
        () => `\u{1F3D7} ${translate({ id: "lpp.category.construct", default: "Construction", description: "Construction category." })}`
      ).register(
        "constructLiteral",
        Reporter.Round((Blockly, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.construct.literal",
              default: "Construct special literals in lpp.",
              description: "Literal tooltip."
            })
          );
          block.appendDummyInput().appendField(
            new Blockly.FieldDropdown([
              ["null", "null"],
              ["true", "true"],
              ["false", "false"],
              ["NaN", "NaN"],
              ["Infinity", "Infinity"]
            ]),
            "value"
          );
        })
      ).register(
        "constructNumber",
        Reporter.Square((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.construct.Number",
              default: "Construct a Number object by Scratch literal.",
              description: "Number constructor tooltip."
            })
          );
          input_exports.Text(block, "BEGIN", [
            translate({
              id: "lpp.block.construct.Number",
              default: "Number",
              description: "Number constructor block."
            }),
            "("
          ]);
          input_exports.String(block, "value", "10");
          input_exports.Text(block, "END", `)`);
        })
      ).register(
        "constructString",
        Reporter.Square((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.construct.String",
              default: "Construct a String object by Scratch literal.",
              description: "String constructor tooltip."
            })
          );
          input_exports.Text(block, "BEGIN", [
            translate({
              id: "lpp.block.construct.String",
              default: "String",
              description: "String constructor block."
            }),
            "("
          ]);
          input_exports.String(block, "value", "\u{1F524}");
          input_exports.Text(block, "END", `)`);
        })
      ).register(
        "constructArray",
        Reporter.Square((Blockly, block) => ({
          init() {
            block.setTooltip(
              translate({
                id: "lpp.tooltip.construct.Array",
                default: 'Construct an Array object with specified structure. Use "+" to add or "-" to remove an element.',
                description: "Array constructor tooltip."
              })
            );
            const property = block;
            input_exports.Text(block, "BEGIN", "[");
            input_exports.Text(block, "END", "]");
            property.length = 0;
            updateButton(Blockly, property);
          },
          mutationToDom() {
            const elem = document.createElement("mutation");
            if (isMutableBlock(block)) {
              elem.setAttribute("length", String(block.length));
            }
            return elem;
          },
          domToMutation(mutation) {
            const length = parseInt(mutation.getAttribute("length") ?? "0", 10);
            if (isMutableBlock(block)) {
              if (length > block.length) {
                for (let i = block.length; i < length; i++) {
                  if (i > 0) {
                    block.appendDummyInput(`COMMA_${i}`).appendField(",");
                    block.moveInputBefore(`COMMA_${i}`, "END");
                  }
                  input_exports.Any(block, `ARG_${i}`);
                  block.moveInputBefore(`ARG_${i}`, "END");
                }
              } else {
                Blockly.Events.disable();
                const removeList = [];
                for (let i = length; i < block.length; i++) {
                  removeList.push(`ARG_${i}`, `COMMA_${i}`);
                }
                removeList.forEach((v) => block.removeInput(v, true));
                cleanInputs(block.id, removeList);
                Blockly.Events.enable();
              }
              block.length = length;
              updateButton(Blockly, block);
            }
          }
        }))
      ).register(
        "constructObject",
        Reporter.Square((Blockly, block) => ({
          init() {
            block.setTooltip(
              translate({
                id: "lpp.tooltip.construct.Object",
                default: 'Construct an Object object with specified structure. Use "+" to add or "-" to remove an element.',
                description: "Object constructor tooltip."
              })
            );
            const property = block;
            input_exports.Text(block, "BEGIN", "{");
            input_exports.Text(block, "END", "}");
            property.length = 0;
            updateButton(Blockly, property);
          },
          mutationToDom() {
            const elem = document.createElement("mutation");
            if (isMutableBlock(block)) {
              elem.setAttribute("length", String(block.length));
            }
            return elem;
          },
          domToMutation(mutation) {
            const length = parseInt(mutation.getAttribute("length") ?? "0", 10);
            if (isMutableBlock(block)) {
              if (length > block.length) {
                for (let i = block.length; i < length; i++) {
                  if (i > 0) {
                    block.appendDummyInput(`COMMA_${i}`).appendField(",");
                    block.moveInputBefore(`COMMA_${i}`, "END");
                  }
                  input_exports.String(block, `KEY_${i}`, "");
                  input_exports.Text(block, `COLON_${i}`, ":");
                  input_exports.Any(block, `VALUE_${i}`);
                  block.moveInputBefore(`VALUE_${i}`, "END");
                  block.moveInputBefore(`COLON_${i}`, `VALUE_${i}`);
                  block.moveInputBefore(`KEY_${i}`, `COLON_${i}`);
                }
              } else {
                Blockly.Events.disable();
                const removeList = [];
                for (let i = length; i < block.length; i++) {
                  removeList.push(
                    `KEY_${i}`,
                    `COLON_${i}`,
                    `VALUE_${i}`,
                    `COMMA_${i}`
                  );
                }
                removeList.forEach((v) => block.removeInput(v, true));
                cleanInputs(block.id, removeList);
                Blockly.Events.enable();
              }
              block.length = length;
              updateButton(Blockly, block);
            }
          }
        }))
      ).register(
        "constructFunction",
        Reporter.Square((Blockly, block) => ({
          init() {
            block.setTooltip(
              translate({
                id: "lpp.tooltip.construct.Function",
                default: 'Construct an Function object. Use "+" to add or "-" to remove an argument.',
                description: "Function constructor tooltip."
              })
            );
            const property = block;
            input_exports.Text(block, "BEGIN", [
              translate({
                id: "lpp.block.construct.Function",
                default: "function",
                description: "Function constructor block."
              }),
              "("
            ]);
            input_exports.Text(block, "END", ")");
            input_exports.Statement(block, "SUBSTACK");
            property.length = 0;
            updateButton(Blockly, property);
          },
          mutationToDom() {
            const elem = document.createElement("mutation");
            if (isMutableBlock(block)) {
              elem.setAttribute("length", String(block.length));
            }
            return elem;
          },
          domToMutation(mutation) {
            const length = parseInt(mutation.getAttribute("length") ?? "0", 10);
            if (isMutableBlock(block)) {
              if (length > block.length) {
                for (let i = block.length; i < length; i++) {
                  if (i > 0) {
                    block.appendDummyInput(`COMMA_${i}`).appendField(",");
                    block.moveInputBefore(`COMMA_${i}`, "END");
                  }
                  input_exports.String(block, `ARG_${i}`, "");
                  block.moveInputBefore(`ARG_${i}`, "END");
                }
              } else {
                Blockly.Events.disable();
                const removeList = [];
                for (let i = length; i < block.length; i++) {
                  removeList.push(`ARG_${i}`, `COMMA_${i}`);
                }
                removeList.forEach((v) => block.removeInput(v, true));
                cleanInputs(block.id, removeList);
                Blockly.Events.enable();
              }
              block.length = length;
              updateButton(Blockly, block);
            }
          }
        }))
      ).register(
        "constructAsyncFunction",
        Reporter.Square((Blockly, block) => ({
          init() {
            block.setTooltip(
              translate({
                id: "lpp.tooltip.construct.AsyncFunction",
                default: 'Construct an asynchronous Function object. Use "+" to add or "-" to remove an argument.',
                description: "Asynchronous function constructor tooltip."
              })
            );
            const property = block;
            input_exports.Text(block, "BEGIN", [
              translate({
                id: "lpp.block.construct.AsyncFunction",
                default: "async function",
                description: "Asynchronous function constructor block."
              }),
              "("
            ]);
            input_exports.Text(block, "END", ")");
            input_exports.Statement(block, "SUBSTACK");
            property.length = 0;
            updateButton(Blockly, property);
          },
          mutationToDom() {
            const elem = document.createElement("mutation");
            if (isMutableBlock(block)) {
              elem.setAttribute("length", String(block.length));
            }
            return elem;
          },
          domToMutation(mutation) {
            const length = parseInt(mutation.getAttribute("length") ?? "0", 10);
            if (isMutableBlock(block)) {
              if (length > block.length) {
                for (let i = block.length; i < length; i++) {
                  if (i > 0) {
                    block.appendDummyInput(`COMMA_${i}`).appendField(",");
                    block.moveInputBefore(`COMMA_${i}`, "END");
                  }
                  input_exports.String(block, `ARG_${i}`, "");
                  block.moveInputBefore(`ARG_${i}`, "END");
                }
              } else {
                Blockly.Events.disable();
                const removeList = [];
                for (let i = length; i < block.length; i++) {
                  removeList.push(`ARG_${i}`, `COMMA_${i}`);
                }
                removeList.forEach((v) => block.removeInput(v, true));
                cleanInputs(block.id, removeList);
                Blockly.Events.enable();
              }
              block.length = length;
              updateButton(Blockly, block);
            }
          }
        }))
      )
    ).register(
      new Category(
        () => `\u{1F523} ${translate({ id: "lpp.category.operator", default: "Operator", description: "Operator category." })}`
      ).register(
        "binaryOp",
        Reporter.Square((Blockly, block) => ({
          init() {
            block.setTooltip(
              translate({
                id: "lpp.tooltip.operator.binaryOp",
                default: "Do binary operations.",
                description: "Binary operations tooltip."
              })
            );
            block.appendDummyInput("END");
            const property = block;
            property.length = 0;
            if (block.domToMutation && block.mutationToDom)
              block.domToMutation(block.mutationToDom());
            updateButton(Blockly, property, 2);
          },
          mutationToDom() {
            const elem = document.createElement("mutation");
            if (isMutableBlock(block)) {
              elem.setAttribute("length", String(block.length));
            }
            return elem;
          },
          domToMutation(mutation) {
            const length = Math.max(
              2,
              parseInt(mutation.getAttribute("length") ?? "0", 10)
            );
            if (isMutableBlock(block)) {
              if (length > block.length) {
                for (let i = block.length; i < length; i++) {
                  if (i > 0) {
                    block.appendDummyInput(`OP_${i}`).appendField(
                      new Blockly.FieldDropdown([
                        [".", "."],
                        ["?.", "?."],
                        ["**", "**"],
                        ["*", "*"],
                        ["/", "/"],
                        ["+", "+"],
                        ["%", "%"],
                        ["-", "-"],
                        ["<<", "<<"],
                        [">>", ">>"],
                        [">>>", ">>>"],
                        ["<", "<"],
                        ["<=", "<="],
                        [">", ">"],
                        [">=", ">="],
                        ["in", "in"],
                        ["instanceof", "instanceof"],
                        ["==", "=="],
                        ["!=", "!="],
                        ["&", "&"],
                        ["^", "^"],
                        ["|", "|"],
                        ["&&", "&&"],
                        ["||", "||"],
                        ["=", "="],
                        [",", ","]
                      ]),
                      `OP_${i}`
                    );
                    const fields = runtime.getEditingTarget()?.blocks.getBlock(block.id)?.fields;
                    if (fields && !fields[`OP_${i}`])
                      fields[`OP_${i}`] = {
                        id: null,
                        name: `OP_${i}`,
                        value: "."
                      };
                    block.moveInputBefore(`OP_${i}`, "END");
                  }
                  input_exports.String(block, `ARG_${i}`, "");
                  block.moveInputBefore(`ARG_${i}`, "END");
                }
              } else {
                Blockly.Events.disable();
                const removeList = [];
                for (let i = length; i < block.length; i++) {
                  block.removeInput(`OP_${i}`, true);
                  const fields = runtime.getEditingTarget()?.blocks.getBlock(block.id)?.fields;
                  if (fields) delete fields[`OP_${i}`];
                  removeList.push(`ARG_${i}`);
                }
                removeList.forEach((v) => block.removeInput(v, true));
                cleanInputs(block.id, removeList);
                Blockly.Events.enable();
              }
              block.length = length;
              updateButton(Blockly, block, 2);
            }
          }
        }))
      ).register(
        "unaryOp",
        Reporter.Square((Blockly, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.operator.unaryOp",
              default: "Do unary operations.",
              description: "Unary operations tooltip."
            })
          );
          block.appendDummyInput().appendField(
            new Blockly.FieldDropdown([
              ["+", "+"],
              ["-", "-"],
              ["!", "!"],
              ["~", "~"],
              ["...", "..."],
              ["delete", "delete"],
              ["await", "await"],
              ["yield", "yield"],
              ["yield*", "yield*"]
            ]),
            "op"
          );
          input_exports.Any(block, "value");
        })
      ).register(
        "new",
        Reporter.Square((Blockly, block) => ({
          init() {
            block.setTooltip(
              translate({
                id: "lpp.tooltip.operator.new",
                default: 'Construct an instance with given constructor and arguments. Use "+" to add or "-" to remove an argument.',
                description: "New operator tooltip."
              })
            );
            const property = block;
            input_exports.Text(block, "LABEL", "new");
            input_exports.Any(block, "fn");
            input_exports.Text(block, "BEGIN", "(");
            input_exports.Text(block, "END", ")");
            property.length = 0;
            updateButton(Blockly, property);
          },
          mutationToDom() {
            const elem = document.createElement("mutation");
            if (isMutableBlock(block)) {
              elem.setAttribute("length", String(block.length));
            }
            return elem;
          },
          domToMutation(mutation) {
            const length = parseInt(mutation.getAttribute("length") ?? "0", 10);
            if (isMutableBlock(block)) {
              if (length > block.length) {
                for (let i = block.length; i < length; i++) {
                  if (i > 0) {
                    block.appendDummyInput(`COMMA_${i}`).appendField(",");
                    block.moveInputBefore(`COMMA_${i}`, "END");
                  }
                  input_exports.Any(block, `ARG_${i}`);
                  block.moveInputBefore(`ARG_${i}`, "END");
                }
              } else {
                Blockly.Events.disable();
                const removeList = [];
                for (let i = length; i < block.length; i++) {
                  removeList.push(`ARG_${i}`, `COMMA_${i}`);
                }
                removeList.forEach((v) => block.removeInput(v, true));
                cleanInputs(block.id, removeList);
                Blockly.Events.enable();
              }
              block.length = length;
              updateButton(Blockly, block);
            }
          }
        }))
      ).register(
        "call",
        Reporter.Square((Blockly, block) => ({
          init() {
            block.setTooltip(
              translate({
                id: "lpp.tooltip.operator.call",
                default: 'Call function with given arguments. Use "+" to add or "-" to remove an argument.',
                description: "Call operator tooltip."
              })
            );
            const property = block;
            input_exports.Any(block, "fn");
            input_exports.Text(block, "BEGIN", "(");
            input_exports.Text(block, "END", ")");
            property.length = 0;
            updateButton(Blockly, property);
          },
          mutationToDom() {
            const elem = document.createElement("mutation");
            if (isMutableBlock(block)) {
              elem.setAttribute("length", String(block.length));
            }
            return elem;
          },
          domToMutation(mutation) {
            const length = parseInt(mutation.getAttribute("length") ?? "0", 10);
            if (isMutableBlock(block)) {
              if (length > block.length) {
                for (let i = block.length; i < length; i++) {
                  if (i > 0) {
                    block.appendDummyInput(`COMMA_${i}`).appendField(",");
                    block.moveInputBefore(`COMMA_${i}`, "END");
                  }
                  input_exports.Any(block, `ARG_${i}`);
                  block.moveInputBefore(`ARG_${i}`, "END");
                }
              } else {
                Blockly.Events.disable();
                const removeList = [];
                for (let i = length; i < block.length; i++) {
                  removeList.push(`ARG_${i}`, `COMMA_${i}`);
                }
                removeList.forEach((v) => block.removeInput(v, true));
                cleanInputs(block.id, removeList);
                Blockly.Events.enable();
              }
              block.length = length;
              updateButton(Blockly, block);
            }
          }
        }))
      ).register(
        "self",
        Reporter.Round((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.operator.self",
              default: "Get the reference of self object in function context.",
              description: "Self (aka this) tooltip."
            })
          );
          block.setCheckboxInFlyout(false);
          input_exports.Text(block, "LABEL", "this");
        })
      ).register(
        "var",
        Reporter.Round((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.operator.var",
              default: "Get the reference of a specified local variable or an argument.",
              description: "Variable operator tooltip."
            })
          );
          input_exports.Text(
            block,
            "LABEL",
            translate({
              id: "lpp.block.operator.var",
              default: "var",
              description: "Var operator block."
            })
          );
          input_exports.String(block, "name", "\u{1F4E6}");
        })
      )
    ).register(
      new Category(
        () => `\u{1F4AC} ${translate({ id: "lpp.category.statement", default: "Statement", description: "Statement category." })}`
      ).register(
        "return",
        Command(
          (_, block) => () => {
            block.setTooltip(
              translate({
                id: "lpp.tooltip.statement.return",
                default: "Return a value from the function.",
                description: "Return statement tooltip."
              })
            );
            input_exports.Text(block, "LABEL", "return");
            input_exports.Any(block, "value");
          },
          true
        )
      ).register(
        "throw",
        Command(
          (_, block) => () => {
            block.setTooltip(
              translate({
                id: "lpp.tooltip.statement.throw",
                default: "Throw a value. It will interrupt current control flow immediately.",
                description: "Throw statement tooltip."
              })
            );
            input_exports.Text(block, "LABEL", "throw");
            input_exports.Any(block, "value");
          },
          true
        )
      ).register(
        "scope",
        Command((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.statement.scope",
              default: "Create a lpp scope and execute the code in it.",
              description: "Scope statement tooltip."
            })
          );
          input_exports.Text(
            block,
            "LABEL",
            translate({
              id: "lpp.block.statement.scope",
              default: "scope",
              description: "Scope statement block."
            })
          );
          input_exports.Statement(block, "SUBSTACK");
        })
      ).register(
        "try",
        Command((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.statement.try",
              default: "Try capturing exceptions in specified statements. If an exception is thrown, set the specified reference to error object, then execute exception handling code.",
              description: "Try-catch statement tooltip."
            })
          );
          input_exports.Text(block, "TRY", "try");
          input_exports.Statement(block, "SUBSTACK");
          input_exports.Text(block, "CATCH", "catch");
          input_exports.Any(block, "var");
          input_exports.Statement(block, "SUBSTACK_2");
        })
      ).register(
        "nop",
        Command((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.statement.nop",
              default: "Does nothing. It is used to convert a Scratch reporter into a statement.",
              description: "No-op block tooltip."
            })
          );
          input_exports.Any(block, "value");
        })
      )
    ).register(
      new Category(
        () => `\u{1F501} ${translate({ id: "lpp.category.flow", default: "Flow", description: "Flow control category." })}`
      ).register(
        "main",
        Hat((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.flow.main",
              default: "Define the main function; its body runs when the project starts.",
              description: "Main hat tooltip."
            })
          );
          input_exports.Text(
            block,
            "LABEL",
            translate({
              id: "lpp.label.flow.main",
              default: "define main",
              description: "Main function label."
            })
          );
          input_exports.Statement(block, "SUBSTACK");
        }, true)
      ).register(
        "wait",
        Command((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.flow.wait",
              default: "Wait for the given number of seconds.",
              description: "Wait tooltip."
            })
          );
          input_exports.Text(block, "LABEL", "wait");
          input_exports.Any(block, "DURATION");
        })
      ).register(
        "repeat",
        Command((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.flow.repeat",
              default: "Run the statements the given number of times.",
              description: "Repeat tooltip."
            })
          );
          input_exports.Text(block, "LABEL", "repeat");
          input_exports.Any(block, "TIMES");
          input_exports.Statement(block, "SUBSTACK");
        })
      ).register(
        "forever",
        Command((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.flow.forever",
              default: "Run the statements forever.",
              description: "Forever tooltip."
            })
          );
          input_exports.Text(block, "LABEL", "forever");
          input_exports.Statement(block, "SUBSTACK");
        })
      ).register(
        "if",
        Command((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.flow.if",
              default: "Run the statements if the condition is true.",
              description: "If tooltip."
            })
          );
          input_exports.Text(block, "LABEL", "if");
          input_exports.Any(block, "CONDITION");
          input_exports.Statement(block, "SUBSTACK");
        })
      ).register(
        "ifElse",
        Command((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.flow.ifElse",
              default: "Run one of the two statement branches by condition.",
              description: "If-else tooltip."
            })
          );
          input_exports.Text(block, "LABEL", "if");
          input_exports.Any(block, "CONDITION");
          input_exports.Text(block, "ELSE", "else");
          input_exports.Statement(block, "SUBSTACK");
          input_exports.Statement(block, "SUBSTACK_2");
        })
      ).register(
        "waitUntil",
        Command((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.flow.waitUntil",
              default: "Wait until the condition becomes true.",
              description: "Wait-until tooltip."
            })
          );
          input_exports.Text(block, "LABEL", "wait until");
          input_exports.Any(block, "CONDITION");
        })
      ).register(
        "repeatUntil",
        Command((_, block) => () => {
          block.setTooltip(
            translate({
              id: "lpp.tooltip.flow.repeatUntil",
              default: "Run the statements until the condition becomes true.",
              description: "Repeat-until tooltip."
            })
          );
          input_exports.Text(block, "LABEL", "repeat until");
          input_exports.Any(block, "CONDITION");
          input_exports.Statement(block, "SUBSTACK");
        })
      )
    );
  }

  // src/impl/typehint.ts
  function attachType() {
    function attachType2(fn, type, signature) {
      const v = asValue(fn);
      if (v instanceof LppFunction) attach(v, new TypeMetadata(type, signature));
    }
    attachType2(Global.Number, "function", ["value?"]);
    attachType2(Global.Boolean, "function", ["value?"]);
    attachType2(Global.String, "function", ["value?"]);
    attachType2(Global.Array, "function", ["value?"]);
    attachType2(Global.Object, "function", ["value?"]);
    attachType2(Global.Object.get("create"), "function", ["proto"]);
    attachType2(Global.Function, "function", ["value?"]);
    attachType2(Global.Array.get("prototype").get("map"), "function", ["predict"]);
    attachType2(Global.Array.get("prototype").get("every"), "function", [
      "predict"
    ]);
    attachType2(Global.Array.get("prototype").get("any"), "function", ["predict"]);
    attachType2(Global.Array.get("prototype").get("slice"), "function", [
      "start?",
      "end?"
    ]);
    attachType2(Global.Function.get("prototype").get("bind"), "function", ["self"]);
    attachType2(Global.Function.get("deserialize"), "function", ["obj"]);
    attachType2(Global.Function.get("serialize"), "function", ["fn"]);
    attachType2(Global.Promise, "function", ["executor"]);
    attachType2(Global.Promise.get("prototype").get("then"), "function", [
      "onfulfilled?",
      "onrejected?"
    ]);
    attachType2(Global.Promise.get("resolve"), "function", ["value?"]);
    attachType2(Global.Promise.get("reject"), "function", ["reason?"]);
    attachType2(Global.Promise.get("prototype").get("catch"), "function", [
      "onrejected"
    ]);
    attachType2(Global.JSON.get("parse"), "function", ["json"]);
    attachType2(Global.JSON.get("stringify"), "function", ["value"]);
    for (const [name, signature] of [
      ["init", []],
      ["size", []],
      ["clear", []],
      ["show", []],
      ["hide", []],
      ["visible", ["visible?"]],
      ["opacity", ["alpha"]],
      ["zIndex", ["zIndex"]],
      ["coord", ["mode?"]],
      ["style", ["style?"]],
      ["resetStyle", []],
      ["fill", ["color"]],
      ["stroke", ["color"]],
      ["lineWidth", ["width"]],
      ["alpha", ["alpha"]],
      ["rect", ["x", "y", "w", "h", "style?"]],
      ["roundRect", ["x", "y", "w", "h", "radius", "style?"]],
      ["circle", ["x", "y", "r", "style?"]],
      ["ellipse", ["x", "y", "rx", "ry", "style?"]],
      ["arc", ["x", "y", "r", "startDeg", "endDeg", "style?"]],
      ["line", ["x1", "y1", "x2", "y2", "style?"]],
      ["triangle", ["x1", "y1", "x2", "y2", "x3", "y3", "style?"]],
      ["polygon", ["points", "style?"]],
      ["point", ["x", "y", "r?", "style?"]],
      ["text", ["text", "x", "y", "style?"]],
      ["costume", ["nameOrIndex?", "x?", "y?", "scale?", "rotation?", "style?"]],
      ["costumeName", []],
      ["costumeCount", []],
      ["costumes", []]
    ]) {
      attachType2(Global.Canvas.get(name), "function", signature);
    }
    for (const [name, signature] of [
      ["x", []],
      ["y", []],
      ["pixelX", []],
      ["pixelY", []],
      ["clientX", []],
      ["clientY", []],
      ["inside", []],
      ["down", ["button?"]],
      ["left", []],
      ["middle", []],
      ["right", []],
      ["clicked", ["button?"]],
      ["click", []],
      ["wheel", []],
      ["buttons", []],
      ["reset", []]
    ]) {
      attachType2(Global.Mouse.get(name), "function", signature);
    }
    for (const [name, signature] of [
      ["down", ["key"]],
      ["pressed", ["key?"]],
      ["pressedKeys", []],
      ["downKeys", []],
      ["last", []],
      ["shift", []],
      ["ctrl", []],
      ["alt", []],
      ["reset", []]
    ]) {
      attachType2(Global.Keyboard.get(name), "function", signature);
    }
    attachType2(Global.Math.get("sin"), "function", ["x"]);
    attachType2(Global.Math.get("sinh"), "function", ["x"]);
    attachType2(Global.Math.get("asin"), "function", ["x"]);
    attachType2(Global.Math.get("asinh"), "function", ["x"]);
    attachType2(Global.Math.get("cos"), "function", ["x"]);
    attachType2(Global.Math.get("cosh"), "function", ["x"]);
    attachType2(Global.Math.get("acos"), "function", ["x"]);
    attachType2(Global.Math.get("acosh"), "function", ["x"]);
    attachType2(Global.Math.get("tan"), "function", ["x"]);
    attachType2(Global.Math.get("tanh"), "function", ["x"]);
    attachType2(Global.Math.get("atan"), "function", ["x"]);
    attachType2(Global.Math.get("atanh"), "function", ["x"]);
    attachType2(Global.Math.get("atan2"), "function", ["x", "y"]);
  }

  // src/impl/promise.ts
  var Resolved = class {
    constructor(value) {
      this.value = value;
    }
  };
  var Rejected = class {
    constructor(reason) {
      this.reason = reason;
    }
    handled = false;
  };
  var PromiseResult = Symbol("PromiseResult");
  var PromiseCallback = Symbol("PromiseCallback");
  var ImmediatePromise = class _ImmediatePromise {
    get [Symbol.toStringTag]() {
      return "ImmediatePromise";
    }
    [PromiseCallback] = [];
    [PromiseResult];
    /**
     * Creates a new Promise.
     * @param executor A callback used to initialize the promise. This callback is passed two arguments:
     * a resolve callback used to resolve the promise with a value or the result of another promise,
     * and a reject callback used to reject the promise with a provided reason or error.
     * @version es5
     */
    constructor(executor) {
      const resolve = (result) => {
        const processResolve = (result2) => {
          if (!this[PromiseResult]) {
            this[PromiseResult] = new Resolved(result2);
            this[PromiseCallback].forEach((callback) => callback());
            this[PromiseCallback] = [];
          }
        };
        if (isPromise(result)) {
          result.then(
            (result2) => {
              processResolve(result2);
            },
            (reason) => {
              reject(reason);
            }
          );
        } else {
          processResolve(result);
        }
      };
      const reject = (reason) => {
        if (!this[PromiseResult]) {
          const res = new Rejected(reason);
          this[PromiseResult] = res;
          this[PromiseCallback].forEach((callback) => callback());
          this[PromiseCallback] = [];
          setTimeout(() => {
            if (!res.handled) throw res.reason;
          });
        }
      };
      if (typeof executor !== "function")
        throw new TypeError(`Promise resolver ${executor} is not a function`);
      try {
        executor(resolve, reject);
      } catch (err) {
        reject(err);
      }
    }
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     * @version es5
     */
    then(onfulfilled, onrejected) {
      return new _ImmediatePromise((resolve, reject) => {
        if (this[PromiseResult]) {
          if (this[PromiseResult] instanceof Resolved) {
            return onfulfilled ? resolve(onfulfilled(this[PromiseResult].value)) : resolve(this[PromiseResult].value);
          }
          this[PromiseResult].handled = true;
          return onrejected ? resolve(onrejected(this[PromiseResult].reason)) : reject(this[PromiseResult].reason);
        }
        return void this[PromiseCallback].push(() => {
          try {
            if (this[PromiseResult] instanceof Resolved) {
              if (onfulfilled) {
                resolve(onfulfilled(this[PromiseResult].value));
              } else resolve(this[PromiseResult].value);
            } else if (this[PromiseResult] instanceof Rejected) {
              this[PromiseResult].handled = true;
              if (onrejected) {
                resolve(onrejected(this[PromiseResult].reason));
              } else reject(this[PromiseResult].reason);
            }
          } catch (e) {
            reject(e);
          }
        });
      });
    }
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     * @version es5
     */
    catch(onrejected) {
      return this.then(void 0, onrejected);
    }
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     * @version es2018
     */
    finally(onfinally) {
      if (!onfinally) return this;
      return new _ImmediatePromise((resolve, reject) => {
        if (this[PromiseResult]) {
          const res = onfinally();
          if (isPromise(res)) {
            return void res.then(
              () => {
                return this[PromiseResult] && (this[PromiseResult] instanceof Resolved ? resolve(this[PromiseResult].value) : reject(this[PromiseResult].reason));
              },
              (reason) => {
                return reject(reason);
              }
            );
          }
          return this[PromiseResult] instanceof Resolved ? resolve(this[PromiseResult].value) : reject(this[PromiseResult].reason);
        }
        return void this[PromiseCallback].push(() => {
          if (this[PromiseResult]) {
            try {
              const res = onfinally();
              if (isPromise(res)) {
                return void res.then(
                  () => {
                    return this[PromiseResult] && (this[PromiseResult] instanceof Resolved ? resolve(this[PromiseResult].value) : reject(this[PromiseResult].reason));
                  },
                  (reason) => {
                    return reject(reason);
                  }
                );
              }
              return this[PromiseResult] instanceof Resolved ? resolve(this[PromiseResult].value) : reject(this[PromiseResult].reason);
            } catch (e) {
              reject(e);
            }
          }
        });
      });
    }
    static all(values) {
      return new _ImmediatePromise((resolve, reject) => {
        let index = 0;
        let completed = 0;
        const result = {};
        let performCheck = false;
        for (const v of values) {
          const current = index++;
          _ImmediatePromise.resolve(v).then((v2) => {
            result[current] = v2;
            completed++;
            if (performCheck && completed === index) {
              resolve(result);
            }
          }, reject);
        }
        if (completed === index) {
          return resolve(result);
        }
        performCheck = true;
      });
    }
    /**
     * Creates a Promise that is resolved or rejected when any of the provided Promises are resolved
     * or rejected.
     * @param values An iterable of Promises.
     * @returns A new Promise.
     * @version es2015
     */
    static race(values) {
      return new _ImmediatePromise((resolve) => {
        for (const v of values) resolve(v);
      });
    }
    /**
     * Creates a new rejected promise for the provided reason.
     * @param reason The reason the promise was rejected.
     * @returns A new rejected Promise.
     */
    static reject(reason) {
      return new _ImmediatePromise((_, reject) => reject(reason));
    }
    static resolve(value) {
      return new _ImmediatePromise(
        (resolve) => resolve(value)
      );
    }
    static allSettled(values) {
      return new _ImmediatePromise((resolve) => {
        let index = 0;
        let completed = 0;
        const result = {};
        let performCheck = false;
        for (const v of values) {
          const current = index++;
          _ImmediatePromise.resolve(v).then(
            (v2) => {
              result[current] = {
                status: "fulfilled",
                value: v2
              };
              completed++;
              if (performCheck && completed === index) {
                resolve(result);
              }
            },
            (err) => {
              result[current] = {
                status: "rejected",
                reason: err
              };
              completed++;
              if (performCheck && completed === index) {
                resolve(result);
              }
            }
          );
        }
        if (completed === index) {
          return resolve(result);
        }
        performCheck = true;
      });
    }
    static any(values) {
      return new _ImmediatePromise((resolve, reject) => {
        let index = 0;
        let failed = 0;
        const result = [];
        let performCheck = false;
        for (const v of values) {
          const current = index++;
          _ImmediatePromise.resolve(v).then(
            (v2) => resolve(v2),
            (v2) => {
              result[current] = v2;
              failed++;
              if (performCheck && failed === index) {
                reject(new AggregateError(result, "All promises were rejected"));
              }
            }
          );
        }
        if (failed === index) {
          return reject(new AggregateError(result, "All promises were rejected"));
        }
        performCheck = true;
      });
    }
    /**
     * Make a ImmediatePromise object synchronous.
     * @param v ImmediatePromise object.
     * @returns Value or ImmediatePromise object.
     */
    static sync(v) {
      let result = void 0;
      v.then(
        (v2) => {
          result = new Resolved(v2);
        },
        (v2) => {
          result = new Rejected(v2);
        }
      );
      if (result) {
        const v2 = result;
        if (v2 instanceof Resolved) {
          return v2.value;
        } else {
          throw v2.reason;
        }
      }
      return v;
    }
    /**
     * Creates a new Promise and returns it in an object, along with its resolve and reject functions.
     * @returns An object with the properties `promise`, `resolve`, and `reject`.
     *
     * ```ts
     * const { promise, resolve, reject } = Promise.withResolvers<T>();
     * ```
     *
     * @version es2023
     */
    static withResolvers() {
      let resolveFn;
      let rejectFn;
      resolveFn = rejectFn = () => {
        throw new Error("not implemented");
      };
      const promise = new _ImmediatePromise((resolve, reject) => {
        resolveFn = resolve;
        rejectFn = reject;
      });
      return { promise, reject: rejectFn, resolve: resolveFn };
    }
  };
  var PromiseProxy = class {
    constructor(promise, afterResolved, afterRejected) {
      this.promise = promise;
      this.afterResolved = afterResolved;
      this.afterRejected = afterRejected;
    }
    afterFulfilledCalled = false;
    afterRejectedCalled = false;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then(onfulfilled, onrejected) {
      return this.promise.then(
        onfulfilled ? (value) => {
          const res = onfulfilled(value);
          if (!this.afterFulfilledCalled) {
            if (this.afterResolved) this.afterResolved();
            this.afterFulfilledCalled = true;
          }
          return res;
        } : void 0,
        onrejected ? (reason) => {
          const res = onrejected(reason);
          if (!this.afterRejectedCalled) {
            if (this.afterRejected) this.afterRejected();
            this.afterRejectedCalled = true;
          }
          return res;
        } : void 0
      );
    }
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch(onrejected) {
      return this.promise.then(void 0, onrejected);
    }
  };

  // src/impl/thread/helper.ts
  function bindThread(thread, fn) {
    let status = thread.status;
    let alreadyCalled = false;
    const threadConstructor = thread.constructor;
    Reflect.defineProperty(thread, "status", {
      get: () => {
        return status;
      },
      set: (newStatus) => {
        status = newStatus;
        if (status === threadConstructor.STATUS_DONE) {
          if (!alreadyCalled) {
            alreadyCalled = true;
            fn();
          }
        }
      }
    });
  }
  function stepThread(runtime, util, thread) {
    const callerThread = util.thread;
    runtime.sequencer.stepThread(thread);
    if (thread.isCompiled && callerThread && callerThread.isCompiled && callerThread.generator) {
      const orig = callerThread.generator;
      callerThread.generator = {
        next: () => {
        }
      };
      runtime.sequencer.stepThread(callerThread);
      callerThread.generator = orig;
    }
    util.thread = callerThread;
  }

  // src/impl/thread/index.ts
  var ThreadController = class _ThreadController {
    constructor(runtime, util) {
      this.runtime = runtime;
      this.util = util;
    }
    static waitingThread = /* @__PURE__ */ new WeakMap();
    create(topBlockId, target, options) {
      return this.runtime._pushThread(topBlockId, target, options);
    }
    wait(thread) {
      const cache = _ThreadController.waitingThread.get(thread);
      if (cache) {
        return cache;
      }
      const v = new ImmediatePromise((resolve) => {
        bindThread(thread, resolve);
        stepThread(this.runtime, this.util, thread);
      });
      _ThreadController.waitingThread.set(thread, v);
      return v;
    }
    step(thread) {
      stepThread(this.runtime, this.util, thread);
    }
  };

  // src/index.ts
  (function(Scratch2) {
    const color = "#808080";
    const id = "lpp";
    if (Scratch2.extensions.unsandboxed === false) {
      throw new Error("lpp must be loaded in unsandboxed mode.");
    }
    const vm = Scratch2.vm;
    const runtime = vm.runtime;
    globalThis.vm = vm;
    function flowNumber(value) {
      if (value instanceof LppValue || value instanceof LppReference) {
        const v = asValue(value);
        if (v instanceof LppConstant) {
          if (typeof v.value === "number") return v.value;
          if (typeof v.value === "string") {
            const n3 = Number(v.value);
            return Number.isFinite(n3) ? n3 : 0;
          }
          if (v.value === null) return 0;
        }
        const n2 = Number(v.toString());
        return Number.isFinite(n2) ? n2 : 0;
      }
      const n = Number(value);
      return Number.isFinite(n) ? n : 0;
    }
    function flowBoolean(value) {
      if (value instanceof LppValue || value instanceof LppReference) {
        return asBoolean(asValue(value));
      }
      return Boolean(value);
    }
    const BlocklyExtension = defineExtension(
      id,
      color,
      runtime,
      Scratch2.translate
    );
    let Blockly = void 0;
    Scratch2.gui.getBlockly().then((ScratchBlocks) => {
      Blockly = ScratchBlocks;
      function patchBlockly(Blockly2, extension) {
        const Events = Blockly2.Events;
        const _Change = Events.Change.prototype.run;
        Events.Change.prototype.run = function(_forward) {
          _Change.call(this, _forward);
          const self = this;
          const block = this.getEventWorkspace_().getBlockById(
            self.blockId
          );
          if (block instanceof Blockly2.BlockSvg) {
            block.initSvg();
            block.render();
          }
        };
        const _Move = Events.Move.prototype.run;
        Events.Move.prototype.run = function(_forward) {
          const self = this;
          const block = this.getEventWorkspace_().getBlockById(
            self.blockId
          );
          if (block) _Move.call(this, _forward);
        };
        const _Create = Events.Create.prototype.run;
        Events.Create.prototype.run = function(_forward) {
          const self = this;
          const res = [];
          const workspace = this.getEventWorkspace_();
          for (const id2 of self.ids) {
            if (workspace.getBlockById(id2)) res.push(id2);
          }
          self.ids = res;
          _Create.call(this, _forward);
        };
        extension.inject(Blockly2);
      }
      patchBlockly(Blockly, BlocklyExtension);
    });
    class LppSubThreadContext extends LppContext {
      constructor(parent, callback, onUnwind) {
        super(parent, callback);
        this.onUnwind = onUnwind;
      }
      unwind() {
        this.onUnwind();
        return super.unwind();
      }
    }
    class LppExtension {
      util;
      constructor() {
        const hats = runtime._hats;
        if (!hats) {
          ;
          runtime._hats = {};
        }
        ;
        runtime._hats["lpp_main"] = {
          edgeActivated: false,
          restartExistingThreads: true
        };
        const _greenFlag = runtime.greenFlag;
        runtime.greenFlag = function() {
          const result = _greenFlag.call(this);
          this.startHats("lpp_main");
          return result;
        };
        const _emit = runtime.emit;
        runtime.emit = (event, ...args) => {
          const blacklist = ["SAY", "QUESTION"];
          if (blacklist.includes(event) && args.length >= 1 && typeof args[0] === "object" && args[0] !== null && Reflect.get(args[0], "id") === "") {
            this.handleError(new LppError("useAfterDispose"));
          }
          return _emit.call(runtime, event, ...args);
        };
        const _visualReport = runtime.visualReport;
        runtime.visualReport = (blockId, value) => {
          if ((value instanceof LppValue || value instanceof LppReference || value instanceof LppBoundArg) && Blockly) {
            const actualValue = value instanceof LppBoundArg ? value : asValue(value);
            dialog_exports.show(
              Blockly,
              blockId,
              [Inspector(Blockly, vm, Scratch2.translate, actualValue)],
              actualValue instanceof LppConstant ? "center" : "left"
            );
          } else {
            return _visualReport.call(runtime, blockId, value);
          }
        };
        const _requestUpdateMonitor = runtime.requestUpdateMonitor;
        const monitorMap = /* @__PURE__ */ new Map();
        if (_requestUpdateMonitor) {
          const patchMonitorValue = (element, value) => {
            const valueElement = element.querySelector('[class*="value"]');
            if (valueElement instanceof HTMLElement) {
              const internalInstance = Object.values(valueElement).find(
                (v) => typeof v === "object" && v !== null && Reflect.has(v, "stateNode")
              );
              if (value instanceof LppValue) {
                const inspector = Inspector(Blockly, vm, Scratch2.translate, value);
                valueElement.style.textAlign = "left";
                valueElement.style.backgroundColor = "rgb(30, 30, 30)";
                valueElement.style.color = "#eeeeee";
                while (valueElement.firstChild)
                  valueElement.removeChild(valueElement.firstChild);
                valueElement.append(inspector);
              } else {
                if (internalInstance) {
                  valueElement.style.textAlign = "";
                  valueElement.style.backgroundColor = internalInstance.memoizedProps?.style?.background ?? "";
                  valueElement.style.color = internalInstance.memoizedProps?.style?.color ?? "";
                  while (valueElement.firstChild)
                    valueElement.removeChild(valueElement.firstChild);
                  valueElement.append(String(value));
                }
              }
            }
          };
          const getMonitorById = (id2) => {
            const elements = document.querySelectorAll(
              `[class*="monitor_monitor-container"]`
            );
            for (const element of Object.values(elements)) {
              const internalInstance = Object.values(element).find(
                (v) => typeof v === "object" && v !== null && Reflect.has(v, "children")
              );
              if (internalInstance) {
                const props = internalInstance?.children?.props;
                if (id2 === props?.id) return element;
              }
            }
            return null;
          };
          runtime.requestUpdateMonitor = (state) => {
            const id2 = state.get("id");
            if (typeof id2 === "string") {
              const monitorValue = state.get("value");
              const monitorMode = state.get("mode");
              const monitorVisible = state.get("visible");
              const cache = monitorMap.get(id2);
              if (typeof monitorMode === "string" && cache) {
                cache.mode = monitorMode;
                cache.value = void 0;
              } else if (monitorValue !== void 0) {
                if (monitorValue instanceof LppValue) {
                  if (!cache || cache.value !== monitorValue) {
                    requestAnimationFrame(() => {
                      const monitor = getMonitorById(id2);
                      if (monitor) patchMonitorValue(monitor, monitorValue);
                    });
                    if (!cache) {
                      monitorMap.set(id2, {
                        value: monitorValue,
                        mode: (() => {
                          if (runtime.getMonitorState) {
                            const monitorCached = runtime.getMonitorState().get(id2);
                            if (monitorCached) {
                              const mode = monitorCached.get("mode");
                              return typeof mode === "string" ? mode : "normal";
                            }
                          }
                          return "normal";
                        })()
                      });
                    } else cache.value = monitorValue;
                  }
                  return true;
                } else {
                  if (monitorMap.has(id2)) {
                    const monitor = getMonitorById(id2);
                    if (monitor) patchMonitorValue(monitor, monitorValue);
                    monitorMap.delete(id2);
                  }
                }
              } else if (monitorVisible !== void 0) {
                if (!monitorVisible) monitorMap.delete(id2);
              }
            }
            return _requestUpdateMonitor.call(runtime, state);
          };
        }
        const patchVariable = (variable) => {
          let value = variable.value;
          Object.defineProperty(variable, "value", {
            get() {
              return value;
            },
            set: (v) => {
              if (v instanceof LppBoundArg) {
                this.handleError(new LppError("syntaxError"));
              } else if (v instanceof LppValue || v instanceof LppReference) {
                value = asValue(v);
              } else {
                value = v;
              }
            }
          });
        };
        const proxyVariable = (target) => {
          target.variables = new Proxy(target.variables, {
            set(target2, p, variable) {
              patchVariable(variable);
              return Reflect.set(target2, p, variable);
            }
          });
        };
        const patchTarget = (target) => {
          Object.values(target.variables).forEach((variable) => {
            patchVariable(variable);
          });
          proxyVariable(target);
        };
        for (const target of runtime.targets) {
          patchTarget(target);
        }
        const _addTarget = runtime.addTarget;
        runtime.addTarget = function(target) {
          patchTarget(target);
          return _addTarget.call(this, target);
        };
        const _stepThread = runtime.sequencer.stepThread;
        runtime.sequencer.stepThread = function(thread) {
          try {
            return _stepThread.call(this, thread);
          } catch (e) {
            if (!(e instanceof LppError)) throw e;
          }
        };
        Global.Function.set(
          "serialize",
          LppFunction.native(({ args }) => {
            const fn = args[0];
            if (!fn || !(fn instanceof LppFunction) || !hasMetadata(fn) || !(fn.metadata instanceof ScratchMetadata)) {
              return async(function* () {
                return raise(
                  yield Global.IllegalInvocationError.construct(
                    []
                  )
                );
              });
            }
            const v = fn.metadata.blocks[0]?.getBlock(fn.metadata.blocks[1]);
            if (!v) throw new Error("lpp: serialize blockId invalid");
            return new LppReturn(
              LppExtension.serializeFunction(
                v,
                fn.metadata.blocks[0],
                fn.metadata.signature
              )
            );
          })
        );
        Global.Function.set(
          "deserialize",
          LppFunction.native(({ args }) => {
            const val = ffi_exports.toObject(args[0] ?? new LppConstant(null));
            if (Validator.isInfo(val)) {
              const Blocks = runtime.flyoutBlocks.constructor;
              const blocks = new Blocks(runtime, true);
              deserializeBlock(blocks, val.script);
              const blockId = val.script[val.block]?.id;
              const Target = runtime.getTargetForStage()?.constructor;
              const idMap = {
                constructFunction: "function",
                constructAsyncFunction: "asyncFunction",
                constructGeneratorFunction: "generatorFunction",
                constructAsyncGeneratorFunction: "asyncGeneratorFunction"
              };
              if (!Target) throw new Error("lpp: project is disposed");
              if (blockId in idMap) {
                return new LppReturn(
                  attach(
                    new LppFunction(
                      (blockId === "constructAsyncFunction" ? this.executeScratchAsync : this.executeScratch).bind(this, Target)
                    ),
                    new ScratchMetadata(
                      idMap[blockId],
                      val.signature,
                      [blocks, val.block],
                      void 0,
                      void 0,
                      void 0
                    )
                  )
                );
              }
            }
            return async(function* () {
              return raise(
                yield Global.SyntaxError.construct([
                  new LppConstant("Invalid value")
                ])
              );
            });
          })
        );
        attachType();
        runtime.lpp = { Core: core_exports, Metadata: metadata_exports, version };
        console.groupCollapsed("\u{1F4AB} lpp", version);
        console.log(
          "\u{1F449}",
          Scratch2.translate({
            id: "lpp.about.summary",
            default: "lpp is a high-level programming language developed by @FurryR.",
            description: "Extension summary."
          })
        );
        console.groupEnd();
      }
      getInfo() {
        return {
          id,
          name: Scratch2.translate({
            id: "lpp.name",
            default: "lpp",
            description: "Extension name."
          }),
          color1: color,
          blocks: BlocklyExtension.export()
        };
      }
      documentation() {
        window.open(
          Scratch2.translate({
            id: "lpp.documentation.url",
            default: "https://github.com/FurryR/lpp-scratch/blob/main/README.md",
            description: "Documentation URL."
          })
        );
      }
      builtinType(args, util) {
        this.util = util;
        setActiveTarget(util.target);
        const instance = Global[args.value];
        if (instance) return instance;
        throw new Error("lpp: not implemented");
      }
      builtinError(args, util) {
        return this.builtinType(args, util);
      }
      builtinUtility(args, util) {
        return this.builtinType(args, util);
      }
      // ============ 以下方法保持你原本的 lpp 逻辑 ============
      binaryOp(args, util) {
        const { thread } = util;
        this.util = util;
        setActiveTarget(util.target);
        class Operator {
          constructor(value) {
            this.value = value;
          }
          get priority() {
            return (/* @__PURE__ */ new Map([
              [".", 18],
              ["?.", 18],
              ["**", 14],
              ["*", 13],
              ["/", 13],
              ["%", 13],
              ["+", 12],
              ["-", 12],
              ["<<", 11],
              [">>", 11],
              [">>>", 11],
              ["<", 10],
              ["<=", 10],
              [">", 10],
              [">=", 10],
              ["in", 10],
              ["instanceof", 10],
              ["==", 9],
              ["!=", 9],
              ["&", 8],
              ["^", 7],
              ["|", 6],
              ["&&", 5],
              ["||", 4],
              ["=", 2],
              [",", 1]
            ])).get(this.value) ?? -1;
          }
        }
        function intoRPN(input) {
          const stack = [];
          const result = [];
          for (const value of input) {
            if (!(value instanceof Operator)) {
              result.push(value);
            } else {
              let op2;
              while ((op2 = stack[stack.length - 1]) && op2.priority >= value.priority) {
                result.push(op2);
                stack.pop();
              }
              stack.push(value);
            }
          }
          let op;
          while (op = stack.pop()) result.push(op);
          return result;
        }
        function evaluate(expr) {
          function evaluateInternal(op, lhs, rhs) {
            if (op === "." || op === "?.") {
              if (lhs instanceof LppValue || lhs instanceof LppReference) {
                if (lhs instanceof LppConstant && lhs.value === null && op === "?.") return new LppConstant(null);
                if (typeof rhs === "string" || typeof rhs === "number") {
                  const res2 = lhs.get(`${rhs}`);
                  return op === "?." ? asValue(res2) : res2;
                } else if (rhs instanceof LppValue || rhs instanceof LppReference) {
                  const res2 = lhs.get(String(asValue(rhs)));
                  return op === "?." ? asValue(res2) : res2;
                }
                throw new LppError("invalidIndex");
              }
              throw new LppError("syntaxError");
            } else if ((lhs instanceof LppValue || lhs instanceof LppReference) && (rhs instanceof LppValue || rhs instanceof LppReference)) {
              switch (op) {
                case "=":
                case "+":
                case "*":
                case "**":
                case "==":
                case "!=":
                case ">":
                case "<":
                case ">=":
                case "<=":
                case "&&":
                case "||":
                case "-":
                case "/":
                case "%":
                case "<<":
                case ">>":
                case ">>>":
                case "&":
                case "|":
                case "^":
                case "instanceof": {
                  return lhs.calc(op, asValue(rhs));
                }
                case "in": {
                  const left = asValue(lhs);
                  const right = asValue(rhs);
                  if (!(left instanceof LppConstant && left.value !== null)) throw new LppError("invalidIndex");
                  return new LppConstant(right.has(left.toString()));
                }
                default:
                  throw new Error("lpp: unknown operand");
              }
            }
            throw new LppError("syntaxError");
          }
          const stack = [];
          for (const value of expr) {
            if (value instanceof Operator) {
              const rhs = stack.pop();
              const lhs = stack.pop();
              if (lhs !== void 0 && rhs !== void 0) stack.push(evaluateInternal(value.value, lhs, rhs));
              else throw new Error("lpp: invalid expression");
            } else stack.push(value);
          }
          const res = stack.pop();
          if (res === void 0) throw new Error("lpp: invalid expression");
          return res;
        }
        try {
          const token = [];
          const block = this.getActiveBlockInstance(args, thread);
          const len = parseInt(this.getMutation(block)?.length ?? "0", 10);
          for (let i = 0; i < len; i++) {
            const op = args[`OP_${i}`];
            const value = args[`ARG_${i}`];
            if (typeof op === "string") token.push(new Operator(op));
            token.push(value instanceof LppValue || value instanceof LppReference || typeof value === "string" ? value : String(value));
          }
          const res = evaluate(intoRPN(token));
          if (typeof res === "string") throw new Error("lpp: invalid expression");
          return res;
        } catch (e) {
          this.handleError(e);
        }
      }
      unaryOp(args, util) {
        this.util = util;
        setActiveTarget(util.target);
        try {
          const value = args.value;
          if (!(value instanceof LppValue || value instanceof LppReference)) throw new LppError("syntaxError");
          const res = (() => {
            switch (args.op) {
              case "+":
              case "-":
              case "!":
              case "~":
              case "delete":
                return value.calc(args.op);
              case "...": {
                if (!(value instanceof LppArray)) throw new LppError("syntaxError");
                return new LppBoundArg(value.value);
              }
              case "await": {
                const thread = util.thread;
                if (!thread.lpp) throw new LppError("useOutsideAsyncFunction");
                const lpp = thread.lpp.unwind();
                if (!(lpp instanceof LppAsyncFunctionContext)) throw new LppError("useOutsideAsyncFunction");
                const v = asValue(value);
                const then = v.get("then");
                let thenFn;
                let thenSelf;
                if (then instanceof LppReference) {
                  if (!(then.value instanceof LppFunction)) return v;
                  thenFn = then.value;
                  thenSelf = then.parent.deref() ?? new LppConstant(null);
                } else {
                  if (!(then instanceof LppFunction)) return v;
                  thenFn = then;
                  thenSelf = new LppConstant(null);
                }
                lpp.detach();
                return ImmediatePromise.sync(new ImmediatePromise((resolve) => {
                  thenFn.apply(thenSelf, [
                    new LppFunction((ctx) => {
                      resolve(ctx.args[0] ?? new LppConstant(null));
                      return new LppReturn(new LppConstant(null));
                    }),
                    new LppFunction((ctx) => {
                      thread.lpp?.resolve(new LppException(ctx.args[0] ?? new LppConstant(null)));
                      vm.runtime.sequencer.retireThread(thread);
                      resolve(new LppConstant(null));
                      return new LppReturn(new LppConstant(null));
                    })
                  ]);
                }));
              }
              default:
                throw new Error("lpp: unknown operand");
            }
          })();
          return this.asap(ImmediatePromise.sync(ImmediatePromise.resolve(res)), util.thread);
        } catch (e) {
          this.handleError(e);
        }
      }
      call(args, util) {
        const { thread } = util;
        this.util = util;
        setActiveTarget(util.target);
        try {
          const { fn } = args;
          const actualArgs = [];
          const block = this.getActiveBlockInstance(args, thread);
          const len = parseInt(this.getMutation(block)?.length ?? "0", 10);
          for (let i = 0; i < len; i++) {
            const value = args[`ARG_${i}`];
            if (value instanceof LppBoundArg) actualArgs.push(...value.value.map((val) => val ?? new LppConstant(null)));
            else if (value instanceof LppValue || value instanceof LppReference) actualArgs.push(asValue(value));
            else throw new LppError("syntaxError");
          }
          if (!(fn instanceof LppValue || fn instanceof LppReference)) throw new LppError("syntaxError");
          const func = asValue(fn);
          const lppThread = thread;
          if (!(func instanceof LppFunction)) throw new LppError("notCallable");
          return this.asap(async(function* () {
            return this.processApplyValue(yield func.apply(
              fn instanceof LppReference ? fn.parent.deref() ?? new LppConstant(null) : lppThread.lpp?.unwind()?.self ?? new LppConstant(null),
              actualArgs
            ), thread);
          }.bind(this)), thread);
        } catch (e) {
          this.handleError(e);
        }
      }
      new(args, util) {
        const { thread } = util;
        this.util = util;
        setActiveTarget(util.target);
        try {
          let { fn } = args;
          const actualArgs = [];
          const block = this.getActiveBlockInstance(args, thread);
          const len = parseInt(this.getMutation(block)?.length ?? "0", 10);
          for (let i = 0; i < len; i++) {
            const value = args[`ARG_${i}`];
            if (value instanceof LppBoundArg) actualArgs.push(...value.value.map((val) => val ?? new LppConstant(null)));
            else if (value instanceof LppValue || value instanceof LppReference) actualArgs.push(asValue(value));
            else throw new LppError("syntaxError");
          }
          if (!(fn instanceof LppValue || fn instanceof LppReference)) throw new LppError("syntaxError");
          fn = asValue(fn);
          return this.asap(async(function* () {
            if (!(fn instanceof LppFunction)) throw new LppError("notCallable");
            return this.processApplyValue(yield fn.construct(actualArgs), thread);
          }.bind(this)), thread);
        } catch (e) {
          this.handleError(e);
        }
      }
      self(_, util) {
        try {
          const { thread } = util;
          this.util = util;
          setActiveTarget(util.target);
          const lppThread = thread;
          if (lppThread.lpp) {
            const unwind = lppThread.lpp.unwind();
            if (unwind) return unwind.self;
          }
          throw new LppError("useOutsideFunction");
        } catch (e) {
          this.handleError(e);
        }
      }
      constructNumber(args, util) {
        const obj = new LppConstant(Number(args.value));
        this.util = util;
        setActiveTarget(util.target);
        return obj;
      }
      constructString(args, util) {
        const obj = new LppConstant(String(args.value));
        this.util = util;
        setActiveTarget(util.target);
        return obj;
      }
      constructLiteral(args, util) {
        this.util = util;
        setActiveTarget(util.target);
        switch (args.value) {
          case "null":
            return new LppConstant(null);
          case "true":
            return new LppConstant(true);
          case "false":
            return new LppConstant(false);
          case "NaN":
            return new LppConstant(NaN);
          case "Infinity":
            return new LppConstant(Infinity);
          default:
            throw new Error("lpp: unknown literal");
        }
      }
      constructArray(args, util) {
        try {
          const { thread } = util;
          this.util = util;
          setActiveTarget(util.target);
          const arr = new LppArray();
          const block = this.getActiveBlockInstance(args, thread);
          const len = parseInt(this.getMutation(block)?.length ?? "0", 10);
          for (let i = 0; i < len; i++) {
            const value = args[`ARG_${i}`];
            if (value instanceof LppBoundArg) arr.value.push(...value.value);
            else if (value instanceof LppValue || value instanceof LppReference) arr.value.push(asValue(value));
            else throw new LppError("syntaxError");
          }
          return arr;
        } catch (e) {
          this.handleError(e);
        }
      }
      constructObject(args, util) {
        try {
          const { thread } = util;
          this.util = util;
          setActiveTarget(util.target);
          const obj = new LppObject();
          const block = this.getActiveBlockInstance(args, thread);
          const len = parseInt(this.getMutation(block)?.length ?? "0", 10);
          for (let i = 0; i < len; i++) {
            let key = args[`KEY_${i}`];
            const value = args[`VALUE_${i}`];
            if (typeof key === "string" || typeof key === "number") key = `${key}`;
            else if (key instanceof LppConstant) key = key.toString();
            else if (key instanceof LppReference && key.value instanceof LppConstant) key = key.value.toString();
            else throw new LppError("invalidIndex");
            if (!(value instanceof LppValue || value instanceof LppReference)) throw new LppError("syntaxError");
            obj.set(key, asValue(value));
          }
          return obj;
        } catch (e) {
          this.handleError(e);
        }
      }
      constructFunction(args, util) {
        try {
          const { thread, target } = util;
          this.util = util;
          setActiveTarget(util.target);
          const Target = target.constructor;
          const block = this.getActiveBlockInstance(args, thread);
          const signature = [];
          const len = parseInt(block?.mutation?.length ?? "0", 10);
          for (let i = 0; i < len; i++) {
            if (typeof args[`ARG_${i}`] !== "object") signature[i] = String(args[`ARG_${i}`]);
            else throw new LppError("syntaxError");
          }
          const blocks = thread.target.blocks;
          const lppThread = thread;
          return attach(
            new LppFunction(this.executeScratch.bind(this, Target)),
            new ScratchMetadata("function", signature, [blocks, block.id], target.sprite.clones[0].id, target.id, lppThread.lpp)
          );
        } catch (e) {
          this.handleError(e);
        }
      }
      constructAsyncFunction(args, util) {
        try {
          const { thread, target } = util;
          this.util = util;
          setActiveTarget(util.target);
          const Target = target.constructor;
          const block = this.getActiveBlockInstance(args, thread);
          const signature = [];
          const len = parseInt(block?.mutation?.length ?? "0", 10);
          for (let i = 0; i < len; i++) {
            if (typeof args[`ARG_${i}`] !== "object") signature[i] = String(args[`ARG_${i}`]);
            else throw new LppError("syntaxError");
          }
          const blocks = thread.target.blocks;
          const lppThread = thread;
          return attach(
            new LppFunction(this.executeScratchAsync.bind(this, Target)),
            new ScratchMetadata("asyncFunction", signature, [blocks, block.id], target.sprite.clones[0].id, target.id, lppThread.lpp)
          );
        } catch (e) {
          this.handleError(e);
        }
      }
      var(args, util) {
        try {
          const { thread } = util;
          this.util = util;
          setActiveTarget(util.target);
          const lppThread = thread;
          if (lppThread.lpp) return lppThread.lpp.get(args.name);
          throw new LppError("useOutsideContext");
        } catch (e) {
          this.handleError(e);
        }
      }
      return({ value }, util) {
        try {
          const { thread } = util;
          this.util = util;
          setActiveTarget(util.target);
          if (!(value instanceof LppValue || value instanceof LppReference)) throw new LppError("syntaxError");
          const val = asValue(value);
          const lppThread = thread;
          if (lppThread.lpp) {
            const lpp = lppThread.lpp.unwind();
            if (lpp instanceof LppAsyncFunctionContext) {
              const then = val.get("then");
              let thenFn;
              let thenSelf;
              if (then instanceof LppReference) {
                if (!(then.value instanceof LppFunction)) {
                  lpp.detach();
                  lpp.promise?.resolve(val);
                  return vm.runtime.sequencer.retireThread(thread);
                }
                thenFn = then.value;
                thenSelf = then.parent.deref() ?? new LppConstant(null);
              } else {
                if (!(then instanceof LppFunction)) {
                  lpp.detach();
                  lpp.promise?.resolve(val);
                  return vm.runtime.sequencer.retireThread(thread);
                }
                thenFn = then;
                thenSelf = new LppConstant(null);
              }
              lpp.detach();
              return this.asap(ImmediatePromise.sync(new ImmediatePromise((resolve) => {
                thenFn.apply(thenSelf, [
                  new LppFunction((ctx) => {
                    lpp.promise?.resolve(ctx.args[0] ?? new LppConstant(null));
                    vm.runtime.sequencer.retireThread(thread);
                    resolve();
                    return new LppReturn(new LppConstant(null));
                  }),
                  new LppFunction((ctx) => {
                    lpp.promise?.reject(ctx.args[0] ?? new LppConstant(null));
                    vm.runtime.sequencer.retireThread(thread);
                    resolve();
                    return new LppReturn(new LppConstant(null));
                  })
                ]);
              })), util.thread);
            } else if (lpp instanceof LppFunctionContext) {
              lpp.resolve(new LppReturn(val));
              return vm.runtime.sequencer.retireThread(thread);
            }
          }
          throw new LppError("useOutsideFunction");
        } catch (e) {
          this.handleError(e);
        }
      }
      throw({ value }, util) {
        try {
          const { thread } = util;
          this.util = util;
          setActiveTarget(util.target);
          if (!(value instanceof LppValue || value instanceof LppReference)) throw new LppError("syntaxError");
          const val = asValue(value);
          const result = new LppException(val);
          const lppThread = thread;
          result.pushStack(new LppTraceback2.Block(thread.target.sprite.clones[0].id, thread.peekStack(), lppThread.lpp ?? void 0));
          if (lppThread.lpp) {
            lppThread.lpp.resolve(result);
            return vm.runtime.sequencer.retireThread(thread);
          }
          this.handleException(result);
        } catch (e) {
          this.handleError(e);
        }
      }
      scope(args, util) {
        const { thread, target } = util;
        this.util = util;
        setActiveTarget(util.target);
        try {
          const block = this.getActiveBlockInstance(args, thread);
          const id2 = block.inputs.SUBSTACK?.block;
          if (!id2) return;
          if (!this.util) throw new Error("lpp: util used initialization");
          const controller = new ThreadController(vm.runtime, this.util);
          const parentThread = thread;
          let stopped = false;
          const stop = () => {
            if (stopped) return;
            stopped = true;
            vm.runtime.sequencer.retireThread(parentThread);
          };
          return this.asap(ImmediatePromise.sync(new ImmediatePromise((resolve) => {
            const scopeThread = controller.create(id2, target);
            scopeThread.lpp = new LppSubThreadContext(
              parentThread.lpp ?? void 0,
              (value) => {
                stop();
                if (parentThread.lpp) parentThread.lpp.resolve(value);
                else throw new LppError("useOutsideFunction");
              },
              stop
            );
            resolve(controller.wait(scopeThread).then(() => void 0));
          })), thread, () => !stopped);
        } catch (e) {
          this.handleError(e);
        }
      }
      try(args, util) {
        const { thread, target } = util;
        this.util = util;
        setActiveTarget(util.target);
        try {
          const block = this.getActiveBlockInstance(args, thread);
          const dest = args.var;
          if (!(dest instanceof LppReference)) throw new LppError("syntaxError");
          const id2 = block.inputs.SUBSTACK?.block;
          if (!id2) return;
          if (!this.util) throw new Error("lpp: util used before initialization");
          const controller = new ThreadController(vm.runtime, this.util);
          const captureId = block.inputs.SUBSTACK_2?.block;
          const parentThread = thread;
          const tryThread = controller.create(id2, target);
          let triggered = false;
          let stopped = false;
          const stop = () => {
            if (stopped) return;
            stopped = true;
            vm.runtime.sequencer.retireThread(parentThread);
          };
          return this.asap(ImmediatePromise.sync(new ImmediatePromise((resolve) => {
            tryThread.lpp = new LppSubThreadContext(
              parentThread.lpp ?? void 0,
              (value) => {
                if (value instanceof LppReturn) {
                  stop();
                  if (parentThread.lpp) parentThread.lpp.resolve(value);
                  else throw new LppError("useOutsideFunction");
                } else {
                  triggered = true;
                  if (!captureId) {
                    resolve(void 0);
                    return;
                  }
                  const error = value.value;
                  if (error.instanceof(Global.Error)) {
                    const traceback = new LppArray(value.stack.map((v) => new LppConstant(v.toString())));
                    error.set("stack", traceback);
                  }
                  dest.assign(error);
                  const catchThread = controller.create(captureId, target);
                  catchThread.lpp = new LppSubThreadContext(
                    parentThread.lpp ?? void 0,
                    (value2) => {
                      stop();
                      if (parentThread.lpp) parentThread.lpp.resolve(value2);
                      else {
                        if (value2 instanceof LppReturn) throw new LppError("useOutsideFunction");
                        this.handleException(value2);
                      }
                    },
                    stop
                  );
                  controller.wait(catchThread).then(() => {
                    resolve(void 0);
                  });
                }
              },
              stop
            );
            controller.wait(tryThread).then(() => {
              if (!triggered) resolve(void 0);
            });
          })), thread, () => !stopped);
        } catch (e) {
          this.handleError(e);
        }
      }
      // ============ Flow control (native Scratch-style primitives) ============
      // These blocks reuse the VM sequencer's built-in branch/loop/timer
      // machinery (util.startBranch / stackFrame / yield). Conditions and
      // numbers arrive as lpp values, so they are converted with flowBoolean /
      // flowNumber. Returning nothing lets the sequencer advance normally.
      main(_args, util) {
        this.util = util;
        setActiveTarget(util.target);
        util.startBranch(1, false);
        return true;
      }
      wait(args, util) {
        this.util = util;
        setActiveTarget(util.target);
        if (util.stackTimerNeedsInit()) {
          const duration = Math.max(0, 1e3 * flowNumber(args.DURATION));
          util.startStackTimer(duration);
          vm.runtime.requestRedraw();
          util.yield();
        } else if (!util.stackTimerFinished()) {
          util.yield();
        }
      }
      repeat(args, util) {
        this.util = util;
        setActiveTarget(util.target);
        const times = Math.round(flowNumber(args.TIMES));
        const frame = util.stackFrame;
        if (typeof frame.loopCounter === "undefined") {
          frame.loopCounter = times;
        }
        frame.loopCounter--;
        if (frame.loopCounter >= 0) {
          util.startBranch(1, true);
        }
      }
      forever(_args, util) {
        this.util = util;
        setActiveTarget(util.target);
        util.startBranch(1, true);
      }
      if(args, util) {
        this.util = util;
        setActiveTarget(util.target);
        if (flowBoolean(args.CONDITION)) util.startBranch(1, false);
      }
      ifElse(args, util) {
        this.util = util;
        setActiveTarget(util.target);
        if (flowBoolean(args.CONDITION)) util.startBranch(1, false);
        else util.startBranch(2, false);
      }
      waitUntil(args, util) {
        this.util = util;
        setActiveTarget(util.target);
        if (!flowBoolean(args.CONDITION)) util.yield();
      }
      repeatUntil(args, util) {
        this.util = util;
        setActiveTarget(util.target);
        if (!flowBoolean(args.CONDITION)) util.startBranch(1, true);
      }
      nop({ value }, util) {
        const { thread } = util;
        this.util = util;
        setActiveTarget(util.target);
        if (thread.stackClick && thread.atStackTop() && !thread.target.blocks.getBlock(thread.peekStack())?.next && value !== void 0) {
          if (thread.isCompiled) {
            vm.runtime.visualReport(thread.peekStack(), value);
          } else {
            return value;
          }
        }
        return void 0;
      }
      handleError(e) {
        if (e instanceof LppError) {
          const thread = this.util?.thread;
          if (thread) {
            const stack = thread.peekStack();
            if (stack) {
              warnError(Blockly, vm, Scratch2.translate, e.id, stack, thread.target.sprite.clones[0].id);
              vm.runtime.stopAll();
            }
          }
        }
        throw e;
      }
      handleException(e) {
        warnException(Blockly, vm, Scratch2.translate, e);
        vm.runtime.stopAll();
        throw new Error("lpp: user exception");
      }
      processApplyValue(result, thread) {
        if (result instanceof LppReturn) {
          return result.value;
        } else {
          result.pushStack(new LppTraceback2.Block(thread.target.sprite.clones[0].id, thread.peekStack(), thread.lpp ?? void 0));
          if (thread.lpp) {
            thread.lpp.resolve(result);
            return new LppConstant(null);
          }
          this.handleException(result);
        }
      }
      getActiveBlockInstance(args, thread) {
        const container = thread.target.blocks;
        const id2 = thread.isCompiled ? thread.peekStack() : container._cache._executeCached[thread.peekStack()]?._ops?.find((v) => args === v._argValues)?.id;
        const block = id2 ? container.getBlock(id2) ?? vm.runtime.flyoutBlocks.getBlock(id2) : vm.runtime.flyoutBlocks.getBlock(thread.peekStack());
        if (!block) throw new Error("lpp: cannot get active block");
        return block;
      }
      getMutation(block) {
        return block.mutation;
      }
      createDummyTarget(Target, blocks) {
        const target = new Target({ blocks, name: "" }, vm.runtime);
        target.id = "";
        const warnFn = () => {
          this.handleError(new LppError("useAfterDispose"));
        };
        for (const key of Reflect.ownKeys(target.constructor.prototype)) {
          if (typeof key === "string" && key.startsWith("set")) Reflect.set(target, key, warnFn);
        }
        Reflect.set(target, "makeClone", warnFn);
        return target;
      }
      asap(res, thread, shouldStep) {
        if (!this.util) throw new Error("lpp: util used before initialization");
        const controller = new ThreadController(vm.runtime, this.util);
        const postProcess = () => {
          if (!shouldStep || shouldStep()) controller.step(thread);
        };
        return isPromise(res) ? new PromiseProxy(res, postProcess, postProcess) : res;
      }
      executeScratchAsync(Target, ctx) {
        if (hasMetadata(ctx.fn) && ctx.fn.metadata instanceof ScratchMetadata) {
          const metadata = ctx.fn.metadata;
          let target;
          if (metadata.target) target = vm.runtime.getTargetById(metadata.target);
          if (!target) target = this.createDummyTarget(Target, metadata.blocks[0]);
          const id2 = metadata.blocks[0].getBlock(metadata.blocks[1])?.inputs.SUBSTACK?.block;
          if (!id2) return new LppReturn(new LppConstant(null));
          if (!this.util) throw new Error("lpp: util used before initialization");
          const controller = new ThreadController(vm.runtime, this.util);
          const thread = controller.create(id2, target);
          return ImmediatePromise.sync(new ImmediatePromise((resolve) => {
            const lpp = thread.lpp = new LppAsyncFunctionContext(metadata.closure, ctx.self ?? new LppConstant(null), (val) => {
              resolve(val);
            });
            for (const [key, value] of metadata.signature.entries()) {
              if (key < ctx.args.length) thread.lpp.closure.set(value, ctx.args[key]);
              else thread.lpp.closure.set(value, new LppConstant(null));
            }
            controller.wait(thread).then(() => {
              lpp.detach();
              lpp.promise?.resolve(new LppConstant(null));
            });
          }));
        }
        return new LppReturn(new LppConstant(null));
      }
      executeScratch(Target, ctx) {
        if (hasMetadata(ctx.fn) && ctx.fn.metadata instanceof ScratchMetadata) {
          const metadata = ctx.fn.metadata;
          let target;
          if (metadata.target) target = vm.runtime.getTargetById(metadata.target);
          if (!target) target = this.createDummyTarget(Target, metadata.blocks[0]);
          const id2 = metadata.blocks[0].getBlock(metadata.blocks[1])?.inputs.SUBSTACK?.block;
          if (!id2) return new LppReturn(new LppConstant(null));
          if (!this.util) throw new Error("lpp: util used before initialization");
          const controller = new ThreadController(vm.runtime, this.util);
          const thread = controller.create(id2, target);
          return ImmediatePromise.sync(new ImmediatePromise((resolve) => {
            const lpp = thread.lpp = new LppFunctionContext(metadata.closure, ctx.self ?? new LppConstant(null), (val) => {
              resolve(val);
            });
            for (const [key, value] of metadata.signature.entries()) {
              if (key < ctx.args.length) thread.lpp.closure.set(value, ctx.args[key]);
              else thread.lpp.closure.set(value, new LppConstant(null));
            }
            controller.wait(thread).then(() => {
              lpp.resolve(new LppReturn(new LppConstant(null)));
            });
          }));
        }
        return new LppReturn(new LppConstant(null));
      }
      static serializeFunction(block, blocks, signature) {
        const info = {
          signature,
          script: serializeBlock(blocks, block),
          block: block.id
        };
        return ffi_exports.fromObject(info);
      }
    }
    Scratch2.extensions.register(new LppExtension());
  })(Scratch);

  // src/withL10n.ts
  (function(Scratch2) {
    Scratch2.translate.setup(l10n_default);
  })(Scratch);
})();
