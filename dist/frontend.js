// node_modules/preact/dist/preact.module.js
var n;
var l;
var u;
var t;
var i;
var r;
var o;
var e;
var f;
var c;
var s;
var a;
var h;
var p;
var v;
var y;
var d = {};
var w = [];
var _ = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
var g = Array.isArray;
function m(n2, l3) {
  for (var u4 in l3) n2[u4] = l3[u4];
  return n2;
}
function b(n2) {
  n2 && n2.parentNode && n2.parentNode.removeChild(n2);
}
function k(l3, u4, t3) {
  var i3, r3, o3, e3 = {};
  for (o3 in u4) "key" == o3 ? i3 = u4[o3] : "ref" == o3 ? r3 = u4[o3] : e3[o3] = u4[o3];
  if (arguments.length > 2 && (e3.children = arguments.length > 3 ? n.call(arguments, 2) : t3), "function" == typeof l3 && null != l3.defaultProps) for (o3 in l3.defaultProps) void 0 === e3[o3] && (e3[o3] = l3.defaultProps[o3]);
  return x(l3, e3, i3, r3, null);
}
function x(n2, t3, i3, r3, o3) {
  var e3 = { type: n2, props: t3, key: i3, ref: r3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == o3 ? ++u : o3, __i: -1, __u: 0 };
  return null == o3 && null != l.vnode && l.vnode(e3), e3;
}
function S(n2) {
  return n2.children;
}
function C(n2, l3) {
  this.props = n2, this.context = l3;
}
function $(n2, l3) {
  if (null == l3) return n2.__ ? $(n2.__, n2.__i + 1) : null;
  for (var u4; l3 < n2.__k.length; l3++) if (null != (u4 = n2.__k[l3]) && null != u4.__e) return u4.__e;
  return "function" == typeof n2.type ? $(n2) : null;
}
function I(n2) {
  if (n2.__P && n2.__d) {
    var u4 = n2.__v, t3 = u4.__e, i3 = [], r3 = [], o3 = m({}, u4);
    o3.__v = u4.__v + 1, l.vnode && l.vnode(o3), q(n2.__P, o3, u4, n2.__n, n2.__P.namespaceURI, 32 & u4.__u ? [t3] : null, i3, null == t3 ? $(u4) : t3, !!(32 & u4.__u), r3), o3.__v = u4.__v, o3.__.__k[o3.__i] = o3, D(i3, o3, r3), u4.__e = u4.__ = null, o3.__e != t3 && P(o3);
  }
}
function P(n2) {
  if (null != (n2 = n2.__) && null != n2.__c) return n2.__e = n2.__c.base = null, n2.__k.some(function(l3) {
    if (null != l3 && null != l3.__e) return n2.__e = n2.__c.base = l3.__e;
  }), P(n2);
}
function A(n2) {
  (!n2.__d && (n2.__d = true) && i.push(n2) && !H.__r++ || r != l.debounceRendering) && ((r = l.debounceRendering) || o)(H);
}
function H() {
  try {
    for (var n2, l3 = 1; i.length; ) i.length > l3 && i.sort(e), n2 = i.shift(), l3 = i.length, I(n2);
  } finally {
    i.length = H.__r = 0;
  }
}
function L(n2, l3, u4, t3, i3, r3, o3, e3, f4, c3, s3) {
  var a3, h3, p3, v3, y2, _3, g2, m3 = t3 && t3.__k || w, b2 = l3.length;
  for (f4 = T(u4, l3, m3, f4, b2), a3 = 0; a3 < b2; a3++) null != (p3 = u4.__k[a3]) && (h3 = -1 != p3.__i && m3[p3.__i] || d, p3.__i = a3, _3 = q(n2, p3, h3, i3, r3, o3, e3, f4, c3, s3), v3 = p3.__e, p3.ref && h3.ref != p3.ref && (h3.ref && J(h3.ref, null, p3), s3.push(p3.ref, p3.__c || v3, p3)), null == y2 && null != v3 && (y2 = v3), (g2 = !!(4 & p3.__u)) || h3.__k === p3.__k ? (f4 = j(p3, f4, n2, g2), g2 && h3.__e && (h3.__e = null)) : "function" == typeof p3.type && void 0 !== _3 ? f4 = _3 : v3 && (f4 = v3.nextSibling), p3.__u &= -7);
  return u4.__e = y2, f4;
}
function T(n2, l3, u4, t3, i3) {
  var r3, o3, e3, f4, c3, s3 = u4.length, a3 = s3, h3 = 0;
  for (n2.__k = new Array(i3), r3 = 0; r3 < i3; r3++) null != (o3 = l3[r3]) && "boolean" != typeof o3 && "function" != typeof o3 ? ("string" == typeof o3 || "number" == typeof o3 || "bigint" == typeof o3 || o3.constructor == String ? o3 = n2.__k[r3] = x(null, o3, null, null, null) : g(o3) ? o3 = n2.__k[r3] = x(S, { children: o3 }, null, null, null) : void 0 === o3.constructor && o3.__b > 0 ? o3 = n2.__k[r3] = x(o3.type, o3.props, o3.key, o3.ref ? o3.ref : null, o3.__v) : n2.__k[r3] = o3, f4 = r3 + h3, o3.__ = n2, o3.__b = n2.__b + 1, e3 = null, -1 != (c3 = o3.__i = O(o3, u4, f4, a3)) && (a3--, (e3 = u4[c3]) && (e3.__u |= 2)), null == e3 || null == e3.__v ? (-1 == c3 && (i3 > s3 ? h3-- : i3 < s3 && h3++), "function" != typeof o3.type && (o3.__u |= 4)) : c3 != f4 && (c3 == f4 - 1 ? h3-- : c3 == f4 + 1 ? h3++ : (c3 > f4 ? h3-- : h3++, o3.__u |= 4))) : n2.__k[r3] = null;
  if (a3) for (r3 = 0; r3 < s3; r3++) null != (e3 = u4[r3]) && 0 == (2 & e3.__u) && (e3.__e == t3 && (t3 = $(e3)), K(e3, e3));
  return t3;
}
function j(n2, l3, u4, t3) {
  var i3, r3;
  if ("function" == typeof n2.type) {
    for (i3 = n2.__k, r3 = 0; i3 && r3 < i3.length; r3++) i3[r3] && (i3[r3].__ = n2, l3 = j(i3[r3], l3, u4, t3));
    return l3;
  }
  n2.__e != l3 && (t3 && (l3 && n2.type && !l3.parentNode && (l3 = $(n2)), u4.insertBefore(n2.__e, l3 || null)), l3 = n2.__e);
  do {
    l3 = l3 && l3.nextSibling;
  } while (null != l3 && 8 == l3.nodeType);
  return l3;
}
function F(n2, l3) {
  return l3 = l3 || [], null == n2 || "boolean" == typeof n2 || (g(n2) ? n2.some(function(n3) {
    F(n3, l3);
  }) : l3.push(n2)), l3;
}
function O(n2, l3, u4, t3) {
  var i3, r3, o3, e3 = n2.key, f4 = n2.type, c3 = l3[u4], s3 = null != c3 && 0 == (2 & c3.__u);
  if (null === c3 && null == e3 || s3 && e3 == c3.key && f4 == c3.type) return u4;
  if (t3 > (s3 ? 1 : 0)) {
    for (i3 = u4 - 1, r3 = u4 + 1; i3 >= 0 || r3 < l3.length; ) if (null != (c3 = l3[o3 = i3 >= 0 ? i3-- : r3++]) && 0 == (2 & c3.__u) && e3 == c3.key && f4 == c3.type) return o3;
  }
  return -1;
}
function z(n2, l3, u4) {
  "-" == l3[0] ? n2.setProperty(l3, null == u4 ? "" : u4) : n2[l3] = null == u4 ? "" : "number" != typeof u4 || _.test(l3) ? u4 : u4 + "px";
}
function N(n2, l3, u4, t3, i3) {
  var r3, o3;
  n: if ("style" == l3) if ("string" == typeof u4) n2.style.cssText = u4;
  else {
    if ("string" == typeof t3 && (n2.style.cssText = t3 = ""), t3) for (l3 in t3) u4 && l3 in u4 || z(n2.style, l3, "");
    if (u4) for (l3 in u4) t3 && u4[l3] == t3[l3] || z(n2.style, l3, u4[l3]);
  }
  else if ("o" == l3[0] && "n" == l3[1]) r3 = l3 != (l3 = l3.replace(a, "$1")), o3 = l3.toLowerCase(), l3 = o3 in n2 || "onFocusOut" == l3 || "onFocusIn" == l3 ? o3.slice(2) : l3.slice(2), n2.l || (n2.l = {}), n2.l[l3 + r3] = u4, u4 ? t3 ? u4[s] = t3[s] : (u4[s] = h, n2.addEventListener(l3, r3 ? v : p, r3)) : n2.removeEventListener(l3, r3 ? v : p, r3);
  else {
    if ("http://www.w3.org/2000/svg" == i3) l3 = l3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if ("width" != l3 && "height" != l3 && "href" != l3 && "list" != l3 && "form" != l3 && "tabIndex" != l3 && "download" != l3 && "rowSpan" != l3 && "colSpan" != l3 && "role" != l3 && "popover" != l3 && l3 in n2) try {
      n2[l3] = null == u4 ? "" : u4;
      break n;
    } catch (n3) {
    }
    "function" == typeof u4 || (null == u4 || false === u4 && "-" != l3[4] ? n2.removeAttribute(l3) : n2.setAttribute(l3, "popover" == l3 && 1 == u4 ? "" : u4));
  }
}
function V(n2) {
  return function(u4) {
    if (this.l) {
      var t3 = this.l[u4.type + n2];
      if (null == u4[c]) u4[c] = h++;
      else if (u4[c] < t3[s]) return;
      return t3(l.event ? l.event(u4) : u4);
    }
  };
}
function q(n2, u4, t3, i3, r3, o3, e3, f4, c3, s3) {
  var a3, h3, p3, v3, y2, d3, _3, k3, x2, M, $2, I2, P2, A3, H2, T3 = u4.type;
  if (void 0 !== u4.constructor) return null;
  128 & t3.__u && (c3 = !!(32 & t3.__u), o3 = [f4 = u4.__e = t3.__e]), (a3 = l.__b) && a3(u4);
  n: if ("function" == typeof T3) try {
    if (k3 = u4.props, x2 = T3.prototype && T3.prototype.render, M = (a3 = T3.contextType) && i3[a3.__c], $2 = a3 ? M ? M.props.value : a3.__ : i3, t3.__c ? _3 = (h3 = u4.__c = t3.__c).__ = h3.__E : (x2 ? u4.__c = h3 = new T3(k3, $2) : (u4.__c = h3 = new C(k3, $2), h3.constructor = T3, h3.render = Q), M && M.sub(h3), h3.state || (h3.state = {}), h3.__n = i3, p3 = h3.__d = true, h3.__h = [], h3._sb = []), x2 && null == h3.__s && (h3.__s = h3.state), x2 && null != T3.getDerivedStateFromProps && (h3.__s == h3.state && (h3.__s = m({}, h3.__s)), m(h3.__s, T3.getDerivedStateFromProps(k3, h3.__s))), v3 = h3.props, y2 = h3.state, h3.__v = u4, p3) x2 && null == T3.getDerivedStateFromProps && null != h3.componentWillMount && h3.componentWillMount(), x2 && null != h3.componentDidMount && h3.__h.push(h3.componentDidMount);
    else {
      if (x2 && null == T3.getDerivedStateFromProps && k3 !== v3 && null != h3.componentWillReceiveProps && h3.componentWillReceiveProps(k3, $2), u4.__v == t3.__v || !h3.__e && null != h3.shouldComponentUpdate && false === h3.shouldComponentUpdate(k3, h3.__s, $2)) {
        u4.__v != t3.__v && (h3.props = k3, h3.state = h3.__s, h3.__d = false), u4.__e = t3.__e, u4.__k = t3.__k, u4.__k.some(function(n3) {
          n3 && (n3.__ = u4);
        }), w.push.apply(h3.__h, h3._sb), h3._sb = [], h3.__h.length && e3.push(h3);
        break n;
      }
      null != h3.componentWillUpdate && h3.componentWillUpdate(k3, h3.__s, $2), x2 && null != h3.componentDidUpdate && h3.__h.push(function() {
        h3.componentDidUpdate(v3, y2, d3);
      });
    }
    if (h3.context = $2, h3.props = k3, h3.__P = n2, h3.__e = false, I2 = l.__r, P2 = 0, x2) h3.state = h3.__s, h3.__d = false, I2 && I2(u4), a3 = h3.render(h3.props, h3.state, h3.context), w.push.apply(h3.__h, h3._sb), h3._sb = [];
    else do {
      h3.__d = false, I2 && I2(u4), a3 = h3.render(h3.props, h3.state, h3.context), h3.state = h3.__s;
    } while (h3.__d && ++P2 < 25);
    h3.state = h3.__s, null != h3.getChildContext && (i3 = m(m({}, i3), h3.getChildContext())), x2 && !p3 && null != h3.getSnapshotBeforeUpdate && (d3 = h3.getSnapshotBeforeUpdate(v3, y2)), A3 = null != a3 && a3.type === S && null == a3.key ? E(a3.props.children) : a3, f4 = L(n2, g(A3) ? A3 : [A3], u4, t3, i3, r3, o3, e3, f4, c3, s3), h3.base = u4.__e, u4.__u &= -161, h3.__h.length && e3.push(h3), _3 && (h3.__E = h3.__ = null);
  } catch (n3) {
    if (u4.__v = null, c3 || null != o3) if (n3.then) {
      for (u4.__u |= c3 ? 160 : 128; f4 && 8 == f4.nodeType && f4.nextSibling; ) f4 = f4.nextSibling;
      o3[o3.indexOf(f4)] = null, u4.__e = f4;
    } else {
      for (H2 = o3.length; H2--; ) b(o3[H2]);
      B(u4);
    }
    else u4.__e = t3.__e, u4.__k = t3.__k, n3.then || B(u4);
    l.__e(n3, u4, t3);
  }
  else null == o3 && u4.__v == t3.__v ? (u4.__k = t3.__k, u4.__e = t3.__e) : f4 = u4.__e = G(t3.__e, u4, t3, i3, r3, o3, e3, c3, s3);
  return (a3 = l.diffed) && a3(u4), 128 & u4.__u ? void 0 : f4;
}
function B(n2) {
  n2 && (n2.__c && (n2.__c.__e = true), n2.__k && n2.__k.some(B));
}
function D(n2, u4, t3) {
  for (var i3 = 0; i3 < t3.length; i3++) J(t3[i3], t3[++i3], t3[++i3]);
  l.__c && l.__c(u4, n2), n2.some(function(u5) {
    try {
      n2 = u5.__h, u5.__h = [], n2.some(function(n3) {
        n3.call(u5);
      });
    } catch (n3) {
      l.__e(n3, u5.__v);
    }
  });
}
function E(n2) {
  return "object" != typeof n2 || null == n2 || n2.__b > 0 ? n2 : g(n2) ? n2.map(E) : m({}, n2);
}
function G(u4, t3, i3, r3, o3, e3, f4, c3, s3) {
  var a3, h3, p3, v3, y2, w3, _3, m3 = i3.props || d, k3 = t3.props, x2 = t3.type;
  if ("svg" == x2 ? o3 = "http://www.w3.org/2000/svg" : "math" == x2 ? o3 = "http://www.w3.org/1998/Math/MathML" : o3 || (o3 = "http://www.w3.org/1999/xhtml"), null != e3) {
    for (a3 = 0; a3 < e3.length; a3++) if ((y2 = e3[a3]) && "setAttribute" in y2 == !!x2 && (x2 ? y2.localName == x2 : 3 == y2.nodeType)) {
      u4 = y2, e3[a3] = null;
      break;
    }
  }
  if (null == u4) {
    if (null == x2) return document.createTextNode(k3);
    u4 = document.createElementNS(o3, x2, k3.is && k3), c3 && (l.__m && l.__m(t3, e3), c3 = false), e3 = null;
  }
  if (null == x2) m3 === k3 || c3 && u4.data == k3 || (u4.data = k3);
  else {
    if (e3 = e3 && n.call(u4.childNodes), !c3 && null != e3) for (m3 = {}, a3 = 0; a3 < u4.attributes.length; a3++) m3[(y2 = u4.attributes[a3]).name] = y2.value;
    for (a3 in m3) y2 = m3[a3], "dangerouslySetInnerHTML" == a3 ? p3 = y2 : "children" == a3 || a3 in k3 || "value" == a3 && "defaultValue" in k3 || "checked" == a3 && "defaultChecked" in k3 || N(u4, a3, null, y2, o3);
    for (a3 in k3) y2 = k3[a3], "children" == a3 ? v3 = y2 : "dangerouslySetInnerHTML" == a3 ? h3 = y2 : "value" == a3 ? w3 = y2 : "checked" == a3 ? _3 = y2 : c3 && "function" != typeof y2 || m3[a3] === y2 || N(u4, a3, y2, m3[a3], o3);
    if (h3) c3 || p3 && (h3.__html == p3.__html || h3.__html == u4.innerHTML) || (u4.innerHTML = h3.__html), t3.__k = [];
    else if (p3 && (u4.innerHTML = ""), L("template" == t3.type ? u4.content : u4, g(v3) ? v3 : [v3], t3, i3, r3, "foreignObject" == x2 ? "http://www.w3.org/1999/xhtml" : o3, e3, f4, e3 ? e3[0] : i3.__k && $(i3, 0), c3, s3), null != e3) for (a3 = e3.length; a3--; ) b(e3[a3]);
    c3 || (a3 = "value", "progress" == x2 && null == w3 ? u4.removeAttribute("value") : null != w3 && (w3 !== u4[a3] || "progress" == x2 && !w3 || "option" == x2 && w3 != m3[a3]) && N(u4, a3, w3, m3[a3], o3), a3 = "checked", null != _3 && _3 != u4[a3] && N(u4, a3, _3, m3[a3], o3));
  }
  return u4;
}
function J(n2, u4, t3) {
  try {
    if ("function" == typeof n2) {
      var i3 = "function" == typeof n2.__u;
      i3 && n2.__u(), i3 && null == u4 || (n2.__u = n2(u4));
    } else n2.current = u4;
  } catch (n3) {
    l.__e(n3, t3);
  }
}
function K(n2, u4, t3) {
  var i3, r3;
  if (l.unmount && l.unmount(n2), (i3 = n2.ref) && (i3.current && i3.current != n2.__e || J(i3, null, u4)), null != (i3 = n2.__c)) {
    if (i3.componentWillUnmount) try {
      i3.componentWillUnmount();
    } catch (n3) {
      l.__e(n3, u4);
    }
    i3.base = i3.__P = null;
  }
  if (i3 = n2.__k) for (r3 = 0; r3 < i3.length; r3++) i3[r3] && K(i3[r3], u4, t3 || "function" != typeof n2.type);
  t3 || b(n2.__e), n2.__c = n2.__ = n2.__e = void 0;
}
function Q(n2, l3, u4) {
  return this.constructor(n2, u4);
}
function R(u4, t3, i3) {
  var r3, o3, e3, f4;
  t3 == document && (t3 = document.documentElement), l.__ && l.__(u4, t3), o3 = (r3 = "function" == typeof i3) ? null : i3 && i3.__k || t3.__k, e3 = [], f4 = [], q(t3, u4 = (!r3 && i3 || t3).__k = k(S, null, [u4]), o3 || d, d, t3.namespaceURI, !r3 && i3 ? [i3] : o3 ? null : t3.firstChild ? n.call(t3.childNodes) : null, e3, !r3 && i3 ? i3 : o3 ? o3.__e : t3.firstChild, r3, f4), D(e3, u4, f4);
}
n = w.slice, l = { __e: function(n2, l3, u4, t3) {
  for (var i3, r3, o3; l3 = l3.__; ) if ((i3 = l3.__c) && !i3.__) try {
    if ((r3 = i3.constructor) && null != r3.getDerivedStateFromError && (i3.setState(r3.getDerivedStateFromError(n2)), o3 = i3.__d), null != i3.componentDidCatch && (i3.componentDidCatch(n2, t3 || {}), o3 = i3.__d), o3) return i3.__E = i3;
  } catch (l4) {
    n2 = l4;
  }
  throw n2;
} }, u = 0, t = function(n2) {
  return null != n2 && void 0 === n2.constructor;
}, C.prototype.setState = function(n2, l3) {
  var u4;
  u4 = null != this.__s && this.__s != this.state ? this.__s : this.__s = m({}, this.state), "function" == typeof n2 && (n2 = n2(m({}, u4), this.props)), n2 && m(u4, n2), null != n2 && this.__v && (l3 && this._sb.push(l3), A(this));
}, C.prototype.forceUpdate = function(n2) {
  this.__v && (this.__e = true, n2 && this.__h.push(n2), A(this));
}, C.prototype.render = S, i = [], o = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e = function(n2, l3) {
  return n2.__v.__b - l3.__v.__b;
}, H.__r = 0, f = Math.random().toString(8), c = "__d" + f, s = "__a" + f, a = /(PointerCapture)$|Capture$/i, h = 0, p = V(false), v = V(true), y = 0;

// node_modules/preact/hooks/dist/hooks.module.js
var t2;
var r2;
var u2;
var i2;
var o2 = 0;
var f2 = [];
var c2 = l;
var e2 = c2.__b;
var a2 = c2.__r;
var v2 = c2.diffed;
var l2 = c2.__c;
var m2 = c2.unmount;
var s2 = c2.__;
function p2(n2, t3) {
  c2.__h && c2.__h(r2, n2, o2 || t3), o2 = 0;
  var u4 = r2.__H || (r2.__H = { __: [], __h: [] });
  return n2 >= u4.__.length && u4.__.push({}), u4.__[n2];
}
function d2(n2) {
  return o2 = 1, h2(D2, n2);
}
function h2(n2, u4, i3) {
  var o3 = p2(t2++, 2);
  if (o3.t = n2, !o3.__c && (o3.__ = [i3 ? i3(u4) : D2(void 0, u4), function(n3) {
    var t3 = o3.__N ? o3.__N[0] : o3.__[0], r3 = o3.t(t3, n3);
    t3 !== r3 && (o3.__N = [r3, o3.__[1]], o3.__c.setState({}));
  }], o3.__c = r2, !r2.__f)) {
    var f4 = function(n3, t3, r3) {
      if (!o3.__c.__H) return true;
      var u5 = o3.__c.__H.__.filter(function(n4) {
        return n4.__c;
      });
      if (u5.every(function(n4) {
        return !n4.__N;
      })) return !c3 || c3.call(this, n3, t3, r3);
      var i4 = o3.__c.props !== n3;
      return u5.some(function(n4) {
        if (n4.__N) {
          var t4 = n4.__[0];
          n4.__ = n4.__N, n4.__N = void 0, t4 !== n4.__[0] && (i4 = true);
        }
      }), c3 && c3.call(this, n3, t3, r3) || i4;
    };
    r2.__f = true;
    var c3 = r2.shouldComponentUpdate, e3 = r2.componentWillUpdate;
    r2.componentWillUpdate = function(n3, t3, r3) {
      if (this.__e) {
        var u5 = c3;
        c3 = void 0, f4(n3, t3, r3), c3 = u5;
      }
      e3 && e3.call(this, n3, t3, r3);
    }, r2.shouldComponentUpdate = f4;
  }
  return o3.__N || o3.__;
}
function _2(n2, u4) {
  var i3 = p2(t2++, 4);
  !c2.__s && C2(i3.__H, u4) && (i3.__ = n2, i3.u = u4, r2.__h.push(i3));
}
function A2(n2) {
  return o2 = 5, T2(function() {
    return { current: n2 };
  }, []);
}
function T2(n2, r3) {
  var u4 = p2(t2++, 7);
  return C2(u4.__H, r3) && (u4.__ = n2(), u4.__H = r3, u4.__h = n2), u4.__;
}
function j2() {
  for (var n2; n2 = f2.shift(); ) {
    var t3 = n2.__H;
    if (n2.__P && t3) try {
      t3.__h.some(z2), t3.__h.some(B2), t3.__h = [];
    } catch (r3) {
      t3.__h = [], c2.__e(r3, n2.__v);
    }
  }
}
c2.__b = function(n2) {
  r2 = null, e2 && e2(n2);
}, c2.__ = function(n2, t3) {
  n2 && t3.__k && t3.__k.__m && (n2.__m = t3.__k.__m), s2 && s2(n2, t3);
}, c2.__r = function(n2) {
  a2 && a2(n2), t2 = 0;
  var i3 = (r2 = n2.__c).__H;
  i3 && (u2 === r2 ? (i3.__h = [], r2.__h = [], i3.__.some(function(n3) {
    n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
  })) : (i3.__h.some(z2), i3.__h.some(B2), i3.__h = [], t2 = 0)), u2 = r2;
}, c2.diffed = function(n2) {
  v2 && v2(n2);
  var t3 = n2.__c;
  t3 && t3.__H && (t3.__H.__h.length && (1 !== f2.push(t3) && i2 === c2.requestAnimationFrame || ((i2 = c2.requestAnimationFrame) || w2)(j2)), t3.__H.__.some(function(n3) {
    n3.u && (n3.__H = n3.u), n3.u = void 0;
  })), u2 = r2 = null;
}, c2.__c = function(n2, t3) {
  t3.some(function(n3) {
    try {
      n3.__h.some(z2), n3.__h = n3.__h.filter(function(n4) {
        return !n4.__ || B2(n4);
      });
    } catch (r3) {
      t3.some(function(n4) {
        n4.__h && (n4.__h = []);
      }), t3 = [], c2.__e(r3, n3.__v);
    }
  }), l2 && l2(n2, t3);
}, c2.unmount = function(n2) {
  m2 && m2(n2);
  var t3, r3 = n2.__c;
  r3 && r3.__H && (r3.__H.__.some(function(n3) {
    try {
      z2(n3);
    } catch (n4) {
      t3 = n4;
    }
  }), r3.__H = void 0, t3 && c2.__e(t3, r3.__v));
};
var k2 = "function" == typeof requestAnimationFrame;
function w2(n2) {
  var t3, r3 = function() {
    clearTimeout(u4), k2 && cancelAnimationFrame(t3), setTimeout(n2);
  }, u4 = setTimeout(r3, 35);
  k2 && (t3 = requestAnimationFrame(r3));
}
function z2(n2) {
  var t3 = r2, u4 = n2.__c;
  "function" == typeof u4 && (n2.__c = void 0, u4()), r2 = t3;
}
function B2(n2) {
  var t3 = r2;
  n2.__c = n2.__(), r2 = t3;
}
function C2(n2, t3) {
  return !n2 || n2.length !== t3.length || t3.some(function(t4, r3) {
    return t4 !== n2[r3];
  });
}
function D2(n2, t3) {
  return "function" == typeof t3 ? t3(n2) : t3;
}

// node_modules/lucide-preact/dist/esm/shared/src/utils/mergeClasses.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();

// node_modules/lucide-preact/dist/esm/shared/src/utils/toKebabCase.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

// node_modules/lucide-preact/dist/esm/shared/src/utils/toCamelCase.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p22) => p22 ? p22.toUpperCase() : p1.toLowerCase()
);

// node_modules/lucide-preact/dist/esm/shared/src/utils/toPascalCase.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};

// node_modules/lucide-preact/dist/esm/defaultAttributes.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};

// node_modules/lucide-preact/dist/esm/shared/src/utils/hasA11yProp.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};

// node_modules/lucide-preact/dist/esm/Icon.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Icon = ({
  color = "currentColor",
  size = 24,
  strokeWidth = 2,
  absoluteStrokeWidth,
  children,
  iconNode,
  class: classes = "",
  ...rest
}) => k(
  "svg",
  {
    ...defaultAttributes,
    width: String(size),
    height: size,
    stroke: color,
    ["stroke-width"]: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
    class: ["lucide", classes].join(" "),
    ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
    ...rest
  },
  [...iconNode.map(([tag, attrs]) => k(tag, attrs)), ...F(children)]
);

// node_modules/lucide-preact/dist/esm/createLucideIcon.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var createLucideIcon = (iconName, iconNode) => {
  const Component = ({ class: classes = "", className = "", children, ...props }) => k(
    Icon,
    {
      ...props,
      iconNode,
      class: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${toKebabCase(iconName)}`,
        classes,
        className
      )
    },
    children
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};

// node_modules/lucide-preact/dist/esm/icons/backpack.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Backpack = createLucideIcon("backpack", [
  [
    "path",
    { d: "M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z", key: "1ol0lm" }
  ],
  ["path", { d: "M8 10h8", key: "c7uz4u" }],
  ["path", { d: "M8 18h8", key: "1no2b1" }],
  ["path", { d: "M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6", key: "1fr6do" }],
  ["path", { d: "M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2", key: "donm21" }]
]);

// node_modules/lucide-preact/dist/esm/icons/book-open.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var BookOpen = createLucideIcon("book-open", [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
]);

// node_modules/lucide-preact/dist/esm/icons/check.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Check = createLucideIcon("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);

// node_modules/lucide-preact/dist/esm/icons/chevron-right.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var ChevronRight = createLucideIcon("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);

// node_modules/lucide-preact/dist/esm/icons/chevron-left.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var ChevronLeft = createLucideIcon("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);

// node_modules/lucide-preact/dist/esm/icons/clock.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Clock = createLucideIcon("clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
]);

// node_modules/lucide-preact/dist/esm/icons/cloud-sun.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var CloudSun = createLucideIcon("cloud-sun", [
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }],
  ["path", { d: "M15.947 12.65a4 4 0 0 0-5.925-4.128", key: "dpwdj0" }],
  ["path", { d: "M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z", key: "s09mg5" }]
]);

// node_modules/lucide-preact/dist/esm/icons/coins.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Coins = createLucideIcon("coins", [
  ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48", key: "bq4yh3" }],
  ["path", { d: "M15 6h1v4", key: "11y1tn" }],
  ["path", { d: "m6.134 14.768.866-.5 2 3.464", key: "17snzx" }],
  ["circle", { cx: "16", cy: "8", r: "6", key: "14bfc9" }]
]);

// node_modules/lucide-preact/dist/esm/icons/compass.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Compass = createLucideIcon("compass", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  [
    "path",
    {
      d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
      key: "9ktpf1"
    }
  ]
]);

// node_modules/lucide-preact/dist/esm/icons/dices.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Dices = createLucideIcon("dices", [
  ["rect", { width: "12", height: "12", x: "2", y: "10", rx: "2", ry: "2", key: "6agr2n" }],
  [
    "path",
    { d: "m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6", key: "1o487t" }
  ],
  ["path", { d: "M6 18h.01", key: "uhywen" }],
  ["path", { d: "M10 14h.01", key: "ssrbsk" }],
  ["path", { d: "M15 6h.01", key: "cblpky" }],
  ["path", { d: "M18 9h.01", key: "2061c0" }]
]);

// node_modules/lucide-preact/dist/esm/icons/heart.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Heart = createLucideIcon("heart", [
  [
    "path",
    {
      d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
      key: "mvr1a0"
    }
  ]
]);

// node_modules/lucide-preact/dist/esm/icons/image.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Image = createLucideIcon("image", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
]);

// node_modules/lucide-preact/dist/esm/icons/loader-circle.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var LoaderCircle = createLucideIcon("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);

// node_modules/lucide-preact/dist/esm/icons/map-pin.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var MapPin = createLucideIcon("map-pin", [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
]);

// node_modules/lucide-preact/dist/esm/icons/map.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Map2 = createLucideIcon("map", [
  [
    "path",
    {
      d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
      key: "169xi5"
    }
  ],
  ["path", { d: "M15 5.764v15", key: "1pn4in" }],
  ["path", { d: "M9 3.236v15", key: "1uimfh" }]
]);

// node_modules/lucide-preact/dist/esm/icons/menu.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Menu = createLucideIcon("menu", [
  ["path", { d: "M4 5h16", key: "1tepv9" }],
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 19h16", key: "1djgab" }]
]);

// node_modules/lucide-preact/dist/esm/icons/message-circle.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var MessageCircle = createLucideIcon("message-circle", [
  [
    "path",
    {
      d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
      key: "1sd12s"
    }
  ]
]);

// node_modules/lucide-preact/dist/esm/icons/mic.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Mic = createLucideIcon("mic", [
  ["path", { d: "M12 19v3", key: "npa21l" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]
]);

// node_modules/lucide-preact/dist/esm/icons/moon.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Moon = createLucideIcon("moon", [
  [
    "path",
    {
      d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
      key: "kfwtm"
    }
  ]
]);

// node_modules/lucide-preact/dist/esm/icons/mountain.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Mountain = createLucideIcon("mountain", [
  ["path", { d: "m8 3 4 8 5-5 5 15H2L8 3z", key: "otkl63" }]
]);

// node_modules/lucide-preact/dist/esm/icons/pen-line.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var PenLine = createLucideIcon("pen-line", [
  ["path", { d: "M13 21h8", key: "1jsn5i" }],
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
]);

// node_modules/lucide-preact/dist/esm/icons/phone.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Phone = createLucideIcon("phone", [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
]);

// node_modules/lucide-preact/dist/esm/icons/plus.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Plus = createLucideIcon("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);

// node_modules/lucide-preact/dist/esm/icons/refresh-cw.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var RefreshCw = createLucideIcon("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);

// node_modules/lucide-preact/dist/esm/icons/rotate-ccw.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var RotateCcw = createLucideIcon("rotate-ccw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);

// node_modules/lucide-preact/dist/esm/icons/scroll-text.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var ScrollText = createLucideIcon("scroll-text", [
  ["path", { d: "M15 12h-5", key: "r7krc0" }],
  ["path", { d: "M15 8h-5", key: "1khuty" }],
  ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4", key: "zz82l3" }],
  [
    "path",
    {
      d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
      key: "1ph1d7"
    }
  ]
]);

// node_modules/lucide-preact/dist/esm/icons/send.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Send = createLucideIcon("send", [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
]);

// node_modules/lucide-preact/dist/esm/icons/settings.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Settings = createLucideIcon("settings", [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);

// node_modules/lucide-preact/dist/esm/icons/shield.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Shield = createLucideIcon("shield", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
]);

// node_modules/lucide-preact/dist/esm/icons/sparkles.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Sparkles = createLucideIcon("sparkles", [
  [
    "path",
    {
      d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      key: "1s2grr"
    }
  ],
  ["path", { d: "M20 2v4", key: "1rf3ol" }],
  ["path", { d: "M22 4h-4", key: "gwowj6" }],
  ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
]);

// node_modules/lucide-preact/dist/esm/icons/star.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Star = createLucideIcon("star", [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
]);

// node_modules/lucide-preact/dist/esm/icons/store.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Store = createLucideIcon("store", [
  ["path", { d: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5", key: "slp6dd" }],
  [
    "path",
    {
      d: "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",
      key: "o0xfot"
    }
  ],
  ["path", { d: "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05", key: "wn3emo" }]
]);

// node_modules/lucide-preact/dist/esm/icons/sun.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Sun = createLucideIcon("sun", [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
]);

// node_modules/lucide-preact/dist/esm/icons/swords.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Swords = createLucideIcon("swords", [
  ["polyline", { points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5", key: "1hfsw2" }],
  ["line", { x1: "13", x2: "19", y1: "19", y2: "13", key: "1vrmhu" }],
  ["line", { x1: "16", x2: "20", y1: "16", y2: "20", key: "1bron3" }],
  ["line", { x1: "19", x2: "21", y1: "21", y2: "19", key: "13pww6" }],
  ["polyline", { points: "14.5 6.5 18 3 21 3 21 6 17.5 9.5", key: "hbey2j" }],
  ["line", { x1: "5", x2: "9", y1: "14", y2: "18", key: "1hf58s" }],
  ["line", { x1: "7", x2: "4", y1: "17", y2: "20", key: "pidxm4" }],
  ["line", { x1: "3", x2: "5", y1: "19", y2: "21", key: "1pehsh" }]
]);

// node_modules/lucide-preact/dist/esm/icons/trash-2.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Trash2 = createLucideIcon("trash-2", [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
]);

// node_modules/lucide-preact/dist/esm/icons/undo-2.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Undo2 = createLucideIcon("undo-2", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);

// node_modules/lucide-preact/dist/esm/icons/users.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Users = createLucideIcon("users", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
]);

// node_modules/lucide-preact/dist/esm/icons/volume-2.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Volume2 = createLucideIcon("volume-2", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
]);

// node_modules/lucide-preact/dist/esm/icons/x.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var X = createLucideIcon("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);

// node_modules/lucide-preact/dist/esm/lucide-preact.js
/**
 * @license lucide-preact v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */

// src/campaign.js
var slots = ["Head", "Body", "Hands", "Feet", "Weapon", "Charm"];
var kinds = [
  "Gear",
  "Supply",
  "Food",
  "Remedy",
  "Material",
  "Treasure"
];
var metrics = ["hp", "mana", "energy", "hunger"];
var modules = [
  "Inventory",
  "Quests",
  "Hero",
  "Market",
  "Atlas",
  "Dungeon",
  "Cast",
  "Journal",
  "Phone",
  "Games"
];
var clean = (s3, max = 150) => typeof s3 === "string" ? s3.trim().slice(0, max) : "";
var num = (n2, min = 0, max = 99999) => Math.min(max, Math.max(min, Math.round(Number(n2) || 0)));
var meter = (n2) => num(n2, 0, 100);
var name = (s3) => {
  const n2 = clean(s3, 64);
  if (!n2) throw Error("Enter a name.");
  return n2;
};
function weight(s3) {
  return Math.round(s3.bag.reduce((v3, i3) => v3 + i3.weight, 0) * 10) / 10;
}
function item(p3) {
  const kind = kinds.includes(p3.kind) ? p3.kind : "Supply";
  return {
    name: name(p3.name),
    kind,
    weight: num(Number(p3.weight ?? 1) * 10, 0, 9999) / 10,
    price: num(p3.price ?? 5),
    power: num(p3.power ?? 10, 1, 100),
    condition: meter(p3.condition ?? 100),
    slot: kind === "Gear" && slots.includes(p3.slot) ? p3.slot : "",
    detail: clean(p3.detail, 500)
  };
}
var stock = [
  ["Rye bread", "Food", 3, 0.3, 18],
  ["Healing tonic", "Remedy", 8, 0.5, 25],
  ["Iron ore", "Material", 5, 1, 5],
  ["Scout blade", "Gear", 18, 2, 9, "Weapon"],
  ["Leather coat", "Gear", 16, 3, 7, "Body"],
  ["Brass key", "Supply", 6, 0.1, 1]
];
function fresh() {
  return {
    schema: 2,
    revision: 0,
    next: 10,
    coins: 25,
    capacity: 50,
    bag: [],
    quests: [],
    hero: {
      hp: 100,
      mana: 100,
      energy: 100,
      hunger: 100,
      xp: 0,
      skills: [],
      effects: []
    },
    scene: {
      location: "",
      date: "",
      time: "",
      weather: "",
      present: "",
      occasion: "",
      mood: ""
    },
    places: [],
    vendors: [
      {
        id: "1",
        name: "Wayfarer",
        wares: stock.map(([name2, kind, price, weight2, power, slot], i3) => ({
          ...item({ name: name2, kind, price, weight: weight2, power, slot }),
          id: String(i3 + 2)
        }))
      }
    ],
    cast: [],
    notes: [],
    threads: [],
    cards: [],
    art: [],
    run: null,
    log: [],
    roll: null,
    prefs: {
      inject: true,
      inline: true,
      auto: false,
      profile: "",
      language: "English",
      hidden: [],
      depth: 8,
      guide: "",
      trackers: []
    }
  };
}
function person(p3) {
  return {
    name: name(p3.name),
    role: clean(p3.role),
    bond: meter(p3.bond ?? 50),
    status: clean(p3.status),
    lens: clean(p3.lens, 2200),
    place: clean(p3.place),
    stats: (Array.isArray(p3.stats) ? p3.stats : []).filter((t3) => clean(t3?.name)).slice(0, 8).map((t3) => ({ name: name(t3.name), value: meter(t3.value) }))
  };
}

// src/host.js
function messages(ctx) {
  const id = ctx.state.get("chat.active")?.chatId;
  return ctx.messages.getRecent(100).filter(
    (m3) => (!m3.chat_id || m3.chat_id === id) && !m3.extra?.is_system && m3.role !== "system"
  ).map((m3) => ({
    id: m3.id,
    role: m3.is_user || m3.role === "user" ? "user" : "assistant",
    name: m3.name,
    content: m3.content || "",
    swipe: m3.swipe_id || 0
  }));
}
var stamp = (m3) => m3 ? [m3.id, m3.swipe, m3.content].join("|") : "";
function connect(ctx, render) {
  const pending = /* @__PURE__ */ new Map(), sinks = /* @__PURE__ */ new Set(), cleanups = [];
  let session, dead = false, timer, toast, recording;
  const changed = () => {
    if (!dead) {
      render(session);
      for (const sink of sinks) sink();
    }
  };
  const mounted = (c3) => !dead && c3 === session;
  const rpc = (c3, type, payload = {}) => new Promise((resolve, reject) => {
    const request = ctx.uuid.v4();
    const timeout = setTimeout(
      () => {
        pending.delete(request);
        reject(
          Error(
            type === "open" ? "Worker unavailable. Check extension status and retry." : "Request timed out. Reload to check saved changes."
          )
        );
      },
      type === "open" ? 14e3 : 125e3
    );
    pending.set(request, {
      chat: c3.chat,
      finish: (r3) => {
        clearTimeout(timeout);
        pending.delete(request);
        if (r3.error) reject(Error(r3.error));
        else resolve(r3);
      }
    });
    try {
      ctx.sendToBackend({ ...payload, type, chatId: c3.chat, request });
    } catch (e3) {
      pending.get(request).finish({ error: e3.message });
    }
  });
  cleanups.push(
    ctx.onBackendMessage((p3) => {
      const job = pending.get(p3?.request);
      if (job && job.chat === p3.chatId) job.finish(p3);
    })
  );
  function create(active) {
    const c3 = {
      chat: active.chatId,
      character: active.characterId,
      route: "Home",
      turns: [],
      form: null,
      prefs: [],
      busy: "",
      error: "",
      notice: "",
      card: {},
      reply: null,
      game: null
    };
    function showError(e3) {
      if (!mounted(c3)) return;
      c3.error = e3.message || String(e3);
      changed();
    }
    function notice(msg) {
      clearTimeout(toast);
      c3.notice = msg;
      changed();
      toast = setTimeout(() => {
        if (mounted(c3)) {
          c3.notice = "";
          changed();
        }
      }, 3200);
    }
    async function run(label2, fn) {
      if (!mounted(c3) || c3.busy) return;
      c3.busy = label2;
      c3.error = "";
      changed();
      try {
        await fn();
      } catch (e3) {
        showError(e3);
      } finally {
        if (mounted(c3)) {
          c3.busy = "";
          changed();
        }
      }
    }
    function go(route) {
      if (recording && route !== "Phone") recording.cancel();
      c3.form = null;
      c3.route = route;
      c3.error = "";
      c3.review = null;
      c3.notice = "";
      changed();
    }
    function stage(text) {
      const composer = ctx.composer;
      if (!composer || composer.getState().chatId !== c3.chat) {
        c3.buffer = text;
        throw Error("Open the matching composer and retry the draft.");
      }
      try {
        composer.insertText((composer.getState().text ? "\n" : "") + text, {
          at: "end"
        });
        c3.buffer = "";
        c3.error = "";
        notice("Added to your draft");
      } catch (e3) {
        c3.buffer = text;
        throw e3;
      }
    }
    async function write(action, after) {
      const { form, review } = c3;
      const result = await rpc(c3, "mutate", {
        revision: c3.state.revision,
        action
      });
      if (!mounted(c3)) return;
      c3.state = result.state;
      c3.undo = result.undo;
      if (result.conflict)
        throw Error(
          "This campaign changed elsewhere. Refreshed your copy. Review and try again."
        );
      if (c3.form === form) c3.form = null;
      if (c3.review === review) c3.review = null;
      if (after) after();
      if (result.draft) stage(result.draft);
      else if (result.log) notice(result.log);
    }
    function suggest(task, m3, thread, range) {
      const i3 = m3 ? c3.turns.findIndex((r3) => r3.id === m3.id) : -1;
      const turns = i3 < 0 ? c3.turns : c3.turns.slice(0, i3 + 1);
      const subject = task === "banter" ? [c3.card.name, c3.game?.name, c3.game?.msg, c3.game?.done].filter(Boolean).join(" \xB7 ") : m3?.name || c3.card.name;
      return rpc(c3, "generate", {
        task,
        turns: task === "phone" ? [] : range || turns.slice(-c3.state.prefs.depth),
        thread,
        subject,
        card: [c3.card.name, c3.card.description, c3.card.personality].filter(Boolean).join("\n")
      }).then((r3) => r3.result);
    }
    function sceneAction(m3, data) {
      if (!data || !["location", "time", "present", "weather", "date", "mood"].some(
        (k3) => clean(data[k3])
      ))
        throw Error("No scene details returned. Try another reply.");
      const people = Array.isArray(data.people) ? data.people.filter((a3) => clean(a3?.name)).slice(0, 10).map((a3) => {
        const old2 = c3.state.cast.find(
          (p3) => p3.name.toLowerCase() === clean(a3.name).toLowerCase()
        );
        return person({
          ...old2,
          ...a3,
          place: clean(a3.place) || old2?.place,
          role: clean(a3.role) || old2?.role,
          stats: Array.isArray(a3.stats) && a3.stats.length ? a3.stats : old2?.stats
        });
      }) : [];
      const old = c3.state.cards.find(
        (x2) => x2.message === m3.id && x2.text === m3.content.slice(-700).trim()
      );
      const value = { ...c3.state.scene };
      for (const key of Object.keys(fresh().scene))
        if (clean(data[key])) value[key] = clean(data[key], 220);
      if (Array.isArray(data.fields))
        value.fields = c3.state.prefs.trackers.map((n2, i3) => ({
          name: n2,
          value: clean(data.fields.find((f4) => f4?.name === n2)?.value, 140) || clean(data.fields[i3]?.value, 140) || value.fields?.[i3]?.value || ""
        }));
      return {
        type: "snapshot",
        message: m3.id,
        text: m3.content.slice(-700),
        value,
        people,
        thought: data.thought || old?.thought,
        ambient: data.ambient || old?.ambient
      };
    }
    function ai(task, m3 = c3.latest, automatic = false, range) {
      if (c3.busy) return;
      if (!automatic) {
        c3.review = null;
        c3.notice = "";
      }
      const thread = c3.thread, form = c3.form, route = c3.route, game = c3.game, position = game?.msg;
      const original = stamp(m3);
      return run("Reading " + task + "\u2026", async () => {
        const result = await suggest(task, m3, thread, range);
        if (!mounted(c3)) return;
        if (c3.form !== form || c3.route !== route || c3.thread !== thread) return;
        if (range) {
          const now = messages(ctx);
          const start = now.findIndex((t3) => t3.id === range[0].id);
          if (start < 0 || !range.every((t3, i3) => stamp(t3) === stamp(now[start + i3])))
            throw Error("These messages changed. Choose the range again.");
        }
        if (m3 && task !== "phone" && original !== stamp(messages(ctx).find((t3) => t3.id === m3.id)))
          throw Error("The selected message changed. Try again.");
        if (task === "banter") {
          if (c3.game === game && c3.game?.msg === position)
            c3.game.reaction = clean(result.body, 600);
          return;
        }
        if (task === "scene") {
          const action = sceneAction(m3, result);
          if (automatic) return write(action);
          c3.review = { task, action };
        } else if (task === "loot" || task === "starter") {
          const items = (Array.isArray(result.items) ? result.items : []).filter((i3) => clean(i3?.name)).slice(0, 20);
          if (!items.length) return notice("No items found");
          c3.review = { task, items };
        } else if (task === "phone") {
          if (!clean(result.body)) throw Error("No reply returned.");
          await write({
            type: "text",
            id: thread,
            body: result.body,
            from: clean(result.from) || c3.state.threads.find((t3) => t3.id === thread)?.name
          });
          if (mounted(c3) && c3.state.prefs.speak) c3.speak(result.body);
        } else if (task === "thought" || task === "living") {
          if (!clean(result.body)) throw Error("No text returned.");
          const old = c3.state.cards.find(
            (x2) => x2.message === m3.id && x2.text === m3.content.slice(-700).trim()
          );
          await write({
            type: "snapshot",
            message: m3.id,
            text: m3.content.slice(-700),
            thought: task === "thought" ? result.body : old?.thought,
            ambient: task === "living" ? result.body : old?.ambient
          });
        } else if (task === "diary" || task === "arc") {
          c3.edit("note", {
            title: clean(result.title),
            body: clean(result.body, 6e3),
            kind: task === "arc" ? "Arc" : "Diary",
            range: range?.map((m4) => m4.id),
            folded: !!range,
            pinned: false
          });
        } else if (task === "vendor") {
          if (!clean(result.name) || !Array.isArray(result.wares) || !result.wares.some((w3) => clean(w3?.name)))
            throw Error("No shop details returned. Try again.");
          c3.review = {
            task,
            action: {
              type: "vendor",
              name: clean(result.name),
              wares: (Array.isArray(result.wares) ? result.wares : []).filter(
                (w3) => clean(w3?.name)
              )
            }
          };
        } else {
          const fields = {
            cast: ["name", "role", "place", "status", "lens", "bond"],
            place: ["name", "region", "area", "detail", "present", "key"],
            quest: ["name", "detail", "reward"]
          }[task];
          const value = Object.fromEntries(
            fields.filter((k3) => ["string", "number"].includes(typeof result[k3])).map((k3) => [k3, result[k3]])
          );
          if (task === "cast")
            value.stats = Array.isArray(result.stats) ? result.stats.filter((x2) => clean(x2?.name)) : [];
          c3.edit(task, value);
        }
      });
    }
    Object.assign(c3, {
      go,
      changed,
      notice,
      showError,
      ai,
      ctx,
      edit(kind, value = {}) {
        if (c3.busy && kind === "settings") return;
        c3.form = { kind, value };
        c3.notice = "";
        c3.error = "";
        changed();
      },
      commit(action, after) {
        return run("Saving\u2026", () => write(action, after));
      },
      stage(t3) {
        try {
          stage(t3);
        } catch (e3) {
          showError(e3);
        }
      },
      image(prompt) {
        return run("Illustrating\u2026", async () => {
          const r3 = await rpc(c3, "image", { prompt });
          if (mounted(c3))
            await write({ type: "art", url: r3.url, name: prompt });
        });
      },
      speak(text) {
        try {
          if (!ctx.tts) throw Error("Speech output unavailable.");
          Promise.resolve(ctx.tts.speak({ text })).catch(showError);
        } catch (e3) {
          showError(e3);
        }
      },
      dictate(done) {
        try {
          if (recording) {
            recording.stop().catch(showError);
            return;
          }
          if (!ctx.stt) throw Error("Speech input unavailable.");
          const thread = c3.thread, rec = recording = ctx.stt.start({ continuous: false });
          c3.listening = true;
          changed();
          rec.ready.catch(showError);
          rec.result.then((r3) => {
            if (mounted(c3) && recording === rec && c3.thread === thread && c3.route === "Phone")
              done(r3.text);
          }).catch((e3) => {
            if (e3.name !== "AbortError") showError(e3);
          }).finally(() => {
            if (recording === rec) {
              recording = null;
              c3.listening = false;
              changed();
            }
          });
        } catch (e3) {
          showError(e3);
        }
      },
      reload: open
    });
    return c3;
  }
  function readTurns(c3) {
    c3.turns = messages(ctx);
    c3.latest = c3.turns.slice().reverse().find((t3) => t3.role === "assistant");
  }
  async function open() {
    if (dead) return;
    recording?.cancel();
    recording = null;
    const active = ctx.state.get("chat.active") || {};
    for (const request of pending.values())
      request.finish({ error: "Chat changed" });
    const c3 = session = create(active);
    changed();
    if (!c3.chat) return;
    try {
      const data = await rpc(c3, "open", { characterId: c3.character });
      if (!mounted(c3)) return;
      c3.card = data.card || {};
      c3.state = data.state;
      c3.undo = data.undo;
      c3.error = data.warning;
      readTurns(c3);
      c3.seen = stamp(c3.latest);
      try {
        c3.profiles = (await ctx.connections.list()).map((x2) => ({
          id: x2.id,
          name: x2.name || x2.model
        }));
      } catch {
        c3.profiles = [];
      }
      if (mounted(c3)) changed();
    } catch (e3) {
      c3.showError(e3);
    }
  }
  function sync(event, p3 = {}) {
    const c3 = session;
    if (!c3?.state || p3?.chatId && p3.chatId !== c3.chat) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!mounted(c3)) return;
      readTurns(c3);
      const key = stamp(c3.latest);
      if (key && key !== c3.seen && c3.state.prefs.auto && event !== "MESSAGE_DELETED" && !c3.form && !c3.review && !c3.busy && c3.latest.content.trim() && c3.turns.at(-1) === c3.latest && c3.seen !== void 0) {
        c3.seen = key;
        c3.ai("scene", c3.latest, true);
      } else c3.seen = key;
      changed();
    }, 700);
  }
  cleanups.push(
    ctx.state.subscribe("chat.active", (a3) => {
      if (!session || session.chat !== a3?.chatId || session.character !== a3?.characterId)
        open();
    })
  );
  for (const k3 of [
    "MESSAGE_SENT",
    "MESSAGE_EDITED",
    "MESSAGE_SWIPED",
    "MESSAGE_DELETED",
    "GENERATION_ENDED",
    "CHARACTER_MESSAGE_RENDERED"
  ])
    cleanups.push(ctx.events.on(k3, (p3) => sync(k3, p3)));
  open();
  return {
    get current() {
      return session;
    },
    watch(fn) {
      sinks.add(fn);
      fn();
      return () => sinks.delete(fn);
    },
    close() {
      dead = true;
      clearTimeout(timer);
      clearTimeout(toast);
      recording?.cancel();
      for (const stop of cleanups) stop?.();
      for (const job of pending.values())
        job.finish({ error: "Extension closed" });
      sinks.clear();
    }
  };
}

// node_modules/chess.js/dist/esm/chess.js
function rootNode(comment) {
  return comment !== null ? { comment, variations: [] } : { variations: [] };
}
function node(move, suffix, nag, comment, variations) {
  const node2 = { move, variations };
  if (suffix) {
    node2.suffix = suffix;
  }
  if (nag) {
    node2.nag = nag;
  }
  if (comment !== null) {
    node2.comment = comment;
  }
  return node2;
}
function lineToTree(...nodes) {
  const [root, ...rest] = nodes;
  let parent = root;
  for (const child of rest) {
    if (child !== null) {
      parent.variations = [child, ...child.variations];
      child.variations = [];
      parent = child;
    }
  }
  return root;
}
function pgn(headers, game) {
  if (game.marker && game.marker.comment) {
    let node2 = game.root;
    while (true) {
      const next = node2.variations[0];
      if (!next) {
        node2.comment = game.marker.comment;
        break;
      }
      node2 = next;
    }
  }
  return {
    headers,
    root: game.root,
    result: (game.marker && game.marker.result) ?? void 0
  };
}
function peg$subclass(child, parent) {
  function C3() {
    this.constructor = child;
  }
  C3.prototype = parent.prototype;
  child.prototype = new C3();
}
function peg$SyntaxError(message, expected, found, location) {
  var self = Error.call(this, message);
  if (Object.setPrototypeOf) {
    Object.setPrototypeOf(self, peg$SyntaxError.prototype);
  }
  self.expected = expected;
  self.found = found;
  self.location = location;
  self.name = "SyntaxError";
  return self;
}
peg$subclass(peg$SyntaxError, Error);
function peg$padEnd(str, targetLength, padString) {
  padString = padString || " ";
  if (str.length > targetLength) {
    return str;
  }
  targetLength -= str.length;
  padString += padString.repeat(targetLength);
  return str + padString.slice(0, targetLength);
}
peg$SyntaxError.prototype.format = function(sources) {
  var str = "Error: " + this.message;
  if (this.location) {
    var src = null;
    var k3;
    for (k3 = 0; k3 < sources.length; k3++) {
      if (sources[k3].source === this.location.source) {
        src = sources[k3].text.split(/\r\n|\n|\r/g);
        break;
      }
    }
    var s3 = this.location.start;
    var offset_s = this.location.source && typeof this.location.source.offset === "function" ? this.location.source.offset(s3) : s3;
    var loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;
    if (src) {
      var e3 = this.location.end;
      var filler = peg$padEnd("", offset_s.line.toString().length, " ");
      var line = src[s3.line - 1];
      var last = s3.line === e3.line ? e3.column : line.length + 1;
      var hatLen = last - s3.column || 1;
      str += "\n --> " + loc + "\n" + filler + " |\n" + offset_s.line + " | " + line + "\n" + filler + " | " + peg$padEnd("", s3.column - 1, " ") + peg$padEnd("", hatLen, "^");
    } else {
      str += "\n at " + loc;
    }
  }
  return str;
};
peg$SyntaxError.buildMessage = function(expected, found) {
  var DESCRIBE_EXPECTATION_FNS = {
    literal: function(expectation) {
      return '"' + literalEscape(expectation.text) + '"';
    },
    class: function(expectation) {
      var escapedParts = expectation.parts.map(function(part) {
        return Array.isArray(part) ? classEscape(part[0]) + "-" + classEscape(part[1]) : classEscape(part);
      });
      return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]";
    },
    any: function() {
      return "any character";
    },
    end: function() {
      return "end of input";
    },
    other: function(expectation) {
      return expectation.description;
    }
  };
  function hex(ch) {
    return ch.charCodeAt(0).toString(16).toUpperCase();
  }
  function literalEscape(s3) {
    return s3.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
      return "\\x0" + hex(ch);
    }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
      return "\\x" + hex(ch);
    });
  }
  function classEscape(s3) {
    return s3.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
      return "\\x0" + hex(ch);
    }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
      return "\\x" + hex(ch);
    });
  }
  function describeExpectation(expectation) {
    return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
  }
  function describeExpected(expected2) {
    var descriptions = expected2.map(describeExpectation);
    var i3, j3;
    descriptions.sort();
    if (descriptions.length > 0) {
      for (i3 = 1, j3 = 1; i3 < descriptions.length; i3++) {
        if (descriptions[i3 - 1] !== descriptions[i3]) {
          descriptions[j3] = descriptions[i3];
          j3++;
        }
      }
      descriptions.length = j3;
    }
    switch (descriptions.length) {
      case 1:
        return descriptions[0];
      case 2:
        return descriptions[0] + " or " + descriptions[1];
      default:
        return descriptions.slice(0, -1).join(", ") + ", or " + descriptions[descriptions.length - 1];
    }
  }
  function describeFound(found2) {
    return found2 ? '"' + literalEscape(found2) + '"' : "end of input";
  }
  return "Expected " + describeExpected(expected) + " but " + describeFound(found) + " found.";
};
function peg$parse(input, options) {
  options = options !== void 0 ? options : {};
  var peg$FAILED = {};
  var peg$source = options.grammarSource;
  var peg$startRuleFunctions = { pgn: peg$parsepgn };
  var peg$startRuleFunction = peg$parsepgn;
  var peg$c0 = "[";
  var peg$c1 = '"';
  var peg$c2 = "]";
  var peg$c3 = ".";
  var peg$c4 = "O-O-O";
  var peg$c5 = "O-O";
  var peg$c6 = "0-0-0";
  var peg$c7 = "0-0";
  var peg$c8 = "$";
  var peg$c9 = "{";
  var peg$c10 = "}";
  var peg$c11 = ";";
  var peg$c12 = "(";
  var peg$c13 = ")";
  var peg$c14 = "1-0";
  var peg$c15 = "0-1";
  var peg$c16 = "1/2-1/2";
  var peg$c17 = "*";
  var peg$r0 = /^[a-zA-Z]/;
  var peg$r1 = /^[^"]/;
  var peg$r2 = /^[0-9]/;
  var peg$r3 = /^[.]/;
  var peg$r4 = /^[a-zA-Z1-8\-=]/;
  var peg$r5 = /^[+#]/;
  var peg$r6 = /^[!?]/;
  var peg$r7 = /^[^}]/;
  var peg$r8 = /^[^\r\n]/;
  var peg$r9 = /^[ \t\r\n]/;
  var peg$e0 = peg$otherExpectation("tag pair");
  var peg$e1 = peg$literalExpectation("[", false);
  var peg$e2 = peg$literalExpectation('"', false);
  var peg$e3 = peg$literalExpectation("]", false);
  var peg$e4 = peg$otherExpectation("tag name");
  var peg$e5 = peg$classExpectation([["a", "z"], ["A", "Z"]], false, false);
  var peg$e6 = peg$otherExpectation("tag value");
  var peg$e7 = peg$classExpectation(['"'], true, false);
  var peg$e8 = peg$otherExpectation("move number");
  var peg$e9 = peg$classExpectation([["0", "9"]], false, false);
  var peg$e10 = peg$literalExpectation(".", false);
  var peg$e11 = peg$classExpectation(["."], false, false);
  var peg$e12 = peg$otherExpectation("standard algebraic notation");
  var peg$e13 = peg$literalExpectation("O-O-O", false);
  var peg$e14 = peg$literalExpectation("O-O", false);
  var peg$e15 = peg$literalExpectation("0-0-0", false);
  var peg$e16 = peg$literalExpectation("0-0", false);
  var peg$e17 = peg$classExpectation([["a", "z"], ["A", "Z"], ["1", "8"], "-", "="], false, false);
  var peg$e18 = peg$classExpectation(["+", "#"], false, false);
  var peg$e19 = peg$otherExpectation("suffix annotation");
  var peg$e20 = peg$classExpectation(["!", "?"], false, false);
  var peg$e21 = peg$otherExpectation("NAG");
  var peg$e22 = peg$literalExpectation("$", false);
  var peg$e23 = peg$otherExpectation("brace comment");
  var peg$e24 = peg$literalExpectation("{", false);
  var peg$e25 = peg$classExpectation(["}"], true, false);
  var peg$e26 = peg$literalExpectation("}", false);
  var peg$e27 = peg$otherExpectation("rest of line comment");
  var peg$e28 = peg$literalExpectation(";", false);
  var peg$e29 = peg$classExpectation(["\r", "\n"], true, false);
  var peg$e30 = peg$otherExpectation("variation");
  var peg$e31 = peg$literalExpectation("(", false);
  var peg$e32 = peg$literalExpectation(")", false);
  var peg$e33 = peg$otherExpectation("game termination marker");
  var peg$e34 = peg$literalExpectation("1-0", false);
  var peg$e35 = peg$literalExpectation("0-1", false);
  var peg$e36 = peg$literalExpectation("1/2-1/2", false);
  var peg$e37 = peg$literalExpectation("*", false);
  var peg$e38 = peg$otherExpectation("whitespace");
  var peg$e39 = peg$classExpectation([" ", "	", "\r", "\n"], false, false);
  var peg$f0 = function(headers, game) {
    return pgn(headers, game);
  };
  var peg$f1 = function(tagPairs) {
    return Object.fromEntries(tagPairs);
  };
  var peg$f2 = function(tagName, tagValue) {
    return [tagName, tagValue];
  };
  var peg$f3 = function(root, marker) {
    return { root, marker };
  };
  var peg$f4 = function(comment, moves) {
    return lineToTree(rootNode(comment), ...moves.flat());
  };
  var peg$f5 = function(san, suffix, nag, comment, variations) {
    return node(san, suffix, nag, comment, variations);
  };
  var peg$f6 = function(nag) {
    return nag;
  };
  var peg$f7 = function(comment) {
    return comment.replace(/[\r\n]+/g, " ");
  };
  var peg$f8 = function(comment) {
    return comment.trim();
  };
  var peg$f9 = function(line) {
    return line;
  };
  var peg$f10 = function(result, comment) {
    return { result, comment };
  };
  var peg$currPos = options.peg$currPos | 0;
  var peg$posDetailsCache = [{ line: 1, column: 1 }];
  var peg$maxFailPos = peg$currPos;
  var peg$maxFailExpected = options.peg$maxFailExpected || [];
  var peg$silentFails = options.peg$silentFails | 0;
  var peg$result;
  if (options.startRule) {
    if (!(options.startRule in peg$startRuleFunctions)) {
      throw new Error(`Can't start parsing from rule "` + options.startRule + '".');
    }
    peg$startRuleFunction = peg$startRuleFunctions[options.startRule];
  }
  function peg$literalExpectation(text, ignoreCase) {
    return { type: "literal", text, ignoreCase };
  }
  function peg$classExpectation(parts, inverted, ignoreCase) {
    return { type: "class", parts, inverted, ignoreCase };
  }
  function peg$endExpectation() {
    return { type: "end" };
  }
  function peg$otherExpectation(description) {
    return { type: "other", description };
  }
  function peg$computePosDetails(pos) {
    var details = peg$posDetailsCache[pos];
    var p3;
    if (details) {
      return details;
    } else {
      if (pos >= peg$posDetailsCache.length) {
        p3 = peg$posDetailsCache.length - 1;
      } else {
        p3 = pos;
        while (!peg$posDetailsCache[--p3]) {
        }
      }
      details = peg$posDetailsCache[p3];
      details = {
        line: details.line,
        column: details.column
      };
      while (p3 < pos) {
        if (input.charCodeAt(p3) === 10) {
          details.line++;
          details.column = 1;
        } else {
          details.column++;
        }
        p3++;
      }
      peg$posDetailsCache[pos] = details;
      return details;
    }
  }
  function peg$computeLocation(startPos, endPos, offset) {
    var startPosDetails = peg$computePosDetails(startPos);
    var endPosDetails = peg$computePosDetails(endPos);
    var res = {
      source: peg$source,
      start: {
        offset: startPos,
        line: startPosDetails.line,
        column: startPosDetails.column
      },
      end: {
        offset: endPos,
        line: endPosDetails.line,
        column: endPosDetails.column
      }
    };
    return res;
  }
  function peg$fail(expected) {
    if (peg$currPos < peg$maxFailPos) {
      return;
    }
    if (peg$currPos > peg$maxFailPos) {
      peg$maxFailPos = peg$currPos;
      peg$maxFailExpected = [];
    }
    peg$maxFailExpected.push(expected);
  }
  function peg$buildStructuredError(expected, found, location) {
    return new peg$SyntaxError(
      peg$SyntaxError.buildMessage(expected, found),
      expected,
      found,
      location
    );
  }
  function peg$parsepgn() {
    var s0, s1, s22;
    s0 = peg$currPos;
    s1 = peg$parsetagPairSection();
    s22 = peg$parsemoveTextSection();
    s0 = peg$f0(s1, s22);
    return s0;
  }
  function peg$parsetagPairSection() {
    var s0, s1, s22;
    s0 = peg$currPos;
    s1 = [];
    s22 = peg$parsetagPair();
    while (s22 !== peg$FAILED) {
      s1.push(s22);
      s22 = peg$parsetagPair();
    }
    s22 = peg$parse_();
    s0 = peg$f1(s1);
    return s0;
  }
  function peg$parsetagPair() {
    var s0, s22, s4, s6, s7, s8, s10;
    peg$silentFails++;
    s0 = peg$currPos;
    peg$parse_();
    if (input.charCodeAt(peg$currPos) === 91) {
      s22 = peg$c0;
      peg$currPos++;
    } else {
      s22 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e1);
      }
    }
    if (s22 !== peg$FAILED) {
      peg$parse_();
      s4 = peg$parsetagName();
      if (s4 !== peg$FAILED) {
        peg$parse_();
        if (input.charCodeAt(peg$currPos) === 34) {
          s6 = peg$c1;
          peg$currPos++;
        } else {
          s6 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e2);
          }
        }
        if (s6 !== peg$FAILED) {
          s7 = peg$parsetagValue();
          if (input.charCodeAt(peg$currPos) === 34) {
            s8 = peg$c1;
            peg$currPos++;
          } else {
            s8 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e2);
            }
          }
          if (s8 !== peg$FAILED) {
            peg$parse_();
            if (input.charCodeAt(peg$currPos) === 93) {
              s10 = peg$c2;
              peg$currPos++;
            } else {
              s10 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e3);
              }
            }
            if (s10 !== peg$FAILED) {
              s0 = peg$f2(s4, s7);
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    peg$silentFails--;
    if (s0 === peg$FAILED) {
      if (peg$silentFails === 0) {
        peg$fail(peg$e0);
      }
    }
    return s0;
  }
  function peg$parsetagName() {
    var s0, s1, s22;
    peg$silentFails++;
    s0 = peg$currPos;
    s1 = [];
    s22 = input.charAt(peg$currPos);
    if (peg$r0.test(s22)) {
      peg$currPos++;
    } else {
      s22 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e5);
      }
    }
    if (s22 !== peg$FAILED) {
      while (s22 !== peg$FAILED) {
        s1.push(s22);
        s22 = input.charAt(peg$currPos);
        if (peg$r0.test(s22)) {
          peg$currPos++;
        } else {
          s22 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e5);
          }
        }
      }
    } else {
      s1 = peg$FAILED;
    }
    if (s1 !== peg$FAILED) {
      s0 = input.substring(s0, peg$currPos);
    } else {
      s0 = s1;
    }
    peg$silentFails--;
    if (s0 === peg$FAILED) {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e4);
      }
    }
    return s0;
  }
  function peg$parsetagValue() {
    var s0, s1, s22;
    peg$silentFails++;
    s0 = peg$currPos;
    s1 = [];
    s22 = input.charAt(peg$currPos);
    if (peg$r1.test(s22)) {
      peg$currPos++;
    } else {
      s22 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e7);
      }
    }
    while (s22 !== peg$FAILED) {
      s1.push(s22);
      s22 = input.charAt(peg$currPos);
      if (peg$r1.test(s22)) {
        peg$currPos++;
      } else {
        s22 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e7);
        }
      }
    }
    s0 = input.substring(s0, peg$currPos);
    peg$silentFails--;
    s1 = peg$FAILED;
    if (peg$silentFails === 0) {
      peg$fail(peg$e6);
    }
    return s0;
  }
  function peg$parsemoveTextSection() {
    var s0, s1, s3;
    s0 = peg$currPos;
    s1 = peg$parseline();
    peg$parse_();
    s3 = peg$parsegameTerminationMarker();
    if (s3 === peg$FAILED) {
      s3 = null;
    }
    peg$parse_();
    s0 = peg$f3(s1, s3);
    return s0;
  }
  function peg$parseline() {
    var s0, s1, s22, s3;
    s0 = peg$currPos;
    s1 = peg$parsecomment();
    if (s1 === peg$FAILED) {
      s1 = null;
    }
    s22 = [];
    s3 = peg$parsemove();
    while (s3 !== peg$FAILED) {
      s22.push(s3);
      s3 = peg$parsemove();
    }
    s0 = peg$f4(s1, s22);
    return s0;
  }
  function peg$parsemove() {
    var s0, s4, s5, s6, s7, s8, s9, s10;
    s0 = peg$currPos;
    peg$parse_();
    peg$parsemoveNumber();
    peg$parse_();
    s4 = peg$parsesan();
    if (s4 !== peg$FAILED) {
      s5 = peg$parsesuffixAnnotation();
      if (s5 === peg$FAILED) {
        s5 = null;
      }
      s6 = [];
      s7 = peg$parsenag();
      while (s7 !== peg$FAILED) {
        s6.push(s7);
        s7 = peg$parsenag();
      }
      s7 = peg$parse_();
      s8 = peg$parsecomment();
      if (s8 === peg$FAILED) {
        s8 = null;
      }
      s9 = [];
      s10 = peg$parsevariation();
      while (s10 !== peg$FAILED) {
        s9.push(s10);
        s10 = peg$parsevariation();
      }
      s0 = peg$f5(s4, s5, s6, s8, s9);
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    return s0;
  }
  function peg$parsemoveNumber() {
    var s0, s1, s22, s3, s4, s5;
    peg$silentFails++;
    s0 = peg$currPos;
    s1 = [];
    s22 = input.charAt(peg$currPos);
    if (peg$r2.test(s22)) {
      peg$currPos++;
    } else {
      s22 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e9);
      }
    }
    while (s22 !== peg$FAILED) {
      s1.push(s22);
      s22 = input.charAt(peg$currPos);
      if (peg$r2.test(s22)) {
        peg$currPos++;
      } else {
        s22 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e9);
        }
      }
    }
    if (input.charCodeAt(peg$currPos) === 46) {
      s22 = peg$c3;
      peg$currPos++;
    } else {
      s22 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e10);
      }
    }
    if (s22 !== peg$FAILED) {
      s3 = peg$parse_();
      s4 = [];
      s5 = input.charAt(peg$currPos);
      if (peg$r3.test(s5)) {
        peg$currPos++;
      } else {
        s5 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e11);
        }
      }
      while (s5 !== peg$FAILED) {
        s4.push(s5);
        s5 = input.charAt(peg$currPos);
        if (peg$r3.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e11);
          }
        }
      }
      s1 = [s1, s22, s3, s4];
      s0 = s1;
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    peg$silentFails--;
    if (s0 === peg$FAILED) {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e8);
      }
    }
    return s0;
  }
  function peg$parsesan() {
    var s0, s1, s22, s3, s4, s5;
    peg$silentFails++;
    s0 = peg$currPos;
    s1 = peg$currPos;
    if (input.substr(peg$currPos, 5) === peg$c4) {
      s22 = peg$c4;
      peg$currPos += 5;
    } else {
      s22 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e13);
      }
    }
    if (s22 === peg$FAILED) {
      if (input.substr(peg$currPos, 3) === peg$c5) {
        s22 = peg$c5;
        peg$currPos += 3;
      } else {
        s22 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e14);
        }
      }
      if (s22 === peg$FAILED) {
        if (input.substr(peg$currPos, 5) === peg$c6) {
          s22 = peg$c6;
          peg$currPos += 5;
        } else {
          s22 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e15);
          }
        }
        if (s22 === peg$FAILED) {
          if (input.substr(peg$currPos, 3) === peg$c7) {
            s22 = peg$c7;
            peg$currPos += 3;
          } else {
            s22 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e16);
            }
          }
          if (s22 === peg$FAILED) {
            s22 = peg$currPos;
            s3 = input.charAt(peg$currPos);
            if (peg$r0.test(s3)) {
              peg$currPos++;
            } else {
              s3 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e5);
              }
            }
            if (s3 !== peg$FAILED) {
              s4 = [];
              s5 = input.charAt(peg$currPos);
              if (peg$r4.test(s5)) {
                peg$currPos++;
              } else {
                s5 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e17);
                }
              }
              if (s5 !== peg$FAILED) {
                while (s5 !== peg$FAILED) {
                  s4.push(s5);
                  s5 = input.charAt(peg$currPos);
                  if (peg$r4.test(s5)) {
                    peg$currPos++;
                  } else {
                    s5 = peg$FAILED;
                    if (peg$silentFails === 0) {
                      peg$fail(peg$e17);
                    }
                  }
                }
              } else {
                s4 = peg$FAILED;
              }
              if (s4 !== peg$FAILED) {
                s3 = [s3, s4];
                s22 = s3;
              } else {
                peg$currPos = s22;
                s22 = peg$FAILED;
              }
            } else {
              peg$currPos = s22;
              s22 = peg$FAILED;
            }
          }
        }
      }
    }
    if (s22 !== peg$FAILED) {
      s3 = input.charAt(peg$currPos);
      if (peg$r5.test(s3)) {
        peg$currPos++;
      } else {
        s3 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e18);
        }
      }
      if (s3 === peg$FAILED) {
        s3 = null;
      }
      s22 = [s22, s3];
      s1 = s22;
    } else {
      peg$currPos = s1;
      s1 = peg$FAILED;
    }
    if (s1 !== peg$FAILED) {
      s0 = input.substring(s0, peg$currPos);
    } else {
      s0 = s1;
    }
    peg$silentFails--;
    if (s0 === peg$FAILED) {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e12);
      }
    }
    return s0;
  }
  function peg$parsesuffixAnnotation() {
    var s0, s1, s22;
    peg$silentFails++;
    s0 = peg$currPos;
    s1 = [];
    s22 = input.charAt(peg$currPos);
    if (peg$r6.test(s22)) {
      peg$currPos++;
    } else {
      s22 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e20);
      }
    }
    while (s22 !== peg$FAILED) {
      s1.push(s22);
      if (s1.length >= 2) {
        s22 = peg$FAILED;
      } else {
        s22 = input.charAt(peg$currPos);
        if (peg$r6.test(s22)) {
          peg$currPos++;
        } else {
          s22 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e20);
          }
        }
      }
    }
    if (s1.length < 1) {
      peg$currPos = s0;
      s0 = peg$FAILED;
    } else {
      s0 = s1;
    }
    peg$silentFails--;
    if (s0 === peg$FAILED) {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e19);
      }
    }
    return s0;
  }
  function peg$parsenag() {
    var s0, s22, s3, s4, s5;
    peg$silentFails++;
    s0 = peg$currPos;
    peg$parse_();
    if (input.charCodeAt(peg$currPos) === 36) {
      s22 = peg$c8;
      peg$currPos++;
    } else {
      s22 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e22);
      }
    }
    if (s22 !== peg$FAILED) {
      s3 = peg$currPos;
      s4 = [];
      s5 = input.charAt(peg$currPos);
      if (peg$r2.test(s5)) {
        peg$currPos++;
      } else {
        s5 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e9);
        }
      }
      if (s5 !== peg$FAILED) {
        while (s5 !== peg$FAILED) {
          s4.push(s5);
          s5 = input.charAt(peg$currPos);
          if (peg$r2.test(s5)) {
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e9);
            }
          }
        }
      } else {
        s4 = peg$FAILED;
      }
      if (s4 !== peg$FAILED) {
        s3 = input.substring(s3, peg$currPos);
      } else {
        s3 = s4;
      }
      if (s3 !== peg$FAILED) {
        s0 = peg$f6(s3);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    peg$silentFails--;
    if (s0 === peg$FAILED) {
      if (peg$silentFails === 0) {
        peg$fail(peg$e21);
      }
    }
    return s0;
  }
  function peg$parsecomment() {
    var s0;
    s0 = peg$parsebraceComment();
    if (s0 === peg$FAILED) {
      s0 = peg$parserestOfLineComment();
    }
    return s0;
  }
  function peg$parsebraceComment() {
    var s0, s1, s22, s3, s4;
    peg$silentFails++;
    s0 = peg$currPos;
    if (input.charCodeAt(peg$currPos) === 123) {
      s1 = peg$c9;
      peg$currPos++;
    } else {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e24);
      }
    }
    if (s1 !== peg$FAILED) {
      s22 = peg$currPos;
      s3 = [];
      s4 = input.charAt(peg$currPos);
      if (peg$r7.test(s4)) {
        peg$currPos++;
      } else {
        s4 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e25);
        }
      }
      while (s4 !== peg$FAILED) {
        s3.push(s4);
        s4 = input.charAt(peg$currPos);
        if (peg$r7.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e25);
          }
        }
      }
      s22 = input.substring(s22, peg$currPos);
      if (input.charCodeAt(peg$currPos) === 125) {
        s3 = peg$c10;
        peg$currPos++;
      } else {
        s3 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e26);
        }
      }
      if (s3 !== peg$FAILED) {
        s0 = peg$f7(s22);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    peg$silentFails--;
    if (s0 === peg$FAILED) {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e23);
      }
    }
    return s0;
  }
  function peg$parserestOfLineComment() {
    var s0, s1, s22, s3, s4;
    peg$silentFails++;
    s0 = peg$currPos;
    if (input.charCodeAt(peg$currPos) === 59) {
      s1 = peg$c11;
      peg$currPos++;
    } else {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e28);
      }
    }
    if (s1 !== peg$FAILED) {
      s22 = peg$currPos;
      s3 = [];
      s4 = input.charAt(peg$currPos);
      if (peg$r8.test(s4)) {
        peg$currPos++;
      } else {
        s4 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e29);
        }
      }
      while (s4 !== peg$FAILED) {
        s3.push(s4);
        s4 = input.charAt(peg$currPos);
        if (peg$r8.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e29);
          }
        }
      }
      s22 = input.substring(s22, peg$currPos);
      s0 = peg$f8(s22);
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    peg$silentFails--;
    if (s0 === peg$FAILED) {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e27);
      }
    }
    return s0;
  }
  function peg$parsevariation() {
    var s0, s22, s3, s5;
    peg$silentFails++;
    s0 = peg$currPos;
    peg$parse_();
    if (input.charCodeAt(peg$currPos) === 40) {
      s22 = peg$c12;
      peg$currPos++;
    } else {
      s22 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e31);
      }
    }
    if (s22 !== peg$FAILED) {
      s3 = peg$parseline();
      if (s3 !== peg$FAILED) {
        peg$parse_();
        if (input.charCodeAt(peg$currPos) === 41) {
          s5 = peg$c13;
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e32);
          }
        }
        if (s5 !== peg$FAILED) {
          s0 = peg$f9(s3);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    peg$silentFails--;
    if (s0 === peg$FAILED) {
      if (peg$silentFails === 0) {
        peg$fail(peg$e30);
      }
    }
    return s0;
  }
  function peg$parsegameTerminationMarker() {
    var s0, s1, s3;
    peg$silentFails++;
    s0 = peg$currPos;
    if (input.substr(peg$currPos, 3) === peg$c14) {
      s1 = peg$c14;
      peg$currPos += 3;
    } else {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e34);
      }
    }
    if (s1 === peg$FAILED) {
      if (input.substr(peg$currPos, 3) === peg$c15) {
        s1 = peg$c15;
        peg$currPos += 3;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e35);
        }
      }
      if (s1 === peg$FAILED) {
        if (input.substr(peg$currPos, 7) === peg$c16) {
          s1 = peg$c16;
          peg$currPos += 7;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e36);
          }
        }
        if (s1 === peg$FAILED) {
          if (input.charCodeAt(peg$currPos) === 42) {
            s1 = peg$c17;
            peg$currPos++;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e37);
            }
          }
        }
      }
    }
    if (s1 !== peg$FAILED) {
      peg$parse_();
      s3 = peg$parsecomment();
      if (s3 === peg$FAILED) {
        s3 = null;
      }
      s0 = peg$f10(s1, s3);
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    peg$silentFails--;
    if (s0 === peg$FAILED) {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e33);
      }
    }
    return s0;
  }
  function peg$parse_() {
    var s0, s1;
    peg$silentFails++;
    s0 = [];
    s1 = input.charAt(peg$currPos);
    if (peg$r9.test(s1)) {
      peg$currPos++;
    } else {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e39);
      }
    }
    while (s1 !== peg$FAILED) {
      s0.push(s1);
      s1 = input.charAt(peg$currPos);
      if (peg$r9.test(s1)) {
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e39);
        }
      }
    }
    peg$silentFails--;
    s1 = peg$FAILED;
    if (peg$silentFails === 0) {
      peg$fail(peg$e38);
    }
    return s0;
  }
  peg$result = peg$startRuleFunction();
  if (options.peg$library) {
    return (
      /** @type {any} */
      {
        peg$result,
        peg$currPos,
        peg$FAILED,
        peg$maxFailExpected,
        peg$maxFailPos
      }
    );
  }
  if (peg$result !== peg$FAILED && peg$currPos === input.length) {
    return peg$result;
  } else {
    if (peg$result !== peg$FAILED && peg$currPos < input.length) {
      peg$fail(peg$endExpectation());
    }
    throw peg$buildStructuredError(
      peg$maxFailExpected,
      peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null,
      peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)
    );
  }
}
/**
 * @license
 * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice,
 *    this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the documentation
 *    and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 * POSSIBILITY OF SUCH DAMAGE.
 */
var MASK64 = 0xffffffffffffffffn;
function rotl(x2, k3) {
  return (x2 << k3 | x2 >> 64n - k3) & 0xffffffffffffffffn;
}
function wrappingMul(x2, y2) {
  return x2 * y2 & MASK64;
}
function xoroshiro128(state) {
  return function() {
    let s0 = BigInt(state & MASK64);
    let s1 = BigInt(state >> 64n & MASK64);
    const result = wrappingMul(rotl(wrappingMul(s0, 5n), 7n), 9n);
    s1 ^= s0;
    s0 = (rotl(s0, 24n) ^ s1 ^ s1 << 16n) & MASK64;
    s1 = rotl(s1, 37n);
    state = s1 << 64n | s0;
    return result;
  };
}
var rand = xoroshiro128(0xa187eb39cdcaed8f31c4b365b102e01en);
var PIECE_KEYS = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => rand())));
var EP_KEYS = Array.from({ length: 8 }, () => rand());
var CASTLING_KEYS = Array.from({ length: 16 }, () => rand());
var SIDE_KEY = rand();
var WHITE = "w";
var BLACK = "b";
var PAWN = "p";
var KNIGHT = "n";
var BISHOP = "b";
var ROOK = "r";
var QUEEN = "q";
var KING = "k";
var DEFAULT_POSITION = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
var Move = class {
  color;
  from;
  to;
  piece;
  captured;
  promotion;
  /**
   * @deprecated This field is deprecated and will be removed in version 2.0.0.
   * Please use move descriptor functions instead: `isCapture`, `isPromotion`,
   * `isEnPassant`, `isKingsideCastle`, `isQueensideCastle`, `isCastle`, and
   * `isBigPawn`
   */
  flags;
  san;
  lan;
  before;
  after;
  constructor(chess, internal) {
    const { color, piece, from, to, flags, captured, promotion } = internal;
    const fromAlgebraic = algebraic(from);
    const toAlgebraic = algebraic(to);
    this.color = color;
    this.piece = piece;
    this.from = fromAlgebraic;
    this.to = toAlgebraic;
    this.san = chess["_moveToSan"](internal, chess["_moves"]({ legal: true }));
    this.lan = fromAlgebraic + toAlgebraic;
    this.before = chess.fen();
    chess["_makeMove"](internal);
    this.after = chess.fen();
    chess["_undoMove"]();
    this.flags = "";
    for (const flag in BITS) {
      if (BITS[flag] & flags) {
        this.flags += FLAGS[flag];
      }
    }
    if (captured) {
      this.captured = captured;
    }
    if (promotion) {
      this.promotion = promotion;
      this.lan += promotion;
    }
  }
  isCapture() {
    return this.flags.indexOf(FLAGS["CAPTURE"]) > -1;
  }
  isPromotion() {
    return this.flags.indexOf(FLAGS["PROMOTION"]) > -1;
  }
  isEnPassant() {
    return this.flags.indexOf(FLAGS["EP_CAPTURE"]) > -1;
  }
  isKingsideCastle() {
    return this.flags.indexOf(FLAGS["KSIDE_CASTLE"]) > -1;
  }
  isQueensideCastle() {
    return this.flags.indexOf(FLAGS["QSIDE_CASTLE"]) > -1;
  }
  isBigPawn() {
    return this.flags.indexOf(FLAGS["BIG_PAWN"]) > -1;
  }
};
var EMPTY = -1;
var FLAGS = {
  NORMAL: "n",
  CAPTURE: "c",
  BIG_PAWN: "b",
  EP_CAPTURE: "e",
  PROMOTION: "p",
  KSIDE_CASTLE: "k",
  QSIDE_CASTLE: "q",
  NULL_MOVE: "-"
};
var BITS = {
  NORMAL: 1,
  CAPTURE: 2,
  BIG_PAWN: 4,
  EP_CAPTURE: 8,
  PROMOTION: 16,
  KSIDE_CASTLE: 32,
  QSIDE_CASTLE: 64,
  NULL_MOVE: 128
};
var SEVEN_TAG_ROSTER = {
  Event: "?",
  Site: "?",
  Date: "????.??.??",
  Round: "?",
  White: "?",
  Black: "?",
  Result: "*"
};
var SUPLEMENTAL_TAGS = {
  WhiteTitle: null,
  BlackTitle: null,
  WhiteElo: null,
  BlackElo: null,
  WhiteUSCF: null,
  BlackUSCF: null,
  WhiteNA: null,
  BlackNA: null,
  WhiteType: null,
  BlackType: null,
  EventDate: null,
  EventSponsor: null,
  Section: null,
  Stage: null,
  Board: null,
  Opening: null,
  Variation: null,
  SubVariation: null,
  ECO: null,
  NIC: null,
  Time: null,
  UTCTime: null,
  UTCDate: null,
  TimeControl: null,
  SetUp: null,
  FEN: null,
  Termination: null,
  Annotator: null,
  Mode: null,
  PlyCount: null
};
var HEADER_TEMPLATE = {
  ...SEVEN_TAG_ROSTER,
  ...SUPLEMENTAL_TAGS
};
var Ox88 = {
  a8: 0,
  b8: 1,
  c8: 2,
  d8: 3,
  e8: 4,
  f8: 5,
  g8: 6,
  h8: 7,
  a7: 16,
  b7: 17,
  c7: 18,
  d7: 19,
  e7: 20,
  f7: 21,
  g7: 22,
  h7: 23,
  a6: 32,
  b6: 33,
  c6: 34,
  d6: 35,
  e6: 36,
  f6: 37,
  g6: 38,
  h6: 39,
  a5: 48,
  b5: 49,
  c5: 50,
  d5: 51,
  e5: 52,
  f5: 53,
  g5: 54,
  h5: 55,
  a4: 64,
  b4: 65,
  c4: 66,
  d4: 67,
  e4: 68,
  f4: 69,
  g4: 70,
  h4: 71,
  a3: 80,
  b3: 81,
  c3: 82,
  d3: 83,
  e3: 84,
  f3: 85,
  g3: 86,
  h3: 87,
  a2: 96,
  b2: 97,
  c2: 98,
  d2: 99,
  e2: 100,
  f2: 101,
  g2: 102,
  h2: 103,
  a1: 112,
  b1: 113,
  c1: 114,
  d1: 115,
  e1: 116,
  f1: 117,
  g1: 118,
  h1: 119
};
var PAWN_OFFSETS = {
  b: [16, 32, 17, 15],
  w: [-16, -32, -17, -15]
};
var PIECE_OFFSETS = {
  n: [-18, -33, -31, -14, 18, 33, 31, 14],
  b: [-17, -15, 17, 15],
  r: [-16, 1, 16, -1],
  q: [-17, -16, -15, 1, 17, 16, 15, -1],
  k: [-17, -16, -15, 1, 17, 16, 15, -1]
};
var ATTACKS = [
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  24,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  2,
  24,
  2,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  2,
  53,
  56,
  53,
  2,
  0,
  0,
  0,
  0,
  0,
  0,
  24,
  24,
  24,
  24,
  24,
  24,
  56,
  0,
  56,
  24,
  24,
  24,
  24,
  24,
  24,
  0,
  0,
  0,
  0,
  0,
  0,
  2,
  53,
  56,
  53,
  2,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  2,
  24,
  2,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  24,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  0,
  20
];
var RAYS = [
  17,
  0,
  0,
  0,
  0,
  0,
  0,
  16,
  0,
  0,
  0,
  0,
  0,
  0,
  15,
  0,
  0,
  17,
  0,
  0,
  0,
  0,
  0,
  16,
  0,
  0,
  0,
  0,
  0,
  15,
  0,
  0,
  0,
  0,
  17,
  0,
  0,
  0,
  0,
  16,
  0,
  0,
  0,
  0,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  17,
  0,
  0,
  0,
  16,
  0,
  0,
  0,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  17,
  0,
  0,
  16,
  0,
  0,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  17,
  0,
  16,
  0,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  17,
  16,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  -16,
  -17,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  0,
  -16,
  0,
  -17,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  0,
  0,
  -16,
  0,
  0,
  -17,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  0,
  0,
  0,
  -16,
  0,
  0,
  0,
  -17,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  0,
  0,
  0,
  0,
  -16,
  0,
  0,
  0,
  0,
  -17,
  0,
  0,
  0,
  0,
  -15,
  0,
  0,
  0,
  0,
  0,
  -16,
  0,
  0,
  0,
  0,
  0,
  -17,
  0,
  0,
  -15,
  0,
  0,
  0,
  0,
  0,
  0,
  -16,
  0,
  0,
  0,
  0,
  0,
  0,
  -17
];
var PIECE_MASKS = { p: 1, n: 2, b: 4, r: 8, q: 16, k: 32 };
var SYMBOLS = "pnbrqkPNBRQK";
var PROMOTIONS = [KNIGHT, BISHOP, ROOK, QUEEN];
var RANK_1 = 7;
var RANK_2 = 6;
var RANK_7 = 1;
var RANK_8 = 0;
var SIDES = {
  [KING]: BITS.KSIDE_CASTLE,
  [QUEEN]: BITS.QSIDE_CASTLE
};
var ROOKS = {
  w: [
    { square: Ox88.a1, flag: BITS.QSIDE_CASTLE },
    { square: Ox88.h1, flag: BITS.KSIDE_CASTLE }
  ],
  b: [
    { square: Ox88.a8, flag: BITS.QSIDE_CASTLE },
    { square: Ox88.h8, flag: BITS.KSIDE_CASTLE }
  ]
};
var SECOND_RANK = { b: RANK_7, w: RANK_2 };
var SAN_NULLMOVE = "--";
function rank(square) {
  return square >> 4;
}
function file(square) {
  return square & 15;
}
function isDigit(c3) {
  return "0123456789".indexOf(c3) !== -1;
}
function algebraic(square) {
  const f4 = file(square);
  const r3 = rank(square);
  return "abcdefgh".substring(f4, f4 + 1) + "87654321".substring(r3, r3 + 1);
}
function swapColor(color) {
  return color === WHITE ? BLACK : WHITE;
}
function validateFen(fen) {
  const tokens = fen.split(/\s+/);
  if (tokens.length !== 6) {
    return {
      ok: false,
      error: "Invalid FEN: must contain six space-delimited fields"
    };
  }
  const moveNumber = parseInt(tokens[5], 10);
  if (isNaN(moveNumber) || moveNumber <= 0) {
    return {
      ok: false,
      error: "Invalid FEN: move number must be a positive integer"
    };
  }
  const halfMoves = parseInt(tokens[4], 10);
  if (isNaN(halfMoves) || halfMoves < 0) {
    return {
      ok: false,
      error: "Invalid FEN: half move counter number must be a non-negative integer"
    };
  }
  if (!/^(-|[abcdefgh][36])$/.test(tokens[3])) {
    return { ok: false, error: "Invalid FEN: en-passant square is invalid" };
  }
  if (/[^kKqQ-]/.test(tokens[2])) {
    return { ok: false, error: "Invalid FEN: castling availability is invalid" };
  }
  if (!/^(w|b)$/.test(tokens[1])) {
    return { ok: false, error: "Invalid FEN: side-to-move is invalid" };
  }
  const rows = tokens[0].split("/");
  if (rows.length !== 8) {
    return {
      ok: false,
      error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows"
    };
  }
  for (let i3 = 0; i3 < rows.length; i3++) {
    let sumFields = 0;
    let previousWasNumber = false;
    for (let k3 = 0; k3 < rows[i3].length; k3++) {
      if (isDigit(rows[i3][k3])) {
        if (previousWasNumber) {
          return {
            ok: false,
            error: "Invalid FEN: piece data is invalid (consecutive number)"
          };
        }
        sumFields += parseInt(rows[i3][k3], 10);
        previousWasNumber = true;
      } else {
        if (!/^[prnbqkPRNBQK]$/.test(rows[i3][k3])) {
          return {
            ok: false,
            error: "Invalid FEN: piece data is invalid (invalid piece)"
          };
        }
        sumFields += 1;
        previousWasNumber = false;
      }
    }
    if (sumFields !== 8) {
      return {
        ok: false,
        error: "Invalid FEN: piece data is invalid (too many squares in rank)"
      };
    }
  }
  if (tokens[3][1] == "3" && tokens[1] == "w" || tokens[3][1] == "6" && tokens[1] == "b") {
    return { ok: false, error: "Invalid FEN: illegal en-passant square" };
  }
  const kings = [
    { color: "white", regex: /K/g },
    { color: "black", regex: /k/g }
  ];
  for (const { color, regex } of kings) {
    if (!regex.test(tokens[0])) {
      return { ok: false, error: `Invalid FEN: missing ${color} king` };
    }
    if ((tokens[0].match(regex) || []).length > 1) {
      return { ok: false, error: `Invalid FEN: too many ${color} kings` };
    }
  }
  if (Array.from(rows[0] + rows[7]).some((char) => char.toUpperCase() === "P")) {
    return {
      ok: false,
      error: "Invalid FEN: some pawns are on the edge rows"
    };
  }
  return { ok: true };
}
function getDisambiguator(move, moves) {
  const from = move.from;
  const to = move.to;
  const piece = move.piece;
  let ambiguities = 0;
  let sameRank = 0;
  let sameFile = 0;
  for (let i3 = 0, len = moves.length; i3 < len; i3++) {
    const ambigFrom = moves[i3].from;
    const ambigTo = moves[i3].to;
    const ambigPiece = moves[i3].piece;
    if (piece === ambigPiece && from !== ambigFrom && to === ambigTo) {
      ambiguities++;
      if (rank(from) === rank(ambigFrom)) {
        sameRank++;
      }
      if (file(from) === file(ambigFrom)) {
        sameFile++;
      }
    }
  }
  if (ambiguities > 0) {
    if (sameRank > 0 && sameFile > 0) {
      return algebraic(from);
    } else if (sameFile > 0) {
      return algebraic(from).charAt(1);
    } else {
      return algebraic(from).charAt(0);
    }
  }
  return "";
}
function addMove(moves, color, from, to, piece, captured = void 0, flags = BITS.NORMAL) {
  const r3 = rank(to);
  if (piece === PAWN && (r3 === RANK_1 || r3 === RANK_8)) {
    for (let i3 = 0; i3 < PROMOTIONS.length; i3++) {
      const promotion = PROMOTIONS[i3];
      moves.push({
        color,
        from,
        to,
        piece,
        captured,
        promotion,
        flags: flags | BITS.PROMOTION
      });
    }
  } else {
    moves.push({
      color,
      from,
      to,
      piece,
      captured,
      flags
    });
  }
}
function inferPieceType(san) {
  let pieceType = san.charAt(0);
  if (pieceType >= "a" && pieceType <= "h") {
    const matches = san.match(/[a-h]\d.*[a-h]\d/);
    if (matches) {
      return void 0;
    }
    return PAWN;
  }
  pieceType = pieceType.toLowerCase();
  if (pieceType === "o") {
    return KING;
  }
  return pieceType;
}
function strippedSan(move) {
  return move.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
}
var Chess = class {
  _board = new Array(128);
  _turn = WHITE;
  _header = {};
  _kings = { w: EMPTY, b: EMPTY };
  _epSquare = -1;
  _halfMoves = 0;
  _moveNumber = 0;
  _history = [];
  _comments = {};
  _castling = { w: 0, b: 0 };
  _hash = 0n;
  // tracks number of times a position has been seen for repetition checking
  _positionCount = /* @__PURE__ */ new Map();
  constructor(fen = DEFAULT_POSITION, { skipValidation = false } = {}) {
    this.load(fen, { skipValidation });
  }
  clear({ preserveHeaders = false } = {}) {
    this._board = new Array(128);
    this._kings = { w: EMPTY, b: EMPTY };
    this._turn = WHITE;
    this._castling = { w: 0, b: 0 };
    this._epSquare = EMPTY;
    this._halfMoves = 0;
    this._moveNumber = 1;
    this._history = [];
    this._comments = {};
    this._header = preserveHeaders ? this._header : { ...HEADER_TEMPLATE };
    this._hash = this._computeHash();
    this._positionCount = /* @__PURE__ */ new Map();
    this._header["SetUp"] = null;
    this._header["FEN"] = null;
  }
  load(fen, { skipValidation = false, preserveHeaders = false } = {}) {
    let tokens = fen.split(/\s+/);
    if (tokens.length >= 2 && tokens.length < 6) {
      const adjustments = ["-", "-", "0", "1"];
      fen = tokens.concat(adjustments.slice(-(6 - tokens.length))).join(" ");
    }
    tokens = fen.split(/\s+/);
    if (!skipValidation) {
      const { ok, error } = validateFen(fen);
      if (!ok) {
        throw new Error(error);
      }
    }
    const position = tokens[0];
    let square = 0;
    this.clear({ preserveHeaders });
    for (let i3 = 0; i3 < position.length; i3++) {
      const piece = position.charAt(i3);
      if (piece === "/") {
        square += 8;
      } else if (isDigit(piece)) {
        square += parseInt(piece, 10);
      } else {
        const color = piece < "a" ? WHITE : BLACK;
        this._put({ type: piece.toLowerCase(), color }, algebraic(square));
        square++;
      }
    }
    this._turn = tokens[1];
    if (tokens[2].indexOf("K") > -1) {
      this._castling.w |= BITS.KSIDE_CASTLE;
    }
    if (tokens[2].indexOf("Q") > -1) {
      this._castling.w |= BITS.QSIDE_CASTLE;
    }
    if (tokens[2].indexOf("k") > -1) {
      this._castling.b |= BITS.KSIDE_CASTLE;
    }
    if (tokens[2].indexOf("q") > -1) {
      this._castling.b |= BITS.QSIDE_CASTLE;
    }
    this._epSquare = tokens[3] === "-" ? EMPTY : Ox88[tokens[3]];
    this._halfMoves = parseInt(tokens[4], 10);
    this._moveNumber = parseInt(tokens[5], 10);
    this._hash = this._computeHash();
    this._updateSetup(fen);
    this._incPositionCount();
  }
  fen({ forceEnpassantSquare = false } = {}) {
    let empty = 0;
    let fen = "";
    for (let i3 = Ox88.a8; i3 <= Ox88.h1; i3++) {
      if (this._board[i3]) {
        if (empty > 0) {
          fen += empty;
          empty = 0;
        }
        const { color, type: piece } = this._board[i3];
        fen += color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
      } else {
        empty++;
      }
      if (i3 + 1 & 136) {
        if (empty > 0) {
          fen += empty;
        }
        if (i3 !== Ox88.h1) {
          fen += "/";
        }
        empty = 0;
        i3 += 8;
      }
    }
    let castling = "";
    if (this._castling[WHITE] & BITS.KSIDE_CASTLE) {
      castling += "K";
    }
    if (this._castling[WHITE] & BITS.QSIDE_CASTLE) {
      castling += "Q";
    }
    if (this._castling[BLACK] & BITS.KSIDE_CASTLE) {
      castling += "k";
    }
    if (this._castling[BLACK] & BITS.QSIDE_CASTLE) {
      castling += "q";
    }
    castling = castling || "-";
    let epSquare = "-";
    if (this._epSquare !== EMPTY) {
      if (forceEnpassantSquare) {
        epSquare = algebraic(this._epSquare);
      } else {
        const bigPawnSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
        const squares = [bigPawnSquare + 1, bigPawnSquare - 1];
        for (const square of squares) {
          if (square & 136) {
            continue;
          }
          const color = this._turn;
          if (this._board[square]?.color === color && this._board[square]?.type === PAWN) {
            this._makeMove({
              color,
              from: square,
              to: this._epSquare,
              piece: PAWN,
              captured: PAWN,
              flags: BITS.EP_CAPTURE
            });
            const isLegal = !this._isKingAttacked(color);
            this._undoMove();
            if (isLegal) {
              epSquare = algebraic(this._epSquare);
              break;
            }
          }
        }
      }
    }
    return [
      fen,
      this._turn,
      castling,
      epSquare,
      this._halfMoves,
      this._moveNumber
    ].join(" ");
  }
  _pieceKey(i3) {
    if (!this._board[i3]) {
      return 0n;
    }
    const { color, type } = this._board[i3];
    const colorIndex = {
      w: 0,
      b: 1
    }[color];
    const typeIndex = {
      p: 0,
      n: 1,
      b: 2,
      r: 3,
      q: 4,
      k: 5
    }[type];
    return PIECE_KEYS[colorIndex][typeIndex][i3];
  }
  _epKey() {
    return this._epSquare === EMPTY ? 0n : EP_KEYS[this._epSquare & 7];
  }
  _castlingKey() {
    const index = this._castling.w >> 5 | this._castling.b >> 3;
    return CASTLING_KEYS[index];
  }
  _computeHash() {
    let hash = 0n;
    for (let i3 = Ox88.a8; i3 <= Ox88.h1; i3++) {
      if (i3 & 136) {
        i3 += 7;
        continue;
      }
      if (this._board[i3]) {
        hash ^= this._pieceKey(i3);
      }
    }
    hash ^= this._epKey();
    hash ^= this._castlingKey();
    if (this._turn === "b") {
      hash ^= SIDE_KEY;
    }
    return hash;
  }
  /*
   * Called when the initial board setup is changed with put() or remove().
   * modifies the SetUp and FEN properties of the header object. If the FEN
   * is equal to the default position, the SetUp and FEN are deleted the setup
   * is only updated if history.length is zero, ie moves haven't been made.
   */
  _updateSetup(fen) {
    if (this._history.length > 0)
      return;
    if (fen !== DEFAULT_POSITION) {
      this._header["SetUp"] = "1";
      this._header["FEN"] = fen;
    } else {
      this._header["SetUp"] = null;
      this._header["FEN"] = null;
    }
  }
  reset() {
    this.load(DEFAULT_POSITION);
  }
  get(square) {
    return this._board[Ox88[square]];
  }
  findPiece(piece) {
    const squares = [];
    for (let i3 = Ox88.a8; i3 <= Ox88.h1; i3++) {
      if (i3 & 136) {
        i3 += 7;
        continue;
      }
      if (!this._board[i3] || this._board[i3]?.color !== piece.color) {
        continue;
      }
      if (this._board[i3].color === piece.color && this._board[i3].type === piece.type) {
        squares.push(algebraic(i3));
      }
    }
    return squares;
  }
  put({ type, color }, square) {
    if (this._put({ type, color }, square)) {
      this._updateCastlingRights();
      this._updateEnPassantSquare();
      this._updateSetup(this.fen());
      return true;
    }
    return false;
  }
  _set(sq, piece) {
    this._hash ^= this._pieceKey(sq);
    this._board[sq] = piece;
    this._hash ^= this._pieceKey(sq);
  }
  _put({ type, color }, square) {
    if (SYMBOLS.indexOf(type.toLowerCase()) === -1) {
      return false;
    }
    if (!(square in Ox88)) {
      return false;
    }
    const sq = Ox88[square];
    if (type == KING && !(this._kings[color] == EMPTY || this._kings[color] == sq)) {
      return false;
    }
    const currentPieceOnSquare = this._board[sq];
    if (currentPieceOnSquare && currentPieceOnSquare.type === KING) {
      this._kings[currentPieceOnSquare.color] = EMPTY;
    }
    this._set(sq, { type, color });
    if (type === KING) {
      this._kings[color] = sq;
    }
    return true;
  }
  _clear(sq) {
    this._hash ^= this._pieceKey(sq);
    delete this._board[sq];
  }
  remove(square) {
    const piece = this.get(square);
    this._clear(Ox88[square]);
    if (piece && piece.type === KING) {
      this._kings[piece.color] = EMPTY;
    }
    this._updateCastlingRights();
    this._updateEnPassantSquare();
    this._updateSetup(this.fen());
    return piece;
  }
  _updateCastlingRights() {
    this._hash ^= this._castlingKey();
    const whiteKingInPlace = this._board[Ox88.e1]?.type === KING && this._board[Ox88.e1]?.color === WHITE;
    const blackKingInPlace = this._board[Ox88.e8]?.type === KING && this._board[Ox88.e8]?.color === BLACK;
    if (!whiteKingInPlace || this._board[Ox88.a1]?.type !== ROOK || this._board[Ox88.a1]?.color !== WHITE) {
      this._castling.w &= -65;
    }
    if (!whiteKingInPlace || this._board[Ox88.h1]?.type !== ROOK || this._board[Ox88.h1]?.color !== WHITE) {
      this._castling.w &= -33;
    }
    if (!blackKingInPlace || this._board[Ox88.a8]?.type !== ROOK || this._board[Ox88.a8]?.color !== BLACK) {
      this._castling.b &= -65;
    }
    if (!blackKingInPlace || this._board[Ox88.h8]?.type !== ROOK || this._board[Ox88.h8]?.color !== BLACK) {
      this._castling.b &= -33;
    }
    this._hash ^= this._castlingKey();
  }
  _updateEnPassantSquare() {
    if (this._epSquare === EMPTY) {
      return;
    }
    const startSquare = this._epSquare + (this._turn === WHITE ? -16 : 16);
    const currentSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
    const attackers = [currentSquare + 1, currentSquare - 1];
    if (this._board[startSquare] !== null || this._board[this._epSquare] !== null || this._board[currentSquare]?.color !== swapColor(this._turn) || this._board[currentSquare]?.type !== PAWN) {
      this._hash ^= this._epKey();
      this._epSquare = EMPTY;
      return;
    }
    const canCapture = (square) => !(square & 136) && this._board[square]?.color === this._turn && this._board[square]?.type === PAWN;
    if (!attackers.some(canCapture)) {
      this._hash ^= this._epKey();
      this._epSquare = EMPTY;
    }
  }
  _attacked(color, square, verbose) {
    const attackers = [];
    for (let i3 = Ox88.a8; i3 <= Ox88.h1; i3++) {
      if (i3 & 136) {
        i3 += 7;
        continue;
      }
      if (this._board[i3] === void 0 || this._board[i3].color !== color) {
        continue;
      }
      const piece = this._board[i3];
      const difference = i3 - square;
      if (difference === 0) {
        continue;
      }
      const index = difference + 119;
      if (ATTACKS[index] & PIECE_MASKS[piece.type]) {
        if (piece.type === PAWN) {
          if (difference > 0 && piece.color === WHITE || difference <= 0 && piece.color === BLACK) {
            if (!verbose) {
              return true;
            } else {
              attackers.push(algebraic(i3));
            }
          }
          continue;
        }
        if (piece.type === "n" || piece.type === "k") {
          if (!verbose) {
            return true;
          } else {
            attackers.push(algebraic(i3));
            continue;
          }
        }
        const offset = RAYS[index];
        let j3 = i3 + offset;
        let blocked = false;
        while (j3 !== square) {
          if (this._board[j3] != null) {
            blocked = true;
            break;
          }
          j3 += offset;
        }
        if (!blocked) {
          if (!verbose) {
            return true;
          } else {
            attackers.push(algebraic(i3));
            continue;
          }
        }
      }
    }
    if (verbose) {
      return attackers;
    } else {
      return false;
    }
  }
  attackers(square, attackedBy) {
    if (!attackedBy) {
      return this._attacked(this._turn, Ox88[square], true);
    } else {
      return this._attacked(attackedBy, Ox88[square], true);
    }
  }
  _isKingAttacked(color) {
    const square = this._kings[color];
    return square === -1 ? false : this._attacked(swapColor(color), square);
  }
  hash() {
    return this._hash.toString(16);
  }
  isAttacked(square, attackedBy) {
    return this._attacked(attackedBy, Ox88[square]);
  }
  isCheck() {
    return this._isKingAttacked(this._turn);
  }
  inCheck() {
    return this.isCheck();
  }
  isCheckmate() {
    return this.isCheck() && this._moves().length === 0;
  }
  isStalemate() {
    return !this.isCheck() && this._moves().length === 0;
  }
  isInsufficientMaterial() {
    const pieces = {
      b: 0,
      n: 0,
      r: 0,
      q: 0,
      k: 0,
      p: 0
    };
    const bishops = [];
    let numPieces = 0;
    let squareColor = 0;
    for (let i3 = Ox88.a8; i3 <= Ox88.h1; i3++) {
      squareColor = (squareColor + 1) % 2;
      if (i3 & 136) {
        i3 += 7;
        continue;
      }
      const piece = this._board[i3];
      if (piece) {
        pieces[piece.type] = piece.type in pieces ? pieces[piece.type] + 1 : 1;
        if (piece.type === BISHOP) {
          bishops.push(squareColor);
        }
        numPieces++;
      }
    }
    if (numPieces === 2) {
      return true;
    } else if (
      // k vs. kn .... or .... k vs. kb
      numPieces === 3 && (pieces[BISHOP] === 1 || pieces[KNIGHT] === 1)
    ) {
      return true;
    } else if (numPieces === pieces[BISHOP] + 2) {
      let sum = 0;
      const len = bishops.length;
      for (let i3 = 0; i3 < len; i3++) {
        sum += bishops[i3];
      }
      if (sum === 0 || sum === len) {
        return true;
      }
    }
    return false;
  }
  isThreefoldRepetition() {
    return this._getPositionCount(this._hash) >= 3;
  }
  isDrawByFiftyMoves() {
    return this._halfMoves >= 100;
  }
  isDraw() {
    return this.isDrawByFiftyMoves() || this.isStalemate() || this.isInsufficientMaterial() || this.isThreefoldRepetition();
  }
  isGameOver() {
    return this.isCheckmate() || this.isDraw();
  }
  moves({ verbose = false, square = void 0, piece = void 0 } = {}) {
    const moves = this._moves({ square, piece });
    if (verbose) {
      return moves.map((move) => new Move(this, move));
    } else {
      return moves.map((move) => this._moveToSan(move, moves));
    }
  }
  _moves({ legal = true, piece = void 0, square = void 0 } = {}) {
    const forSquare = square ? square.toLowerCase() : void 0;
    const forPiece = piece?.toLowerCase();
    const moves = [];
    const us = this._turn;
    const them = swapColor(us);
    let firstSquare = Ox88.a8;
    let lastSquare = Ox88.h1;
    let singleSquare = false;
    if (forSquare) {
      if (!(forSquare in Ox88)) {
        return [];
      } else {
        firstSquare = lastSquare = Ox88[forSquare];
        singleSquare = true;
      }
    }
    for (let from = firstSquare; from <= lastSquare; from++) {
      if (from & 136) {
        from += 7;
        continue;
      }
      if (!this._board[from] || this._board[from].color === them) {
        continue;
      }
      const { type } = this._board[from];
      let to;
      if (type === PAWN) {
        if (forPiece && forPiece !== type)
          continue;
        to = from + PAWN_OFFSETS[us][0];
        if (!this._board[to]) {
          addMove(moves, us, from, to, PAWN);
          to = from + PAWN_OFFSETS[us][1];
          if (SECOND_RANK[us] === rank(from) && !this._board[to]) {
            addMove(moves, us, from, to, PAWN, void 0, BITS.BIG_PAWN);
          }
        }
        for (let j3 = 2; j3 < 4; j3++) {
          to = from + PAWN_OFFSETS[us][j3];
          if (to & 136)
            continue;
          if (this._board[to]?.color === them) {
            addMove(moves, us, from, to, PAWN, this._board[to].type, BITS.CAPTURE);
          } else if (to === this._epSquare) {
            addMove(moves, us, from, to, PAWN, PAWN, BITS.EP_CAPTURE);
          }
        }
      } else {
        if (forPiece && forPiece !== type)
          continue;
        for (let j3 = 0, len = PIECE_OFFSETS[type].length; j3 < len; j3++) {
          const offset = PIECE_OFFSETS[type][j3];
          to = from;
          while (true) {
            to += offset;
            if (to & 136)
              break;
            if (!this._board[to]) {
              addMove(moves, us, from, to, type);
            } else {
              if (this._board[to].color === us)
                break;
              addMove(moves, us, from, to, type, this._board[to].type, BITS.CAPTURE);
              break;
            }
            if (type === KNIGHT || type === KING)
              break;
          }
        }
      }
    }
    if (forPiece === void 0 || forPiece === KING) {
      if (!singleSquare || lastSquare === this._kings[us]) {
        if (this._castling[us] & BITS.KSIDE_CASTLE) {
          const castlingFrom = this._kings[us];
          const castlingTo = castlingFrom + 2;
          if (!this._board[castlingFrom + 1] && !this._board[castlingTo] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom + 1) && !this._attacked(them, castlingTo)) {
            addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.KSIDE_CASTLE);
          }
        }
        if (this._castling[us] & BITS.QSIDE_CASTLE) {
          const castlingFrom = this._kings[us];
          const castlingTo = castlingFrom - 2;
          if (!this._board[castlingFrom - 1] && !this._board[castlingFrom - 2] && !this._board[castlingFrom - 3] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom - 1) && !this._attacked(them, castlingTo)) {
            addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.QSIDE_CASTLE);
          }
        }
      }
    }
    if (!legal || this._kings[us] === -1) {
      return moves;
    }
    const legalMoves = [];
    for (let i3 = 0, len = moves.length; i3 < len; i3++) {
      this._makeMove(moves[i3]);
      if (!this._isKingAttacked(us)) {
        legalMoves.push(moves[i3]);
      }
      this._undoMove();
    }
    return legalMoves;
  }
  move(move, { strict = false } = {}) {
    let moveObj = null;
    if (typeof move === "string") {
      moveObj = this._moveFromSan(move, strict);
    } else if (move === null) {
      moveObj = this._moveFromSan(SAN_NULLMOVE, strict);
    } else if (typeof move === "object") {
      const moves = this._moves();
      for (let i3 = 0, len = moves.length; i3 < len; i3++) {
        if (move.from === algebraic(moves[i3].from) && move.to === algebraic(moves[i3].to) && (!("promotion" in moves[i3]) || move.promotion === moves[i3].promotion)) {
          moveObj = moves[i3];
          break;
        }
      }
    }
    if (!moveObj) {
      if (typeof move === "string") {
        throw new Error(`Invalid move: ${move}`);
      } else {
        throw new Error(`Invalid move: ${JSON.stringify(move)}`);
      }
    }
    if (this.isCheck() && moveObj.flags & BITS.NULL_MOVE) {
      throw new Error("Null move not allowed when in check");
    }
    const prettyMove = new Move(this, moveObj);
    this._makeMove(moveObj);
    this._incPositionCount();
    return prettyMove;
  }
  _push(move) {
    this._history.push({
      move,
      kings: { b: this._kings.b, w: this._kings.w },
      turn: this._turn,
      castling: { b: this._castling.b, w: this._castling.w },
      epSquare: this._epSquare,
      halfMoves: this._halfMoves,
      moveNumber: this._moveNumber
    });
  }
  _movePiece(from, to) {
    this._hash ^= this._pieceKey(from);
    this._board[to] = this._board[from];
    delete this._board[from];
    this._hash ^= this._pieceKey(to);
  }
  _makeMove(move) {
    const us = this._turn;
    const them = swapColor(us);
    this._push(move);
    if (move.flags & BITS.NULL_MOVE) {
      if (us === BLACK) {
        this._moveNumber++;
      }
      this._halfMoves++;
      this._turn = them;
      this._epSquare = EMPTY;
      return;
    }
    this._hash ^= this._epKey();
    this._hash ^= this._castlingKey();
    if (move.captured) {
      this._hash ^= this._pieceKey(move.to);
    }
    this._movePiece(move.from, move.to);
    if (move.flags & BITS.EP_CAPTURE) {
      if (this._turn === BLACK) {
        this._clear(move.to - 16);
      } else {
        this._clear(move.to + 16);
      }
    }
    if (move.promotion) {
      this._clear(move.to);
      this._set(move.to, { type: move.promotion, color: us });
    }
    if (this._board[move.to].type === KING) {
      this._kings[us] = move.to;
      if (move.flags & BITS.KSIDE_CASTLE) {
        const castlingTo = move.to - 1;
        const castlingFrom = move.to + 1;
        this._movePiece(castlingFrom, castlingTo);
      } else if (move.flags & BITS.QSIDE_CASTLE) {
        const castlingTo = move.to + 1;
        const castlingFrom = move.to - 2;
        this._movePiece(castlingFrom, castlingTo);
      }
      this._castling[us] = 0;
    }
    if (this._castling[us]) {
      for (let i3 = 0, len = ROOKS[us].length; i3 < len; i3++) {
        if (move.from === ROOKS[us][i3].square && this._castling[us] & ROOKS[us][i3].flag) {
          this._castling[us] ^= ROOKS[us][i3].flag;
          break;
        }
      }
    }
    if (this._castling[them]) {
      for (let i3 = 0, len = ROOKS[them].length; i3 < len; i3++) {
        if (move.to === ROOKS[them][i3].square && this._castling[them] & ROOKS[them][i3].flag) {
          this._castling[them] ^= ROOKS[them][i3].flag;
          break;
        }
      }
    }
    this._hash ^= this._castlingKey();
    if (move.flags & BITS.BIG_PAWN) {
      let epSquare;
      if (us === BLACK) {
        epSquare = move.to - 16;
      } else {
        epSquare = move.to + 16;
      }
      if (!(move.to - 1 & 136) && this._board[move.to - 1]?.type === PAWN && this._board[move.to - 1]?.color === them || !(move.to + 1 & 136) && this._board[move.to + 1]?.type === PAWN && this._board[move.to + 1]?.color === them) {
        this._epSquare = epSquare;
        this._hash ^= this._epKey();
      } else {
        this._epSquare = EMPTY;
      }
    } else {
      this._epSquare = EMPTY;
    }
    if (move.piece === PAWN) {
      this._halfMoves = 0;
    } else if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
      this._halfMoves = 0;
    } else {
      this._halfMoves++;
    }
    if (us === BLACK) {
      this._moveNumber++;
    }
    this._turn = them;
    this._hash ^= SIDE_KEY;
  }
  undo() {
    const hash = this._hash;
    const move = this._undoMove();
    if (move) {
      const prettyMove = new Move(this, move);
      this._decPositionCount(hash);
      return prettyMove;
    }
    return null;
  }
  _undoMove() {
    const old = this._history.pop();
    if (old === void 0) {
      return null;
    }
    this._hash ^= this._epKey();
    this._hash ^= this._castlingKey();
    const move = old.move;
    this._kings = old.kings;
    this._turn = old.turn;
    this._castling = old.castling;
    this._epSquare = old.epSquare;
    this._halfMoves = old.halfMoves;
    this._moveNumber = old.moveNumber;
    this._hash ^= this._epKey();
    this._hash ^= this._castlingKey();
    this._hash ^= SIDE_KEY;
    const us = this._turn;
    const them = swapColor(us);
    if (move.flags & BITS.NULL_MOVE) {
      return move;
    }
    this._movePiece(move.to, move.from);
    if (move.piece) {
      this._clear(move.from);
      this._set(move.from, { type: move.piece, color: us });
    }
    if (move.captured) {
      if (move.flags & BITS.EP_CAPTURE) {
        let index;
        if (us === BLACK) {
          index = move.to - 16;
        } else {
          index = move.to + 16;
        }
        this._set(index, { type: PAWN, color: them });
      } else {
        this._set(move.to, { type: move.captured, color: them });
      }
    }
    if (move.flags & (BITS.KSIDE_CASTLE | BITS.QSIDE_CASTLE)) {
      let castlingTo, castlingFrom;
      if (move.flags & BITS.KSIDE_CASTLE) {
        castlingTo = move.to + 1;
        castlingFrom = move.to - 1;
      } else {
        castlingTo = move.to - 2;
        castlingFrom = move.to + 1;
      }
      this._movePiece(castlingFrom, castlingTo);
    }
    return move;
  }
  pgn({ newline = "\n", maxWidth = 0 } = {}) {
    const result = [];
    let headerExists = false;
    for (const i3 in this._header) {
      const headerTag = this._header[i3];
      if (headerTag)
        result.push(`[${i3} "${this._header[i3]}"]` + newline);
      headerExists = true;
    }
    if (headerExists && this._history.length) {
      result.push(newline);
    }
    const appendComment = (moveString2) => {
      const comment = this._comments[this.fen()];
      if (typeof comment !== "undefined") {
        const delimiter = moveString2.length > 0 ? " " : "";
        moveString2 = `${moveString2}${delimiter}{${comment}}`;
      }
      return moveString2;
    };
    const reversedHistory = [];
    while (this._history.length > 0) {
      reversedHistory.push(this._undoMove());
    }
    const moves = [];
    let moveString = "";
    if (reversedHistory.length === 0) {
      moves.push(appendComment(""));
    }
    while (reversedHistory.length > 0) {
      moveString = appendComment(moveString);
      const move = reversedHistory.pop();
      if (!move) {
        break;
      }
      if (!this._history.length && move.color === "b") {
        const prefix = `${this._moveNumber}. ...`;
        moveString = moveString ? `${moveString} ${prefix}` : prefix;
      } else if (move.color === "w") {
        if (moveString.length) {
          moves.push(moveString);
        }
        moveString = this._moveNumber + ".";
      }
      moveString = moveString + " " + this._moveToSan(move, this._moves({ legal: true }));
      this._makeMove(move);
    }
    if (moveString.length) {
      moves.push(appendComment(moveString));
    }
    moves.push(this._header.Result || "*");
    if (maxWidth === 0) {
      return result.join("") + moves.join(" ");
    }
    const strip = function() {
      if (result.length > 0 && result[result.length - 1] === " ") {
        result.pop();
        return true;
      }
      return false;
    };
    const wrapComment = function(width, move) {
      for (const token of move.split(" ")) {
        if (!token) {
          continue;
        }
        if (width + token.length > maxWidth) {
          while (strip()) {
            width--;
          }
          result.push(newline);
          width = 0;
        }
        result.push(token);
        width += token.length;
        result.push(" ");
        width++;
      }
      if (strip()) {
        width--;
      }
      return width;
    };
    let currentWidth = 0;
    for (let i3 = 0; i3 < moves.length; i3++) {
      if (currentWidth + moves[i3].length > maxWidth) {
        if (moves[i3].includes("{")) {
          currentWidth = wrapComment(currentWidth, moves[i3]);
          continue;
        }
      }
      if (currentWidth + moves[i3].length > maxWidth && i3 !== 0) {
        if (result[result.length - 1] === " ") {
          result.pop();
        }
        result.push(newline);
        currentWidth = 0;
      } else if (i3 !== 0) {
        result.push(" ");
        currentWidth++;
      }
      result.push(moves[i3]);
      currentWidth += moves[i3].length;
    }
    return result.join("");
  }
  /**
   * @deprecated Use `setHeader` and `getHeaders` instead. This method will return null header tags (which is not what you want)
   */
  header(...args) {
    for (let i3 = 0; i3 < args.length; i3 += 2) {
      if (typeof args[i3] === "string" && typeof args[i3 + 1] === "string") {
        this._header[args[i3]] = args[i3 + 1];
      }
    }
    return this._header;
  }
  // TODO: value validation per spec
  setHeader(key, value) {
    this._header[key] = value ?? SEVEN_TAG_ROSTER[key] ?? null;
    return this.getHeaders();
  }
  removeHeader(key) {
    if (key in this._header) {
      this._header[key] = SEVEN_TAG_ROSTER[key] || null;
      return true;
    }
    return false;
  }
  // return only non-null headers (omit placemarker nulls)
  getHeaders() {
    const nonNullHeaders = {};
    for (const [key, value] of Object.entries(this._header)) {
      if (value !== null) {
        nonNullHeaders[key] = value;
      }
    }
    return nonNullHeaders;
  }
  loadPgn(pgn2, { strict = false, newlineChar = "\r?\n" } = {}) {
    if (newlineChar !== "\r?\n") {
      pgn2 = pgn2.replace(new RegExp(newlineChar, "g"), "\n");
    }
    const parsedPgn = peg$parse(pgn2);
    this.reset();
    const headers = parsedPgn.headers;
    let fen = "";
    for (const key in headers) {
      if (key.toLowerCase() === "fen") {
        fen = headers[key];
      }
      this.header(key, headers[key]);
    }
    if (!strict) {
      if (fen) {
        this.load(fen, { preserveHeaders: true });
      }
    } else {
      if (headers["SetUp"] === "1") {
        if (!("FEN" in headers)) {
          throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");
        }
        this.load(headers["FEN"], { preserveHeaders: true });
      }
    }
    let node2 = parsedPgn.root;
    while (node2) {
      if (node2.move) {
        const move = this._moveFromSan(node2.move, strict);
        if (move == null) {
          throw new Error(`Invalid move in PGN: ${node2.move}`);
        } else {
          this._makeMove(move);
          this._incPositionCount();
        }
      }
      if (node2.comment !== void 0) {
        this._comments[this.fen()] = node2.comment;
      }
      node2 = node2.variations[0];
    }
    const result = parsedPgn.result;
    if (result && Object.keys(this._header).length && this._header["Result"] !== result) {
      this.setHeader("Result", result);
    }
  }
  /*
   * Convert a move from 0x88 coordinates to Standard Algebraic Notation
   * (SAN)
   *
   * @param {boolean} strict Use the strict SAN parser. It will throw errors
   * on overly disambiguated moves (see below):
   *
   * r1bqkbnr/ppp2ppp/2n5/1B1pP3/4P3/8/PPPP2PP/RNBQK1NR b KQkq - 2 4
   * 4. ... Nge7 is overly disambiguated because the knight on c6 is pinned
   * 4. ... Ne7 is technically the valid SAN
   */
  _moveToSan(move, moves) {
    let output = "";
    if (move.flags & BITS.KSIDE_CASTLE) {
      output = "O-O";
    } else if (move.flags & BITS.QSIDE_CASTLE) {
      output = "O-O-O";
    } else if (move.flags & BITS.NULL_MOVE) {
      return SAN_NULLMOVE;
    } else {
      if (move.piece !== PAWN) {
        const disambiguator = getDisambiguator(move, moves);
        output += move.piece.toUpperCase() + disambiguator;
      }
      if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
        if (move.piece === PAWN) {
          output += algebraic(move.from)[0];
        }
        output += "x";
      }
      output += algebraic(move.to);
      if (move.promotion) {
        output += "=" + move.promotion.toUpperCase();
      }
    }
    this._makeMove(move);
    if (this.isCheck()) {
      if (this.isCheckmate()) {
        output += "#";
      } else {
        output += "+";
      }
    }
    this._undoMove();
    return output;
  }
  // convert a move from Standard Algebraic Notation (SAN) to 0x88 coordinates
  _moveFromSan(move, strict = false) {
    let cleanMove = strippedSan(move);
    if (!strict) {
      if (cleanMove === "0-0") {
        cleanMove = "O-O";
      } else if (cleanMove === "0-0-0") {
        cleanMove = "O-O-O";
      }
    }
    if (cleanMove == SAN_NULLMOVE) {
      const res = {
        color: this._turn,
        from: 0,
        to: 0,
        piece: "k",
        flags: BITS.NULL_MOVE
      };
      return res;
    }
    let pieceType = inferPieceType(cleanMove);
    let moves = this._moves({ legal: true, piece: pieceType });
    for (let i3 = 0, len = moves.length; i3 < len; i3++) {
      if (cleanMove === strippedSan(this._moveToSan(moves[i3], moves))) {
        return moves[i3];
      }
    }
    if (strict) {
      return null;
    }
    let piece = void 0;
    let matches = void 0;
    let from = void 0;
    let to = void 0;
    let promotion = void 0;
    let overlyDisambiguated = false;
    matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/);
    if (matches) {
      piece = matches[1];
      from = matches[2];
      to = matches[3];
      promotion = matches[4];
      if (from.length == 1) {
        overlyDisambiguated = true;
      }
    } else {
      matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/);
      if (matches) {
        piece = matches[1];
        from = matches[2];
        to = matches[3];
        promotion = matches[4];
        if (from.length == 1) {
          overlyDisambiguated = true;
        }
      }
    }
    pieceType = inferPieceType(cleanMove);
    moves = this._moves({
      legal: true,
      piece: piece ? piece : pieceType
    });
    if (!to) {
      return null;
    }
    for (let i3 = 0, len = moves.length; i3 < len; i3++) {
      if (!from) {
        if (cleanMove === strippedSan(this._moveToSan(moves[i3], moves)).replace("x", "")) {
          return moves[i3];
        }
      } else if ((!piece || piece.toLowerCase() == moves[i3].piece) && Ox88[from] == moves[i3].from && Ox88[to] == moves[i3].to && (!promotion || promotion.toLowerCase() == moves[i3].promotion)) {
        return moves[i3];
      } else if (overlyDisambiguated) {
        const square = algebraic(moves[i3].from);
        if ((!piece || piece.toLowerCase() == moves[i3].piece) && Ox88[to] == moves[i3].to && (from == square[0] || from == square[1]) && (!promotion || promotion.toLowerCase() == moves[i3].promotion)) {
          return moves[i3];
        }
      }
    }
    return null;
  }
  ascii() {
    let s3 = "   +------------------------+\n";
    for (let i3 = Ox88.a8; i3 <= Ox88.h1; i3++) {
      if (file(i3) === 0) {
        s3 += " " + "87654321"[rank(i3)] + " |";
      }
      if (this._board[i3]) {
        const piece = this._board[i3].type;
        const color = this._board[i3].color;
        const symbol = color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
        s3 += " " + symbol + " ";
      } else {
        s3 += " . ";
      }
      if (i3 + 1 & 136) {
        s3 += "|\n";
        i3 += 8;
      }
    }
    s3 += "   +------------------------+\n";
    s3 += "     a  b  c  d  e  f  g  h";
    return s3;
  }
  perft(depth) {
    const moves = this._moves({ legal: false });
    let nodes = 0;
    const color = this._turn;
    for (let i3 = 0, len = moves.length; i3 < len; i3++) {
      this._makeMove(moves[i3]);
      if (!this._isKingAttacked(color)) {
        if (depth - 1 > 0) {
          nodes += this.perft(depth - 1);
        } else {
          nodes++;
        }
      }
      this._undoMove();
    }
    return nodes;
  }
  setTurn(color) {
    if (this._turn == color) {
      return false;
    }
    this.move("--");
    return true;
  }
  turn() {
    return this._turn;
  }
  board() {
    const output = [];
    let row = [];
    for (let i3 = Ox88.a8; i3 <= Ox88.h1; i3++) {
      if (this._board[i3] == null) {
        row.push(null);
      } else {
        row.push({
          square: algebraic(i3),
          type: this._board[i3].type,
          color: this._board[i3].color
        });
      }
      if (i3 + 1 & 136) {
        output.push(row);
        row = [];
        i3 += 8;
      }
    }
    return output;
  }
  squareColor(square) {
    if (square in Ox88) {
      const sq = Ox88[square];
      return (rank(sq) + file(sq)) % 2 === 0 ? "light" : "dark";
    }
    return null;
  }
  history({ verbose = false } = {}) {
    const reversedHistory = [];
    const moveHistory = [];
    while (this._history.length > 0) {
      reversedHistory.push(this._undoMove());
    }
    while (true) {
      const move = reversedHistory.pop();
      if (!move) {
        break;
      }
      if (verbose) {
        moveHistory.push(new Move(this, move));
      } else {
        moveHistory.push(this._moveToSan(move, this._moves()));
      }
      this._makeMove(move);
    }
    return moveHistory;
  }
  /*
   * Keeps track of position occurrence counts for the purpose of repetition
   * checking. Old positions are removed from the map if their counts are reduced to 0.
   */
  _getPositionCount(hash) {
    return this._positionCount.get(hash) ?? 0;
  }
  _incPositionCount() {
    this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
  }
  _decPositionCount(hash) {
    const currentCount = this._positionCount.get(hash) ?? 0;
    if (currentCount === 1) {
      this._positionCount.delete(hash);
    } else {
      this._positionCount.set(hash, currentCount - 1);
    }
  }
  _pruneComments() {
    const reversedHistory = [];
    const currentComments = {};
    const copyComment = (fen) => {
      if (fen in this._comments) {
        currentComments[fen] = this._comments[fen];
      }
    };
    while (this._history.length > 0) {
      reversedHistory.push(this._undoMove());
    }
    copyComment(this.fen());
    while (true) {
      const move = reversedHistory.pop();
      if (!move) {
        break;
      }
      this._makeMove(move);
      copyComment(this.fen());
    }
    this._comments = currentComments;
  }
  getComment() {
    return this._comments[this.fen()];
  }
  setComment(comment) {
    this._comments[this.fen()] = comment.replace("{", "[").replace("}", "]");
  }
  /**
   * @deprecated Renamed to `removeComment` for consistency
   */
  deleteComment() {
    return this.removeComment();
  }
  removeComment() {
    const comment = this._comments[this.fen()];
    delete this._comments[this.fen()];
    return comment;
  }
  getComments() {
    this._pruneComments();
    return Object.keys(this._comments).map((fen) => {
      return { fen, comment: this._comments[fen] };
    });
  }
  /**
   * @deprecated Renamed to `removeComments` for consistency
   */
  deleteComments() {
    return this.removeComments();
  }
  removeComments() {
    this._pruneComments();
    return Object.keys(this._comments).map((fen) => {
      const comment = this._comments[fen];
      delete this._comments[fen];
      return { fen, comment };
    });
  }
  setCastlingRights(color, rights) {
    for (const side of [KING, QUEEN]) {
      if (rights[side] !== void 0) {
        if (rights[side]) {
          this._castling[color] |= SIDES[side];
        } else {
          this._castling[color] &= ~SIDES[side];
        }
      }
    }
    this._updateCastlingRights();
    const result = this.getCastlingRights(color);
    return (rights[KING] === void 0 || rights[KING] === result[KING]) && (rights[QUEEN] === void 0 || rights[QUEEN] === result[QUEEN]);
  }
  getCastlingRights(color) {
    return {
      [KING]: (this._castling[color] & SIDES[KING]) !== 0,
      [QUEEN]: (this._castling[color] & SIDES[QUEEN]) !== 0
    };
  }
  moveNumber() {
    return this._moveNumber;
  }
};

// node_modules/preact/jsx-runtime/dist/jsxRuntime.module.js
var f3 = 0;
function u3(e3, t3, n2, o3, i3, u4) {
  t3 || (t3 = {});
  var a3, c3, p3 = t3;
  if ("ref" in p3) for (c3 in p3 = {}, t3) "ref" == c3 ? a3 = t3[c3] : p3[c3] = t3[c3];
  var l3 = { type: e3, props: p3, key: n2, ref: a3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f3, __i: -1, __u: 0, __source: i3, __self: u4 };
  if ("function" == typeof e3 && (a3 = e3.defaultProps)) for (c3 in a3) void 0 === p3[c3] && (p3[c3] = a3[c3]);
  return l.vnode && l.vnode(l3), l3;
}

// src/games.jsx
var names = [
  "Chess",
  "Blackjack",
  "Tic-tac-toe",
  "Battleship",
  "Poker",
  "Whist",
  "Pig",
  "Rock paper scissors",
  "Spin the bottle"
];
var pick = (a3) => a3[Math.floor(Math.random() * a3.length)];
function shuffle(a3) {
  for (let i3 = a3.length - 1; i3; i3--) {
    let j3 = Math.floor(Math.random() * (i3 + 1));
    [a3[i3], a3[j3]] = [a3[j3], a3[i3]];
  }
  return a3;
}
var deck = () => shuffle(Array.from({ length: 52 }, (_3, i3) => i3));
var rank2 = (n2) => n2 % 13;
var suit = (n2) => Math.floor(n2 / 13);
var face = (n2) => "23456789TJQKA"[rank2(n2)] + "\u2660\u2665\u2666\u2663"[suit(n2)];
var total = (cards) => {
  let t3 = cards.reduce((s3, n2) => s3 + Math.min(rank2(n2) + 2, 10), 0);
  for (const n2 of cards) if (rank2(n2) === 12 && t3 > 21) t3 -= 9;
  return t3;
};
function poker(hand) {
  const sorted = hand.map(rank2).sort((a3, b2) => b2 - a3);
  const count = (n2) => sorted.filter((x2) => x2 === n2).length;
  const unique = [...new Set(sorted)].sort(
    (a3, b2) => count(b2) - count(a3) || b2 - a3
  );
  const flush = hand.every((n2) => suit(n2) === suit(hand[0])), wheel = sorted.join() === "12,3,2,1,0";
  const straight = unique.length === 5 && (wheel || sorted[0] - sorted[4] === 4);
  const groups = unique.map(count).join("");
  const level = straight && flush ? 8 : groups === "41" ? 7 : groups === "32" ? 6 : flush ? 5 : straight ? 4 : groups === "311" ? 3 : groups === "221" ? 2 : groups === "2111" ? 1 : 0;
  return {
    score: (wheel ? [3] : unique).reduce(
      (s3, n2, i3) => s3 + n2 * 14 ** (4 - i3),
      level * 14 ** 5
    ),
    label: [
      "High card",
      "Pair",
      "Two pair",
      "Trips",
      "Straight",
      "Flush",
      "Full house",
      "Four of a kind",
      "Straight flush"
    ][level]
  };
}
function fleet() {
  const taken = [];
  for (const len of [3, 2, 2]) {
    const options = [];
    for (let i3 = 0; i3 < 36; i3++)
      for (const delta of [1, 6]) {
        const ship = Array.from({ length: len }, (_3, j3) => i3 + delta * j3);
        if (ship.at(-1) < 36 && (delta !== 1 || i3 % 6 + len <= 6) && ship.every((x2) => !taken.includes(x2)))
          options.push(ship);
      }
    taken.push(...pick(options));
  }
  return taken;
}
function newGame(name2) {
  const d3 = deck(), size = name2 === "Blackjack" ? 2 : 5;
  return {
    name: name2,
    board: new Chess(),
    cells: Array(9).fill(""),
    deck: d3,
    hand: d3.splice(0, size),
    cpu: d3.splice(0, size),
    held: [],
    score: 0,
    other: 0,
    pot: 0,
    mine: fleet(),
    theirs: fleet(),
    attacks: [],
    defense: [],
    msg: "Your move."
  };
}
function Games({ c: c3 }) {
  const [, draw] = d2(0);
  const g2 = c3.game, refresh = () => draw((i3) => i3 + 1);
  function start(n2) {
    c3.game = n2 ? newGame(n2) : null;
    refresh();
  }
  if (!g2)
    return /* @__PURE__ */ u3(S, { children: [
      /* @__PURE__ */ u3("p", { children: "Local matches against the computer. Progress lasts while this chat stays open." }),
      /* @__PURE__ */ u3("div", { class: "grid", children: names.map((n2) => /* @__PURE__ */ u3("button", { class: "tile", onClick: () => start(n2), children: n2 })) })
    ] });
  const end = (x2, y2) => {
    g2.done = x2 > y2 ? "You win" : x2 < y2 ? "Opponent wins" : "Draw";
  };
  const button = (text, fn, off = false) => /* @__PURE__ */ u3(
    "button",
    {
      disabled: off || !!g2.done,
      onClick: () => {
        g2.reaction = "";
        fn();
        refresh();
      },
      children: text
    }
  );
  let view;
  if (g2.name === "Chess") {
    let move = function(square) {
      if (g2.sel && b2.moves({ square: g2.sel, verbose: true }).some((x2) => x2.to === square)) {
        g2.reaction = "";
        b2.move({ from: g2.sel, to: square, promotion: "q" });
        g2.sel = null;
        if (!b2.isGameOver()) {
          const moves2 = b2.moves({ verbose: true });
          const opp = pick(moves2.filter((m3) => m3.san.endsWith("#"))) || pick(moves2.filter((m3) => m3.captured)) || pick(moves2);
          b2.move(opp.san);
          g2.msg = "Black played " + opp.san + (b2.isCheck() ? " \xB7 Check" : "");
        }
        if (b2.isGameOver())
          end(b2.isCheckmate() ? b2.turn() === "w" ? -1 : 1 : 0, 0);
      } else g2.sel = b2.get(square)?.color === "w" ? square : null;
      refresh();
    };
    const b2 = g2.board;
    const moves = g2.sel ? b2.moves({ square: g2.sel, verbose: true }).map((x2) => x2.to) : [];
    view = /* @__PURE__ */ u3(S, { children: [
      /* @__PURE__ */ u3("div", { class: "chess", children: b2.board().flat().map((piece, i3) => {
        const sq = "abcdefgh"[i3 % 8] + (8 - Math.floor(i3 / 8));
        return /* @__PURE__ */ u3(
          "button",
          {
            "aria-label": sq,
            disabled: !!g2.done,
            class: (i3 + Math.floor(i3 / 8)) % 2 ? "dark" : "",
            "data-hit": g2.sel === sq || moves.includes(sq),
            onClick: () => move(sq),
            children: piece ? (piece.color === "w" ? "\u2654\u2655\u2656\u2657\u2658\u2659" : "\u265A\u265B\u265C\u265D\u265E\u265F")["kqrbnp".indexOf(piece.type)] : ""
          }
        );
      }) }),
      /* @__PURE__ */ u3("p", { children: "White to move. Tap a piece, then its destination. Pawns promote to queens." })
    ] });
  } else if (g2.name === "Tic-tac-toe") {
    const lines = ["012", "345", "678", "036", "147", "258", "048", "246"];
    const win = (t3) => lines.some((l3) => [...l3].every((i3) => g2.cells[i3] === t3));
    view = /* @__PURE__ */ u3("div", { class: "nine", children: g2.cells.map(
      (v3, i3) => button(
        v3 || "\xB7",
        () => {
          g2.cells[i3] = "X";
          if (win("X")) return end(1, 0);
          const free = g2.cells.flatMap((x2, j3) => x2 ? [] : [j3]);
          if (!free.length) return end(0, 0);
          const best = (t3) => free.find((j3) => {
            g2.cells[j3] = t3;
            const w3 = win(t3);
            g2.cells[j3] = "";
            return w3;
          });
          g2.cells[best("O") ?? best("X") ?? pick(free)] = "O";
          if (win("O")) end(0, 1);
        },
        !!v3
      )
    ) });
  } else if (g2.name === "Battleship") {
    let board = function(ships, hits, own) {
      return /* @__PURE__ */ u3("div", { class: "sea", children: Array.from(
        { length: 36 },
        (_3, i3) => button(
          hits.includes(i3) ? ships.includes(i3) ? "\u2738" : "\xB7" : own && ships.includes(i3) ? "\u25A0" : "~",
          () => {
            hits.push(i3);
            if (ships.every((x2) => hits.includes(x2))) return end(1, 0);
            g2.defense.push(
              pick(
                Array.from({ length: 36 }, (_4, n2) => n2).filter(
                  (x2) => !g2.defense.includes(x2)
                )
              )
            );
            if (g2.mine.every((x2) => g2.defense.includes(x2))) end(0, 1);
          },
          own || hits.includes(i3)
        )
      ) });
    };
    view = /* @__PURE__ */ u3(S, { children: [
      /* @__PURE__ */ u3("p", { children: "Target grid \xB7 Sink three ships (3, 2, 2)" }),
      board(g2.theirs, g2.attacks, false),
      /* @__PURE__ */ u3("p", { children: "Your fleet" }),
      board(g2.mine, g2.defense, true)
    ] });
  } else if (g2.name === "Rock paper scissors") {
    const tools = ["Rock", "Paper", "Scissors"];
    view = /* @__PURE__ */ u3("div", { class: "actions", children: tools.map(
      (t3, i3) => button(t3, () => {
        const j3 = pick([0, 1, 2]);
        g2.msg = t3 + " vs " + tools[j3];
        end([0, 1, -1][(i3 - j3 + 3) % 3], 0);
      })
    ) });
  } else if (g2.name === "Spin the bottle") {
    const cast = c3.state.prefs.hidden.includes("Cast") ? [] : c3.state.cast.map((p3) => p3.name);
    const players = [...new Set(["You", c3.card.name, ...cast].filter(Boolean))];
    if (players.length < 2) players.push("Guest");
    const current = g2.current || "You";
    view = /* @__PURE__ */ u3(S, { children: [
      /* @__PURE__ */ u3("p", { children: players.join(" \xB7 ") }),
      /* @__PURE__ */ u3("h2", { children: [
        current,
        " to spin"
      ] }),
      button("Spin", () => {
        const other = pick(players.filter((x2) => x2 !== current));
        const prompt = pick([
          "Share a secret",
          "Name your favorite memory",
          "Give a compliment",
          "Tell a tall tale",
          "Ask a question"
        ]);
        g2.msg = current + " \u2192 " + other + " \xB7 " + prompt;
        g2.current = other;
      }),
      /* @__PURE__ */ u3("button", { onClick: () => c3.stage(g2.msg), disabled: !g2.current, children: "Draft prompt" })
    ] });
  } else if (g2.name === "Pig") {
    let cpu = function() {
      let t3 = 0;
      while (t3 < 14 && g2.other + t3 < 50) {
        const r3 = die();
        if (r3 === 1) {
          t3 = 0;
          break;
        }
        t3 += r3;
      }
      g2.other += t3;
      g2.msg += " \xB7 Opponent banked " + t3;
      if (g2.other >= 50) end(0, 1);
    };
    const die = () => 1 + Math.floor(Math.random() * 6);
    view = /* @__PURE__ */ u3(S, { children: [
      /* @__PURE__ */ u3("p", { children: [
        "First to 50 \xB7 You ",
        g2.score,
        " / Rival ",
        g2.other
      ] }),
      /* @__PURE__ */ u3("h2", { children: [
        "Pot ",
        g2.pot
      ] }),
      /* @__PURE__ */ u3("div", { class: "actions", children: [
        button("Roll", () => {
          const r3 = die();
          g2.msg = "Rolled " + r3;
          if (r3 === 1) {
            g2.pot = 0;
            cpu();
          } else g2.pot += r3;
        }),
        button(
          "Bank",
          () => {
            g2.score += g2.pot;
            g2.msg = "Banked " + g2.pot;
            g2.pot = 0;
            if (g2.score >= 50) end(1, 0);
            else cpu();
          },
          !g2.pot
        )
      ] })
    ] });
  } else if (g2.name === "Blackjack") {
    view = /* @__PURE__ */ u3(S, { children: [
      /* @__PURE__ */ u3("p", { children: [
        "Dealer \xB7",
        " ",
        g2.done ? g2.cpu.map(face).join(" ") : face(g2.cpu[0]) + " ?",
        " "
      ] }),
      /* @__PURE__ */ u3("h2", { children: [
        g2.hand.map(face).join(" "),
        " \xB7 ",
        total(g2.hand)
      ] }),
      /* @__PURE__ */ u3("div", { class: "actions", children: [
        button("Hit", () => {
          g2.hand.push(g2.deck.pop());
          if (total(g2.hand) > 21) end(0, 1);
        }),
        button("Stand", () => {
          while (total(g2.cpu) < 17) g2.cpu.push(g2.deck.pop());
          end(total(g2.hand), total(g2.cpu) > 21 ? 0 : total(g2.cpu));
        })
      ] })
    ] });
  } else if (g2.name === "Poker") {
    view = /* @__PURE__ */ u3(S, { children: [
      /* @__PURE__ */ u3("p", { children: "Five-card draw \xB7 Tap cards to hold." }),
      /* @__PURE__ */ u3("div", { class: "actions", children: g2.hand.map(
        (x2, i3) => button((g2.held.includes(i3) ? "\u2713 " : "") + face(x2), () => {
          g2.held = g2.held.includes(i3) ? g2.held.filter((j3) => j3 !== i3) : [...g2.held, i3];
        })
      ) }),
      button("Draw & reveal", () => {
        g2.hand = g2.hand.map(
          (n2, i3) => g2.held.includes(i3) ? n2 : g2.deck.pop()
        );
        const a3 = poker(g2.hand), b2 = poker(g2.cpu);
        g2.msg = a3.label + " vs " + b2.label + " \xB7 " + g2.cpu.map(face).join(" ");
        end(a3.score, b2.score);
      })
    ] });
  } else {
    const lead = g2.cpu[0], follow = g2.hand.some((x2) => suit(x2) === suit(lead));
    view = /* @__PURE__ */ u3(S, { children: [
      /* @__PURE__ */ u3("p", { children: "Five tricks \xB7 Follow suit. Spades are trump." }),
      /* @__PURE__ */ u3("p", { children: [
        "Rival leads ",
        lead == null ? "\u2014" : face(lead),
        " \xB7 ",
        g2.score,
        " / ",
        g2.other
      ] }),
      /* @__PURE__ */ u3("div", { class: "actions", children: g2.hand.map(
        (n2, i3) => button(
          face(n2),
          () => {
            g2.hand.splice(i3, 1);
            g2.cpu.shift();
            if (suit(n2) === suit(lead) ? rank2(n2) > rank2(lead) : suit(n2) === 0)
              g2.score++;
            else g2.other++;
            g2.msg = face(n2) + " vs " + face(lead);
            if (!g2.hand.length) end(g2.score, g2.other);
          },
          follow && suit(n2) !== suit(lead)
        )
      ) })
    ] });
  }
  return /* @__PURE__ */ u3("section", { class: "panel", children: [
    /* @__PURE__ */ u3("div", { class: "line", children: [
      /* @__PURE__ */ u3("h3", { children: g2.name }),
      /* @__PURE__ */ u3("button", { "aria-label": "Restart", onClick: () => start(g2.name), children: /* @__PURE__ */ u3(RotateCcw, {}) })
    ] }),
    view,
    /* @__PURE__ */ u3("p", { children: g2.msg }),
    g2.reaction && /* @__PURE__ */ u3("blockquote", { children: g2.reaction }),
    /* @__PURE__ */ u3("button", { disabled: !!c3.busy, onClick: () => c3.ai("banter"), children: [
      /* @__PURE__ */ u3(Sparkles, {}),
      "Character reaction"
    ] }),
    g2.done && /* @__PURE__ */ u3(S, { children: [
      /* @__PURE__ */ u3("h2", { children: g2.done }),
      /* @__PURE__ */ u3(
        "button",
        {
          onClick: () => c3.stage("We finish a game of " + g2.name + ". " + g2.done + "."),
          children: [
            /* @__PURE__ */ u3(MessageCircle, {}),
            " Share result"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ u3("button", { onClick: () => start(null), children: "All games" })
  ] });
}

// src/forms.jsx
function fieldsFor(c3, k3) {
  const s3 = c3.state;
  const num2 = "number", area = "textarea", check = "checkbox";
  const turns = c3.turns.slice(-30).map((m3, i3) => [
    m3.id,
    i3 + 1 + " \xB7 " + (m3.name || m3.role) + " \xB7 " + m3.content.slice(0, 65)
  ]);
  const simple = (...keys) => keys.map((x2) => [x2]);
  return {
    range: [
      ["start", "First turn", turns],
      ["end", "Last turn", turns]
    ],
    editText: [
      ["body", "Message", area],
      ["remove", "Delete this message", check]
    ],
    scene: [
      ...simple(
        "location",
        "date",
        "time",
        "weather",
        "occasion",
        "mood",
        "present"
      ),
      ...s3.prefs.trackers.map((n2, i3) => ["extra" + i3, n2])
    ],
    add: [
      ["name", "Item name"],
      ["kind", "Type", kinds],
      ["detail", "Description", area],
      ["weight", "Weight", num2],
      ["price", "Value", num2],
      ["power", "Power / recovery", num2],
      ["slot", "Gear slot", slots],
      ["count", "Quantity", num2]
    ],
    hero: [
      ...metrics.map((n2) => [
        n2,
        n2 === "hunger" ? "Fullness" : n2.toUpperCase(),
        num2
      ]),
      ["xp", "XP", num2],
      ["coins", "Coins", num2]
    ],
    effect: [
      ["name", "Effect"],
      ["turns", "Turns", num2]
    ],
    skill: [
      ["name", "Skill"],
      ["bonus", "d20 bonus", num2],
      ["cost", "Mana cost", num2]
    ],
    quest: [
      ["name", "Quest"],
      ["detail", "Objective", area],
      ["reward", "Coin reward", num2]
    ],
    place: [
      ["name", "Location or room"],
      ["region"],
      ["area", "District"],
      ["detail", "Description", area],
      ["key", "Key item (optional)"],
      ["present", "Who's here"]
    ],
    cast: [
      ["name"],
      ["role"],
      ["place", "Whereabouts"],
      ["bond", "Bond (0\u2013100)", num2],
      ["status"],
      ["stats", "Traits \xB7 Name = score, one per line", area],
      ["lens", "Character lens \xB7 voice and motives", area]
    ],
    note: [
      ["title"],
      ["kind", "Collection", ["Diary", "Arc", "Memory", "Event", "Reminder"]],
      ["date", "In-world date"],
      ["body", "Entry", area],
      ["pinned", "Include in continuity", check],
      ["folded", "Fold these turns in main chat prompts", check]
    ],
    thread: [
      ["name", "Contact or group"],
      ["members", "Members"],
      ["topic", "Conversation goal"]
    ],
    vendor: [
      ["name", "Merchant"],
      ["wares", "One per line \xB7 name, price, type, power", area]
    ],
    craft: [
      ["base", "Base item", s3.bag.map((i3) => [i3.id, i3.name])],
      ["other", "Material (consumed)", s3.bag.map((i3) => [i3.id, i3.name])],
      ["name", "Result name"]
    ],
    settings: [
      [
        "profile",
        "Analysis connection",
        [
          ["", "Use active profile"],
          ...(c3.profiles || []).map((p3) => [p3.id, p3.name])
        ]
      ],
      ["language", "Response language"],
      ["depth", "Recent turns (1\u201330)", num2],
      ["guide", "Extra guidance for the model", area],
      ["trackers", "Custom scene fields \xB7 comma separated"],
      ["capacity", "Carry capacity", num2],
      ["inject", "Include RPG continuity in main chat", check],
      ["inline", "Show controls on character replies", check],
      ["speak", "Read new phone replies aloud", check],
      ["auto", "Analyze new replies automatically (uses tokens)", check]
    ],
    image: [["prompt", "Illustration prompt", area]]
  };
}
var titles = {
  range: "Summarize an arc",
  editText: "Edit message",
  settings: "Settings",
  hero: "Edit hero",
  scene: "Set the scene",
  add: "Pack an item",
  skill: "Learn skill",
  effect: "Add effect",
  quest: "Quest",
  place: "Map entry",
  cast: "Character",
  note: "Journal entry",
  thread: "Contact or group",
  vendor: "New merchant",
  craft: "Workbench",
  image: "Scene art"
};
var defaults = (s3, k3) => ({
  add: {
    kind: "Supply",
    slot: "Weapon",
    weight: 1,
    price: 5,
    power: 10,
    count: 1
  },
  craft: { base: s3.bag[0]?.id, other: s3.bag[1]?.id },
  quest: { reward: 15 },
  effect: { turns: 3 },
  skill: { bonus: 2, cost: 5 },
  note: { kind: "Diary", date: s3.scene.date },
  cast: { bond: 50 },
  hero: { ...s3.hero, coins: s3.coins },
  scene: {
    ...s3.scene,
    ...Object.fromEntries(
      s3.prefs.trackers.map((n2, i3) => [
        "extra" + i3,
        s3.scene.fields?.find((f4) => f4.name === n2)?.value || ""
      ])
    )
  },
  settings: {
    ...s3.prefs,
    trackers: s3.prefs.trackers.join(", "),
    capacity: s3.capacity
  },
  vendor: { wares: "Tonic, 8, Remedy, 20\nDried fruit, 3, Food, 15" },
  image: {
    prompt: [s3.scene.location, s3.scene.time, s3.scene.weather, s3.scene.mood].filter(Boolean).join(", ")
  }
})[k3] || {};
function prepare(c3) {
  const { kind, value } = c3.form;
  const d3 = { ...defaults(c3.state, kind), ...value };
  if (kind === "range") {
    d3.start = c3.turns.slice(-c3.state.prefs.depth)[0]?.id;
    d3.end = c3.turns.at(-1)?.id;
  }
  if (kind === "cast")
    d3.stats = Array.isArray(d3.stats) ? d3.stats.map((x2) => clean(x2?.name) + " = " + Number(x2?.value || 0)).join("\n") : "";
  return d3;
}
function submit(c3, k3, d3) {
  const val = { ...d3 };
  if (k3 === "range") {
    const first = c3.turns.findIndex((t3) => t3.id === d3.start), last = c3.turns.findIndex((t3) => t3.id === d3.end);
    if (first < 0 || last < first || last - first >= 30)
      return c3.showError(Error("Choose up to 30 consecutive turns in order."));
    return c3.ai("arc", c3.turns[last], false, c3.turns.slice(first, last + 1));
  }
  if (k3 === "thread") delete val.messages;
  if (k3 === "image") return c3.image(d3.prompt);
  if (k3 === "settings")
    return c3.commit({
      type: k3,
      value: {
        ...d3,
        trackers: d3.trackers.split(",").map((x2) => x2.trim()).filter(Boolean)
      }
    });
  if (k3 === "add" && d3.id) return c3.commit({ ...d3, type: "editItem" });
  if (k3 === "add")
    return c3.commit({
      type: k3,
      items: Array.from(
        { length: Math.min(40, Math.max(1, +d3.count || 1)) },
        () => d3
      )
    });
  if (k3 === "scene")
    return c3.commit({
      type: k3,
      value: {
        ...d3,
        fields: c3.state.prefs.trackers.map((n2, i3) => ({
          name: n2,
          value: d3["extra" + i3]
        }))
      }
    });
  if (k3 === "craft")
    return c3.commit({ type: k3, id: d3.base, other: d3.other, name: d3.name });
  if (k3 === "cast")
    val.stats = d3.stats.split("\n").filter((x2) => x2.trim()).map((line) => {
      const [name2, value] = line.split("=");
      return { name: name2, value };
    });
  if (k3 === "vendor")
    val.wares = d3.wares.split("\n").filter((x2) => x2.trim()).map((line) => {
      const [name2, price, kind, power] = line.split(",").map((x2) => x2.trim());
      return { name: name2, price, kind, power };
    });
  return c3.commit(
    { ...val, type: k3 },
    k3 === "thread" && !val.id ? () => c3.thread = c3.state.threads.at(-1).id : null
  );
}
function Form({ c: c3 }) {
  const { kind: k3, value } = c3.form;
  const [d3, set] = d2(() => prepare(c3));
  const change = (key, val) => set({ ...d3, [key]: val });
  const close = () => {
    c3.form = null;
    c3.error = "";
    c3.changed();
  };
  if (k3 === "delete")
    return /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("h2", { children: [
        "Remove ",
        value.label,
        "?"
      ] }),
      /* @__PURE__ */ u3("p", { children: "You can undo your last saved action." }),
      /* @__PURE__ */ u3("div", { class: "actions", children: [
        /* @__PURE__ */ u3("button", { onClick: close, children: "Cancel" }),
        /* @__PURE__ */ u3(
          "button",
          {
            class: "danger",
            onClick: () => c3.commit({ type: "delete", list: value.list, id: value.id }),
            children: [
              /* @__PURE__ */ u3(Trash2, {}),
              " Remove"
            ]
          }
        )
      ] })
    ] });
  return /* @__PURE__ */ u3(
    "form",
    {
      onSubmit: (e3) => {
        e3.preventDefault();
        submit(c3, k3, d3);
      },
      children: [
        /* @__PURE__ */ u3("div", { class: "line", children: [
          /* @__PURE__ */ u3("h2", { children: k3 === "add" && d3.id ? "Edit item" : titles[k3] }),
          /* @__PURE__ */ u3("button", { type: "button", "aria-label": "Close form", onClick: close, children: /* @__PURE__ */ u3(X, {}) })
        ] }),
        k3 === "range" && /* @__PURE__ */ u3("p", { children: "Choose from the last 30 turns. Review and edit the summary before saving. The original chat stays intact." }),
        k3 === "note" && d3.kind === "Arc" && d3.range?.length > 0 && /* @__PURE__ */ u3("p", { children: [
          "Folding replaces ",
          d3.range.length,
          " ",
          d3.range.length === 1 ? "turn" : "turns",
          " with this summary in model prompts when the full range is present and continuity is on. Uncheck to restore them."
        ] }),
        k3 === "craft" && /* @__PURE__ */ u3("p", { children: "The base inherits half the material\u2019s power and its full value. Durability returns to 100%." }),
        k3 === "settings" && /* @__PURE__ */ u3("p", { children: "AI tasks use your chosen Lumiverse profile. Phone replies receive only their own thread and your guidance." }),
        fieldsFor(c3, k3)[k3].filter(
          ([key]) => (key !== "slot" || d3.kind === "Gear") && (key !== "count" || !d3.id) && (key !== "folded" || d3.kind === "Arc" && d3.range?.length) && (key !== "pinned" || d3.kind !== "Arc" || !d3.folded)
        ).map(([key, label2, type = "text"]) => {
          const val = d3[key] ?? "", props = {
            name: key,
            value: val,
            onInput: (e3) => change(key, e3.currentTarget.value),
            required: [
              "name",
              "body",
              "title",
              "prompt",
              "language"
            ].includes(key)
          };
          if (type === "checkbox")
            return /* @__PURE__ */ u3("label", { class: "toggle", children: [
              /* @__PURE__ */ u3(
                "input",
                {
                  type: "checkbox",
                  checked: !!val,
                  onChange: (e3) => change(key, e3.target.checked)
                }
              ),
              label2
            ] }, key);
          return /* @__PURE__ */ u3("label", { children: [
            label2 || key[0].toUpperCase() + key.slice(1),
            Array.isArray(type) ? /* @__PURE__ */ u3("select", { ...props, children: type.map((x2) => /* @__PURE__ */ u3("option", { value: Array.isArray(x2) ? x2[0] : x2, children: Array.isArray(x2) ? x2[1] : x2 })) }) : type === "textarea" ? /* @__PURE__ */ u3("textarea", { ...props, rows: key === "body" ? 7 : 3 }) : /* @__PURE__ */ u3(
              "input",
              {
                ...props,
                type,
                step: key === "weight" ? 0.1 : 1,
                min: type === "number" ? key === "bonus" ? -10 : 0 : void 0
              }
            )
          ] }, key);
        }),
        k3 === "settings" && /* @__PURE__ */ u3(S, { children: [
          /* @__PURE__ */ u3("h3", { children: "Visible tools" }),
          /* @__PURE__ */ u3("p", { children: "Hidden tools keep their data." }),
          /* @__PURE__ */ u3("div", { class: "grid", children: modules.map((n2) => /* @__PURE__ */ u3("label", { class: "toggle", children: [
            /* @__PURE__ */ u3(
              "input",
              {
                type: "checkbox",
                checked: !d3.hidden.includes(n2),
                onChange: (e3) => change(
                  "hidden",
                  e3.target.checked ? d3.hidden.filter((t3) => t3 !== n2) : [...d3.hidden, n2]
                )
              }
            ),
            n2
          ] })) })
        ] }),
        /* @__PURE__ */ u3("div", { class: "actions", children: [
          /* @__PURE__ */ u3("button", { type: "button", onClick: close, children: "Cancel" }),
          /* @__PURE__ */ u3("button", { class: "primary", disabled: !!c3.busy, children: [
            /* @__PURE__ */ u3(Check, {}),
            k3 === "range" ? "Summarize" : k3 === "image" ? "Generate" : k3 === "craft" ? "Craft" : "Save"
          ] })
        ] })
      ]
    }
  );
}
function Review({ c: c3 }) {
  const { items, task, action } = c3.review;
  const [picks, set] = d2(() => items?.map(() => true));
  const list = items || action.wares;
  const selected = items?.filter((_3, i3) => picks[i3]);
  return /* @__PURE__ */ u3("section", { children: [
    /* @__PURE__ */ u3("h2", { children: task === "scene" ? "Review scene" : action?.name || "Choose loot" }),
    list ? list.map((i3, n2) => /* @__PURE__ */ u3("label", { class: "panel line", children: [
      items && /* @__PURE__ */ u3(
        "input",
        {
          type: "checkbox",
          checked: picks[n2],
          onChange: () => set(picks.map((p3, j3) => n2 === j3 ? !p3 : p3))
        }
      ),
      /* @__PURE__ */ u3("span", { children: [
        /* @__PURE__ */ u3("b", { children: clean(i3.name) }),
        /* @__PURE__ */ u3("small", { children: clean(i3.detail) })
      ] }),
      /* @__PURE__ */ u3("small", { children: [
        Number(i3.price || 0),
        " gold"
      ] })
    ] })) : /* @__PURE__ */ u3("div", { class: "panel", children: [
      Object.entries(action.value).filter(([, v3]) => typeof v3 === "string" && v3).map(([k3, v3]) => /* @__PURE__ */ u3("p", { children: [
        /* @__PURE__ */ u3("b", { children: k3 }),
        " \xB7 ",
        v3
      ] })),
      action.value.fields?.map((f4) => /* @__PURE__ */ u3("p", { children: [
        f4.name,
        " \xB7 ",
        f4.value
      ] })),
      action.thought && /* @__PURE__ */ u3("blockquote", { children: clean(action.thought, 1200) }),
      action.ambient && /* @__PURE__ */ u3("p", { children: clean(action.ambient, 750) }),
      action.people.map((p3) => /* @__PURE__ */ u3("p", { children: [
        p3.name,
        " \xB7 ",
        p3.status,
        " \xB7 Bond ",
        p3.bond
      ] }))
    ] }),
    /* @__PURE__ */ u3("div", { class: "actions", children: [
      /* @__PURE__ */ u3(
        "button",
        {
          onClick: () => {
            c3.review = null;
            c3.changed();
          },
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ u3(
        "button",
        {
          class: "primary",
          disabled: !!c3.busy || selected?.length === 0,
          onClick: () => c3.commit(items ? { type: "add", items: selected } : action),
          children: items ? "Take " + selected.length : "Confirm"
        }
      )
    ] })
  ] });
}

// src/art.jsx
function Vista({ night, weather = "" }) {
  const sky = night ? ["#232345", "#634d7b", "#e99277"] : ["#336765", "#79aca2", "#ffdb9c"];
  const peaks = night ? ["#825875", "#473853", "#302945", "#211e35"] : ["#809c88", "#467471", "#254d50", "#163838"];
  return /* @__PURE__ */ u3(
    "svg",
    {
      class: "vista",
      viewBox: "0 0 420 172",
      preserveAspectRatio: "xMidYMid slice",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ u3("defs", { children: [
          /* @__PURE__ */ u3("linearGradient", { id: "air", x2: "0", y2: "1", children: sky.map((color, i3) => /* @__PURE__ */ u3("stop", { offset: i3 * 0.4, "stop-color": color })) }),
          /* @__PURE__ */ u3("linearGradient", { id: "water", x2: "0", y2: "1", children: [
            /* @__PURE__ */ u3("stop", { "stop-color": sky[2] }),
            /* @__PURE__ */ u3("stop", { offset: "1", "stop-color": peaks[1] })
          ] }),
          /* @__PURE__ */ u3(
            "path",
            {
              id: "pine",
              d: "M0 0 -4 11 -2 10 -7 18 -4 17 -10 28 -1 26 -1 31 1 31 1 26 10 28 4 17 7 18 2 10 4 11Z"
            }
          )
        ] }),
        /* @__PURE__ */ u3("path", { fill: "url(#air)", d: "M0 0H420V172H0Z" }),
        /* @__PURE__ */ u3("circle", { cx: "265", cy: "62", r: "43", fill: "#fff4c1", opacity: ".13" }),
        /* @__PURE__ */ u3("circle", { cx: "265", cy: "62", r: "30", fill: "#ffebad" }),
        night && Array.from({ length: 50 }, (_3, i3) => /* @__PURE__ */ u3(
          "circle",
          {
            cx: i3 * 37 % 420,
            cy: i3 * 41 % 79,
            r: i3 % 3 === 0 ? 1 : 0.55,
            fill: "#fff5d3"
          }
        )),
        /* @__PURE__ */ u3(
          "path",
          {
            fill: "#ffebcf",
            opacity: ".5",
            d: "M135 45h81l-47-3-6-3-14 3zM274 56h103l-44-3-12-5-8 4zM33 29h99L97 26l-22-6-9 4z"
          }
        ),
        /* @__PURE__ */ u3(
          "path",
          {
            fill: peaks[0],
            d: "M0 94l50-32 30 6 49-24 58 46 31-24 30 20 22-8 37 17 62-55 51 34v80H0Z"
          }
        ),
        /* @__PURE__ */ u3(
          "path",
          {
            fill: "#fee6be",
            opacity: ".65",
            d: "m106 55 23-11 33 26-30-15 3 9-12-11zM348 59l21-19 24 16-23-7-11 12 3-9z"
          }
        ),
        /* @__PURE__ */ u3(
          "path",
          {
            fill: peaks[1],
            d: "M0 57l79 33 25-10 57 16 50-8 52 20 29-9 49-31 39-1 40-20v95H0Z"
          }
        ),
        /* @__PURE__ */ u3("path", { fill: "url(#water)", d: "M0 110H420V172H0Z" }),
        Array.from({ length: 24 }, (_3, i3) => /* @__PURE__ */ u3(
          "path",
          {
            stroke: "#ffebad",
            opacity: ".6",
            d: "M" + (159 + i3 * 47 % 148) + " " + (111 + i3 * 11 % 44) + "h" + (5 + i3 * 7 % 34)
          }
        )),
        /* @__PURE__ */ u3(
          "path",
          {
            fill: peaks[2],
            d: "M0 69l98 27 51 9 55 13L0 153ZM420 75l-92 20-26 15-50 21 168 28Z"
          }
        ),
        /* @__PURE__ */ u3("g", { fill: peaks[3], children: [
          /* @__PURE__ */ u3("path", { d: "M308 119V72h16v47zm-2-47 10-27 10 27zm17 36V81h18v27zm-3-27 13-10 12 10zM290 113V88h15v25zm-2-25 10-17 10 17z" }),
          /* @__PURE__ */ u3("path", { stroke: peaks[3], d: "M316 58V32" }),
          /* @__PURE__ */ u3("path", { d: "M316 32l18 5-18 4", fill: "#eb8654" }),
          /* @__PURE__ */ u3(
            "path",
            {
              fill: "#ffd087",
              d: "M314 78h4v8h-4zm14 9h3v5h-3zm7 0h3v5h-3zm-39 6h3v5h-3z"
            }
          ),
          /* @__PURE__ */ u3("path", { d: "M0 92Q118 157 194 147l62 25H0ZM420 82l-51 19-44 32-93 39h188Z" }),
          Array.from({ length: 65 }, (_3, i3) => {
            const x2 = i3 * 37 % 420;
            const edge = Math.min(x2, 420 - x2);
            const h3 = (0.6 + i3 % 5 * 0.26) * (1.3 - edge / 145);
            return h3 > 0.22 ? /* @__PURE__ */ u3(
              "use",
              {
                href: "#pine",
                transform: "translate(" + x2 + " " + (108 + edge * 0.37 - h3 * 30) + ") scale(" + h3 + ")"
              }
            ) : null;
          })
        ] }),
        /mist|haze|fog/i.test(weather) && /* @__PURE__ */ u3("g", { fill: "#c6e3df", opacity: ".2", children: [
          /* @__PURE__ */ u3("path", { d: "M0 82 Q90 70 212 86 T420 75V102H0Z" }),
          /* @__PURE__ */ u3("path", { d: "M0 107 Q110 86 285 109 T420 105V120H0Z" })
        ] }),
        /snow|blizzard/i.test(weather) && Array.from({ length: 90 }, (_3, i3) => /* @__PURE__ */ u3(
          "circle",
          {
            cx: i3 * 73 % 420,
            cy: i3 * 53 % 172,
            r: i3 % 4 === 0 ? 2 : 1,
            fill: "#edf7ff",
            opacity: ".75"
          }
        )),
        /rain|storm|drizzle/i.test(weather) && /* @__PURE__ */ u3("g", { stroke: "#b5ddeb", opacity: ".48", children: Array.from({ length: 86 }, (_3, i3) => /* @__PURE__ */ u3(
          "path",
          {
            d: "M" + i3 * 53 % 420 + " " + i3 * 37 % 172 + "l-3 8"
          }
        )) })
      ]
    }
  );
}

// src/style.css
var style_default = ':host {\n  display: block;\n  min-width: 0;\n  color-scheme: dark;\n  --ink: #f4efdf;\n  --muted: #acbdb7;\n  --line: #354949;\n  --paper: #192c2c;\n  --gold: #f4ca88;\n  --mint: #8bd1b6;\n  --base: #102020;\n  font:\n    14px/1.48 ui-sans-serif,\n    system-ui,\n    sans-serif;\n  text-align: left;\n  color: var(--ink);\n  letter-spacing: normal;\n}\n* {\n  box-sizing: border-box;\n  min-width: 0;\n  overflow-wrap: anywhere;\n  scrollbar-width: thin;\n  scrollbar-color: #4d6762 transparent;\n}\n.book {\n  display: flex;\n  flex-direction: column;\n  isolation: isolate;\n  overflow: hidden;\n  border: 1px solid var(--line);\n  border-radius: 16px;\n  height: var(--room, 78dvh);\n  background: var(--base);\n  container-type: inline-size;\n}\nheader,\nnav,\n.line,\n.actions,\n.muted,\n.brand,\nh3,\n.toggle,\naside,\n.focus,\n.legend small {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\nheader,\nnav,\naside {\n  flex: none;\n  padding: 9px 12px;\n  background: #152626;\n}\nheader {\n  border-bottom: 1px solid var(--line);\n}\nheader div,\n.focus span {\n  flex: 1;\n}\nheader strong,\nh2,\n.legend strong {\n  font:\n    500 23px/1.14 Georgia,\n    serif;\n  display: block;\n  color: var(--ink);\n}\nheader small,\n.focus small {\n  font:\n    700 10px/1.45 system-ui,\n    sans-serif;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: var(--gold);\n}\nheader strong {\n  font-size: 21px;\n}\nheader small {\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n.brand svg {\n  width: 36px;\n  height: 36px;\n  color: var(--gold);\n  stroke-width: 1.25;\n}\nmain {\n  padding: 14px;\n  min-height: 0;\n  flex: 1;\n  overflow: auto;\n  overscroll-behavior: contain;\n  scroll-padding: 12px;\n}\nmain > * + *,\nform > * + *,\nsection > * + * {\n  margin-top: 12px;\n}\nnav {\n  border-top: 1px solid var(--line);\n  justify-content: space-evenly;\n  gap: 2px;\n  padding: 6px 6px max(6px, env(safe-area-inset-bottom, 0px));\n}\nsvg:not(.vista) {\n  width: 18px;\n  height: 18px;\n  flex: none;\n  stroke-width: 1.75;\n}\n.brand svg:not(.vista) {\n  width: 34px;\n  height: 34px;\n}\nbutton,\ninput,\nselect,\ntextarea {\n  font: inherit;\n  color: inherit;\n  padding: 9px 12px;\n  background: #233938;\n  border: 1px solid #405755;\n  border-radius: 10px;\n  min-height: 44px;\n  max-width: 100%;\n}\nbutton {\n  display: inline-flex;\n  justify-content: center;\n  align-items: center;\n  gap: 7px;\n  cursor: pointer;\n  font-size: 13px;\n  font-weight: 600;\n  touch-action: manipulation;\n}\nbutton:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\nbutton:hover:not(:disabled) {\n  border-color: var(--mint);\n  filter: brightness(1.12);\n}\nbutton:active:not(:disabled) {\n  filter: brightness(0.87);\n}\n:focus-visible {\n  outline: 2px solid var(--gold);\n  outline-offset: 1px;\n}\nheader button,\nnav button,\n.bubble button {\n  background: transparent;\n  border-color: transparent;\n  color: var(--muted);\n  padding: 6px;\n  min-width: 40px;\n}\nnav button {\n  flex: 1;\n  flex-direction: column;\n  gap: 3px;\n  min-height: 48px;\n  min-width: 0;\n  font-size: 11px;\n  padding: 4px 0;\n}\nnav button.here {\n  background: #284642;\n  color: #a9e5c9;\n}\nbutton.primary {\n  background: var(--gold);\n  border-color: transparent;\n  color: #34281b;\n}\nbutton.danger {\n  color: #fac1b6;\n  border-color: #994f4a;\n}\nbutton[aria-label="Remove"] {\n  color: #e9a591;\n}\nsmall,\n.muted,\np {\n  color: var(--muted);\n}\nsmall {\n  display: block;\n  font:\n    400 12px/1.5 system-ui,\n    sans-serif;\n}\nh2,\nh3,\np,\nblockquote {\n  margin: 0;\n}\nh3 {\n  font-size: 16px;\n  line-height: 1.35;\n  font-weight: 600;\n}\np,\nblockquote {\n  white-space: pre-wrap;\n}\nblockquote {\n  border-left: 2px solid var(--gold);\n  padding-left: 10px;\n  font:\n    italic 17px/1.45 Georgia,\n    serif;\n}\n.line {\n  justify-content: space-between;\n}\n.line > button {\n  flex-shrink: 0;\n}\n.actions {\n  flex-wrap: wrap;\n}\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(132px, 100%), 1fr));\n  gap: 9px;\n}\n.panel,\n.bubble,\n.health,\n.focus,\n.tile,\n.empty {\n  background: var(--paper);\n  border-radius: 13px;\n  padding: 13px;\n  border: 1px solid var(--line);\n}\n.tile {\n  text-align: left;\n  justify-content: flex-start;\n  padding: 13px 11px;\n  gap: 10px;\n  min-height: 70px;\n  font-size: 14px;\n}\n.tile svg:not(.vista) {\n  width: 22px;\n  height: 22px;\n  color: var(--gold);\n}\n.tile:nth-child(4n + 2) svg,\n.tile:nth-child(4n + 3) svg {\n  color: var(--mint);\n}\n.tile small {\n  margin-top: 3px;\n}\n.empty {\n  padding: 21px;\n  line-height: 1.6;\n  border-style: dashed;\n}\n.focus {\n  width: 100%;\n  justify-content: flex-start;\n  text-align: left;\n  color: #ffdcaa;\n  background: #352f25;\n  border-color: #524737;\n}\n.log {\n  font-size: 13px;\n  border-left: 2px solid var(--line);\n  padding-left: 9px;\n  margin-top: 6px;\n}\n.cover {\n  display: block;\n  position: relative;\n  padding: 0;\n  width: 100%;\n  border-radius: 14px;\n  border: 0;\n  text-align: left;\n  overflow: hidden;\n}\n.cover .vista {\n  position: absolute;\n  inset: 0;\n  height: 100%;\n  border-radius: 0;\n}\n.vista {\n  width: 100%;\n  height: clamp(150px, 48cqw, 215px);\n  border-radius: 12px;\n  display: block;\n}\n.ribbon {\n  display: inline-flex;\n  position: relative;\n  gap: 6px;\n  padding: 5px 10px;\n  align-items: center;\n  margin: 11px 0 38px 11px;\n  background: #0c1d20b0;\n  color: #fff6e2;\n  border-radius: 20px;\n  font-size: 11px;\n}\n.legend {\n  position: relative;\n  display: block;\n  padding: 24px 16px 14px;\n  background: linear-gradient(transparent, #071a1bea);\n}\n.legend strong {\n  font-size: 25px;\n  text-shadow: 0 1px 4px #071c1e8f;\n}\n.legend small {\n  color: #e5eee6;\n  justify-content: space-between;\n  margin-top: 4px;\n}\n.health {\n  display: grid;\n  width: 100%;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n  padding: 12px;\n}\n.meter {\n  font-size: 12px;\n  color: var(--muted);\n  font-weight: 500;\n}\n.meter b {\n  color: var(--ink);\n  font-variant-numeric: tabular-nums;\n}\n.meter > div + div {\n  height: 6px;\n  background: #364a48;\n  border-radius: 6px;\n  overflow: hidden;\n  margin-top: 6px;\n}\n.meter i {\n  display: block;\n  background: var(--mint);\n  height: 100%;\n  border-radius: 6px;\n}\n.hp i {\n  background: #ed947e;\n}\n.mana i {\n  background: #84b9e9;\n}\n.energy i {\n  background: #f1c477;\n}\n.row {\n  border-top: 1px solid var(--line);\n  padding-top: 10px;\n}\nlabel {\n  display: block;\n  color: #d0ded6;\n  font-weight: 550;\n  font-size: 13px;\n}\ninput:not([type="checkbox"]),\nselect,\ntextarea {\n  width: 100%;\n  font-size: 16px;\n  background: #0c1a1b;\n  color: var(--ink);\n  font-weight: 400;\n}\nlabel :is(select, textarea, input:not([type="checkbox"])) {\n  margin-top: 5px;\n}\ntextarea {\n  resize: vertical;\n  min-height: 80px;\n}\ninput[type="checkbox"] {\n  accent-color: var(--mint);\n  width: 21px;\n  height: 21px;\n  min-height: 21px;\n  margin: 0;\n  flex: none;\n}\n.toggle {\n  min-height: 44px;\n  cursor: pointer;\n}\nform .actions,\n.panel > .actions {\n  margin-top: 13px;\n}\nform > .actions {\n  position: sticky;\n  bottom: -14px;\n  background: var(--base);\n  padding: 10px 0;\n  border-top: 1px solid var(--line);\n}\nform > .actions button {\n  flex: 1;\n}\naside {\n  font-size: 12px;\n  color: var(--mint);\n  background: #203c37;\n  max-height: 25%;\n  overflow: auto;\n}\naside.issue {\n  color: #ffbca9;\n  background: #422d29;\n}\naside button {\n  margin-left: auto;\n  flex: none;\n  font-size: 11px;\n  min-height: 34px;\n}\nimg {\n  display: block;\n  border-radius: 8px;\n  width: 100%;\n  height: auto;\n}\n.bubble {\n  width: 88%;\n  border-bottom-left-radius: 3px;\n}\n.bubble.mine {\n  background: #22463f;\n  margin-left: auto;\n  border-radius: 13px 13px 3px;\n}\n.bubble p {\n  color: var(--ink);\n}\n.bubble button {\n  padding: 3px;\n  min-height: 38px;\n}\n.chess,\n.sea,\n.nine {\n  display: grid;\n  grid-template-columns: repeat(8, 1fr);\n  gap: 0;\n  overflow: hidden;\n  border-radius: 6px;\n  max-width: 420px;\n  margin-inline: auto;\n}\n.chess button,\n.sea button,\n.nine button {\n  min-height: 0;\n  aspect-ratio: 1;\n  padding: 0;\n  border-radius: 0;\n  border: 0;\n  background: #f5d9ac;\n  color: #192b2b;\n  font: normal min(7.6cqw, 42px) serif;\n}\n.chess .dark {\n  background: #7e9e8f;\n}\n.chess [data-hit="true"] {\n  box-shadow: inset 0 0 0 3px #bc652b;\n}\n.sea {\n  grid-template-columns: repeat(6, 1fr);\n  gap: 3px;\n}\n.nine {\n  grid-template-columns: repeat(3, 1fr);\n  gap: 5px;\n}\n.nine button,\n.sea button {\n  border-radius: 6px;\n  background: #335456;\n  color: #fff;\n}\n@container (max-width:340px) {\n  main {\n    padding: 9px;\n  }\n  .tile {\n    gap: 6px;\n    font-size: 13px;\n    padding: 9px;\n  }\n  .grid {\n    grid-template-columns: 1fr 1fr;\n  }\n  .health {\n    padding: 8px;\n    gap: 7px;\n  }\n  .meter .line {\n    flex-wrap: wrap;\n    gap: 3px;\n  }\n  header {\n    padding: 6px;\n  }\n  header strong {\n    font-size: 18px;\n  }\n}\n@media (max-height: 480px) {\n  header {\n    padding-block: 2px;\n  }\n  nav button {\n    min-height: 40px;\n  }\n  nav button span {\n    display: none;\n  }\n  nav {\n    padding: 2px;\n  }\n  header small {\n    display: none;\n  }\n}\naside:empty {\n  display: none;\n}\n.book {\n  container-type: size;\n}\n@container (max-height:390px) {\n  form > .actions {\n    position: static;\n  }\n  header {\n    padding-block: 2px;\n  }\n  header small,\n  nav button span {\n    display: none;\n  }\n  nav button {\n    min-height: 40px;\n  }\n  nav {\n    padding: 2px;\n  }\n  aside {\n    padding-block: 3px;\n  }\n}\n.line.contact > button:first-child,\n.line > button:has(+ button) {\n  flex-shrink: 1;\n}\n.line > button[aria-label="Remove"],\n.line > button[aria-label="Edit"] {\n  flex: none;\n}\n';

// src/app.jsx
var countLabel = (count, word) => count + " " + word + (count === 1 ? "" : "s");
var glyph = {
  Home: Compass,
  Inventory: Backpack,
  Quests: ScrollText,
  Market: Store,
  Atlas: Map2,
  Cast: Users,
  Journal: BookOpen,
  Phone,
  Hero: Heart,
  Dungeon: Swords,
  Games: Dices,
  Settings,
  Tools: Menu,
  Scene: CloudSun
};
var icon = (n2) => {
  const Icon2 = glyph[n2];
  return /* @__PURE__ */ u3(Icon2, {});
};
var enabled = (c3, key) => !c3.state.prefs.hidden.includes(key);
var label = {
  hp: "Health",
  mana: "Mana",
  energy: "Energy",
  hunger: "Fullness"
};
var sceneLine = (x2) => [x2.date, x2.time, x2.weather, x2.occasion].filter(Boolean).join(" \xB7 ");
function Meter({ name: name2, value, tone }) {
  return /* @__PURE__ */ u3("div", { class: "meter " + tone, children: [
    /* @__PURE__ */ u3("div", { class: "line", children: [
      /* @__PURE__ */ u3("span", { children: name2 }),
      /* @__PURE__ */ u3("b", { children: value })
    ] }),
    /* @__PURE__ */ u3("div", { children: /* @__PURE__ */ u3("i", { style: { width: value + "%" } }) })
  ] });
}
function AI({ c: c3, task, children, m: m3, need = false }) {
  return /* @__PURE__ */ u3(
    "button",
    {
      disabled: !!c3.busy || need && !c3.latest,
      onClick: () => c3.ai(task, m3),
      children: [
        /* @__PURE__ */ u3(Sparkles, {}),
        children
      ]
    }
  );
}
function Remove({ c: c3, list, item: item2 }) {
  return /* @__PURE__ */ u3(
    "button",
    {
      "aria-label": "Remove",
      onClick: () => c3.edit("delete", {
        list,
        id: item2.id,
        label: item2.name || item2.title || "entry"
      }),
      children: /* @__PURE__ */ u3(Trash2, {})
    }
  );
}
function Edit({ c: c3, kind, value }) {
  return /* @__PURE__ */ u3("button", { "aria-label": "Edit", onClick: () => c3.edit(kind, value), children: /* @__PURE__ */ u3(PenLine, {}) });
}
function Draft({ c: c3, text }) {
  return /* @__PURE__ */ u3("button", { onClick: () => c3.stage(text), children: [
    /* @__PURE__ */ u3(Send, {}),
    "Draft"
  ] });
}
function New({ c: c3, kind, children, value }) {
  return /* @__PURE__ */ u3("button", { class: "primary", onClick: () => c3.edit(kind, value), children: [
    /* @__PURE__ */ u3(Plus, {}),
    children
  ] });
}
function Empty({ children }) {
  return /* @__PURE__ */ u3("p", { class: "empty", children });
}
function Tools({ c: c3 }) {
  const s3 = c3.state;
  const detail = {
    Inventory: countLabel(s3.bag.length, "item"),
    Quests: s3.quests.filter((q2) => q2.status === "active").length + " active",
    Market: countLabel(s3.vendors.length, "shop"),
    Atlas: countLabel(s3.places.length, "place"),
    Dungeon: s3.run ? "Floor " + s3.run.floor : "Dream trial",
    Cast: s3.cast.length === 1 ? "1 person" : s3.cast.length + " people",
    Hero: "Level " + (1 + Math.floor(s3.hero.xp / 100)),
    Journal: s3.notes.length === 1 ? "1 entry" : s3.notes.length + " entries",
    Phone: countLabel(s3.threads.length, "chat"),
    Games: names.length + " games",
    Scene: countLabel(s3.cards.length, "scene")
  };
  return /* @__PURE__ */ u3("div", { class: "grid", children: ["Scene", ...modules].filter((n2) => enabled(c3, n2)).map((n2) => /* @__PURE__ */ u3("button", { class: "tile", onClick: () => c3.go(n2), children: [
    icon(n2),
    /* @__PURE__ */ u3("span", { children: [
      n2,
      /* @__PURE__ */ u3("small", { children: detail[n2] })
    ] })
  ] })) });
}
function Home({ c: c3 }) {
  const s3 = c3.state, x2 = s3.scene, q2 = s3.quests.find((q3) => q3.status === "active"), night = /night|evening|midnight|dusk|\b(2[0-3]|0[0-4]):/i.test(x2.time);
  return /* @__PURE__ */ u3(S, { children: [
    /* @__PURE__ */ u3("button", { class: "cover", onClick: () => c3.go("Scene"), children: [
      /* @__PURE__ */ u3(Vista, { night, weather: x2.weather }),
      /* @__PURE__ */ u3("span", { class: "ribbon", children: [
        night ? /* @__PURE__ */ u3(Moon, {}) : /* @__PURE__ */ u3(Sun, {}),
        x2.time || "Current scene"
      ] }),
      /* @__PURE__ */ u3("span", { class: "legend", children: [
        /* @__PURE__ */ u3("strong", { children: x2.location || c3.card.name || "Your adventure" }),
        /* @__PURE__ */ u3("small", { children: [
          [x2.date, x2.weather, x2.present].filter(Boolean).join(" \xB7 ") || "Set location, weather and cast",
          " ",
          /* @__PURE__ */ u3(ChevronRight, {})
        ] })
      ] })
    ] }),
    enabled(c3, "Hero") && /* @__PURE__ */ u3("button", { class: "health", onClick: () => c3.go("Hero"), children: [
      /* @__PURE__ */ u3(Meter, { name: "Health", value: s3.hero.hp, tone: "hp" }),
      /* @__PURE__ */ u3(Meter, { name: "Mana", value: s3.hero.mana, tone: "mana" }),
      /* @__PURE__ */ u3(Meter, { name: "Energy", value: s3.hero.energy, tone: "energy" })
    ] }),
    enabled(c3, "Journal") && x2.date && s3.notes.filter(
      (n2) => ["Reminder", "Event"].includes(n2.kind) && n2.date === x2.date
    ).map((n2) => /* @__PURE__ */ u3("button", { class: "focus", onClick: () => c3.edit("note", n2), children: [
      /* @__PURE__ */ u3(Clock, {}),
      /* @__PURE__ */ u3("span", { children: [
        /* @__PURE__ */ u3("small", { children: [
          n2.kind,
          " \xB7 ",
          x2.date
        ] }),
        n2.title
      ] }),
      /* @__PURE__ */ u3(ChevronRight, {})
    ] })),
    q2 && enabled(c3, "Quests") && /* @__PURE__ */ u3("button", { class: "focus", onClick: () => c3.go("Quests"), children: [
      /* @__PURE__ */ u3(ScrollText, {}),
      /* @__PURE__ */ u3("span", { children: [
        /* @__PURE__ */ u3("small", { children: "Active quest" }),
        q2.name
      ] }),
      /* @__PURE__ */ u3(ChevronRight, {})
    ] }),
    /* @__PURE__ */ u3("div", { class: "line", children: [
      /* @__PURE__ */ u3("h3", { children: "Campaign" }),
      /* @__PURE__ */ u3("span", { class: "muted", children: [
        /* @__PURE__ */ u3(Coins, {}),
        " ",
        s3.coins,
        " gold"
      ] })
    ] }),
    /* @__PURE__ */ u3(Tools, { c: c3 }),
    !s3.revision && /* @__PURE__ */ u3("p", { children: "Manual play is ready. Sparkle actions use your Lumiverse model. New replies are analyzed only if you turn it on in Settings." }),
    !!s3.log.length && /* @__PURE__ */ u3(S, { children: [
      /* @__PURE__ */ u3("h3", { children: "Recent activity" }),
      s3.log.slice(0, 6).map((l3) => /* @__PURE__ */ u3("p", { class: "log", children: l3 }))
    ] })
  ] });
}
function Scene({ c: c3 }) {
  const { scene: x2, cards, art } = c3.state;
  const current = c3.turns.find((t3) => t3.id === c3.focus) || c3.latest;
  return /* @__PURE__ */ u3(S, { children: [
    /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("div", { class: "line", children: [
        /* @__PURE__ */ u3("h2", { children: x2.location || "Current scene" }),
        /* @__PURE__ */ u3(Edit, { c: c3, kind: "scene" })
      ] }),
      /* @__PURE__ */ u3("p", { children: sceneLine(x2) || "Add a time, weather and special date, or read them from a reply." }),
      x2.present && /* @__PURE__ */ u3("p", { children: [
        "Present \xB7 ",
        x2.present
      ] }),
      x2.mood && /* @__PURE__ */ u3("p", { children: x2.mood }),
      x2.fields?.map((f4) => /* @__PURE__ */ u3("p", { children: [
        f4.name,
        " \xB7 ",
        f4.value
      ] })),
      /* @__PURE__ */ u3("button", { onClick: () => c3.edit("image"), children: [
        /* @__PURE__ */ u3(Image, {}),
        "Create illustration"
      ] })
    ] }),
    current ? /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("small", { children: "Selected reply" }),
      /* @__PURE__ */ u3("p", { children: current.content.slice(-380) }),
      /* @__PURE__ */ u3("div", { class: "actions", children: [
        /* @__PURE__ */ u3(AI, { c: c3, task: "scene", m: current, children: "Read scene" }),
        enabled(c3, "Inventory") && /* @__PURE__ */ u3(AI, { c: c3, task: "loot", m: current, children: "Find loot" }),
        /* @__PURE__ */ u3(AI, { c: c3, task: "thought", m: current, children: "Thought" }),
        /* @__PURE__ */ u3(AI, { c: c3, task: "living", m: current, children: "Cast dialogue" })
      ] }),
      c3.focus && /* @__PURE__ */ u3(
        "button",
        {
          onClick: () => {
            c3.focus = null;
            c3.changed();
          },
          children: "Use latest reply"
        }
      )
    ] }) : /* @__PURE__ */ u3(Empty, { children: "Open a chat with a character reply to analyze it." }),
    cards.map((r3) => /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("div", { class: "line", children: [
        /* @__PURE__ */ u3("h3", { children: r3.scene.location || "Scene record" }),
        /* @__PURE__ */ u3(Remove, { c: c3, list: "cards", item: r3 })
      ] }),
      /* @__PURE__ */ u3("p", { children: sceneLine(r3.scene) }),
      /* @__PURE__ */ u3("p", { children: r3.text }),
      r3.thought && /* @__PURE__ */ u3("blockquote", { children: r3.thought }),
      r3.ambient && /* @__PURE__ */ u3(S, { children: [
        /* @__PURE__ */ u3("p", { children: r3.ambient }),
        /* @__PURE__ */ u3(Draft, { c: c3, text: r3.ambient })
      ] })
    ] })),
    art.map((a3) => /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("img", { alt: a3.name, src: a3.url }),
      /* @__PURE__ */ u3("div", { class: "line", children: [
        /* @__PURE__ */ u3("small", { children: a3.name }),
        /* @__PURE__ */ u3(Remove, { c: c3, list: "art", item: a3 })
      ] })
    ] }))
  ] });
}
function Hero({ c: c3 }) {
  const { hero: h3, roll } = c3.state;
  return /* @__PURE__ */ u3(S, { children: [
    /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("div", { class: "line", children: [
        /* @__PURE__ */ u3("h2", { children: [
          "Level ",
          Math.floor(h3.xp / 100) + 1,
          " \xB7 ",
          h3.xp,
          " XP"
        ] }),
        /* @__PURE__ */ u3(Edit, { c: c3, kind: "hero" })
      ] }),
      /* @__PURE__ */ u3("div", { class: "grid", children: metrics.map((k3) => /* @__PURE__ */ u3(Meter, { name: label[k3], value: h3[k3], tone: k3 })) }),
      /* @__PURE__ */ u3("div", { class: "actions", children: [
        /* @__PURE__ */ u3("button", { onClick: () => c3.commit({ type: "rest" }), children: [
          /* @__PURE__ */ u3(Moon, {}),
          "Rest"
        ] }),
        /* @__PURE__ */ u3("button", { onClick: () => c3.commit({ type: "tick" }), children: [
          /* @__PURE__ */ u3(Clock, {}),
          "Next turn"
        ] })
      ] }),
      h3.effects.map((e3) => /* @__PURE__ */ u3("p", { children: [
        e3.name,
        " \xB7 ",
        e3.turns,
        " turns left"
      ] })),
      /* @__PURE__ */ u3(New, { c: c3, kind: "effect", children: "Effect" })
    ] }),
    /* @__PURE__ */ u3("div", { class: "line", children: [
      /* @__PURE__ */ u3("h3", { children: "Skills" }),
      /* @__PURE__ */ u3(New, { c: c3, kind: "skill", children: "Learn" })
    ] }),
    h3.skills.map((k3) => /* @__PURE__ */ u3("div", { class: "line", children: [
      /* @__PURE__ */ u3("button", { onClick: () => c3.commit({ type: "roll", id: k3.id }), children: [
        /* @__PURE__ */ u3(Dices, {}),
        k3.name,
        " \xB7 ",
        k3.cost,
        " MP"
      ] }),
      /* @__PURE__ */ u3(Edit, { c: c3, kind: "skill", value: k3 })
    ] })),
    /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("h3", { children: "Dice" }),
      /* @__PURE__ */ u3("div", { class: "actions", children: [4, 6, 8, 10, 12, 20, 100].map((n2) => /* @__PURE__ */ u3("button", { onClick: () => c3.commit({ type: "roll", faces: n2 }), children: [
        "d",
        n2
      ] })) }),
      roll && /* @__PURE__ */ u3("div", { class: "line", children: [
        /* @__PURE__ */ u3("h2", { children: [
          roll.value,
          " ",
          roll.bonus ? " + (" + roll.bonus + ")" : "",
          " =",
          " ",
          roll.total
        ] }),
        /* @__PURE__ */ u3(
          Draft,
          {
            c: c3,
            text: "I rolled " + roll.total + " on a d" + roll.faces + " check."
          }
        )
      ] })
    ] })
  ] });
}
function Inventory({ c: c3 }) {
  const [query, setQuery] = d2("");
  const s3 = c3.state;
  return /* @__PURE__ */ u3(S, { children: [
    /* @__PURE__ */ u3("div", { class: "line", children: [
      /* @__PURE__ */ u3("strong", { children: [
        weight(s3),
        " / ",
        s3.capacity,
        " kg"
      ] }),
      /* @__PURE__ */ u3("span", { class: "muted", children: [
        /* @__PURE__ */ u3(Coins, {}),
        s3.coins
      ] })
    ] }),
    /* @__PURE__ */ u3("div", { class: "actions", children: [
      /* @__PURE__ */ u3(New, { c: c3, kind: "add", children: "Item" }),
      /* @__PURE__ */ u3(AI, { c: c3, task: "starter", children: "Starting gear" }),
      /* @__PURE__ */ u3(AI, { c: c3, task: "loot", need: true, children: "Loot" }),
      /* @__PURE__ */ u3("button", { disabled: s3.bag.length < 2, onClick: () => c3.edit("craft"), children: "Craft" })
    ] }),
    s3.bag.length === 0 && /* @__PURE__ */ u3(Empty, { children: "Your pack is empty. Add items by hand or look for loot in a character reply." }),
    (s3.bag.length >= 5 || query) && /* @__PURE__ */ u3(
      "input",
      {
        type: "search",
        "aria-label": "Search inventory",
        value: query,
        placeholder: "Find an item or type",
        onInput: (e3) => setQuery(e3.target.value)
      }
    ),
    s3.bag.filter(
      (i3) => [i3.name, i3.kind, i3.slot].join(" ").toLowerCase().includes(query.toLowerCase())
    ).map((i3) => {
      const act = (action) => () => c3.commit({ type: "gear", id: i3.id, action });
      return /* @__PURE__ */ u3("section", { class: "panel", children: [
        /* @__PURE__ */ u3("div", { class: "line", children: [
          /* @__PURE__ */ u3("h3", { children: [
            i3.equipped && /* @__PURE__ */ u3(Shield, {}),
            " ",
            i3.name
          ] }),
          /* @__PURE__ */ u3("small", { children: [
            i3.weight,
            " kg"
          ] }),
          /* @__PURE__ */ u3(Edit, { c: c3, kind: "add", value: i3 })
        ] }),
        /* @__PURE__ */ u3("small", { children: [
          i3.kind,
          " \xB7 Power ",
          i3.power,
          " \xB7 ",
          i3.price,
          " gold"
        ] }),
        i3.detail && /* @__PURE__ */ u3("p", { children: i3.detail }),
        i3.kind === "Gear" && /* @__PURE__ */ u3(
          Meter,
          {
            name: i3.slot || "Weapon",
            value: i3.condition,
            tone: "energy"
          }
        ),
        /* @__PURE__ */ u3("div", { class: "actions", children: [
          i3.kind === "Gear" && /* @__PURE__ */ u3("button", { onClick: act("equip"), children: i3.equipped ? "Unequip" : "Equip" }),
          /* @__PURE__ */ u3("button", { onClick: act("use"), children: "Use & draft" }),
          i3.condition < 100 && /* @__PURE__ */ u3("button", { onClick: act("repair"), children: [
            "Repair \xB7 ",
            Math.ceil((100 - i3.condition) / 10)
          ] }),
          /* @__PURE__ */ u3("button", { onClick: act("sell"), children: [
            "Sell \xB7 ",
            Math.floor(i3.price * i3.condition / 200)
          ] })
        ] })
      ] }, i3.id);
    })
  ] });
}
function Quests({ c: c3 }) {
  return /* @__PURE__ */ u3(S, { children: [
    /* @__PURE__ */ u3("div", { class: "actions", children: [
      /* @__PURE__ */ u3(New, { c: c3, kind: "quest", children: "Quest" }),
      /* @__PURE__ */ u3(AI, { c: c3, task: "quest", children: "Find event" })
    ] }),
    !c3.state.quests.length && /* @__PURE__ */ u3(Empty, { children: "Add an objective or ask your model for an event. Complete a quest to collect gold and XP." }),
    c3.state.quests.slice().reverse().map((q2) => /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("div", { class: "line", children: [
        /* @__PURE__ */ u3("small", { children: [
          q2.status,
          " \xB7 ",
          q2.reward,
          " gold"
        ] }),
        /* @__PURE__ */ u3(Remove, { c: c3, item: q2, list: "quests" })
      ] }),
      /* @__PURE__ */ u3("h3", { children: q2.name }),
      /* @__PURE__ */ u3("p", { children: q2.detail }),
      q2.status !== "complete" && /* @__PURE__ */ u3("button", { onClick: () => c3.commit({ type: "advance", id: q2.id }), children: [
        /* @__PURE__ */ u3(Check, {}),
        q2.status === "active" ? "Complete" : "Accept & draft"
      ] })
    ] }))
  ] });
}
function Market({ c: c3 }) {
  const s3 = c3.state;
  return /* @__PURE__ */ u3(S, { children: [
    /* @__PURE__ */ u3("div", { class: "actions", children: [
      /* @__PURE__ */ u3(New, { c: c3, kind: "vendor", children: "Merchant" }),
      /* @__PURE__ */ u3(AI, { c: c3, task: "vendor", children: "Generate store" })
    ] }),
    /* @__PURE__ */ u3("p", { children: [
      s3.coins,
      " gold \xB7 Sell, craft and repair in Inventory."
    ] }),
    s3.vendors.map((v3) => /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("div", { class: "line", children: [
        /* @__PURE__ */ u3("h2", { children: v3.name }),
        /* @__PURE__ */ u3(Remove, { c: c3, list: "vendors", item: v3 })
      ] }),
      v3.wares.map((i3) => /* @__PURE__ */ u3("div", { class: "line row", children: [
        /* @__PURE__ */ u3("span", { children: [
          i3.name,
          /* @__PURE__ */ u3("small", { children: [
            i3.kind,
            " \xB7 ",
            i3.weight,
            " kg"
          ] })
        ] }),
        /* @__PURE__ */ u3(
          "button",
          {
            onClick: () => c3.commit({ type: "buy", id: v3.id, other: i3.id }),
            children: [
              "Buy \xB7 ",
              i3.price
            ]
          }
        )
      ] }))
    ] }))
  ] });
}
function Atlas({ c: c3 }) {
  const places = c3.state.places;
  return /* @__PURE__ */ u3(S, { children: [
    /* @__PURE__ */ u3("div", { class: "actions", children: [
      /* @__PURE__ */ u3(New, { c: c3, kind: "place", children: "Place" }),
      /* @__PURE__ */ u3(AI, { c: c3, task: "place", children: "Explore" })
    ] }),
    !places.length && /* @__PURE__ */ u3(Empty, { children: "Map a room, district or region. Add a key item to lock the route. Traveling advances one turn." }),
    [...new Set(places.map((p3) => p3.region))].map((region) => /* @__PURE__ */ u3(S, { children: [
      /* @__PURE__ */ u3("h3", { children: [
        /* @__PURE__ */ u3(Mountain, {}),
        region || "Local area"
      ] }),
      places.filter((a3) => a3.region === region).map((p3) => /* @__PURE__ */ u3("section", { class: "panel", children: [
        /* @__PURE__ */ u3("div", { class: "line", children: [
          /* @__PURE__ */ u3("strong", { children: [p3.area, p3.name].filter(Boolean).join(" / ") }),
          /* @__PURE__ */ u3(Edit, { c: c3, kind: "place", value: p3 })
        ] }),
        /* @__PURE__ */ u3("p", { children: p3.detail }),
        /* @__PURE__ */ u3("small", { children: [
          p3.present,
          " ",
          p3.key && " \xB7 Needs " + p3.key
        ] }),
        /* @__PURE__ */ u3("div", { class: "line", children: [
          /* @__PURE__ */ u3(
            "button",
            {
              onClick: () => c3.commit({ type: "travel", id: p3.id }),
              children: [
                /* @__PURE__ */ u3(MapPin, {}),
                "Travel & draft"
              ]
            }
          ),
          /* @__PURE__ */ u3(Remove, { c: c3, list: "places", item: p3 })
        ] })
      ] }))
    ] }))
  ] });
}
function Dungeon({ c: c3 }) {
  const { run: r3, hero: h3 } = c3.state;
  return /* @__PURE__ */ u3(S, { children: [
    /* @__PURE__ */ u3(Vista, { night: true }),
    /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("h2", { children: r3 ? "Floor " + r3.floor + " \xB7 " + r3.enemy : "The dreaming vault" }),
      r3 ? /* @__PURE__ */ u3("p", { children: [
        "Enemy HP ",
        r3.hp,
        " \xB7 Unbanked gold ",
        r3.purse
      ] }) : /* @__PURE__ */ u3("p", { children: "Fight for gold and XP. Escape to keep your purse. Defeat costs unbanked gold. Combat wears down equipped gear." }),
      /* @__PURE__ */ u3("div", { class: "grid", children: [
        /* @__PURE__ */ u3(Meter, { name: "Health", value: h3.hp, tone: "hp" }),
        /* @__PURE__ */ u3(Meter, { name: "Mana", value: h3.mana, tone: "mana" })
      ] }),
      /* @__PURE__ */ u3("div", { class: "actions", children: (r3 ? ["strike", "guard", "spell", "leave"] : ["enter"]).map(
        (move) => /* @__PURE__ */ u3("button", { onClick: () => c3.commit({ type: "dungeon", move }), children: {
          strike: "Strike",
          spell: "Spell \xB7 12 MP",
          guard: "Guard",
          leave: "Escape",
          enter: "Enter dungeon"
        }[move] })
      ) }),
      /* @__PURE__ */ u3("p", { children: c3.state.log[0] })
    ] })
  ] });
}
function Cast({ c: c3 }) {
  return /* @__PURE__ */ u3(S, { children: [
    /* @__PURE__ */ u3("div", { class: "actions", children: [
      /* @__PURE__ */ u3(New, { c: c3, kind: "cast", children: "Character" }),
      /* @__PURE__ */ u3(AI, { c: c3, task: "cast", children: "Read card" })
    ] }),
    !c3.state.cast.length && /* @__PURE__ */ u3(Empty, { children: "Build character profiles with personal stats, relationships and acting notes." }),
    c3.state.cast.map((p3) => /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("div", { class: "line", children: [
        /* @__PURE__ */ u3("h2", { children: p3.name }),
        /* @__PURE__ */ u3(Edit, { c: c3, kind: "cast", value: p3 })
      ] }),
      /* @__PURE__ */ u3("small", { children: [p3.role, p3.place, p3.status].filter(Boolean).join(" \xB7 ") }),
      /* @__PURE__ */ u3(Meter, { name: "Bond", value: p3.bond, tone: "hp" }),
      p3.stats.map((t3) => /* @__PURE__ */ u3(Meter, { name: t3.name, value: t3.value, tone: "mana" })),
      /* @__PURE__ */ u3("p", { children: p3.lens }),
      /* @__PURE__ */ u3("div", { class: "line", children: [
        enabled(c3, "Phone") && /* @__PURE__ */ u3(
          "button",
          {
            onClick: () => {
              c3.go("Phone");
              c3.edit("thread", { name: p3.name, members: p3.name });
            },
            children: [
              /* @__PURE__ */ u3(Phone, {}),
              "New chat"
            ]
          }
        ),
        /* @__PURE__ */ u3(Remove, { c: c3, list: "cast", item: p3 })
      ] })
    ] }))
  ] });
}
function Journal({ c: c3 }) {
  const [search, set] = d2("");
  return /* @__PURE__ */ u3(S, { children: [
    /* @__PURE__ */ u3("div", { class: "actions", children: [
      /* @__PURE__ */ u3(New, { c: c3, kind: "note", children: "Entry" }),
      /* @__PURE__ */ u3(AI, { c: c3, task: "diary", need: true, children: "Recap" }),
      /* @__PURE__ */ u3(
        "button",
        {
          disabled: !!c3.busy || !c3.turns.length,
          onClick: () => c3.edit("range"),
          children: [
            /* @__PURE__ */ u3(Sparkles, {}),
            "Arc"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ u3(
      "input",
      {
        type: "search",
        placeholder: "Search entries",
        "aria-label": "Search entries",
        value: search,
        onInput: (e3) => set(e3.target.value)
      }
    ),
    !c3.state.notes.length && /* @__PURE__ */ u3(Empty, { children: "Keep memories, reminders and special dates here. Pin an entry to include it in future prompts." }),
    c3.state.notes.slice().reverse().filter(
      (x2) => [x2.title, x2.body, x2.kind, x2.date].join(" ").toLowerCase().includes(search.toLowerCase())
    ).map((n2) => /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("div", { class: "line", children: [
        /* @__PURE__ */ u3("small", { children: [
          n2.pinned && /* @__PURE__ */ u3(Star, {}),
          " ",
          n2.kind,
          n2.folded ? " \xB7 Folded" : "",
          " \xB7 ",
          n2.date
        ] }),
        /* @__PURE__ */ u3(Edit, { c: c3, kind: "note", value: n2 })
      ] }),
      /* @__PURE__ */ u3("h3", { children: n2.title }),
      /* @__PURE__ */ u3("p", { children: n2.body }),
      /* @__PURE__ */ u3("div", { class: "line", children: [
        /* @__PURE__ */ u3(Draft, { c: c3, text: n2.body }),
        /* @__PURE__ */ u3(Remove, { c: c3, list: "notes", item: n2 })
      ] })
    ] }))
  ] });
}
function Messenger({ c: c3 }) {
  const [body, set] = d2("");
  const bottom = A2();
  const [count, more] = d2(40);
  const t3 = c3.state.threads.find((x2) => x2.id === c3.thread);
  _2(() => {
    if (t3 && bottom.current) {
      const elm = bottom.current.closest("main");
      elm.scrollTop = elm.scrollHeight;
    }
  }, [t3?.id, t3?.messages.length]);
  if (!t3)
    return /* @__PURE__ */ u3(S, { children: [
      /* @__PURE__ */ u3(New, { c: c3, kind: "thread", children: "Contact or group" }),
      /* @__PURE__ */ u3("p", { children: "Threads are private to this chat. Use Reply to ask your model to speak as a contact." }),
      c3.state.threads.map((a3) => /* @__PURE__ */ u3("div", { class: "line panel contact", children: [
        /* @__PURE__ */ u3(
          "button",
          {
            onClick: () => {
              c3.thread = a3.id;
              more(40);
              c3.changed();
            },
            children: [
              /* @__PURE__ */ u3(MessageCircle, {}),
              a3.name
            ]
          }
        ),
        /* @__PURE__ */ u3(Remove, { c: c3, list: "threads", item: a3 })
      ] }))
    ] });
  return /* @__PURE__ */ u3(S, { children: [
    /* @__PURE__ */ u3("div", { class: "line", children: [
      /* @__PURE__ */ u3(
        "button",
        {
          onClick: () => {
            c3.thread = null;
            set("");
            c3.changed();
          },
          children: [
            /* @__PURE__ */ u3(ChevronLeft, {}),
            "Threads"
          ]
        }
      ),
      /* @__PURE__ */ u3("h3", { children: t3.name }),
      /* @__PURE__ */ u3(Edit, { c: c3, kind: "thread", value: t3 })
    ] }),
    /* @__PURE__ */ u3("small", { children: [t3.members, t3.topic].filter(Boolean).join(" \xB7 ") }),
    count < t3.messages.length && /* @__PURE__ */ u3("button", { onClick: () => more((i3) => i3 + 40), children: "Earlier messages" }),
    t3.messages.slice(-count).map((m3) => /* @__PURE__ */ u3("section", { class: "bubble " + (m3.from === "You" ? "mine" : ""), children: [
      /* @__PURE__ */ u3("small", { children: m3.from }),
      /* @__PURE__ */ u3("p", { children: m3.text }),
      /* @__PURE__ */ u3("div", { class: "actions", children: [
        /* @__PURE__ */ u3(
          "button",
          {
            "aria-label": "React",
            onClick: () => c3.commit({ type: "react", id: t3.id, other: m3.id }),
            children: /* @__PURE__ */ u3(Heart, { fill: m3.liked ? "currentColor" : "none" })
          }
        ),
        /* @__PURE__ */ u3(
          Edit,
          {
            c: c3,
            kind: "editText",
            value: { id: t3.id, other: m3.id, body: m3.text }
          }
        ),
        /* @__PURE__ */ u3("button", { "aria-label": "Listen", onClick: () => c3.speak(m3.text), children: /* @__PURE__ */ u3(Volume2, {}) })
      ] })
    ] })),
    /* @__PURE__ */ u3(
      "textarea",
      {
        ref: bottom,
        "aria-label": "Message",
        placeholder: "Write a message\u2026",
        value: body,
        onInput: (e3) => set(e3.target.value)
      }
    ),
    /* @__PURE__ */ u3("div", { class: "actions", children: [
      /* @__PURE__ */ u3(
        "button",
        {
          "aria-label": "Dictate",
          onClick: () => c3.dictate((s3) => set((prev) => prev + " " + s3)),
          children: c3.listening ? "Stop" : /* @__PURE__ */ u3(Mic, {})
        }
      ),
      /* @__PURE__ */ u3(
        "button",
        {
          class: "primary",
          disabled: !body.trim() || c3.busy,
          onClick: () => c3.commit(
            { type: "text", id: t3.id, from: "You", body },
            () => set("")
          ),
          children: "Send"
        }
      ),
      /* @__PURE__ */ u3(AI, { c: c3, task: "phone", children: "Reply" })
    ] })
  ] });
}
var routes = {
  Home,
  Inventory,
  Quests,
  Hero,
  Scene,
  Market,
  Atlas,
  Dungeon,
  Cast,
  Journal,
  Phone: Messenger,
  Games,
  Tools
};
function Suite({ c: c3 }) {
  const page = c3.form ? "form" : c3.review ? "review" : c3.route;
  const scroller = A2();
  _2(() => {
    if (scroller.current)
      scroller.current.scrollTop = c3.route === "Phone" && c3.thread && !c3.form ? scroller.current.scrollHeight : 0;
  }, [page, c3.chat, c3.thread]);
  if (!c3.chat)
    return /* @__PURE__ */ u3(Empty, { children: "Open a character chat to start your campaign." });
  if (!c3.state)
    return /* @__PURE__ */ u3("section", { class: "panel", children: [
      /* @__PURE__ */ u3("h2", { children: "Tavern RPG" }),
      /* @__PURE__ */ u3("p", { children: c3.error || "Opening your campaign\u2026" }),
      c3.error && /* @__PURE__ */ u3("button", { onClick: c3.reload, children: [
        /* @__PURE__ */ u3(RefreshCw, {}),
        " Retry"
      ] })
    ] });
  const View = routes[c3.route] || Home;
  return /* @__PURE__ */ u3("div", { class: "book", children: [
    /* @__PURE__ */ u3("header", { children: [
      c3.route === "Home" ? /* @__PURE__ */ u3("span", { class: "brand", children: /* @__PURE__ */ u3(Compass, {}) }) : /* @__PURE__ */ u3("button", { "aria-label": "Home", onClick: () => c3.go("Home"), children: /* @__PURE__ */ u3(ChevronLeft, {}) }),
      /* @__PURE__ */ u3("div", { children: [
        /* @__PURE__ */ u3("small", { children: c3.route === "Home" ? "Tavern RPG" : c3.card.name || "Tavern RPG" }),
        /* @__PURE__ */ u3("strong", { children: c3.route === "Home" ? "Field journal" : c3.route })
      ] }),
      c3.undo && /* @__PURE__ */ u3(
        "button",
        {
          title: "Undo last save",
          "aria-label": "Undo",
          disabled: !!c3.busy,
          onClick: () => c3.commit({ type: "undo" }),
          children: /* @__PURE__ */ u3(Undo2, {})
        }
      ),
      /* @__PURE__ */ u3(
        "button",
        {
          title: "Settings",
          disabled: !!c3.busy,
          "aria-label": "Settings",
          onClick: () => c3.edit("settings"),
          children: /* @__PURE__ */ u3(Settings, {})
        }
      )
    ] }),
    (c3.busy || c3.notice || c3.error || c3.buffer) && /* @__PURE__ */ u3("aside", { class: c3.error ? "issue" : "", role: "status", children: [
      c3.busy ? /* @__PURE__ */ u3(S, { children: [
        /* @__PURE__ */ u3(LoaderCircle, {}),
        c3.busy
      ] }) : c3.error || c3.notice,
      c3.buffer && /* @__PURE__ */ u3("button", { onClick: () => c3.stage(c3.buffer), children: "Retry draft" }),
      c3.error && /* @__PURE__ */ u3(
        "button",
        {
          onClick: () => {
            c3.error = "";
            c3.changed();
          },
          children: "Dismiss"
        }
      )
    ] }),
    /* @__PURE__ */ u3("main", { ref: scroller, children: c3.form ? /* @__PURE__ */ u3(Form, { c: c3 }, c3.form.kind) : c3.review ? /* @__PURE__ */ u3(Review, { c: c3 }, c3.review.task) : /* @__PURE__ */ u3(View, { c: c3 }) }),
    /* @__PURE__ */ u3("nav", { children: ["Home", "Inventory", "Scene", "Journal", "Tools"].filter((n2) => enabled(c3, n2)).map((n2) => /* @__PURE__ */ u3(
      "button",
      {
        class: c3.route === n2 && !c3.form ? "here" : "",
        onClick: () => {
          c3.focus = null;
          c3.go(n2);
        },
        children: [
          icon(n2),
          /* @__PURE__ */ u3("span", { children: n2 === "Inventory" ? "Pack" : n2 })
        ]
      }
    )) })
  ] });
}
function Inline({ c: c3, m: m3, open }) {
  const record = c3.state.cards.find(
    (a3) => a3.message === m3.id && a3.text === m3.content.slice(-700).trim()
  );
  const x2 = record?.scene;
  return /* @__PURE__ */ u3("div", { class: "inline", children: [
    x2 && /* @__PURE__ */ u3("div", { class: "scene", children: [
      /* @__PURE__ */ u3("b", { children: x2.location }),
      " ",
      sceneLine(x2),
      " ",
      x2.present && " \xB7 " + x2.present,
      x2.fields?.map((f4) => /* @__PURE__ */ u3("small", { children: [
        f4.name,
        " \xB7 ",
        f4.value
      ] })),
      enabled(c3, "Cast") && record.people?.map((p3) => /* @__PURE__ */ u3(
        Meter,
        {
          name: [p3.name, p3.status, "Bond"].filter(Boolean).join(" \xB7 "),
          value: p3.bond,
          tone: "hp"
        }
      )),
      record.thought && /* @__PURE__ */ u3("details", { children: [
        /* @__PURE__ */ u3("summary", { children: "Inner thought" }),
        record.thought
      ] }),
      record.ambient && /* @__PURE__ */ u3("p", { children: record.ambient })
    ] }),
    /* @__PURE__ */ u3("div", { class: "actions", children: [
      /* @__PURE__ */ u3("button", { onClick: () => open(m3), children: [
        /* @__PURE__ */ u3(Compass, {}),
        "Scene"
      ] }),
      enabled(c3, "Inventory") && /* @__PURE__ */ u3(
        "button",
        {
          onClick: () => {
            open(m3);
            c3.ai("loot", m3);
          },
          children: [
            /* @__PURE__ */ u3(Backpack, {}),
            "Loot"
          ]
        }
      )
    ] })
  ] });
}
function surface(el, style) {
  const host = document.createElement("div");
  host.style.cssText = "width:100%;min-width:0";
  el.append(host);
  const shadow = host.attachShadow({ mode: "open" }), sheet = document.createElement("style"), body = document.createElement("div");
  sheet.textContent = style;
  shadow.append(sheet, body);
  return {
    body,
    dispose() {
      R(null, body);
      host.remove();
    }
  };
}
function setup(ctx) {
  const iconSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="m16 8-3 5-5 3 3-5Z"/></svg>';
  const tab = ctx.ui.registerDrawerTab({
    id: "tavern_rpg",
    title: "Tavern RPG Suite",
    shortName: "RPG",
    keywords: ["inventory", "quests", "journal", "games"],
    iconSvg
  });
  const view = surface(tab.root, style_default);
  const cleanups = [];
  const entry = document.createElement("button");
  entry.type = "button";
  entry.textContent = "RPG";
  entry.title = "Open Tavern RPG";
  entry.style.cssText = "min-width:44px;min-height:44px;border:1px solid currentColor;border-radius:12px;background:transparent;font:600 12px system-ui;color:inherit;touch-action:manipulation;cursor:pointer";
  entry.onclick = () => tab.activate();
  ctx.ui.mount("chat_input_tools_left").append(entry);
  const action = ctx.ui.registerInputBarAction?.({
    id: "open_journal",
    label: "Tavern RPG",
    iconSvg
  });
  if (action)
    cleanups.push(
      action.onClick(() => tab.activate()),
      () => action.destroy()
    );
  const viewport = window.visualViewport;
  let frame;
  const fit = () => {
    const top = view.body.getBoundingClientRect().top;
    const bottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
    if (bottom > top)
      view.body.style.setProperty(
        "--room",
        Math.max(178, Math.floor(bottom - Math.max(0, top) - 10)) + "px"
      );
  };
  function resize() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(fit);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(tab.root);
  cleanups.push(tab.onActivate(resize));
  window.addEventListener("resize", resize);
  viewport?.addEventListener("resize", resize);
  viewport?.addEventListener("scroll", resize);
  const host = connect(ctx, (c3) => {
    R(/* @__PURE__ */ u3(Suite, { c: c3 }, c3.chat), view.body);
    resize();
  });
  if (ctx.ui.registerDomDecorator)
    cleanups.push(
      ctx.ui.registerDomDecorator({
        mount: "message_body_after",
        render: (root, anchor) => {
          const id = anchor.scope.split(":")[1];
          const row = surface(root, inlineStyle);
          const unwatch = host.watch(() => {
            const c3 = host.current;
            const m3 = c3?.state?.prefs.inline && c3.turns.find((t3) => t3.id === id && t3.role === "assistant");
            R(
              m3 ? /* @__PURE__ */ u3(
                Inline,
                {
                  c: c3,
                  m: m3,
                  open: (turn) => {
                    c3.focus = turn.id;
                    c3.go("Scene");
                    tab.activate();
                  }
                }
              ) : null,
              row.body
            );
          });
          return () => {
            unwatch();
            row.dispose();
          };
        }
      })
    );
  return () => {
    observer.disconnect();
    window.removeEventListener("resize", resize);
    viewport?.removeEventListener("resize", resize);
    viewport?.removeEventListener("scroll", resize);
    cancelAnimationFrame(frame);
    host.close();
    for (const fn of cleanups) fn?.();
    entry.remove();
    view.dispose();
    tab.destroy();
  };
}
var inlineStyle = `:host{font:13px/1.45 system-ui;color:inherit}.inline{margin:6px 0;overflow-wrap:anywhere}.scene{padding:9px 12px;border-left:2px solid #76bca6;background:#80988f14;border-radius:0 10px 10px 0;margin:8px 0}.actions,.line{display:flex;gap:6px;align-items:center}.line{justify-content:space-between}button{display:flex;align-items:center;gap:5px;min-height:40px;border-radius:9px;border:1px solid #839b9280;background:#80988f12;color:inherit;font:inherit;cursor:pointer;padding:5px 9px}svg{width:15px;height:15px}small{display:block}.meter{max-width:260px;margin:6px 0}.meter>div+div{background:#87979338;height:4px;border-radius:8px}.meter i{display:block;height:100%;border-radius:8px;background:#c38a71}details{padding-block:6px}summary{cursor:pointer}`;
export {
  setup
};
