"use client";

import React, { useEffect, useMemo, useState } from "react";
import { transform } from "sucrase";
import { AlertTriangle, RefreshCw, ShieldCheck } from "lucide-react";
import { DevFile } from "@/types/os";

interface LivePreviewProps {
  files: DevFile[];
  refreshKey: number;
  onCompileError: (err: string | null) => void;
}

const ALLOWED_EXTENSIONS = /\.(tsx?|css|json)$/i;

function isSupportedFile(path: string): boolean {
  return ALLOWED_EXTENSIONS.test(path);
}

export function LivePreview({ files, refreshKey, onCompileError }: LivePreviewProps) {
  const [runtimeError, setRuntimeError] = useState<string | null>(null);

  const compiled = useMemo(() => {
    const modules: Record<string, string> = {};
    let cssContent = "";

    for (const file of files) {
      if (!isSupportedFile(file.path)) {
        return {
          error: `Unsupported file type blocked by sandbox validator: ${file.path}`,
          srcDoc: "",
        };
      }

      if (file.language === "css" || file.path.endsWith(".css")) {
        cssContent += `\n/* ${file.path} */\n${file.content}`;
        continue;
      }

      try {
        const result = transform(file.content, {
          transforms: ["typescript", "jsx", "imports"],
          jsxPragma: "__h",
          jsxFragmentPragma: "__Fragment",
          filePath: file.path,
        });
        modules[file.path] = result.code;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Compilation failed";
        return {
          error: `${file.path}: ${message}`,
          srcDoc: "",
        };
      }
    }

    // Escape closing script tags safely before embedding JSON in srcDoc
    const serializedModules = JSON.stringify(modules).replace(/<\/script/gi, "<\\/script");
    const safeCss = cssContent.replace(/<\/style/gi, "<\\/style");

    const srcDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>${safeCss}</style>
</head>
<body>
  <div id="root"></div>
  <script>
    (function() {
      var MODULES = ${serializedModules};
      var CACHE = {};
      var hookState = [];
      var hookCursor = 0;
      var rootComponent = null;

      function __Fragment(props) {
        return props && props.children ? props.children : null;
      }

      function __h(type, props) {
        var children = [];
        for (var i = 2; i < arguments.length; i++) {
          children.push(arguments[i]);
        }
        return { type: type, props: props || {}, children: children };
      }

      function useState(initial) {
        var idx = hookCursor++;
        if (!(idx in hookState)) {
          hookState[idx] = typeof initial === 'function' ? initial() : initial;
        }
        var setState = function(next) {
          hookState[idx] = typeof next === 'function' ? next(hookState[idx]) : next;
          renderRoot();
        };
        return [hookState[idx], setState];
      }

      var ReactShim = {
        createElement: __h,
        Fragment: __Fragment,
        useState: useState
      };

      function resolvePath(fromPath, request) {
        if (!request.startsWith('.')) return request;
        var baseParts = fromPath.split('/').slice(0, -1);
        var reqParts = request.split('/');
        for (var i = 0; i < reqParts.length; i++) {
          var part = reqParts[i];
          if (part === '.' || part === '') continue;
          if (part === '..') baseParts.pop();
          else baseParts.push(part);
        }
        var candidate = baseParts.join('/');
        var attempts = [
          candidate,
          candidate + '.tsx',
          candidate + '.ts',
          candidate + '/index.tsx',
          candidate + '/index.ts'
        ];
        for (var j = 0; j < attempts.length; j++) {
          if (Object.prototype.hasOwnProperty.call(MODULES, attempts[j])) {
            return attempts[j];
          }
        }
        return candidate;
      }

      function requireModule(fromPath, request) {
        if (request === 'react') {
          return Object.assign({ default: ReactShim }, ReactShim);
        }
        var resolved = resolvePath(fromPath, request);
        if (CACHE[resolved]) return CACHE[resolved].exports;
        if (!Object.prototype.hasOwnProperty.call(MODULES, resolved)) {
          throw new Error('Cannot find module "' + request + '" from "' + fromPath + '"');
        }
        var mod = { exports: {} };
        CACHE[resolved] = mod;
        var fn = new Function('exports', 'require', 'module', '__h', '__Fragment', MODULES[resolved]);
        fn(mod.exports, function(req) { return requireModule(resolved, req); }, mod, __h, __Fragment);
        return mod.exports;
      }

      function appendChildNode(parent, child) {
        if (child === null || child === undefined || child === false || child === true) return;
        if (Array.isArray(child)) {
          for (var i = 0; i < child.length; i++) appendChildNode(parent, child[i]);
          return;
        }
        if (typeof child === 'string' || typeof child === 'number') {
          parent.appendChild(document.createTextNode(String(child)));
          return;
        }
        if (typeof child.type === 'function') {
          var rendered = child.type(Object.assign({}, child.props, { children: child.children }));
          appendChildNode(parent, rendered);
          return;
        }
        if (typeof child.type === 'string') {
          var el = document.createElement(child.type);
          var props = child.props || {};
          Object.keys(props).forEach(function(key) {
            if (key === 'children' || key === 'key') return;
            var val = props[key];
            if (key === 'className') {
              el.className = val || '';
            } else if (key.startsWith('on') && typeof val === 'function') {
              el.addEventListener(key.slice(2).toLowerCase(), val);
            } else if (key === 'style' && val && typeof val === 'object') {
              Object.assign(el.style, val);
            } else if (val !== false && val !== null && val !== undefined) {
              el.setAttribute(key, val === true ? '' : String(val));
            }
          });
          appendChildNode(el, child.children);
          parent.appendChild(el);
        }
      }

      function renderRoot() {
        try {
          hookCursor = 0;
          var rootEl = document.getElementById('root');
          rootEl.innerHTML = '';
          var vnode = rootComponent({});
          appendChildNode(rootEl, vnode);
          window.parent.postMessage({ type: 'fathios-preview-ok' }, '*');
        } catch (err) {
          var msg = err && err.message ? err.message : String(err);
          document.getElementById('root').innerHTML =
            '<div style="padding:16px;border:1px solid rgba(244,63,94,0.5);border-radius:10px;background:rgba(136,19,55,0.25);color:#fecdd3;font-family:monospace;font-size:12px;">Preview Runtime Error: ' +
            msg.replace(/</g, '&lt;') + '</div>';
          window.parent.postMessage({ type: 'fathios-preview-error', message: msg }, '*');
        }
      }

      try {
        var entry = requireModule('src/Portfolio.tsx', './Portfolio');
        rootComponent = entry.default || entry;
        renderRoot();
      } catch (err) {
        var msg = err && err.message ? err.message : String(err);
        document.getElementById('root').innerHTML =
          '<div style="padding:16px;border:1px solid rgba(244,63,94,0.5);border-radius:10px;background:rgba(136,19,55,0.25);color:#fecdd3;font-family:monospace;font-size:12px;">Boot Error: ' +
          msg.replace(/</g, '&lt;') + '</div>';
        window.parent.postMessage({ type: 'fathios-preview-error', message: msg }, '*');
      }
    })();
  </script>
</body>
</html>`;

    return { error: null, srcDoc };
  }, [files]);

  useEffect(() => {
    onCompileError(compiled.error);
  }, [compiled.error, onCompileError]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === "fathios-preview-error") {
        setRuntimeError(String(event.data.message || "Unknown preview error"));
      } else if (event.data?.type === "fathios-preview-ok") {
        setRuntimeError(null);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const activeError = compiled.error || runtimeError;

  return (
    <div className="flex h-full flex-col bg-[#040814]">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-3 py-2 font-mono text-[11px]">
        <span className="inline-flex items-center gap-1.5 text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          ISOLATED SANDBOX PREVIEW
        </span>
        <span className="text-slate-500">sandbox=&quot;allow-scripts&quot; (no parent access)</span>
      </div>

      {compiled.error ? (
        <div className="m-4 rounded-xl border border-rose-400/40 bg-rose-950/35 p-4 font-mono text-xs text-rose-200 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-rose-300">
            <AlertTriangle className="h-4 w-4" />
            <span>TypeScript / JSX Syntax Error</span>
          </div>
          <p className="whitespace-pre-wrap text-rose-200/90">{compiled.error}</p>
        </div>
      ) : (
        <div className="relative flex-1">
          {activeError && (
            <div className="absolute inset-x-3 top-3 z-10 flex items-center gap-2 rounded-lg border border-rose-400/40 bg-rose-950/90 px-3 py-2 font-mono text-[11px] text-rose-200">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{activeError}</span>
            </div>
          )}
          <iframe
            key={refreshKey}
            title="Isolated Portfolio Live Preview"
            sandbox="allow-scripts"
            srcDoc={compiled.srcDoc}
            className="h-full w-full border-0 bg-[#050814]"
          />
        </div>
      )}

      <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950/90 px-3 py-1.5 font-mono text-[10px] text-slate-500">
        <span className="inline-flex items-center gap-1">
          <RefreshCw className="h-3 w-3 text-cyan-400" />
          Live updates on supported file edits
        </span>
        <span>Target: src/Portfolio.tsx</span>
      </div>
    </div>
  );
}
