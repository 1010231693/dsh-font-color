/**
 * Browser half of the font-color bundle.
 *
 * Registers an "Appearance · Custom colors" panel into the General settings
 * section. Colors are persisted in this plugin's volatile settings namespace
 * and applied live through the theme service (`ctx.theme.overrideTokens`) for
 * token-backed items, plus a scoped CSS injection for heading/bold (which have
 * no dedicated DSH tokens).
 */
window.__ModuleLoader__.load({
  id: 'dsh-font-color',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    /* ============================== data ============================== */
    const NS = 'dshFontColor';
    const ENTRY = 'dsh-font-color';

    const ITEMS = [
      { key: 'bgBase', labelKey: 'iBgBase', token: '--dsw-alias-bg-base', alpha: true },
      { key: 'toolLabel', labelKey: 'iToolLabel', token: null, alpha: false },
      { key: 'toolDetail', labelKey: 'iToolDetail', token: '--dsw-alias-label-secondary', alpha: false },
      { key: 'heading', labelKey: 'iHeading', token: null, alpha: false },
      { key: 'link', labelKey: 'iLink', token: '--dsw-alias-link', alpha: false },
      { key: 'bold', labelKey: 'iBold', token: null, alpha: false },
    ];

    const PRESETS = {
      mine: { nameKey: 'pMine', alpha: 100, bgBase: { light: '#000000', dark: '#000000' }, toolLabel: { light: '#dd9eff', dark: '#dd9eff' }, toolDetail: { light: '#c4c4c5', dark: '#c4c4c5' }, heading: { light: '#ed5057', dark: '#ed5057' }, link: { light: '#7aaaff', dark: '#7aaaff' }, bold: { light: '#3ad70f', dark: '#3ad70f' } },
      default: { nameKey: 'pDefault', alpha: 100, bgBase: { light: '#ffffff', dark: '#151517' }, toolLabel: { light: '#adb2b8', dark: '#81858c' }, toolDetail: { light: '#61666b', dark: '#cfd3d6' }, heading: { light: '#0f1115', dark: '#f9fafb' }, link: { light: '#4176e6', dark: '#7aaaff' }, bold: { light: '#0f1115', dark: '#f9fafb' } },
      ocean: { nameKey: 'pOcean', alpha: 100, bgBase: { light: '#f0f7fa', dark: '#0b141c' }, toolLabel: { light: '#8fa8b5', dark: '#5e7a88' }, toolDetail: { light: '#4a6572', dark: '#9fb8c4' }, heading: { light: '#0c1b24', dark: '#e6f3f7' }, link: { light: '#0e7490', dark: '#22d3ee' }, bold: { light: '#0c1b24', dark: '#e6f3f7' } },
      warm: { nameKey: 'pWarm', alpha: 100, bgBase: { light: '#fbf6ee', dark: '#1a140e' }, toolLabel: { light: '#b3a289', dark: '#6e5f49' }, toolDetail: { light: '#7a6a55', dark: '#c9b99f' }, heading: { light: '#23180c', dark: '#f7efe3' }, link: { light: '#b45309', dark: '#fbbf24' }, bold: { light: '#23180c', dark: '#f7efe3' } },
      forest: { nameKey: 'pForest', alpha: 100, bgBase: { light: '#f1f7f1', dark: '#0e1610' }, toolLabel: { light: '#93ac98', dark: '#587a60' }, toolDetail: { light: '#4f6b55', dark: '#a3c4aa' }, heading: { light: '#0f1f14', dark: '#e8f5ea' }, link: { light: '#15803d', dark: '#4ade80' }, bold: { light: '#0f1f14', dark: '#e8f5ea' } },
      contrast: { nameKey: 'pContrast', alpha: 100, bgBase: { light: '#ffffff', dark: '#000000' }, toolLabel: { light: '#666666', dark: '#aaaaaa' }, toolDetail: { light: '#333333', dark: '#dddddd' }, heading: { light: '#000000', dark: '#ffffff' }, link: { light: '#1d4ed8', dark: '#7dd3fc' }, bold: { light: '#000000', dark: '#ffffff' } },
      violet: { nameKey: 'pViolet', alpha: 100, bgBase: { light: '#f7f5fc', dark: '#14101f' }, toolLabel: { light: '#a79cc4', dark: '#5e5380' }, toolDetail: { light: '#5f5480', dark: '#b4a9d6' }, heading: { light: '#1a1330', dark: '#f1edfa' }, link: { light: '#6d28d9', dark: '#a78bfa' }, bold: { light: '#1a1330', dark: '#f1edfa' } },
    };

    const EN = {
      title: 'Appearance · Custom colors',
      presets: 'Preset schemes', presetHint: 'Click to apply a whole scheme; manual edits deselect it',
      light: 'Light', dark: 'Dark', reset: 'Reset', opacity: 'Background opacity',
      preview: 'Conversation preview (live)', payload: 'Current payload (written to ctx.theme.overrideTokens)',
      iBgBase: 'Conversation background', iToolLabel: 'Tool-call label', iToolDetail: 'Tool detail text',
      iHeading: 'Heading color', iLink: 'Link color', iBold: 'Bold color',
      pMine: 'My colors', pDefault: 'Follow default', pOcean: 'Deep sea', pWarm: 'Warm sun', pForest: 'Forest', pContrast: 'High contrast', pViolet: 'Violet',
      pvUser: 'Review this PR for me', pvTool: 'Tool call', pvIn: 'IN', pvOut: 'OUT',
      pvHeading: 'Analysis', pvBodyPre: 'Mostly fine, but ', pvLink: '2 spots', pvBodyPost: ' can improve:',
      pvBold: 'The dependency array', pvBoldRest: ' is empty; the effect runs only once.', pvAsk: 'Want me to fix it?',
      colorWord: 'Scheme ', presetName: 'Preset name', save: 'Save', deletePreset: 'Delete preset',
      saveSame: 'Identical to an existing preset',
      confirmPre: 'Delete "', confirmPost: '"?', confirmSub: 'This user preset will be removed from the preset schemes. This cannot be undone.',
      cancel: 'Cancel', confirm: 'Confirm',
    };
    const ZH = {
      title: '外观 · 自定义颜色',
      presets: '预设方案', presetHint: '点一下整套应用；手动改色后取消选中',
      light: '浅色', dark: '深色', reset: '恢复默认', opacity: '背景透明度',
      preview: '会话预览（实时）', payload: '当前 payload（写入 ctx.theme.overrideTokens）',
      iBgBase: '会话背景色', iToolLabel: '工具调用标签', iToolDetail: '工具详情文字',
      iHeading: '标题颜色', iLink: '链接颜色', iBold: '加粗颜色',
      pMine: '我的配色', pDefault: '跟随默认', pOcean: '深海', pWarm: '暖阳', pForest: '森林', pContrast: '高对比', pViolet: '紫罗兰',
      pvUser: '帮我看看这个 PR 有没有问题', pvTool: '工具调用', pvIn: '输入', pvOut: '输出',
      pvHeading: '分析结果', pvBodyPre: '整体没有问题，但有 ', pvLink: '2 处', pvBodyPost: ' 可以优化：',
      pvBold: '依赖数组', pvBoldRest: ' 为空，effect 只会执行一次。', pvAsk: '需要我直接改吗？',
      colorWord: '配色', presetName: '预设名称', save: '保存', deletePreset: '删除预设',
      saveSame: '与现有预设完全相同',
      confirmPre: '确定删除「', confirmPost: '」吗？', confirmSub: '该用户预设将从预设方案中移除，不可恢复。',
      cancel: '取消', confirm: '确定',
    };

    const PANEL_CSS = [
      /* margin-top 对齐 DSH 原生设置项与上方分割线的间距（实测原生标题间距 22–23px，面板原本仅约 4px） */
      '.ct-root{display:flex;flex-direction:column;gap:14px;margin-top:18px}',
      '.ct-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}',
      '.ct-head h3{margin:0;font-size:15px;font-weight:600;color:var(--dsw-alias-label-primary)}',
      '.ct-actions{display:flex;gap:8px;flex:none;align-items:center}',
      '.ct-btn{font-size:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:5px 10px;color:var(--dsw-alias-label-secondary);background:transparent;cursor:pointer}',
      '.ct-btn:hover{background:var(--dsw-alias-interactive-bg-hover)}',
      '.ct-seg{display:inline-flex;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;overflow:hidden}',
      '.ct-seg-btn{font-size:12px;padding:5px 12px;color:var(--dsw-alias-label-tertiary);background:transparent;cursor:pointer;border:none}',
      '.ct-seg-btn.on{background:var(--dsw-alias-interactive-bg-hover-solid);color:var(--dsw-alias-label-primary);font-weight:600}',
      '.ct-grp{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1);overflow:hidden}',
      '.ct-grp-title{font-size:11px;font-weight:600;color:var(--dsw-alias-label-tertiary);padding:8px 14px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);display:flex;justify-content:space-between;gap:10px}',
      '.ct-grp-title .ct-hint{font-weight:400;color:var(--dsw-alias-label-caption)}',
      '.ct-presets{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding:12px 14px}',
      '.ct-preset{position:relative;min-width:0;text-align:left;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);padding:9px 10px;cursor:pointer}',
      '.ct-preset:hover{border-color:var(--dsw-alias-border-l3)}',
      '.ct-preset.on{border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 1px var(--dsw-alias-state-business-primary)}',
      '.ct-preset-name{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary);padding-right:22px}',
      '.ct-nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.ct-del{position:absolute;top:5px;right:5px;width:17px;height:17px;border-radius:50%;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-tertiary);font-size:10px;line-height:1;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}',
      '.ct-del:hover{border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary)}',
      '.ct-saverow{display:flex;gap:7px}',
      '.ct-savename{flex:1;min-width:0;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:12px;padding:7px 9px}',
      '.ct-savename:focus{outline:none;border-color:var(--dsw-alias-state-business-primary)}',
      '.ct-savebtn{flex:none;font-size:12px;font-weight:600;border-radius:8px;padding:7px 16px;border:none;background:var(--dsw-alias-state-business-primary);color:var(--dsw-alias-bg-base);cursor:pointer}',
      '.ct-savebtn:hover{filter:brightness(1.1)}',
      '.ct-savebtn:disabled{opacity:.45;cursor:default;filter:none}',
      '.ct-cf-overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:60;display:flex;align-items:center;justify-content:center;padding:20px}',
      '.ct-cf-card{width:300px;max-width:100%;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-layer-1);padding:16px;box-shadow:0 16px 44px rgba(0,0,0,.45)}',
      '.ct-cf-title{font-size:14px;font-weight:600;color:var(--dsw-alias-label-primary);margin-bottom:6px}',
      '.ct-cf-sub{font-size:12px;color:var(--dsw-alias-label-tertiary);line-height:1.6;margin-bottom:12px}',
      '.ct-cf-btns{display:flex;justify-content:flex-end;gap:8px}',
      '.ct-cf-ok{font-size:12px;font-weight:600;border-radius:8px;padding:6px 14px;border:none;background:var(--dsw-alias-state-error-primary);color:#fff;cursor:pointer}',
      '.ct-cf-ok:hover{filter:brightness(1.1)}',
      '.ct-ck{color:var(--dsw-alias-state-business-primary);font-size:11px}',
      '.ct-strip{display:flex;gap:3px;margin-top:7px}',
      '.ct-strip i{height:16px;flex:1;border-radius:4px;border:1px solid var(--dsw-alias-border-l1)}',
      '.ct-chip-half{display:flex;flex:1;height:16px;border-radius:4px;overflow:hidden;border:1px solid var(--dsw-alias-border-l1)}',
      '.ct-chip-half i{flex:1;border:none}',
      '.ct-split{display:flex;gap:16px;align-items:flex-start}',
      '.ct-left{width:247px;flex:none;display:flex;flex-direction:column;gap:8px}',
      '.ct-ctl{display:flex;align-items:center;gap:9px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);padding:8px 11px}',
      '.ct-ctl-label{flex:1;font-size:13px;color:var(--dsw-alias-label-primary);min-width:0}',
      '.ct-ctl input[type=color]{width:34px;height:26px;flex:none;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;padding:0;background:none;cursor:pointer}',
      '.ct-hex{width:72px;flex:none;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary);font-size:12px;border-radius:6px;padding:5px 6px;font-family:\'SF Mono\',Consolas,\'Liberation Mono\',Menlo,monospace}',
      '.ct-hex:focus{outline:none;border-color:var(--dsw-alias-state-business-primary)}',
      '.ct-hex.bad{border-color:var(--dsw-alias-state-error-primary)}',
      '.ct-range{flex:1;accent-color:var(--dsw-alias-state-business-primary);min-width:0}',
      '.ct-alpha-val{font-size:12px;color:var(--dsw-alias-label-secondary);width:40px;text-align:right;font-variant-numeric:tabular-nums;flex:none}',
      '.ct-right{flex:1;min-width:0}',
      '.ct-pv-window{border:1px solid var(--dsw-alias-border-l2);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;min-height:0}',
      '.ct-pv-titlebar{display:flex;align-items:center;gap:7px;padding:7px 11px;background:var(--dsw-alias-bg-layer-2);border-bottom:1px solid var(--dsw-alias-border-l1)}',
      '.ct-pv-titlebar i{width:9px;height:9px;border-radius:50%;background:var(--dsw-alias-border-l3)}',
      '.ct-pv-titlebar span{font-size:11px;color:var(--dsw-alias-label-tertiary);margin-left:3px}',
      '.ct-pv-conv{padding:16px 14px;flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:12px}',
      '.ct-pv-user{align-self:flex-end;max-width:75%;font-size:12.5px;line-height:1.6;padding:8px 12px;border-radius:13px 13px 4px 13px}',
      '.ct-pv-toolrow{display:flex;align-items:center;gap:7px;font-size:12px;flex-wrap:wrap}',
      '.ct-dot{width:3px;height:3px;border-radius:50%;opacity:.7;flex:none}',
      '.ct-pv-iocard{margin:5px 0 0 12px;border:1px solid;border-radius:8px;padding:9px 11px;display:grid;grid-template-columns:max-content 1fr;gap:3px 10px;font-size:11.5px}',
      '.ct-pv-iocard .ct-txt{white-space:pre-wrap;word-break:break-word;font-family:\'SF Mono\',Consolas,monospace;font-size:11px;line-height:1.55}',
      '.ct-pv-md{font-size:13px;line-height:1.7}',
      '.ct-pv-md h2{font-size:16px;font-weight:700;margin:2px 0 7px}',
      '.ct-pv-md p{margin:0 0 7px}',
      '.ct-pv-md a{text-decoration:underline;text-underline-offset:3px}',
      '.ct-pv-md strong{font-weight:600}',
      '.ct-pv-md ul{margin:0 0 7px;padding-left:18px}',
      '.ct-pv-md li{margin:2px 0}',
      '.ct-payload{border:1px dashed var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1)}',
      '.ct-payload summary{cursor:pointer;font-size:12px;color:var(--dsw-alias-label-secondary);padding:8px 12px}',
      '.ct-payload pre{margin:0;padding:0 12px 12px;font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary);white-space:pre-wrap;word-break:break-all;font-family:\'SF Mono\',Consolas,monospace}',
      '@media (max-width:900px){.ct-split{flex-direction:column}.ct-left{width:100%}}',
      '@media (max-width:560px){.ct-presets{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    ].join('\n');

    /* ============================== helpers ============================== */
    function hexToRgba(hex, alpha) {
      let n = String(hex).replace('#', '');
      if (n.length === 3) n = n[0] + n[0] + n[1] + n[1] + n[2] + n[2];
      const r = parseInt(n.slice(0, 2), 16), g = parseInt(n.slice(2, 4), 16), b = parseInt(n.slice(4, 6), 16);
      return alpha >= 100 ? '#' + n.toUpperCase() : 'rgba(' + r + ', ' + g + ', ' + b + ', ' + (alpha / 100).toFixed(2) + ')';
    }
    function isHex(v) { return /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(v).trim()); }
    function normHex(v) {
      let s = String(v).trim();
      if (s[0] !== '#') s = '#' + s;
      if (s.length === 4) s = '#' + s[1] + s[1] + s[2] + s[2];
      return s.toUpperCase();
    }
    function cloneColors(c) {
      const out = {};
      for (const k of Object.keys(c)) out[k] = { light: c[k].light, dark: c[k].dark };
      return out;
    }
    function presetColors(p) {
      const out = {};
      for (const it of ITEMS) out[it.key] = { light: p[it.key].light, dark: p[it.key].dark };
      return out;
    }
    function parseUserPresets(raw) {
      if (!Array.isArray(raw)) return [];
      const out = [];
      for (const o of raw) {
        if (!o || typeof o !== 'object') continue;
        const colors = parseColors(JSON.stringify(o.colors || {}));
        if (!colors) continue;
        const name = String(o.name || '').trim().slice(0, 20);
        out.push({
          id: String(o.id || 'u' + out.length + '_' + Date.now().toString(36)),
          name: name || '配色' + (out.length + 1),
          alpha: (typeof o.alpha === 'number' && o.alpha >= 20 && o.alpha <= 100) ? o.alpha : 100,
          colors,
        });
      }
      return out;
    }
    function parseColors(raw) {
      let o;
      try { o = JSON.parse(raw || '{}'); } catch (_e) { return null; }
      if (typeof o !== 'object' || o === null || Array.isArray(o)) return null;
      const out = {};
      for (const it of ITEMS) {
        const c = o[it.key];
        if (!c || typeof c.light !== 'string' || typeof c.dark !== 'string' || !isHex(c.light) || !isHex(c.dark)) return null;
        out[it.key] = { light: normHex(c.light), dark: normHex(c.dark) };
      }
      return out;
    }

    /* ============================== component ============================== */
    function HexInput(props) {
      const [text, setText] = React.useState(props.value);
      const [bad, setBad] = React.useState(false);
      React.useEffect(() => { setText(props.value); setBad(false); }, [props.value]);
      return h('input', {
        className: 'ct-hex' + (bad ? ' bad' : ''),
        value: text, maxLength: 7, spellCheck: false,
        'aria-label': props.label,
        onChange: (e) => { const v = e.target.value; setText(v); setBad(!isHex(v)); },
        onBlur: () => { if (isHex(text)) props.onCommit(normHex(text)); else { setText(props.value); setBad(false); } },
        onKeyDown: (e) => { if (e.key === 'Enter' && isHex(text)) props.onCommit(normHex(text)); },
      });
    }

    function ColorPanel(props) {
      const t = props.t;
      const state = React.useSyncExternalStore(props.subscribe, props.getState);
      const [pal, setPal] = React.useState('dark');
      const [draft, setDraft] = React.useState('');
      const [pendingDel, setPendingDel] = React.useState(null);
      const colors = state.colors;

      /* 保存行：默认名随用户预设数量递增（配色1、配色2……） */
      const suggested = t('colorWord') + (state.userPresets.length + 1);
      React.useEffect(() => { setDraft(suggested); }, [suggested]);
      const doSave = () => { props.savePreset(draft.trim() || suggested); };
      React.useEffect(() => {
        if (!pendingDel) return undefined;
        const onKey = (e) => { if (e.key === 'Escape') setPendingDel(null); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
      }, [pendingDel]);

      const pv = {
        bg: hexToRgba(colors.bgBase[pal], state.alpha),
        bubble: pal === 'light' ? '#edf3fe' : '#2c2c2e',
        body: pal === 'light' ? '#0f1115' : '#f9fafb',
        toollabel: colors.toolLabel[pal],
        tooldetail: colors.toolDetail[pal],
        card: pal === 'light' ? '#f9fafb' : '#1b1b1c',
        cardline: pal === 'light' ? 'rgba(0,0,0,.08)' : 'rgba(255,255,255,.1)',
        heading: colors.heading[pal],
        link: colors.link[pal],
        bold: colors.bold[pal],
      };

      const payload = {};
      for (const it of ITEMS) {
        if (!it.token) continue;
        let l = colors[it.key].light, d = colors[it.key].dark;
        if (it.key === 'bgBase') { l = hexToRgba(l, state.alpha); d = hexToRgba(d, state.alpha); }
        payload[it.token] = { light: l, dark: d };
      }
      payload['/* h1-h6 */'] = { light: colors.heading.light, dark: colors.heading.dark };
      payload['/* strong,b */'] = { light: colors.bold.light, dark: colors.bold.dark };
      payload['/* tool row [data-tool] */'] = { light: colors.toolLabel.light, dark: colors.toolLabel.dark };

      /* 预设视图 = 内置 7 套 + 用户保存的预设 */
      const views = Object.keys(PRESETS).map((key) => ({
        key, name: t(PRESETS[key].nameKey), user: false,
        bg: { light: PRESETS[key].bgBase.light, dark: PRESETS[key].bgBase.dark },
        heading: PRESETS[key].heading, link: PRESETS[key].link, bold: PRESETS[key].bold,
      })).concat(state.userPresets.map((p) => ({
        key: p.id, name: p.name, user: true,
        bg: p.colors.bgBase, heading: p.colors.heading, link: p.colors.link, bold: p.colors.bold,
      })));
      const pending = pendingDel ? (views.find((v) => v.key === pendingDel) || null) : null;

      /* 保存按钮禁用：当前（颜色+透明度）与某个预设完全相同 → 防重复添加 */
      const curUp = {};
      for (const it of ITEMS) curUp[it.key] = { light: colors[it.key].light.toUpperCase(), dark: colors[it.key].dark.toUpperCase() };
      const sameAs = (pc, pa) => pa === state.alpha && ITEMS.every((it) => {
        const c = pc[it.key];
        return c.light.toUpperCase() === curUp[it.key].light && c.dark.toUpperCase() === curUp[it.key].dark;
      });
      const dup = Object.keys(PRESETS).some((k) => sameAs(PRESETS[k], PRESETS[k].alpha)) ||
        state.userPresets.some((p) => sameAs(p.colors, p.alpha));

      /* 左右栏等高：右预览窗高度跟随左栏实际高度（内容换行差异无法靠宽度消除，显式对齐） */
      const leftRef = React.useRef(null);
      const winRef = React.useRef(null);
      React.useEffect(() => {
        const left = leftRef.current, win = winRef.current;
        if (!left || !win) return undefined;
        const apply = () => { win.style.height = window.innerWidth < 900 ? '' : left.offsetHeight + 'px'; };
        apply();
        const ro = new ResizeObserver(apply);
        ro.observe(left);
        return () => ro.disconnect();
      }, []);

      /* 取色器/滑杆拖动节流：首事件立即生效，之后每 120ms 合并一次尾随提交。
         否则拖动期间每个 input 事件都全量 commit（重渲染+主题覆盖+落盘），主线程打满即卡顿。 */
      const pendRef = React.useRef({});
      const timRef = React.useRef({});
      React.useEffect(() => () => { Object.keys(timRef.current).forEach((k) => clearTimeout(timRef.current[k])); }, []);
      function throttled(key, run) {
        pendRef.current[key] = run;
        if (timRef.current[key]) return;
        run();
        timRef.current[key] = setTimeout(() => {
          timRef.current[key] = 0;
          const f = pendRef.current[key];
          pendRef.current[key] = null;
          if (f) f();
        }, 120);
      }

      const presetRow = h('div', { className: 'ct-presets' },
        views.map((v) => {
          const on = state.preset === v.key;
          return h('div', {
            key: v.key, role: 'button', tabIndex: 0,
            className: 'ct-preset' + (on ? ' on' : ''),
            'aria-pressed': on,
            onClick: () => { props.applyPreset(v.key); },
            onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); props.applyPreset(v.key); } },
          },
            h('span', { className: 'ct-preset-name' },
              h('span', { className: 'ct-nm' }, v.name),
              on ? h('span', { className: 'ct-ck' }, '✓') : null,
              v.user ? h('button', {
                type: 'button', className: 'ct-del', title: t('deletePreset'), 'aria-label': t('deletePreset'),
                onClick: (e) => { e.stopPropagation(); setPendingDel(v.key); },
                onKeyDown: (e) => { e.stopPropagation(); },
              }, '×') : null,
            ),
            h('span', { className: 'ct-strip' },
              h('span', { className: 'ct-chip-half' }, h('i', { style: { background: v.bg.light } }), h('i', { style: { background: v.bg.dark } })),
              h('i', { style: { background: v.heading.light } }),
              h('i', { style: { background: v.link.light } }),
              h('i', { style: { background: v.bold.light } }),
            ),
          );
        }),
      );

      const controlRows = ITEMS.map((it) => h('div', { className: 'ct-ctl', key: it.key },
        h('span', { className: 'ct-ctl-label' }, t(it.labelKey)),
        h('input', {
          type: 'color', value: colors[it.key][pal],
          onChange: (e) => { const v = e.target.value; throttled('c:' + it.key, () => { props.setColor(it.key, pal, v); }); },
        }),
        h(HexInput, { value: colors[it.key][pal], label: t(it.labelKey), onCommit: (v) => { props.setColor(it.key, pal, v); } }),
      ));

      return h('div', { className: 'ct-root' },
        h('style', { dangerouslySetInnerHTML: { __html: PANEL_CSS } }),

        h('div', { className: 'ct-head' },
          h('div', null,
            h('h3', null, t('title')),
          ),
          h('div', { className: 'ct-actions' },
            h('div', { className: 'ct-seg' },
              h('button', { type: 'button', className: 'ct-seg-btn' + (pal === 'light' ? ' on' : ''), onClick: () => { setPal('light'); } }, t('light')),
              h('button', { type: 'button', className: 'ct-seg-btn' + (pal === 'dark' ? ' on' : ''), onClick: () => { setPal('dark'); } }, t('dark')),
            ),
            h('button', { type: 'button', className: 'ct-btn', onClick: () => { props.reset(); } }, t('reset')),
          ),
        ),

        h('div', { className: 'ct-grp' },
          h('div', { className: 'ct-grp-title' }, h('span', null, t('presets')), h('span', { className: 'ct-hint' }, t('presetHint'))),
          presetRow,
        ),

        h('div', { className: 'ct-split' },
          h('div', { className: 'ct-left', ref: leftRef }, controlRows,
            h('div', { className: 'ct-ctl' },
              h('span', { className: 'ct-ctl-label' }, t('opacity')),
              h('input', { className: 'ct-range', type: 'range', min: 20, max: 100, value: state.alpha, onChange: (e) => { const v = parseInt(e.target.value, 10); throttled('alpha', () => { props.setAlpha(v); }); } }),
              h('span', { className: 'ct-alpha-val' }, state.alpha + '%'),
            ),
            h('div', { className: 'ct-saverow' },
              h('input', {
                className: 'ct-savename', type: 'text', value: draft, maxLength: 20,
                'aria-label': t('presetName'), placeholder: suggested,
                onChange: (e) => { setDraft(e.target.value); },
                onKeyDown: (e) => { if (e.key === 'Enter') doSave(); },
              }),
              h('button', { type: 'button', className: 'ct-savebtn', disabled: dup, title: dup ? t('saveSame') : undefined, onClick: doSave }, t('save')),
            ),
          ),
          h('div', { className: 'ct-right' },
            h('div', { className: 'ct-pv-window', ref: winRef },
              h('div', { className: 'ct-pv-titlebar' }, h('i'), h('i'), h('i'), h('span', null, t('preview'))),
              h('div', { className: 'ct-pv-conv', style: { background: pv.bg } },
                h('div', { className: 'ct-pv-user', style: { background: pv.bubble, color: pv.body } }, t('pvUser')),
                h('div', null,
                  h('div', { className: 'ct-pv-toolrow', style: { color: pv.toollabel } },
                    h('span', null, '▾'), h('span', null, t('pvTool')),
                    h('span', { className: 'ct-dot', style: { background: pv.toollabel } }), h('span', null, 'read_file'),
                    h('span', { className: 'ct-dot', style: { background: pv.toollabel } }),
                    h('span', { style: { color: pv.tooldetail } }, 'src/app.ts +12 −3'),
                  ),
                  h('div', { className: 'ct-pv-iocard', style: { background: pv.card, borderColor: pv.cardline } },
                    h('span', { style: { color: pv.toollabel } }, t('pvIn')),
                    h('span', { className: 'ct-txt', style: { color: pv.tooldetail } }, 'read_file("src/app.ts")'),
                    h('span', { style: { color: pv.toollabel } }, t('pvOut')),
                    h('span', { className: 'ct-txt', style: { color: pv.tooldetail } }, 'export function useAuth() {\n  const [user, setUser] = useState(null)\n  return user\n}'),
                  ),
                ),
                h('div', { className: 'ct-pv-md', style: { color: pv.body } },
                  h('h2', { style: { color: pv.heading } }, t('pvHeading')),
                  h('p', null, t('pvBodyPre'), h('a', { href: '#', onClick: (e) => { e.preventDefault(); }, style: { color: pv.link } }, t('pvLink')), t('pvBodyPost')),
                  h('ul', null, h('li', null, h('strong', { style: { color: pv.bold } }, t('pvBold')), t('pvBoldRest'))),
                  h('p', null, t('pvAsk')),
                ),
              ),
            ),
          ),
        ),

        h('details', { className: 'ct-payload' },
          h('summary', null, t('payload')),
          h('pre', null, JSON.stringify(payload, null, 2)),
        ),

        pending ? h('div', {
          className: 'ct-cf-overlay',
          onClick: (e) => { if (e.target === e.currentTarget) setPendingDel(null); },
        },
          h('div', { className: 'ct-cf-card', role: 'dialog', 'aria-modal': true, 'aria-label': t('deletePreset') },
            h('div', { className: 'ct-cf-title' }, t('confirmPre') + pending.name + t('confirmPost')),
            h('div', { className: 'ct-cf-sub' }, t('confirmSub')),
            h('div', { className: 'ct-cf-btns' },
              h('button', { type: 'button', className: 'ct-btn', onClick: () => { setPendingDel(null); } }, t('cancel')),
              h('button', { type: 'button', className: 'ct-cf-ok', onClick: () => { props.deletePreset(pending.key); setPendingDel(null); } }, t('confirm')),
            ),
          ),
        ) : null,
      );
    }

    /* ============================== plugin ============================== */
    const LS_KEY = 'dsh-font-color:v1';

    return {
      inject: ['slots', 'locale', 'theme'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en: EN, zh: ZH }), 'dsh-font-color: locale');

        /* ---- persisted state (browser-local storage) ---- */
        function loadState() {
          try {
            const raw = localStorage.getItem(LS_KEY);
            if (raw) {
              const o = JSON.parse(raw);
              const colors = parseColors(JSON.stringify((o && o.colors) || {}));
              if (colors) {
                return {
                  colors,
                  alpha: (o && typeof o.alpha === 'number') ? o.alpha : 100,
                  preset: (o && typeof o.preset === 'string') ? o.preset : 'custom',
                  userPresets: parseUserPresets(o && o.userPresets),
                };
              }
            }
          } catch (_e) { /* fall through to defaults */ }
          return { colors: presetColors(PRESETS.mine), alpha: 100, preset: 'mine', userPresets: [] };
        }

        let current = loadState();
        const listeners = new Set();
        function getState() { return current; }
        function subscribe(cb) { listeners.add(cb); return () => { listeners.delete(cb); }; }
        function persist() {
          try { localStorage.setItem(LS_KEY, JSON.stringify({ colors: current.colors, alpha: current.alpha, preset: current.preset, userPresets: current.userPresets })); }
          catch (_e) { /* storage unavailable */ }
        }

        /* ---- apply to the live theme ---- */
        let overrideDispose = null;
        let styleEl = null;
        function applyToTheme(st) {
          const tokens = {};
          for (const it of ITEMS) {
            if (!it.token) continue;
            const c = st.colors[it.key];
            if (!c) continue;
            let light = c.light, dark = c.dark;
            if (it.key === 'bgBase') { light = hexToRgba(light, st.alpha); dark = hexToRgba(dark, st.alpha); }
            tokens[it.token] = { light, dark };
          }
          if (overrideDispose) { overrideDispose(); overrideDispose = null; }
          overrideDispose = ctx.theme.overrideTokens(ENTRY, tokens);

          if (!styleEl) { styleEl = document.createElement('style'); document.head.appendChild(styleEl); }
          const hl = (st.colors.heading && st.colors.heading.light) || '#0f1115';
          const hd = (st.colors.heading && st.colors.heading.dark) || '#f9fafb';
          const bl = (st.colors.bold && st.colors.bold.light) || '#0f1115';
          const bd = (st.colors.bold && st.colors.bold.dark) || '#f9fafb';
          const tl = (st.colors.toolLabel && st.colors.toolLabel.light) || '#adb2b8';
          const td = (st.colors.toolLabel && st.colors.toolLabel.dark) || '#81858c';
          styleEl.textContent =
            'body{--dsh-ct-heading:' + hl + ';--dsh-ct-bold:' + bl + ';--dsh-ct-toollabel:' + tl + '}' +
            'body[data-ds-dark-theme]{--dsh-ct-heading:' + hd + ';--dsh-ct-bold:' + bd + ';--dsh-ct-toollabel:' + td + '}' +
            '[data-chat-flow] :is(h1,h2,h3,h4,h5,h6){color:var(--dsh-ct-heading)}' +
            '[data-chat-flow] :is(strong,b){color:var(--dsh-ct-bold)}' +
            '[data-step-process] [data-process-activity]{color:var(--dsh-ct-toollabel)}' +
            '[data-tool] [data-disclosure-row]{color:var(--dsh-ct-toollabel)}';
        }
        function commit(next) {
          current = next;
          for (const cb of listeners) cb();
          persist();
          applyToTheme(current);
        }

        /* ---- actions ---- */
        function setColor(item, pal, hex) {
          const colors = cloneColors(current.colors);
          colors[item][pal] = normHex(hex);
          commit({ colors, alpha: current.alpha, preset: 'custom', userPresets: current.userPresets });
        }
        function setAlpha(pct) { commit({ colors: current.colors, alpha: pct, preset: current.preset, userPresets: current.userPresets }); }
        function findPreset(key) {
          if (PRESETS[key]) return { colors: presetColors(PRESETS[key]), alpha: PRESETS[key].alpha };
          for (const p of current.userPresets) if (p.id === key) return { colors: p.colors, alpha: p.alpha };
          return null;
        }
        function applyPreset(key) {
          const p = findPreset(key);
          if (!p) return;
          commit({ colors: cloneColors(p.colors), alpha: p.alpha, preset: key, userPresets: current.userPresets });
        }
        function reset() { applyPreset('default'); }
        function savePreset(name) {
          const nm = String(name || '').trim().slice(0, 20);
          if (!nm) return;
          const id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
          const userPresets = current.userPresets.concat([{ id, name: nm, alpha: current.alpha, colors: cloneColors(current.colors) }]);
          commit({ colors: current.colors, alpha: current.alpha, preset: id, userPresets });
        }
        /* 删除生效中的预设时，自动选中并应用第一个内置预设 */
        const FIRST_PRESET = Object.keys(PRESETS)[0];
        function deletePreset(id) {
          const userPresets = current.userPresets.filter((p) => p.id !== id);
          if (userPresets.length === current.userPresets.length) return;
          if (current.preset === id) {
            const p = PRESETS[FIRST_PRESET];
            commit({ colors: presetColors(p), alpha: p.alpha, preset: FIRST_PRESET, userPresets });
          } else {
            commit({ colors: current.colors, alpha: current.alpha, preset: current.preset, userPresets });
          }
        }

        ctx.effect(() => () => {
          if (overrideDispose) { overrideDispose(); overrideDispose = null; }
          if (styleEl) { styleEl.remove(); styleEl = null; }
        }, 'dsh-font-color: teardown');

        applyToTheme(current);

        const face = () => ({
          subscribe, getState, applyPreset, setColor, setAlpha, reset, savePreset, deletePreset,
        });
        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item', id: ENTRY, order: 12, locale: NS, inject: face,
        }, ColorPanel));
      },
    };
  },
});