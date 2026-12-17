/* ===== Partitura: de melodía a partitura. Pestaña propia del Ensayo de bolsillo de Neshamá.
   Todo va dentro de esta función: solo deja fuera renderPartitura() y ptLeave(). ===== */
(function(){
"use strict";
const PT_CSS="/* Partitura: de melodía a partitura */\n.pt [hidden]{display:none!important}\n.tabs .in{grid-template-columns:repeat(7,1fr)}\n@media (max-width:440px){.tab{font-size:11px;letter-spacing:-.02em;padding:7px 0}}\n@media (max-width:380px){.tab{font-size:10px}.tab svg{width:20px;height:20px}}\n.pt-lead{margin:-6px 0 14px;color:var(--muted)}\n.pt-in{margin-bottom:8px}\n.pt-in .btn{display:inline-flex;align-items:center;gap:8px;position:relative}\n.pt-in .btn input{position:absolute;inset:0;opacity:0;width:100%;cursor:pointer}\n.pt-dot{width:11px;height:11px;border-radius:50%;background:#c2412b;box-shadow:0 0 0 2px rgba(255,255,255,.7)}\n.pt-hint{margin:6px 0 14px;font-size:14px;color:var(--muted)}\n.pt-live{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:12px 14px;margin-bottom:14px;display:grid;gap:10px}\n.pt-live label{display:flex;align-items:center;gap:8px;font-size:15px}\n.pt-live input[type=checkbox]{width:20px;height:20px;accent-color:var(--gold)}\n.pt-now{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}\n.pt-now b{font:900 40px/1 var(--display);min-width:2.6em}\n.pt-clock{font:800 18px var(--display);color:var(--bad);font-variant-numeric:tabular-nums}\n.pt-trace{width:100%;height:96px;display:block;background:var(--ink-2);border:1px solid var(--line);border-radius:12px}\n.pt-st{background:var(--ink-2);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:12px;display:grid;gap:8px;font-size:15px}\n.pt-bar{height:6px;border-radius:9px;background:var(--track);overflow:hidden}\n.pt-bar i{display:block;height:100%;width:0;background:var(--gold);transition:width .15s}\n.pt-paper{background:var(--paper);color:#2b2a22;border:1px solid var(--paper-line);border-radius:var(--r);padding:12px 12px 10px;box-shadow:0 14px 30px -22px rgba(43,42,34,.55)}\n.pt-head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 12px;border-bottom:1px solid var(--paper-line);padding-bottom:8px}\n.pt-paper input.pt-title{flex:1 1 200px;width:auto;font:800 19px var(--display);color:#2b2a22;background:transparent;border:0;border-bottom:1px dashed #cdbfa6;border-radius:0;padding:4px 0}\n.pt-meta{font-size:13.5px;color:#6e6858}\n.pt-sample{font-size:13.5px;color:#6e6858;margin:6px 0 0}\n.pt-score{min-height:170px;color:#2b2a22}\n.pt-score svg{display:block}\n.pt-score{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n.pt-score .abcjs-note,.pt-score .abcjs-note *{cursor:ns-resize;touch-action:none}\n.pt-score.drag,.pt-score.drag *{cursor:grabbing!important}\n.pt-drag{position:fixed;z-index:60;pointer-events:none;transform:translate(-50%,-130%);background:#2b2a22;color:#fff;font:800 15px var(--display,system-ui);padding:5px 10px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.25)}\n.pt-score .hl,.pt-score .hl *{fill:#BD6B26!important;stroke:#BD6B26}\n.pt-score .pl,.pt-score .pl *{fill:#616B38!important}\n.pt-empty{color:#6e6858;text-align:center;padding:36px 8px}\n.pt-edit{display:flex;flex-wrap:wrap;gap:6px;align-items:center;border-top:1px solid var(--paper-line);padding-top:10px}\n.pt-edit .btn.ghost{color:#2b2a22;border-color:#ddd0bb;background:#fffcf7}\n.pt-edit p{flex-basis:100%;font-size:13.5px;color:#6e6858}\n.pt-play{margin:12px 0 18px}\n.pt-play audio{flex:1 1 220px;height:40px;max-width:100%}\n.pt-play small{color:var(--muted);font-size:13px}\n.pt .set label.pt-l{display:block;font-size:14px;color:var(--muted);margin-bottom:-4px}\n.pt .set .seg{margin:0}\n.pt-tempo{display:flex;align-items:center;gap:6px;flex-wrap:wrap}\n.pt-tempo input{width:4.6em;text-align:center;font:800 18px var(--display);color:var(--text);background:var(--field);border:1px solid var(--line);border-radius:10px;padding:8px 4px;font-variant-numeric:tabular-nums}\n.pt-tempo .btn.sm{min-width:40px}\n.pt select{width:100%;font:inherit;font-size:16px;color:var(--text);background:var(--field);border:1px solid var(--line);border-radius:10px;padding:11px 10px}\n.pt-rollw{display:flex;background:var(--paper);border:1px solid var(--paper-line);border-radius:12px;overflow:hidden}\n.pt-keys{flex:none;display:block;cursor:pointer;border-right:1px solid #d8ccb8}\n.pt-roll{flex:1;min-width:0;overflow-x:auto}\n.pt-roll canvas{display:block;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n.pt-roll canvas.drag{cursor:grabbing!important}\n.pt-tap{width:100%;height:150px;border:0;border-radius:18px;background:var(--olive);color:#fff;font:900 26px var(--display);cursor:pointer;touch-action:manipulation}\n.pt-tap.on{background:var(--gold)}\n.pt .priv ul{margin:8px 0 0;padding-left:1.2em;font-size:14px;color:var(--muted)}\n.pt .priv li{margin:4px 0}\n.pt-head{align-items:center}\n.pt-ht{flex:1 1 260px;min-width:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px}\n.pt-dl{display:flex;flex-wrap:wrap;gap:6px}\n.pt-dl .btn{display:inline-flex;align-items:center;gap:6px}\n.pt-dl .btn.ghost{color:#2b2a22;border-color:#ddd0bb;background:#fffcf7}\n.pt-cols{display:contents}\n.pt-libbar{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}\n.pt-libbar .btn{display:inline-flex;align-items:center}\n.pt-n{margin-left:7px;min-width:20px;padding:0 6px;border-radius:999px;background:var(--line);font-size:12px;line-height:20px;text-align:center}\n.pt-n:empty{display:none}\n.pt-list{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px;max-height:55vh;overflow:auto}\n.pt-li{display:flex;align-items:stretch;gap:6px}\n.pt-lio{flex:1;min-width:0;text-align:left;display:grid;gap:2px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--text);font:inherit;cursor:pointer}\n.pt-lio b{font-size:15.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.pt-lio small{color:var(--muted);font-size:13px}\n.pt-li.on .pt-lio{border-color:var(--gold);box-shadow:inset 0 0 0 1px var(--gold)}\n.pt-lid{flex:none;min-width:44px;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--muted);font:inherit;font-weight:700;cursor:pointer}\n.pt-lid.sure{color:#fff;background:#b3412e;border-color:#b3412e;padding:0 10px}\n.pt-empty2{color:var(--muted);font-size:14.5px}\n.pt-lbar{border:1.5px solid #cfd8b4;background:#f7f9ef;border-radius:12px;padding:10px;margin:10px 0 4px;display:grid;gap:8px}\n.pt-lbar textarea{width:100%;min-height:78px;font:inherit;font-size:16px;line-height:1.45;color:#2b2a22;background:#fffcf7;border:1.5px solid #ddd0bb;border-radius:10px;padding:8px 10px;resize:vertical}\n.pt-lcount{font-size:13.5px;color:#4d5a24;font-weight:650;margin:0}\n.pt-lbar .pt-whelp b{color:#2b2a22}\n.pt-esyl{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;color:#6e6858;font-weight:700}\n.pt-esyl input{width:7.5em;min-height:36px;font:inherit;font-size:15px;color:#2b2a22;background:#fffcf7;border:1.5px solid #ddd0bb;border-radius:8px;padding:4px 8px}\n.pt-score .abcjs-lyric{fill:#2b2a22}\n.pt-wbar{border:1.5px solid #e2c9a2;background:#fff8ec;border-radius:12px;padding:10px;margin:10px 0 4px;display:grid;gap:8px}\n.pt-wtop{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n.pt-wtop b{display:inline-flex;align-items:center;font-size:15px}\n.pt-wpos{flex:1 1 auto;font-size:13.5px;color:#6e6858}\n.pt-wrow{display:flex;flex-wrap:wrap;gap:6px;align-items:center}\n.pt-wb{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-width:40px;min-height:40px;padding:4px 10px;border:1.5px solid #ddd0bb;border-radius:10px;background:#fffcf7;color:#2b2a22;font:inherit;font-size:15px;font-weight:650;cursor:pointer}\n.pt-wb[aria-pressed=true]{background:#2b2a22;color:#fffcf7;border-color:#2b2a22}\n.pt-wb:disabled{opacity:.4}\n.pt-wb span{font-size:13px}\n@media (max-width:700px){.pt-wb span{display:none}.pt-wb#pt-wrest,.pt-wb#pt-wback{font-size:13.5px}}\n.pt-wrow select{width:auto;min-height:40px;font-size:14px;color:#2b2a22;background:#fffcf7;border:1.5px solid #ddd0bb}\n.pt-wkeys{overflow-x:auto;-webkit-overflow-scrolling:touch;border-radius:8px;--kw:34px;--kb:22px}\n.pt-kb{position:relative;display:flex;height:96px;width:calc(var(--n) * var(--kw))}\n.pt-kw{flex:none;width:var(--kw);height:96px;border:1px solid #b9ad97;border-radius:0 0 6px 6px;background:#fff;position:relative;padding:0;cursor:pointer}\n.pt-kw span{position:absolute;bottom:4px;left:0;right:0;font-size:10.5px;color:#6e6858;font-weight:700}\n.pt-kbk{position:absolute;top:0;width:var(--kb);height:58px;background:#2b2a22;border:0;border-radius:0 0 5px 5px;z-index:2;padding:0;cursor:pointer}\n.pt-kw.on{background:#f5d9b4!important}.pt-kbk.on{background:#2b2a22!important;outline:2px solid #BD6B26}\n.pt-whelp{font-size:13px;color:#6e6858;margin:0}\n@keyframes ptflash{0%{background:#f5d9b4}100%{background:transparent}}\n.pt-wpos.flash{animation:ptflash .9s ease-out;border-radius:6px}\n.pt-kw.in span{color:#2b2a22}\n.pt-wtess{display:flex;align-items:center;gap:7px;font-size:13px;color:#6e6858;margin:0}\n.pt-wtess i{flex:none;width:14px;height:14px;border-radius:3px;border:1.5px solid}\n.pt-paper.writing .pt-score{cursor:crosshair}\n.pt-paper.writing .pt-dock{display:none!important}\n.pt-efig{display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex-basis:100%}\n.pt-efl{font-size:13.5px;color:#6e6858;font-weight:700;margin-right:2px}\n.pt-efig .pt-wb{min-height:38px}\n@media (max-width:700px){.pt-wpos{flex-basis:100%;order:3}.pt-wtop .btn{margin-left:auto}.pt-whelp{font-size:12.5px}}\n.pt-paper.writing .pt-score .abcjs-note{cursor:crosshair}\n.pt-link{border:0;background:none;color:var(--gold);font:inherit;font-weight:700;padding:0;cursor:pointer;display:inline-flex;align-items:center;text-decoration:underline}\n.pt-voices{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:10px 0 2px}\n.pt-voices:empty{display:none}\n.pt-vc{display:inline-flex;align-items:center;gap:7px;border:1.5px solid #ddd0bb;background:#fffcf7;color:#2b2a22;border-radius:999px;padding:6px 12px;font:inherit;font-size:14px;font-weight:650;cursor:pointer;min-height:36px}\n.pt-vc i{width:11px;height:11px;border-radius:50%;background:var(--vc);flex:none}\n.pt-vc.on{border-color:var(--vc);box-shadow:inset 0 0 0 1.5px var(--vc);background:#fff}\n.pt-vc b{font-weight:800;color:#6e6858;margin-left:2px}\n.pt-vadd{border:1.5px dashed #c9b994;background:transparent;color:#7a5a2e;border-radius:999px;padding:6px 13px;font:inherit;font-size:14px;font-weight:650;cursor:pointer;min-height:36px}\n.pt-vadd:hover{background:#fff7ea}\n.pt-fmt{display:inline-flex;border:1.5px solid #ddd0bb;border-radius:999px;overflow:hidden;margin-left:auto}\n.pt-fmt button{border:0;background:#fffcf7;color:#6e6858;font:inherit;font-size:13px;font-weight:650;padding:6px 11px;cursor:pointer;min-height:34px}\n.pt-fmt button[aria-pressed=true]{background:#2b2a22;color:#fffcf7}\n@media (max-width:560px){.pt-fmt{margin-left:0}}\n.pt-play select.pt-pwho{width:auto;flex:0 1 auto;max-width:100%;min-height:40px}\n.pt-vset{display:grid;gap:8px}\n.pt-vh{font-weight:800;font-size:16px;margin:0}\n.pt-vset .seg{margin:0}\n@media (min-width:1100px){.pt-cols{display:grid;grid-template-columns:1fr 1fr;gap:0 16px;align-items:start}.pt-paper{padding:16px 18px 12px}}\n.pt-score{position:relative}\n.pt-mhl{position:absolute;pointer-events:none;background:rgba(189,107,38,.13);border:2px solid rgba(189,107,38,.65);border-radius:6px;z-index:1}\n.pt-dock,.pt-wbar{position:sticky;bottom:calc(env(safe-area-inset-bottom) + 68px);z-index:4;box-shadow:0 -10px 24px -16px rgba(43,42,34,.5)}\n@media (min-width:1100px){.pt-dock,.pt-wbar{bottom:8px}}\n.pt-dock{display:grid!important;gap:7px;background:var(--paper);border:1px solid var(--paper-line);border-radius:12px;padding:9px 10px;margin-top:10px;max-height:48vh;overflow:auto}\n.pt-dock .pt-elab{font-size:13.5px;color:#6e6858;margin:0}\n.pt-drow{display:flex;flex-wrap:wrap;gap:6px;align-items:center}\n.pt-drow .btn.ghost{color:#2b2a22;border-color:#ddd0bb;background:#fffcf7}\n.pt-mext{display:inline-flex;gap:4px}\n.pt-mall{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;font-weight:650;color:#6e6858}\n.pt-mall input{width:18px;height:18px;accent-color:var(--gold)}\n.pt-wbar{max-height:62vh;overflow:auto;margin-top:10px}\n@media (max-width:700px){.pt-wbar .pt-wrow{flex-wrap:wrap;gap:5px}.pt-wbar .pt-wb{flex:none;min-width:34px;padding:4px 6px}#pt-wplay span,#pt-cplay span{display:none}.pt-wbar .pt-whelp,.pt-wbar .pt-wtess{display:none}.pt-kb,.pt-kw{height:72px}.pt-kbk{height:44px}.pt-wbar{gap:6px;padding:8px}.pt-dock{max-height:40vh;padding:7px 8px;gap:6px}.pt-drow,.pt-dock .pt-efig{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:1px}.pt-drow>*,.pt-dock .pt-efig>*{flex:none}.pt-dock .pt-elab{font-size:12.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}}\n@media (min-width:1100px){.pt-wbar{grid-template-columns:auto 1fr;column-gap:18px}.pt-wbar>*{grid-column:1/-1}.pt-wbar>.pt-wkeys{grid-column:1;grid-row:span 2;align-self:start}.pt-wbar>.pt-wtess,.pt-wbar>.pt-whelp{grid-column:2;align-self:start;margin:0}}\n.pt-pbtn{display:inline-flex;align-items:center;gap:6px}\n.pt-pbtn svg{flex:none}\n.pt-dock .pt-pwho{width:auto;min-height:36px;padding:4px 30px 4px 10px;font-size:14px;flex:none}\n.pt-dsep{width:1px;align-self:stretch;min-height:26px;background:var(--paper-line);margin:0 3px;flex:none}\n.pt-play{margin:10px 0 14px}\n.pt-mix{display:inline-flex;gap:4px;align-items:center;flex:none}\n.pt-mx{--vc:#6e6858;min-height:32px;min-width:34px;padding:3px 9px;border-radius:999px;border:1.5px solid var(--vc);background:#fffcf7;color:var(--vc);font:inherit;font-size:13px;font-weight:800;cursor:pointer;opacity:.6;text-decoration:line-through;text-decoration-thickness:1.5px;touch-action:manipulation}\n.pt-mx[aria-pressed=true]{background:var(--vc);color:#fff;opacity:1;text-decoration:none}\n.pt-mxall{--vc:#2b2a22;text-decoration:none;opacity:1;background:transparent;color:#2b2a22;border-color:#ddd0bb}\n.pt-mxall[aria-pressed=true]{background:#2b2a22;color:#fff;border-color:#2b2a22}\n.pt-wcur{position:absolute;width:3px;margin-left:-1px;border-radius:2px;background:var(--vc,#BD6B26);pointer-events:none;z-index:2;box-shadow:0 0 0 2px rgba(255,255,255,.7);animation:ptcur 1.1s ease-in-out infinite}\n.pt-wcur::before{content:'';position:absolute;top:-7px;left:-5px;border:6.5px solid transparent;border-top-color:var(--vc,#BD6B26)}\n@keyframes ptcur{50%{opacity:.45}}\n@media (prefers-reduced-motion:reduce){.pt-wcur{animation:none}}\n.pt-rob{display:none;align-items:center;gap:8px;flex-wrap:wrap;font-size:14px;font-weight:650;color:#6b3b14;background:#fbeee0;border:1px solid #ecd2b4;border-radius:10px;padding:7px 10px}\n.pt-ro .pt-rob{display:flex}\n.pt-ro #pt-elab,.pt-ro #pt-nrow,.pt-ro #pt-mrow,.pt-ro #pt-efig,.pt-ro #pt-undo,.pt-ro #pt-wgo,.pt-ro #pt-lgo,.pt-ro .pt-dsep,.pt-ro #pt-share,.pt-ro #pt-vadd,.pt-ro #pt-wbar,.pt-ro #pt-lbar{display:none!important}\n.pt-ro #pt-setr{opacity:.5}\n.pt-ro .pt-vc b{display:none}\n.pt-ro .pt-title{border-bottom-color:transparent!important}\n#pt-lock[aria-pressed=true]{background:#fbeee0;border-color:#ecd2b4;color:#6b3b14}\n.pt-chk{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.4;margin:6px 0 14px;cursor:pointer}\n.pt-chk input{width:20px;height:20px;flex:none;margin-top:2px;accent-color:var(--gold)}\n@media (max-width:700px){.pt-ro .pt-rob{flex-wrap:wrap}}\n.pt-aw{display:grid;gap:2px}\n.pt-ah{margin:18px 0 2px;font-size:16px}\n.pt-arec{align-items:center;gap:8px}\n.pt-arec span{min-width:110px;font-weight:700}\n.pt-tog{--vc:#2b2a22;text-decoration:none;opacity:1;color:#2b2a22;border-color:#ddd0bb;background:transparent;font-weight:750}\n.pt-tog[aria-pressed=true]{background:#2b2a22;color:#fff;border-color:#2b2a22}\n.pt-aw select{width:auto;min-height:32px;padding:2px 28px 2px 8px;font-size:14px;margin:0 2px}\n.pt-paper.chording .pt-dock{display:none!important}\n.pt-ccur{width:2px;border-radius:1px;box-shadow:0 0 0 2px rgba(255,255,255,.8)}\n.pt-cbar .pt-wb[aria-pressed=true]{background:#2b2a22;color:#fff;border-color:#2b2a22}\n.pt-cnota{display:inline-flex;margin-left:auto;flex:none}.pt-cnota button{flex:none;padding:6px 10px;font-size:13px}\n.pt-ro #pt-cgo{display:none!important}\n#pt-score .abcjs-chord{font-weight:700;fill:#6b3b14}\n@media (max-width:700px){.pt-wbar .pt-wtop{flex-wrap:wrap}.pt-wbar .pt-wtop .pt-wpos{order:9;flex:1 1 100%;white-space:normal;font-size:13px}}\n.pt-paper.practicing .pt-dock{display:none!important}\n.pt-score .pk-ok,.pt-score .pk-ok *{fill:#2f8a3a!important}\n.pt-score .pk-casi,.pt-score .pk-casi *{fill:#d98a1c!important}\n.pt-score .pk-mal,.pt-score .pk-mal *{fill:#c0392b!important}\n.pt-score .pk-nada,.pt-score .pk-nada *{fill:#a29c8e!important}\n.pt-prun{display:flex;gap:12px;align-items:center;flex-wrap:wrap}\n.pt-pstart{display:inline-flex;align-items:center;gap:8px}.pt-pstart.on{background:#c0392b;border-color:#c0392b}\n.pt-pmeter{display:flex;align-items:center;gap:10px;flex:1 1 260px;font-size:14px;color:#6e6858}\n.pt-pmeter b{font-size:18px;color:#2b2a22;min-width:48px;display:inline-block}\n.pt-pbarw{position:relative;flex:1;height:14px;border-radius:7px;background:#efe6d6;min-width:90px}\n.pt-pzone{position:absolute;left:30%;width:40%;top:0;bottom:0;background:rgba(47,138,58,.22);border-radius:7px}\n#pt-pneedle{position:absolute;top:-3px;left:50%;width:4px;height:20px;margin-left:-2px;border-radius:2px;background:#2b2a22;transition:left .08s}\n#pt-pneedle.ok{background:#2f8a3a}#pt-pneedle.casi{background:#d98a1c}#pt-pneedle.mal{background:#c0392b}\n.pt-pres{font-weight:650;margin:0;font-size:14.5px;color:#2b2a22}.pt-pres:empty{display:none}\n.pt-psel{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:650;color:#6e6858;flex:none}\n.pt-psel select{width:auto;min-height:34px;padding:2px 26px 2px 8px;font-size:14px}\n.pt-pspd{flex:none;display:inline-flex}.pt-pspd button{flex:none;padding:6px 10px;font-size:13px}\n@media (max-width:700px){.pt-plong{display:none}.pt-prbar .pt-wtop{flex-wrap:nowrap}.pt-prbar .pt-psel select{max-width:130px}}\n.pt-view{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:8px 0 0}\n.pt-vseg{margin-left:0;flex:none}\n.pt-tset{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}\n.pt-tset select{width:auto;min-height:34px;padding:2px 28px 2px 10px;font-size:14px;color:#2b2a22;background:#fffcf7;border:1.5px solid #ddd0bb}\n.pt-tinfo{font-size:13px;color:#6e6858;margin:6px 0 0}\n.pt-new{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:4px 0 16px}\n@media (min-width:900px){.pt-new{grid-template-columns:repeat(4,minmax(0,1fr))}}\n.pt-nc{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto;column-gap:10px;row-gap:2px;align-items:center;text-align:left;padding:11px 12px;border-radius:16px;border:1px solid var(--line);background:var(--panel);color:var(--text);font:inherit;cursor:pointer;min-height:78px;box-shadow:0 8px 20px -16px rgba(43,42,34,.5);overflow:hidden}\n.pt-nc .pt-nci{grid-row:1/3;width:34px;height:34px;border-radius:12px;display:grid;place-items:center;background:var(--ink-2);color:var(--gold-text)}\n.pt-nc b{font-size:14.5px;line-height:1.15;align-self:end}\n.pt-nc small{font-size:12px;color:var(--muted);line-height:1.25;align-self:start}\n.pt-nc1{background:var(--gold);border-color:var(--gold);color:var(--gold-ink)}\n.pt-nc1 small{color:inherit;opacity:.85}\n.pt-nc1 .pt-nci{background:rgba(255,255,255,.28);color:inherit}\n.pt-nc input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}\n.pt-nc:active{transform:translateY(1px)}\n.pt-dlw{position:relative}\n.pt-dl .btn .pt-caret{margin-left:-2px;opacity:.85}\n@media (max-width:560px){.pt-long{display:none}}\n.pt-menu{position:absolute;right:0;top:calc(100% + 6px);z-index:30;min-width:260px;background:#fffcf7;border:1px solid #ddd0bb;border-radius:14px;box-shadow:0 18px 40px -14px rgba(43,42,34,.45);padding:6px;display:grid;gap:2px}\n@media (max-width:1099px){.pt-menu{left:0;right:auto}}\n.pt-menu button{display:flex;align-items:center;gap:10px;text-align:left;border:0;background:none;color:#2b2a22;font:inherit;padding:9px 10px;border-radius:10px;cursor:pointer}\n.pt-menu button:hover,.pt-menu button:focus-visible{background:#f3ecdf;outline:none}\n.pt-menu span{display:grid}.pt-menu b{font-size:15px}.pt-menu small{font-size:12.5px;color:#6e6858}\n.pt-vline{display:flex;align-items:flex-start;gap:8px;margin:10px 0 2px}\n.pt-vline .pt-voices{flex:1;min-width:0;margin:0}\n.pt-voices .pt-vwb{margin-left:auto}\n.pt-vwb{flex:none;display:inline-flex;align-items:center;gap:6px;border:1.5px solid #ddd0bb;background:#fffcf7;color:#2b2a22;border-radius:999px;padding:6px 11px;font:inherit;font-size:14px;font-weight:650;min-height:36px;cursor:pointer;margin-left:auto}\n.pt-vwb[aria-expanded=true]{border-color:#2b2a22;box-shadow:inset 0 0 0 1px #2b2a22}\n.pt-caret{transition:transform .15s}\n[aria-expanded=true] .pt-caret{transform:rotate(180deg)}\n.pt-vpanel{border:1px solid #e6dccb;background:#fbf6ec;border-radius:12px;padding:8px 12px;margin:8px 0 2px}\n.pt-view{display:grid;gap:2px;margin:0}\n.pt-vrow{display:flex;align-items:center;gap:6px 10px;flex-wrap:wrap;padding:4px 0}\n.pt-vrow .pt-fmt{margin-left:0}\n.pt-vlab{min-width:70px;font-size:13px;font-weight:700;color:#6e6858}\n.pt-dock{grid-template-columns:minmax(0,1fr)}\n.pt-dbase{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 14px;min-width:0}\n.pt-dplay{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto}\n.pt-dplay .pt-mix{overflow-x:auto;scrollbar-width:none;min-width:0;flex:0 1 auto}\n.pt-dplay .pt-mix::-webkit-scrollbar{display:none}\n.pt-dplay .pt-mx{min-width:32px;padding:3px 8px}\n.pt-tools{display:flex;gap:2px;flex:1 1 300px;max-width:470px;min-width:0;justify-content:space-between}\n.pt-tool{position:relative;flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:2px;border:0;background:none;color:#2b2a22;font:inherit;font-size:11.5px;font-weight:700;padding:5px 2px 4px;border-radius:10px;cursor:pointer;min-width:0}\n.pt-tool svg{width:20px;height:20px;flex:none}\n.pt-tool span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}\n.pt-tool:hover{background:#f3ecdf}\n.pt-tool:disabled{opacity:.32;cursor:default;background:none}\n.pt-tool[aria-expanded=true]{background:#2b2a22;color:#fff}\n.pt-tdot{position:absolute;top:3px;left:calc(50% + 7px);width:7px;height:7px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 2px #fffcf7}\n.pt-sndp{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:2px 0 8px;border-bottom:1px solid var(--paper-line)}\n.pt-dock .pt-elab{font-size:12.5px}\n.pt-dplay .pt-mx{flex:none}\n.pt-join{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 10px;padding:10px 12px;border-radius:12px;background:var(--chip-bg,#f4ecdd);border:1px solid var(--line,#e6d7bd)}.pt-join p{margin:0;flex:1 1 200px;font-size:14px;font-weight:600}\n.pt-bq{display:grid;gap:8px;padding:10px 12px;border-radius:14px;background:#f4ecdd;border:1px solid #e6d7bd}\n.pt-bqtop{display:flex;align-items:center;gap:10px;min-width:0}.pt-bqtop b{display:inline-flex;align-items:center;gap:6px;font-size:14.5px;color:#2b2a22;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.pt-bqtop b .pt-i{width:18px;height:18px;flex:none}\n.pt-bqinfo{font-size:13px;font-weight:650;color:#6e6858;white-space:nowrap;margin-left:auto}.pt-bqtop .btn{flex:none;display:inline-flex;align-items:center;gap:6px}.pt-bq .pt-drow{flex-wrap:wrap;overflow:visible;row-gap:8px}\n.pt-bqspd{display:inline-flex;margin:0}.pt-bqspd button{min-width:54px;white-space:nowrap;flex:none}\n#pt-mloop .pt-i{width:17px;height:17px}\n.pt-mix.ovf{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 26px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 26px),transparent)}\n.pt-wgear{min-height:36px!important}\n@media (max-width:700px){.pt-dplay{gap:6px}.pt-dplay #pt-play{padding-left:12px;padding-right:13px}.pt-dplay .pt-mix{gap:3px}.pt-dplay .pt-mx{min-width:30px;padding:3px 7px;font-size:12.5px}.pt-tools{gap:0;flex-basis:100%;max-width:none}.pt-tool{font-size:11px;letter-spacing:-.02em;padding:5px 0 4px}#pt-wbar .pt-wtop .btn{margin-left:0}#pt-wbar .pt-wtop>b{margin-right:auto}.pt-voices{gap:5px}.pt-vc,.pt-vwb{font-size:13.5px;padding:5px 10px;gap:6px;min-height:34px}.pt-vadd{font-size:13.5px;padding:5px 11px;min-height:34px}}\n.pt-isel{display:grid;gap:2px;max-height:50vh;overflow:auto;margin:8px 0}\n.pt-isel .pt-chk{margin:4px 0}\n.pt-tab .abcjs-note,.pt-tab .abcjs-note *{cursor:pointer;touch-action:auto}\n";
try{const s=document.createElement('style');s.id='pt-css';s.textContent=PT_CSS;document.head.appendChild(s);}catch(e){}
/* Motor: audio -> notas -> partitura (ABC, MusicXML, MIDI). Sin dependencias. */
const Engine = (() => {
  const LET = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const NAT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const ES = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
  const TONIC = { '-6': 'Gb', '-5': 'Db', '-4': 'Ab', '-3': 'Eb', '-2': 'Bb', '-1': 'F', 0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'B' };
  const SHARPS = ['F', 'C', 'G', 'D', 'A', 'E', 'B'], FLATS = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];
  const median = a => { if (!a.length) return NaN; const s = Float64Array.from(a).sort(); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const norm = d => ((d % 12) + 18) % 12 - 6; // -6..5
  const sleep = () => new Promise(r => setTimeout(r, 0));

  /* ---------- YIN ---------- */
  function yin(x, off, W, tauMin, tauMax, sr, d, cm, th) {
    for (let tau = 1; tau <= tauMax; tau++) {
      let s = 0;
      for (let j = 0; j < W; j++) { const v = x[off + j] - x[off + j + tau]; s += v * v; }
      d[tau] = s;
    }
    let run = 0; cm[0] = 1;
    for (let tau = 1; tau <= tauMax; tau++) { run += d[tau]; cm[tau] = run > 0 ? d[tau] * tau / run : 1; }
    let tau = -1;
    for (let t = tauMin; t <= tauMax; t++) {
      if (cm[t] < th) { while (t + 1 <= tauMax && cm[t + 1] < cm[t]) t++; tau = t; break; }
    }
    /* Si nada baja del umbral (suenan a la vez la nota anterior u otras cuerdas, como en la bandurria), el primer mínimo
       razonable: el más hondo suele ser el periodo común de las dos notas, una o dos octavas por debajo */
    if (tau < 0) for (let t = tauMin + 1; t < tauMax; t++) if (cm[t] < 0.33 && cm[t] <= cm[t - 1] && cm[t] <= cm[t + 1]) { tau = t; break; }
    if (tau < 0) { let mn = Infinity; for (let t = tauMin; t <= tauMax; t++) if (cm[t] < mn) { mn = cm[t]; tau = t; } }
    let b = tau;
    if (tau > 1 && tau < tauMax) { const a = cm[tau - 1], c = cm[tau + 1], den = a + c - 2 * cm[tau]; if (den > 0) b = tau + (a - c) / (2 * den); }
    return [sr / b, 1 - cm[tau]];
  }

  /* Tono instantáneo (para la vista en directo) */
  function pitchOnce(buf, sr) {
    let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
    const rms = Math.sqrt(s / buf.length);
    if (rms < 0.01) return null;
    const tauMax = Math.min(Math.ceil(sr / 65), buf.length >> 1), W = buf.length - tauMax - 1;
    const d = new Float32Array(tauMax + 2), cm = new Float32Array(tauMax + 2);
    const [f, conf] = yin(buf, 0, W, Math.max(2, Math.floor(sr / 2600)), tauMax, sr, d, cm, 0.2);
    if (conf < 0.75 || !isFinite(f)) return null;
    return { f, midi: 69 + 12 * Math.log2(f / 440), rms };
  }

  /* ---------- Análisis completo ---------- */
  async function analyze(x, sr, onProgress) {
    const HOP = Math.round(sr * 0.0116), W = Math.round(sr * 0.0232);
    const tauMin = Math.max(2, Math.floor(sr / 2600)), tauMax = Math.ceil(sr / 65);
    const n = Math.max(0, Math.floor((x.length - W - tauMax - 1) / HOP));
    const rms = new Float32Array(n), midi = new Float32Array(n).fill(NaN), conf = new Float32Array(n), alt = new Float32Array(n).fill(NaN);
    for (let i = 0; i < n; i++) {
      let s = 0; const o = i * HOP;
      for (let j = 0; j < W; j++) s += x[o + j] * x[o + j];
      rms[i] = Math.sqrt(s / W);
    }
    const sorted = Float32Array.from(rms).sort();
    const p95 = sorted[Math.floor(n * 0.95)] || 0, p10 = sorted[Math.floor(n * 0.1)] || 0;
    const thr = Math.max(0.003, p95 * 0.05, Math.min(p10 * 2.5, p95 * 0.2));
    const d = new Float32Array(tauMax + 2), cm = new Float32Array(tauMax + 2);
    let t0 = Date.now();
    for (let i = 0; i < n; i++) {
      if (rms[i] > thr) {
        const [f, c] = yin(x, i * HOP, W, tauMin, tauMax, sr, d, cm, 0.15);
        conf[i] = c;
        if (c > 0.72 && f > 60 && f < 2700) {
          midi[i] = 69 + 12 * Math.log2(f / 440);
          /* Otra lectura más aguda posible: cuando dos cuerdas suenan a la vez (la nueva y una al aire que sigue sonando, como
             La y Mi en la bandurria), el hueco más hondo es el «tono común» de las dos, una o dos octavas por debajo, y la nota
             de verdad queda en un hueco algo menos hondo, más arriba. Se guarda por si luego la nota se queda sola muy abajo. */
          /* El hueco agudo tiene que caer en tau/2, tau/3, tau/4…: la nota real es un armónico exacto del tono común */
          const tau = sr / f; let bt = 0, bv = 0.5;
          for (let t = tauMin + 1; t < tau * 0.75; t++) if (cm[t] < bv && cm[t] <= cm[t - 1] && cm[t] <= cm[t + 1]) {
            const k = Math.round(tau / t); if (k >= 2 && k <= 6 && Math.abs(tau / t - k) < 0.15 * k) { bv = cm[t]; bt = t; }
          }
          if (bt) { const a0 = cm[bt - 1], c0 = cm[bt + 1], den = a0 + c0 - 2 * cm[bt], tb = den > 0 ? bt + (a0 - c0) / (2 * den) : bt;
            /* si cae cerca de un armónico exacto del tono común, el armónico (la otra cuerda desplaza un poco el hueco) */
            const am = 69 + 12 * Math.log2(sr / tb / 440), hm = midi[i] + 12 * Math.log2(Math.round(tau / tb));
            alt[i] = Math.abs(am - hm) < 1.2 ? hm : am; }
        }
      }
      if (Date.now() - t0 > 40) { if (onProgress) onProgress(i / n); await sleep(); t0 = Date.now(); }
    }
    if (onProgress) onProgress(1);
    const T = i => (i * HOP + W * 0.5) / sr;
    const voiced = i => !isNaN(midi[i]);
    // corrección de octavas aisladas
    const m = Float32Array.from(midi);
    for (let i = 0; i < n; i++) {
      if (!voiced(i)) continue;
      const nb = []; for (let k = Math.max(0, i - 7); k <= Math.min(n - 1, i + 7); k++) if (voiced(k)) nb.push(midi[k]);
      const md = median(nb);
      if (Math.abs(midi[i] - md - 12) < 1.2) m[i] = midi[i] - 12; else if (Math.abs(midi[i] - md + 12) < 1.2) m[i] = midi[i] + 12;
    }
    // mediana de 5
    const sm = Float32Array.from(m);
    for (let i = 0; i < n; i++) {
      if (!voiced(i)) continue;
      const nb = []; for (let k = Math.max(0, i - 2); k <= Math.min(n - 1, i + 2); k++) if (voiced(k)) nb.push(m[k]);
      sm[i] = median(nb);
    }
    // afinación global (media circular de la parte fraccionaria)
    let cs = 0, sn = 0, wsum = 0;
    for (let i = 0; i < n; i++) if (voiced(i)) { const a = 2 * Math.PI * (sm[i] - Math.round(sm[i])); cs += rms[i] * Math.cos(a); sn += rms[i] * Math.sin(a); wsum += rms[i]; }
    let tuning = 0;
    if (wsum > 0 && Math.hypot(cs, sn) / wsum > 0.3) tuning = Math.atan2(sn, cs) / (2 * Math.PI);
    for (let i = 0; i < n; i++) if (voiced(i)) sm[i] -= tuning;
    // puentear huecos de 1-2 tramas con energía
    const v = new Uint8Array(n); for (let i = 0; i < n; i++) v[i] = voiced(i) ? 1 : 0;
    for (let i = 1; i < n - 1; i++) {
      if (v[i] || !v[i - 1]) continue;
      let j = i; while (j < n && !v[j] && j - i < 3) j++;
      if (j < n && v[j] && j - i <= 2 && Math.abs(sm[j] - sm[i - 1]) < 0.6) {
        let ok = true; for (let k = i; k < j; k++) if (rms[k] <= thr) ok = false;
        if (ok) for (let k = i; k < j; k++) { v[k] = 1; sm[k] = sm[i - 1]; }
      }
    }
    // ataques por energía
    const db = new Float32Array(n); for (let i = 0; i < n; i++) db[i] = 20 * Math.log10(rms[i] + 1e-9);
    const onset = new Uint8Array(n); let last = -99;
    for (let i = 5; i < n - 3; i++) {
      if (!v[i] || i - last < 7) continue;
      let mn = Infinity; for (let k = i - 5; k < i; k++) mn = Math.min(mn, db[k]);
      if (db[i] - mn > 7 && db[i + 3] - mn > 5) { onset[i] = 1; last = i; }
    }
    /* Trémolo (bandurria, laúd, mandolina…): la misma nota con la púa muy deprisa, 8 golpes por segundo o más.
       Cada golpe es una subida brusca de energía (en menos de 25 ms) sin que cambie la nota. Cuatro golpes o más así seguidos
       son una sola nota larga con trémolo, no muchas notas cortas. El vibrato de la voz sube y baja despacio y no cuenta. */
    const trem = new Uint8Array(n), hits = [];
    const pAt = i => { for (let d = 0; d <= 3; d++) { if (i + d < n && v[i + d]) return sm[i + d]; if (i - d >= 0 && v[i - d]) return sm[i - d]; } return NaN; };
    for (let i = 3; i < n - 1; i++) {
      if (rms[i] <= thr) continue;
      const mn = Math.min(db[i - 1], db[i - 2], db[i - 3]);
      if (db[i] > db[i - 1] && db[i] >= db[i + 1] && db[i] - mn > 1.5 && db[i] - db[i - 2] > 1.2) hits.push(i);
    }
    const gMax = Math.round(0.125 * sr / HOP);
    for (let a = 0; a < hits.length;) {
      const p0 = pAt(hits[a]); let b = a;
      while (b + 1 < hits.length) {
        const g = hits[b + 1] - hits[b], p1 = pAt(hits[b + 1]);
        if (g < 3 || g > gMax || !(Math.abs(p1 - p0) < 0.6)) break;
        let gap = false; for (let k = hits[b]; k <= hits[b + 1]; k++) if (rms[k] <= thr) { gap = true; break; }
        if (gap) break;
        b++;
      }
      if (b - a >= 3 && isFinite(p0)) {
        const z = Math.min(n - 1, hits[b] + Math.round((hits[b] - hits[a]) / (b - a)));
        for (let k = hits[a]; k <= z; k++) {
          trem[k] = 1; if (k > hits[a]) onset[k] = 0;
          if (!v[k] && rms[k] > thr) { v[k] = 1; sm[k] = p0; }
        }
      }
      a = b + 1;
    }
    // segmentación
    const MINF = 5, notes = [];
    let cur = null;
    const close = endF => {
      if (!cur) return;
      const len = endF - cur.sf + 1;
      if (len >= MINF) {
        const a = cur.sf + Math.floor(len * 0.2), b = endF - Math.floor(len * 0.1);
        const vals = []; let e = 0;
        for (let k = a; k <= b; k++) if (v[k]) vals.push(sm[k]);
        for (let k = cur.sf; k <= endF; k++) e += rms[k];
        const pf = median(vals); let tr = 0; for (let k = cur.sf; k <= endF; k++) tr += trem[k];
        /* la lectura aguda que más se repite en el centro de la nota (si sale en una cuarta parte de las tramas o más) */
        const cnt = new Map(); for (let k = a; k <= b; k++) if (v[k] && !isNaN(alt[k])) { const r = Math.round(alt[k] - tuning); cnt.set(r, (cnt.get(r) || 0) + 1); }
        let am = NaN, ac = 0; cnt.forEach((c, r) => { if (c > ac || (c === ac && Math.abs(r - Math.round(pf)) < Math.abs(am - Math.round(pf)))) { ac = c; am = r; } });
        if (isFinite(pf)) notes.push({ start: T(cur.sf), end: T(endF) + HOP / sr, midi: Math.round(pf), pf, energy: e / len, byOnset: cur.byOnset, fx: tr * 2 >= len ? 4 : 0, alt: ac >= 2 && ac * 4 >= b - a + 1 ? am : NaN });
      }
      cur = null;
    };
    for (let i = 0; i < n; i++) {
      if (!v[i]) { close(i - 1); continue; }
      if (!cur) { cur = { sf: i, ema: sm[i], dev: 0, ds: -1, byOnset: !!onset[i] }; continue; }
      if (Math.abs(sm[i] - cur.ema) > 0.7) {
        if (cur.dev === 0) cur.ds = i;
        if (++cur.dev >= 4) { const ds = cur.ds; close(ds - 1); cur = { sf: ds, ema: sm[i], dev: 0, ds: -1, byOnset: false }; }
      } else { cur.dev = 0; cur.ema = cur.ema * 0.85 + sm[i] * 0.15; }
      if (onset[i] && i - cur.sf >= MINF) { close(i - 1); cur = { sf: i, ema: sm[i], dev: 0, ds: -1, byOnset: true }; }
    }
    close(n - 1);
    // fusionar notas iguales contiguas sin ataque
    const out = [];
    for (const nt of notes) {
      const p = out[out.length - 1];
      /* la misma nota sin ataque nuevo: sigue la anterior (también la cola que se apaga tras un hueco corto, o los trozos de un trémolo) */
      if (p && p.midi === nt.midi && ((!nt.byOnset && (nt.start - p.end < 0.03 || (nt.start - p.end < 0.1 && nt.energy < p.energy * 0.6))) || (p.fx & nt.fx & 4 && nt.start - p.end < 0.08))) { p.end = nt.end; p.fx |= nt.fx; continue; }
      out.push(nt);
    }
    /* Notas que caen muy por debajo de las de alrededor (9 semitonos o más) y que tenían otra lectura más aguda que encaja con
       ellas: era el «tono común» de dos cuerdas sonando a la vez, no la nota tocada. Se sube a la lectura aguda. */
    const ctxOf = i => median(out.slice(Math.max(0, i - 3), i).concat(out.slice(i + 1, i + 4)).map(x => x.midi));
    for (let pass = 0; pass < 3; pass++) out.forEach((nt, i) => {
      if (!isFinite(nt.alt) || out.length < 3) return;
      const c = ctxOf(i);
      if (nt.midi <= c - 9 && Math.abs(nt.alt - c) <= 7) { nt.pf = nt.alt; nt.midi = Math.round(nt.alt); nt.alt = NaN; }
    });
    out.forEach((nt, i) => { nt.id = i; delete nt.alt; });
    return { notes: out, track: { hop: HOP / sr, t0: W * 0.5 / sr, midi: sm, voiced: v }, duration: x.length / sr, tuning };
  }

  /* ---------- Tempo ---------- */
  function coherence(on, w, B) {
    let c1 = 0, s1 = 0, c2 = 0, s2 = 0, ws = 0;
    for (let i = 0; i < on.length; i++) {
      const a = 2 * Math.PI * on[i] / B;
      c1 += w[i] * Math.cos(a); s1 += w[i] * Math.sin(a); c2 += w[i] * Math.cos(2 * a); s2 += w[i] * Math.sin(2 * a); ws += w[i];
    }
    let ph = Math.atan2(s1, c1) / (2 * Math.PI) * B; if (ph < 0) ph += B;
    return { score: (Math.hypot(c1, s1) + 0.5 * Math.hypot(c2, s2)) / ws, phase: ph };
  }
  function estimateTempo(notes, compound) {
    const PC = compound ? 66 : 105, LO = compound ? 40 : 27, HI = compound ? 160 : 120;
    if (notes.length < 3) return { bpm: 100, phase: notes.length ? notes[0].start : 0 };
    const on = notes.map(n => n.start), w = notes.map(n => Math.min(1.5, n.end - n.start) + 0.2);
    const FR = 100, L = Math.ceil((on[on.length - 1] + 1) * FR), env = new Float32Array(L);
    on.forEach((t, k) => { const c = t * FR; for (let i = Math.max(0, Math.floor(c - 6)); i < Math.min(L, c + 7); i++) env[i] += w[k] * Math.exp(-((i - c) ** 2) / 8); });
    const ac = new Float32Array(500);
    for (let lag = 20; lag < 500; lag++) { let s = 0; for (let i = 0; i + lag < L; i++) s += env[i] * env[i + lag]; ac[lag] = s; }
    let best = 60, bs = -1;
    for (let lag = LO; lag <= HI; lag++) {
      const bpm = 6000 / lag, prior = Math.exp(-0.5 * (Math.log2(bpm / PC) / 0.8) ** 2);
      const s = (ac[lag] + 0.5 * (ac[2 * lag] || 0) + 0.33 * (ac[3 * lag] || 0)) * prior;
      if (s > bs) { bs = s; best = lag; }
    }
    let bpm0 = 6000 / best, bestBpm = bpm0, bestSc = -1;
    for (let b = bpm0 * 0.94; b <= bpm0 * 1.06; b += 0.2) { const c = coherence(on, w, 60 / b); if (c.score > bestSc) { bestSc = c.score; bestBpm = b; } }
    const bpm = Math.round(bestBpm);
    return { bpm, phase: coherence(on, w, 60 / bpm).phase };
  }
  function tapTempo(taps) {
    if (taps.length < 4) return null;
    const iv = []; for (let i = 1; i < taps.length; i++) iv.push(taps[i] - taps[i - 1]);
    const B0 = median(iv); if (!(B0 > 0.2 && B0 < 2)) return null;
    const k = taps.map(t => Math.round((t - taps[0]) / B0));
    const N = taps.length, mk = k.reduce((a, b) => a + b, 0) / N, mt = taps.reduce((a, b) => a + b, 0) / N;
    let num = 0, den = 0; for (let i = 0; i < N; i++) { num += (k[i] - mk) * (taps[i] - mt); den += (k[i] - mk) ** 2; }
    const bpm = Math.round(60 / (num / den)), B = 60 / bpm;
    let c = 0, s = 0; taps.forEach(t => { const a = 2 * Math.PI * t / B; c += Math.cos(a); s += Math.sin(a); });
    let ph = Math.atan2(s, c) / (2 * Math.PI) * B; if (ph < 0) ph += B;
    return { bpm, phase: ph };
  }

  /* ---------- Tonalidad y ortografía ---------- */
  const KMAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
  const KMIN = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  function corr(a, b) { const ma = a.reduce((x, y) => x + y) / 12, mb = b.reduce((x, y) => x + y) / 12; let n = 0, da = 0, dbb = 0; for (let i = 0; i < 12; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; dbb += (b[i] - mb) ** 2; } return da && dbb ? n / Math.sqrt(da * dbb) : 0; }
  function detectKey(events) {
    const h = new Array(12).fill(0); events.forEach(e => { h[((e.midi % 12) + 12) % 12] += e.e - e.s; });
    if (!h.some(x => x)) return { fifths: 0, minor: false };
    let best = { r: -9 }; const tot = h.reduce((a, b) => a + b, 0);
    const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 9, 10, 11];
    for (let pc = 0; pc < 12; pc++) for (const minor of [false, true]) {
      const prof = minor ? KMIN : KMAJ, rot = h.map((_, i) => prof[((i - pc) % 12 + 12) % 12]);
      let out = 0; h.forEach((v, i) => { if (!(minor ? MIN : MAJ).includes(((i - pc) % 12 + 12) % 12)) out += v; });
      const r = corr(h, rot) - 1.5 * out / tot;
      if (r > best.r) best = { r, pc, minor };
    }
    const majPc = best.minor ? (best.pc + 3) % 12 : best.pc;
    return { fifths: norm(majPc * 7), minor: best.minor };
  }
  function keyInfo(fifths, minor) {
    const tn = TONIC[fifths], L0 = LET.indexOf(tn[0]), T = (NAT[tn[0]] + (tn[1] === 'b' ? -1 : tn[1] === '#' ? 1 : 0) + 12) % 12;
    const map = {}, steps = [0, 2, 4, 5, 7, 9, 11];
    const put = (pc, letter) => { map[pc] = { letter, alter: norm(pc - NAT[letter]) }; };
    steps.forEach((s, i) => put((T + s) % 12, LET[(L0 + i) % 7]));
    if (minor) { const tm = (T + 9) % 12; if (!map[(tm + 11) % 12]) put((tm + 11) % 12, LET[(L0 + 4) % 7]); if (!map[(tm + 9) % 12]) put((tm + 9) % 12, LET[(L0 + 3) % 7]); }
    for (let pc = 0; pc < 12; pc++) {
      if (map[pc]) continue;
      const nat = LET.find(l => NAT[l] === pc);
      if (nat) put(pc, nat);
      else if (fifths >= 0) put(pc, LET.find(l => NAT[l] === (pc + 11) % 12));
      else put(pc, LET.find(l => NAT[l] === (pc + 1) % 12));
    }
    const sig = {}; LET.forEach(l => sig[l] = 0);
    if (fifths > 0) SHARPS.slice(0, fifths).forEach(l => sig[l] = 1); else FLATS.slice(0, -fifths).forEach(l => sig[l] = -1);
    const majName = tn, minPc = (T + 9) % 12, mL = LET[(L0 + 5) % 7], mAlt = norm(minPc - NAT[mL]);
    const minName = mL + (mAlt > 0 ? '#' : mAlt < 0 ? 'b' : '');
    return { fifths, minor, map, sig, abc: minor ? minName + 'm' : majName, name: minor ? minName : majName, tonic: minor ? minPc : T };
  }
  function spell(midi, ki) {
    const s = ki.map[((midi % 12) + 12) % 12], nat = midi - s.alter;
    return { letter: s.letter, alter: s.alter, octave: Math.floor(nat / 12) - 1 };
  }
  function esName(n) { // "Sol", "Si♭", "Fa♯m" -> nombres en español
    const acc = n[1] === '#' ? '♯' : n[1] === 'b' ? '♭' : '';
    return ES[n[0]] + acc;
  }
  function midiName(m) { const pc = ((Math.round(m) % 12) + 12) % 12; return ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si'][pc]; }

  /* ---------- Partitura ---------- */
  const METERS = { '2/4': { len: 8, beat: 4, num: 2, den: 4 }, '3/4': { len: 12, beat: 4, num: 3, den: 4 }, '4/4': { len: 16, beat: 4, num: 4, den: 4 }, '6/8': { len: 12, beat: 6, num: 6, den: 8 } };
  function decompose(pos, dur, mt) {
    const vals = mt.beat === 6 ? [12, 6, 4, 3, 2, 1] : [16, 12, 8, 6, 4, 3, 2, 1];
    const out = [];
    while (dur > 0) {
      let pick = 1;
      for (const c of vals) {
        if (c > dur || pos + c > mt.len) continue;
        if (c >= mt.beat) { if (pos % mt.beat) continue; }
        else if (Math.floor(pos / mt.beat) !== Math.floor((pos + c - 1) / mt.beat)) continue;
        pick = c; break;
      }
      out.push(pick); pos += pick; dur -= pick;
    }
    return out;
  }
  /* opts: bpm, meter, grid(1|2), pickup(16ths), anchor:{downbeat}|{phase}, transpose, key:'auto'|fifths, clef:'auto'|'treble'|'bass', title
     Varias voces: buildMulti(conjuntos de notas, opts + clefs[]) — todas comparten la misma rejilla, armadura y compases. */
  function quantize(live, origin, o) {
    const gsx = 60 / o.bpm / METERS[o.meter].beat * o.grid;
    let ev = [];
    for (const n of live) {
      let s = Math.round((n.start - origin) / gsx) * o.grid, e = Math.round((n.end - origin) / gsx) * o.grid;
      if (e <= 0) continue; if (s < 0) s = 0; if (e <= s) e = s + o.grid;
      const dd = e - s, q = dd > 8 ? 4 : dd > 4 ? 2 : 1;
      if (q > o.grid && !n.exact) e = s + Math.max(q, Math.round(dd / q) * q);
      ev.push({ s, e, rs: n.exact ? s : (n.start - origin) / (gsx / o.grid), re: n.exact ? e : (n.end - origin) / (gsx / o.grid), midi: n.midi + (o.transpose || 0), id: n.id, sec: n.end - n.start, exact: !!n.exact, fx: n.fx || 0 });
    }
    ev.sort((a, b) => a.s - b.s || b.sec - a.sec);
    const ded = [];
    for (const x of ev) { const p = ded[ded.length - 1]; if (p && p.s === x.s) continue; ded.push(x); }
    ev = ded;
    for (let i = 0; i < ev.length; i++) {
      const nx = ev[i + 1]; if (!nx) break;
      if (ev[i].e > nx.s) ev[i].e = nx.s;
      const gap = nx.s - ev[i].e, dur = ev[i].e - ev[i].s;
      const fl = o.fill === 'auto' || o.fill == null ? gap <= 1 || (gap <= 2 && dur >= 4) : gap <= o.fill * METERS[o.meter].beat;
      if (gap > 0 && !ev[i].exact && fl) ev[i].e = nx.s;
    }
    return ev;
  }
  function measuresOf(ev, bounds, mt, ki, cuts) {
    const out = []; cuts = cuts || [];
    /* Tramos [a, z) partidos donde haya un acorde: así el acorde cae al principio de una nota o de un silencio */
    const segs = (a, z) => { const r = [a]; for (const c of cuts) if (c > a && c < z) r.push(c); r.push(z); return r; };
    for (let k = 0; k < bounds.length - 1; k++) {
      const mb = bounds[k], me = bounds[k + 1], shift = mt.len - (me - mb), items = [];
      const acc = {};
      const add = (start, len, x, tieStop, tieStart) => {
        decompose(start - mb + shift, len, mt).forEach((d, i, arr) => {
          const it = { dur: d, rest: !x, beatEnd: (start - mb + shift + d) % mt.beat === 0, pos: start };
          if (x) {
            const sp = spell(x.midi, ki), keyk = sp.letter + sp.octave;
            const curA = keyk in acc ? acc[keyk] : ki.sig[sp.letter];
            Object.assign(it, sp, { midi: x.midi, id: x.id, fx: x.fx || 0, tieStop: i > 0 || tieStop, tieStart: i < arr.length - 1 || tieStart, showAcc: sp.alter !== curA || (i === 0 && tieStop && sp.alter !== ki.sig[sp.letter]) });
            acc[keyk] = sp.alter;
          }
          items.push(it); start += d;
        });
      };
      let pos = mb;
      for (const x of ev) {
        if (x.e <= mb || x.s >= me) continue;
        const a = Math.max(x.s, mb), z = Math.min(x.e, me);
        if (a > pos) { const sg = segs(pos, a); for (let i = 0; i < sg.length - 1; i++) add(sg[i], sg[i + 1] - sg[i], null); }
        const sg = segs(a, z);
        for (let i = 0; i < sg.length - 1; i++) add(sg[i], sg[i + 1] - sg[i], x, i > 0 || x.s < mb, i < sg.length - 2 || x.e > me);
        pos = z;
      }
      if (pos < me) { const sg = segs(pos, me); for (let i = 0; i < sg.length - 1; i++) add(sg[i], sg[i + 1] - sg[i], null); }
      const empty = items.every(i => i.rest) && !cuts.some(c => c > mb && c < me);
      out.push({ items: empty && me - mb === mt.len ? [{ rest: true, dur: mt.len, full: true, pos: mb }] : items, len: me - mb, pickup: false });
    }
    return out;
  }
  function buildMulti(sets, o) {
    const mt = METERS[o.meter], s16 = 60 / o.bpm / mt.beat, beatSec = s16 * mt.beat;
    const lives = sets.map(ns => ns.filter(n => !n.deleted));
    const all = [].concat(...lives);
    const res = { meter: o.meter, mt, bpm: o.bpm, title: o.title || '', measures: [], events: [], pickup: 0, s16, origin: 0, voices: [] };
    const emptyKey = () => o.key === 'auto' || o.key == null ? keyInfo(0, false) : keyInfo(+o.key, false), emptyClef = o.clef === 'bass' ? 'bass' : 'treble';
    if (!all.length) { res.key = emptyKey(); res.clef = emptyClef; res.voices = sets.map(() => ({ events: [], measures: [], clef: emptyClef })); if (o.anchor && o.anchor.downbeat != null) res.origin = o.anchor.downbeat - o.pickup * s16; res.pickup = o.pickup; return res; }
    const first = Math.min(...all.map(n => n.start));
    let downbeat;
    if (o.anchor && o.anchor.downbeat != null) {
      downbeat = o.anchor.downbeat;
      if (!o.pickup && !o.anchor.fixed) {
        const msec = s16 * mt.len;
        while (first > downbeat + msec - beatSec * 0.5) downbeat += msec;
        if (sets.length > 1) while (first < downbeat - beatSec * 0.5) downbeat -= msec;
      }
    } else {
      const ph = o.anchor && o.anchor.phase != null ? o.anchor.phase : first;
      const target = first + o.pickup * s16;
      downbeat = ph + Math.round((target - ph) / beatSec) * beatSec;
    }
    const origin = downbeat - o.pickup * s16;
    Object.assign(res, { pickup: o.pickup, origin, s16 });
    const evs = lives.map(l => quantize(l, origin, o));
    const allEv = [].concat(...evs);
    if (!allEv.length) { res.key = emptyKey(); res.clef = emptyClef; res.voices = sets.map(() => ({ events: [], measures: [], clef: emptyClef })); return res; }
    const ki = o.key === 'auto' || o.key == null ? (() => { const k = detectKey(allEv); return keyInfo(k.fifths, k.minor); })() : keyInfo(+o.key, false);
    res.key = ki;
    /* Acordes: guardados en segundos como las notas; aquí pasan a semicorcheas (uno por posición) */
    const chm = new Map();
    (o.chords || []).forEach((c, i) => { const pos = Math.round((c.t - origin) / s16); if (pos >= 0 && isFinite(pos)) chm.set(pos, { pos, r: c.r, q: c.q || '', f: c.f || 0, i }); });
    res.chords = [...chm.values()].sort((a, b) => a.pos - b.pos); res.chordK = o.chordK || 0;
    const total = Math.max(...allEv.map(x => x.e), o.minEnd || 0, ...res.chords.map(c => c.pos + 1));
    /* «Quitar compases vacíos del principio»: solo se salta los compases enteros antes de la primera nota o acorde */
    const lead = o.trim && !o.pickup ? Math.floor(Math.min(...allEv.map(x => x.s), ...res.chords.map(c => c.pos)) / mt.len) * mt.len : 0;
    const bounds = [lead]; let b = lead + (o.pickup > 0 ? o.pickup : mt.len); bounds.push(b);
    while (b < total) { b += mt.len; bounds.push(b); }
    res.bounds = bounds;
    res.voices = evs.map((ev, k) => {
      const med = median(ev.map(x => x.midi));
      const want = o.clefs && o.clefs[k];
      const clef = want && want !== 'auto' ? want : o.clef === 'auto' || !o.clef ? (med < 57 ? 'bass' : 'treble') : o.clef;
      const ms = measuresOf(ev, bounds, mt, ki, k === res.chordK ? res.chords.map(c => c.pos) : null);
      if (o.pickup > 0 && ms.length) ms[0].pickup = true;
      ev.forEach(x => { x.v = k; });
      return { events: ev, measures: ms, clef };
    });
    res.events = [].concat(...res.voices.map(v => v.events)).sort((a, b) => a.s - b.s);
    res.measures = res.voices[0].measures; res.clef = res.voices[0].clef;
    return res;
  }
  function buildScore(notes, o) { return buildMulti([notes], o); }

  /* ---------- ABC ---------- */
  function abcPitch(it) {
    let s = it.letter;
    if (it.octave >= 5) { s = s.toLowerCase() + "'".repeat(it.octave - 5); } else s += ','.repeat(4 - it.octave);
    return s;
  }
  /* Letra: lyr[k] = Map(id de nota -> { k: 'syl' | 'ext' | 'skip', t: texto, h: guion detrás, sy: begin|middle|end|single, ext: sigue en más notas }) */
  const lyrSyl = t => String(t || '').replace(/[-_*~|\\%\n\r]/g, '').trim().replace(/\s+/g, '~');
  function wTok(it, lm) {
    if (it.tieStop || !lm) return '*';
    const t = lm.get(it.id); if (!t) return '*';
    if (t.k === 'syl') { const x = lyrSyl(t.t); return x ? x + (t.h ? '-' : '') : '*'; }
    return t.k === 'ext' ? '_' : '*';
  }
  const wLine = ws => { while (ws.length && ws[ws.length - 1] === '*') ws.pop(); return ws.some(w => w !== '*' && w !== '_') ? 'w: ' + ws.join(' ') + '\n' : ''; };
  /* Varias voces: lay = { per: compases por línea, fmt: '4' | 'coro', parts: [{ part, name, abbr }] } */
  const chQ = t => '"' + String(t).replace(/["\\]/g, '') + '"';
  /* Ligaduras de expresión: cada nota marcada «empieza» se une con la siguiente marcada «acaba» de la misma voz */
  function slurSets(ms) {
    const S = new Set(), E = new Set(); let open = null;
    (ms || []).forEach(m => m.items.forEach(it => {
      if (it.rest || it.id == null || it.tieStop) return;
      if (it.fx & 16 && open != null) { S.add(open); E.add(it.id); open = null; return; }
      if (it.fx & 8) open = it.id;
    }));
    return { S, E };
  }
  const slO = (it, sl) => sl && !it.rest && !it.tieStop && sl.S.has(it.id) ? '(' : '';
  const slC = (it, sl) => sl && !it.rest && !it.tieStart && sl.E.has(it.id) ? ')' : '';
  const trD = it => it.fx & 4 ? '!//!' : '';
  function voiceItems(ms, octUp, map, outRef, lm, cht, sl) {
    const ws = []; outRef.w = ws;
    const accS = { '-2': '__', '-1': '_', 0: '=', 1: '^', 2: '^^' };
    let abc = outRef.s;
    ms.forEach((m, k) => {
      for (const it of m.items) {
        const st0 = abc.length;
        abc += slO(it, sl);
        if (cht && it.pos != null && cht.has(it.pos)) abc += chQ(cht.get(it.pos));
        if (it.rest) abc += it.full ? 'Z' : 'z' + (it.dur > 1 ? it.dur : '');
        else {
          abc += trD(it) + (it.showAcc ? accS[it.alter] : '') + abcPitch(octUp ? Object.assign({}, it, { octave: it.octave + 1 }) : it) + (it.dur > 1 ? it.dur : '') + (it.tieStart ? '-' : '') + slC(it, sl);
          map.push({ start: st0, end: abc.length, id: it.id }); ws.push(wTok(it, lm));
        }
        if (it.beatEnd || it.rest) abc += ' ';
      }
      abc += m.last ? '|]' : '| ';
    });
    outRef.s = abc;
  }
  /* Orden de las voces que da la app (el solista arriba y luego de la más aguda a la más grave) */
  const byOrd = (a, b) => a.p.ord != null && b.p.ord != null ? a.p.ord - b.p.ord : 0;
  /* Solista: sol si canta agudo, sol octavada si es voz de hombre, fa si es muy grave */
  function soloClef(ev) { const m = median((ev || []).map(e => e.midi)); return !(m < 59) ? 'treble' : m >= 48 ? 'treble-8' : 'bass'; }
  function toABCMulti(sc, lay, lyr) {
    const q = sc.mt.beat === 6 ? '3/8' : '1/4';
    const vs = sc.voices.map((v, k) => ({ v, k, p: lay.parts[k] || { part: 'S', name: 'Voz ' + (k + 1), abbr: (k + 1) + '.' } })).filter(x => x.v.events.length || x.k === lay.keep);
    const order = { L: -1, S: 0, A: 1, T: 2, B: 3 };
    vs.sort((a, b) => byOrd(a, b) || order[a.p.part] - order[b.p.part] || a.k - b.k);
    const nMeas = Math.max(...sc.voices.map(v => v.measures.length));
    vs.forEach(x => { if (!x.v.measures.length) x.v = Object.assign({}, x.v, { measures: Array.from({ length: Math.max(1, nMeas) }, () => ({ items: [{ rest: true, full: true, dur: sc.mt.len }], len: sc.mt.len })) }); });
    let groups;
    if (lay.fmt === 'coro') groups = vs.filter(x => x.p.part === 'L').map(x => [x]).concat([vs.filter(x => x.p.part === 'S' || x.p.part === 'A'), vs.filter(x => x.p.part === 'T' || x.p.part === 'B')]).filter(g => g.length);
    else groups = vs.map(x => [x]);
    let abc = `X:1\nT:${(sc.title || ' ').replace(/[\n\r%]/g, ' ')}\nM:${sc.meter}\nL:1/16\nQ:${q}=${Math.round(sc.bpm)}\n`;
    const sco = groups.map(g => g.length > 1 ? '(' + g.map(x => x.k + 1).join(' ') + ')' : String(g[0].k + 1)).join(' ');
    abc += '%%score ' + (groups.length > 1 ? '[' + sco + ']' : sco) + '\n';
    const qn = t => String(t).replace(/"/g, "'");
    groups.forEach((g, gi) => g.forEach((x, i) => {
      const lower = lay.fmt === 'coro' && (x.p.part === 'T' || x.p.part === 'B');
      x.clef = x.p.part === 'L' ? soloClef(x.v.events) : lay.fmt === 'coro' ? (lower ? 'bass' : 'treble') : x.p.part === 'T' ? 'treble-8' : x.p.part === 'B' ? 'bass' : 'treble';
      let line = `V:${x.k + 1} clef=${x.clef}`;
      if (i === 0) {
        const nmF = g.length > 1 ? g.map(y => y.p.abbr).join(' ') : x.p.name, nmS = g.map(y => y.p.abbr).join(' ');
        line += ` name="${qn(nmF)}" snm="${qn(nmS)}"`;
      }
      if (g.length > 1) line += i === 0 ? ' stem=up' : ' stem=down';
      abc += line + '\n';
    }));
    abc += `K:${sc.key.abc}\n`;
    const map = [], nM = Math.max(...vs.map(x => x.v.measures.length)), per = Math.max(1, lay.per || 4), ordered = [].concat(...groups);
    /* Con dos voces en un pentagrama (formato coro), la letra se escribe una vez: la de la primera voz que la tenga */
    const hasL = x => !!(lyr && lyr[x.k] && lyr[x.k].size), showL = new Set();
    groups.forEach(g => { if (lay.fmt === 'coro') { const f = g.find(hasL); if (f) showL.add(f.k); } else g.forEach(x => { if (hasL(x)) showL.add(x.k); }); });
    for (let a = 0; a < nM; a += per) {
      for (const x of ordered) {
        const ms = x.v.measures.slice(a, a + per).map((m, i) => Object.assign({}, m, { last: a + i === nM - 1 }));
        const ref = { s: abc + `[V:${x.k + 1}] ` };
        voiceItems(ms, x.clef === 'treble-8', map, ref, showL.has(x.k) ? lyr[x.k] : null, x.k === sc.chordK ? sc.chordTxt : null, x.sl || (x.sl = slurSets(x.v.measures)));
        abc = ref.s + '\n' + (showL.has(x.k) ? wLine(ref.w) : '');
      }
    }
    lay.order = ordered.map(x => x.k); lay.clefs = {}; ordered.forEach(x => { lay.clefs[x.k] = x.clef; }); lay.groups = groups.map(g => g.map(x => x.k));
    return { abc, map };
  }
  function toABC(sc, lay, lyr) {
    if (lay && sc.voices && sc.voices.filter((v, k) => v.events.length || k === lay.keep).length > 1) return toABCMulti(sc, lay, lyr);
    let lk = 0;
    if (lay && sc.voices && sc.voices.length > 1) { lk = Math.max(0, sc.voices.findIndex(v => v.events.length)); const v = sc.voices[lk]; if (v) sc = Object.assign({}, sc, { measures: v.measures, clef: v.clef }); }
    const lm = lyr && lyr[lk] && lyr[lk].size ? lyr[lk] : null, ws = [];
    const accS = { '-2': '__', '-1': '_', 0: '=', 1: '^', 2: '^^' };
    const q = sc.mt.beat === 6 ? '3/8' : '1/4';
    let abc = `X:1\nT:${(sc.title || ' ').replace(/[\n\r%]/g, ' ')}\nM:${sc.meter}\nL:1/16\nQ:${q}=${Math.round(sc.bpm)}\nK:${sc.key.abc}${sc.clef === 'bass' ? ' clef=bass' : ''}\n`;
    const map = [], cht = lk === (sc.chordK || 0) ? sc.chordTxt : null, sl = slurSets(sc.measures);
    if (!sc.measures.length) return { abc: abc + 'x' + sc.mt.len + '|]', map };
    sc.measures.forEach((m, k) => {
      for (const it of m.items) {
        const st = abc.length;
        abc += slO(it, sl);
        if (cht && it.pos != null && cht.has(it.pos)) abc += chQ(cht.get(it.pos));
        if (it.rest) abc += it.full && sc.mt.len === 16 ? 'z16' : it.full ? 'x' + it.dur : 'z' + (it.dur > 1 ? it.dur : '');
        else {
          abc += trD(it) + (it.showAcc ? accS[it.alter] : '') + abcPitch(it) + (it.dur > 1 ? it.dur : '') + (it.tieStart ? '-' : '') + slC(it, sl);
          map.push({ start: st, end: abc.length, id: it.id }); if (lm) ws.push(wTok(it, lm));
        }
        if (it.beatEnd || it.rest) abc += ' ';
      }
      abc += k === sc.measures.length - 1 ? '|]' : '| ';
    });
    if (lm) { const w = wLine(ws); if (w) abc += '\n' + w; }
    return { abc, map };
  }

  /* ---------- Tablatura (bandurria, laúd, guitarra) ----------
     Afinación escrita, de la 6.ª cuerda (grave) a la 1.ª (aguda). El laúd se escribe como la bandurria (suena una octava más grave), así que lleva los mismos trastes.
     La guitarra se escribe una octava más alta de lo que suena: Mi3 La3 Re4 Sol4 Si4 Mi5. */
  /* mid: centro de lo que suele tocar la melodía (escrito): bandurria hacia el Sol5 (1.ª y 2.ª cuerda), guitarra hacia el Do5 */
  const TUN = { band: { name: 'Bandurria', abbr: 'Band.', open: [56, 61, 66, 71, 76, 81], top: 'La', mid: 79 }, gtr: { name: 'Guitarra', abbr: 'Guit.', open: [52, 57, 62, 67, 71, 76], top: 'Mi', mid: 72 } };
  /* Cada cuerda va en una línea del pentagrama de 6 líneas: de abajo (6.ª) arriba (1.ª) */
  const TAB_L = ['E', 'G', 'B', 'd', 'f', 'a'], TAB_MAXF = 12;
  /* Elige cuerda y traste de cada nota: primera posición, cuerdas al aire y pocos saltos de la mano (programación dinámica).
     Si la voz no cabe en el instrumento, se sube o se baja de octava entera; las pocas notas que aun así no caben, solas de octava. */
  function tabFrets(ev, inst) {
    const T = TUN[inst] || TUN.band, O = T.open, lo = O[0], hi = O[5] + TAB_MAXF;
    const minF = p => { let m = 99; O.forEach(o => { const f = p - o; if (f >= 0 && f <= TAB_MAXF && f < m) m = f; }); return m; };
    let sh = 0, bs = Infinity;
    const md = median(ev.map(e => e.midi)), Cm = T.mid;
    [0, 12, -12, 24, -24].forEach(s => {
      let out = 0, c = 0; ev.forEach(e => { const p = e.midi + s; if (p < lo || p > hi) out++; else c += minF(p); });
      const v = out * 50 + 0.4 * c / Math.max(1, ev.length) + (isFinite(md) ? Math.abs(md + s - Cm) / 4 : 0) + Math.abs(s) / 12 * 0.5; if (v < bs) { bs = v; sh = s; }
    });
    let folded = 0;
    const P = ev.map(e => { let p = Math.round(e.midi) + sh; if (p < lo || p > hi) { folded++; while (p < lo) p += 12; while (p > hi) p -= 12; } return p; });
    const fc = f => f === 0 ? 0 : 0.12 * f + (f > 5 ? (f - 5) * 0.7 : 0) + (f > 9 ? (f - 9) * 1.2 : 0);
    const C = P.map(p => O.map((o, i) => ({ i, f: p - o })).filter(c => c.f >= 0 && c.f <= TAB_MAXF));
    /* Estado: cuerda/traste de la nota y traste donde está la mano (el último pisado; 0 = aún ninguno) */
    const L = [];
    C.forEach((cs, n) => {
      const cur = new Map();
      cs.forEach((c, ci) => {
        const base = fc(c.f);
        if (!n) { const h = c.f; cur.set(ci + '|' + h, { c: base, b: null, ci, h }); return; }
        L[n - 1].forEach((s, key) => {
          const pc = C[n - 1][s.ci];
          let t = 0.04 * Math.abs(c.i - pc.i);
          if (c.f > 0 && s.h > 0) { const d = Math.abs(c.f - s.h); t += d <= 3 ? 0.05 * d : 0.4 + (d - 4) * 0.9; }
          const h = c.f > 0 ? c.f : s.h, k2 = ci + '|' + h, v = s.c + base + t, o = cur.get(k2);
          if (!o || v < o.c) cur.set(k2, { c: v, b: key, ci, h });
        });
      });
      L.push(cur);
    });
    const map = new Map();
    if (L.length) {
      let bk = null, bv = Infinity; L[L.length - 1].forEach((s, key) => { if (s.c < bv) { bv = s.c; bk = key; } });
      for (let n = L.length - 1; n >= 0 && bk != null; n--) { const s = L[n].get(bk), c = C[n][s.ci]; map.set(ev[n].id, { i: c.i, f: c.f }); bk = s.b; }
    }
    return { map, sh, folded, T };
  }
  /* o: { inst: 'band'|'gtr', mode: 'tab' (solo tablatura) | 'both' (pentagrama y tablatura), per, trem, multi, part, name }
     Devuelve el ABC, el mapa de notas (para tocarlas y para que se iluminen al sonar) y el traste de cada nota (para dibujar los números) */
  function toTab(sc, k, o) {
    const v = sc.voices[k] || { events: [], measures: [] }, plan = tabFrets(v.events, o.inst), T = plan.T, both = o.mode === 'both';
    const q = sc.mt.beat === 6 ? '3/8' : '1/4', qn = t => String(t).replace(/"/g, "'");
    /* Si la tablatura va una octava más alta que la voz, el pentagrama de encima también: así dicen lo mismo */
    const clef = plan.sh > 0 ? 'treble' : o.multi ? (o.part === 'L' ? soloClef(v.events) : o.part === 'T' ? 'treble-8' : o.part === 'B' ? 'bass' : 'treble') : (v.clef || sc.clef || 'treble');
    const up = m => !plan.sh ? m : Object.assign({}, m, { items: m.items.map(it => it.rest ? it : Object.assign({}, it, { octave: it.octave + plan.sh / 12 })) }), slB = both ? slurSets(v.measures) : null;
    /* Sin «♩ = …» encima de la tablatura sola: la 6.ª línea va por arriba y se montaría con el tempo */
    let abc = `X:1\nT:${(sc.title || ' ').replace(/[\n\r%]/g, ' ')}\nM:${sc.meter}\nL:1/16\n` + (both ? `Q:${q}=${Math.round(sc.bpm)}\n` : '');
    /* Acordes en la tablatura: otra tablatura debajo con el acorde de cada momento en arpegio (o.acc: posiciones de cada acorde) */
    const acc = o.acc && o.acc.ch && o.acc.ch.length && v.measures.length ? o.acc : null, AV = both ? 3 : 2, accTab = ` clef=none stafflines=6 stem=down`;
    if (both) abc += `%%score {1 2}${acc ? ' 3' : ''}\nV:1 clef=${clef}${o.name ? ` name="${qn(o.name)}"` : ''}\nV:2 clef=none stafflines=6 stem=down\n` + (acc ? `V:3${accTab}\n` : '') + `K:${sc.key.abc}\n`;
    else abc += `%%musicspace 16\nV:1 clef=none stafflines=6 stem=down\n` + (acc ? `V:2${accTab}\n` : '') + `K:C\n`; /* la 6.ª línea va por encima: más aire bajo el título */
    const map = [], frets = [], ms = v.measures, per = Math.max(1, o.per || 3), cht = k === (sc.chordK || 0) ? sc.chordTxt : null;
    if (!ms.length) return { abc: abc + 'x' + sc.mt.len + '|]', map, frets, ts: both ? 1 : 0, sh: plan.sh, folded: plan.folded, T };
    const accEv = [], stackEv = [], B = sc.bounds || [], beat = sc.mt.beat, chs = o.chs || [];
    /* «Acorde aquí»: la nota de la melodía, arriba, y debajo las cuerdas del acorde de ese momento, cerca de donde está la mano */
    const stackFor = (it, f) => {
      let c = null; for (const x of chs) { if (x.pos <= it.pos) c = x; else break; } if (!c || f.i < 1) return null;
      const pcs = new Set(c.pcs), mf = f.f;
      const cand = i => { const r = []; for (let g = 0; g <= TAB_MAXF; g++) if (pcs.has((T.open[i] + g) % 12) && (g === 0 ? mf <= 5 : Math.abs(g - mf) <= 3 || (mf === 0 && g <= 4))) r.push(g); return r; };
      let best = null;
      const rec = (i, acc2) => {
        if (acc2.length) {
          const ss = acc2.concat([{ i: f.i, f: mf }]), fr = ss.map(n => n.f).filter(g => g > 0), span = fr.length ? Math.max(...fr) - Math.min(...fr) : 0; if (span > 3) return;
          const got = new Set(ss.map(n => (T.open[n.i] + n.f) % 12)), low = ss[0];
          const v = ss.length * 3 + (got.has(c.root) ? 2 : 0) + (got.has(c.pcs[1]) ? 2 : 0) + ((T.open[low.i] + low.f) % 12 === c.root ? 1.5 : 0) + ss.filter(n => n.f === 0).length * 0.4 - span * 0.5;
          if (!best || v > best.v) best = { v, ss };
          if (i < 0 || acc2.length === 3) return;
        }
        if (i < 0) return;
        for (const g of cand(i)) rec(i - 1, [{ i, f: g }].concat(acc2));
      };
      rec(f.i - 1, []);
      return best ? best.ss : null;
    };
    /* Un compás de la tablatura de acompañamiento: cada pulso, el arpegio del acorde que suena (cambia donde cambia el acorde) */
    const accMeasure = (i, last) => {
      const a = B[i], z = B[i + 1] != null ? B[i + 1] : a + sc.mt.len; let out = '';
      const chAt = p => { let c = null; for (const x of acc.ch) { if (x.pos <= p) c = x; else break; } return c; };
      const beats = [], off = (z - a) % beat; let p = a; if (off) { beats.push([a, a + off]); p += off; } for (; p < z; p += beat) beats.push([p, Math.min(z, p + beat)]);
      beats.forEach(([b0, b1]) => {
        const cuts = [b0, ...acc.ch.map(x => x.pos).filter(x => x > b0 && x < b1), b1];
        for (let j = 0; j < cuts.length - 1; j++) {
          const s0 = cuts[j], s1 = cuts[j + 1], c = chAt(s0);
          if (!c || !c.seq.length) { out += 'z' + (s1 - s0 > 1 ? s1 - s0 : ''); continue; }
          if (acc.mode === 'blk') {
            /* Juntos: el acorde entero en cada pulso, las cuerdas apiladas */
            const at = abc.length + out.length, ss = c.seq.slice().sort((x, y) => x.i - y.i);
            out += '[' + ss.map(n => TAB_L[n.i]).join('') + ']' + (s1 - s0 > 1 ? s1 - s0 : '');
            frets.push({ start: at, end: abc.length + out.length, t: String(ss[ss.length - 1].f), c: s1 - s0 >= 8, multi: ss });
            ss.forEach(n => accEv.push({ s: s0, e: s1, midi: T.open[n.i] + n.f - (o.inst === 'gtr' ? 12 : 0) }));
            continue;
          }
          const pat = c.seq.length >= 4 ? (beat === 6 ? [0, 1, 2, 3, 2, 1] : [0, 1, 2, 3]) : c.seq.length === 3 ? (beat === 6 ? [0, 1, 2, 1, 2, 1] : [0, 1, 2, 1]) : [0, 1, 0, 1, 0, 1];
          for (let t = s0; t < s1; t++) {
            const n = c.seq[pat[(t - s0) % pat.length] % c.seq.length], at = abc.length + out.length;
            out += TAB_L[n.i]; frets.push({ start: at, end: at + 1, t: String(n.f), c: false, s: 6 - n.i });
            accEv.push({ s: t, e: s1, midi: T.open[n.i] + n.f - (o.inst === 'gtr' ? 12 : 0) });
          }
        }
        out += ' ';
      });
      return out + (last ? '|]' : '| ');
    };
    /* Compases enteros de silencio seguidos: uno solo con el número (como «31» en las partituras de bandurria) */
    const units = [];
    ms.forEach((m, i) => {
      const full = !both && !acc && m.items.length === 1 && m.items[0].rest && m.items[0].full && !(cht && [...cht.keys()].some(p => p >= m.items[0].pos && p < m.items[0].pos + m.len)), u = units[units.length - 1];
      if (full && u && u.n) { u.n++; u.z = i; } else units.push(full ? { m, n: 1, z: i } : { m, z: i });
    });
    for (let a = 0; a < units.length; a += per) {
      const chunk = units.slice(a, a + per).map(u => Object.assign({}, u.m, { last: u.z === ms.length - 1, n: u.n }));
      if (both) { const ref = { s: abc + '[V:1] ' }; voiceItems(chunk.map(up), clef === 'treble-8', map, ref, null, cht, slB); abc = ref.s + '\n[V:2] '; }
      else if (acc) abc += '[V:1] ';
      chunk.forEach(m => {
        if (m.n) { abc += (m.n > 1 ? 'Z' + m.n : 'z' + m.len) + ' ' + (m.last ? '|]' : '| '); return; }
        for (const it of m.items) {
          const s0 = abc.length;
          if (!both && cht && it.pos != null && cht.has(it.pos)) abc += chQ(cht.get(it.pos));
          if (it.rest) abc += 'z' + (it.dur > 1 ? it.dur : '');
          else {
            const f = plan.map.get(it.id) || { i: 0, f: 0 }, stk = it.fx & 32 && !it.tieStop ? stackFor(it, f) : null;
            abc += ((o.trem && it.dur >= 4 && !it.tieStop) || it.fx & 4 ? '!//!' : '') + (stk ? '[' + stk.map(n => TAB_L[n.i]).join('') + ']' : TAB_L[f.i]) + (it.dur > 1 ? it.dur : '') + (it.tieStart ? '-' : '');
            map.push({ start: s0, end: abc.length, id: it.id }); frets.push({ start: s0, end: abc.length, t: String(f.f), c: it.dur >= 8, s: 6 - f.i, multi: stk });
            if (stk) { const ev = v.events.find(e => e.id === it.id); stk.slice(0, -1).forEach(n => stackEv.push({ s: it.pos, e: ev ? ev.e : it.pos + it.dur, midi: T.open[n.i] + n.f - plan.sh })); }
          }
          if (it.beatEnd || it.rest) abc += ' ';
        }
        abc += m.last ? '|]' : '| ';
      });
      abc += '\n';
      if (acc) { abc += '[V:' + AV + '] '; units.slice(a, a + per).forEach(u => { abc += accMeasure(u.z, u.z === ms.length - 1); }); abc += '\n'; }
    }
    return { abc, map, frets, ts: both ? 1 : 0, as: acc ? AV - 1 : null, accEv: acc ? accEv : null, stackEv: stackEv.length ? stackEv : null, sh: plan.sh, folded: plan.folded, T };
  }

  /* ---------- MusicXML ---------- */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  /* tab: { k, inst } añade una parte más con la tablatura de esa voz (MuseScore la abre como tablatura, con cuerda y traste de cada nota) */
  function toMusicXML(sc, lay, lyr, tab) {
    const multi = !!(lay && sc.voices && sc.voices.filter(v => v.events.length).length > 1);
    const TYPE = { 16: ['whole', 0], 12: ['half', 1], 8: ['half', 0], 6: ['quarter', 1], 4: ['quarter', 0], 3: ['eighth', 1], 2: ['eighth', 0], 1: ['16th', 0] };
    const ACC = { '-2': 'flat-flat', '-1': 'flat', 0: 'natural', 1: 'sharp', 2: 'double-sharp' };
    let x = `<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n<score-partwise version="3.1">\n<work><work-title>${esc(sc.title || 'Melodía')}</work-title></work>\n<identification><encoding><software>De melodía a partitura</software></encoding></identification>\n`;
    const order = { L: -1, S: 0, A: 1, T: 2, B: 3 };
    const parts = multi ? sc.voices.map((v, k) => ({ v, k, p: lay.parts[k] || { part: 'S', name: 'Voz ' + (k + 1), abbr: (k + 1) + '.' } })).filter(x => x.v.events.length)
      .sort((a, b) => byOrd(a, b) || order[a.p.part] - order[b.p.part] || a.k - b.k)
      : [{ v: { measures: sc.measures, clef: sc.clef }, k: 0, p: { name: 'Melodía' } }];
    const tabV = tab && sc.voices && sc.voices[tab.k] && sc.voices[tab.k].events.length ? sc.voices[tab.k] : null, tplan = tabV ? tabFrets(tabV.events, tab.inst) : null;
    x += '<part-list>' + parts.map((pt, i) => `<score-part id="P${i + 1}"><part-name>${esc(pt.p.name)}</part-name>${multi ? `<part-abbreviation>${esc(pt.p.abbr)}</part-abbreviation>` : ''}</score-part>`).join('') +
      (tplan ? `<score-part id="P${parts.length + 1}"><part-name>${esc(tplan.T.name)}</part-name><part-abbreviation>${esc(tplan.T.abbr)}</part-abbreviation></score-part>` : '') + '</part-list>\n';
    parts.forEach((pt, pi) => {
    const lm = lyr && lyr[pt.k] && lyr[pt.k].size ? lyr[pt.k] : null;
    const lyricXML = it => { if (!lm || it.tieStop) return ''; const t = lm.get(it.id); if (!t || t.k !== 'syl') return ''; const x = String(t.t || '').trim(); return x ? `<lyric number="1"><syllabic>${t.sy || 'single'}</syllabic><text>${esc(x)}</text>${t.ext ? '<extend/>' : ''}</lyric>` : ''; };
    const clefXML = !multi ? (sc.clef === 'bass' ? '<sign>F</sign><line>4</line>' : '<sign>G</sign><line>2</line>')
      : { bass: '<sign>F</sign><line>4</line>', 'treble-8': '<sign>G</sign><line>2</line><clef-octave-change>-1</clef-octave-change>', treble: '<sign>G</sign><line>2</line>' }[pt.p.part === 'L' ? soloClef(pt.v.events) : pt.p.part === 'B' ? 'bass' : pt.p.part === 'T' ? 'treble-8' : 'treble'];
    x += `<part id="P${pi + 1}">\n`;
    const ms = pt.v.measures.length ? pt.v.measures : [{ items: [{ rest: true, full: true, dur: sc.mt.len }], len: sc.mt.len }], sl = slurSets(ms);
    ms.forEach((m, k) => {
      const num = sc.pickup > 0 ? k : k + 1;
      x += `<measure number="${num}"${m.pickup ? ' implicit="yes"' : ''}>\n`;
      if (k === 0) {
        x += `<attributes><divisions>4</divisions><key><fifths>${sc.key.fifths}</fifths><mode>${sc.key.minor ? 'minor' : 'major'}</mode></key><time><beats>${sc.mt.num}</beats><beat-type>${sc.mt.den}</beat-type></time><clef>${clefXML}</clef></attributes>\n`;
        const qb = sc.mt.beat === 6 ? sc.bpm * 1.5 : sc.bpm;
        if (pi === 0) x += `<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit>${sc.mt.beat === 6 ? '<beat-unit-dot/>' : ''}<per-minute>${Math.round(sc.bpm)}</per-minute></metronome></direction-type><sound tempo="${+qb.toFixed(2)}"/></direction>\n`;
      }
      for (const it of m.items) {
        const hx = sc.chordXML && it.pos != null && pt.k === (sc.chordK || 0) ? sc.chordXML.get(it.pos) : null;
        if (hx) x += `<harmony><root><root-step>${hx.step}</root-step>${hx.alter ? `<root-alter>${hx.alter}</root-alter>` : ''}</root><kind text="${esc(hx.text)}">${hx.kind}</kind></harmony>\n`;
        if (it.rest) {
          x += it.full ? `<note><rest measure="yes"/><duration>${it.dur}</duration><voice>1</voice></note>\n` : `<note><rest/><duration>${it.dur}</duration><voice>1</voice><type>${TYPE[it.dur][0]}</type>${TYPE[it.dur][1] ? '<dot/>' : ''}</note>\n`;
          continue;
        }
        const ties = (it.tieStop ? '<tie type="stop"/>' : '') + (it.tieStart ? '<tie type="start"/>' : '');
        const tied = (it.tieStop ? '<tied type="stop"/>' : '') + (it.tieStart ? '<tied type="start"/>' : '');
        x += `<note><pitch><step>${it.letter}</step>${it.alter ? `<alter>${it.alter}</alter>` : ''}<octave>${it.octave}</octave></pitch><duration>${it.dur}</duration>${ties}<voice>1</voice><type>${TYPE[it.dur][0]}</type>${TYPE[it.dur][1] ? '<dot/>' : ''}${it.showAcc ? `<accidental>${ACC[it.alter]}</accidental>` : ''}${(() => { const nt = tied + (slO(it, sl) ? '<slur type="start" number="1"/>' : '') + (slC(it, sl) ? '<slur type="stop" number="1"/>' : '') + (it.fx & 4 ? '<ornaments><tremolo type="single">2</tremolo></ornaments>' : ''); return nt ? `<notations>${nt}</notations>` : ''; })()}${lyricXML(it)}</note>\n`;
      }
      if (k === ms.length - 1) x += '<barline location="right"><bar-style>light-heavy</bar-style></barline>\n';
      x += '</measure>\n';
    });
    x += '</part>\n';
    });
    if (tplan) {
      const ST = ['C', 'C', 'D', 'D', 'E', 'F', 'F', 'G', 'G', 'A', 'A', 'B'], AL = [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0];
      const tun = tplan.T.open.map((m, i) => `<staff-tuning line="${i + 1}"><tuning-step>${ST[m % 12]}</tuning-step>${AL[m % 12] ? '<tuning-alter>1</tuning-alter>' : ''}<tuning-octave>${Math.floor(m / 12) - 1}</tuning-octave></staff-tuning>`).join('');
      x += `<part id="P${parts.length + 1}">\n`;
      tabV.measures.forEach((m, k) => {
        x += `<measure number="${sc.pickup > 0 ? k : k + 1}"${m.pickup ? ' implicit="yes"' : ''}>\n`;
        if (k === 0) x += `<attributes><divisions>4</divisions><key><fifths>${sc.key.fifths}</fifths></key><time><beats>${sc.mt.num}</beats><beat-type>${sc.mt.den}</beat-type></time><clef><sign>TAB</sign><line>5</line></clef><staff-details><staff-lines>6</staff-lines>${tun}</staff-details></attributes>\n`;
        for (const it of m.items) {
          if (it.rest) { x += it.full ? `<note><rest measure="yes"/><duration>${it.dur}</duration><voice>1</voice></note>\n` : `<note><rest/><duration>${it.dur}</duration><voice>1</voice><type>${TYPE[it.dur][0]}</type>${TYPE[it.dur][1] ? '<dot/>' : ''}</note>\n`; continue; }
          const f = tplan.map.get(it.id) || { i: 0, f: 0 }, sp = spell(tplan.T.open[f.i] + f.f, sc.key);
          const ties = (it.tieStop ? '<tie type="stop"/>' : '') + (it.tieStart ? '<tie type="start"/>' : ''), tied = (it.tieStop ? '<tied type="stop"/>' : '') + (it.tieStart ? '<tied type="start"/>' : '');
          x += `<note><pitch><step>${sp.letter}</step>${sp.alter ? `<alter>${sp.alter}</alter>` : ''}<octave>${sp.octave}</octave></pitch><duration>${it.dur}</duration>${ties}<voice>1</voice><type>${TYPE[it.dur][0]}</type>${TYPE[it.dur][1] ? '<dot/>' : ''}<stem>down</stem><notations>${tied}<technical><string>${6 - f.i}</string><fret>${f.f}</fret></technical></notations></note>\n`;
        }
        if (k === tabV.measures.length - 1) x += '<barline location="right"><bar-style>light-heavy</bar-style></barline>\n';
        x += '</measure>\n';
      });
      x += '</part>\n';
    }
    return x + '</score-partwise>\n';
  }

  /* ---------- MIDI ---------- */
  /* Fuerza del ajuste al compás en el MIDI: 1 = justo en la rejilla, 0 = como tocaste (con el tempo fijo de la partitura) */
  function midiTicks(e, off, qs) {
    const k = qs == null ? 1 : qs, a = Math.max(0, Math.round(off + (e.rs != null ? e.rs + (e.s - e.rs) * k : e.s) * 120)), z0 = Math.round(off + (e.re != null ? e.re + (e.e - e.re) * k : e.e) * 120);
    return [a, Math.max(a + 6, z0)];
  }
  function toMIDI(sc, lay, qs) {
    if (lay && sc.voices && sc.voices.filter(v => v.events.length).length > 1) return toMIDIMulti(sc, lay, qs);
    const vlq = n => { const b = [n & 0x7f]; while ((n >>= 7)) b.unshift((n & 0x7f) | 0x80); return b; };
    const qb = sc.mt.beat === 6 ? sc.bpm * 1.5 : sc.bpm, us = Math.round(60e6 / qb);
    const off = (sc.pickup > 0 ? (sc.mt.len - sc.pickup) * 120 : 0) - (sc.bounds ? sc.bounds[0] : 0) * 120;
    const msgs = [];
    sc.events.forEach(e => { const [a, z] = midiTicks(e, off, qs); msgs.push([a, 1, 0x90, e.midi, 88]); msgs.push([z, 0, 0x80, e.midi, 0]); });
    msgs.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const tr = [0, 0xff, 0x51, 3, (us >> 16) & 255, (us >> 8) & 255, us & 255,
      0, 0xff, 0x58, 4, sc.mt.num, Math.log2(sc.mt.den), sc.mt.beat === 6 ? 36 : 24, 8,
      0, 0xff, 0x59, 2, (sc.key.fifths + 256) & 255, sc.key.minor ? 1 : 0, 0, 0xc0, 0];
    let t = 0;
    msgs.forEach(m => { tr.push(...vlq(m[0] - t), m[2], m[3], m[4]); t = m[0]; });
    tr.push(0, 0xff, 0x2f, 0);
    const len = tr.length;
    return new Uint8Array([0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1, 1, 0xe0, 0x4d, 0x54, 0x72, 0x6b, (len >>> 24) & 255, (len >> 16) & 255, (len >> 8) & 255, len & 255, ...tr]);
  }

  function toMIDIMulti(sc, lay, qs) {
    const vlq = n => { const b = [n & 0x7f]; while ((n >>= 7)) b.unshift((n & 0x7f) | 0x80); return b; };
    const qb = sc.mt.beat === 6 ? sc.bpm * 1.5 : sc.bpm, us = Math.round(60e6 / qb);
    const off = (sc.pickup > 0 ? (sc.mt.len - sc.pickup) * 120 : 0) - (sc.bounds ? sc.bounds[0] : 0) * 120;
    const chunk = tr => { const l = tr.length; return [0x4d, 0x54, 0x72, 0x6b, (l >>> 24) & 255, (l >> 16) & 255, (l >> 8) & 255, l & 255, ...tr]; };
    const head = [0, 0xff, 0x51, 3, (us >> 16) & 255, (us >> 8) & 255, us & 255,
      0, 0xff, 0x58, 4, sc.mt.num, Math.log2(sc.mt.den), sc.mt.beat === 6 ? 36 : 24, 8,
      0, 0xff, 0x59, 2, (sc.key.fifths + 256) & 255, sc.key.minor ? 1 : 0, 0, 0xff, 0x2f, 0];
    const order = { L: -1, S: 0, A: 1, T: 2, B: 3 };
    const vs = sc.voices.map((v, k) => ({ v, k, p: lay.parts[k] || { part: 'S', name: 'Voz ' + (k + 1) } })).filter(x => x.v.events.length).sort((a, b) => byOrd(a, b) || order[a.p.part] - order[b.p.part] || a.k - b.k);
    const tracks = vs.map((x, ch) => {
      const name = Array.from(new TextEncoder().encode(x.p.name));
      const tr = [0, 0xff, 0x03, ...vlq(name.length), ...name, 0, 0xc0 | ch, 52];
      const msgs = [];
      x.v.events.forEach(e => { const [a, z] = midiTicks(e, off, qs); msgs.push([a, 1, 0x90 | ch, e.midi, 88]); msgs.push([z, 0, 0x80 | ch, e.midi, 0]); });
      msgs.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      let t = 0; msgs.forEach(m => { tr.push(...vlq(m[0] - t), m[2], m[3], m[4]); t = m[0]; });
      tr.push(0, 0xff, 0x2f, 0); return chunk(tr);
    });
    const n = tracks.length + 1;
    return new Uint8Array([0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 1, (n >> 8) & 255, n & 255, 1, 0xe0, ...chunk(head), ...[].concat(...tracks)]);
  }

  /* ---------- ZIP (sin compresión) ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = d => { let c = 0xffffffff; for (let i = 0; i < d.length; i++) c = CRC[(c ^ d[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  function zip(files) {
    const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
    const u16 = n => [n & 255, (n >> 8) & 255], u32 = n => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255];
    for (const f of files) {
      const name = enc.encode(f.name), data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(data);
      const head = [0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(name.length), ...u16(0)];
      parts.push(new Uint8Array(head), name, data);
      cen.push(new Uint8Array([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(name.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), name);
      off += head.length + name.length + data.length;
    }
    const csize = cen.reduce((a, b) => a + b.length, 0);
    const end = new Uint8Array([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(files.length), ...u16(files.length), ...u32(csize), ...u32(off), 0, 0]);
    const all = [...parts, ...cen, end], out = new Uint8Array(all.reduce((a, b) => a + b.length, 0));
    let p = 0; all.forEach(a => { out.set(a, p); p += a.length; });
    return out;
  }

  /* ---------- WAV ---------- */
  function wav(x, sr) {
    const b = new ArrayBuffer(44 + x.length * 2), v = new DataView(b), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, x.length * 2, true);
    for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
    return new Blob([b], { type: 'audio/wav' });
  }

  /* ---------- Melodía de ejemplo (Himno de la alegría, sintetizada) ---------- */
  function demoAudio(sr) {
    const Q = 0.6, G = 67, A = 69, B = 71, C = 72, D = 74;
    const mel = [[B, 1], [B, 1], [C, 1], [D, 1], [D, 1], [C, 1], [B, 1], [A, 1], [G, 1], [G, 1], [A, 1], [B, 1], [B, 1.5], [A, 0.5], [A, 2],
      [B, 1], [B, 1], [C, 1], [D, 1], [D, 1], [C, 1], [B, 1], [A, 1], [G, 1], [G, 1], [A, 1], [B, 1], [A, 1.5], [G, 0.5], [G, 2]];
    const lead = 0.5, total = lead + mel.reduce((a, m) => a + m[1], 0) * Q + 0.8, x = new Float32Array(Math.ceil(total * sr));
    let t = lead, seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
    mel.forEach(([m, q]) => {
      const st = t + rnd() * 0.03, dur = q * Q - 0.07, f0 = 440 * 2 ** ((m - 69 - 0.12) / 12);
      let ph = 0; const a = Math.floor(st * sr), L = Math.floor(dur * sr);
      for (let i = 0; i < L && a + i < x.length; i++) {
        const tt = i / sr, vib = tt > 0.18 ? 0.25 * Math.sin(2 * Math.PI * 5.3 * tt) : 0;
        ph += 2 * Math.PI * f0 * 2 ** (vib / 12) / sr;
        const env = Math.min(1, tt / 0.04) * Math.min(1, (L - i) / (0.05 * sr)) * (0.85 + 0.15 * Math.exp(-tt * 3));
        x[a + i] += 0.3 * env * (Math.sin(ph) + 0.5 * Math.sin(2 * ph) + 0.3 * Math.sin(3 * ph) + 0.15 * Math.sin(4 * ph) + 0.08 * Math.sin(5 * ph));
      }
      t += q * Q;
    });
    for (let i = 0; i < x.length; i++) x[i] += rnd() * 0.004;
    return { x, bpm: 100, phase: lead % Q };
  }

  return { analyze, pitchOnce, estimateTempo, tapTempo, buildScore, buildMulti, toABC, toTab, tabFrets, TUN, toMusicXML, toMIDI, zip, wav, demoAudio, midiName, esName, METERS };
})();

const E = Engine, SR = 22050, ORANGE = '#BD6B26';
const q = (s, r) => (r || document).querySelector(s), qq = (s, r) => Array.from((r || document).querySelectorAll(s));
const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
const isAndroid = /Android/i.test(navigator.userAgent), isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const liveOK = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && window.isSecureContext && (!inFrame || !!(document.featurePolicy && document.featurePolicy.allowsFeature('microphone')));
let prefs = {}; try { prefs = JSON.parse(localStorage.getItem('neshama-partitura') || '{}'); } catch (e) {}
const st = { lRate: [0.5, 0.75, 1].includes(prefs.lRate) ? prefs.lRate : 0.75, lRamp: !!prefs.lRamp, lHi: prefs.lHi !== false, view: ['tab', 'both'].includes(prefs.view) ? prefs.view : 'std', tinst: prefs.tinst === 'gtr' ? 'gtr' : 'band', ttrem: prefs.ttrem !== false, tacc: prefs.tacc === false || prefs.tacc === 'off' ? 'off' : prefs.tacc === 'blk' ? 'blk' : 'arp', pChd: !!prefs.pChd, aMet: prefs.aMet || 'cnt', pMet: !!prefs.pMet, pCnt: !!prefs.pCnt, pdfO: prefs.pdfO || 'v', pdfS: prefs.pdfS || 'n', aFmt: prefs.aFmt || 'mp3', aSpd: prefs.aSpd || 1, bpm: 100, meter: '4/4', grid: prefs.grid || 1, fill: ['auto', '0', '0.5', '1', '2'].includes(prefs.fill) ? prefs.fill : 'auto', trim: !!prefs.trim, qs: [1, 0.5, 0].includes(prefs.qs) ? prefs.qs : 1, pickup: 0, anchor: { phase: 0 }, transpose: prefs.transpose || 0, key: 'auto', clef: 'auto', title: 'Himno de la alegría', sel: null, undo: [], sc: null, abc: '', map: [], byChar: new Map(), audioURL: null, metro: prefs.metro !== false, w: 0, voices: [], cur: 0, nextId: 1, fmt: prefs.fmt === 'coro' ? 'coro' : '4', pmute: {}, demo: true, lay: null };
/* Voces del coro: cada una se graba aparte y todas comparten tempo, compás y armadura */
const PARTS = { L: { name: 'Solista', abbr: 'Solo.', color: '#A23B72' }, S: { name: 'Sopranos', abbr: 'S.', color: '#BD6B26' }, A: { name: 'Contraltos', abbr: 'A.', color: '#5E6B2E' }, T: { name: 'Tenores', abbr: 'T.', color: '#3E6E8E' }, B: { name: 'Bajos', abbr: 'B.', color: '#7A4E7E' } };
const PORDER = ['S', 'A', 'T', 'B', 'L'], MAXV = 5;
/* Tesitura habitual de cada cuerda en un coro (para colorear el teclado al escribir) */
const TESS = { S: [60, 79], A: [55, 74], T: [48, 67], B: [41, 62], L: [55, 79] };
const hexA = (h, a) => { const n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; };
const noteOct = m => nm(m) + (Math.floor(m / 12) - 1);
const newVoice = part => ({ part: part || 'S', notes: [], track: null, duration: 0, shift: 0, audioURL: null, src: '', lyr: '' });
/* Letra: se trocea en sílabas (con su posición en el texto, para poder corregir una sola) */
function lyrTokens(text) {
  const out = [], re = /\S+/g; let m;
  while ((m = re.exec(text || ''))) {
    const w = m[0], base = m.index;
    if (w === '*') { out.push({ k: 'skip', a: base, b: base + 1 }); continue; }
    const parts = w.split('-'); let pos = base;
    parts.forEach((p, j) => {
      const mm = p.match(/^(.*?)(_*)$/), core = mm[1].replace(/^\*+|\*+$/g, ''), us = mm[2].length, last = j === parts.length - 1 || parts.slice(j + 1).every(x => !x.replace(/_/g, ''));
      if (core) out.push({ k: 'syl', t: core.replace(/[+~]/g, ' '), h: !last, a: pos + mm[1].indexOf(core), b: pos + mm[1].indexOf(core) + core.length });
      for (let u = 0; u < us; u++) out.push({ k: 'ext', a: pos + mm[1].length + u, b: pos + mm[1].length + u + 1 });
      pos += p.length + 1;
    });
  }
  /* sílaba en la palabra (para MusicXML) y si sigue en más notas */
  let prevH = false, lastSyl = null;
  out.forEach(t => {
    if (t.k === 'syl') { t.sy = t.h ? (prevH ? 'middle' : 'begin') : (prevH ? 'end' : 'single'); prevH = t.h; lastSyl = t; }
    else if (t.k === 'ext' && lastSyl) lastSyl.ext = true;
  });
  return out;
}
/* Cada nota de la voz (en orden, sin contar silencios) recibe la siguiente sílaba */
function lyrMap(k, sc) {
  sc = sc || st.sc;
  const v = st.voices[k], m = new Map(); if (!v || !v.lyr || !v.lyr.trim()) return m;
  const toks = lyrTokens(v.lyr), ev = sc && sc.voices && sc.voices[k] ? sc.voices[k].events : [];
  ev.forEach((e, i) => { if (toks[i]) m.set(e.id, toks[i]); });
  return m;
}
const lyrAll = sc => st.voices.map((v, k) => lyrMap(k, sc));
st.voices = [newVoice('S')];
Object.defineProperties(st, {
  notes: { get() { return st.voices[st.cur].notes; }, set(v) { st.voices[st.cur].notes = v; } },
  track: { get() { return st.voices[st.cur].track; } },
  duration: { get() { let d = 0; st.voices.forEach(v => { d = Math.max(d, (v.duration || 0) + (v.shift || 0)); v.notes.forEach(n => { if (!n.deleted && n.end > d) d = n.end; }); }); return d; } },
  audioURL: { get() { return st.voices[st.cur].audioURL; } }
});
const isMulti = () => st.voices.filter(v => v.notes.some(n => !n.deleted)).length > 1;
/* Orden de las voces en pantalla, en la partitura y al descargar: el solista arriba y después de la más aguda a la más grave
   según las notas que canta (la nota mediana), se haya escrito antes o después y se llame como se llame. Sin notas, por su cuerda */
const PMID = { L: 72, S: 69, A: 62, T: 57, B: 50 };
function vMed(v) { const m = v.notes.filter(n => !n.deleted).map(n => n.midi).sort((a, b) => a - b); return m.length ? m[m.length >> 1] : PMID[v.part]; }
function vOrder() {
  const md = st.voices.map(vMed), solo = k => st.voices[k].part === 'L' ? 0 : 1;
  return st.voices.map((v, k) => k).sort((a, b) => solo(a) - solo(b) || md[b] - md[a] || PORDER.indexOf(st.voices[a].part) - PORDER.indexOf(st.voices[b].part) || a - b);
}
function vLabel(k, short, ord) {
  const v = st.voices[k], same = (ord || vOrder()).filter(i => st.voices[i].part === v.part), i = same.indexOf(k);
  const base = short ? PARTS[v.part].abbr.replace('.', '') : PARTS[v.part].name;
  return same.length > 1 ? base + ' ' + (i + 1) : base;
}
const partsLay = () => { const o = vOrder(); return st.voices.map((v, k) => ({ part: v.part, name: vLabel(k, false, o), abbr: vLabel(k, true, o) + '.', ord: o.indexOf(k) })); };
const voiceOf = id => st.voices.findIndex(v => v.notes.some(n => n.id === id));
const nextPart = () => PORDER.find(p => !st.voices.some(v => v.part === p)) || 'S';
/* Bloqueada por su autor: quien no es el autor solo puede escucharla, elegir voces y descargarla */
const isRO = () => !!(st.lock && st.sid && !st.mine);
function paintRO() {
  const ro = isRO(), v = document.getElementById('v-partitura'); if (v) v.classList.toggle('pt-ro', ro);
  const t = q('#pt-robt'); if (t) t.textContent = '🔒 Bloqueada por ' + (st.lockBy || 'su autor') + ': puedes escucharla, elegir voces y descargarla.';
  const r = q('#pt-setr'); if (r) r.inert = ro;
  const ti = q('#pt-title'); if (ti) ti.readOnly = ro;
  if (ro) { if (wst.on) stopWriting(); st.sel = null; st.msel = null; }
  const b = q('#pt-lock'); if (b) { b.hidden = !(st.sid && st.mine); b.setAttribute('aria-pressed', String(!!st.lock)); b.firstChild.textContent = st.lock ? '🔒 Bloqueada' : '🔓 Sin bloquear'; b.title = st.lock ? 'Los demás solo pueden escucharla y descargarla. Toca para dejar que la cambien en su móvil.' : 'Toca para que los demás solo puedan escucharla y descargarla'; }
}
/* El autor bloquea o desbloquea (se sube al grupo en el momento) */
async function toggleLock() {
  if (!(st.sid && st.mine)) return;
  if (!netOK()) { say(netWhy()); return; }
  st.lock = !st.lock; paintRO();
  const ok = await shareNow(true);
  if (!ok) { st.lock = !st.lock; paintRO(); saveNow(); return; }
  say(st.lock ? 'Bloqueada: en ' + grpName() + ' solo podrán escucharla, elegir voces y descargarla.' : 'Desbloqueada: cada uno podrá volver a cambiar su copia.');
}
/* Copia propia de una partitura bloqueada: esa sí se puede cambiar (el original del grupo no se toca) */
function makeCopy() {
  if (st.svT) saveNow();
  Object.assign(st, { lid: null, sid: null, mine: false, lock: false, lockBy: null, undo: [], sel: null, msel: null });
  st.title = (st.title + ' (copia)').slice(0, 120); q('#pt-title').value = st.title;
  saveNow(); paintShare(); render();
  say('Copia guardada en «Mis partituras»: esta sí la puedes cambiar.');
}
function ownScore() { if (st.demo) { st.demo = false; const sp = q('#pt-sample'); if (sp) sp.hidden = true; } }
function pushUndo() { pr.res = null; ownScore(); st.undo.push(JSON.stringify({ v: st.voices.map(v => ({ n: v.notes, w: v.wpos, l: v.lyr || '' })), ch: st.chords || [] })); if (st.undo.length > 80) st.undo.shift(); }
function popUndo() { const u = JSON.parse(st.undo.pop()), a = Array.isArray(u) ? u : u.v; if (a.length === st.voices.length) a.forEach((x, k) => { st.voices[k].notes = x.n; st.voices[k].wpos = x.w; if (x.l != null) st.voices[k].lyr = x.l; }); if (!Array.isArray(u)) st.chords = u.ch || []; }
/* Escribir a mano: figura elegida (en semicorcheas), puntillo y alteración para la próxima nota */
const wst = { on: false, fig: 4, dot: false, acc: null };
const hasHand = () => st.voices.some(v => v.notes.some(n => n.hand && !n.deleted));
const savePrefs = () => { try { localStorage.setItem('neshama-partitura', JSON.stringify({ grid: st.grid, fill: st.fill, trim: st.trim, qs: st.qs, transpose: st.transpose, metro: st.metro, fmt: st.fmt, pdfO: st.pdfO, pdfS: st.pdfS, aFmt: st.aFmt, aSpd: st.aSpd, aMet: st.aMet, pMet: st.pMet, pCnt: st.pCnt, pChd: st.pChd, view: st.view, tinst: st.tinst, ttrem: st.ttrem, tacc: st.tacc, lRate: st.lRate, lRamp: st.lRamp, lHi: st.lHi })); } catch (e) {} };
const say = t => { try { if (typeof toast === 'function') { toast(t); return; } } catch (e) {} };
const nm = m => { try { if (typeof nName === 'function') return nName(m); } catch (e) {} return E.midiName(m); };
const escH = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let built = false, ctx = null;
function getCtx() { try { if (appSnd()) return ac(); } catch (e) {} if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; ctx = new C(); } if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return ctx; }
const loadJS = src => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
let abcP = null;
const needABC = () => window.ABCJS ? Promise.resolve(true) : (abcP = abcP || loadJS(LIB('abcjs-basic-6.4.4.min.js')).then(() => true, () => { abcP = null; return false; }));

const LOCK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const DL = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>';
const PEN = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-right:6px"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>';
/* Figuras dibujadas (no todas las fuentes tienen los símbolos musicales) */
const FIGS = [[16, 'Redonda'], [8, 'Blanca'], [4, 'Negra'], [2, 'Corchea'], [1, 'Semicorchea']];
function figSVG(d) {
  const open = d >= 8, stem = d < 16, flags = d === 2 ? 1 : d === 1 ? 2 : 0;
  let g = '<ellipse cx="9" cy="21" rx="5.2" ry="3.7" transform="rotate(-22 9 21)" ' + (open ? 'fill="none" stroke="currentColor" stroke-width="1.8"' : 'fill="currentColor"') + '/>';
  if (stem) g += '<path d="M13.6 19.8V3.5" stroke="currentColor" stroke-width="1.7"/>';
  for (let i = 0; i < flags; i++) g += '<path d="M13.6 ' + (3.5 + i * 5) + 'c1 3 6 4 4.4 10" fill="none" stroke="currentColor" stroke-width="1.7"/>';
  return '<svg viewBox="0 0 22 27" width="18" height="22" aria-hidden="true">' + g + '</svg>';
}
const FOLDER = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-right:6px"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
const GRP = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-right:6px"><circle cx="9" cy="8" r="3"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 13.6c2.8.1 5 2 5 5"/></svg>';
const CHI = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 20V8l7-4 7 4v12"/><path d="M9 20v-6h6v6"/></svg>';
const MICI = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>';
const QLIST = [['', 'Mayor', 'Acorde mayor'], ['m', 'm', 'Menor'], ['7', '7', 'Séptima'], ['m7', 'm7', 'Menor séptima'], ['maj7', 'maj7', 'Séptima mayor'], ['sus4', 'sus4', 'Cuarta suspendida'], ['sus2', 'sus2', 'Segunda suspendida'], ['6', '6', 'Sexta'], ['m6', 'm6', 'Menor sexta'], ['9', '9', 'Novena'], ['add9', 'add9', 'Novena añadida'], ['dim', 'dim', 'Disminuido'], ['aug', 'aug', 'Aumentado'], ['m7b5', 'm7♭5', 'Semidisminuido']];
const QSUF = { '': '', m: 'm', 7: '7', m7: 'm7', maj7: 'maj7', sus4: 'sus4', sus2: 'sus2', 6: '6', m6: 'm6', 9: '9', add9: 'add9', dim: 'dim', aug: 'aug', m7b5: 'm7♭5' };
const QIV = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], sus4: [0, 5, 7], sus2: [0, 2, 7], 6: [0, 4, 7, 9], m6: [0, 3, 7, 9], 9: [0, 4, 7, 10, 14], add9: [0, 4, 7, 14], dim: [0, 3, 6], aug: [0, 4, 8], m7b5: [0, 3, 6, 10] };
const QXML = { '': 'major', m: 'minor', 7: 'dominant', m7: 'minor-seventh', maj7: 'major-seventh', sus4: 'suspended-fourth', sus2: 'suspended-second', 6: 'major-sixth', m6: 'minor-sixth', 9: 'dominant-ninth', add9: 'major', dim: 'diminished', aug: 'augmented', m7b5: 'half-diminished' };
const AUDI = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M4 14v3a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-3"/></svg>';
const FILEI = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M10 17v-5l4-1v5"/><circle cx="9" cy="17" r="1.3"/><circle cx="13" cy="16" r="1.3"/></svg>';
const UNDOI = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>';
const SNDI = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19.5 5.5a9 9 0 0 1 0 13"/></svg>';
const EYEI = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const CARET = '<svg class="pt-caret" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const LYR = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-right:6px"><path d="M4 6h10M4 11h10M4 16h6"/><path d="M18 5v10.5a2.5 2.5 0 1 1-2-2.45"/></svg>';
const KEYN = { '-6': 'Gb', '-5': 'Db', '-4': 'Ab', '-3': 'Eb', '-2': 'Bb', '-1': 'F', 0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'B' };
const PLAYI = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>', STOPI = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/></svg>';
/* Los dos botones de escuchar (panel de abajo y barra de escribir) dicen lo mismo */
const LOOPI = '<svg class="pt-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>';
const playLabel = on => qq('.pt-pbtn').forEach(b => { b.innerHTML = (on ? STOPI : PLAYI) + '<span>' + (on ? 'Detener' : 'Escuchar') + '</span>'; b.setAttribute('aria-pressed', String(on)); });
function markup() {
  return '<h1 class="vh">De melodía a partitura</h1>' +
  '<div class="pt-libbar"><button class="btn ghost sm" type="button" id="pt-mine">' + FOLDER + 'Mis partituras<span class="pt-n" id="pt-nmine"></span></button><button class="btn ghost sm" type="button" id="pt-grp">' + GRP + 'Del grupo</button></div>' +
  '<p class="pt-lead">Graba, escribe o abre una melodía: la app la pasa a partitura para corregirla, escucharla y descargarla.</p>' +
  '<div class="pt-new" id="pt-new">' +
    (liveOK ? '<button class="pt-nc pt-nc1" type="button" id="pt-live-b"><span class="pt-nci"><span class="pt-dot"></span></span><b>Grabar en directo</b><small>Canta o toca</small></button>' : '') +
    (!liveOK && isAndroid ? '<label class="pt-nc pt-nc1"><span class="pt-nci"><span class="pt-dot"></span></span><b>Grabar con la grabadora</b><small>Canta o toca</small><input type="file" accept="audio/*" capture id="pt-cap"></label>' : '') +
    '<button class="pt-nc" type="button" id="pt-wnew"><span class="pt-nci">' + PEN + '</span><b>Escribir a mano</b><small>Nota a nota</small></button>' +
    '<label class="pt-nc' + (liveOK || isAndroid ? '' : ' pt-nc1') + '"><span class="pt-nci">' + AUDI + '</span><b>Subir audio o vídeo</b><small>mp3, m4a o vídeo</small><input type="file" accept="audio/*,video/*,.mp3,.wav,.m4a,.aac,.ogg,.flac,.mp4,.mov,.webm" id="pt-file"></label>' +
    '<label class="pt-nc"><span class="pt-nci">' + FILEI + '</span><b>Abrir MusicXML o MIDI</b><small>De MuseScore u otros</small><input type="file" id="pt-xml"></label>' +
  '</div>' +
  (!liveOK && isIOS ? '<p class="pt-hint">En iPhone: graba en Notas de voz, pulsa Compartir › Guardar en Archivos y súbelo aquí. También vale un vídeo de la cámara.</p>' : '') +
  '<div class="pt-live" id="pt-live" hidden>' +
    '<div id="pt-vset" class="pt-vset" hidden><p class="pt-vh" id="pt-vh">Añadir una voz</p>' +
      '<label class="pt-l">¿Qué voz vas a grabar?</label><div class="seg" id="pt-vpart">' + PORDER.map(p => '<button type="button" data-p="' + p + '">' + PARTS[p].name + '</button>').join('') + '</div>' +
      '<label><input type="checkbox" id="pt-vhear" checked> Oír las voces ya grabadas mientras canto</label>' +
      '<p class="small muted">🎧 Ponte auriculares: si el micrófono oye las otras voces, se confunde. Sonará el metrónomo con un compás de entrada y después las otras voces; canta tu parte a la vez.</p>' +
      '<p class="small muted">¿Prefieres no grabar? <button type="button" class="pt-link" id="pt-vwrite">' + PEN + 'Escribir esta voz a mano</button></p></div>' +
    '<div class="rowx" id="pt-lset"><label id="pt-metrol"><input type="checkbox" id="pt-metro"> Metrónomo, con un compás de entrada</label>' +
    '<button class="btn" type="button" id="pt-start"><span class="pt-dot"></span>Empezar</button><button class="btn ghost" type="button" id="pt-lcancel" hidden>Cancelar</button></div>' +
    '<p class="small muted" id="pt-lsub"></p>' +
    '<div id="pt-lrun" hidden><div class="pt-now"><b id="pt-lnote">–</b><span class="pt-clock" id="pt-lclock">0:00</span><button class="btn" type="button" id="pt-stop">Parar y escribir</button></div><canvas class="pt-trace" id="pt-trace"></canvas></div>' +
  '</div>' +
  '<div class="pt-st" id="pt-st" role="status" hidden><span id="pt-sttx"></span><div class="pt-bar" id="pt-stbar" hidden><i></i></div></div>' +
  '<section class="pt-paper" id="pt-paper" aria-label="Partitura">' +
    '<div class="pt-head"><div class="pt-ht"><input type="text" class="pt-title" id="pt-title" aria-label="Título de la partitura"><span class="pt-meta" id="pt-meta"></span></div>' +
      '<div class="pt-dl" role="group" aria-label="Descargar y compartir"><div class="pt-dlw"><button class="btn sm" type="button" id="pt-dlb" aria-expanded="false" aria-haspopup="true">' + DL + '<span id="pt-dlbt">Descargar</span>' + CARET + '</button>' +
        '<div class="pt-menu" id="pt-dlm" hidden>' +
          '<button type="button" id="pt-pdf">' + DL + '<span><b>PDF</b><small>Para imprimir</small></span></button>' +
          '<button type="button" id="pt-aud">' + DL + '<span><b>Audio</b><small>MP3 o WAV · también tu pista de ensayo</small></span></button>' +
          '<button type="button" id="pt-zip">' + DL + '<span><b>MusicXML + MIDI</b><small>Para MuseScore, Sibelius o Dorico</small></span></button></div></div>' +
      '<button class="btn ghost sm" type="button" id="pt-share" title="Que la vean todos los de tu grupo">' + GRP + '<span>Compartir<span class="pt-long"> con el grupo</span></span></button>' +
      '<button class="btn ghost sm" type="button" id="pt-lock" hidden aria-pressed="false"><span>🔓 Sin bloquear</span></button></div></div>' +
    '<div class="pt-vline"><div class="pt-voices" id="pt-voices"></div><button type="button" class="pt-vwb" id="pt-vwb" aria-expanded="false" aria-controls="pt-vpanel">' + EYEI + '<span id="pt-vwl">Vista</span>' + CARET + '</button></div>' +
    '<div class="pt-lbar" id="pt-lbar" hidden>' +
      '<div class="pt-wtop"><b>' + LYR + 'Letra</b><span class="pt-wpos" id="pt-lvoice"></span><button class="btn sm" type="button" id="pt-ldone">Listo</button></div>' +
      '<textarea id="pt-lyr" rows="3" autocomplete="off" autocapitalize="sentences" spellcheck="false" aria-label="Letra" placeholder="Ben-di-to el que vie-ne en el nom-bre del Se-ñor"></textarea>' +
      '<p class="pt-lcount" id="pt-lcount" role="status"></p>' +
      '<p class="pt-whelp">Separa las sílabas con guiones: <b>Ben-di-to</b>. Cada sílaba va debajo de una nota, en orden (los silencios se saltan). Si una sílaba dura más notas, pon <b>_</b> por cada nota de más: <b>Glo_-ri-a</b>. Para cantar dos palabras en una nota, únelas con <b>+</b>: <b>que+el</b>. Para dejar una nota sin sílaba, pon <b>*</b>.</p>' +
      '<div class="rowx"><button class="btn ghost sm" type="button" id="pt-lcopy" hidden></button></div>' +
    '</div>' +
    '<p class="pt-sample" id="pt-sample">Ejemplo: melodía sintetizada y escrita por la app. Graba o sube la tuya para cambiarla.</p>' +
    '<div class="pt-vpanel" id="pt-vpanel" hidden><div class="pt-view" id="pt-view">' +
      '<div class="pt-vrow"><span class="pt-vlab">Ver</span><span class="pt-fmt pt-vseg" role="group" aria-label="Cómo ver la partitura"><button type="button" data-vw="std">Partitura</button><button type="button" data-vw="tab">Tablatura</button><button type="button" data-vw="both">Las dos</button></span></div>' +
      '<div class="pt-vrow" id="pt-fmtw" hidden><span class="pt-vlab">Voces</span><span class="pt-fmt" id="pt-fmts" role="group" aria-label="Formato de la partitura"></span></div>' +
      '<div class="pt-vrow pt-tset" id="pt-tset"><span class="pt-vlab">Tablatura</span><select id="pt-tinst" aria-label="Instrumento de la tablatura"><option value="band">Bandurria y laúd</option><option value="gtr">Guitarra</option></select>' +
      '<button type="button" class="pt-mx pt-tog" id="pt-ttrem" aria-pressed="true" title="Rayas de trémolo en las notas de negra o más largas, como se escribe para bandurria">Trémolo</button>' +
      '<select id="pt-tacc" aria-label="Acordes debajo de la tablatura" title="Los acordes de la partitura, en otra tablatura debajo de la melodía"><option value="arp">Acordes debajo: en arpegio</option><option value="blk">Acordes debajo: juntos</option><option value="off">Sin acordes debajo</option></select></div></div></div>' +
    '<p class="pt-tinfo" id="pt-tinfo" hidden></p>' +
    '<div class="pt-score" id="pt-score"><p class="pt-empty">Preparando la partitura…</p></div>' +
    '<div class="pt-edit pt-dock" id="pt-dock">' +
      '<div class="pt-rob" id="pt-rob"><span id="pt-robt"></span><button class="btn ghost sm" type="button" id="pt-rocopy">Hacer una copia mía</button></div>' +
      '<p id="pt-elab" class="pt-elab">Toca una nota o un compás para editarlo.</p>' +
      '<div class="pt-efig" id="pt-efig" role="group" aria-label="Figura de la nota seleccionada" hidden><span class="pt-efl">Figura:</span>' +
        FIGS.map(([d, t]) => '<button type="button" class="pt-wb" data-efig="' + d + '" title="' + t + '" aria-label="' + t + '">' + figSVG(d) + '</button>').join('') +
        '<button type="button" class="pt-wb" id="pt-edot" title="Puntillo: la nota dura la mitad más" aria-label="Puntillo">•<span>Puntillo</span></button></div>' +
      '<div class="pt-drow" id="pt-nrow" hidden>' +
        [['up', '↑ ½ tono', 'Subir medio tono'], ['down', '↓ ½ tono', 'Bajar medio tono'], ['tie', '⌒ Ligar', 'Ligar con la nota siguiente'], ['chd', 'Acorde aquí', 'En la tablatura, esta nota se toca como acorde (el de ese momento)'], ['longer', 'Más larga', ''], ['shorter', 'Más corta', ''], ['rest', 'Cambiar por silencio', ''], ['del', 'Borrar', '']].map(([k, t, a]) => '<button class="btn ghost sm" type="button" data-pted="' + k + '"' + (a ? ' aria-label="' + a + '" title="' + a + '"' : '') + (k === 'rest' ? ' hidden' : '') + '>' + t + '</button>').join('') +
        '<label class="pt-esyl" id="pt-esylw" hidden>Sílaba <input type="text" id="pt-esyl" maxlength="24" autocomplete="off" spellcheck="false"></label>' +
      '</div>' +
      '<div class="pt-drow" id="pt-mrow" hidden>' +
        '<button class="btn sm" type="button" id="pt-mloop" title="Que suenen estos compases una y otra vez">' + LOOPI + 'En bucle</button>' +
        '<button class="btn ghost sm" type="button" id="pt-mwrite">' + PEN + 'Escribir aquí</button><button class="btn sm" type="button" id="pt-mcopy">Copiar</button><button class="btn ghost sm" type="button" id="pt-mpaste" disabled>Pegar encima</button>' +
        '<button class="btn ghost sm" type="button" id="pt-mrep" title="Mete una copia justo detrás">Repetir</button><button class="btn ghost sm" type="button" id="pt-mend">Añadir al final</button>' +
        '<button class="btn ghost sm" type="button" id="pt-m8u" title="Subir una octava las notas de estos compases">8ª ↑</button><button class="btn ghost sm" type="button" id="pt-m8d" title="Bajar una octava las notas de estos compases">8ª ↓</button>' +
        '<button class="btn ghost sm" type="button" id="pt-mclear" title="Deja estos compases en silencio">Vaciar</button><button class="btn ghost sm" type="button" id="pt-mdelm" title="Quita estos compases en todas las voces">Quitar</button>' +
        '<span class="pt-mext"><button class="btn ghost sm" type="button" id="pt-mless" aria-label="Un compás menos">−</button><button class="btn ghost sm" type="button" id="pt-mmore" aria-label="Un compás más">＋ compás</button><button class="btn ghost sm" type="button" id="pt-mallm" title="Elegir todos los compases">Todos</button></span>' +
        '<label class="pt-mall"><input type="checkbox" id="pt-mallv"> Todas las voces</label>' +
      '</div>' +
      '<div class="pt-bq" id="pt-bq" hidden><div class="pt-bqtop"><b id="pt-bqtit">' + LOOPI + 'En bucle</b><span class="pt-bqinfo" id="pt-bqinfo" aria-live="polite"></span><button class="btn sm" type="button" id="pt-bqstop">' + STOPI + 'Parar</button></div>' +
        '<div class="pt-drow"><span class="seg pt-bqspd" role="group" aria-label="Velocidad">' + [[0.5, '50 %'], [0.75, '75 %'], [1, '100 %']].map(([r, t]) => '<button type="button" data-lr="' + r + '" aria-pressed="false">' + t + '</button>').join('') + '</span>' +
        '<label class="pt-mall" title="En cada vuelta, un poco más rápido hasta llegar al tempo de la partitura"><input type="checkbox" id="pt-bqramp"> Subir poco a poco</label>' +
        '<label class="pt-mall" id="pt-bqhiw" title="Tu voz suena clara y las demás, mucho más bajas"><input type="checkbox" id="pt-bqhi"> Destacar <span id="pt-bqhiv"></span></label></div></div>' +
      '<div class="pt-sndp" id="pt-sndp" hidden><button class="btn ghost sm" type="button" id="pt-snd" title="Cambiar el instrumento">Suena: </button>' +
        '<button type="button" class="pt-mx pt-tog" id="pt-cnt" aria-pressed="false" title="Un compás de metrónomo antes de empezar">Cuenta</button><button type="button" class="pt-mx pt-tog" id="pt-met" aria-pressed="false" title="Clic en cada pulso mientras suena">Metrónomo</button><button type="button" class="pt-mx pt-tog" id="pt-chd" aria-pressed="false" title="Que suenen los acordes al escuchar" hidden>Acordes</button></div>' +
      '<div class="pt-dbase"><div class="pt-dplay"><button class="btn sm pt-pbtn" type="button" id="pt-play">' + PLAYI + '<span>Escuchar</span></button><span class="pt-mix" id="pt-pmix" role="group" aria-label="Qué voces suenan" hidden></span></div>' +
        '<div class="pt-tools" role="toolbar" aria-label="Herramientas">' +
          '<button class="pt-tool" type="button" id="pt-sndb" aria-expanded="false" aria-controls="pt-sndp">' + SNDI + '<span>Sonido</span><i class="pt-tdot" hidden></i></button>' +
          '<button class="pt-tool" type="button" id="pt-wgo">' + PEN + '<span>Escribir</span></button>' +
          '<button class="pt-tool" type="button" id="pt-lgo">' + LYR + '<span>Letra</span></button>' +
          '<button class="pt-tool" type="button" id="pt-cgo">' + CHI + '<span>Acordes</span></button>' +
          '<button class="pt-tool" type="button" id="pt-prgo">' + MICI + '<span>Ensayar</span></button>' +
          '<button class="pt-tool" type="button" id="pt-undo" disabled>' + UNDOI + '<span>Deshacer</span></button></div></div>' +
    '</div>' +
    '<div class="pt-wbar pt-prbar" id="pt-prbar" hidden>' +
      '<div class="pt-wrow pt-wtop"><b class="pt-wt">' + MICI + 'Ensayar</b><label class="pt-psel">Mi voz <select id="pt-pk" aria-label="Qué voz cantas"></select></label><span class="pt-wgrow"></span><button class="btn sm" type="button" id="pt-pdone">Listo</button></div>' +
      '<div class="pt-wrow"><label class="pt-psel">Desde<span class="pt-plong"> el compás</span> <select id="pt-pfrom" aria-label="Desde qué compás"></select></label>' +
        '<span class="seg pt-pspd" role="group" aria-label="Velocidad"><button type="button" data-pv="1">Normal</button><button type="button" data-pv="0.75">Más lenta</button></span>' +
        '<button type="button" class="pt-mx pt-tog" id="pt-poth" aria-pressed="true" title="Que suenen las demás voces mientras cantas">Las demás voces</button><button type="button" class="pt-mx pt-tog" id="pt-pgui" aria-pressed="true" title="Tu voz suena bajito para guiarte">Mi voz de guía</button></div>' +
      '<div class="pt-prun"><button class="btn pt-pstart" type="button" id="pt-pstart">' + MICI + '<span>Empezar</span></button>' +
        '<div class="pt-pmeter" id="pt-pmeter" aria-live="off"><span class="pt-pexp">Toca <b id="pt-pexp">–</b></span><span class="pt-pbarw" aria-hidden="true"><span class="pt-pzone"></span><i id="pt-pneedle"></i></span><span class="pt-psng">Tú <b id="pt-psng">–</b></span></div></div>' +
      '<p class="pt-pres" id="pt-pres" aria-live="polite"></p>' +
      '<p class="pt-whelp">Ponte auriculares: así la app solo te oye a ti. Suena un compás de cuenta y luego canta tu voz. Al acabar, tus notas se colorean: verde bien, naranja casi (un poco alta, baja o tarde), rojo otra nota, gris no se oyó. Toca una nota para ver qué cantaste.</p>' +
    '</div>' +
    '<div class="pt-wbar pt-cbar" id="pt-cbar" hidden>' +
      '<div class="pt-wrow pt-wtop"><b class="pt-wt">' + CHI + 'Acordes</b><span class="pt-wpos" id="pt-cpos"></span><span class="pt-wgrow"></span><button class="btn ghost sm pt-pbtn" type="button" id="pt-cplay">' + PLAYI + '<span>Escuchar</span></button><button class="btn sm" type="button" id="pt-cdone">Listo</button></div>' +
      '<div class="pt-wrow" id="pt-croot" role="group" aria-label="Nota del acorde"></div>' +
      '<div class="pt-wrow" id="pt-cq" role="group" aria-label="Tipo de acorde">' + QLIST.map(([q, t, a]) => '<button type="button" class="pt-wb" data-cq="' + q + '" title="' + a + '">' + t + '</button>').join('') + '</div>' +
      '<div class="pt-wrow"><button type="button" class="pt-wb" id="pt-cprev" aria-label="Tiempo anterior">←<span> Anterior</span></button><button type="button" class="pt-wb" id="pt-cnext" aria-label="Tiempo siguiente"><span>Siguiente </span>→</button><button type="button" class="pt-wb" id="pt-cdel">Quitar acorde</button><button type="button" class="pt-wb" id="pt-csug">✨ Sugerir acordes</button>' +
        '<span class="seg pt-cnota" role="group" aria-label="Nombre de los acordes"><button type="button" data-cn="es">Solm</button><button type="button" data-cn="en">Gm</button></span></div>' +
      '<p class="pt-whelp">Toca la partitura encima de la nota donde va el acorde (en una nota larga, más a la derecha para los tiempos siguientes) y elige la nota y el tipo. «Sugerir acordes» los pone todos a partir de las voces; luego cambia los que no te gusten.</p>' +
    '</div>' +
    '<div class="pt-wbar" id="pt-wbar" hidden>' +
      '<div class="pt-wtop"><b>' + PEN + 'Escribir a mano</b><span class="pt-wpos" id="pt-wpos"></span><button class="btn ghost sm" type="button" id="pt-wend" hidden>Ir al final</button><button type="button" class="pt-wb pt-wgear" id="pt-wset" aria-expanded="false" aria-label="Armadura, compás y voz">⚙<span> Ajustes</span></button><button class="btn ghost sm pt-pbtn" type="button" id="pt-wplay">' + PLAYI + '<span>Escuchar</span></button><button class="btn sm" type="button" id="pt-wdone">Listo</button></div>' +
      '<div class="pt-wrow" role="group" aria-label="Figura">' + FIGS.map(([d, t]) => '<button type="button" class="pt-wb" data-fig="' + d + '" title="' + t + '" aria-label="' + t + '">' + figSVG(d) + '<span>' + t + '</span></button>').join('') +
        '<button type="button" class="pt-wb" id="pt-wdot" title="Puntillo: la nota dura la mitad más" aria-label="Puntillo">•<span>Puntillo</span></button></div>' +
      '<div class="pt-wrow"><button type="button" class="pt-wb" data-acc="1" title="Sostenido para la próxima nota" aria-label="Sostenido">♯</button><button type="button" class="pt-wb" data-acc="-1" title="Bemol para la próxima nota" aria-label="Bemol">♭</button><button type="button" class="pt-wb" data-acc="0" title="Becuadro para la próxima nota" aria-label="Becuadro">♮</button>' +
        '<button type="button" class="pt-wb" id="pt-wrest">Silencio</button><button type="button" class="pt-wb" id="pt-wback" aria-label="Borrar la última">⌫<span> Borrar la última</span></button>' +
        '<button type="button" class="pt-wb" id="pt-wundo" aria-label="Deshacer">↶<span> Deshacer</span></button></div>' +
      '<div class="pt-wrow pt-wsets" id="pt-wsets" hidden>' +
        '<select id="pt-wkey" aria-label="Armadura"></select><select id="pt-wmeter" aria-label="Compás">' + ['2/4', '3/4', '4/4', '6/8'].map(m => '<option value="' + m + '">' + m + '</option>').join('') + '</select>' +
        '<select id="pt-wpart" aria-label="Voz (tesitura)">' + PORDER.map(p => '<option value="' + p + '">' + PARTS[p].name + '</option>').join('') + '</select>' +
        '<select id="pt-wclef" aria-label="Clave"><option value="treble">Clave de sol</option><option value="bass">Clave de fa</option></select></div>' +
      '<div class="pt-wkeys" id="pt-wkeys" aria-label="Teclado: toca una tecla para añadir esa nota"></div>' +
      '<p class="pt-wtess" id="pt-wtess"></p>' +
      '<p class="pt-whelp">Elige la figura y toca el pentagrama a la altura de la nota: si tocas un silencio, la nota entra ahí (si no cabe, pisa lo de detrás, como en MuseScore). La raya de color marca dónde irá la próxima (también con las teclas del piano). En el ordenador: letras C D E F G A B, espacio para silencio, 1–5 figura, ↑↓ octava de la última, ←→ mueven la raya.</p>' +
    '</div>' +
  '</section>' +
  '<div class="rowx pt-play" id="pt-playrow"><small id="pt-origl">Tu grabación:</small><audio id="pt-orig" controls preload="metadata" aria-label="Audio original"></audio></div>' +
  '<div class="pt-cols"><div class="set" id="pt-setr"><h3>Ritmo</h3>' +
    '<label class="pt-l" for="pt-bpm">Tempo (pulsos por minuto)</label>' +
    '<div class="pt-tempo"><button class="btn ghost sm" type="button" id="pt-minus" aria-label="Bajar tempo">−</button><input type="number" id="pt-bpm" min="30" max="260"><button class="btn ghost sm" type="button" id="pt-plus" aria-label="Subir tempo">+</button><button class="btn ghost sm" type="button" id="pt-half">½</button><button class="btn ghost sm" type="button" id="pt-dbl">×2</button></div>' +
    '<div class="rowx"><button class="btn ghost sm" type="button" id="pt-detect">Detectar tempo</button><button class="btn ghost sm" type="button" id="pt-tapb">Marcar el pulso</button></div>' +
    '<p>Si el ritmo sale raro, pulsa «Marcar el pulso» y toca al ritmo mientras suena tu grabación.</p>' +
    '<label class="pt-l">Compás</label><div class="seg" id="pt-meter">' + ['2/4', '3/4', '4/4', '6/8'].map(m => '<button type="button" data-m="' + m + '">' + m + '</button>').join('') + '</div>' +
    '<label class="pt-l" for="pt-pick">Anacrusa (notas antes del primer compás)</label><select id="pt-pick"></select>' +
    '<p>En una partitura escrita a mano o con varias voces, la anacrusa se añade delante, vacía, y todo lo demás se corre a la derecha.</p>' +
    '<label class="pt-l">Figura más corta</label><div class="seg" id="pt-grid"><button type="button" data-g="2">Corchea</button><button type="button" data-g="1">Semicorchea</button></div>' +
    '<label class="pt-l">Silencios cortos entre notas</label><div class="seg" id="pt-fill">' + [['auto', 'Automático'], ['0', 'Dejarlos'], ['0.5', 'Hasta ½ pulso'], ['1', 'Hasta 1 pulso'], ['2', 'Hasta 2 pulsos']].map(([v, t]) => '<button type="button" data-f="' + v + '">' + t + '</button>').join('') + '</div>' +
    '<p>«Rellenar» alarga cada nota hasta la siguiente cuando el hueco es pequeño, y la partitura (y la tablatura) salen más limpias. «Dejarlos» escribe todos los silencios.</p>' +
    '<label class="pt-l"><input type="checkbox" id="pt-trim"> Quitar los compases vacíos del principio</label>' +
    '<label class="pt-l">Ajuste de las notas en el MIDI</label><div class="seg" id="pt-qs">' + [['1', 'Exacto'], ['0.5', 'A medias'], ['0', 'Como lo tocaste']].map(([v, t]) => '<button type="button" data-q="' + v + '">' + t + '</button>').join('') + '</div>' +
    '<p>Solo afecta al archivo MIDI: «A medias» conserva parte de tu forma de tocar; «Como lo tocaste» no mueve las notas de donde sonaron.</p>' +
  '</div>' +
  '<div class="set"><h3>Escritura</h3>' +
    '<label class="pt-l" for="pt-key">Armadura</label><select id="pt-key"><option value="auto">Automática</option>' + [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(k => '<option value="' + k + '">' + (k ? Math.abs(k) + (k > 0 ? '♯' : '♭') + ' · ' : 'Sin alteraciones · ') + E.esName(KEYN[k]) + ' mayor</option>').join('') + '</select>' +
    '<div id="pt-clefw"><label class="pt-l">Clave</label><div class="seg" id="pt-clef"><button type="button" data-c="auto">Automática</button><button type="button" data-c="treble">Sol</button><button type="button" data-c="bass">Fa</button></div></div>' +
    '<label class="pt-l" for="pt-trans">Transportar para</label><select id="pt-trans">' +
      [[0, 'Sin transportar (sonido real)'], [12, 'Guitarra o bajo (una octava más alta)'], [2, 'Instrumento en Si♭ (clarinete, trompeta)'], [9, 'Instrumento en Mi♭ (saxo alto)'], [14, 'Saxo tenor'], [7, 'Instrumento en Fa (trompa)'], [-12, 'Una octava más baja']].map(([v, t]) => '<option value="' + v + '">' + t + '</option>').join('') + '</select>' +
  '</div></div>' +
  '<div class="set"><h3>Notas que ha oído la app</h3><div class="pt-rollw"><canvas id="pt-keys" class="pt-keys" aria-label="Teclado: toca una tecla para oír su nota"></canvas><div class="pt-roll"><canvas id="pt-roll" aria-label="Notas detectadas a lo largo del tiempo"></canvas></div></div>' +
    '<p>Puntos: la altura que oye la app. Barras: las notas escritas; toca una para oírla o arrástrala arriba o abajo para cambiarla de semitono en semitono (también cambia en la partitura). Líneas: pulsos y compases. A la izquierda, el teclado dice qué nota es cada altura (Do4 es el Do central); toca una tecla para oírla.</p></div>' +
  '<details class="set priv"><summary>Consejos para que salga bien</summary><ul>' +
    '<li>Una sola voz o un solo instrumento, sin acompañamiento ni acordes.</li>' +
    '<li>Letra: pulsa «Letra» y escríbela con las sílabas separadas por guiones (Ben-di-to); cada sílaba se pone debajo de una nota. Para corregir una sílaba, toca su nota.</li>' +
    '<li>¿Sin grabar? Pulsa «Escribir a mano»: eliges la figura y tocas el pentagrama o el teclado. También sirve para corregir o completar una voz grabada («Escribir notas»).</li>' +
    '<li>Para coro: graba primero una voz y después pulsa «Añadir otra voz» para cada una de las demás. Con auriculares oirás el metrónomo y las voces ya grabadas.</li>' +
    '<li>Graba cerca y con poco ruido. Si cantas, usa una sílaba («na», «la») para que se separen las notas repetidas.</li>' +
    '<li>Mantén el tempo constante: el ritmo se escribe sobre una rejilla de pulsos.</li>' +
    '<li>Si sale una octava fuera de sitio, usa «Transportar»; si el ritmo sale al doble o a la mitad, usa ½ o ×2.</li>' +
    '<li>Para seguir editando en el ordenador, descarga «MusicXML + MIDI»: el MusicXML se abre en MuseScore, Sibelius o Dorico, y el MIDI en cualquier programa de música.</li>' +
    '<li>¿Tienes la partitura en MuseScore u otro programa? Expórtala como MusicXML (o MIDI) y ábrela con «Abrir MusicXML o MIDI». Después puedes verla en tablatura de bandurria. Un PDF o una foto no valen: primero hay que pasarlos a MusicXML con un programa de reconocimiento de partituras (por ejemplo, «Importar PDF» de MuseScore).</li></ul></details>' +
  '<p class="small muted tu-priv">' + LOCK + ' El sonido se analiza en tu propio dispositivo: no se envía a ningún sitio. Las partituras (notas y letra) se guardan en este dispositivo y, si estás apuntado, en tu nube, que solo ves tú. A tu grupo solo llegan si pulsas «Compartir con el grupo». El micrófono se apaga al salir de esta pestaña.</p>';
}

function status(text, frac) {
  q('#pt-st').hidden = !text; q('#pt-sttx').textContent = text || '';
  q('#pt-stbar').hidden = frac == null; if (frac != null) q('#pt-stbar i').style.width = Math.round(frac * 100) + '%';
}

/* ---------- entrada ---------- */
async function toMono22k(ab, maxSec) {
  const len = Math.min(ab.duration, maxSec), C = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const off = new C(1, Math.max(1, Math.ceil(len * SR)), SR), src = off.createBufferSource();
  src.buffer = ab; src.connect(off.destination); src.start(0);
  return (await off.startRendering()).getChannelData(0).slice(0);
}
async function loadFile(file) {
  if (!file) return;
  stopPlay(); status('Leyendo «' + file.name + '»…');
  try {
    const buf = await file.arrayBuffer();
    const ab = await new Promise((ok, ko) => { const p = getCtx().decodeAudioData(buf, ok, ko); if (p && p.catch) p.catch(ko); });
    if (ab.duration > 240) say('Solo se escriben los primeros 4 minutos.');
    const x = await toMono22k(ab, 240);
    await runAnalysis(x, { src: 'file', title: file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ') });
  } catch (e) { status('No he podido leer ese archivo. Prueba con mp3, wav o m4a.'); }
}
/* ---------- abrir MusicXML (.musicxml, .xml, .mxl) o MIDI (.mid) ----------
   Cada parte (o cada voz de una parte, como las dos manos del piano) pasa a ser una voz de la app, hasta 5.
   Si en una voz suenan varias notas a la vez, se queda la de arriba; los tresillos se redondean a semicorcheas. */
function decodeText(u) {
  if (u[0] === 0xff && u[1] === 0xfe) return new TextDecoder('utf-16le').decode(u.subarray(2));
  if (u[0] === 0xfe && u[1] === 0xff) return new TextDecoder('utf-16be').decode(u.subarray(2));
  return new TextDecoder('utf-8').decode(u);
}
/* .mxl: un zip con el MusicXML dentro */
async function unzipMxl(buf) {
  const u = new Uint8Array(buf), dv = new DataView(buf);
  let e = -1; for (let i = u.length - 22; i >= Math.max(0, u.length - 65557); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
  if (e < 0) throw new Error('zip');
  const n = dv.getUint16(e + 10, true), files = {}; let p = dv.getUint32(e + 16, true);
  for (let i = 0; i < n && dv.getUint32(p, true) === 0x02014b50; i++) {
    const meth = dv.getUint16(p + 10, true), csz = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
    files[new TextDecoder().decode(u.subarray(p + 46, p + 46 + nl))] = { meth, csz, off }; p += 46 + nl + xl + cl;
  }
  const read = async f => {
    const nl = dv.getUint16(f.off + 26, true), xl = dv.getUint16(f.off + 28, true), s0 = f.off + 30 + nl + xl, data = u.subarray(s0, s0 + f.csz);
    if (f.meth === 0) return decodeText(data);
    if (f.meth !== 8 || typeof DecompressionStream === 'undefined') throw new Error('deflate');
    const ab = await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
    return decodeText(new Uint8Array(ab));
  };
  let root = null;
  if (files['META-INF/container.xml']) { const m = (await read(files['META-INF/container.xml'])).match(/full-path="([^"]+)"/); if (m) root = m[1]; }
  if (!root || !files[root]) root = Object.keys(files).find(k => !k.startsWith('META-INF') && /\.(xml|musicxml)$/i.test(k));
  if (!root) throw new Error('mxl');
  return read(files[root]);
}
/* Notas en negras (s, e) desde el principio del primer compás */
function parseMusicXML(text) {
  const doc = new DOMParser().parseFromString(text, 'application/xml'), root = doc.documentElement;
  if (doc.querySelector('parsererror') || !root || root.nodeName !== 'score-partwise') throw new Error('xml');
  const T = (el, sel) => { const x = el.querySelector(sel); return x ? x.textContent.trim() : ''; }, kids = (el, name) => Array.from(el.children).filter(c => c.nodeName === name);
  const names = {}; root.querySelectorAll('part-list score-part').forEach(sp => { names[sp.getAttribute('id')] = T(sp, 'part-name'); });
  const R = { title: T(root, 'work work-title') || T(root, 'movement-title'), bpm: 0, num: 0, den: 0, fifths: null, pickup: 0, streams: [], tuplets: false };
  kids(root, 'part').forEach((part, pi) => {
    let div = 1, pos = 0, lastStart = 0;
    const map = new Map();
    kids(part, 'measure').forEach((meas, mi) => {
      const m0 = pos; let mMax = pos;
      for (const el of meas.children) {
        const nn = el.nodeName;
        if (nn === 'attributes') {
          const d = el.querySelector('divisions'); if (d && +d.textContent > 0) div = +d.textContent;
          const f = el.querySelector('key fifths'); if (f && R.fifths == null) R.fifths = parseInt(f.textContent, 10) || 0;
          const tb = el.querySelector('time beats'), tt = el.querySelector('time beat-type'); if (tb && tt && !R.num) { R.num = parseInt(tb.textContent, 10) || 0; R.den = parseInt(tt.textContent, 10) || 0; }
        } else if (nn === 'direction' || nn === 'sound') {
          const snd = nn === 'sound' ? el : el.querySelector('sound');
          if (!R.bpm && snd && +snd.getAttribute('tempo') > 0) R.bpm = +snd.getAttribute('tempo');
          const pm = el.querySelector('metronome per-minute'), bu = T(el, 'metronome beat-unit');
          if (!R.bpm && pm && +pm.textContent > 0) R.bpm = +pm.textContent * ({ half: 2, quarter: 1, eighth: 0.5 }[bu] || 1) * (el.querySelector('metronome beat-unit-dot') ? 1.5 : 1);
        } else if (nn === 'backup') pos -= (+T(el, 'duration') || 0) / div;
        else if (nn === 'forward') { pos += (+T(el, 'duration') || 0) / div; mMax = Math.max(mMax, pos); }
        else if (nn === 'note') {
          if (el.querySelector('grace') || el.querySelector('cue')) continue;
          const dur = (+T(el, 'duration') || 0) / div, chord = !!el.querySelector('chord');
          const start = chord ? lastStart : pos, key = (T(el, 'staff') || '1') + '|' + (T(el, 'voice') || '1');
          if (el.querySelector('time-modification')) R.tuplets = true;
          if (!el.querySelector('rest') && el.querySelector('pitch')) {
            const midi = (+T(el, 'pitch octave') + 1) * 12 + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[T(el, 'pitch step')] + Math.round(+T(el, 'pitch alter') || 0);
            const ties = kids(el, 'tie').map(t => t.getAttribute('type')), ly = kids(el, 'lyric').find(l => (l.getAttribute('number') || '1') === '1') || kids(el, 'lyric')[0];
            let S = map.get(key); if (!S) { S = { name: names[part.getAttribute('id')] || 'Parte ' + (pi + 1), staff: key.split('|')[0], voice: key.split('|')[1], part: pi, notes: [] }; map.set(key, S); }
            const tied = ties.includes('stop') && S.notes.slice(-3).reverse().find(x => x.midi === midi && Math.abs(x.e - start) < 1e-3);
            if (tied && isFinite(midi)) tied.e = start + dur;
            else if (isFinite(midi)) S.notes.push({ s: start, e: start + dur, midi, ly: ly && T(ly, 'text') ? { t: T(ly, 'text'), sy: T(ly, 'syllabic') || 'single', ext: !!ly.querySelector('extend') } : null });
          }
          if (!chord) { lastStart = pos; pos += dur; mMax = Math.max(mMax, pos); }
        }
      }
      pos = Math.max(pos, mMax);
      if (mi === 0) { const full = R.num && R.den ? R.num * 4 / R.den : 4, len = pos - m0; if (len > 0 && len < full - 1e-3) R.pickup = len * 4; }
    });
    /* Varias líneas en una parte (las dos manos del piano, o dos voces en un pentagrama): se nombran para poder elegir */
    const ks = [...map.keys()], staves = new Set(ks.map(x => x.split('|')[0]));
    map.forEach(S => {
      if (ks.length > 1) { const inStaff = ks.filter(x => x.split('|')[0] === S.staff).length; S.name += (staves.size > 1 ? ' · pentagrama ' + S.staff : '') + (inStaff > 1 ? ' · voz ' + S.voice : ''); }
      R.streams.push(S);
    });
  });
  return R;
}
function parseMIDI(buf) {
  const u = new Uint8Array(buf); let p = 0;
  const r32 = () => ((u[p++] << 24) | (u[p++] << 16) | (u[p++] << 8) | u[p++]) >>> 0, r16 = () => (u[p++] << 8) | u[p++], s4 = () => String.fromCharCode(u[p++], u[p++], u[p++], u[p++]);
  if (s4() !== 'MThd') throw new Error('midi');
  const hl = r32(); r16(); const nt = r16(), div = r16(); p = 8 + hl;
  if (div & 0x8000) throw new Error('smpte');
  const R = { title: '', bpm: 0, num: 0, den: 0, fifths: null, pickup: 0, streams: [], tuplets: false }, td = new TextDecoder('utf-8');
  for (let t = 0; t < nt && p + 8 <= u.length; t++) {
    if (s4() !== 'MTrk') break;
    const len = r32(), end = Math.min(u.length, p + len); let tick = 0, run = 0, tname = '';
    const vlq = () => { let v = 0, b; do { b = u[p++]; v = (v << 7) | (b & 127); } while ((b & 128) && p < end); return v; };
    const open = new Map(), bych = new Map();
    while (p < end) {
      tick += vlq(); let s = u[p];
      if (s & 0x80) { p++; if (s < 0xf0) run = s; } else s = run;
      if (s === 0xff) { const ty = u[p++], l = vlq(), d = u.subarray(p, p + l); p += l;
        if (ty === 0x51 && !R.bpm && l >= 3) R.bpm = 60e6 / ((d[0] << 16) | (d[1] << 8) | d[2]);
        else if (ty === 0x58 && !R.num) { R.num = d[0]; R.den = Math.pow(2, d[1]); }
        else if (ty === 0x59 && R.fifths == null) R.fifths = (d[0] << 24) >> 24;
        else if (ty === 0x03 && !tname) tname = td.decode(d).trim();
        if (ty === 0x2f) break; continue; }
      if (s === 0xf0 || s === 0xf7) { p += vlq(); continue; }
      const hi = s & 0xf0, ch = s & 15;
      if (hi === 0xc0 || hi === 0xd0) { p++; continue; }
      const a = u[p++], b = u[p++];
      if (ch === 9) continue; /* percusión */
      if (hi === 0x90 && b > 0) { const k = ch + ':' + a; if (!open.has(k)) open.set(k, tick); }
      else if (hi === 0x80 || (hi === 0x90 && b === 0)) {
        const k = ch + ':' + a; if (!open.has(k)) continue; const s0 = open.get(k); open.delete(k);
        if (!bych.has(ch)) bych.set(ch, []); bych.get(ch).push({ s: s0 / div, e: tick / div, midi: a, ly: null });
      }
    }
    p = end;
    if (!bych.size && tname && !R.title) R.title = tname;
    bych.forEach((notes, ch) => R.streams.push({ name: tname || 'Pista ' + (t + 1) + (bych.size > 1 ? ' · canal ' + (ch + 1) : ''), part: t, notes }));
  }
  R.streams.forEach(S => S.notes.sort((x, y) => x.s - y.s || y.midi - x.midi));
  return R;
}
/* Una sola línea por voz: de las notas que empiezan a la vez, la de arriba; sin solaparse; en semicorcheas */
function importLine(S, warn) {
  const out = [];
  S.notes.slice().sort((x, y) => x.s - y.s || y.midi - x.midi).forEach(n => {
    let s = n.s * 4, e = n.e * 4; const rs = Math.round(s), re = Math.round(e);
    if (Math.abs(s - rs) > 0.05 || Math.abs(e - re) > 0.05) warn.round = true;
    s = rs; e = Math.max(re, rs + 1);
    const last = out[out.length - 1];
    if (last && last.s === s) { if (n.midi > last.midi) { last.midi = n.midi; last.e = e; } if (!last.ly && n.ly) last.ly = n.ly; warn.chords = true; return; }
    if (last && last.e > s) last.e = s;
    out.push({ s, e, midi: n.midi, ly: n.ly });
  });
  return out.filter(n => n.e > n.s);
}
/* La letra al formato de la app: «Ben-di-to», «Glo_-ri-a» (sílaba que dura más notas), «*» (nota sin sílaba) */
function importLyrics(line) {
  if (!line.some(n => n.ly)) return '';
  const words = []; let cur = null, open = false, ext = false;
  line.forEach(n => {
    const L = n.ly;
    if (L) {
      const t = L.t.replace(/[\s-]+/g, '+').replace(/[_*%\\|~]/g, '');
      if (L.sy === 'begin' || L.sy === 'single' || cur == null) { if (cur != null) words.push(cur); cur = t; } else cur += '-' + t;
      open = L.sy === 'begin' || L.sy === 'middle'; ext = L.ext;
      if (!open) { words.push(cur); cur = null; }
    } else if (open || ext) { if (cur != null) cur += '_'; else if (words.length) words[words.length - 1] += '_'; }
    else words.push('*');
  });
  if (cur != null) words.push(cur);
  return words.join(' ').slice(0, 6000);
}
function importPart(name, med) {
  const n = String(name || '').toLowerCase();
  if (/sopr|tiple/.test(n)) return 'S'; if (/contral|alto|alt\b/.test(n)) return 'A'; if (/tenor/.test(n)) return 'T'; if (/bajo|bass|bajos|baix/.test(n)) return 'B';
  if (/solo|solista|melod|voz|voice|canto|cantante/.test(n)) return 'L';
  return med >= 64 ? 'S' : med >= 57 ? 'A' : med >= 50 ? 'T' : 'B';
}
function importDoc(R, streams, warn) {
  const ms = R.num && R.den ? R.num + '/' + R.den : '4/4';
  const meter = E.METERS[ms] ? ms : ms === '2/2' ? '4/4' : ms === '12/8' ? '6/8' : '4/4';
  if (meter !== ms && R.num) warn.meter = ms + ' → ' + meter;
  const mt = E.METERS[meter], qb = R.bpm > 0 ? R.bpm : 100, bpm = Math.round(Math.max(30, Math.min(260, meter === '6/8' ? qb / 1.5 : qb)));
  const unit = mt.beat === 6 ? 2 : 4; let pickup = R.pickup > 0 ? Math.round(R.pickup / unit) * unit : 0; if (pickup >= mt.len) pickup = 0;
  const s16 = 60 / bpm / mt.beat, o = 0.5;
  const voices = streams.map(S => {
    const line = importLine(S, warn), med = line.length ? line.map(n => n.midi).sort((a, b) => a - b)[line.length >> 1] : 60;
    return { p: importPart(S.name, med), s: 0, d: 0, w: 0, l: importLyrics(line), n: line.map(n => [+(o + n.s * s16 + 0.002).toFixed(4), +(o + n.e * s16 - 0.002).toFixed(4), n.midi, 3]) };
  }).filter(v => v.n.length);
  let key = R.fifths == null ? 'auto' : R.fifths; if (key !== 'auto') { if (key > 5) key -= 12; if (key < -6) key += 12; }
  return { v: 2, title: (R.title || 'Partitura').slice(0, 120), bpm, meter, pickup, anchor: { downbeat: o + pickup * s16, fixed: true }, key, clef: 'auto', auto: false, fmt: voices.length > 1 ? '4' : st.fmt, grid: 1, cur: 0, voices };
}
/* Si hay más de 5 líneas, se eligen cuáles abrir */
function pickStreams(ss) {
  return new Promise(ok => {
    if (typeof openSheet !== 'function') { ok(ss.slice(0, MAXV)); return; }
    openSheet('<h2>¿Qué voces abro?</h2><p class="muted">El archivo trae ' + ss.length + ' partes o voces y la app tiene sitio para ' + MAXV + '. Elige cuáles.</p>' +
      '<div class="pt-isel">' + ss.map((S, i) => '<label class="pt-chk"><input type="checkbox" data-i="' + i + '"' + (i < MAXV ? ' checked' : '') + '><span><b>' + escH(S.name) + '</b> <span class="muted">· ' + S.notes.length + ' notas</span></span></label>').join('') + '</div>' +
      '<p class="muted" id="pt-iselh"></p><div class="rowx"><button class="btn" type="button" id="pt-iselgo">Abrir</button><button class="btn ghost" type="button" id="pt-iselno">Cancelar</button></div>', box => {
      const cbs = qq('[data-i]', box), go = q('#pt-iselgo', box), upd = () => { const n = cbs.filter(c => c.checked).length; go.disabled = !n || n > MAXV; q('#pt-iselh', box).textContent = n > MAXV ? 'Como mucho ' + MAXV + '.' : n + ' elegidas.'; };
      cbs.forEach(c => c.onchange = upd); upd();
      go.onclick = () => { const sel = cbs.filter(c => c.checked).map(c => ss[+c.dataset.i]); closeSheet(); ok(sel); };
      q('#pt-iselno', box).onclick = () => { closeSheet(); ok(null); };
    });
  });
}
async function importScore(file) {
  if (!file) return;
  stopPlay(); status('Leyendo «' + file.name + '»…');
  try {
    const buf = await file.arrayBuffer(), u = new Uint8Array(buf);
    const R = u[0] === 0x4d && u[1] === 0x54 && u[2] === 0x68 && u[3] === 0x64 ? parseMIDI(buf) : u[0] === 0x50 && u[1] === 0x4b ? parseMusicXML(await unzipMxl(buf)) : parseMusicXML(decodeText(u));
    if (!R.title) R.title = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
    let ss = R.streams.filter(S => S.notes.length);
    if (!ss.length) { status('Ese archivo no tiene notas que pueda leer.'); return; }
    if (ss.length > MAXV) { status(''); ss = await pickStreams(ss); if (!ss || !ss.length) return; }
    const warn = {}, d = importDoc(R, ss, warn);
    if (!applyDoc(d)) { status('No he podido leer las notas de ese archivo.'); return; }
    st.lid = null; st.sid = null; st.mine = false; st.auto = false;
    afterOpen(); saveNow();
    const tips = [];
    if (warn.meter) tips.push('El compás ' + warn.meter.split(' → ')[0] + ' no está en la app: va en ' + warn.meter.split(' → ')[1] + '.');
    if (warn.chords) tips.push('Donde sonaban varias notas a la vez, me he quedado con la de arriba.');
    if (warn.round || R.tuplets) tips.push('Los tresillos y las notas muy cortas se han redondeado a semicorcheas.');
    say('«' + st.title + '» abierta' + (st.voices.length > 1 ? ' con ' + st.voices.length + ' voces' : '') + '.' + (tips.length ? ' ' + tips.join(' ') : ''));
  } catch (e) { status('No he podido leer ese archivo. Sirven MusicXML (.musicxml, .xml o .mxl, por ejemplo de MuseScore) y MIDI (.mid).'); }
}
async function analyzeAudio(x) {
  let pk = 0; for (let i = 0; i < x.length; i++) { const a = Math.abs(x[i]); if (a > pk) pk = a; }
  if (pk > 0.001) { const g = 0.9 / pk; for (let i = 0; i < x.length; i++) x[i] *= g; }
  status('Buscando las notas…', 0);
  const r = await E.analyze(x, SR, f => status('Buscando las notas…', f));
  r.notes.forEach(n => { n.id = st.nextId++; });
  return r;
}
/* Nueva partitura: la grabación pasa a ser la primera (y única) voz */
async function runAnalysis(x, info) {
  const r = await analyzeAudio(x);
  stopPlay();
  st.voices.forEach(v => { if (v.audioURL) URL.revokeObjectURL(v.audioURL); });
  const v = newVoice('S');
  Object.assign(v, { notes: r.notes, track: r.track, duration: r.duration, audioURL: URL.createObjectURL(E.wav(x, SR)), src: info.demo ? 'demo' : info.src === 'file' ? 'file' : 'rec' });
  if (st.svT) saveNow();
  st.voices = [v]; st.cur = 0; st.pmute = {};
  Object.assign(st, { sel: null, undo: [], pickup: 0, demo: !!info.demo, lid: null, sid: null, mine: false, lock: false, lockBy: null, chords: [] });
  if (info.anchor) {
    st.anchor = info.anchor; if (info.bpm) st.bpm = info.bpm;
    if (info.anchor.downbeat != null && st.notes.length) {
      const mt = E.METERS[st.meter], s16 = 60 / st.bpm / mt.beat, unit = mt.beat === 6 ? 2 : 4, early = info.anchor.downbeat - st.notes[0].start;
      if (early > s16 * unit * 0.5) st.pickup = Math.min(mt.len - unit, Math.round(early / s16 / unit) * unit);
    }
  } else { const t = E.estimateTempo(st.notes, st.meter === '6/8'); st.bpm = t.bpm; st.anchor = { phase: t.phase }; }
  st.auto = !info.anchor;
  if (info.title != null) { st.title = info.title; q('#pt-title').value = info.title; }
  q('#pt-sample').hidden = !info.demo;
  status(r.notes.length ? '' : 'No he encontrado notas claras. Prueba a grabar más cerca, con menos ruido o con una sola voz o instrumento.');
  paintVoices(); paintAudio(); sync(); render(); paintShare();
}
/* Corrección fina del retraso: los auriculares (sobre todo bluetooth) tardan en sonar y el navegador no siempre lo sabe.
   Se prueba a mover la voz unas centésimas para que sus notas caigan en las corcheas y coincidan con las otras voces;
   solo se aplica si mejora claramente. */
function alignShift(notes, others, origin) {
  if (notes.length < 4) return 0;
  const mt = E.METERS[st.meter], s16 = 60 / st.bpm / mt.beat, unit = 2 * s16, L = Math.min(0.25, s16 * mt.beat * 0.45);
  const oth = others.slice().sort((a, b) => a - b), on = notes.map(n => n.start);
  const near = t => { let lo = 0, hi = oth.length - 1, best = Infinity; while (lo <= hi) { const m = (lo + hi) >> 1; best = Math.min(best, Math.abs(oth[m] - t)); if (oth[m] < t) lo = m + 1; else hi = m - 1; } return best; };
  const cost = d => { let c = 0; for (const t of on) { const x = (t + d - origin) / unit, e = Math.abs(x - Math.round(x)) * unit; c += Math.min(e, unit / 2) / (unit / 2) - (oth.length && near(t + d) < 0.05 ? 0.5 : 0); } return c / on.length + Math.abs(d) / L * 0.05; };
  let best = 0, bc = cost(0);
  for (let d = -L; d <= L + 1e-9; d += 0.005) { const c = cost(d); if (c < bc) { bc = c; best = d; } }
  return cost(0) - bc > 0.15 ? best : 0;
}
/* Otra voz grabada encima: se coloca en el tiempo de la partitura (mismo primer compás) */
async function addVoiceFromRec(x, p) {
  const r = await analyzeAudio(x);
  let shift = p.D - p.downRec;
  const others = [].concat(...st.voices.filter((v, k) => k !== p.target).map(v => v.notes.filter(n => !n.deleted).map(n => n.start)));
  shift += alignShift(r.notes.map(n => ({ start: n.start + shift })).filter(n => n.start > p.origin - 0.1), others, p.origin);
  r.notes.forEach(n => { n.start += shift; n.end += shift; });
  const notes = r.notes.filter(n => n.end > p.origin + 0.06);
  if (!notes.length) { status('No he encontrado notas claras en esta voz. Prueba otra vez, más cerca del micrófono y con auriculares.'); return; }
  if (r.track) r.track.t0 += shift;
  const v = p.target >= 0 && st.voices[p.target] ? st.voices[p.target] : newVoice(p.part);
  if (v.audioURL) URL.revokeObjectURL(v.audioURL);
  Object.assign(v, { part: p.part, notes, track: r.track, duration: r.duration, shift, audioURL: URL.createObjectURL(E.wav(x, SR)), src: 'rec' });
  if (st.voices.indexOf(v) < 0) st.voices.push(v);
  st.cur = st.voices.indexOf(v); st.sel = null; st.undo = []; st.demo = false;
  q('#pt-sample').hidden = true;
  status(''); paintVoices(); paintAudio(); sync(); render();
  say((p.target >= 0 ? 'Voz grabada de nuevo: ' : 'Voz añadida: ') + vLabel(st.cur));
}
function paintAudio() {
  const v = st.voices[st.cur], au = q('#pt-orig'), lb = q('#pt-origl'); if (!au) return;
  const has = !!(v && v.audioURL);
  au.hidden = lb.hidden = !has; const row = q('#pt-playrow'); if (row) row.hidden = !has;
  if (has) { if (au.getAttribute('src') !== v.audioURL) au.src = v.audioURL; lb.textContent = v.src === 'demo' ? 'Audio del ejemplo:' : v.src === 'file' ? 'Tu archivo:' : isMulti() ? 'Grabación de ' + vLabel(st.cur).toLowerCase() + ':' : 'Tu grabación:'; }
  else { au.removeAttribute('src'); }
  const tb = q('#pt-tapb'); if (tb) tb.disabled = !has;
}

/* ---------- partitura ---------- */
const opts = () => ({ bpm: st.bpm, meter: st.meter, grid: st.grid, fill: st.fill === 'auto' ? 'auto' : +st.fill, trim: st.trim && !wst.on, pickup: st.pickup, anchor: st.anchor, transpose: st.transpose, key: st.key, clef: st.clef, title: st.title, minEnd: Math.max(0, ...st.voices.map(v => v.wpos || 0)), chords: st.chords || [], chordK: chordVoice() });
function render() {
  const multi = isMulti() || (wst.on && st.voices.length > 1), sc = E.buildMulti(st.voices.map(v => v.notes), opts());
  /* Con varias voces la rejilla queda fija en el primer compás, para que todas sigan alineadas */
  if (multi && !st.anchor.fixed && sc.events.length) st.anchor = { downbeat: sc.origin + sc.pickup * sc.s16, fixed: true };
  const el = q('#pt-score'), w = el.clientWidth; st.w = w;
  let lay = multi ? { per: w < 520 ? 2 : w < 900 ? 3 : 5, fmt: st.fmt, parts: partsLay(), keep: wst.on ? st.cur : -1 } : null;
  chordTexts(sc);
  const lyr = lyrAll(sc); let built = E.toABC(sc, lay, lyr);
  Object.assign(st, { sc, abc: built.abc, map: built.map, lay, lyr, tab: null }); st.byChar = new Map();
  const tv = tabView() && sc.events.length > 0; el.classList.toggle('pt-tab', tv);
  if (!sc.events.length && !wst.on) el.innerHTML = '<p class="pt-empty">Aquí aparecerá la partitura.</p>';
  else if (!window.ABCJS) el.innerHTML = '<p class="pt-empty">No se ha podido cargar el dibujo de partituras. Revisa la conexión y vuelve a esta pestaña.</p>';
  else if (w > 0) {
    const ro = { responsive: 'resize', add_classes: true, clickListener: onNoteClick, selectionColor: ORANGE, staffwidth: Math.max(260, Math.min(w, w >= 900 ? 1180 : 740) - 12), paddingtop: 4, paddingbottom: 4, paddingleft: 2, paddingright: 2 };
    if (!multi && !tv) ro.wrap = { minSpacing: 1.5, maxSpacing: 2.7, preferredMeasuresPerLine: w < 520 ? 2 : w < 900 ? 4 : 6 };
    let tune = tv ? renderTab(el, sc, ro, w) : ABCJS.renderAbc(el, built.abc, ro)[0];
    /* Si una línea no cabe (nombres de las voces, letra o notas muy seguidas), menos compases por línea */
    for (let t = 0; multi && !tv && t < 4 && lay.per > (w < 520 ? 1 : 2) && svgOver(el) > 1.1; t++) {
      lay = Object.assign({}, lay, { per: lay.per - 1 }); built = E.toABC(sc, lay, lyr);
      Object.assign(st, { abc: built.abc, map: built.map, lay }); tune = ABCJS.renderAbc(el, built.abc, ro)[0];
    }
    fitSvg(el);
    try { tune.lines.forEach(l => (l.staff || []).forEach(s => (s.voices || []).forEach(v => v.forEach(it => { if (it.el_type === 'note' && it.abselem) st.byChar.set(it.startChar, { end: it.endChar, els: it.abselem.elemset || [] }); })))); } catch (e) {}
    st.elemToId = new Map(); st.map.forEach(m => { for (const [k, v] of st.byChar) if (k < m.end && v.end > m.start) v.els.forEach(x => { if (x) st.elemToId.set(x, m.id); }); });
    st.tl = timeline(tune, sc, tv && st.tab ? { groups: [[st.tab.k]] } : lay);
  }
  const nv = st.voices.filter(v => v.notes.some(n => !n.deleted)).length;
  q('#pt-meta').textContent = sc.events.length ? E.esName(sc.key.name) + ' ' + (sc.key.minor ? 'menor' : 'mayor') + ' · ' + st.meter + ' · tempo ' + Math.round(st.bpm) + ' · ' + (nv > 1 ? nv + ' voces · ' : '') + sc.events.length + ' notas' : '';
  markSel(); drawRoll(); q('#pt-undo').disabled = !st.undo.length;
  const cw = q('#pt-clefw'); if (cw) cw.hidden = multi;
  paintVoices(); paintLyr(); paintRO(); saveDoc(); paintCur(); paintPracRes();
  const ct = q('#pt-chd'); if (ct) ct.hidden = !(sc.chords && sc.chords.length);
  if (st.chm) paintCbar();
  paintView();
}
/* Cuánto se sale el dibujo por la derecha (1 = cabe justo) */
function svgOver(el) {
  let r = 1; qq('svg', el).forEach(svg => { try { const vb = svg.viewBox.baseVal, b = svg.getBBox(); if (vb && vb.width) r = Math.max(r, (b.x + b.width) / (vb.x + vb.width)); } catch (e) {} }); return r;
}
/* Que no se corte nada por la derecha (se perdía la barra final): si el dibujo se pasa, se amplía la vista y se ve un poco más pequeño */
function fitSvg(el) {
  qq('svg', el).forEach(svg => {
    try {
      const vb = svg.viewBox.baseVal; if (!vb || !vb.width) return;
      /* También por la izquierda: en la tablatura, el número de la primera nota puede salirse un poco */
      const b = svg.getBBox(), R = Math.max(vb.x + vb.width, b.x + b.width + 3), L = Math.min(vb.x, b.x - 2); if (R <= vb.x + vb.width + 0.5 && L >= vb.x - 0.5) return;
      const nw = R - L; svg.setAttribute('viewBox', L + ' ' + vb.y + ' ' + nw + ' ' + vb.height);
      const par = svg.parentNode; if (par && par.style && par.style.paddingBottom) par.style.paddingBottom = (vb.height / nw * 100) + '%';
    } catch (e) {}
  });
}
/* ---------- Tablatura: bandurria / laúd o guitarra, sola o debajo del pentagrama ----------
   Se dibuja con abcjs en un pentagrama de 6 líneas (una por cuerda, la 1.ª arriba) y plicas hacia abajo; luego cada cabeza de nota
   se cambia por el número del traste (con círculo si es blanca o redonda, como en las partituras de bandurria). */
const tabView = () => st.view !== 'std' && !wst.on && !st.chm && !pr.on && !lyrOn;
function tabVoice(sc) { const v = sc.voices || []; return v[st.cur] && v[st.cur].events.length ? st.cur : Math.max(0, v.findIndex(x => x.events.length)); }
const tabPer = (w, sc, base) => Math.max(1, Math.round((base != null ? base : w < 520 ? 2 : w < 900 ? 3 : 5) * 16 / sc.mt.len * (st.view === 'both' ? 0.75 : 0.85)));
function tabOpts(sc, per) {
  const k = tabVoice(sc), m = isMulti();
  return { k, o: { inst: st.tinst, mode: st.view, per, trem: st.ttrem && st.tinst === 'band', multi: m, part: st.voices[k] && st.voices[k].part, name: m && st.view === 'both' ? vLabel(k) : '', acc: tabAcc(sc), chs: tabChs(sc) } };
}
/* Acordes en la tablatura: para cada acorde, la posición del generador de acordes de la app (la misma que sale en «Acordes»)
   y las cuerdas que se tocan en arpegio, de la grave a la aguda: las de la posición si son 4 o menos (La mayor en bandurria
   = 3-2-0-0 de la 4.ª a la 1.ª); si son más (guitarra), el bajo y las 3 de arriba. */
const accCache = new Map();
function accSeq(pc, qv) {
  const key = st.tinst + '|' + pc + '|' + qv; if (accCache.has(key)) return accCache.get(key);
  let seq = [];
  try {
    const C = buildChord(pc, qv || 'M', 0), V = chVoicings(C, st.tinst === 'gtr' ? 'g' : 'b'), w = V && V.list && V.list[V.best];
    if (w) {
      const on = []; for (let i = w.a; i <= w.b; i++) if (w.fr[i] >= 0) on.push(i);
      /* Si la posición tiene más de 4 cuerdas, el bajo (la nota del acorde que da nombre) y las 3 más agudas */
      const ss = on.length <= 4 ? on : [on[0], ...on.slice(-3)];
      seq = ss.filter(i => i != null).map(i => ({ i, f: w.fr[i] }));
    }
  } catch (e) { seq = []; }
  accCache.set(key, seq); return seq;
}
/* Notas de cada acorde (fundamental, 3.ª, 5.ª…), para las notas marcadas con «Acorde aquí» */
function tabChs(sc) {
  return (sc.chords || []).map(c => { const r = (((c.r + st.transpose) % 12) + 12) % 12; return { pos: c.pos, root: r, pcs: (QIV[c.q] || QIV['']).map(iv => (r + iv) % 12) }; }).sort((a, b) => a.pos - b.pos);
}
function tabAcc(sc) {
  if (st.tacc === 'off' || !sc.chords || !sc.chords.length || typeof chVoicings !== 'function' || typeof buildChord !== 'function') return null;
  const ch = sc.chords.map(c => ({ pos: c.pos, seq: accSeq((((c.r + st.transpose) % 12) + 12) % 12, c.q) })).sort((a, b) => a.pos - b.pos);
  return ch.some(c => c.seq.length) ? { ch, mode: st.tacc } : null;
}
/* Color del papel, para tapar las líneas detrás de cada número */
function paperBg(el) {
  for (let n = el; n && n.nodeType === 1; n = n.parentNode) { const c = getComputedStyle(n).backgroundColor; if (c && c !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(c)) return c; }
  return '#fff';
}
function renderTab(el, sc, ro, w) {
  const { k, o } = tabOpts(sc, tabPer(w, sc));
  let tb = E.toTab(sc, k, o), tune = ABCJS.renderAbc(el, tb.abc, ro)[0];
  for (let t = 0; t < 4 && o.per > 1 && svgOver(el) > 1.1; t++) { o.per--; tb = E.toTab(sc, k, o); tune = ABCJS.renderAbc(el, tb.abc, ro)[0]; }
  tb.k = k; st.tab = tb; st.map = tb.map;
  tabPost(tune, tb, paperBg(el), el);
  return tune;
}
function tabPost(tune, tb, bg, box) {
  const NS = 'http://www.w3.org/2000/svg', mk = (n, a) => { const e = document.createElementNS(NS, n); for (const x in a) e.setAttribute(x, a[x]); return e; };
  const frAt = (c, z) => { let b = null, bo = 0; tb.frets.forEach(e => { const o = Math.min(z, e.end) - Math.max(c, e.start); if (o > bo) { bo = o; b = e; } }); return b; };
  try {
    (tune.lines || []).forEach(l => [tb.ts, tb.as].forEach(si => { const sf = si != null && l.staff && l.staff[si]; if (!sf) return; (sf.voices || []).forEach(v => v.forEach(it => {
      if (it.el_type !== 'note' || it.rest || !it.abselem || it.startChar == null) return;
      const fr = frAt(it.startChar, it.endChar > it.startChar ? it.endChar : it.startChar + 1); if (!fr) return;
      /* Acordes: cada cabeza es una cuerda; de abajo (grave) arriba van en el orden de las cuerdas */
      const hs = (it.abselem.heads || []).filter(h => h.graphelem && h.graphelem.getBBox), cyOf = h => { try { const b = h.graphelem.getBBox(); return b.y + b.height / 2; } catch (e) { return 0; } };
      const txt = new Map(); if (fr.multi && hs.length === fr.multi.length) hs.slice().sort((a, b) => cyOf(b) - cyOf(a)).forEach((h, j) => txt.set(h, String(fr.multi[j].f)));
      hs.forEach(h => {
        const ft = txt.get(h) || fr.t;
        const hd = h.graphelem; if (!hd || !hd.getBBox || !hd.parentNode) return;
        const g = hd.parentNode, par = g.parentNode, b = hd.getBBox(), cy = b.y + b.height / 2, sm = g.querySelector('.abcjs-stem');
        let cx = b.x + b.width / 2;
        if (sm) { try { const sb = sm.getBBox(); if (sb.height > 4 && sb.y > cy - 2) cx = sb.x + sb.width / 2; } catch (e) {} }
        /* Acorde apilado: números más pequeños y sin círculo, para que no se monten (las cuerdas están muy juntas) */
        const stk = hs.length > 1, two = ft.length > 1, hw = stk ? (two ? 5 : 2.9) : two ? 6.4 : 3.8, fs = stk ? 8.6 : 11;
        par.insertBefore(mk('rect', { x: (cx - hw - 1).toFixed(2), y: (cy - (stk ? 4.3 : 5.6)).toFixed(2), width: (2 * hw + 2).toFixed(2), height: stk ? 8.6 : 11.2, fill: bg, stroke: 'none' }), g);
        if (fr.c && !stk) par.insertBefore(mk('ellipse', { cx: cx.toFixed(2), cy: cy.toFixed(2), rx: two ? 9 : 6.6, ry: 6.6, fill: bg, stroke: '#2b2a22', 'stroke-width': 1.1 }), g);
        const t = mk('text', { x: cx.toFixed(2), y: (cy + (stk ? 3.1 : 3.9)).toFixed(2), 'text-anchor': 'middle', 'font-size': fs, 'font-weight': 700, 'font-family': 'Arial, Helvetica, sans-serif', stroke: 'none' });
        t.textContent = ft; g.appendChild(t); hd.remove();
      });
    })); }));
    /* Con pentagrama y tablatura, la tablatura no lleva armadura; en la tablatura sola, los acordes suben por encima de la 1.ª cuerda */
    if (tb.ts && box) box.querySelectorAll('.abcjs-key-signature.abcjs-v1' + (tb.as ? ', .abcjs-key-signature.abcjs-v2' : '')).forEach(e => e.remove());
    if (!tb.ts && box) box.querySelectorAll('.abcjs-chord').forEach(e => e.setAttribute('transform', 'translate(0 -9)'));
  } catch (e) {}
}
/* Paneles que se abren y se cierran con un botón (Vista, Sonido) */
function panelOpen(bid, pid, want) {
  const b = q('#' + bid), p = q('#' + pid); if (!b || !p) return;
  const open = want == null ? p.hidden : want; p.hidden = !open; b.setAttribute('aria-expanded', String(open));
}
function paintView() {
  qq('#pt-view [data-vw]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.vw === st.view)));
  const vw = q('#pt-view'), vb = q('#pt-vwb'); if (!vw || !vb) return;
  const off = !st.sc || !st.sc.events.length || wst.on || st.chm || pr.on || lyrOn;
  vb.hidden = off; if (off) panelOpen('pt-vwb', 'pt-vpanel', false);
  q('#pt-vwl').textContent = st.view === 'tab' ? 'Tablatura' : st.view === 'both' ? 'Las dos' : 'Vista';
  q('#pt-tset').hidden = st.view === 'std';
  q('#pt-tinst').value = st.tinst; q('#pt-ttrem').setAttribute('aria-pressed', String(st.ttrem)); q('#pt-ttrem').hidden = st.tinst !== 'band';
  const hasCh = !!(st.sc && st.sc.chords && st.sc.chords.length); q('#pt-tacc').hidden = !hasCh; q('#pt-tacc').value = st.tacc;
  const inf = q('#pt-tinfo'), tb = st.tab; if (!inf) return;
  if (!tb || off) { inf.hidden = true; return; }
  const multi = isMulti();
  let t = (multi ? 'Tablatura de la voz «' + vLabel(tb.k) + '». ' : '') + 'Cada línea es una cuerda (arriba la 1.ª, ' + tb.T.top + ') y el número es el traste.';
  if (tb.sh) t += ' Va ' + (Math.abs(tb.sh) === 12 ? 'una octava' : 'dos octavas') + (tb.sh > 0 ? ' más aguda' : ' más grave') + ' que la voz, ' + (tb.sh > 0 ? 'en las cuerdas agudas, que es donde suena la melodía en la ' + (st.tinst === 'band' ? 'bandurria' : 'guitarra') : 'para tocarla en la zona cómoda del mástil') + '.';
  if (tb.folded) t += ' ' + (tb.folded > 1 ? tb.folded + ' notas no cabían y van' : 'Una nota no cabía y va') + ' en otra octava.';
  if (tb.as != null) t += st.tacc === 'blk' ? ' Debajo, los acordes: uno por pulso, con las cuerdas juntas.' : ' Debajo, los acordes en arpegio: un arpegio por pulso, de la cuerda grave a la aguda.';
  else if (!hasCh) t += ' Si pones acordes (botón «Acordes»), saldrán debajo en arpegio.';
  if (multi) t += ' Para otra voz, tócala arriba.';
  inf.textContent = t; inf.hidden = false;
}
/* Qué hay dibujado en cada voz, en orden: notas y silencios con su principio y fin (en semicorcheas) y su elemento.
   Sirve para saber dónde toca el dedo y para dibujar la raya de «aquí irá la próxima nota» */
function timeline(tune, sc, lay) {
  const out = st.voices.map(() => null), B = sc.bounds || [];
  try {
    const cnt = {};
    tune.lines.forEach((l, li) => (l.staff || []).forEach((sf, si) => (sf.voices || []).forEach((v, vi) => {
      const k = lay && lay.groups ? (lay.groups[si] || [])[vi] : si === 0 && vi === 0 ? st.cur : null;
      if (k == null || k >= out.length) return;
      const c = cnt[k] || (cnt[k] = { m: 0, t: B[0] || 0 }); if (!out[k]) out[k] = [];
      v.forEach(it => {
        if (it.el_type === 'bar') { c.m++; if (B[c.m] != null) c.t = B[c.m]; return; }
        if (it.el_type !== 'note') return;
        const mm = it.rest && it.rest.type === 'multimeasure', d = mm ? (B[c.m + 1] != null ? B[c.m + 1] : c.t + 16) - c.t : Math.round((it.duration || 0) * 16);
        const els = (it.abselem && it.abselem.elemset) || [];
        out[k].push({ s: c.t, e: c.t + d, rest: !!it.rest, full: mm, el: els[0] || null, line: li, m: c.m });
        c.t += d;
      });
    })));
    out.forEach((a, k) => { if (a && a.some((x, i) => i && x.s < a[i - 1].s)) out[k] = null; });
  } catch (e) { return null; }
  return out;
}
const tlOf = k => (st.tl && st.tl[k]) || null;
/* La raya que marca dónde irá la próxima nota (con el color de la voz) */
function paintCur() {
  const box = q('#pt-score'); if (!box) return;
  qq('.pt-wcur', box).forEach(e => e.remove());
  if (!(wst.on || st.chm) || !st.sc) return;
  const chm = !wst.on && st.chm, k = chm ? st.sc.chordK : st.cur, P = chm ? st.cpos : wst.ins && wst.ins.k === k ? wst.ins.pos : wPos(k), tl = tlOf(k);
  let x = null, ref = null;
  if (tl && tl.length) {
    const i = tl.findIndex(it => it.s <= P && P < it.e);
    if (i >= 0) {
      const it = tl[i], r = it.el && it.el.getBoundingClientRect(); if (!r) return;
      const pv = tl[i - 1], pr = pv && pv.line === it.line && pv.el ? pv.el.getBoundingClientRect() : null;
      if (P === it.s) x = it.full ? (pr ? pr.right + (r.left - pr.right) * 0.35 : r.left - 30) : r.left - 5;
      else { const nx = tl[i + 1], r2 = nx && nx.line === it.line && nx.el ? nx.el.getBoundingClientRect() : null; x = r.left + ((r2 ? r2.left : r.right + 14) - r.left) * (P - it.s) / (it.e - it.s) - 3; }
      ref = r;
    } else { const it = tl[tl.length - 1], r = it.el && it.el.getBoundingClientRect(); if (!r) return; x = r.right + 7; ref = r; }
  } else {
    const g = qq('#pt-score .abcjs-staff')[0]; if (!g) return; const r = g.getBoundingClientRect(); x = r.left + 74; ref = r;
  }
  /* El pentagrama de esa línea más cercano a la nota de referencia */
  const cy = (ref.top + ref.bottom) / 2; let sg = null, bd = Infinity;
  qq('#pt-score .abcjs-staff').forEach(g => { const r = g.getBoundingClientRect(), d = cy < r.top ? r.top - cy : cy > r.bottom ? cy - r.bottom : 0; if (d < bd) { bd = d; sg = r; } });
  if (!sg) return;
  const br = box.getBoundingClientRect(), d = document.createElement('div');
  d.className = 'pt-wcur' + (chm ? ' pt-ccur' : ''); d.style.setProperty('--vc', chm ? '#2b2a22' : PARTS[st.voices[k].part].color);
  d.style.cssText += ';left:' + (x - br.left + box.scrollLeft) + 'px;top:' + (sg.top - br.top + box.scrollTop - 12) + 'px;height:' + (sg.height + 24) + 'px';
  box.appendChild(d);
}
/* Llevar el punto de escritura de la voz k a t: si es detrás de la última nota, se sigue escribiendo «al final» desde ahí;
   si cae entre notas, se escribe ahí rellenando el silencio (y si no cabe, lo de detrás se corre) */
function setWritePos(k, t) {
  const ev = st.sc && st.sc.voices[k] ? st.sc.voices[k].events : [], lastEnd = ev.length ? Math.max(...ev.map(e => e.e)) : 0;
  t = Math.max(0, t);
  if (t >= lastEnd) { wst.ins = null; st.voices[k].wpos = t; st.sel = null; }
  else { wst.ins = insFor(k, t); wst.ins.ow = true; st.sel = null; }
}
/* Dónde ha tocado el dedo: si es un silencio de esa voz, la nota irá al principio de ese silencio dentro de ese compás */
function tapSpot(k, x, sr) {
  const tl = tlOf(k); if (!tl || !tl.length) return null;
  const sp = sr.height / 4, line = tl.filter(it => { if (!it.el) return false; const r = it.el.getBoundingClientRect(), cy = (r.top + r.bottom) / 2; return cy > sr.top - 5 * sp && cy < sr.bottom + 5 * sp; });
  if (!line.length) return null;
  const xs = line.map(it => it.el.getBoundingClientRect());
  let j = -1; xs.forEach((r, i) => { if (r.left - 8 <= x) j = i; });
  if (j < 0) j = 0;
  const it = line[j];
  if (j === line.length - 1 && x > xs[j].right + 24 && it === tl[tl.length - 1] && !it.rest) return null;
  if (!it.rest) return null;
  let i = tl.indexOf(it), g0 = it.s; while (i > 0 && tl[i - 1].rest) { i--; g0 = tl[i].s; }
  const B = st.sc.bounds || [];
  return Math.max(g0, B[it.m] != null ? B[it.m] : it.s);
}
/* Flechas ← →: mover la raya sin escribir (un paso de la figura elegida) */
function wMove(dir) {
  const k = st.cur, ev = st.sc && st.sc.voices[k] ? st.sc.voices[k].events : [];
  const P = wst.ins && wst.ins.k === k ? wst.ins.pos : wPos(k), d = wst.fig * (wst.dot && wst.fig > 1 ? 1.5 : 1);
  let t = Math.max(0, P + dir * d);
  const over = ev.find(e => e.s < t && e.e > t); if (over) t = dir > 0 ? over.e : over.s;
  if (dir < 0 && t === P) { const pv = ev.find(e => e.e === P && e.s < P); if (pv) t = pv.s; }
  if (t === P) return;
  setWritePos(k, t); render(); paintWbar();
}
/* «Escribir aquí» desde un compás seleccionado: empieza en su primer silencio */
function writeHere() {
  const m = st.msel; if (!m || !st.sc) return;
  const k = m.k, B = st.sc.bounds, a = B[m.a], z = B[m.a + 1] != null ? B[m.a + 1] : a + 16, ev = st.sc.voices[k].events;
  let t = a, spot = null;
  while (t < z) { const o = ev.find(e => e.s <= t && e.e > t); if (!o) { spot = t; break; } t = o.e; }
  st.msel = null; st.sel = null;
  startWriting(k);
  setWritePos(k, spot != null ? spot : a); render(); paintWbar();
  if (spot == null) say('Ese compás no tiene silencios: lo que escribas pisará sus notas.');
}
const elemsFor = id => { const out = []; st.map.forEach(m => { if (m.id !== id) return; for (const [k, v] of st.byChar) if (k < m.end && v.end > m.start) out.push(...v.els); }); return out; };
function markSel() {
  qq('#pt-score .hl').forEach(e => e.classList.remove('hl'));
  if (st.sel != null) elemsFor(st.sel).forEach(e => e.classList && e.classList.add('hl'));
  const n = st.notes.find(n => n.id === st.sel && !n.deleted);
  if (n) st.msel = null;
  qq('[data-pted]').forEach(b => { b.disabled = !n; });
  q('#pt-nrow').hidden = !n; paintMsel();
  const rb = q('[data-pted="rest"]'); if (rb) rb.hidden = !(n && n.hand);
  const cb = q('[data-pted="chd"]'); if (cb) cb.textContent = n && n.fx & 32 ? 'Quitar acorde' : 'Acorde aquí';
  const tb = q('[data-pted="tie"]'); if (tb) { const off = n && n.fx & 8; tb.textContent = off ? 'Quitar ligadura' : '⌒ Ligar'; tb.title = off ? 'Quitar la ligadura que empieza en esta nota' : 'Ligar con la nota siguiente'; }
  const sy = n ? sylOfSel() : null, sw = q('#pt-esylw'), si = q('#pt-esyl');
  if (sw) { sw.hidden = !sy || sy.k === 'none'; if (sy && sy.k !== 'none' && document.activeElement !== si) { si.value = sy.k === 'syl' ? sy.t : sy.k === 'ext' ? '_' : '*'; si.disabled = sy.k !== 'syl'; si.title = sy.k === 'syl' ? '' : 'Esta nota alarga la sílaba anterior (o no lleva sílaba): cámbialo en «Letra».'; } }
  const ev = n ? evOf(st.cur, n.id) : null, dur = ev ? ev.e - ev.s : 0;
  q('#pt-efig').hidden = !ev;
  if (ev) {
    const dotted = [3, 6, 12, 24].includes(dur), base = dotted ? dur / 1.5 : dur;
    qq('[data-efig]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.efig === base)));
    const db = q('#pt-edot'); db.setAttribute('aria-pressed', String(dotted)); db.disabled = !dotted && !(dur >= 2 && Number.isInteger(dur * 1.5) && [2, 4, 8, 16].includes(dur));
  }
  const wg = q('#pt-wgo'); if (wg) { wg.lastChild.textContent = n ? 'Insertar' : 'Escribir'; wg.title = n ? 'Escribir antes de esta nota' : 'Escribir notas'; }
  if (!n && st.msel) { q('#pt-elab').textContent = mselText(); return; }
  q('#pt-elab').textContent = n ? 'Nota seleccionada' + (isMulti() ? ' (' + vLabel(st.cur).toLowerCase() + ')' : '') + ': ' + nm(n.midi + st.transpose) + (ev ? ', ' + figName(dur) : '') + '. Cambia su figura, arrástrala arriba o abajo o usa los botones; las notas de después se mueven solas.' : 'Toca una nota o un compás para editarlo.';
}
const evOf = (k, id) => { const v = st.sc && st.sc.voices && st.sc.voices[k]; return v ? v.events.find(e => e.id === id) : null; };
function figName(d) {
  const N = { 16: 'redonda', 8: 'blanca', 4: 'negra', 2: 'corchea', 1: 'semicorchea' };
  if (N[d]) return N[d];
  if ([3, 6, 12, 24].includes(d) && N[d / 1.5]) return N[d / 1.5] + ' con puntillo';
  /* Más larga que una redonda con puntillo: se dice como figuras ligadas */
  const parts = []; let r = d;
  [[16, 'redonda'], [12, 'blanca con puntillo'], [8, 'blanca'], [6, 'negra con puntillo'], [4, 'negra'], [3, 'corchea con puntillo'], [2, 'corchea'], [1, 'semicorchea']].forEach(([v, t]) => { while (r >= v) { parts.push(t); r -= v; } });
  const w = parts.filter(t => t === 'redonda').length;
  if (w > 1 && parts.length === w) return (w === 2 ? 'dos' : w === 3 ? 'tres' : w === 4 ? 'cuatro' : w) + ' redondas ligadas';
  return parts.join(' + ') + ' (ligadas)';
}
/* Cambiar la duración de una nota: las notas que vienen después en esa voz se corren lo mismo (no hace falta borrarlas) */
function setDur(n, newDur) {
  const k = st.cur, v = st.voices[k], ev = evOf(k, n.id); if (!ev) return false;
  newDur = Math.max(1, Math.round(newDur)); const old = ev.e - ev.s; if (newDur === old) return false;
  lockGrid();
  const s16 = s16Now(), o = gridOrigin(), delta = newDur - old;
  const after = new Set(st.sc.voices[k].events.filter(x => x.id !== n.id && x.s >= ev.e).map(x => x.id));
  v.notes.forEach(x => { if (after.has(x.id)) { x.start += delta * s16; x.end += delta * s16; } });
  n.start = o + ev.s * s16 + 0.002; n.end = o + (ev.s + newDur) * s16 - 0.002; n.exact = true;
  if (v.wpos && v.wpos >= ev.e) v.wpos = Math.max(0, v.wpos + delta);
  if (st.grid === 2 && (newDur % 2 || ev.s % 2)) { st.grid = 1; savePrefs(); sync(); }
  return true;
}
/* Borrar una nota escrita a mano: las siguientes se juntan para no dejar hueco */
function rippleDelete(n) {
  const k = st.cur, v = st.voices[k], ev = evOf(k, n.id);
  if (ev) {
    lockGrid();
    const s16 = s16Now(), dur = ev.e - ev.s;
    const after = new Set(st.sc.voices[k].events.filter(x => x.id !== n.id && x.s >= ev.e).map(x => x.id));
    v.notes.forEach(x => { if (after.has(x.id)) { x.start -= dur * s16; x.end -= dur * s16; } });
    if (v.wpos && v.wpos >= ev.e) v.wpos = Math.max(0, v.wpos - dur);
  }
  n.deleted = true; st.sel = null;
}
function setCur(k) { if (k < 0 || k >= st.voices.length || k === st.cur) return; st.cur = k; paintVoices(); paintAudio(); if (lp.on && st.lHi) loopRemix(); if (wst.on) { if (wst.ins) { const ow = wst.ins.ow; wst.ins = insFor(k, wst.ins.start); wst.ins.ow = ow; st.sel = ow ? null : wst.ins.id; } else st.sel = null; render(); paintWbar(); } if (lyrOn) { q('#pt-lyr').value = st.voices[k].lyr || ''; paintLyr(); } if (tabView() && st.tab && st.tab.k !== k) render(); }
/* Qué nota es el elemento tocado: la de la partitura que más se solapa con su texto (abcjs a veces incluye el espacio de delante) */
function idOfEl(el) {
  if (!el || el.startChar == null) return null;
  const c = el.startChar, z = el.endChar > c ? el.endChar : c + 1; let best = null, bo = 0;
  st.map.forEach(e => { const o = Math.min(z, e.end) - Math.max(c, e.start); if (o > bo) { bo = o; best = e; } });
  return best ? best.id : null;
}
const noteById = id => [].concat(...st.voices.map(v => v.notes)).find(x => x.id === id);
function onNoteClick(el) {
  if (pr.on) { if (!pr.run) { const id = idOfEl(el); if (id != null && !pracInfo(id)) { const n = noteById(id); if (n) beep(n.midi, 0.4); } } return; }
  if (wst.on || st.chm || Date.now() - (st.mJust || 0) < 400) return;
  if (isRO()) { const n = noteById(idOfEl(el)); if (n) beep(n.midi, 0.4); return; } const c = el && el.startChar, z = el && el.endChar > c ? el.endChar : c + 1, m = c == null ? null : st.map.find(e => c < e.end && z > e.start); if (m) setCur(voiceOf(m.id)); st.sel = m ? m.id : null; markSel(); drawRoll(); }
const unitSec = () => 60 / st.bpm / E.METERS[st.meter].beat * st.grid;
const ED = {
  up: n => { n.midi += 1; }, down: n => { n.midi -= 1; },
  chd: n => {
    if (n.fx & 32) { n.fx &= ~32; say('Esta nota vuelve a ser una nota suelta.'); return; }
    const ev = evOf(st.cur, n.id), chs = st.sc && st.sc.chords || [];
    if (!ev || !chs.some(c => c.pos <= ev.s)) { say('Primero pon el acorde de ese momento con el botón «Acordes».'); return false; }
    n.fx = (n.fx || 0) | 32; say(st.view === 'std' ? 'Hecho: en la tablatura (Vista → Tablatura) esta nota sale como acorde.' : 'Hecho: en la tablatura esta nota sale como acorde.');
  },
  longer: n => { const ev = evOf(st.cur, n.id); return ev ? setDur(n, ev.e - ev.s + st.grid) : false; },
  shorter: n => { const ev = evOf(st.cur, n.id); return ev && ev.e - ev.s > st.grid ? setDur(n, ev.e - ev.s - st.grid) : false; },
  rest: n => { n.deleted = true; st.sel = null; },
  del: n => { if (n.hand) rippleDelete(n); else { n.deleted = true; st.sel = null; } },
  tie: n => tieNext(n)
};
/* Ligar la nota elegida con la siguiente de su voz. Si es la misma nota, las dos pasan a ser una sola (ligadura de unión: la app
   la escribe con su figura o con la ligadura que haga falta). Si es otra nota, ligadura de expresión; tocando la última y otra vez
   «Ligar», abarca una nota más. En una nota donde empieza una ligadura, el botón la quita. */
function tieNext(n) {
  const evs = st.sc && st.sc.voices[st.cur] ? st.sc.voices[st.cur].events : [], i = evs.findIndex(e => e.id === n.id);
  const noteOf = e => e && st.notes.find(x => x.id === e.id && !x.deleted);
  if (n.fx & 8) {
    const m = evs.slice(i + 1).map(noteOf).find(x => x && x.fx & 16);
    n.fx &= ~8; if (m) m.fx &= ~16; say('Ligadura quitada.'); return;
  }
  const e = evs[i], nx = evs[i + 1], m = noteOf(nx);
  if (!e || !m) { say('No hay ninguna nota detrás para ligarla.'); return false; }
  if (nx.s > e.e) { say('Entre las dos notas hay un silencio: así no se pueden ligar.'); return false; }
  if (Math.round(m.midi) === Math.round(n.midi)) {
    const gone = lyrDrop(st.cur, i + 1);
    n.end = m.end; n.exact = n.exact || m.exact; n.fx = (n.fx || 0) | ((m.fx || 0) & 60); m.deleted = true;
    say('Notas ligadas: ahora suenan como una sola.' + (gone ? ' La sílaba «' + gone + '» de la segunda se ha quitado.' : ''));
    return;
  }
  if (n.fx & 16) { n.fx &= ~16; m.fx = (m.fx || 0) | 16; say('La ligadura llega ahora hasta la nota siguiente.'); return; }
  n.fx = (n.fx || 0) | 8; m.fx = (m.fx || 0) | 16;
  say('Ligadura puesta. Para que abarque más notas, toca la última y pulsa otra vez «Ligar».');
}
/* Quita de la letra de la voz k la sílaba (o «_», «*») que tocaba a la nota número idx */
function lyrDrop(k, idx) {
  const v = st.voices[k]; if (!v || !v.lyr) return '';
  const t = lyrTokens(v.lyr)[idx]; if (!t) return '';
  v.lyr = (v.lyr.slice(0, t.a) + v.lyr.slice(t.b)).replace(/-{2,}/g, '-').replace(/(^|\s)-+/g, '$1').replace(/-+(?=\s|$)/g, '').replace(/[ \t]{2,}/g, ' ');
  return t.k === 'syl' ? t.t : '';
}
function edit(k) {
  const n = st.notes.find(n => n.id === st.sel && !n.deleted); if (!n) return;
  pushUndo(); if (ED[k](n) === false) { st.undo.pop(); return; }
  render();
}
function editFig(d) {
  const n = st.notes.find(n => n.id === st.sel && !n.deleted); if (!n) return;
  const ev = evOf(st.cur, n.id); if (!ev) return;
  const dur = ev.e - ev.s, dotted = [3, 6, 12, 24].includes(dur);
  const nd = d === 'dot' ? (dotted ? dur / 1.5 : dur * 1.5) : d;
  if (!Number.isInteger(nd)) return;
  pushUndo(); if (!setDur(n, nd)) { st.undo.pop(); return; }
  render(); beep(n.midi, Math.min(0.9, nd * s16Now()));
}

/* ---------- ensayar: cantas tu voz y la app te dice qué notas salen bien ---------- */
const pr = { on: false, run: false, k: 0, from: 0, speed: 1, others: true, guide: true, res: null, frames: [] };
function openPrac() {
  if (!st.sc || !st.sc.events.length) { say('Primero hace falta una partitura con notas.'); return; }
  if (wst.on) stopWriting(); if (lyrOn) closeLyr(); if (st.chm) closeChords();
  stopPlay(); st.sel = null; st.msel = null;
  const ks = st.voices.map((v, k) => k).filter(k => st.voices[k].notes.some(n => !n.deleted));
  if (!ks.includes(pr.k)) pr.k = ks.includes(st.cur) ? st.cur : ks[0];
  pr.on = true; q('#pt-prbar').hidden = false; q('#pt-prgo').hidden = true; q('#pt-paper').classList.add('practicing');
  paintPrac(); render(); q('#pt-prbar').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function closePrac() {
  if (!pr.on) return; if (pr.run) pracStop(true);
  pr.on = false; pr.res = null; q('#pt-prbar').hidden = true; q('#pt-prgo').hidden = false; q('#pt-paper').classList.remove('practicing');
  render();
}
function paintPrac() {
  if (!pr.on || !st.sc) return;
  const ks = vOrder().filter(k => st.voices[k].notes.some(n => !n.deleted)), sel = q('#pt-pk');
  sel.innerHTML = ks.map(k => '<option value="' + k + '"' + (k === pr.k ? ' selected' : '') + '>' + escH(vLabel(k)) + '</option>').join('');
  sel.parentNode.hidden = ks.length < 2;
  const nM = st.sc.bounds.length - 1, fs = q('#pt-pfrom'); if (pr.from >= nM) pr.from = 0;
  fs.innerHTML = Array.from({ length: nM }, (v, i) => '<option value="' + i + '"' + (i === pr.from ? ' selected' : '') + '>' + (st.pickup > 0 ? (i ? i : 'anacrusa') : i + 1) + '</option>').join('');
  qq('[data-pv]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.pv === pr.speed)));
  q('#pt-poth').setAttribute('aria-pressed', String(pr.others)); q('#pt-poth').hidden = ks.length < 2;
  q('#pt-pgui').setAttribute('aria-pressed', String(pr.guide));
  qq('#pt-pk, #pt-pfrom, [data-pv], #pt-poth, #pt-pgui').forEach(x => { x.disabled = pr.run; });
  const b = q('#pt-pstart'); b.lastChild.textContent = pr.run ? 'Parar' : pr.res ? 'Otra vez' : 'Empezar'; b.classList.toggle('on', pr.run);
}
const fold = d => d - 12 * Math.round(d / 12);
async function pracStart() {
  const sc = st.sc, k = pr.k, B = sc.bounds, a = B[pr.from] || 0, mt = E.METERS[st.meter] || E.METERS['4/4'];
  const mine = sc.events.filter(e => e.v === k && e.s >= a);
  if (!mine.length) { say('Desde ese compás no hay notas en tu voz.'); return; }
  stopPlay();
  const c = appSnd() ? ac() : getCtx(); let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } }); }
  catch (e) { say('No se ha podido usar el micrófono. Revisa los permisos del navegador.'); return; }
  try { await c.resume(); } catch (e) {}
  const src = c.createMediaStreamSource(stream), an = c.createAnalyser(), mute = c.createGain(); an.fftSize = 2048; mute.gain.value = 0;
  src.connect(an); an.connect(mute); mute.connect(c.destination);
  let lat = Math.min(0.15, (c.outputLatency || 0) + (c.baseLatency || 0) + 0.01);
  try { if (typeof S === 'object' && S.cfg && S.cfg.calibrated) lat = Math.max(0, Math.min(0.45, S.cfg.calib / 1000 + 0.01)); } catch (e) {}
  const s16 = sc.s16 / pr.speed, cl = a === 0 ? countLen(sc) : mt.len, t0 = c.currentTime + 0.3 + cl * s16 - a * s16;
  metroTimes(sc, a - cl, a).forEach(m => playNodes.push(tickAt(c, tickDest(c), t0 + m.p * s16, m.acc)));
  const others = pr.others ? sc.events.filter(e => e.v !== k && e.s >= a) : [];
  if (others.length) schedule(others, t0, s16, 0.58, false);
  if (pr.guide) schedule(mine, t0, s16, 0.2, false);
  if (withChords()) schedule(chordEvents(sc).filter(e => e.s >= a), t0, s16, 0.3, false);
  mine.forEach(e => { playT.push(setTimeout(() => hlPlay(e.id, true), (t0 + e.s * s16 - c.currentTime) * 1000), setTimeout(() => hlPlay(e.id, false), (t0 + e.e * s16 - c.currentTime) * 1000 - 15)); });
  const end = Math.max(...mine.map(e => e.e), ...others.map(e => e.e));
  playT.push(setTimeout(() => pracStop(false), (t0 + end * s16 - c.currentTime) * 1000 + 600));
  Object.assign(pr, { run: true, c, stream, src, an, mute, t0, s16, lat, a, cl, mine, frames: [], res: null, stopAt: null });
  q('#pt-pres').textContent = ''; paintPrac(); render(); pracLoop();
}
function pracLoop() {
  if (!pr.run) return;
  const c = pr.c, now = c.currentTime, buf = new Float32Array(pr.an.fftSize); pr.an.getFloatTimeDomainData(buf);
  const dec = c.sampleRate > 30000 ? 2 : 1, x = new Float32Array(buf.length / dec); for (let i = 0; i < x.length; i++) x[i] = buf[i * dec];
  const p = E.pitchOnce(x, c.sampleRate / dec), t = now - buf.length / c.sampleRate / 2 - pr.lat;
  pr.frames.push({ t, m: p ? p.midi : null });
  const pos = (now - pr.t0) / pr.s16, ev = pr.mine.find(e => pos >= e.s && pos < e.e), exp = ev ? ev.midi - st.transpose : null;
  if (pos < pr.a) { const mt = E.METERS[st.meter], beats = Math.ceil((pr.a - pos) / mt.beat); q('#pt-pexp').textContent = 'en ' + beats; }
  else q('#pt-pexp').textContent = exp != null ? nm(exp) : '–';
  q('#pt-psng').textContent = p ? nm(Math.round(p.midi)) : '–';
  const nd = q('#pt-pneedle');
  if (p && exp != null) { const d = Math.max(-1, Math.min(1, fold(p.midi - exp))); nd.style.left = (50 + d * 50) + '%'; nd.className = Math.abs(d) <= 0.4 ? 'ok' : Math.abs(d) <= 0.8 ? 'casi' : 'mal'; nd.hidden = false; }
  else nd.hidden = true;
  requestAnimationFrame(pracLoop);
}
function pracStop(manual) {
  if (!pr.run) return;
  const c = pr.c, stopPos = (c.currentTime - pr.t0) / pr.s16;
  pr.run = false; stopPlay();
  try { pr.src.disconnect(); pr.an.disconnect(); pr.mute.disconnect(); } catch (e) {}
  try { pr.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
  /* Nota a nota: lo que se oyó en el centro de la nota (sin el ataque ni el final) */
  const res = new Map(), F = pr.frames;
  pr.mine.forEach(e => {
    if (manual && e.e > stopPos + 0.01) return;
    const ts = pr.t0 + e.s * pr.s16, te = pr.t0 + e.e * pr.s16, dur = te - ts, exp = e.midi - st.transpose;
    const w = F.filter(f => f.t >= ts + Math.min(0.12, 0.25 * dur) && f.t <= te - Math.min(0.05, 0.15 * dur));
    const v = w.filter(f => f.m != null);
    if (!w.length || v.length < 0.35 * w.length) { res.set(e.id, { st: 'nada', exp }); return; }
    const ms = v.map(f => f.m).sort((x1, x2) => x1 - x2), med = ms[ms.length >> 1], d = fold(med - exp), ad = Math.abs(d);
    let stt = ad <= 0.4 ? 'ok' : ad <= 0.8 ? 'casi' : 'mal';
    const first = F.find(f => f.t >= ts - 0.1 && f.t <= te && f.m != null && Math.abs(fold(f.m - exp)) <= 1);
    const late = first ? first.t - ts : null;
    if (stt === 'ok' && late != null && late > Math.max(0.2, 0.4 * dur)) stt = 'tarde';
    res.set(e.id, { st: stt, exp, sung: med, d, late });
  });
  pr.res = res;
  const n = { ok: 0, casi: 0, tarde: 0, mal: 0, nada: 0 }; res.forEach(r => { n[r.st]++; });
  const tot = res.size;
  /* El compás donde más ha costado */
  const B = st.sc.bounds, bad = {};
  pr.mine.forEach(e => { const r = res.get(e.id); if (!r || r.st === 'ok') return; let m = 0; while (m < B.length - 2 && B[m + 1] <= e.s) m++; bad[m] = (bad[m] || 0) + (r.st === 'mal' || r.st === 'nada' ? 2 : 1); });
  const worst = Object.entries(bad).sort((x1, x2) => x2[1] - x1[1])[0];
  const mNum = m => (st.pickup > 0 ? (+m ? +m : 'la anacrusa') : +m + 1);
  q('#pt-pres').textContent = !tot ? 'No ha dado tiempo a cantar ninguna nota entera.' :
    (n.ok === tot ? '¡Todas bien! ' + tot + ' de ' + tot + '.' : n.ok + ' de ' + tot + ' bien' + (n.casi + n.tarde ? ' · ' + (n.casi + n.tarde) + ' casi' : '') + (n.mal ? ' · ' + n.mal + ' en otra nota' : '') + (n.nada ? ' · ' + n.nada + (n.nada > 1 ? ' no se oyeron' : ' no se oyó') : '') + '.' +
      (worst && worst[1] >= 2 ? ' Lo que más cuesta: compás ' + mNum(worst[0]) + '.' : '')) +
    (n.nada > tot * 0.6 ? ' Casi no se te oye: acércate al micrófono o revisa el permiso.' : '');
  if (worst && n.ok < tot) { const fs = q('#pt-pfrom'); if (fs) fs.dataset.worst = worst[0]; }
  paintPrac(); render();
}
function pracInfo(id) {
  const r = pr.res && pr.res.get(id); if (!r) return false;
  const T = { ok: 'bien', casi: 'casi', tarde: 'bien de nota pero entraste tarde', mal: 'otra nota', nada: 'no se oyó' };
  const cents = r.d != null ? Math.round(r.d * 100) : null;
  q('#pt-pres').textContent = 'Esta nota es ' + nm(r.exp) + (r.sung != null ? '; cantaste ' + nm(Math.round(r.sung)) + (cents != null && r.st !== 'mal' && Math.abs(cents) >= 10 ? ' (' + Math.abs(cents) + ' cents ' + (cents > 0 ? 'alta' : 'baja') + ')' : '') : '') + ': ' + T[r.st] + '.';
  beep(r.exp + st.transpose, 0.5);
  return true;
}
/* Colores del resultado sobre las notas */
function paintPracRes() {
  if (!pr.on || !pr.res) return;
  pr.res.forEach((r, id) => elemsFor(id).forEach(e => e.classList && e.classList.add('pk-' + (r.st === 'tarde' ? 'casi' : r.st))));
}

/* ---------- acordes ---------- */
st.chm = false; st.cpos = 0; st.cq = ''; st.calt = 0;
const CH_ES = [['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'], ['Do', 'Re♭', 'Re', 'Mi♭', 'Mi', 'Fa', 'Sol♭', 'Sol', 'La♭', 'La', 'Si♭', 'Si']];
const CH_EN = [['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'], ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B']];
const NATPC = [0, 2, 4, 5, 7, 9, 11];
const chEn = () => { try { return S.cfg.nota === 'en'; } catch (e) { return false; } };
/* Voz que lleva los acordes encima: la de más arriba en la partitura que tenga notas */
function chordVoice() {
  const ks = vOrder().filter(k => st.voices[k].notes.some(n => !n.deleted));
  return ks.length ? ks[0] : 0;
}
/* Nombre del acorde tal como se escribe (con el transporte de la partitura): Solm o Gm según «Nombre de las notas» */
function chordSpell(c, fifths) {
  const pc = (((c.r + st.transpose) % 12) + 12) % 12, nat = NATPC.includes(pc);
  const flat = nat ? false : st.transpose === 0 && c.f ? c.f < 0 : (fifths || 0) < 0;
  return { pc, flat, name: (chEn() ? CH_EN : CH_ES)[flat ? 1 : 0][pc] + (QSUF[c.q] != null ? QSUF[c.q] : ''), en: CH_EN[flat ? 1 : 0][pc] };
}
function chordTexts(sc) {
  sc.chordTxt = new Map(); sc.chordXML = new Map();
  (sc.chords || []).forEach(c => {
    const sp = chordSpell(c, sc.key ? sc.key.fifths : 0);
    /* abcjs convierte «Do» en «D°» (disminuido): un espacio invisible lo evita */
    sc.chordTxt.set(c.pos, sp.name.replace(/^Do/, 'D\u200bo'));
    sc.chordXML.set(c.pos, { step: sp.en[0], alter: sp.en.includes('♯') ? 1 : sp.en.includes('♭') ? -1 : 0, kind: QXML[c.q] || 'major', text: QSUF[c.q] || '' });
  });
}
const chPos = c => Math.round((c.t - gridOrigin()) / s16Now());
const chTime = pos => gridOrigin() + pos * s16Now() + 0.001;
const chordAt = pos => (st.chords || []).find(c => chPos(c) === pos) || null;
const chEnd = () => { const B = st.sc && st.sc.bounds; return B && B.length ? B[B.length - 1] : 0; };
function openChords() {
  if (isRO() || !st.sc || !st.sc.events.length) { if (st.sc && !st.sc.events.length) say('Primero escribe o graba alguna nota.'); return; }
  if (wst.on) stopWriting(); if (lyrOn) closeLyr(); if (pr.on) closePrac();
  lockGrid();
  st.chm = true; st.sel = null; st.msel = null;
  const first = (st.chords || []).map(chPos).filter(p => p >= 0).sort((a, b) => a - b)[0];
  st.cpos = first != null ? first : 0;
  q('#pt-cbar').hidden = false; q('#pt-cgo').hidden = true; q('#pt-paper').classList.add('chording');
  render(); paintCbar(); q('#pt-cbar').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function closeChords() {
  if (!st.chm) return;
  st.chm = false; q('#pt-cbar').hidden = true; q('#pt-cgo').hidden = false; q('#pt-paper').classList.remove('chording');
  render();
}
function paintCbar() {
  if (!st.chm) return;
  const c = chordAt(st.cpos), sp = c ? chordSpell(c, st.sc && st.sc.key ? st.sc.key.fifths : 0) : null;
  q('#pt-cpos').textContent = posText(st.cpos) + (sp ? ' · acorde: ' + sp.name : ' · sin acorde');
  const en = chEn(), names = en ? ['C', 'D', 'E', 'F', 'G', 'A', 'B'] : ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const natOf = c => { if (!c) return -1; const pc = ((c.r % 12) + 12) % 12, f = c.f || (NATPC.includes(pc) ? 0 : (st.sc && st.sc.key && st.sc.key.fifths < 0 ? -1 : 1)); return NATPC.indexOf(((pc - f) % 12 + 12) % 12) >= 0 ? NATPC.indexOf(((pc - f) % 12 + 12) % 12) : -1; };
  const ni = natOf(c), alt = c ? (c.f || (NATPC.includes(((c.r % 12) + 12) % 12) ? 0 : (st.sc && st.sc.key && st.sc.key.fifths < 0 ? -1 : 1))) : st.calt;
  q('#pt-croot').innerHTML = names.map((n, i) => '<button type="button" class="pt-wb" data-cr="' + i + '" aria-pressed="' + (i === ni) + '">' + n + '</button>').join('') +
    '<button type="button" class="pt-wb" data-ca="1" aria-pressed="' + (alt === 1) + '" aria-label="Sostenido">♯</button><button type="button" class="pt-wb" data-ca="-1" aria-pressed="' + (alt === -1) + '" aria-label="Bemol">♭</button>';
  qq('[data-cr]', q('#pt-croot')).forEach(b => b.onclick = () => setRoot(+b.dataset.cr));
  qq('[data-ca]', q('#pt-croot')).forEach(b => b.onclick = () => setAlt(+b.dataset.ca));
  qq('[data-cq]').forEach(b => b.setAttribute('aria-pressed', String(c ? c.q === b.dataset.cq : st.cq === b.dataset.cq)));
  qq('[data-cn]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cn === (en ? 'en' : 'es'))));
  q('#pt-cdel').disabled = !c;
  q('#pt-csug').textContent = st.chords && st.chords.length ? '✨ Volver a sugerir' : '✨ Sugerir acordes';
  paintCur();
}
function chordEdit(fn) { pushUndo(); fn(); render(); paintCbar(); }
function setRoot(i) {
  const c = chordAt(st.cpos), f = c ? 0 : st.calt, r = (NATPC[i] + f + 12) % 12;
  chordEdit(() => {
    if (c) { c.r = r; c.f = 0; } else st.chords.push({ t: chTime(st.cpos), r, q: st.cq, f });
    st.calt = 0;
  });
  const n = chordAt(st.cpos); if (n) playChordNow(n);
}
function setAlt(a) {
  const c = chordAt(st.cpos);
  if (!c) { st.calt = st.calt === a ? 0 : a; paintCbar(); return; }
  const pc = ((c.r % 12) + 12) % 12, cur = c.f || (NATPC.includes(pc) ? 0 : (st.sc && st.sc.key && st.sc.key.fifths < 0 ? -1 : 1)), nat = (pc - cur + 12) % 12;
  const nf = cur === a ? 0 : a;
  chordEdit(() => { c.r = (nat + nf + 12) % 12; c.f = nf; });
  playChordNow(c);
}
function setQual(qv) {
  const c = chordAt(st.cpos); st.cq = qv;
  if (!c) { paintCbar(); say('Elige ahora la nota del acorde.'); return; }
  chordEdit(() => { c.q = qv; }); playChordNow(c);
}
function delChord() { const c = chordAt(st.cpos); if (!c) return; chordEdit(() => { st.chords = st.chords.filter(x => x !== c); }); }
function moveC(dir) {
  const mt = E.METERS[st.meter], B = st.sc.bounds, p = st.cpos;
  let m = 0; while (m < B.length - 2 && B[m + 1] <= p) m++;
  let t;
  if (dir > 0) { t = B[m] + (Math.floor((p - B[m]) / mt.beat) + 1) * mt.beat; if (t > B[m + 1]) t = B[m + 1]; }
  else { const k = Math.ceil((p - B[m]) / mt.beat) - 1; t = k >= 0 ? B[m] + k * mt.beat : m > 0 ? B[m - 1] + Math.floor((B[m] - 1 - B[m - 1]) / mt.beat) * mt.beat : 0; }
  st.cpos = Math.max(0, Math.min(chEnd(), t)); paintCbar();
}
/* Tocar la partitura con la barra de acordes abierta: el acorde va al principio de la nota tocada (o a un tiempo dentro de una nota larga) */
function chordTap(x, y) {
  const sc = st.sc, k = sc.chordK, tl = tlOf(k), hit = measureAt(x, y); if (!tl || !hit) return;
  const m = hit.m, B = sc.bounds, mt = E.METERS[st.meter], its = tl.filter(it => it.m === m && it.el);
  let pos = B[m];
  if (its.length) {
    const rs = its.map(it => it.el.getBoundingClientRect());
    let j = -1; rs.forEach((r, i) => { if (r.left - 10 <= x) j = i; });
    if (j >= 0) {
      const it = its[j], r = rs[j], right = j + 1 < rs.length ? rs[j + 1].left : r.right + 40;
      pos = it.s;
      if (it.e - it.s > mt.beat && x > r.right + 4) { const fr = Math.min(0.999, (x - r.left) / Math.max(1, right - r.left)), cand = it.s + fr * (it.e - it.s); pos = Math.max(it.s, B[m] + Math.floor((cand - B[m]) / mt.beat) * mt.beat); }
    }
  }
  st.cpos = pos; paintCbar();
  const c = chordAt(pos); if (c) playChordNow(c);
}
/* Notas de un acorde para tocarlo: el bajo en la octava grave y el resto juntas en el centro */
function voicing(c) {
  const r = ((c.r % 12) + 12) % 12, out = [40 + ((r - 4 + 12) % 12)];
  (QIV[c.q] || QIV['']).forEach(iv => { const pc = (r + iv) % 12, m = 55 + ((pc - 7 + 12) % 12); if (!out.includes(m)) out.push(m); });
  return out;
}
function playChordNow(c) {
  try { const vs = voicing(c); if (appSnd()) { appWarm(); const t = ac().currentTime + 0.02; vs.forEach((m, i) => playNote(m, t + i * 0.015, 0.4, 0.9)); } else beep(vs[1] || vs[0], 0.4); } catch (e) {}
}
/* Acordes como notas para sonar: cada acorde hasta el siguiente, repetido al principio de cada compás */
function chordEvents(sc) {
  /* Con los acordes en arpegio en la tablatura, suenan como están escritos */
  if (st.tab && st.tab.accEv && sc === st.sc) return st.tab.accEv.map(e => ({ s: e.s, e: e.e, midi: e.midi, v: -1, id: null }));
  const ch = (sc.chords || []), B = sc.bounds || [], end = B.length ? B[B.length - 1] : 0, out = [];
  ch.forEach((c, i) => {
    const a = c.pos, z = i + 1 < ch.length ? ch[i + 1].pos : end; if (z <= a) return;
    const cuts = [a, ...B.filter(b => b > a && b < z), z];
    for (let j = 0; j < cuts.length - 1; j++) voicing(c).forEach(m => out.push({ s: cuts[j], e: cuts[j + 1], midi: m + st.transpose, v: -1, id: null }));
  });
  return out;
}
/* Las cuerdas de más de las notas marcadas con «Acorde aquí», si se ve la tablatura y esa voz suena */
const stackEvents = () => st.tab && st.tab.stackEv && st.sc && (typeof whoOK !== 'function' || whoOK(st.tab.k)) ? st.tab.stackEv.map(e => ({ s: e.s, e: e.e, midi: e.midi, v: -1, id: null })) : [];
const withChords = () => !!((st.pChd || st.chm) && st.sc && st.sc.chords && st.sc.chords.length);
/* ✨ Sugerir acordes a partir de lo que suena en todas las voces (o de la melodía si solo hay una) */
function suggestChords() {
  const sc = st.sc; if (!sc || !sc.events.length) return;
  const b = q('#pt-csug');
  if (st.chords.length && !b.dataset.sure) { b.dataset.sure = '1'; b.textContent = '¿Cambiar todos los acordes?'; setTimeout(() => { delete b.dataset.sure; paintCbar(); }, 4000); return; }
  delete b.dataset.sure;
  const mt = sc.mt, B = sc.bounds, ki = sc.key, T = ki.tonic != null ? ki.tonic : 0, minor = ki.minor;
  const scale = (minor ? [0, 2, 3, 5, 7, 8, 10, 11] : [0, 2, 4, 5, 7, 9, 11]).map(x => (T + x) % 12);
  /* Acordes preferidos del tono: I, IV, V (y V7), vi, ii... con un pequeño premio */
  const prior = {};
  const deg = (i, q2, w) => { prior[((T + i) % 12) + q2] = w; };
  if (!minor) { deg(0, '', 0.3); deg(7, '', 0.25); deg(7, '7', 0.2); deg(5, '', 0.25); deg(9, 'm', 0.12); deg(2, 'm', 0.1); deg(4, 'm', 0.04); }
  else { deg(0, 'm', 0.3); deg(7, '', 0.25); deg(7, '7', 0.2); deg(5, 'm', 0.22); deg(8, '', 0.12); deg(3, '', 0.12); deg(10, '', 0.08); }
  const QS = ['', 'm', '7', 'dim'];
  const half = (mt.len === 16 || mt.len === 12 && mt.beat === 6) ? mt.len / 2 : mt.len;
  const evs = sc.events.map(e => ({ s: e.s, e: e.e, pc: (((e.midi - st.transpose) % 12) + 12) % 12, midi: e.midi - st.transpose }));
  const segs = [];
  for (let m = 0; m < B.length - 1; m++) { const a = B[m], z = B[m + 1]; if (z - a > half && z - a === mt.len) segs.push([a, a + half, m, 0], [a + half, z, m, 1]); else segs.push([a, z, m, 0]); }
  const best = ([a, z]) => {
    const w = new Array(12).fill(0), bass = new Array(12).fill(0); let tot = 0;
    evs.forEach(e => { const o = Math.min(e.e, z) - Math.max(e.s, a); if (o <= 0) return; const k = o * (e.s >= a ? 1.3 : 1); w[e.pc] += k; tot += k; });
    for (let t = a; t < z; t++) { const snd = evs.filter(e => e.s <= t && e.e > t); if (snd.length) { const lo = snd.reduce((p2, e) => e.midi < p2.midi ? e : p2); bass[lo.pc] += 1; } }
    if (!tot) return null;
    let top = null;
    for (let r = 0; r < 12; r++) for (const q2 of QS) {
      const tones = QIV[q2].map(iv => (r + iv) % 12); let sc2 = 0;
      for (let pc = 0; pc < 12; pc++) sc2 += tones.includes(pc) ? w[pc] : -0.6 * w[pc];
      sc2 /= tot;
      sc2 += 0.35 * bass[r] / Math.max(1, z - a) + (prior[r + q2] || 0);
      if (!tones.every(t => scale.includes(t))) sc2 -= 0.25;
      if (q2 === '7' && !prior[r + '7']) sc2 -= 0.2;
      if (q2 === 'dim') sc2 -= 0.3;
      if (!top || sc2 > top.s) top = { r, q: q2, s: sc2, tot };
    }
    return top;
  };
  const picks = segs.map(sg => ({ sg, b: best(sg) }));
  const out = []; let prev = null;
  picks.forEach(p2 => {
    const c = p2.b; if (!c) return;
    if (prev && c.r === prev.r && c.q === prev.q) return;                 /* sigue el mismo acorde */
    if (p2.sg[3] === 1 && prev && (c.tot < 2 || c.s < 0.35)) return;     /* a mitad de compás solo cambia si está claro */
    out.push({ t: chTime(p2.sg[0]), r: c.r, q: c.q, f: 0 }); prev = c;
  });
  pushUndo(); st.chords = out; render(); paintCbar();
  say(out.length ? 'He puesto ' + out.length + ' acordes. Escúchalos y cambia los que no te gusten.' : 'No he encontrado notas para sugerir acordes.');
}
/* Acordes al mover compases (siempre en todas las voces) */
function chShift(from, d) { const s16 = s16Now(); (st.chords || []).forEach(c => { if (chPos(c) >= from) c.t += d * s16; }); }
function chClear(A, Z) { st.chords = (st.chords || []).filter(c => { const p2 = chPos(c); return p2 < A || p2 >= Z; }); }

/* ---------- compases: seleccionar, copiar y pegar ---------- */
st.msel = null; st.clip = null;
const mNum = m => (st.sc && st.sc.pickup > 0 ? m : m + 1);   /* número que se ve (la anacrusa es el 0) */
function mselText() {
  const m = st.msel, a = mNum(m.a), b = mNum(m.b);
  return (a === b ? 'Compás ' + a : 'Compases ' + a + ' a ' + b) + (st.voices.length > 1 ? ' (' + (mAll() ? 'todas las voces' : vLabel(m.k).toLowerCase()) + ')' : '') +
    (st.clip ? ' · copiado' + (st.clip.n > 1 ? 's ' + st.clip.n + ' compases' : ' 1 compás') + ': elige dónde y «Pegar encima»' : ' · «＋ compás» o Mayús + clic para coger más');
}
const mAll = () => { const c = q('#pt-mallv'); return !!(c && c.checked); };
/* Qué compás hay bajo el ratón o el dedo (por las barras de compás del pentagrama tocado) */
function measureAt(x, y) {
  if (st.tab) return null;
  const staffs = qq('#pt-score .abcjs-staff'); if (!staffs.length || !st.sc) return null;
  let best = null, bd = Infinity;
  staffs.forEach(g => { const r = g.getBoundingClientRect(), sp = r.height / 4, d = y < r.top - 3 * sp ? r.top - 3 * sp - y : y > r.bottom + 3 * sp ? y - r.bottom - 3 * sp : 0; if (d < bd) { bd = d; best = { g, r }; } });
  if (!best || bd > 0) return null;
  const cls = best.g.getAttribute('class') || '', line = (cls.match(/abcjs-l(\d+)/) || [0, 0])[1], vi = +((cls.match(/abcjs-v(\d+)/) || [0, 0])[1]);
  const bars = qq('#pt-score .abcjs-bar.abcjs-l' + line + '.abcjs-v' + vi).map(b => ({ x: b.getBoundingClientRect().left, mm: +((b.getAttribute('class').match(/abcjs-mm(\d+)/) || [0, -1])[1]) })).filter(b => b.mm >= 0).sort((a, b) => a.x - b.x);
  const bar = bars.find(b => b.x >= x - 2); if (!bar) return null;
  let k = st.cur;
  if (st.lay && st.lay.order) { const first = st.lay.order[vi], grp = (st.lay.groups || []).find(g => g.includes(first)) || [first]; k = grp.includes(st.cur) ? st.cur : first; }
  const nm_ = st.sc.voices[k] ? st.sc.voices[k].measures.length : 0;
  return bar.mm < nm_ ? { k, m: bar.mm } : null;
}
function selectMeasure(hit, extend) {
  if (!hit) return;
  st.sel = null;
  if (extend && st.msel && st.msel.k === hit.k) { st.msel = { k: hit.k, a: Math.min(st.msel.a, hit.m), b: Math.max(st.msel.b, hit.m) }; }
  else st.msel = { k: hit.k, a: hit.m, b: hit.m };
  if (hit.k !== st.cur) setCur(hit.k);
  markSel(); drawRoll();
}
/* Rectángulo naranja sobre los compases elegidos */
function paintMsel() {
  const box = q('#pt-score'); if (!box) return;
  qq('.pt-mhl', box).forEach(e => e.remove());
  const m = st.msel, row = q('#pt-mrow');
  if (row) row.hidden = !m;
  if (!m) return;
  q('#pt-mpaste').disabled = !st.clip;
  const nM = st.sc && st.sc.voices[m.k] ? st.sc.voices[m.k].measures.length : 0;
  if (m.a >= nM) { st.msel = null; if (row) row.hidden = true; return; }
  if (m.b >= nM) m.b = nM - 1;
  q('#pt-mmore').disabled = m.b >= nM - 1; q('#pt-mless').disabled = m.b <= m.a; q('#pt-mallm').disabled = m.a === 0 && m.b >= nM - 1;
  const br = box.getBoundingClientRect(), ks = mAll() ? st.voices.map((v, i) => i) : [m.k];
  const vis = new Set(ks.map(k => st.lay && st.lay.order ? st.lay.order.indexOf(k) : 0));
  qq('#pt-score .abcjs-staff').forEach(g => {
    const cls = g.getAttribute('class') || '', line = (cls.match(/abcjs-l(\d+)/) || [0, 0])[1], vi = +((cls.match(/abcjs-v(\d+)/) || [0, 0])[1]);
    const grpHas = st.lay && st.lay.order ? (st.lay.groups || []).some(gr => gr[0] === st.lay.order[vi] && gr.some(k => ks.includes(k))) : true;
    if (!vis.has(vi) && !grpHas) return;
    const r = g.getBoundingClientRect();
    const bars = qq('#pt-score .abcjs-bar.abcjs-l' + line + '.abcjs-v' + vi).map(b => ({ x: b.getBoundingClientRect().left, mm: +((b.getAttribute('class').match(/abcjs-mm(\d+)/) || [0, -1])[1]) })).sort((a, b) => a.x - b.x);
    bars.forEach((b, i) => {
      if (b.mm < m.a || b.mm > m.b) return;
      const left = i ? bars[i - 1].x : r.left + 40, d = document.createElement('div');
      d.className = 'pt-mhl'; d.style.cssText = 'left:' + (left - br.left + box.scrollLeft) + 'px;top:' + (r.top - br.top + box.scrollTop - 8) + 'px;width:' + Math.max(8, b.x - left) + 'px;height:' + (r.height + 16) + 'px';
      box.appendChild(d);
    });
  });
}
const mRange = (k, a, b) => { const B = st.sc.bounds; return [B[a], B[Math.min(b + 1, B.length - 1)]]; };
/* Desplaza (en semicorcheas) las notas que empiezan desde «from» en las voces ks */
function shiftFrom(ks, from, d) {
  const s16 = s16Now();
  ks.forEach(k => {
    const v = st.voices[k], after = new Set(st.sc.voices[k].events.filter(x => x.s >= from).map(x => x.id));
    v.notes.forEach(x => { if (after.has(x.id)) { x.start += d * s16; x.end += d * s16; } });
    if (v.wpos && v.wpos >= from) v.wpos = Math.max(0, v.wpos + d);
  });
}
/* Deja en silencio [A,Z) en la voz k (las notas que entran desde antes se acortan) */
function clearRange(k, A, Z) {
  const v = st.voices[k], s16 = s16Now(), o = gridOrigin();
  st.sc.voices[k].events.forEach(e => {
    const n = v.notes.find(x => x.id === e.id); if (!n) return;
    if (e.s >= A && e.s < Z) n.deleted = true;
    else if (e.s < A && e.e > A) { n.end = o + A * s16 - 0.002; n.exact = true; }
  });
}
function putClip(k, cv, at) {
  const v = st.voices[k], s16 = s16Now(), o = gridOrigin();
  cv.forEach(c => v.notes.push({ id: st.nextId++, start: o + (at + c.s) * s16 + 0.002, end: o + (at + c.e) * s16 - 0.002, midi: c.midi, exact: true, hand: true, fx: c.fx || 0 }));
  v.wpos = Math.max(v.wpos || 0, at + Math.max(0, ...cv.map(c => c.e)));
}
function grab(m) {
  const [A, Z] = mRange(m.k, m.a, m.b), ks = mAll() ? st.voices.map((v, i) => i) : [m.k];
  return { n: m.b - m.a + 1, len: Z - A, all: mAll(), ch: mAll() ? (st.chords || []).map(c => ({ p: chPos(c) - A, r: c.r, q: c.q, f: c.f })).filter(c => c.p >= 0 && c.p < Z - A) : [], voices: ks.map(k => ({ k, notes: st.sc.voices[k].events.filter(e => e.s >= A && e.s < Z).map(e => ({ s: e.s - A, e: Math.min(e.e, Z) - A, midi: e.midi - st.transpose, fx: (e.fx || 0) & 4 })) })) };
}
/* Sube o baja una octava las notas que empiezan en los compases elegidos (en esta voz o en todas) */
function mOct(d) {
  const m = st.msel; if (!m || !st.sc) return;
  const [A, Z] = mRange(m.k, m.a, m.b), ks = mAll() ? st.voices.map((v, i) => i) : [m.k];
  const ids = new Set(); ks.forEach(k => (st.sc.voices[k] ? st.sc.voices[k].events : []).forEach(e => { if (e.s >= A && e.s < Z) ids.add(e.id); }));
  if (!ids.size) { say('En estos compases no hay notas.'); return; }
  pushUndo(); ks.forEach(k => st.voices[k].notes.forEach(n => { if (!n.deleted && ids.has(n.id)) n.midi += d; }));
  render(); markSel(); say(ids.size + (ids.size === 1 ? ' nota' : ' notas') + (d > 0 ? ' una octava más aguda' : ' una octava más grave') + '.');
}
function mCopy() {
  const m = st.msel; if (!m) return;
  st.clip = grab(m);
  markSel(); say(st.clip.n === 1 ? 'Compás copiado. Toca otro compás y «Pegar encima», o usa «Repetir» / «Añadir al final».' : st.clip.n + ' compases copiados.');
}
/* Para qué voces y con qué notas se pega: si se copió una voz, va a la voz del compás elegido */
function clipFor(targetK, c) {
  c = c || st.clip;
  if (c.all) return c.voices.filter(x => st.voices[x.k]);
  /* Copiado de otra voz: se sube o se baja de octava para que caiga en la tesitura de esta */
  const src = c.voices[0], tp = st.voices[targetK].part, sp = st.voices[src.k] ? st.voices[src.k].part : tp;
  let sh = 0;
  if (src.k !== targetK && tp !== sp && TESS[tp] && src.notes.length) { const ms = src.notes.map(x => x.midi).sort((a, b) => a - b), med = ms[ms.length >> 1], mid = (TESS[tp][0] + TESS[tp][1]) / 2; sh = 12 * Math.round((mid - med) / 12); }
  return [{ k: targetK, notes: sh ? src.notes.map(x => ({ ...x, midi: x.midi + sh })) : src.notes }];
}
const putCh = (c, at) => { if (!c.ch || !c.ch.length) return; chClear(at, at + c.len); c.ch.forEach(x => st.chords.push({ t: chTime(at + x.p), r: x.r, q: x.q, f: x.f })); };
function mEdit(fn, msg) { lockGrid(); pushUndo(); fn(); ownScore(); render(); if (msg) say(msg); }
function mPaste() {
  const m = st.msel, c = st.clip; if (!m || !c) return;
  const A = st.sc.bounds[m.a];
  mEdit(() => { clipFor(m.k).forEach(x => { clearRange(x.k, A, A + c.len); putClip(x.k, x.notes, A); }); putCh(c, A); st.msel = { k: m.k, a: m.a, b: m.a + c.n - 1 }; }, 'Pegado.');
}
function mRepeat() {
  const m = st.msel; if (!m) return;
  const c = grab(m), [, Z] = mRange(m.k, m.a, m.b);
  mEdit(() => { shiftFrom(st.voices.map((v, i) => i), Z, c.len); chShift(Z, c.len); clipFor(m.k, c).forEach(x => putClip(x.k, x.notes, Z)); putCh(c, Z); st.msel = { k: m.k, a: m.b + 1, b: m.b + c.n }; }, 'Repetido detrás.');
}
function mAppend() {
  const m = st.msel; if (!m) return;
  const c = grab(m), B = st.sc.bounds, endPos = B[B.length - 1];
  mEdit(() => { clipFor(m.k, c).forEach(x => putClip(x.k, x.notes, endPos)); putCh(c, endPos); const nM = B.length - 1; st.msel = { k: m.k, a: nM, b: nM + c.n - 1 }; }, 'Añadido al final.');
}
function mClear() {
  const m = st.msel; if (!m) return;
  const [A, Z] = mRange(m.k, m.a, m.b), ks = mAll() ? st.voices.map((v, i) => i) : [m.k];
  mEdit(() => { ks.forEach(k => clearRange(k, A, Z)); if (mAll()) chClear(A, Z); }, 'Compases en silencio.');
}
function mDelete() {
  const m = st.msel; if (!m) return;
  const b = q('#pt-mdelm');
  if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = '¿Quitar en todas las voces?'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'Quitar'; }, 4000); return; }
  delete b.dataset.sure; b.textContent = 'Quitar';
  const [A, Z] = mRange(m.k, m.a, m.b), all = st.voices.map((v, i) => i);
  mEdit(() => { all.forEach(k => { clearRange(k, A, Z); const v = st.voices[k]; if (v.wpos > A && v.wpos < Z) v.wpos = A; }); shiftFrom(all, Z, -(Z - A)); chClear(A, Z); chShift(Z, -(Z - A)); st.msel = null; }, 'Compases quitados.');
}

/* ---------- notas detectadas ---------- */
let rollRects = [], rollGeo = null;
const BLACK = [1, 3, 6, 8, 10];
function drawRoll() {
  const cv = q('#pt-roll'), kc = q('#pt-keys'); if (!cv) return;
  const box = cv.parentElement, dpr = window.devicePixelRatio || 1;
  const live = st.notes.filter(n => !n.deleted);
  let lo = Infinity, hi = -Infinity; live.forEach(n => { lo = Math.min(lo, n.midi); hi = Math.max(hi, n.midi); });
  if (!isFinite(lo)) { lo = 55; hi = 79; }
  lo = Math.floor(lo) - 3; hi = Math.ceil(hi) + 3;
  if (hi - lo < 14) { const c = (hi + lo) / 2; lo = Math.floor(c - 7); hi = lo + 14; }
  if (rdrag) { lo = rdrag.lo; hi = rdrag.hi; }
  const rows = hi - lo + 1, rowH = Math.max(6, Math.min(12, Math.floor(360 / rows))), PAD = 4, H = rows * rowH + PAD * 2;
  const W = Math.max(box.clientWidth - 2, Math.ceil(st.duration * 60)), KW = 46;
  if (W <= 0) return;
  const Y = m => PAD + (hi - m) * rowH + rowH / 2;
  rollGeo = { lo, hi, rowH, PAD, H, KW };
  cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr;
  const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); rollRects = [];
  const selN = st.notes.find(n => n.id === st.sel && !n.deleted), selM = selN ? Math.round(selN.midi) : null;
  /* franjas: teclas negras más oscuras, línea entre Si y Do y entre Mi y Fa */
  for (let m = lo; m <= hi; m++) {
    const y = PAD + (hi - m) * rowH, pc = ((m % 12) + 12) % 12;
    if (m === selM) { g.fillStyle = 'rgba(189,107,38,.16)'; g.fillRect(0, y, W, rowH); }
    else if (BLACK.includes(pc)) { g.fillStyle = 'rgba(43,42,34,.055)'; g.fillRect(0, y, W, rowH); }
    if (pc === 0 || pc === 5) { g.fillStyle = pc === 0 ? 'rgba(43,42,34,.22)' : 'rgba(43,42,34,.09)'; g.fillRect(0, y + rowH - 1, W, 1); }
  }
  if (st.duration) {
    const X = t => 4 + t / st.duration * (W - 8), sc = st.sc;
    if (sc && sc.events.length) {
      const mt = sc.mt, beat = sc.s16 * mt.beat;
      for (let k = 0, t = sc.origin; t < st.duration; k++, t = sc.origin + k * beat) {
        const pos = k * mt.beat - (sc.pickup || 0), bar = ((pos % mt.len) + mt.len) % mt.len === 0;
        g.fillStyle = bar ? '#b3a78f' : '#e6dccb'; g.fillRect(Math.round(X(t)), 0, bar ? 1.5 : 1, H);
      }
    }
    const bh = Math.max(4, rowH - 2), multi = isMulti();
    if (multi) st.voices.forEach((v, k) => {
      if (k === st.cur) return;
      g.fillStyle = PARTS[v.part].color; g.globalAlpha = 0.2;
      v.notes.forEach(n => { if (n.deleted || n.midi < lo - 0.5 || n.midi > hi + 0.5) return; const x = X(n.start); g.fillRect(x, Y(n.midi) - bh / 2, Math.max(3, X(n.end) - x), bh); });
      g.globalAlpha = 1;
    });
    const mine = multi ? PARTS[st.voices[st.cur].part].color : null;
    live.forEach(n => {
      const x = X(n.start), w = Math.max(3, X(n.end) - x), y = Y(n.midi) - bh / 2, sel = n.id === st.sel;
      if (mine && !sel) { g.fillStyle = mine; g.globalAlpha = 0.6; } else g.fillStyle = sel ? 'rgba(97,107,56,.92)' : 'rgba(189,107,38,.5)';
      g.fillRect(x, y, w, bh); g.globalAlpha = 1;
      rollRects.push({ x, y, w, h: bh, id: n.id });
    });
    g.fillStyle = '#2b2a22';
    const tr = st.track;
    if (tr) for (let i = 0; i < tr.midi.length; i++) if (tr.voiced[i] && !isNaN(tr.midi[i])) g.fillRect(X(tr.t0 + i * tr.hop) - 1, Y(tr.midi[i]) - 1, 2, 2);
  }
  drawKeys(kc, selM);
}
/* Teclado vertical: una fila por semitono, a la misma altura que las notas */
function drawKeys(kc, selM) {
  if (!kc || !rollGeo) return;
  const { lo, hi, rowH, PAD, H, KW } = rollGeo, dpr = window.devicePixelRatio || 1;
  kc.style.width = KW + 'px'; kc.style.height = H + 'px'; kc.width = KW * dpr; kc.height = H * dpr;
  const g = kc.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.fillStyle = '#fffdf8'; g.fillRect(0, 0, KW, H);
  const fs = Math.min(10, Math.max(8, rowH - 2));
  g.textBaseline = 'middle'; g.textAlign = 'right';
  for (let m = lo; m <= hi; m++) {
    const y = PAD + (hi - m) * rowH, pc = ((m % 12) + 12) % 12, blk = BLACK.includes(pc), sel = m === selM;
    if (blk) { g.fillStyle = sel ? '#BD6B26' : '#3a382f'; g.fillRect(0, y + 0.5, KW * 0.58, rowH - 1); }
    else if (sel) { g.fillStyle = 'rgba(189,107,38,.28)'; g.fillRect(0, y, KW, rowH); }
    if (pc === 0 || pc === 5) { g.fillStyle = '#cbbfa9'; g.fillRect(0, y + rowH - 0.5, KW, 1); }
    const label = pc === 0 || sel || (!blk && rowH >= 9);
    if (label) {
      const name = nm(m) + (pc === 0 ? (Math.floor(m / 12) - 1) : '');
      g.font = (pc === 0 || sel ? '800 ' : '600 ') + fs + 'px system-ui,-apple-system,sans-serif';
      g.fillStyle = sel ? '#a3561b' : pc === 0 ? '#2b2a22' : '#7a7262';
      g.fillText(name, KW - 4, y + rowH / 2 + 0.5);
    }
  }
  g.fillStyle = '#d8ccb8'; g.fillRect(KW - 1, 0, 1, H);
}
function beep(midi, len) {
  if (appSnd()) { try { appWarm(); playNote(midi, ac().currentTime + 0.01, 0.8, len || 0.45); return; } catch (e) {} }
  const c = getCtx(), t = c.currentTime + 0.01, f = 440 * 2 ** ((midi - 69) / 12), o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), g2 = c.createGain();
  o.type = 'triangle'; o.frequency.value = f; o2.frequency.value = 2 * f; g2.gain.value = 0.18;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.28, t + 0.012); g.gain.exponentialRampToValueAtTime(0.001, t + (len || 0.45));
  o.connect(g); o2.connect(g2); g2.connect(g); g.connect(c.destination); o.start(t); o2.start(t); o.stop(t + (len || 0.45) + 0.05); o2.stop(t + (len || 0.45) + 0.05);
}

/* ---------- arrastrar notas en la partitura ---------- */
/* Escala de la armadura que se ve (en notas escritas); subir o bajar un paso = la nota siguiente de esa escala */
function scaleOf(ki) { const T = (((ki && ki.fifths) || 0) * 7 % 12 + 12) % 12; return [0, 2, 4, 5, 7, 9, 11].map(x => (T + x) % 12); }
function stepScale(midi, k, sc) {
  let m = midi;
  for (let i = 0; i < Math.abs(k); i++) { do { m += k > 0 ? 1 : -1; } while (!sc.includes(((m % 12) + 12) % 12)); }
  return m;
}
/* Qué nota hay bajo el dedo o el ratón: la que se toca o, si no, la más cercana (las notas son finas y cuesta acertar) */
function noteAt(ev, root) {
  if (!st.elemToId) return null;
  for (let e = ev.target; e && e !== root; e = e.parentNode) if (st.elemToId.has(e)) return st.elemToId.get(e);
  const tol = ev.pointerType === 'touch' ? 16 : 8, x = ev.clientX, y = ev.clientY;
  let best = null, bd = Infinity;
  st.elemToId.forEach((id, el) => {
    if (!el.getBoundingClientRect) return;
    const r = el.getBoundingClientRect(); if (!r.width && !r.height) return;
    const dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0, dy = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0;
    if (dx > tol || dy > tol) return;
    const d = Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2);
    if (d < bd) { bd = d; best = id; }
  });
  return best;
}
/* Medida de un paso (de línea a espacio) en la pantalla y dentro del dibujo */
function stepGeo() {
  const svg = q('#pt-score svg'), lines = q('#pt-score .abcjs-staff');
  let u = 0, scale = 1;
  try { if (lines) u = lines.getBBox().height / 8; } catch (e) {}
  try { const vb = svg.viewBox && svg.viewBox.baseVal; if (vb && vb.width) scale = svg.getBoundingClientRect().width / vb.width; } catch (e) {}
  if (!(u > 1)) u = 4;
  return { u, px: Math.max(5, Math.min(16, u * scale)) };
}
let drag = null;
function dragStart(e) {
  if (e.button > 0 || isRO() || st.chm || pr.on || st.tab) return;
  const id = noteAt(e, q('#pt-score')); if (id == null) return;
  /* Para arrastrar, la nota tiene que estar ya seleccionada: así un roce o al deslizar para bajar la página no la cambia */
  if (st.sel !== id) return;
  setCur(voiceOf(id));
  const n = st.notes.find(x => x.id === id && !x.deleted); if (!n) return;
  e.preventDefault(); e.stopPropagation();
  stopPlay();
  const written = Math.round(n.midi + st.transpose), geo = stepGeo();
  /* Mientras se arrastra no se redibuja la partitura (el dedo seguiría sobre un elemento que ya no existe): se mueve la nota y al soltar se redibuja */
  const els = elemsFor(id).filter(x => x && x.getAttribute).map(x => ({ x, t: x.getAttribute('transform') || '' }));
  drag = { id, y0: e.clientY, x: e.clientX, step: 0, written0: written, midi0: n.midi, scale: scaleOf(st.sc && st.sc.key), px: geo.px, u: geo.u, els, pushed: false, moved: false };
  st.sel = id; markSel(); drawRoll();
  q('#pt-score').classList.add('drag');
  window.addEventListener('pointermove', dragMove); window.addEventListener('pointerup', dragEnd); window.addEventListener('pointercancel', dragEnd);
}
function dragMove(e) {
  if (!drag) return;
  e.preventDefault();
  drag.x = e.clientX;
  const k = Math.round((drag.y0 - e.clientY) / drag.px);
  if (Math.abs(drag.y0 - e.clientY) > 4) drag.moved = true;
  bubble(true);
  if (k === drag.step) return;
  const n = st.notes.find(x => x.id === drag.id); if (!n) return;
  if (!drag.pushed) { pushUndo(); drag.pushed = true; }
  drag.step = k;
  n.midi = stepScale(drag.written0, k, drag.scale) - st.transpose;
  const dy = -k * drag.u;
  drag.els.forEach(o => o.x.setAttribute('transform', ('translate(0 ' + dy.toFixed(2) + ') ' + o.t).trim()));
  q('#pt-elab').textContent = 'Nota: ' + nm(n.midi + st.transpose) + '. Suelta para dejarla ahí.';
  drawRoll(); beep(n.midi, 0.35); bubble(true);
}
function dragEnd() {
  if (!drag) return;
  const d = drag; drag = null; bubble(false);
  window.removeEventListener('pointermove', dragMove); window.removeEventListener('pointerup', dragEnd); window.removeEventListener('pointercancel', dragEnd);
  const sc = q('#pt-score'); if (sc) sc.classList.remove('drag');
  if (d.pushed && d.step !== 0) render();
  else { d.els.forEach(o => { if (o.t) o.x.setAttribute('transform', o.t); else o.x.removeAttribute('transform'); }); if (d.pushed) { const n = st.notes.find(x => x.id === d.id); if (n) n.midi = d.midi0; st.undo.pop(); } markSel(); drawRoll(); }
  if (!d.moved) { const n = st.notes.find(x => x.id === d.id); if (n) beep(n.midi, 0.4); }
}
function bubble(on) {
  let b = q('#pt-drag');
  if (!on || !drag) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('div'); b.id = 'pt-drag'; b.className = 'pt-drag'; document.body.appendChild(b); }
  const n = st.notes.find(x => x.id === drag.id); if (!n) return;
  b.textContent = nm(n.midi + st.transpose);
  b.style.left = drag.x + 'px'; b.style.top = (drag.y0 - drag.step * drag.px) + 'px';
}

/* Arrastrar las barras de «Notas que ha oído la app»: cada fila es un semitono y la partitura cambia a la vez */
let rdrag = null, rollSkip = false;
function rollHit(e) {
  const cv = q('#pt-roll'); if (!cv) return null;
  const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, t = e.pointerType === 'touch' ? 9 : 4;
  let best = null, bd = Infinity;
  rollRects.forEach(o => {
    if (x < o.x - t || x > o.x + o.w + t || y < o.y - t || y > o.y + o.h + t) return;
    const d = Math.abs(y - (o.y + o.h / 2)) + (x < o.x ? o.x - x : x > o.x + o.w ? x - o.x - o.w : 0);
    if (d < bd) { bd = d; best = o; }
  });
  return best;
}
function rollDown(e) {
  if (e.button > 0 || !rollGeo) return;
  const hit = rollHit(e); rollSkip = !!hit; if (!hit) return;
  const n = st.notes.find(x => x.id === hit.id && !x.deleted); if (!n) return;
  if (isRO()) { beep(n.midi, 0.4); return; }
  if (st.sel !== n.id) { setCur(voiceOf(n.id)); st.sel = n.id; markSel(); drawRoll(); beep(n.midi, 0.4); return; }
  e.preventDefault(); stopPlay();
  rdrag = { id: n.id, y0: e.clientY, x: e.clientX, base: Math.round(n.midi), midi0: n.midi, step: 0, pushed: false, moved: false, lo: rollGeo.lo, hi: rollGeo.hi, rowH: rollGeo.rowH, raf: 0 };
  st.sel = n.id; markSel(); drawRoll();
  q('#pt-roll').classList.add('drag');
  window.addEventListener('pointermove', rollMove); window.addEventListener('pointerup', rollUp); window.addEventListener('pointercancel', rollUp);
}
function rollMove(e) {
  const d = rdrag; if (!d) return;
  e.preventDefault(); d.x = e.clientX;
  if (Math.abs(d.y0 - e.clientY) > 4) d.moved = true;
  const k = Math.max(d.lo - d.base, Math.min(d.hi - d.base, Math.round((d.y0 - e.clientY) / d.rowH)));
  rollBubble();
  if (k === d.step) return;
  const n = st.notes.find(x => x.id === d.id); if (!n) return;
  if (!d.pushed) { pushUndo(); d.pushed = true; }
  d.step = k; n.midi = d.base + k;
  beep(n.midi, 0.35); drawRoll(); rollBubble();
  if (!d.raf) d.raf = requestAnimationFrame(() => {
    d.raf = 0; if (rdrag !== d) return;
    render(); rollBubble();
    q('#pt-elab').textContent = 'Nota: ' + nm(n.midi + st.transpose) + '. Suelta para dejarla ahí.';
  });
}
function rollUp() {
  const d = rdrag; if (!d) return; rdrag = null;
  if (d.raf) cancelAnimationFrame(d.raf);
  window.removeEventListener('pointermove', rollMove); window.removeEventListener('pointerup', rollUp); window.removeEventListener('pointercancel', rollUp);
  const cv = q('#pt-roll'); if (cv) cv.classList.remove('drag');
  rollBubble();
  const n = st.notes.find(x => x.id === d.id);
  if (d.pushed && d.step === 0 && n) { n.midi = d.midi0; st.undo.pop(); }
  if (d.pushed) render(); else drawRoll();
  if (!d.moved && n) beep(n.midi, 0.4);
}
function rollBubble() {
  let b = q('#pt-drag'); const d = rdrag;
  if (!d) { if (b && !drag) b.remove(); return; }
  const n = st.notes.find(x => x.id === d.id), cv = q('#pt-roll'); if (!n || !cv || !rollGeo) return;
  if (!b) { b = document.createElement('div'); b.id = 'pt-drag'; b.className = 'pt-drag'; document.body.appendChild(b); }
  const r = cv.getBoundingClientRect();
  b.textContent = nm(n.midi);
  b.style.left = d.x + 'px'; b.style.top = (r.top + rollGeo.PAD + (rollGeo.hi - n.midi) * rollGeo.rowH) + 'px';
}

/* ---------- reproducción ---------- */
let playT = [], playNodes = [];
const appSnd = () => typeof playNote === 'function' && typeof ac === 'function' && typeof S === 'object';
function appWarm() { try { if (appSnd() && typeof loadBank === 'function') loadBank(S.cfg.snd); } catch (e) {} }
const sndName = () => { try { return (BANKS[S.cfg.snd] || BANKS.piano).label; } catch (e) { return ''; } };
function hlPlay(id, on) { elemsFor(id).forEach(e => e.classList && e.classList.toggle('pl', on)); }
function stopPlay(quiet) {
  if (lp.on && quiet !== 'loop') { lp.on = false; setTimeout(paintLoop, 0); }
  if (pr.run && quiet !== true && quiet !== 'prac' && quiet !== 'loop') { pr.run = false; try { pr.stream.getTracks().forEach(t => t.stop()); pr.src.disconnect(); pr.an.disconnect(); } catch (e) {} setTimeout(paintPrac, 0); } playT.forEach(clearTimeout); playT = []; playNodes.forEach(o => { try { o.stop(); } catch (e) {} }); playNodes = []; qq('#pt-score .pl').forEach(e => e.classList.remove('pl')); if (quiet !== true && quiet !== 'loop') { playLabel(false); pst = null; } }
/* Metrónomo: posiciones (en semicorcheas) de los pulsos entre from y to, alineados con los compases (la anacrusa incluida).
   Con from negativo da la cuenta de entrada */
function metroTimes(sc, from, to) {
  const mt = E.METERS[st.meter] || E.METERS['4/4'], bl = mt.len, bt = mt.beat, P = sc.pickup || 0, out = [];
  for (let p = P + Math.ceil((from - P) / bt) * bt; p < to - 1e-9; p += bt) out.push({ p, acc: (((p - P) % bl) + bl) % bl === 0 });
  return out;
}
const countLen = sc => { const mt = E.METERS[st.meter] || E.METERS['4/4']; return mt.len - ((sc.pickup || 0) % mt.len); };
const clickBufs = new WeakMap();
/* Un clic (más fuerte en la primera parte del compás); devuelve el nodo para poder pararlo */
function tickAt(c, dest, t, acc, k) {
  let b = null;
  try { if (typeof AU === 'object' && AU.drums) b = acc ? AU.drums.tickHi : AU.drums.tick; } catch (e) {}
  if (!b) {
    let cb = clickBufs.get(c);
    if (!cb) { const mk = f => { const N = Math.floor(c.sampleRate * 0.06), x = c.createBuffer(1, N, c.sampleRate), d = x.getChannelData(0); for (let i = 0; i < N; i++) { const tt = i / c.sampleRate; d[i] = 0.8 * Math.sin(2 * Math.PI * f * tt) * Math.exp(-tt * 80); } return x; }; cb = { hi: mk(2450), lo: mk(1650) }; clickBufs.set(c, cb); }
    b = acc ? cb.hi : cb.lo;
  }
  const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = (acc ? 0.9 : 0.6) * (k || 1); s.connect(g); g.connect(dest); s.start(t); return s;
}
const tickDest = c => { try { if (appSnd() && c === AU.ctx && AU.ticks) return AU.ticks; } catch (e) {} return c.destination; };
function scheduleTicks(c, t0, s16, from, to) { const d = tickDest(c); metroTimes(st.sc, from, to).forEach(m => playNodes.push(tickAt(c, d, t0 + m.p * s16, m.acc))); }

/* Programa notas en el tiempo: con el instrumento de la app o, si no hay, con un sonido sencillo */
function schedule(evs, t0, s16, vel, hl) {
  const useApp = appSnd(); if (useApp) appWarm();
  const c = useApp ? ac() : getCtx(), master = useApp ? null : c.createGain();
  if (master) { master.gain.value = 0.22 * vel / 0.85; master.connect(c.destination); }
  evs.forEach(ev => {
    const a = t0 + ev.s * s16, b = t0 + ev.e * s16, f = 440 * 2 ** ((ev.midi - st.transpose - 69) / 12);
    if (useApp) { playNodes.push(playNote(ev.midi - st.transpose, a, vel, Math.max(0.1, b - a - 0.02))); }
    else {
      const o1 = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), g2 = c.createGain();
      o1.type = 'triangle'; o1.frequency.value = f; o2.frequency.value = 2 * f; g2.gain.value = 0.2;
      g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(1, a + 0.012); g.gain.exponentialRampToValueAtTime(0.45, Math.max(a + 0.03, b - 0.04)); g.gain.linearRampToValueAtTime(0, b);
      o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(master); o1.start(a); o2.start(a); o1.stop(b + 0.02); o2.stop(b + 0.02); playNodes.push(o1, o2);
    }
    if (hl) playT.push(setTimeout(() => hlPlay(ev.id, true), (a - c.currentTime) * 1000), setTimeout(() => hlPlay(ev.id, false), (b - c.currentTime) * 1000 - 15));
  });
  return c;
}
const whoOK = k => !isMulti() || !st.voices[k] || !(st.pmute || {})[st.voices[k].part];
/* ---------- bucle de ensayo ----------
   Los compases elegidos suenan una y otra vez sin pausa, a la velocidad elegida (las notas no cambian de altura).
   Con «subir poco a poco», cada vuelta un 5 % más rápida hasta llegar al tempo de la partitura.
   Cada vuelta se programa un poco antes de que acabe la anterior, con las voces, el metrónomo y los acordes de ese momento. */
const lp = { on: false, A: 0, Z: 0, n: 0, rate: 1, ramp: false, c: null, t0: 0, s16: 0, end: 0, lab: '' };
function loopLap(from) {
  const sc = st.sc; if (!lp.on || !sc) return;
  const { A, Z, c, t0, s16 } = lp;
  const sel = ev => ev.s < Z && ev.e > A && (from <= A || ev.s >= from), clip = ev => Object.assign({}, ev, { s: Math.max(ev.s, A), e: Math.min(ev.e, Z) });
  /* «Destacar»: la voz elegida suena normal y las demás bajan mucho (unos 12 dB), para seguirla bien */
  const k = st.cur, hi = st.lHi && isMulti() && whoOK(k), evs = sc.events.filter(ev => whoOK(ev.v) && sel(ev)).map(clip);
  if (hi) { schedule(evs.filter(ev => ev.v === k), t0, s16, 0.85, true); schedule(evs.filter(ev => ev.v !== k), t0, s16, 0.21, true); }
  else schedule(evs, t0, s16, isMulti() ? 0.62 : 0.85, true);
  if (withChords()) schedule(chordEvents(sc).filter(sel).map(clip), t0, s16, hi ? 0.18 : 0.36, false);
  schedule(stackEvents().filter(sel).map(clip), t0, s16, hi ? 0.2 : 0.32, false);
  if (st.pMet) scheduleTicks(c, t0, s16, Math.max(A, from), Z);
  lp.end = t0 + Z * s16;
  playT.push(setTimeout(loopNext, Math.max(0, (lp.end - c.currentTime - 0.3) * 1000)));
  paintLoop();
}
function loopNext() {
  const sc = st.sc; if (!lp.on || !sc) return;
  const B = sc.bounds, last = B[B.length - 1];
  if (!(lp.A < last)) { stopPlay(); return; }
  lp.Z = Math.min(lp.Z, last);
  if (playNodes.length > 800) playNodes = playNodes.slice(-400);
  if (playT.length > 2000) playT = playT.slice(-1000);
  if (lp.ramp && lp.rate < 1) lp.rate = Math.min(1, Math.round((lp.rate + 0.05) * 100) / 100);
  lp.n++; lp.s16 = sc.s16 / lp.rate; lp.t0 = lp.end - lp.A * lp.s16;
  loopLap(lp.A);
}
function startLoop(A, Z, lab) {
  const sc = st.sc; if (!sc || !(Z > A)) return;
  stopPlay(); q('#pt-orig').pause();
  const c = appSnd() ? ac() : getCtx(), mt = E.METERS[st.meter] || E.METERS['4/4'];
  Object.assign(lp, { on: true, A, Z, n: 1, rate: st.lRate, ramp: st.lRamp && st.lRate < 1, c, lab });
  lp.s16 = sc.s16 / lp.rate;
  const cl = st.pCnt ? (A > 0 ? mt.len : countLen(sc)) : 0;
  lp.t0 = c.currentTime + 0.15 + cl * lp.s16 - A * lp.s16;
  if (cl) scheduleTicks(c, lp.t0, lp.s16, A - cl, A);
  pst = null; playLabel(true); loopLap(A);
  const lb = q('#pt-bq'); if (lb) lb.scrollIntoView({ block: 'nearest' });
}
/* Cambiar las voces mientras suena el bucle: sigue desde el mismo punto con las voces nuevas */
function loopRemix() {
  const pos = (lp.c.currentTime + 0.03 - lp.t0) / lp.s16;
  stopPlay('loop'); loopLap(Math.max(lp.A, pos));
}
function paintLoop() {
  const lb = q('#pt-bq'); if (!lb) return;
  lb.hidden = !lp.on;
  qq('[data-lr]', lb).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.lr === st.lRate)));
  const rp = q('#pt-bqramp'); rp.checked = st.lRamp; rp.disabled = st.lRate >= 1; rp.parentNode.style.opacity = st.lRate >= 1 ? 0.5 : '';
  const hw = q('#pt-bqhiw'), many = isMulti(); hw.hidden = !many; q('#pt-bqhi').checked = st.lHi;
  if (many && st.voices[st.cur]) q('#pt-bqhiv').textContent = vLabel(st.cur).toLowerCase();
  if (!lp.on) return;
  q('#pt-bqtit').innerHTML = LOOPI + escH(lp.lab);
  q('#pt-bqinfo').textContent = 'Vuelta ' + lp.n + ' · ' + Math.round(lp.rate * 100) + ' %';
}
let pst = null;   /* reproducción en marcha: {c, t0} para cambiar las voces sin volver a empezar */
/* Si se cambian las voces mientras suena, sigue desde el mismo punto con las voces nuevas */
function remix() {
  if (lp.on && st.sc) { loopRemix(); return; }
  if (!playT.length || !pst || !st.sc) return;
  const sc = st.sc, { c, t0 } = pst, s16 = sc.s16, pos = (c.currentTime + 0.03 - t0) / s16;
  stopPlay(true);
  const evs = sc.events.filter(ev => whoOK(ev.v) && ev.s >= pos);
  const end = Math.max(...sc.events.filter(ev => whoOK(ev.v)).map(e => e.e));
  if (!evs.length || !(end > pos)) { stopPlay(); return; }
  schedule(evs, t0, s16, isMulti() ? 0.62 : 0.85, true);
  if (withChords()) schedule(chordEvents(sc).filter(e => e.s >= pos), t0, s16, 0.36, false);
  schedule(stackEvents().filter(e => e.s >= pos), t0, s16, 0.32, false);
  if (pos < 0 && st.pCnt) scheduleTicks(c, t0, s16, pos, 0);
  if (st.pMet) scheduleTicks(c, t0, s16, Math.max(0, pos), end);
  playT.push(setTimeout(stopPlay, (t0 + end * s16 - c.currentTime) * 1000 + 150));
  pst = { c, t0 }; playLabel(true);
}
function play() {
  if (playT.length) { stopPlay(); return; }
  const sc = st.sc; if (!sc || !sc.events.length) return;
  q('#pt-orig').pause();
  const evs = sc.events.filter(ev => whoOK(ev.v)); if (!evs.length) return;
  const c = appSnd() ? ac() : getCtx(), cl = st.pCnt ? countLen(sc) : 0, t0 = c.currentTime + 0.15 + cl * sc.s16, end = Math.max(...evs.map(e => e.e));
  schedule(evs, t0, sc.s16, isMulti() ? 0.62 : 0.85, true); pst = { c, t0 };
  if (withChords()) schedule(chordEvents(sc), t0, sc.s16, 0.36, false);
  schedule(stackEvents(), t0, sc.s16, 0.32, false);
  if (cl) scheduleTicks(c, t0, sc.s16, -cl, 0);
  if (st.pMet) scheduleTicks(c, t0, sc.s16, 0, end);
  playT.push(setTimeout(stopPlay, (t0 + end * sc.s16 - c.currentTime) * 1000 + 150));
  playLabel(true);
}

/* ---------- voces ---------- */
function paintVoices() {
  const box = q('#pt-voices'); if (!box) return;
  const many = st.voices.length > 1;
  let h = '';
  if (many) h += vOrder().map(k => [st.voices[k], k]).map(([v, k]) => '<button type="button" class="pt-vc' + (k === st.cur ? ' on' : '') + '" data-vk="' + k + '" aria-pressed="' + (k === st.cur) + '" style="--vc:' + PARTS[v.part].color + '" title="' + (k === st.cur ? 'Opciones de esta voz' : 'Editar esta voz') + '"><i></i>' + escH(vLabel(k)) + (v.notes.some(n => !n.deleted) ? '' : ' (vacía)') + (k === st.cur ? '<b aria-hidden="true">⋯</b>' : '') + '</button>').join('');
  if (st.voices.length < MAXV) h += '<button type="button" class="pt-vadd" id="pt-vadd">＋ ' + (many ? 'Añadir voz' : 'Añadir otra voz (coro)') + '</button>';
  /* Formato: cada voz en su pentagrama o como en las partituras de coro (sopranos y contraltos juntas; tenores y bajos juntos).
     Si con las voces que hay los dos formatos salen iguales, no se muestra */
  const full = st.voices.filter(v => v.notes.some(n => !n.deleted)), up = full.some(v => v.part === 'S' || v.part === 'A'), lo = full.some(v => v.part === 'T' || v.part === 'B');
  const nSep = full.length, nCoro = full.filter(v => v.part === 'L').length + (up ? 1 : 0) + (lo ? 1 : 0), pent = n => n === 1 ? '1 pentagrama' : n + ' pentagramas';
  const fw = q('#pt-fmtw'), fs = q('#pt-fmts'), showF = many && nSep !== nCoro; if (fw) fw.hidden = !showF;
  if (fs) fs.innerHTML = showF ? '<button type="button" data-f="4" aria-pressed="' + (st.fmt === '4') + '" title="Cada voz en su pentagrama">' + pent(nSep) + '</button><button type="button" data-f="coro" aria-pressed="' + (st.fmt === 'coro') + '" title="Como en las partituras de coro: sopranos y contraltos en un pentagrama, tenores y bajos en otro">Coro · ' + pent(nCoro) + '</button>' : '';
  const vb = q('#pt-vwb'); if (vb && vb.parentNode) vb.parentNode.removeChild(vb);
  box.innerHTML = h; if (vb) box.appendChild(vb);
  qq('[data-vk]', box).forEach(b => b.onclick = () => { const k = +b.dataset.vk; if (k === st.cur) openVoiceMenu(k); else { setCur(k); st.sel = null; markSel(); drawRoll(); } });
  const ad = q('#pt-vadd', box); if (ad) ad.onclick = () => openVoiceRec(-1);
  if (fs) qq('[data-f]', fs).forEach(b => b.onclick = () => { if (st.fmt === b.dataset.f) return; st.fmt = b.dataset.f; savePrefs(); paintVoices(); render(); });
  paintMix();
}
/* Qué voces suenan: un botón por voz que se enciende o se apaga (doble toque: solo esa voz). Se guarda por cuerda, así no se descoloca al quitar voces */
const MIXSHORT = { S: 'S', A: 'A', T: 'T', B: 'B', L: 'Solo' }, MIXORD = { L: -1, S: 0, A: 1, T: 2, B: 3 };
function mixOvf() {
  const box = q('#pt-pmix'); if (!box || box.hidden) return;
  box.classList.toggle('ovf', box.scrollWidth - box.clientWidth - box.scrollLeft > 3);
}
function paintMix() {
  const box = q('#pt-pmix'); if (!box) return;
  if (!box.dataset.ovf) { box.dataset.ovf = 1; box.addEventListener('scroll', mixOvf, { passive: true }); window.addEventListener('resize', mixOvf); }
  requestAnimationFrame(mixOvf);
  const many = st.voices.length > 1; box.hidden = !many; if (!many) return;
  if (!st.pmute) st.pmute = {};
  const ks = vOrder();
  const none = ks.every(k => !st.pmute[st.voices[k].part]);
  box.innerHTML = '<button type="button" class="pt-mx pt-mxall" data-mx="all" aria-pressed="' + none + '" title="Que suenen todas">Todas</button>' +
    ks.map(k => { const p = st.voices[k].part, on = !st.pmute[p]; return '<button type="button" class="pt-mx" data-mx="' + p + '" aria-pressed="' + on + '" style="--vc:' + PARTS[p].color + '" title="' + escH(vLabel(k)) + (on ? ': suena' : ': callada') + ' (doble toque: solo esta voz)">' + MIXSHORT[p] + '</button>'; }).join('');
  qq('[data-mx]', box).forEach(b => {
    b.onclick = () => {
      const p = b.dataset.mx;
      if (p === 'all') st.pmute = {};
      else {
        const m = { ...st.pmute }; m[p] = !m[p];
        if (st.voices.every(v => m[v.part])) { say('Al menos una voz tiene que sonar.'); return; }
        st.pmute = m;
      }
      paintMix(); remix();
    };
    if (b.dataset.mx !== 'all') b.ondblclick = e => { e.preventDefault(); const p = b.dataset.mx; st.pmute = {}; st.voices.forEach(v => { if (v.part !== p) st.pmute[v.part] = true; }); paintMix(); remix(); };
  });
}
function openVoiceMenu(k) {
  if (typeof openSheet !== 'function' || isRO()) return;
  const v = st.voices[k];
  openSheet('<h2>' + escH(vLabel(k)) + '</h2><p class="muted">¿Qué voz es?</p><div class="seg" id="pt-mpart">' + PORDER.map(p => '<button type="button" data-p="' + p + '" aria-pressed="' + (v.part === p) + '">' + PARTS[p].name + '</button>').join('') + '</div>' +
    '<div class="rowx" style="margin-top:14px"><button class="btn" type="button" id="pt-mrec"><span class="pt-dot"></span>Volver a grabar esta voz</button><button class="btn ghost" type="button" id="pt-mdel">Quitar esta voz</button></div>' +
    '<div class="rowx" style="margin-top:10px"><button class="btn ghost" type="button" id="pt-mok">Cerrar</button></div>', box => {
    qq('#pt-mpart button', box).forEach(b => b.onclick = () => { v.part = b.dataset.p; qq('#pt-mpart button', box).forEach(x => x.setAttribute('aria-pressed', String(x === b))); box.querySelector('h2').textContent = vLabel(k); paintVoices(); render(); paintWbar(); });
    q('#pt-mrec', box).onclick = () => { closeSheet(); openVoiceRec(k); };
    const del = q('#pt-mdel', box);
    del.onclick = () => {
      if (!del.dataset.sure) { del.dataset.sure = '1'; del.textContent = 'Pulsa otra vez para quitarla'; return; }
      closeSheet(); removeVoice(k);
    };
    q('#pt-mok', box).onclick = closeSheet;
  });
}
function removeVoice(k, quiet) {
  stopPlay();
  const v = st.voices[k]; if (!v) return;
  if (v.audioURL) URL.revokeObjectURL(v.audioURL);
  st.voices.splice(k, 1);
  if (!st.voices.length) st.voices = [newVoice('S')];
  st.cur = Math.min(st.cur >= k && st.cur > 0 ? st.cur - 1 : st.cur, st.voices.length - 1);
  st.sel = null; st.undo = []; st.pmute = {};
  paintVoices(); paintAudio(); sync(); render(); if (!quiet) say('Voz quitada.');
}
/* Preparar la grabación de una voz nueva (target -1) o de una que ya existe */
function openVoiceRec(target) {
  if (!st.sc || !st.sc.events.length) { say('Primero graba, escribe o sube la primera voz.'); return; }
  if (!liveOK) { if (target < 0) { addWrittenVoice(nextPart()); say('Aquí no se puede usar el micrófono: escribe la voz a mano.'); } else say('Para grabar hace falta el micrófono: abre la app en Safari o Chrome.'); return; }
  if (rec.on) return;
  rec.plan = { target, part: target >= 0 ? st.voices[target].part : nextPart() };
  q('#pt-vh').textContent = target >= 0 ? 'Volver a grabar: ' + vLabel(target).toLowerCase() : 'Añadir una voz';
  paintPlan();
  q('#pt-live').hidden = false; sync();
  q('#pt-live').scrollIntoView({ behavior: 'smooth', block: 'center' });
}
function addWrittenVoice(part) {
  if (st.voices.length >= MAXV) return;
  stopWriting(); lockGrid();
  st.voices.push(newVoice(part)); st.undo = [];
  startWriting(st.voices.length - 1); paintVoices();
}
function paintPlan() {
  const voice = !!rec.plan, vw = q('#pt-vwrite'); if (vw) vw.parentNode.hidden = !voice || rec.plan.target >= 0;
  q('#pt-vset').hidden = !voice; q('#pt-metrol').hidden = voice; q('#pt-lcancel').hidden = !voice;
  if (voice) qq('#pt-vpart button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.p === rec.plan.part)));
}
function confirmNew(fn) {
  const own = !st.demo && st.voices.some(v => v.notes.some(n => !n.deleted));
  if (own) { if (st.svT) saveNow(); say('«' + st.title + '» queda guardada en «Mis partituras».'); }
  fn();
}

/* ---------- escribir a mano ---------- */
const s16Now = () => 60 / st.bpm / E.METERS[st.meter].beat;
/* La rejilla queda fija en el primer compás para que las notas no se muevan al escribir */
function lockGrid() {
  if (st.anchor.downbeat != null && st.anchor.fixed) return;
  const sc = st.sc;
  st.anchor = sc && sc.events.length ? { downbeat: sc.origin + sc.pickup * sc.s16, fixed: true } : { downbeat: st.anchor.downbeat != null ? st.anchor.downbeat : 0.5, fixed: true };
  st.auto = false;
}
const gridOrigin = () => st.anchor.downbeat - st.pickup * s16Now();
function wPos(k) {
  const v = st.voices[k], ev = st.sc && st.sc.voices && st.sc.voices[k] ? st.sc.voices[k].events : [];
  const last = ev.length ? Math.max(...ev.map(e => e.e)) : 0;
  return Math.max(last, v.wpos || 0);
}
/* Escribir «antes de una nota»: primero se rellena el hueco (silencios) que haya delante; si no cabe, lo de después se corre */
function insFor(k, t) {
  const ev = st.sc && st.sc.voices[k] ? st.sc.voices[k].events : [];
  const nxt = ev.filter(e => e.s >= t).sort((a, b) => a.s - b.s)[0], over = ev.find(e => e.s < t && e.e > t);
  return { k, start: t, pos: over ? over.e : t, limit: nxt ? nxt.s : Infinity, id: nxt ? nxt.id : null, hist: [] };
}
function startWriting(k) {
  if (rec.on || isRO()) return;
  if (st.chm) closeChords(); if (pr.on) closePrac();
  if (lyrOn) { lyrOn = false; q('#pt-lbar').hidden = true; q('#pt-lgo').hidden = false; }
  stopPlay();
  if (k != null && k !== st.cur) setCur(k);
  if (!isMulti() && st.clef === 'auto') st.clef = st.sc && st.sc.clef ? st.sc.clef : 'treble';
  if (st.key === 'auto') st.key = st.sc && st.sc.key ? st.sc.key.fifths : 0;
  render(); lockGrid();
  /* Con una nota seleccionada se escribe antes de ella (las siguientes se corren); si no, al final */
  const selEv = st.sel != null ? evOf(st.cur, st.sel) : null;
  if (selEv) { const prev = st.sc.voices[st.cur].events.filter(e => e.e <= selEv.s).sort((a, b) => b.e - a.e)[0]; wst.ins = insFor(st.cur, prev ? prev.e : 0); wst.ins.id = selEv.id; }
  else wst.ins = null;
  wst.on = true; wst.dot = false; wst.acc = null; st.sel = selEv ? selEv.id : null; st.msel = null;
  q('#pt-wbar').hidden = false; q('#pt-wgo').hidden = true; q('#pt-paper').classList.add('writing');
  sync(); render(); paintWbar();
  q('#pt-wbar').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function stopWriting() {
  if (!wst.on) return;
  wst.ins = null; st.sel = null;
  wst.on = false; q('#pt-wbar').hidden = true; q('#pt-wgo').hidden = false; q('#pt-paper').classList.remove('writing');
  const v = st.voices[st.cur];
  if (st.voices.length > 1 && v && !v.notes.some(n => !n.deleted)) { removeVoice(st.cur, true); return; }
  render();
}
/* Dónde cae una posición (en semicorcheas desde el principio): «compás 2, tiempo 3 y medio», «anacrusa, tiempo 4» */
function posText(pos) {
  const mt = E.METERS[st.meter], first = st.pickup > 0 ? st.pickup : mt.len;
  const fr = f => f < 0.01 ? '' : Math.abs(f - 0.5) < 0.01 ? ' y medio' : Math.abs(f - 0.25) < 0.01 ? ' y cuarto' : Math.abs(f - 0.75) < 0.01 ? ' y tres cuartos' : Math.abs(f - 1 / 3) < 0.01 ? ' y un tercio' : Math.abs(f - 2 / 3) < 0.01 ? ' y dos tercios' : ' y un poco';
  const beatTxt = inBar => { const b = inBar / mt.beat; return 'tiempo ' + (Math.floor(b + 1e-9) + 1) + fr(b - Math.floor(b + 1e-9)); };
  if (st.pickup > 0 && pos < first) return 'anacrusa, ' + beatTxt(mt.len - st.pickup + pos);
  const rel = pos - (st.pickup > 0 ? first : 0);
  return 'compás ' + (Math.floor(rel / mt.len) + 1) + ', ' + beatTxt(rel % mt.len);
}
function paintWbar() {
  if (!wst.on) return;
  qq('[data-fig]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.fig === wst.fig)));
  const dot = q('#pt-wdot'); dot.setAttribute('aria-pressed', String(wst.dot)); dot.disabled = wst.fig === 1;
  qq('[data-acc]').forEach(b => b.setAttribute('aria-pressed', String(wst.acc != null && +b.dataset.acc === wst.acc)));
  const multi = isMulti() || st.voices.length > 1;
  q('#pt-wclef').hidden = multi; q('#pt-wclef').value = st.clef === 'bass' ? 'bass' : 'treble';
  q('#pt-wpart').value = st.voices[st.cur].part;
  q('#pt-wkey').innerHTML = q('#pt-key').innerHTML.replace(/<option value="auto">[^<]*<\/option>/, ''); q('#pt-wkey').value = String(st.key);
  q('#pt-wmeter').value = st.meter;
  /* Dónde irá la próxima nota */
  if (wst.ins && wst.ins.k !== st.cur) { const ow = wst.ins.ow; wst.ins = insFor(st.cur, wst.ins.start); wst.ins.ow = ow; }
  const pos = wst.ins ? wst.ins.pos : wPos(st.cur), txt = posText(pos);
  const nx = wst.ins ? st.notes.find(n => n.id === wst.ins.id && !n.deleted) : null;
  q('#pt-wpos').textContent = (st.voices.length > 1 ? vLabel(st.cur) + ' · ' : '') + (wst.ins ? (nx && !wst.ins.ow ? 'escribiendo antes de ' + nm(nx.midi + st.transpose) + ' (en naranja): ' : 'escribiendo en: ') : 'próxima nota: ') + txt;
  q('#pt-wend').hidden = !wst.ins;
  paintWkeys(); paintCur();
}
/* Teclado horizontal para escribir: el registro depende de la voz o de la clave */
function paintWkeys() {
  const box = q('#pt-wkeys'); if (!box) return;
  const v = st.voices[st.cur], multi = st.voices.length > 1, part = PARTS[v.part] ? v.part : 'S', [tl, th] = TESS[part], col = PARTS[part].color;
  const lo = tl - 7, hi = th + 5;
  const tx = q('#pt-wtess'); if (tx) { tx.innerHTML = '<i style="background:' + hexA(col, 0.35) + ';border-color:' + col + '"></i>' + (part === 'L' ? 'Solista: de ' + noteOct(tl) + ' a ' + noteOct(th) + ' como orientación; cada solista tiene su tesitura.' : 'Tesitura habitual de ' + PARTS[part].name.toLowerCase() + ': de ' + noteOct(tl) + ' a ' + noteOct(th) + '. Las teclas de color están dentro.'); }
  const key = part + lo + '-' + hi; if (box.dataset.r === key) return; box.dataset.r = key;
  const BL = [1, 3, 6, 8, 10];
  let h = '<div class="pt-kb">', wi = 0;
  for (let m = lo; m <= hi; m++) {
    const pc = ((m % 12) + 12) % 12;
    if (BL.includes(pc)) continue;
    const inW = m >= tl && m <= th, inB = m + 1 >= tl && m + 1 <= th;
    h += '<button type="button" class="pt-kw' + (inW ? ' in' : '') + '" data-m="' + m + '"' + (inW ? ' style="background:' + hexA(col, 0.3) + '"' : '') + ' aria-label="' + escH(noteOct(m)) + (inW ? '' : ' (fuera de la tesitura)') + '">' + (pc === 0 ? '<span>Do' + (Math.floor(m / 12) - 1) + '</span>' : '') + '</button>';
    if (BL.includes(pc + 1) && m + 1 <= hi) h += '<button type="button" class="pt-kbk' + (inB ? ' in' : '') + '" data-m="' + (m + 1) + '" style="left:calc(' + (wi + 1) + ' * var(--kw) - var(--kb) / 2)' + (inB ? ';background:' + col : '') + '" aria-label="' + escH(noteOct(m + 1)) + (inB ? '' : ' (fuera de la tesitura)') + '"></button>';
    wi++;
  }
  box.innerHTML = h + '</div>';
  box.style.setProperty('--n', wi);
  qq('[data-m]', box).forEach(b => b.onclick = () => { wAdd(+b.dataset.m); b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 140); });
  const mid = q('[data-m="' + (Math.round((tl + th) / 2) - (BL.includes(Math.round((tl + th) / 2) % 12) ? 1 : 0)) + '"]', box);
  if (mid) box.scrollLeft = Math.max(0, mid.offsetLeft - box.clientWidth / 2 + 17);
}
/* Añadir una nota (midi) o un silencio (null) al final de la voz activa */
function wAdd(midi) {
  const k = st.cur, v = st.voices[k]; if (!v) return;
  lockGrid();
  const ins = wst.ins && wst.ins.k === k ? wst.ins : null;
  const d = wst.fig * (wst.dot && wst.fig > 1 ? 1.5 : 1), pos = ins ? ins.pos : wPos(k), s16 = s16Now(), o = gridOrigin();
  pushUndo();
  let pisadas = 0;
  if (ins && ins.ow) {
    ins.hist.push({ pos: ins.pos, limit: ins.limit });
    (st.sc && st.sc.voices[k] ? st.sc.voices[k].events : []).filter(x => x.s < pos + d && x.e > pos).forEach(x => {
      const n = v.notes.find(y => y.id === x.id); if (!n) return;
      if (x.s < pos) { n.end = o + pos * s16 - 0.002; n.exact = true; } else { n.deleted = true; pisadas++; }
    });
    ins.pos += d;
  } else if (ins) {
    ins.hist.push({ pos: ins.pos, limit: ins.limit });
    const over = Math.max(0, pos + d - ins.limit);
    if (over > 0) {
      const after = new Set((st.sc && st.sc.voices[k] ? st.sc.voices[k].events : []).filter(x => x.s >= ins.limit).map(x => x.id));
      v.notes.forEach(x => { if (after.has(x.id)) { x.start += over * s16; x.end += over * s16; } });
      if (v.wpos && v.wpos >= ins.limit) v.wpos += over;
      ins.limit += over;
    }
    ins.pos += d;
  }
  if (midi != null) { st.wLastId = st.nextId; v.notes.push({ id: st.nextId++, start: o + pos * s16 + 0.002, end: o + (pos + d) * s16 - 0.002, midi, exact: true, hand: true }); beep(midi, Math.min(0.9, Math.max(0.25, d * s16))); }
  else say('Silencio de ' + figName(d) + ' puesto. La próxima nota irá en: ' + posText(pos + d) + '.');
  if (pisadas) say('No cabía en el silencio y ha pisado ' + (pisadas > 1 ? pisadas + ' notas' : 'una nota') + ' de detrás. «Borrar la última» lo deshace.');
  if (!ins) v.wpos = pos + d;
  if (st.grid === 2 && (pos % 2 || d % 2)) { st.grid = 1; savePrefs(); }
  wst.dot = false; wst.acc = null;
  if (st.demo) { st.demo = false; q('#pt-sample').hidden = true; }
  sync(); render(); paintWbar();
  const wp = q('#pt-wpos'); if (wp) { wp.classList.remove('flash'); void wp.offsetWidth; wp.classList.add('flash'); }
}
function wLetter(L) {
  const k = st.cur, v = st.voices[k]; if (!v) return;
  const NATV = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  /* La nota va a la octava más cercana a la anterior de esta voz; la primera, a la octava central de la voz */
  const alter = wst.acc != null ? wst.acc : ((st.sc && st.sc.key && st.sc.key.sig[L]) || 0);
  const last = wPrevMidi(st.cur);
  if (last == null) { const low = v.part === 'T' || v.part === 'B' || (!v.part && (st.sc && st.sc.voices[st.cur] && st.sc.voices[st.cur].clef) === 'bass'); wAdd(((low ? 48 : 60) + NATV[L] + alter) - st.transpose); return; }
  const ref = last + st.transpose; let best = null;
  for (let o = -1; o <= 9; o++) { const m = 12 * (o + 1) + NATV[L] + alter; if (best == null || Math.abs(m - ref) < Math.abs(best - ref)) best = m; }
  wAdd(best - st.transpose);
}
/* Altura de la nota escrita justo antes del punto de escritura (la última puesta, si es de esta voz) */
function wPrevMidi(k) {
  const v = st.voices[k], n = st.wLastId != null ? v.notes.find(x => x.id === st.wLastId && !x.deleted) : null; if (n) return n.midi;
  const ev = st.sc && st.sc.voices[k] ? st.sc.voices[k].events : [], pos = wst.ins && wst.ins.k === k ? wst.ins.pos : wPos(k);
  const prev = ev.filter(e => e.s < pos && e.midi != null).sort((a, b) => b.s - a.s)[0];
  return prev ? prev.midi - st.transpose : null;
}
function wOct(d) {
  const v = st.voices[st.cur], n = st.wLastId != null ? v.notes.find(x => x.id === st.wLastId && !x.deleted) : null;
  if (!n) { say('Las flechas cambian de octava la nota que acabas de poner.'); return; }
  pushUndo(); n.midi += d; render(); paintWbar(); beep(n.midi, 0.35);
}
function wBack() {
  const k = st.cur, v = st.voices[k]; if (!v) return;
  const ev = st.sc && st.sc.voices[k] ? st.sc.voices[k].events : [], last = ev.length ? Math.max(...ev.map(e => e.e)) : 0;
  if (wst.ins && wst.ins.k === k) {
    const h = wst.ins.hist.pop();
    if (!h) { say('Aquí no has escrito nada todavía. Para quitar notas que ya estaban, pulsa «Listo», tócalas y «Borrar».'); return; }
    if (st.undo.length) popUndo();
    wst.ins.pos = h.pos; wst.ins.limit = h.limit; render(); paintWbar(); return;
  }
  if ((v.wpos || 0) > last) { pushUndo(); v.wpos = last; render(); paintWbar(); return; }
  if (!ev.length) return;
  const lastEv = ev.reduce((a, b) => (b.s > a.s ? b : a));
  const n = v.notes.find(x => x.id === lastEv.id); if (!n) return;
  pushUndo(); n.deleted = true; v.wpos = lastEv.s; render(); paintWbar();
}
/* Tocar el pentagrama: la altura sale de la línea o el espacio tocado, con la armadura (y ♯ ♭ ♮ si se ha elegido) */
const TOPDN = { treble: 38, bass: 26, 'treble-8': 31 };
function wTap(e) {
  if (e.button > 0) return;
  const staffs = qq('#pt-score .abcjs-staff'); if (!staffs.length) return;
  let best = null, bd = Infinity;
  staffs.forEach(g => {
    const r = g.getBoundingClientRect(), sp = r.height / 4; if (!(sp > 0)) return;
    const top = r.top - 4 * sp, bot = r.bottom + 4 * sp, d = e.clientY < top ? top - e.clientY : e.clientY > bot ? e.clientY - bot : 0, mid = Math.abs(e.clientY - (r.top + r.bottom) / 2);
    if (d < bd || (d === bd && mid < best.mid)) { bd = d; best = { g, r, sp, mid }; }
  });
  if (!best || bd > 0) return;
  e.preventDefault(); e.stopPropagation();
  let k = st.cur, clef = st.sc && st.sc.clef || 'treble';
  if (st.lay && st.lay.order) {
    const vi = +((best.g.getAttribute('class') || '').match(/abcjs-v(\d+)/) || [0, 0])[1], first = st.lay.order[vi];
    const grp = (st.lay.groups || []).find(g => g.includes(first)) || [first];
    k = grp.includes(st.cur) ? st.cur : first; clef = st.lay.clefs[k] || 'treble';
    if (k !== st.cur) { setCur(k); paintWbar(); }
  }
  const step = Math.round((e.clientY - best.r.top) / (best.sp / 2)), dn = TOPDN[clef] - step;
  const letter = 'CDEFGAB'[((dn % 7) + 7) % 7], oct = Math.floor(dn / 7), NATV = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const alter = wst.acc != null ? wst.acc : ((st.sc && st.sc.key && st.sc.key.sig[letter]) || 0);
  const written = 12 * (oct + 1) + NATV[letter] + alter;
  const P = wst.ins && wst.ins.k === k ? wst.ins.pos : wPos(k), spot = tapSpot(k, e.clientX, best.r);
  if (spot != null && spot !== P) setWritePos(k, spot);
  wAdd(written - st.transpose);
}
function newWritten() {
  stopPlay(); if (rec.on) return;
  st.voices.forEach(v => { if (v.audioURL) URL.revokeObjectURL(v.audioURL); });
  if (st.svT) saveNow();
  st.voices = [newVoice('S')]; st.cur = 0; st.pmute = {};
  Object.assign(st, { sel: null, undo: [], pickup: 0, anchor: { downbeat: 0.5, fixed: true }, auto: false, demo: false, title: 'Mi partitura', lid: null, sid: null, mine: false, lock: false, lockBy: null, chords: [], key: st.key === 'auto' ? 0 : st.key, clef: st.clef === 'auto' ? 'treble' : st.clef });
  q('#pt-title').value = st.title; q('#pt-sample').hidden = true; status('');
  paintVoices(); paintAudio(); paintShare(); startWriting(0);
}
/* Cambiar el tempo de una partitura escrita a mano no debe cambiar las figuras: se reescalan los tiempos */
function rescaleHand(ob, nb) {
  if (!hasHand() || st.anchor.downbeat == null || ob === nb) return;
  const D = st.anchor.downbeat, f = ob / nb;
  st.voices.forEach(v => {
    v.notes.forEach(n => { n.start = D + (n.start - D) * f; n.end = D + (n.end - D) * f; });
    if (v.track) { v.track.t0 = D + (v.track.t0 - D) * f; v.track.hop *= f; }
    v.duration *= f; v.shift = D + ((v.shift || 0) - D) * f;
  });
  (st.chords || []).forEach(c => { c.t = D + (c.t - D) * f; });
}

/* ---------- letra ---------- */
let lyrOn = false;
function openLyr() {
  if (isRO()) return;
  if (st.chm) closeChords(); if (pr.on) closePrac();
  if (wst.on) stopWriting();
  lyrOn = true; q('#pt-lbar').hidden = false; q('#pt-lgo').hidden = true; if (st.view !== 'std') render();
  const ta = q('#pt-lyr'); ta.value = st.voices[st.cur].lyr || '';
  paintLyr(); q('#pt-lbar').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  setTimeout(() => { try { ta.focus({ preventScroll: true }); } catch (e) {} }, 250);
}
function closeLyr() { lyrOn = false; q('#pt-lbar').hidden = true; q('#pt-lgo').hidden = false; render(); }
function paintLyr() {
  if (!lyrOn) return;
  const k = st.cur, v = st.voices[k], ta = q('#pt-lyr');
  if (document.activeElement !== ta && ta.value !== (v.lyr || '')) ta.value = v.lyr || '';
  q('#pt-lvoice').textContent = st.voices.length > 1 ? vLabel(k) : '';
  const toks = lyrTokens(v.lyr), nNotes = st.sc && st.sc.voices[k] ? st.sc.voices[k].events.length : 0, nS = toks.length;
  q('#pt-lcount').textContent = !v.lyr || !v.lyr.trim() ? nNotes + ' notas en ' + (st.voices.length > 1 ? 'esta voz' : 'la partitura') + '.'
    : nS === nNotes ? '✓ ' + nS + ' sílabas para ' + nNotes + ' notas: cada nota tiene la suya.'
    : nS < nNotes ? nS + ' sílabas para ' + nNotes + ' notas: faltan ' + (nNotes - nS) + '.'
    : nS + ' sílabas para ' + nNotes + ' notas: sobran ' + (nS - nNotes) + ' (no se ven).';
  const src = st.voices.map((x, i) => i).filter(i => i !== k && st.voices[i].lyr && st.voices[i].lyr.trim()).sort((a, b) => PORDER.indexOf(st.voices[a].part) - PORDER.indexOf(st.voices[b].part))[0];
  const cb = q('#pt-lcopy'); cb.hidden = src == null || (v.lyr || '') === st.voices[src].lyr;
  if (src != null) { cb.textContent = 'Copiar la letra de ' + vLabel(src).toLowerCase(); cb.dataset.src = src; }
}
/* Corregir la sílaba de la nota seleccionada sin tocar el resto de la letra */
function sylOfSel() {
  const k = st.cur, v = st.voices[k]; if (!v || !v.lyr || st.sel == null || !st.sc) return null;
  const ev = st.sc.voices[k].events, i = ev.findIndex(e => e.id === st.sel); if (i < 0) return null;
  const t = lyrTokens(v.lyr)[i]; return t ? Object.assign({ i }, t) : { i, k: 'none' };
}
function setSyl(val) {
  const t = sylOfSel(); if (!t || t.k !== 'syl') return;
  const v = st.voices[st.cur], clean = String(val).replace(/[-_*\s]+/g, '+').replace(/^\++|\++$/g, '');
  if (!clean) return;
  ownScore(); v.lyr = v.lyr.slice(0, t.a) + clean + v.lyr.slice(t.b);
  clearTimeout(st.lyT); st.lyT = setTimeout(render, 200);
}

/* ---------- ajustes ---------- */
function sync() {
  q('#pt-bpm').value = Math.round(st.bpm); q('#pt-metro').checked = st.metro;
  qq('#pt-meter button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === st.meter)));
  qq('#pt-grid button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.g === st.grid)));
  qq('#pt-fill button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === st.fill)));
  qq('#pt-qs button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.q === st.qs)));
  q('#pt-trim').checked = !!st.trim;
  qq('#pt-clef button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === st.clef)));
  q('#pt-key').value = String(st.key); q('#pt-trans').value = String(st.transpose);
  const mt = E.METERS[st.meter], unit = mt.beat === 6 ? 2 : 4, nmz = mt.beat === 6 ? ['corchea', 'corcheas'] : ['tiempo', 'tiempos'];
  let h = '<option value="0">Sin anacrusa</option>';
  for (let v = unit; v < mt.len; v += unit) h += '<option value="' + v + '">' + v / unit + ' ' + (v / unit > 1 ? nmz[1] : nmz[0]) + '</option>';
  q('#pt-pick').innerHTML = h; if (st.pickup >= mt.len || st.pickup % unit) st.pickup = 0; q('#pt-pick').value = String(st.pickup);
  if (!rec.on) q('#pt-lsub').textContent = rec.plan ? 'Tempo ' + Math.round(st.bpm) + ' · compás ' + st.meter + ', los de la partitura.'
    : 'Tempo ' + Math.round(st.bpm) + ' · compás ' + st.meter + ' (cámbialos abajo, en «Ritmo»). Con metrónomo, usa auriculares para que el clic no se grabe. Con bandurria, guitarra u otro instrumento suele salir mejor grabar con la grabadora del móvil y subir el audio: el móvil trata el micrófono de una web como si fuera una llamada.' + (st.voices.length > 1 ? ' Grabar aquí empieza una partitura nueva (la actual queda en «Mis partituras»); para añadir una voz usa «Añadir voz».' : '');
}
const setBpm = v => { const nb = Math.max(30, Math.min(260, v)); rescaleHand(st.bpm, nb); st.bpm = nb; st.auto = false; sync(); render(); paintWbar(); };
function setMeter(m) {
  if (m === st.meter) return;
  const was6 = st.meter === '6/8', is6 = m === '6/8';
  st.meter = m; st.pickup = 0;
  if (was6 !== is6) {
    if (st.auto && st.notes.length) { const t = E.estimateTempo(st.notes.filter(n => !n.deleted), is6); st.bpm = t.bpm; st.anchor = { phase: t.phase }; }
    else st.bpm = Math.round(is6 ? st.bpm / 1.5 : st.bpm * 1.5);
  }
  sync(); render();
}

/* ---------- marcar el pulso ---------- */
let taps = [], tapOn = false, tapMO = null;
function closeTap() {
  if (!tapOn) return; tapOn = false; const au = q('#pt-orig'); if (au) au.pause();
  if (tapMO) { tapMO.disconnect(); tapMO = null; }
  try { if (typeof closeSheet === 'function' && !q('#sheet').hidden) closeSheet(); } catch (e) {}
}
function tapNow() {
  const au = q('#pt-orig'); if (!tapOn || au.paused) return;
  taps.push(au.currentTime); const pad = q('#pt-tappad'); if (pad) { pad.classList.add('on'); setTimeout(() => pad.classList.remove('on'), 90); }
  const r = E.tapTempo(taps), info = q('#pt-tapinfo'), ok = q('#pt-tapok');
  if (info) info.textContent = r ? 'Tempo: ' + r.bpm + ' · sigue tocando para afinarlo' : 'Faltan ' + Math.max(1, 4 - taps.length) + ' toques';
  if (ok) ok.disabled = !r;
}
function openTap() {
  if (!st.audioURL || typeof openSheet !== 'function') return;
  stopPlay(); taps = []; tapOn = true;
  openSheet('<h2>Marca el pulso</h2><p class="muted">Toca el botón (o la barra espaciadora) en cada pulso mientras suena tu grabación.</p>' +
    '<button type="button" class="pt-tap" id="pt-tappad">Toca aquí</button><p id="pt-tapinfo">Faltan 4 toques</p>' +
    '<div class="rowx"><button class="btn ghost" type="button" id="pt-tapno">Cancelar</button><button class="btn" type="button" id="pt-tapok" disabled>Aplicar</button></div>', box => {
    q('#pt-tappad', box).addEventListener('pointerdown', e => { e.preventDefault(); tapNow(); });
    q('#pt-tappad', box).addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapNow(); } });
    q('#pt-tapno', box).onclick = closeTap;
    q('#pt-tapok', box).onclick = () => {
      let r = E.tapTempo(taps); if (!r) return;
      if (st.meter === '6/8' && r.bpm > 100) r = { bpm: Math.round(r.bpm / 3), phase: r.phase };
      st.bpm = r.bpm; st.anchor = { phase: r.phase + (st.voices[st.cur].shift || 0) }; st.auto = false; closeTap(); sync(); render(); say('Tempo aplicado: ' + r.bpm);
    };
  }, true);
  tapMO = new MutationObserver(() => { if (q('#sheet').hidden) closeTap(); });
  tapMO.observe(q('#sheet'), { attributes: true, attributeFilter: ['hidden'] });
  const au = q('#pt-orig'); au.currentTime = 0; au.play().catch(() => {});
}

/* ---------- descargas ---------- */
const slug = () => (st.title || 'partitura').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase().slice(0, 60) || 'partitura';
async function save(name, data, mime) {
  try {
    if (window.claude && typeof window.claude.use === 'function') {
      const dl = await window.claude.use('downloads');
      if (dl) { await dl.save({ filename: name, data }); say('Guardado: ' + name); return; }
      say('Las descargas no están disponibles en esta vista.'); return;
    }
  } catch (e) {
    if (e && e.code === 'declined') return;
    say(e && e.code === 'host_unavailable' ? 'Aquí no se pueden guardar archivos: abre la app en el navegador o en un ordenador.' : 'No se ha podido guardar el archivo.'); return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: mime })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 3000);
}
function saveZip() {
  const sc = st.sc; if (!sc || !sc.events.length) { say('Todavía no hay notas que guardar.'); return; }
  const lay = st.lay ? Object.assign({}, st.lay, { per: 4 }) : null;
  const lyr = st.lyr || lyrAll(sc);
  save(slug() + '.zip', E.zip([{ name: slug() + '.musicxml', data: E.toMusicXML(sc, lay, lyr, st.tab ? { k: st.tab.k, inst: st.tinst } : null) }, { name: slug() + '.mid', data: E.toMIDI(sc, lay, st.qs) }, { name: slug() + '.abc', data: lay ? E.toABC(sc, lay, lyr).abc : st.abc }]), 'application/zip');
}
function openPdf() {
  const sc = st.sc; if (!sc || !sc.events.length || !window.ABCJS) { say('Todavía no hay notas que guardar.'); return; }
  if (typeof openSheet !== 'function') { savePdf(); return; }
  const seg = (k, opts, cur) => '<div class="seg" role="group">' + opts.map(([v, t]) => '<button type="button" data-' + k + '="' + v + '" aria-pressed="' + (v === cur) + '">' + t + '</button>').join('') + '</div>';
  openSheet('<h2>Descargar PDF</h2>' +
    '<p class="pt-l">Orientación de la hoja</p>' + seg('po', [['v', 'Vertical'], ['a', 'Apaisada']], st.pdfO) +
    '<p class="pt-l">Tamaño de las notas</p>' + seg('ps', [['n', 'Normal'], ['c', 'Compacto']], st.pdfS) +
    '<p class="muted" id="pt-pdfh"></p>' +
    '<div class="rowx"><button class="btn" type="button" id="pt-pdfgo">Descargar PDF</button><button class="btn ghost" type="button" id="pt-pdfno">Cancelar</button></div>', box => {
    const hint = () => { q('#pt-pdfh', box).textContent = (st.pdfO === 'a' ? 'Apaisada: líneas más largas (unos ' + pdfPer() + ' compases) pero menos líneas por hoja.' : 'Vertical: unos ' + pdfPer() + ' compases por línea.') + (st.pdfS === 'c' ? ' Compacto: notas un 20 % más pequeñas, caben más compases por hoja.' : ''); };
    qq('[data-po]', box).forEach(b => b.onclick = () => { st.pdfO = b.dataset.po; qq('[data-po]', box).forEach(x => x.setAttribute('aria-pressed', String(x === b))); savePrefs(); hint(); });
    qq('[data-ps]', box).forEach(b => b.onclick = () => { st.pdfS = b.dataset.ps; qq('[data-ps]', box).forEach(x => x.setAttribute('aria-pressed', String(x === b))); savePrefs(); hint(); });
    q('#pt-pdfno', box).onclick = closeSheet; q('#pt-pdfgo', box).onclick = () => { closeSheet(); savePdf(); }; hint();
  });
}
/* Medidas de la hoja (en puntos) y de la partitura (en unidades del SVG) según orientación y tamaño */
function pdfGeo() {
  const L = st.pdfO === 'a', PW = L ? 841.89 : 595.28, PH = L ? 595.28 : 841.89, M = 42, u = st.pdfS === 'c' ? 0.64 : 0.8;
  const W = PW - 2 * M, VW = W / u, S = Math.floor(VW - 8);
  return { L, PW, PH, M, u, W, VW, S };
}
const pdfPer = () => Math.max(2, Math.floor(pdfGeo().S / 150));
async function savePdf() {
  const sc = st.sc; if (!sc || !sc.events.length || !window.ABCJS) { say('Todavía no hay notas que guardar.'); return; }
  const btn = q('#pt-dlb'), lab = q('#pt-dlbt'); btn.disabled = true; lab.textContent = 'Preparando el PDF…';
  const boxes = [];
  try {
    if (!window.jspdf) await loadJS(LIB('jspdf-2.5.1.umd.min.js'));
    if (!window.svg2pdf) await loadJS(LIB('svg2pdf-2.2.3.umd.min.js'));
    const G = pdfGeo(), per = pdfPer();
    /* Si se está viendo la tablatura, el PDF sale igual (tablatura sola o pentagrama y tablatura) */
    const tv = !!st.tab, tO = tv ? tabOpts(sc, tabPer(0, sc, per)) : null, tabAt = p => E.toTab(sc, tO.k, Object.assign({}, tO.o, { per: p }));
    let tb = tv ? tabAt(tO.o.per) : null;
    const pdfAbc = (tv ? tb.abc : st.lay ? E.toABC(sc, Object.assign({}, st.lay, { per }), st.lyr).abc : st.abc).replace(/^Q:.*\n/m, '');
    const draw = sw => {
      const box = document.createElement('div'); box.style.cssText = 'position:absolute;left:-10000px;top:0;width:' + Math.ceil(G.VW + 40) + 'px;background:#fff;color:#000';
      document.body.appendChild(box); boxes.push(box);
      const po = { oneSvgPerLine: true, staffwidth: sw, paddingleft: 0, paddingright: 0, paddingtop: 6, paddingbottom: 6 };
      if (!st.lay && !tv) po.wrap = { minSpacing: 1.6, maxSpacing: 2.6, preferredMeasuresPerLine: per };
      const tunes = ABCJS.renderAbc(box, pdfAbc, po); if (tv) tabPost(tunes[0], tb, '#fff', box);
      return [...box.querySelectorAll('svg')];
    };
    /* Hasta dónde llega de verdad cada línea: los nombres de las voces y las notas muy seguidas pueden pasarse del ancho pedido
       (antes se cortaba por la derecha y se perdía la barra final) */
    const right = svg => { try { const b = svg.getBBox(), vb = svg.viewBox.baseVal; return b.x + b.width - vb.x; } catch (e) { return G.S; } };
    let svgs = draw(G.S);
    /* Si alguna línea no cabe ni de lejos, menos compases por línea (con varias voces, que es donde los fijamos nosotros) */
    for (let tries = 0, p2 = tv ? tO.o.per : per; (st.lay || tv) && tries < 4 && p2 > (tv ? 1 : 2) && Math.max(...svgs.slice(1).map(right)) > G.S * 1.2; tries++) {
      p2--; boxes.forEach(b => b.remove()); boxes.length = 0;
      if (tv) tb = tabAt(p2);
      const abc2 = (tv ? tb.abc : E.toABC(sc, Object.assign({}, st.lay, { per: p2 }), st.lyr).abc).replace(/^Q:.*\n/m, '');
      const box = document.createElement('div'); box.style.cssText = 'position:absolute;left:-10000px;top:0;width:' + Math.ceil(G.VW + 40) + 'px;background:#fff;color:#000';
      document.body.appendChild(box); boxes.push(box);
      const tunes = ABCJS.renderAbc(box, abc2, { oneSvgPerLine: true, staffwidth: G.S, paddingleft: 0, paddingright: 0, paddingtop: 6, paddingbottom: 6 }); if (tv) tabPost(tunes[0], tb, '#fff', box);
      svgs = [...box.querySelectorAll('svg')];
    }
    const doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4', orientation: G.L ? 'landscape' : 'portrait' });
    const top = G.M, bottom = G.PH - G.M - 14;
    let y = top;
    for (const svg of svgs) {
      svg.querySelectorAll('text, tspan').forEach(t => { if (/[♯♭\u200b]/.test(t.textContent) && !t.children.length) t.textContent = t.textContent.replace(/♯/g, '#').replace(/♭/g, 'b').replace(/\u200b/g, ''); });
      /* svg2pdf no entiende «transform» en el estilo (con transform-origin): el «8» de la clave de tenor salía fuera de sitio */
      svg.querySelectorAll('[style*="transform"]').forEach(el => {
        const sty = el.getAttribute('style') || '', m = sty.match(/transform:\s*scale\(\s*([-\d.e]+)\s*(?:,\s*([-\d.e]+))?\s*\)/), o = sty.match(/transform-origin:\s*([-\d.e]+)(?:px)?\s+([-\d.e]+)(?:px)?/);
        if (!m) return;
        const sx = +m[1], sy = m[2] != null ? +m[2] : sx, ox = o ? +o[1] : 0, oy = o ? +o[2] : 0;
        el.setAttribute('transform', 'translate(' + ox + ' ' + oy + ') scale(' + sx + ' ' + sy + ') translate(' + (-ox) + ' ' + (-oy) + ')');
        el.setAttribute('style', sty.replace(/transform(-origin)?\s*:[^;]*;?/g, ''));
      });
      /* Cada línea entera dentro de los márgenes: si se pasa del ancho, esa línea se dibuja un poco más pequeña */
      let bb = null; try { bb = svg.getBBox(); } catch (e) {}
      const vb = svg.viewBox.baseVal, h = (vb && vb.height) || +svg.getAttribute('height') || 100, vx = Math.min(vb ? vb.x : 0, bb ? bb.x - 2 : 0), vy = vb ? vb.y : 0, vw = Math.max(G.S, bb ? bb.x + bb.width - vx : right(svg)) + 6;
      svg.setAttribute('viewBox', vx + ' ' + vy + ' ' + vw + ' ' + h); svg.setAttribute('width', vw); svg.setAttribute('height', h);
      let k = Math.min(G.u, G.W / vw); if (h * k > bottom - top) k = (bottom - top) / h;
      if (y + h * k > bottom && y > top) { doc.addPage(); y = top; }
      await doc.svg(svg, { x: G.M, y, width: vw * k, height: h * k }); y += h * k + 6;
    }
    const pages = doc.getNumberOfPages();
    for (let pgn = 1; pgn <= pages; pgn++) {
      doc.setPage(pgn); doc.setFontSize(8); doc.setTextColor(140);
      doc.text('Ensayo de bolsillo · Neshamá · Música con alma', G.M, G.PH - 20);
      if (pages > 1) doc.text(pgn + ' / ' + pages, G.PW - G.M, G.PH - 20, { align: 'right' });
    }
    doc.setPage(1); doc.setFontSize(10); doc.setTextColor(40); doc.text((st.meter === '6/8' ? 'Negra con puntillo' : 'Negra') + ' = ' + Math.round(st.bpm), G.M, G.M + 26);
    await save(slug() + '.pdf', doc.output('arraybuffer'), 'application/pdf');
  } catch (e) { say('No se ha podido crear el PDF. Prueba con el archivo MusicXML.'); }
  boxes.forEach(b => b.remove()); btn.disabled = false; lab.textContent = 'Descargar';
}

/* ---------- audio: la partitura sonando, en MP3 o WAV ---------- */
/* Dibuja el audio sin reproducirlo (más rápido que en tiempo real) con el instrumento elegido en «Suena» */
async function renderAudio(gains, speed, met, chords) {
  const sc = st.sc, s16 = sc.s16 / speed, evs = sc.events.filter(e => (gains[e.v] || 0) > 0); if (!evs.length) return null;
  if (chords && sc.chords && sc.chords.length) { gains = Object.assign({}, gains, { '-1': 0.58 }); evs.push(...chordEvents(sc)); }
  const se = stackEvents().map(e => Object.assign({}, e, { v: -2 })); if (se.length) { gains = Object.assign({}, gains, { '-2': 0.5 }); evs.push(...se); }
  const cl = met && met !== 'no' ? countLen(sc) : 0, endPos = Math.max(...evs.map(e => e.e));
  const useApp = appSnd(); let bk = null;
  if (useApp) { try { appWarm(); bk = S.cfg.snd; await loadBank(bk); } catch (e) {} }
  const sr = 44100, lead = 0.3, t0 = lead + cl * s16, dur = t0 + endPos * s16 + 2.6;
  const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, off = new OC(1, Math.ceil(dur * sr), sr);
  const comp = off.createDynamicsCompressor(); comp.threshold.value = -12; comp.ratio.value = 3; comp.attack.value = 0.003; comp.release.value = 0.2; comp.connect(off.destination);
  const master = off.createGain(); master.connect(comp);
  try {
    const R = typeof ROOMS === 'object' ? (ROOMS[S.cfg.room] || ROOMS.sala) : null;
    if (useApp && R && R.wet > 0 && typeof makeIR === 'function') { const cv = off.createConvolver(), wg = off.createGain(); cv.buffer = makeIR(R.dur); wg.gain.value = R.wet; master.connect(cv); cv.connect(wg); wg.connect(comp); master.gain.value = 1 - R.wet * 0.35; }
  } catch (e) {}
  const base = isMulti() ? 0.62 : 0.85;
  evs.forEach(ev => {
    const a = t0 + ev.s * s16, len = Math.max(0.1, (ev.e - ev.s) * s16 - 0.02), m = ev.midi - st.transpose, vel = base * gains[ev.v];
    if (useApp) {
      const o = noteBuf(m, bk), src = off.createBufferSource(), g = off.createGain(), v = vel * (o.gain || 1);
      src.buffer = o.buf; src.playbackRate.value = o.rate; g.gain.value = v; src.connect(g); g.connect(master);
      if (o.loop && len * o.rate > o.loop[1] - (o.off || 0) - 0.25) { src.loop = true; src.loopStart = o.loop[0]; src.loopEnd = o.loop[1]; }
      src.start(a, o.off || 0); g.gain.setValueAtTime(v, a + len); g.gain.setTargetAtTime(0.0001, a + len, 0.07); src.stop(a + len + 0.5);
    } else {
      const f = 440 * 2 ** ((m - 69) / 12), o1 = off.createOscillator(), g = off.createGain(), b = a + len;
      o1.type = 'triangle'; o1.frequency.value = f; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(0.3 * vel, a + 0.012); g.gain.exponentialRampToValueAtTime(0.14 * vel, Math.max(a + 0.03, b - 0.04)); g.gain.linearRampToValueAtTime(0, b);
      o1.connect(g); g.connect(master); o1.start(a); o1.stop(b + 0.02);
    }
  });
  if (cl) metroTimes(sc, -cl, 0).forEach(m => tickAt(off, comp, t0 + m.p * s16, m.acc, 0.5));
  if (met === 'all') metroTimes(sc, 0, endPos).forEach(m => tickAt(off, comp, t0 + m.p * s16, m.acc, 0.5));
  const buf = await off.startRendering(), x = buf.getChannelData(0);
  /* Volumen parejo entre pistas: el pico a -1 dB */
  let pk = 0; for (let i = 0; i < x.length; i++) { const v = Math.abs(x[i]); if (v > pk) pk = v; }
  if (pk > 0) { const k = 0.89 / pk; for (let i = 0; i < x.length; i++) x[i] *= k; }
  return { x, sr };
}
const wavBytes = (x, sr) => E.wav(x, sr).arrayBuffer().then(b => new Uint8Array(b));
async function mp3Bytes(x, sr, prog) {
  if (!window.lamejs) await loadJS(LIB('lame-1.2.1.min.js'));
  const enc = new window.lamejs.Mp3Encoder(1, sr, 128), N = 1152, out = []; let len = 0;
  const i16 = new Int16Array(N);
  for (let i = 0, c = 0; i < x.length; i += N, c++) {
    const n = Math.min(N, x.length - i), chunk = n === N ? i16 : new Int16Array(n);
    for (let j = 0; j < n; j++) { const v = x[i + j]; chunk[j] = v < -1 ? -32768 : v > 1 ? 32767 : v * 32767; }
    const b = enc.encodeBuffer(chunk); if (b.length) { out.push(new Uint8Array(b)); len += b.length; }
    if (c % 200 === 199) { if (prog) prog(i / x.length); await new Promise(r => setTimeout(r, 0)); }
  }
  const e = enc.flush(); if (e.length) { out.push(new Uint8Array(e)); len += e.length; }
  const all = new Uint8Array(len); let p = 0; out.forEach(a => { all.set(a, p); p += a.length; }); return all;
}
const audioBytes = (a, fmt, prog) => fmt === 'wav' ? wavBytes(a.x, a.sr) : mp3Bytes(a.x, a.sr, prog);
function openAudio() {
  const sc = st.sc; if (!sc || !sc.events.length) { say('Todavía no hay notas que escuchar.'); return; }
  if (typeof openSheet !== 'function') return;
  const many = isMulti(), seg = (k, opts, cur) => '<div class="seg" role="group">' + opts.map(([v, t]) => '<button type="button" data-' + k + '="' + v + '" aria-pressed="' + (String(v) === String(cur)) + '">' + t + '</button>').join('') + '</div>';
  const now = st.voices.map((v, k) => k).filter(k => whoOK(k) && st.voices[k].notes.some(n => !n.deleted)).map(k => vLabel(k).toLowerCase()).join(', ');
  const recs = st.voices.map((v, k) => k).filter(k => st.voices[k].audioURL);
  openSheet('<h2>Descargar audio</h2>' +
    '<p class="muted">Suena con: ' + escH(appSnd() ? sndName() : 'sonido sencillo') + (appSnd() ? ' (se cambia en «Suena»)' : '') + '.</p>' +
    (many ? '<p class="pt-l">Qué audio</p><div class="pt-aw">' +
      '<label class="pt-chk"><input type="radio" name="pt-aw" value="mine" checked> <span><b>Mi pista de ensayo</b>: <select id="pt-amine" aria-label="Qué voz">' + st.voices.map((v, k) => k).filter(k => st.voices[k].notes.some(n => !n.deleted)).map(k => '<option value="' + k + '"' + (k === st.cur ? ' selected' : '') + '>' + escH(vLabel(k)) + '</option>').join('') + '</select> fuerte y las demás bajitas. Un solo archivo, listo para escuchar.</span></label>' +
      '<label class="pt-chk"><input type="radio" name="pt-aw" value="now"> <span><b>Lo que suena ahora</b>: ' + escH(now) + '. Se elige con los botones S A T B de abajo.</span></label>' +
      '<label class="pt-chk"><input type="radio" name="pt-aw" value="pistas"> <span><b>Todas las pistas de ensayo</b>: una por voz y otra con todas, en un .zip.</span></label></div>' : '') +
    '<p class="pt-l">Formato</p>' + seg('af', [['mp3', 'MP3 (pesa poco)'], ['wav', 'WAV (máxima calidad)']], st.aFmt) +
    '<p class="pt-l">Velocidad</p>' + seg('as', [[1, 'Normal'], [0.75, 'Más lenta (75 %)']], st.aSpd) +
    '<p class="pt-l">Metrónomo</p>' + seg('am', [['no', 'Sin metrónomo'], ['cnt', 'Cuenta de entrada'], ['all', 'Todo el rato']], st.aMet) +
    (st.sc && st.sc.chords && st.sc.chords.length ? '<p class="pt-l">Acordes</p>' + seg('ac', [[0, 'Sin acordes'], [1, 'Con los acordes sonando']], st.pChd ? 1 : 0) : '') +
    '<div class="rowx"><button class="btn" type="button" id="pt-ago">Descargar</button><button class="btn ghost" type="button" id="pt-ano">Cerrar</button></div><p class="muted" id="pt-aprog" aria-live="polite"></p>' +
    (recs.length ? '<h3 class="pt-ah">Tus grabaciones</h3><p class="muted">Solo están mientras no cierres la app.</p>' + recs.map(k => '<div class="rowx pt-arec"><span>' + escH(vLabel(k)) + '</span><button class="btn ghost sm" type="button" data-rec="' + k + '" data-f="mp3">MP3</button><button class="btn ghost sm" type="button" data-rec="' + k + '" data-f="wav">WAV</button></div>').join('') : ''), box => {
    qq('[data-af]', box).forEach(b => b.onclick = () => { st.aFmt = b.dataset.af; qq('[data-af]', box).forEach(x => x.setAttribute('aria-pressed', String(x === b))); savePrefs(); });
    qq('[data-ac]', box).forEach(b => b.onclick = () => { st.pChd = b.dataset.ac === '1'; qq('[data-ac]', box).forEach(x => x.setAttribute('aria-pressed', String(x === b))); savePrefs(); const t = q('#pt-chd'); if (t) t.setAttribute('aria-pressed', String(st.pChd)); });
    qq('[data-am]', box).forEach(b => b.onclick = () => { st.aMet = b.dataset.am; qq('[data-am]', box).forEach(x => x.setAttribute('aria-pressed', String(x === b))); savePrefs(); });
    const ms = q('#pt-amine', box); if (ms) ms.onchange = () => { const r = q('input[name="pt-aw"][value="mine"]', box); if (r) r.checked = true; };
    qq('[data-as]', box).forEach(b => b.onclick = () => { st.aSpd = +b.dataset.as; qq('[data-as]', box).forEach(x => x.setAttribute('aria-pressed', String(x === b))); savePrefs(); });
    q('#pt-ano', box).onclick = closeSheet;
    const pr = q('#pt-aprog', box), busy = on => qq('button', box).forEach(b => { if (b.id !== 'pt-ano') b.disabled = on; });
    q('#pt-ago', box).onclick = async () => {
      const w = q('input[name="pt-aw"]:checked', box), mode = w ? w.value : 'now', fmt = st.aFmt, sp = st.aSpd, met = st.aMet, chd = !!st.pChd, ext = '.' + fmt, tag = sp < 1 ? ' (lenta)' : '';
      busy(true);
      try {
        if (mode === 'pistas') {
          const ks = st.voices.map((v, k) => k).filter(k => st.voices[k].notes.some(n => !n.deleted)), files = [], jobs = [...ks.map(k => ({ k })), { k: -1 }];
          for (let j = 0; j < jobs.length; j++) {
            const k = jobs[j].k, g = {}; ks.forEach(i => { g[i] = k < 0 || i === k ? 1 : 0.3; });
            pr.textContent = 'Preparando ' + (k < 0 ? 'todas las voces' : vLabel(k).toLowerCase()) + '… (' + (j + 1) + ' de ' + jobs.length + ')';
            const a = await renderAudio(g, sp, met, chd); if (!a) continue;
            files.push({ name: slug() + ' - ' + (k < 0 ? 'Todas' : vLabel(k)) + tag + ext, data: await audioBytes(a, fmt) });
          }
          pr.textContent = 'Guardando…';
          await save(slug() + ' - pistas de ensayo' + tag + '.zip', E.zip(files), 'application/zip');
        } else {
          const g = {}, mk = mode === 'mine' ? +(q('#pt-amine', box) || {}).value : -1;
          st.voices.forEach((v, k) => { g[k] = mode === 'mine' ? (k === mk ? 1 : 0.3) : whoOK(k) ? 1 : 0; });
          pr.textContent = 'Preparando el audio…';
          const a = await renderAudio(g, sp, met, chd); if (!a) { pr.textContent = 'No hay notas en las voces que suenan.'; busy(false); return; }
          const data = await audioBytes(a, fmt, f => { pr.textContent = 'Convirtiendo a MP3… ' + Math.round(f * 100) + ' %'; });
          await save(slug() + (mode === 'mine' && st.voices[mk] ? ' - ' + vLabel(mk) : '') + tag + ext, data, fmt === 'wav' ? 'audio/wav' : 'audio/mpeg');
        }
        pr.textContent = 'Listo.';
      } catch (e) { pr.textContent = 'No se ha podido crear el audio' + (fmt === 'mp3' ? ': prueba con WAV.' : '.'); }
      busy(false);
    };
    qq('[data-rec]', box).forEach(b => b.onclick = async () => {
      const k = +b.dataset.rec, v = st.voices[k], fmt = b.dataset.f; if (!v || !v.audioURL) return;
      busy(true); pr.textContent = 'Preparando tu grabación…';
      try {
        const ab = await (await fetch(v.audioURL)).arrayBuffer(), name = slug() + ' - grabación ' + vLabel(k).toLowerCase() + '.' + fmt;
        if (fmt === 'wav') await save(name, new Uint8Array(ab), 'audio/wav');
        else {
          const buf = await new Promise((ok, ko) => { const p2 = getCtx().decodeAudioData(ab.slice(0), ok, ko); if (p2 && p2.catch) p2.catch(ko); });
          await save(name, await mp3Bytes(buf.getChannelData(0), buf.sampleRate, f => { pr.textContent = 'Convirtiendo a MP3… ' + Math.round(f * 100) + ' %'; }), 'audio/mpeg');
        }
        pr.textContent = 'Listo.';
      } catch (e) { pr.textContent = 'No se ha podido preparar la grabación.'; }
      busy(false);
    });
  });
}

/* ---------- grabación en directo ---------- */
const rec = { on: false };
function clickAt(c, t, acc) {
  if (!rec.noise) { const b = c.createBuffer(1, Math.round(c.sampleRate * 0.025), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.004)); rec.noise = b; }
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = rec.noise; f.type = 'bandpass'; f.frequency.value = acc ? 2600 : 1800; g.gain.value = acc ? 1.2 : 0.6;
  s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
}
async function startLive() {
  stopWriting();
  const c = getCtx(); let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); }
  catch (e) { say('No se ha podido usar el micrófono. Revisa los permisos o sube una grabación.'); return; }
  stopPlay(); try { await c.resume(); } catch (e) {}
  if (rec.plan && st.anchor.downbeat == null) { render(); if (st.sc && st.sc.events.length) st.anchor = { downbeat: st.sc.origin + st.sc.pickup * st.sc.s16 }; render(); }
  Object.assign(rec, { on: true, c, stream, chunks: [], t0: null, trace: [] });
  const src = c.createMediaStreamSource(stream), sink = c.createGain(); sink.gain.value = 0; sink.connect(c.destination);
  try {
    const code = "class R extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0;this.t=0}process(i){const c=i[0]&&i[0][0];if(c){for(let k=0;k<c.length;k++){if(this.n===0)this.t=currentTime+k/sampleRate;this.b[this.n++]=c[k];if(this.n===2048){this.port.postMessage({t:this.t,d:this.b});this.b=new Float32Array(2048);this.n=0}}}return true}}registerProcessor('pt-rec',R)";
    if (!rec.mod) { await c.audioWorklet.addModule(URL.createObjectURL(new Blob([code], { type: 'application/javascript' }))); rec.mod = true; }
    rec.node = new AudioWorkletNode(c, 'pt-rec');
    rec.node.port.onmessage = e => { if (rec.t0 == null) rec.t0 = e.data.t; rec.chunks.push(e.data.d); };
  } catch (e) {
    rec.node = c.createScriptProcessor(2048, 1, 1);
    rec.node.onaudioprocess = e => { const d = e.inputBuffer.getChannelData(0); if (rec.t0 == null) rec.t0 = c.currentTime - d.length / c.sampleRate; rec.chunks.push(new Float32Array(d)); };
  }
  src.connect(rec.node); rec.node.connect(sink);
  rec.an = c.createAnalyser(); rec.an.fftSize = 2048; src.connect(rec.an); rec.src = src;
  const mt = E.METERS[st.meter], beat = 60 / st.bpm, per = mt.beat === 6 ? 2 : mt.num, plan = rec.plan, sc = st.sc;
  if (plan) {
    /* Otra voz: metrónomo siempre, uno o dos compases de entrada y, si se quiere, las demás voces sonando */
    const bars = sc.pickup > 0 ? 2 : 1, start = c.currentTime + 0.3, down = start + bars * per * beat, tOrigin = down - sc.pickup * sc.s16;
    Object.assign(rec, { metro: true, beat, per, down, voice: Object.assign({}, plan, { D: sc.origin + sc.pickup * sc.s16, origin: sc.origin }) });
    let i = 0, next = start; rec.iv = setInterval(() => { while (next < c.currentTime + 0.15) { clickAt(c, next, i % per === 0); i++; next += beat; } }, 25);
    const others = sc.events.filter(ev => ev.v !== plan.target);
    rec.endOthers = others.length ? tOrigin + Math.max(...others.map(e => e.e)) * sc.s16 : 0;
    if (q('#pt-vhear').checked && others.length) schedule(others, tOrigin, sc.s16, 0.6, true);
  } else {
    Object.assign(rec, { metro: st.metro, beat, per, down: c.currentTime + 0.25 + (st.metro ? per * beat : 0), voice: null, endOthers: 0 });
    if (st.metro) { let i = 0, next = c.currentTime + 0.25; rec.iv = setInterval(() => { while (next < c.currentTime + 0.15) { clickAt(c, next, i % per === 0); i++; next += beat; } }, 25); }
  }
  q('#pt-lset').hidden = true; q('#pt-vset').hidden = true; q('#pt-lrun').hidden = false;
  liveLoop();
}
function liveLoop() {
  if (!rec.on) return;
  const c = rec.c, now = c.currentTime, buf = new Float32Array(rec.an.fftSize); rec.an.getFloatTimeDomainData(buf);
  const dec = c.sampleRate > 30000 ? 2 : 1, x = new Float32Array(buf.length / dec); for (let i = 0; i < x.length; i++) x[i] = buf[i * dec];
  const p = E.pitchOnce(x, c.sampleRate / dec);
  if (now < rec.down && rec.metro) { const left = Math.floor((rec.down - now) / rec.beat); q('#pt-lnote').textContent = String(((rec.per - 1 - left) % rec.per + rec.per) % rec.per + 1); q('#pt-lclock').textContent = 'Prepárate…'; }
  else { const s = Math.max(0, now - rec.down); q('#pt-lnote').textContent = p ? nm(p.midi) : '–'; q('#pt-lclock').textContent = '● ' + Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); if (s > 180) { stopLive(); return; } }
  if (rec.voice && rec.endOthers && now > rec.endOthers + 0.5 && !rec.endSaid) { rec.endSaid = true; q('#pt-lsub').textContent = 'Las demás voces ya han terminado: cuando acabes, pulsa «Parar y escribir».'; }
  rec.trace.push([now, p ? p.midi : null]); while (rec.trace.length && rec.trace[0][0] < now - 8) rec.trace.shift();
  const cv = q('#pt-trace'), dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
  const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = ORANGE;
  const ms = rec.trace.filter(t => t[1] != null).map(t => t[1]), lo = Math.min(...ms, 60) - 4, hi = Math.max(...ms, 72) + 4;
  rec.trace.forEach(([t, m]) => { if (m != null) g.fillRect(W - (now - t) / 8 * W, H - 4 - (m - lo) / (hi - lo) * (H - 8), 3, 3); });
  requestAnimationFrame(liveLoop);
}
async function stopLive(discard) {
  if (!rec.on) return; rec.on = false; clearInterval(rec.iv); stopPlay(); rec.endSaid = false;
  try { rec.src.disconnect(); rec.node.disconnect(); } catch (e) {}
  rec.stream.getTracks().forEach(t => t.stop());
  q('#pt-lset').hidden = false; q('#pt-lrun').hidden = true; q('#pt-live').hidden = true;
  const vp = rec.voice; rec.voice = null; rec.plan = null; paintPlan(); sync();
  if (discard) return;
  const c = rec.c, total = rec.chunks.reduce((a, b) => a + b.length, 0);
  if (total < c.sampleRate * 0.5) { say('La grabación es demasiado corta.'); return; }
  const ab = c.createBuffer(1, total, c.sampleRate), d = ab.getChannelData(0); let o = 0; rec.chunks.forEach(ch => { d.set(ch, o); o += ch.length; });
  status('Preparando la grabación…');
  const x = await toMono22k(ab, 240);
  /* Retraso de los auriculares o altavoces: el «Ajuste de retraso» de la app si está calibrado; si no, lo que diga el navegador */
  let lat = Math.min(0.15, (c.outputLatency || 0) + (c.baseLatency || 0) + 0.01);
  try { if (typeof S === 'object' && S.cfg && S.cfg.calibrated) lat = Math.max(0, Math.min(0.45, S.cfg.calib / 1000 + 0.01)); } catch (e) {}
  if (vp) { await addVoiceFromRec(x, Object.assign(vp, { downRec: rec.down - rec.t0 + lat })); return; }
  const info = { title: 'Mi melodía' };
  if (rec.metro) { info.anchor = { downbeat: rec.down - rec.t0 + lat }; info.bpm = st.bpm; }
  await runAnalysis(x, info);
}

/* ---------- Mis partituras: se guardan en el dispositivo (solo notas y letra, nunca audio) ---------- */
const DOCK = 'neshama-partitura-doc', LIBK = 'neshama-partitura-lib';
function docOf() {
  return { v: 2, lock: !!st.lock, ch: (st.chords || []).map(c => [+c.t.toFixed(4), c.r, c.q || '', c.f || 0]), title: st.title, bpm: st.bpm, meter: st.meter, pickup: st.pickup, anchor: st.anchor, key: st.key, clef: st.clef, auto: !!st.auto, fmt: st.fmt, grid: st.grid, fill: st.fill, trim: st.trim, cur: st.cur,
    voices: st.voices.map(v => ({ p: v.part, s: +(v.shift || 0).toFixed(3), d: +(v.duration || 0).toFixed(2), w: v.wpos || 0, l: (v.lyr || '').slice(0, 6000),
      n: v.notes.filter(n => !n.deleted).map(n => [+n.start.toFixed(4), +n.end.toFixed(4), n.midi, (n.exact ? 1 : 0) | (n.hand ? 2 : 0) | ((n.fx || 0) & 60)]) })) };
}
/* Lee una partitura guardada (formato nuevo v2 o el antiguo v1) y la deja abierta */
function applyDoc(d) {
  if (!d || !Array.isArray(d.voices) || !d.voices.length) return false;
  const fin = x => isFinite(x) ? +x : null;
  const voices = d.voices.slice(0, MAXV).map(v => {
    const part = PARTS[v.p || v.part] ? (v.p || v.part) : 'S';
    const raw = Array.isArray(v.n) ? v.n.map(a => ({ start: fin(a[0]), end: fin(a[1]), midi: fin(a[2]), exact: !!(a[3] & 1), hand: !!(a[3] & 2), fx: (a[3] | 0) & 60 }))
      : (v.notes || []).map(n => ({ start: fin(n.start), end: fin(n.end), midi: fin(n.midi), exact: !!n.exact, hand: !!n.hand, fx: (n.fx | 0) & 60 }));
    return Object.assign(newVoice(part), { shift: +(v.s != null ? v.s : v.shift) || 0, duration: +(v.d != null ? v.d : v.duration) || 0, wpos: +(v.w != null ? v.w : v.wpos) || 0,
      lyr: typeof (v.l != null ? v.l : v.lyr) === 'string' ? String(v.l != null ? v.l : v.lyr).slice(0, 6000) : '',
      notes: raw.filter(n => n.start != null && n.end != null && n.midi != null && n.end > n.start && n.midi > 10 && n.midi < 120) });
  });
  if (!voices.some(v => v.notes.length)) return false;
  stopPlay();
  st.voices.forEach(v => { if (v.audioURL) URL.revokeObjectURL(v.audioURL); });
  voices.forEach(v => v.notes.forEach(n => { n.id = st.nextId++; }));
  st.voices = voices;
  Object.assign(st, { title: String(d.title || 'Mi partitura').slice(0, 120), bpm: Math.max(30, Math.min(260, +d.bpm || 100)), meter: E.METERS[d.meter] ? d.meter : '4/4', pickup: +d.pickup || 0,
    anchor: d.anchor && (isFinite(d.anchor.downbeat) || isFinite(d.anchor.phase)) ? d.anchor : { phase: 0 },
    key: d.key === 'auto' || d.key == null ? 'auto' : +d.key, clef: ['auto', 'treble', 'bass'].includes(d.clef) ? d.clef : 'auto', auto: !!d.auto,
    cur: Math.min(+d.cur || 0, voices.length - 1), sel: null, undo: [], demo: false, pmute: {}, lock: !!d.lock, lockBy: null, msel: null,
    chords: (Array.isArray(d.ch) ? d.ch : []).filter(a => Array.isArray(a) && isFinite(a[0]) && a[1] >= 0 && a[1] < 12 && QSUF[a[2] || ''] != null).slice(0, 2000).map(a => ({ t: +a[0], r: +a[1], q: a[2] || '', f: Math.sign(+a[3] || 0) })) });
  if (d.fmt === 'coro' || d.fmt === '4') st.fmt = d.fmt;
  if (d.grid === 1 || d.grid === 2) st.grid = d.grid;
  if (['auto', '0', '0.5', '1', '2'].includes(d.fill)) st.fill = d.fill;
  if (typeof d.trim === 'boolean') st.trim = d.trim;
  return true;
}
function libLoad() {
  try { const L = JSON.parse(localStorage.getItem(LIBK) || 'null'); if (L && Array.isArray(L.items)) return L; } catch (e) {}
  /* primera vez: la partitura que se guardaba sola pasa a ser la primera de «Mis partituras» */
  const L = { v: 1, cur: null, items: [] };
  try {
    const d = JSON.parse(localStorage.getItem(DOCK) || 'null');
    if (d && Array.isArray(d.voices) && d.voices.length) {
      const lid = 'l' + Date.now().toString(36); L.items.push({ lid, title: String(d.title || 'Mi partitura'), t: Date.now(), nv: d.voices.length, doc: d }); L.cur = lid;
      localStorage.setItem(LIBK, JSON.stringify(L)); localStorage.removeItem(DOCK);
    }
  } catch (e) {}
  return L;
}
function libSave(L) {
  try { localStorage.setItem(LIBK, JSON.stringify(L)); try { localStorage.removeItem(DOCK); } catch (e) {} return true; }
  catch (e) { if (!st.fullSaid) { st.fullSaid = true; say('No queda sitio en este dispositivo: borra alguna partitura en «Mis partituras».'); } return false; }
}
const newLid = () => 'l' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
function saveNow() {
  clearTimeout(st.svT); st.svT = null;
  if (st.demo || !st.voices.some(v => v.notes.some(n => !n.deleted))) return;
  const L = libLoad(), doc = docOf();
  if (!st.lid) st.lid = newLid();
  let it = L.items.find(x => x.lid === st.lid), fresh = false;
  if (!it) { it = { lid: st.lid }; L.items.unshift(it); fresh = true; }
  const same = !fresh && it.doc && JSON.stringify(it.doc) === JSON.stringify(doc) && it.sid === (st.sid || null);
  Object.assign(it, { title: st.title || 'Mi partitura', t: same ? (it.t || Date.now()) : Date.now(), nv: st.voices.filter(v => v.notes.some(n => !n.deleted)).length, sid: st.sid || null, mine: !!st.mine, doc, stale: false });
  L.cur = st.lid;
  libSave(L); paintLib(); if (!same) cloudSoon();
  if (fresh && L.items.filter(x => x.doc).length >= 2 && !cloudOK()) try { if (typeof NET === 'object' && NET.mode === 'gas' && typeof window.askJoin === 'function') setTimeout(() => window.askJoin('pt'), 900); } catch (e) {}
}
/* ---------- Mis partituras en la nube (para quien está apuntado) ----------
   Cada partitura se sube sola a su cuenta (solo notas, letra y ajustes; nunca grabaciones) y se abre desde cualquier móvil u ordenador
   entrando con el código. En cada partitura: u = de quién es la copia de la nube, cid = su número allí,
   ct = la versión de este móvil que ya se subió (reloj del móvil), st = la versión de la nube que tenemos (reloj del servidor). */
const cloudOK = () => { try { return typeof NET === 'object' && NET.mode === 'gas' && !!NET.registered && !!NET.uid && !!NET.token && typeof gas === 'function'; } catch (e) { return false; } };
let cloudT = null, cloudBusy = false, cloudLast = 0, cloudSaid = false;
const cloudDirty = it => !!it.doc && (!it.cid || (it.t || 0) > (it.ct || 0));
function cloudSoon() { if (!cloudOK()) return; clearTimeout(cloudT); cloudT = setTimeout(cloudPush, 3000); }
async function cloudPush() {
  if (!cloudOK()) return; if (cloudBusy) { cloudSoon(); return; } cloudBusy = true;
  const uid = NET.uid, tok = NET.token;
  try {
    for (const cid of (libLoad().gone || []).slice()) {
      let r; try { r = await gas('deleteMine', uid, tok, cid); } catch (e) { return; }
      if (r && r.ok) { const L2 = libLoad(); L2.gone = (L2.gone || []).filter(x => x !== cid); libSave(L2); } else return;
    }
    const todo = libLoad().items.filter(it => (!it.u || it.u === uid) && cloudDirty(it));
    for (const it0 of todo) {
      const json = JSON.stringify(it0.doc); if (json.length > 47000) continue;
      let r; try { r = await gas('saveMine', uid, tok, json, it0.cid || ''); } catch (e) { return; }
      if (!r || !r.ok) { if (r && r.reason === 'full' && !cloudSaid) { cloudSaid = true; say('Tu nube está llena (150 partituras): borra alguna en «Mis partituras».'); } return; }
      const L2 = libLoad(), it = L2.items.find(x => x.lid === it0.lid); if (!it) continue;
      Object.assign(it, { cid: r.cid, u: uid, ct: it0.t || 0, st: r.t || 0 }); libSave(L2);
    }
  } finally { cloudBusy = false; paintLib(); }
}
/* Trae la lista de la nube: las que faltan aquí aparecen en «Mis partituras» y se descargan al abrirlas */
async function cloudSync(force) {
  if (!cloudOK() || (!force && Date.now() - cloudLast < 60000)) return false; cloudLast = Date.now();
  const uid = NET.uid; let r; try { r = await gas('listMine', uid, NET.token); } catch (e) { return false; }
  if (!r || !r.ok) return false;
  const L = libLoad(), gone = new Set(L.gone || []), here = new Set(r.items.map(c => c.cid)); let ch = false;
  r.items.forEach(c => {
    if (gone.has(c.cid)) return;
    const it = L.items.find(x => x.cid === c.cid && x.u === uid);
    if (!it) { L.items.push({ lid: newLid(), cid: c.cid, u: uid, title: c.title, t: c.t, ct: c.t, st: c.t, nv: c.nv, doc: null }); ch = true; return; }
    if (c.t > (it.st || 0) + 1000 && !cloudDirty(it)) { Object.assign(it, { title: c.title, nv: c.nv, stale: true }); ch = true; }
  });
  /* borradas desde otro móvil: aquí siguen, pero ya sin copia en la nube */
  L.items.forEach(it => { if (it.u === uid && it.cid && !here.has(it.cid)) { if (it.doc) { it.cid = null; it.u = null; } else it.dead = true; ch = true; } });
  L.items = L.items.filter(it => !it.dead);
  if (ch) { L.items.sort((a, b) => (b.t || 0) - (a.t || 0)); libSave(L); paintLib(); }
  const op = L.items.find(x => x.lid === st.lid && x.stale && !st.demo);
  if (op) {
    let g = null; try { g = await gas('getMine', uid, NET.token, op.cid); } catch (e) {}
    const L2 = libLoad(), it2 = L2.items.find(x => x.lid === op.lid);
    if (g && g.ok && it2 && !cloudDirty(it2) && st.lid === op.lid && !wst.on && !rec.on) {
      Object.assign(it2, { doc: g.doc, title: g.title, t: Date.now(), ct: Date.now(), st: g.t, stale: false }); libSave(L2);
      if (applyDoc(g.doc)) { st.lid = op.lid; afterOpen(); say('Actualizada con los cambios hechos en otro dispositivo.'); }
    }
  }
  cloudPush(); return ch;
}
/* Abre una partitura que está (o se ha cambiado) en la nube */
async function openCloud(lid, btn) {
  const L = libLoad(), it = L.items.find(x => x.lid === lid); if (!it) return;
  if (it.doc && !it.stale) { closeSheet(); openLocal(lid); return; }
  if (btn) { btn.disabled = true; const sm = btn.querySelector('small'); if (sm) sm.textContent = 'Descargando de tu nube…'; }
  let g = null; if (cloudOK() && it.u === NET.uid) { try { g = await gas('getMine', NET.uid, NET.token, it.cid); } catch (e) { g = null; } }
  if (!g || !g.ok) {
    if (btn) btn.disabled = false;
    if (it.doc) { closeSheet(); openLocal(lid); say('Sin conexión con tu nube: se abre la copia de este dispositivo.'); }
    else say('Esta partitura está en tu nube: ábrela cuando tengas conexión.');
    return;
  }
  const L2 = libLoad(), it2 = L2.items.find(x => x.lid === lid); if (!it2) return;
  Object.assign(it2, { doc: g.doc, title: g.title, t: Date.now(), ct: Date.now(), st: g.t, stale: false }); libSave(L2);
  closeSheet(); openLocal(lid);
}
function saveDoc() { if (st.demo) return; clearTimeout(st.svT); st.svT = setTimeout(saveNow, 300); }
function loadDoc() {
  const L = libLoad(), it = L.items.find(x => x.lid === L.cur) || L.items[0];
  if (!it || !applyDoc(it.doc)) return false;
  st.lid = it.lid; st.sid = it.sid || null; st.mine = !!it.mine;
  return true;
}
/* Abrir otra partitura: la actual ya está guardada */
function afterOpen() {
  if (wst.on) stopWriting(); if (lyrOn) { lyrOn = false; q('#pt-lbar').hidden = true; q('#pt-lgo').hidden = false; }
  q('#pt-title').value = st.title; q('#pt-sample').hidden = true; status('');
  paintVoices(); paintAudio(); sync(); render(); paintShare();
  q('#pt-paper').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function openLocal(lid) {
  if (st.svT) saveNow();
  const L = libLoad(), it = L.items.find(x => x.lid === lid); if (!it) return;
  if (!applyDoc(it.doc)) { say('No se ha podido abrir esa partitura.'); return; }
  st.lid = it.lid; st.sid = it.sid || null; st.mine = !!it.mine; L.cur = lid; libSave(L);
  afterOpen();
}
const fmtDate = t => { try { return new Date(t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: new Date(t).getFullYear() === new Date().getFullYear() ? undefined : 'numeric' }); } catch (e) { return ''; } };
function paintLib() { const n = libLoad().items.length, b = q('#pt-nmine'); if (b) b.textContent = n ? String(n) : ''; }
function openMine() {
  if (typeof openSheet !== 'function') return;
  if (st.svT) saveNow();
  const L = libLoad(), cl = cloudOK(), uid = cl ? NET.uid : null, sinCuenta = !cl && typeof NET === 'object' && NET.mode === 'gas';
  const items = L.items.filter(it => it.doc || (cl && it.u === uid));
  const where = it => !cl ? '' : it.u !== uid ? 'solo en este dispositivo' : !it.doc ? '☁ en tu nube' : cloudDirty(it) ? 'subiendo a tu nube…' : '☁ guardada en tu nube';
  const li = items.map(it => '<li class="pt-li' + (it.lid === st.lid && !st.demo ? ' on' : '') + '"><button type="button" class="pt-lio" data-open="' + it.lid + '"><b>' + escH(it.title || 'Sin título') + '</b><small>' +
    escH([fmtDate(it.t), it.nv > 1 ? it.nv + ' voces' : '', it.sid ? (it.mine ? 'compartida con el grupo' : 'del grupo') : '', where(it), it.lid === st.lid && !st.demo ? 'abierta' : ''].filter(Boolean).join(' · ')) + '</small></button>' +
    '<button type="button" class="pt-lid" data-del="' + it.lid + '" aria-label="Borrar «' + escH(it.title || 'Sin título') + '»" title="' + (cl && it.u === uid && it.cid ? 'Borrar de este dispositivo y de tu nube' : 'Borrar de este dispositivo') + '">✕</button></li>').join('');
  openSheet('<h2>Mis partituras</h2>' +
    (cl ? '<p class="muted">Guardadas en tu cuenta: las abres desde cualquier móvil u ordenador entrando con tu código. Se guardan las notas, la letra y los ajustes; las grabaciones, no.</p>'
      : '<p class="muted">Guardadas solo en este dispositivo: las notas y la letra (las grabaciones no se guardan).</p>' +
        (sinCuenta && typeof window.openWelcome === 'function' ? '<div class="pt-join"><p>Para conservarlas en cualquier móvil u ordenador, apúntate con un apodo: sin email ni contraseña.</p><button class="btn sm" type="button" id="pt-ljoin">Apuntarme</button></div>' : '')) +
    (items.length ? '<ul class="pt-list">' + li + '</ul>' : '<p class="pt-empty2">Todavía no tienes ninguna. Graba, sube o escribe una melodía y se guardará aquí sola.</p>') +
    '<div class="rowx" style="margin-top:12px"><button class="btn ghost" type="button" id="pt-lnew">' + PEN + 'Nueva partitura a mano</button><button class="btn ghost" type="button" id="pt-lclose">Cerrar</button></div>', box => {
    qq('[data-open]', box).forEach(b => b.onclick = () => openCloud(b.dataset.open, b));
    const jb = q('#pt-ljoin', box); if (jb) jb.onclick = () => { closeSheet(); window.openWelcome('new'); };
    if (cl) cloudSync().then(ch => { if (ch && box.isConnected && q('#pt-lnew', box)) { closeSheet(); openMine(); } });
    qq('[data-del]', box).forEach(b => b.onclick = () => {
      if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Borrar'; b.classList.add('sure'); return; }
      const L2 = libLoad(), lid = b.dataset.del, gone = L2.items.find(x => x.lid === lid), inCloud = !!(gone && gone.cid && cl && gone.u === uid);
      if (inCloud) { L2.gone = (L2.gone || []).concat(gone.cid); setTimeout(cloudPush, 50); }
      L2.items = L2.items.filter(x => x.lid !== lid);
      if (L2.cur === lid) L2.cur = L2.items[0] ? L2.items[0].lid : null;
      libSave(L2); paintLib();
      if (lid === st.lid) { st.lid = null; st.sid = null; st.mine = false; closeSheet(); if (L2.cur) openLocal(L2.cur); else { st.demo = true; const d = E.demoAudio(SR); runAnalysis(d.x, { demo: true, title: 'Himno de la alegría', anchor: { phase: d.phase }, bpm: d.bpm }); } return; }
      b.closest('li').remove(); say(inCloud ? 'Partitura borrada de este dispositivo y de tu nube.' : 'Partitura borrada de este dispositivo.');
    });
    q('#pt-lnew', box).onclick = () => { closeSheet(); newWritten(); };
    q('#pt-lclose', box).onclick = closeSheet;
  });
}

/* ---------- partituras del grupo (en la hoja de Google del grupo) ---------- */
const netOK = () => { try { return typeof NET === 'object' && NET.mode === 'gas' && !!NET.uid && !!NET.token && !!NET.registered && !!NET.group && !(typeof isFreeG === 'function' && isFreeG()) && typeof gas === 'function'; } catch (e) { return false; } };
function netWhy() {
  try {
    if (typeof NET !== 'object' || NET.mode !== 'gas') return 'Las partituras del grupo se comparten desde la app: neshama-musica-con-alma.github.io';
    if (!NET.registered || !NET.uid) return 'Para compartir partituras con tu grupo, entra con tu código (Ajustes › Ranking del grupo).';
    if (typeof isFreeG === 'function' && isFreeG()) return 'Estás «Por libre»: únete a un grupo (Ajustes) para compartir partituras con él.';
  } catch (e) {}
  return 'Ahora mismo no hay conexión con el grupo. Prueba en un momento.';
}
const grpName = () => { try { return (NET.group && NET.group.name) || 'tu grupo'; } catch (e) { return 'tu grupo'; } };
const WHY = { token: 'No se ha podido comprobar tu código: vuelve a entrar en Ajustes.', free: 'Estás «Por libre»: únete a un grupo para compartir partituras.', size: 'La partitura es demasiado larga para compartirla.', full: 'El grupo ya tiene demasiadas partituras: borrad alguna.', missing: 'Esa partitura ya no está en el grupo.', notmine: 'Esa partitura la compartió otra persona.' };
/* Si el servidor de Google aún no tiene el código nuevo, responde «fn» */
const netErr = e => e && e.message === 'fn' ? 'El servidor del grupo aún no tiene esta función: hay que pegar el Code.gs nuevo en Apps Script.' : 'No hay conexión: prueba en un momento.';
function paintShare() {
  const b = q('#pt-share'); if (!b) return;
  b.lastChild.innerHTML = st.sid && st.mine ? 'Actualizar<span class="pt-long"> en el grupo</span>' : st.sid ? 'Compartir<span class="pt-long"> mi versión</span>' : 'Compartir<span class="pt-long"> con el grupo</span>';
}
async function shareNow(quiet) {
  if (!netOK()) { say(netWhy()); return false; }
  if (st.demo || !st.sc || !st.sc.events.length) { say('Primero graba, sube o escribe tu partitura.'); return false; }
  saveNow();
  const json = JSON.stringify(docOf());
  if (json.length > 47000) { say(WHY.size); return false; }
  const upd = !!(st.sid && st.mine), btn = q('#pt-share'); btn.disabled = true;
  try {
    const r = await gas('shareScore', NET.uid, NET.token, json, upd ? st.sid : '');
    if (!r || !r.ok) { say(WHY[r && r.reason] || 'No se ha podido compartir. Prueba en un momento.'); return false; }
    st.sid = r.sid; st.mine = true; saveNow(); paintShare(); paintRO();
    if (quiet !== true) say(r.updated ? 'Actualizada en ' + grpName() + '.' : 'Compartida con ' + grpName() + (st.lock ? ' y bloqueada: la pueden abrir, escuchar y descargar.' : ': ya la pueden abrir todos.'));
    return true;
  } catch (e) { say(netErr(e)); return false; }
  finally { btn.disabled = false; }
}
function askShare() {
  if (!netOK()) { say(netWhy()); return; }
  if (st.demo || !st.sc || !st.sc.events.length) { say('Primero graba, sube o escribe tu partitura.'); return; }
  if ((st.sid && st.mine) || typeof openSheet !== 'function') { shareNow(); return; }
  openSheet('<h2>' + (st.sid ? 'Compartir tu versión' : 'Compartir con ' + escH(grpName())) + '</h2><p class="muted">«' + escH(st.title) + '» aparecerá en «Del grupo» para todos los de ' + escH(grpName()) + ', con tu nombre. Podrán abrirla, escucharla y descargarla; sus cambios se quedan en su dispositivo.</p>' +
    '<p class="muted">Se comparten las notas, la letra y los ajustes. Las grabaciones no salen de tu dispositivo.</p>' +
    '<label class="pt-chk"><input type="checkbox" id="pt-slock" checked> <span>🔒 Bloquearla: los demás solo podrán escucharla, elegir voces y descargarla (tú sí podrás cambiarla). Se puede quitar luego.</span></label>' +
    '<div class="rowx"><button class="btn ghost" type="button" id="pt-sno">Cancelar</button><button class="btn" type="button" id="pt-sok">Compartir</button></div>', box => {
    q('#pt-sno', box).onclick = closeSheet; q('#pt-sok', box).onclick = () => { const lk = q('#pt-slock', box); st.lock = !!(lk && lk.checked); closeSheet(); if (st.sid && !st.mine) st.sid = null; shareNow(); };
  });
}
async function openGroup() {
  if (typeof openSheet !== 'function') return;
  if (!netOK()) { openSheet('<h2>Partituras del grupo</h2><p class="muted">' + escH(netWhy()) + '</p><div class="rowx"><button class="btn ghost" type="button" id="pt-gclose">Cerrar</button></div>', box => { q('#pt-gclose', box).onclick = closeSheet; }); return; }
  openSheet('<h2>Partituras de ' + escH(grpName()) + '</h2><p class="muted" id="pt-gst">Cargando…</p><ul class="pt-list" id="pt-glist"></ul><div class="rowx" style="margin-top:12px"><button class="btn ghost" type="button" id="pt-gclose">Cerrar</button></div>', async box => {
    q('#pt-gclose', box).onclick = closeSheet;
    let r;
    let err = null;
    try { r = await gas('listScores', NET.uid, NET.token); } catch (e) { r = null; err = e; }
    const stx = q('#pt-gst', box); if (!stx) return;
    if (!r || !r.ok) { stx.textContent = r ? (WHY[r.reason] || 'No se ha podido cargar.') : netErr(err); return; }
    stx.textContent = r.items.length ? 'Toca una para abrirla. Se abre la versión del grupo y se guarda en «Mis partituras»; tus cambios se quedan en tu dispositivo.' : 'Todavía nadie ha compartido ninguna. Abre una tuya y pulsa «Compartir con el grupo».';
    const ul = q('#pt-glist', box);
    ul.innerHTML = r.items.map(it => '<li class="pt-li"><button type="button" class="pt-lio" data-gopen="' + escH(it.sid) + '"><b>' + escH(it.title || 'Sin título') + '</b><small>' + escH([(it.mine ? 'tuya' : 'de ' + it.nick), fmtDate(it.t), it.nv > 1 ? it.nv + ' voces' : ''].filter(Boolean).join(' · ')) + '</small></button>' +
      (it.mine ? '<button type="button" class="pt-lid" data-gdel="' + escH(it.sid) + '" aria-label="Quitar «' + escH(it.title) + '» del grupo" title="Quitar del grupo">✕</button>' : '') + '</li>').join('');
    qq('[data-gopen]', ul).forEach(b => b.onclick = async () => {
      b.disabled = true; b.querySelector('small').textContent = 'Abriendo…';
      let g, er = null; try { g = await gas('getScore', NET.uid, NET.token, b.dataset.gopen); } catch (e) { g = null; er = e; }
      if (!g || !g.ok) { b.disabled = false; say(g ? (WHY[g.reason] || 'No se ha podido abrir.') : netErr(er)); return; }
      closeSheet(); openShared(g);
    });
    qq('[data-gdel]', ul).forEach(b => b.onclick = async () => {
      if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Quitar'; b.classList.add('sure'); return; }
      b.disabled = true;
      let g, er = null; try { g = await gas('deleteScore', NET.uid, NET.token, b.dataset.gdel); } catch (e) { g = null; er = e; }
      if (!g || !g.ok) { b.disabled = false; say(g ? (WHY[g.reason] || 'No se ha podido quitar.') : netErr(er)); return; }
      const sid = b.dataset.gdel; b.closest('li').remove(); say('Quitada del grupo. En tu dispositivo sigue en «Mis partituras».');
      const L = libLoad(); L.items.forEach(x => { if (x.sid === sid) { x.sid = null; x.mine = false; } }); libSave(L);
      if (st.sid === sid) { st.sid = null; st.mine = false; paintShare(); }
    });
  });
}
/* La partitura del grupo se guarda (o se refresca) en «Mis partituras» y se abre */
function openShared(g) {
  if (st.svT) saveNow();
  if (!applyDoc(g.doc)) { say('No se ha podido abrir esa partitura.'); return; }
  const L = libLoad(); let it = L.items.find(x => x.sid === g.sid);
  st.lid = it ? it.lid : null; st.sid = g.sid; st.mine = !!g.mine; st.lockBy = g.mine ? null : String(g.nick || '').slice(0, 40) || null;
  st.title = String(g.title || st.title);
  saveNow(); afterOpen();
  say('Abierta: ' + st.title + (g.mine ? '' : ' (de ' + g.nick + ')'));
}

/* ---------- montaje ---------- */
function bind() {
  q('#pt-title').value = st.title;
  q('#pt-file').onchange = e => { const f = e.target.files[0]; e.target.value = ''; confirmNew(() => loadFile(f)); };
  q('#pt-xml').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) confirmNew(() => importScore(f)); };
  const cap = q('#pt-cap'); if (cap) cap.onchange = e => { const f = e.target.files[0]; e.target.value = ''; confirmNew(() => loadFile(f)); };
  const lb = q('#pt-live-b'); if (lb) lb.onclick = () => { if (rec.on) return; const was = !!rec.plan; rec.plan = null; paintPlan(); q('#pt-live').hidden = was ? false : !q('#pt-live').hidden; sync(); };
  q('#pt-start').onclick = () => { if (rec.plan) startLive(); else confirmNew(startLive); }; q('#pt-stop').onclick = () => stopLive(false);
  q('#pt-lcancel').onclick = () => { rec.plan = null; paintPlan(); q('#pt-live').hidden = true; sync(); };
  qq('#pt-vpart button').forEach(b => b.onclick = () => { if (rec.plan) { rec.plan.part = b.dataset.p; paintPlan(); } });
  /* escribir a mano */
  q('#pt-wnew').onclick = () => { if (rec.on) return; confirmNew(newWritten); };
  q('#pt-lgo').onclick = openLyr; q('#pt-ldone').onclick = closeLyr;
  q('#pt-prgo').onclick = openPrac; q('#pt-pdone').onclick = closePrac;
  q('#pt-pstart').onclick = () => { if (pr.run) pracStop(true); else pracStart(); };
  q('#pt-pk').onchange = e => { pr.k = +e.target.value; pr.res = null; q('#pt-pres').textContent = ''; paintPrac(); render(); };
  q('#pt-pfrom').onchange = e => { pr.from = +e.target.value; };
  qq('[data-pv]').forEach(b => b.onclick = () => { pr.speed = +b.dataset.pv; paintPrac(); });
  q('#pt-poth').onclick = () => { pr.others = !pr.others; paintPrac(); };
  q('#pt-pgui').onclick = () => { pr.guide = !pr.guide; paintPrac(); };
  q('#pt-cgo').onclick = openChords; q('#pt-cdone').onclick = closeChords; q('#pt-cplay').onclick = play;
  q('#pt-cprev').onclick = () => moveC(-1); q('#pt-cnext').onclick = () => moveC(1); q('#pt-cdel').onclick = delChord; q('#pt-csug').onclick = suggestChords;
  qq('[data-cq]').forEach(b => b.onclick = () => setQual(b.dataset.cq));
  qq('[data-cn]').forEach(b => b.onclick = () => { try { S.cfg.nota = b.dataset.cn; saveCfg(); } catch (e) {} render(); paintCbar(); });
  q('#pt-mwrite').onclick = writeHere; q('#pt-mcopy').onclick = mCopy; q('#pt-mpaste').onclick = mPaste; q('#pt-mrep').onclick = mRepeat; q('#pt-mend').onclick = mAppend; q('#pt-mclear').onclick = mClear; q('#pt-mdelm').onclick = mDelete;
  q('#pt-mmore').onclick = () => { if (st.msel) { st.msel.b++; markSel(); } };
  q('#pt-mloop').onclick = () => {
    const m = st.msel; if (!m || !st.sc) return;
    const [A, Z] = mRange(m.k, m.a, m.b), a = mNum(m.a), b = mNum(m.b);
    st.msel = null; markSel(); startLoop(A, Z, a === b ? 'Compás ' + a : 'Compases ' + a + ' a ' + b);
  };
  q('#pt-bqstop').onclick = () => stopPlay();
  qq('[data-lr]').forEach(b => b.onclick = () => { st.lRate = +b.dataset.lr; savePrefs(); if (lp.on) { lp.rate = st.lRate; lp.ramp = st.lRamp && st.lRate < 1; } paintLoop(); if (lp.on) say('Desde la próxima vuelta, al ' + Math.round(st.lRate * 100) + ' %.'); });
  q('#pt-bqhi').onchange = e => { st.lHi = e.target.checked; savePrefs(); if (lp.on) loopRemix(); };
  q('#pt-bqramp').onchange = e => { st.lRamp = e.target.checked; savePrefs(); if (lp.on) lp.ramp = st.lRamp && lp.rate < 1; paintLoop(); };
  q('#pt-mallm').onclick = () => { const m = st.msel; if (!m || !st.sc || !st.sc.voices[m.k]) return; m.a = 0; m.b = st.sc.voices[m.k].measures.length - 1; markSel(); };
  q('#pt-m8u').onclick = () => mOct(12); q('#pt-m8d').onclick = () => mOct(-12); q('#pt-mless').onclick = () => { if (st.msel && st.msel.b > st.msel.a) { st.msel.b--; markSel(); } };
  q('#pt-mallv').onchange = () => { if (st.msel) st.msel.all = mAll(); markSel(); };
  q('#pt-wundo').onclick = () => q('#pt-undo').click();
  q('#pt-wset').onclick = () => { const w = q('#pt-wsets'), o = w.hidden; w.hidden = !o; q('#pt-wset').setAttribute('aria-expanded', String(o)); };
  q('#pt-mine').onclick = openMine; q('#pt-grp').onclick = openGroup; q('#pt-share').onclick = askShare; q('#pt-lock').onclick = toggleLock; q('#pt-rocopy').onclick = makeCopy;
  q('#pt-lyr').oninput = e => { ownScore(); st.voices[st.cur].lyr = e.target.value; clearTimeout(st.lyT); st.lyT = setTimeout(() => { render(); }, 250); };
  q('#pt-lcopy').onclick = e => { ownScore(); const src = +e.currentTarget.dataset.src, v = st.voices[st.cur]; if (!st.voices[src]) return; v.lyr = st.voices[src].lyr; q('#pt-lyr').value = v.lyr; render(); say('Letra copiada de ' + vLabel(src).toLowerCase()); };
  q('#pt-esyl').oninput = e => setSyl(e.target.value);
  q('#pt-esyl').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } };
  q('#pt-wgo').onclick = () => startWriting();
  q('#pt-wend').onclick = () => { wst.ins = null; st.sel = null; markSel(); paintWbar(); };
  q('#pt-wdone').onclick = stopWriting;
  qq('[data-fig]').forEach(b => b.onclick = () => { wst.fig = +b.dataset.fig; if (wst.fig === 1) wst.dot = false; paintWbar(); });
  q('#pt-wdot').onclick = () => { wst.dot = !wst.dot; paintWbar(); };
  qq('[data-acc]').forEach(b => b.onclick = () => { const a = +b.dataset.acc; wst.acc = wst.acc === a ? null : a; paintWbar(); });
  q('#pt-wrest').onclick = () => wAdd(null);
  q('#pt-wback').onclick = wBack;
  q('#pt-wkey').onchange = e => { st.key = +e.target.value; sync(); render(); paintWbar(); };
  q('#pt-wmeter').onchange = e => { setMeter(e.target.value); paintWbar(); };
  q('#pt-wclef').onchange = e => { st.clef = e.target.value; sync(); render(); paintWbar(); };
  q('#pt-wpart').onchange = e => {
    const v = st.voices[st.cur]; v.part = e.target.value;
    /* con una sola voz, la clave sigue a la voz: sopranos y contraltos en sol, tenores y bajos en fa */
    if (st.voices.length < 2) st.clef = v.part === 'B' || v.part === 'T' ? 'bass' : 'treble';
    sync(); paintVoices(); render(); paintWbar();
  };
  q('#pt-vwrite').onclick = () => { if (!rec.plan) return; const part = rec.plan.part; rec.plan = null; paintPlan(); q('#pt-live').hidden = true; sync(); addWrittenVoice(part); };
  q('#pt-metro').onchange = e => { st.metro = e.target.checked; savePrefs(); };
  qq('[data-pted]').forEach(b => b.onclick = () => edit(b.dataset.pted));
  qq('[data-efig]').forEach(b => b.onclick = () => editFig(+b.dataset.efig));
  q('#pt-edot').onclick = () => editFig('dot');
  q('#pt-undo').onclick = () => { if (!st.undo.length || isRO()) return; popUndo(); setTimeout(paintWbar, 0); if (!st.notes.some(n => n.id === st.sel && !n.deleted)) st.sel = null; render(); };
  q('#pt-title').oninput = e => { st.title = e.target.value; clearTimeout(st.tt); st.tt = setTimeout(render, 400); };
  q('#pt-play').onclick = play; q('#pt-wplay').onclick = play;
  const paintTog = () => { const dt = q('#pt-sndb .pt-tdot'); if (dt) dt.hidden = !(st.pCnt || st.pMet || (st.pChd && !q('#pt-chd').hidden)); q('#pt-cnt').setAttribute('aria-pressed', String(st.pCnt)); q('#pt-met').setAttribute('aria-pressed', String(st.pMet)); q('#pt-chd').setAttribute('aria-pressed', String(!!st.pChd)); };
  q('#pt-chd').onclick = () => { st.pChd = !st.pChd; savePrefs(); paintTog(); remix(); };
  q('#pt-cnt').onclick = () => { st.pCnt = !st.pCnt; savePrefs(); paintTog(); };
  q('#pt-met').onclick = () => { st.pMet = !st.pMet; savePrefs(); paintTog(); remix(); };
  paintTog(); q('#pt-orig').onplay = () => { if (playT.length) stopPlay(); };
  const sb = q('#pt-snd'), paintSnd = () => { if (sb) { sb.hidden = !appSnd(); sb.textContent = 'Suena: ' + sndName(); } };
  if (sb) sb.onclick = () => { stopPlay(); if (typeof openSound === 'function') openSound(); };
  paintSnd(); document.addEventListener('neshama-snd', paintSnd); appWarm();
  q('#pt-bpm').onchange = e => setBpm(+e.target.value || st.bpm);
  q('#pt-minus').onclick = () => setBpm(Math.round(st.bpm) - 1); q('#pt-plus').onclick = () => setBpm(Math.round(st.bpm) + 1);
  q('#pt-half').onclick = () => setBpm(Math.round(st.bpm / 2)); q('#pt-dbl').onclick = () => setBpm(Math.round(st.bpm * 2));
  q('#pt-detect').onclick = () => { if (hasHand()) { say('Esta partitura tiene notas escritas a mano: cambia el tempo con − y +.'); return; } if (!st.notes.length) return; const t = E.estimateTempo(st.notes.filter(n => !n.deleted), st.meter === '6/8'); st.bpm = t.bpm; st.anchor = { phase: t.phase }; st.auto = true; sync(); render(); say('Tempo detectado: ' + t.bpm); };
  q('#pt-tapb').onclick = openTap;
  qq('#pt-meter button').forEach(b => b.onclick = () => setMeter(b.dataset.m));
  qq('#pt-grid button').forEach(b => b.onclick = () => { st.grid = +b.dataset.g; savePrefs(); sync(); render(); });
  qq('#pt-fill button').forEach(b => b.onclick = () => { st.fill = b.dataset.f; savePrefs(); sync(); render(); });
  qq('#pt-qs button').forEach(b => b.onclick = () => { st.qs = +b.dataset.q; savePrefs(); sync(); });
  q('#pt-trim').onchange = e => { st.trim = e.target.checked; savePrefs(); sync(); render(); };
  qq('#pt-clef button').forEach(b => b.onclick = () => { st.clef = b.dataset.c; sync(); render(); });
  qq('#pt-view [data-vw]').forEach(b => b.onclick = () => { if (st.view === b.dataset.vw) return; st.view = b.dataset.vw; st.sel = null; st.msel = null; savePrefs(); render(); });
  q('#pt-tinst').onchange = e => { st.tinst = e.target.value === 'gtr' ? 'gtr' : 'band'; savePrefs(); render(); };
  q('#pt-ttrem').onclick = () => { st.ttrem = !st.ttrem; savePrefs(); render(); };
  q('#pt-tacc').onchange = e => { st.tacc = ['arp', 'blk', 'off'].includes(e.target.value) ? e.target.value : 'arp'; savePrefs(); render(); };
  q('#pt-pick').onchange = e => {
    const np = +e.target.value;
    /* Con notas escritas a mano o varias voces, los compases se quedan como están y la anacrusa se añade delante, vacía */
    if (hasHand() || isMulti()) { lockGrid(); pushUndo(); }
    st.pickup = np; render(); paintWbar();
    if ((hasHand() || isMulti()) && np) say('Anacrusa añadida delante. Para escribir en ella: toca la primera nota de cada voz y «Escribir antes de esta nota».');
  };
  q('#pt-key').onchange = e => { st.key = e.target.value === 'auto' ? 'auto' : +e.target.value; render(); };
  q('#pt-trans').onchange = e => { st.transpose = +e.target.value; savePrefs(); render(); };
  const dlClose = () => { q('#pt-dlm').hidden = true; q('#pt-dlb').setAttribute('aria-expanded', 'false'); };
  q('#pt-dlb').onclick = e => { e.stopPropagation(); const m = q('#pt-dlm'), o = m.hidden; m.hidden = !o; q('#pt-dlb').setAttribute('aria-expanded', String(o)); if (o) { const f = m.querySelector('button'); if (f) f.focus(); } };
  document.addEventListener('click', e => { const m = q('#pt-dlm'); if (m && !m.hidden && !e.target.closest('.pt-dlw')) dlClose(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const m = q('#pt-dlm'); if (m && !m.hidden) { dlClose(); q('#pt-dlb').focus(); } } });
  q('#pt-zip').onclick = () => { dlClose(); saveZip(); }; q('#pt-pdf').onclick = () => { dlClose(); openPdf(); }; q('#pt-aud').onclick = () => { dlClose(); openAudio(); };
  q('#pt-vwb').onclick = () => panelOpen('pt-vwb', 'pt-vpanel');
  q('#pt-sndb').onclick = () => panelOpen('pt-sndb', 'pt-sndp');
  q('#pt-roll').onclick = e => {
    if (rollSkip) { rollSkip = false; return; }
    const r = e.target.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const hit = rollRects.find(o => x >= o.x - 3 && x <= o.x + o.w + 3 && y >= o.y - 4 && y <= o.y + o.h + 4);
    st.sel = hit ? hit.id : null; markSel(); drawRoll();
    if (hit) { const n = st.notes.find(x => x.id === hit.id); if (n) beep(n.midi, 0.4); }
  };
  q('#pt-keys').onclick = e => {
    if (!rollGeo) return;
    const r = e.target.getBoundingClientRect(), y = e.clientY - r.top, m = rollGeo.hi - Math.floor((y - rollGeo.PAD) / rollGeo.rowH);
    if (m >= rollGeo.lo && m <= rollGeo.hi) beep(m, 0.6);
  };
  const rollEl = q('#pt-roll');
  rollEl.addEventListener('pointerdown', rollDown);
  rollEl.addEventListener('pointermove', e => { if (!rdrag && e.pointerType === 'mouse') rollEl.style.cursor = rollHit(e) ? 'ns-resize' : 'pointer'; });
  rollEl.addEventListener('touchmove', e => { if (rdrag) e.preventDefault(); }, { passive: false });
  const scoreEl = q('#pt-score');
  /* Al escribir, el toque se atiende antes que el dibujo de la partitura (que también escucha los toques) */
  let wDown = null;
  scoreEl.addEventListener('pointerdown', e => { wDown = wst.on && e.button <= 0 ? { x: e.clientX, y: e.clientY, t: Date.now() } : null; }, true);
  scoreEl.addEventListener('pointerup', e => {
    const d = wDown; wDown = null;
    if (!wst.on || !d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10 || Date.now() - d.t > 800) return;
    wTap({ clientX: d.x, clientY: d.y, button: 0, preventDefault() { e.preventDefault(); }, stopPropagation() {} });
  }, true);
  let mDown = null;
  scoreEl.addEventListener('pointerdown', e => { if (wst.on) return; mDown = e.button > 0 ? null : { x: e.clientX, y: e.clientY, t: Date.now(), onNote: noteAt(e, scoreEl) != null }; dragStart(e); });
  scoreEl.addEventListener('pointerup', e => {
    const d = mDown; mDown = null;
    if (pr.on) return;
    if (st.chm && d && !wst.on && Math.hypot(e.clientX - d.x, e.clientY - d.y) <= 8) { st.mJust = Date.now(); chordTap(d.x, d.y); return; }
    if (wst.on || isRO() || !d || d.onNote || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8 || Date.now() - d.t > 900) return;
    const hit = measureAt(d.x, d.y);
    if (hit) { st.mJust = Date.now(); selectMeasure(hit, e.shiftKey); }
    else if (st.msel) { st.msel = null; markSel(); }
  });
  scoreEl.addEventListener('touchmove', e => { if (drag) e.preventDefault(); }, { passive: false });
  document.addEventListener('keydown', e => {
    const v = document.getElementById('v-partitura'); if (!v || v.hidden) return;
    const sh = q('#sheet');
    if (tapOn && sh && !sh.hidden) { if (e.code === 'Space') { e.preventDefault(); tapNow(); } return; }
    if ((sh && !sh.hidden) || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || isRO()) return;
    if (st.chm && !wst.on) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); moveC(e.key === 'ArrowRight' ? 1 : -1); return; }
      if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); delChord(); return; }
      if (e.key === 'Escape') { closeChords(); return; }
      const L = !e.ctrlKey && !e.metaKey && !e.altKey && 'cdefgab'.indexOf(e.key.toLowerCase());
      if (L >= 0 && e.key.length === 1) { e.preventDefault(); setRoot(L); return; }
      if (e.key === 'm') { e.preventDefault(); const c = chordAt(st.cpos); setQual(c && c.q === 'm' ? '' : 'm'); return; }
      if (e.key === '7') { e.preventDefault(); const c = chordAt(st.cpos); setQual(c && c.q === '7' ? '' : c && c.q === 'm' ? 'm7' : '7'); return; }
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); q('#pt-undo').click(); return; }
    if (wst.on) {
      const L = !e.ctrlKey && !e.metaKey && !e.altKey && { c: 'C', d: 'D', e: 'E', f: 'F', g: 'G', a: 'A', b: 'B' }[e.key.toLowerCase()];
      if (L) { e.preventDefault(); wLetter(L); return; }
      if (e.key === ' ') { e.preventDefault(); wAdd(null); return; }
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); wOct(e.key === 'ArrowUp' ? 12 : -12); return; }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); wMove(e.key === 'ArrowRight' ? 1 : -1); return; }
      if (e.key === '+' || e.key === '-' || e.key === '=') { const a = e.key === '+' ? 1 : e.key === '-' ? -1 : 0; wst.acc = wst.acc === a ? null : a; paintWbar(); return; }
      if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); wBack(); }
      else if (e.key === 'Escape') stopWriting();
      else if (/^[1-5]$/.test(e.key)) { wst.fig = [16, 8, 4, 2, 1][+e.key - 1]; if (wst.fig === 1) wst.dot = false; paintWbar(); }
      else if (e.key === '.') { wst.dot = !wst.dot; paintWbar(); }
      return;
    }
    if (st.msel) {
      if (e.key === 'Escape') { st.msel = null; markSel(); return; }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') { e.preventDefault(); mCopy(); return; }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') { e.preventDefault(); mPaste(); return; }
    }
    if (st.sel == null) return;
    if (/^[1-5]$/.test(e.key)) { e.preventDefault(); editFig([16, 8, 4, 2, 1][+e.key - 1]); return; }
    if (e.key === '.') { e.preventDefault(); editFig('dot'); return; }
    const k = { ArrowUp: 'up', ArrowDown: 'down', ArrowRight: 'longer', ArrowLeft: 'shorter', Delete: 'del', Backspace: 'del' }[e.key];
    if (k) { e.preventDefault(); edit(k); }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { stopPlay(); if (rec.on) stopLive(false); } });
  try { new ResizeObserver(() => { const w = q('#pt-score').clientWidth; if (w > 0 && Math.abs(w - st.w) > 40 && st.sc) render(); }).observe(q('#pt-score')); } catch (e) {}
}
window.renderPartitura = function () {
  const v = document.getElementById('v-partitura'); if (!v) return;
  setTimeout(() => cloudSync(), 1500);
  if (built) { const w = q('#pt-score').clientWidth; if (st.sc && w > 0 && Math.abs(w - st.w) > 40) render(); return; }
  built = true; v.classList.add('pt'); v.innerHTML = markup(); bind(); paintVoices(); paintAudio(); sync();
  status('Preparando la partitura…');
  needABC().then(async () => {
    paintLib();
    if (loadDoc()) { q('#pt-title').value = st.title; q('#pt-sample').hidden = true; status(''); paintVoices(); paintAudio(); sync(); render(); paintShare(); return; }
    const d = E.demoAudio(SR); await runAnalysis(d.x, { demo: true, title: 'Himno de la alegría', anchor: { phase: d.phase }, bpm: d.bpm });
  });
};
window.ptLeave = function () { if (!built) return; stopPlay(); if (rec.on) stopLive(true); closeTap(); };
})();
