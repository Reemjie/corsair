import { a as e } from "./rolldown-runtime-Cyuzqnbw.js";
import { i as t, n, r, t as i } from "./motion-wKhEcHeU.js";
import { n as a } from "./walletApi-DYniPf4L.js";
import { C as o, E as s, M as c, O as l, _ as u, a as d, j as f, r as ee, t as p, w as m, y as h } from "./anchor-Cra05Anu.js";
import { $ as g, A as _, B as te, D as v, E as ne, F as re, G as ie, H as ae, I as y, L as oe, M as se, N as b, O as ce, P as x, R as le, T as S, U as ue, V as de, W as fe, a as pe, c as me, d as he, et as ge, f as _e, g as C, h as w, i as ve, j as ye, l as T, m as be, n as xe, nt as Se, o as Ce, p as we, q as Te, r as Ee, s as De, t as Oe, tt as ke, u as E, v as Ae, w as je, z as Me } from "./ReplayScreen-Cu5ous7Q.js";
import { D as Ne, E as Pe, T as Fe, _ as Ie, c as Le, g as Re, p as ze, t as Be, v as Ve, __tla as __tla_0 } from "./supabase-DvWtbdnt.js";
import { a as He, c as Ue, o as We, r as D, s as Ge } from "./nftCatalog-3Mir_rrL.js";
import { l as Ke, __tla as __tla_1 } from "./wallet-DyePPSDj.js";
import { t as O } from "./rpc-BQNg8r_c.js";
let Ye, Qt;
let __tla = Promise.all([
    (()=>{
        try {
            return __tla_0;
        } catch  {}
    })(),
    (()=>{
        try {
            return __tla_1;
        } catch  {}
    })()
]).then(async ()=>{
    var k = e(t(), 1), A = `corsair_onboard_v3`;
    function j() {
        try {
            return new Set(JSON.parse(localStorage.getItem(A) ?? `[]`));
        } catch  {
            return new Set;
        }
    }
    function qe(e) {
        let t = j();
        t.add(e);
        try {
            localStorage.setItem(A, JSON.stringify([
                ...t
            ]));
        } catch  {}
    }
    function Je(e) {
        let t = j();
        return !t.has(`sail`) && e.turn === 0 && !e.event && !e.showPort && !e.gameOver ? {
            id: `sail`,
            title: `SET SAIL`,
            text: `Sail Ahead, Port, or Starboard. You cannot sail south — the storm climbs from behind.`
        } : !t.has(`danger`) && e.event && e.event.choices.some((e)=>e.risk === `risky` || e.risk === `bold`) ? {
            id: `danger`,
            title: `A CHOICE`,
            text: `Bold pays more. Safe keeps you alive. Read the risk line under each option.`
        } : !t.has(`duel`) && e.pirateDuel && e.pirateDuel.phase === `choose` && !e.gameOver ? {
            id: `duel`,
            title: `SEA DUEL`,
            text: `Read their intent. Strike, Board (or Lash), or Flee — the BEST chip marks the counter.`
        } : !t.has(`storm`) && e.turn > 0 && e.stormDistance <= 6 && !e.gameOver ? {
            id: `storm`,
            title: `THE STORM`,
            text: `${e.stormDistance} turns left before it catches you. Island ritual or Kraken Pact buys time.`
        } : !t.has(`port`) && e.showPort ? {
            id: `port`,
            title: `PORT`,
            text: `Repair hull, upgrade ship, pick up to 2 specials. Press SET SAIL to buy your cart and leave.`
        } : !t.has(`hunter`) && e.hunter?.active && !e.gameOver ? {
            id: `hunter`,
            title: `THE HUNTER`,
            text: `Watch Hunter awareness. Ports and storms calm it — frenzy means it knows where you are.`
        } : null;
    }
    Ye = function(e) {
        let t = (e || ``).toLowerCase();
        return t.includes(`storm`) || t.includes(`lightning`) || t.includes(`splits the deck`) || t.includes(`waves`) || t.includes(`surge`) ? {
            name: `The Storm`,
            tip: `Rituals at islands (+4 turns) and Kraken Pacts (+6) push it back.`
        } : t.includes(`tentacles`) || t.includes(`surfaces`) || t.includes(`hunter`) ? {
            name: `The Hunter`,
            tip: `Ports (-15) and storms (-10) lower its awareness. Watch the bar.`
        } : t.includes(`pirate`) ? {
            name: `Pirates`,
            tip: `Power wins fights — or swallow your pride and pay tribute.`
        } : t.includes(`kraken`) ? {
            name: `The Kraken`,
            tip: `Sometimes restraint is the better part of valor.`
        } : t.includes(`reef`) || t.includes(`rock`) ? {
            name: `The Reefs`,
            tip: `Careful navigation costs a turn but spares the hull.`
        } : t.includes(`curse`) ? {
            name: `The Curse`,
            tip: `Cursed gold always collects its price.`
        } : {
            name: `The Deep`,
            tip: `The sea keeps its secrets.`
        };
    };
    var M = {
        gold: .5,
        buy: .5,
        damage: .6,
        streak: .55,
        zone: .6,
        death: .6,
        hunter_near: .65,
        hunter_attack: .7,
        thunder: .55,
        nft: .7
    }, Xe = {
        gold: `gold`,
        buy: `buy`,
        damage: `damage`,
        streak: `streak`,
        zone: `zone`,
        death: `death`,
        hunter_near: `hunter_near`,
        hunter_attack: `hunter_attack`,
        thunder: `thunder`,
        nft: `streak`
    }, Ze = {}, Qe = (()=>{
        try {
            return localStorage.getItem(`corsair_muted`) === `1`;
        } catch  {
            return !1;
        }
    })();
    function $e(e) {
        Qe = e;
    }
    function N(e) {
        if (!Qe) try {
            let t = Ze[e];
            t || (t = new Audio(`/sounds/${Xe[e]}.wav`), Ze[e] = t), t.volume = M[e], t.currentTime = 0, t.play().catch(()=>{});
        } catch  {}
    }
    var et = `corsair_muted`, tt = `corsair_skip_cine`;
    function nt(e) {
        try {
            return localStorage.getItem(e) === `1`;
        } catch  {
            return !1;
        }
    }
    function rt(e, t) {
        try {
            localStorage.setItem(e, t ? `1` : `0`);
        } catch  {}
    }
    function it() {
        return nt(et);
    }
    function at(e) {
        rt(et, e);
    }
    function ot() {
        return nt(tt);
    }
    function st(e) {
        rt(tt, e);
    }
    function ct(e) {
        let t = e.match(/(?:lose|pay|costs?|spend)\s*(\d+)\s*(?:gold\b|g\b)|(?:^|\s)-(\d+)\s*gold\b/i);
        return t ? parseInt(t[1] ?? t[2]) : 0;
    }
    function lt(e, t) {
        let n = ct(e);
        return n === 0 || t >= n;
    }
    function ut(e, t, n) {
        return t === `port` && e.label === `Dock` && (n ?? []).includes(`ghost`) ? `Ghost Ship cannot dock` : null;
    }
    function dt(e, t, n, r, i) {
        let a = ut(e, t, i);
        if (a) return a + ` — sail on.`;
        if (e.label === `Pact` && t === `kraken`) {
            let e = (n ?? []).includes(`storm_heart`);
            return `-${Math.min(e ? 10 : 20, r - 1)} HP, storm +6 turns. Hunter awakens!${e ? ` (Heart of the Storm)` : ``}`;
        }
        return e.desc;
    }
    function ft(e) {
        return e === `safe` ? `#44cc88` : e === `risky` ? `#eedd44` : `#ee6644`;
    }
    function pt(e) {
        return e === `safe` ? `SAFE · keeps you alive` : e === `risky` ? `RISKY · hull at stake` : `BOLD · big payoff`;
    }
    var mt = `/assets/swift_sails-YMobDX4v.png`, ht = `/assets/ghost_ship-4jaVs07k.png`, gt = `/assets/treasure_hunter-C9jnAyZy.png`, _t = `/assets/storm_rider-BjRGnDwr.png`, vt = `/assets/cursed_greed-BlVfcQDt.png`, yt = `/assets/berserker-B9haxHEY.png`, P = r(), bt = {
        escape: mt,
        ghost: ht,
        hunter: gt,
        rider: _t,
        greed: vt,
        berserker: yt
    }, xt = [
        `ghost`,
        `hunter`,
        `rider`,
        `greed`,
        `berserker`,
        `escape`,
        `_reserved6`,
        `_reserved7`,
        `_reserved8`,
        `_reserved9`,
        `_reserved10`,
        `_reserved11`,
        `_reserved12`
    ], F = ke.upgrades.costs, St = Math.round(ke.storm.hunterSurgeBonus * 100), I = [
        {
            id: `ghost`,
            name: `Ghost Ship`,
            pros: [
                `Pirates ignore you. +2 vision.`
            ],
            cons: [
                `Cannot dock at ports. Krakens attracted on sea cells.`
            ],
            cost: F.ghost,
            icon: `ghost`,
            build: `combat`
        },
        {
            id: `rider`,
            name: `Storm Rider`,
            pros: [
                `Storm immunity. Storm cells give gold+score.`,
                `Hull+Rider synergy heals on storm.`
            ],
            cons: [
                `-1 HP every 2 turns. Repairs -50%.`
            ],
            cost: F.rider,
            icon: `rider`,
            build: `escape`
        },
        {
            id: `greed`,
            name: `Cursed Greed`,
            pros: [
                `Gold x${ke.greed.goldMultiplier} on combat.`
            ],
            cons: [
                `Cannot repair at port. Storm worsens every 200g. Pirates hit harder at 400g+. Hunter aggro at 600g+.`
            ],
            cost: F.greed,
            icon: `greed`,
            build: `gold`
        },
        {
            id: `berserker`,
            name: `Berserker`,
            pros: [
                `Power x2. Weapon3 synergy = 15% crit chance.`
            ],
            cons: [
                `All damage received x2.`
            ],
            cost: F.berserker,
            icon: `berserker`,
            build: `combat`
        },
        {
            id: `hunter`,
            name: `Treasure Hunter`,
            pros: [
                `All treasures revealed on map. x3 combo = treasure reward x2.`
            ],
            cons: [
                `Storm surges +${St}% more frequent.`
            ],
            cost: F.hunter,
            icon: `hunter`,
            build: `gold`
        },
        {
            id: `escape`,
            name: `Swift Sails`,
            pros: [
                `Skip one dangerous event per run with no consequences. Save for the worst moment.`
            ],
            cons: [],
            cost: F.escape,
            icon: `escape`,
            build: `escape`
        }
    ], Ct = {
        vision: `#6aaccc`,
        gold: `#eedd44`,
        combat: `#ee6644`,
        escape: `#44cc88`
    };
    function wt({ ok: e }) {
        return (0, P.jsx)(`span`, {
            style: {
                display: `inline-block`,
                width: 7,
                height: 7,
                borderRadius: `50%`,
                flexShrink: 0,
                marginTop: 6,
                marginRight: 7,
                background: e ? `#4ccf7e` : `#d9534f`,
                boxShadow: e ? `0 0 5px rgba(76,207,126,0.6)` : `0 0 5px rgba(217,83,79,0.6)`
            }
        });
    }
    function Tt({ pros: e, cons: t, fontSize: n = 11, opacity: r = .55 }) {
        let i = (e, t, n)=>(0, P.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `flex-start`,
                    lineHeight: 1.45
                },
                children: [
                    (0, P.jsx)(wt, {
                        ok: t
                    }),
                    (0, P.jsx)(`span`, {
                        style: {
                            color: `rgba(255,255,255,${r})`
                        },
                        children: e
                    })
                ]
            }, n);
        return (0, P.jsxs)(`div`, {
            style: {
                fontSize: n,
                display: `flex`,
                flexDirection: `column`,
                gap: 3
            },
            children: [
                e.map((e, t)=>i(e, !0, `p` + t)),
                t.map((e, t)=>i(e, !1, `c` + t))
            ]
        });
    }
    function Et(e, t) {
        return e ? e.startsWith(`http`) || e.startsWith(`/`) ? (0, P.jsx)(`img`, {
            src: e,
            alt: ``,
            style: {
                width: t,
                height: t,
                objectFit: `contain`,
                borderRadius: `50%`,
                mixBlendMode: `lighten`,
                filter: `drop-shadow(0 0 12px rgba(200,160,48,0.6))`
            }
        }) : (0, P.jsx)(`span`, {
            style: {
                fontSize: t
            },
            children: e
        }) : null;
    }
    function Dt({ variant: e, event: t, isMobile: n, gold: r, hull: a, relics: o, upgrades: s, score: c, scoreNote: l, cellIcon: u, onboard: d, onDismissOnboard: f, onChoose: ee, canEscape: p, onSkip: m, interactive: h = !0 }) {
        let g = (0, P.jsx)(`div`, {
            style: {
                display: `flex`,
                flexDirection: n ? `column` : `row`,
                alignItems: n ? `stretch` : void 0,
                width: n ? `100%` : void 0,
                gap: n ? e === `scene` ? 10 : 8 : e === `scene` ? 16 : 10,
                justifyContent: `center`,
                marginTop: e === `compact` ? 8 : 0
            },
            children: t.choices.map((c, l)=>{
                let u = ft(c.risk), d = ut(c, t.cellType, s), f = !d && lt(c.desc, r) && !d, p = dt(c, t.cellType, o, a, s), m = e === `scene` ? 1.04 : 1.02, h = e === `scene` ? .96 : .98, g = d ? `rgba(120,120,140,0.45)` : f ? `${u}55` : `rgba(255,255,255,0.1)`;
                return (0, P.jsxs)(i.button, {
                    whileHover: {
                        scale: f ? m : 1
                    },
                    whileTap: {
                        scale: f ? h : 1
                    },
                    onClick: ()=>{
                        f && ee(l);
                    },
                    disabled: !f,
                    "aria-disabled": !f,
                    title: d ?? (f ? void 0 : `Can't afford`),
                    style: {
                        flex: 1,
                        maxWidth: e === `scene` && !n ? 320 : void 0,
                        padding: e === `scene` ? n ? `8px 12px` : `24px 28px` : `20px 24px`,
                        borderRadius: 16,
                        border: `1.5px solid ${g}`,
                        background: d ? `linear-gradient(135deg, rgba(12,12,18,0.9) 0%, rgba(40,40,55,0.45) 100%)` : f ? `linear-gradient(135deg, rgba(0,0,0,0.85) 0%, ${u}0f 100%)` : `rgba(0,0,0,0.5)`,
                        cursor: f ? `pointer` : `not-allowed`,
                        color: f ? `#e8e0d0` : `rgba(255,255,255,0.32)`,
                        fontFamily: `'Pirata One', cursive`,
                        textAlign: `left`,
                        backdropFilter: `blur(8px)`,
                        boxShadow: e === `scene` && f ? `0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 ${u}22` : `none`,
                        transition: `all 0.2s`,
                        opacity: f ? 1 : d ? .55 : .5,
                        filter: d ? `grayscale(0.85)` : void 0
                    },
                    children: [
                        T[c.icon] ? (0, P.jsxs)(`div`, {
                            style: {
                                marginBottom: e === `scene` ? n ? 8 : 12 : 6,
                                textAlign: e === `scene` ? `center` : `left`,
                                position: `relative`
                            },
                            children: [
                                (0, P.jsx)(`img`, {
                                    src: T[c.icon],
                                    alt: ``,
                                    style: {
                                        width: e === `scene` ? n ? 40 : 72 : 40,
                                        height: e === `scene` ? n ? 40 : 72 : 40,
                                        objectFit: `contain`,
                                        opacity: d ? .45 : 1,
                                        filter: d ? `grayscale(1)` : void 0
                                    }
                                }),
                                d && (0, P.jsx)(`div`, {
                                    style: {
                                        position: `absolute`,
                                        inset: 0,
                                        display: `flex`,
                                        alignItems: `center`,
                                        justifyContent: `center`,
                                        fontSize: e === `scene` ? n ? 22 : 28 : 20,
                                        color: `rgba(200,180,220,0.85)`,
                                        fontWeight: 700,
                                        textShadow: `0 1px 4px rgba(0,0,0,0.9)`,
                                        pointerEvents: `none`
                                    },
                                    children: `✕`
                                })
                            ]
                        }) : (0, P.jsx)(`div`, {
                            style: {
                                fontSize: e === `scene` ? n ? 22 : 26 : 22,
                                marginBottom: 4
                            },
                            children: c.icon
                        }),
                        (0, P.jsx)(`div`, {
                            style: {
                                fontSize: e === `scene` ? n ? 20 : 24 : 18,
                                fontWeight: e === `scene` ? 700 : 600,
                                color: d ? `rgba(160,160,180,0.75)` : u,
                                textAlign: e === `scene` ? `center` : `left`
                            },
                            children: c.label
                        }),
                        (0, P.jsx)(`div`, {
                            style: {
                                fontSize: e === `scene` && n ? 16 : 20,
                                color: d ? `rgba(180,170,200,0.7)` : `rgba(255,255,255,0.8)`,
                                fontFamily: `'IM Fell English', cursive`,
                                marginTop: e === `scene` ? n ? 4 : 8 : 2,
                                textAlign: e === `scene` ? `center` : `left`,
                                lineHeight: 1.35
                            },
                            children: p
                        }),
                        !f && !d && (0, P.jsx)(`div`, {
                            style: {
                                marginTop: 6,
                                fontSize: n ? 11 : 12,
                                letterSpacing: 1.2,
                                fontFamily: `'Cinzel', serif`,
                                color: `rgba(255,180,100,0.85)`,
                                textAlign: e === `scene` ? `center` : `left`
                            },
                            children: `CAN'T AFFORD`
                        }),
                        (0, P.jsx)(`div`, {
                            style: {
                                fontSize: e === `scene` ? n ? 12 : 13 : 15,
                                color: d ? `rgba(180,160,200,0.85)` : f ? u : `rgba(255,180,100,0.7)`,
                                marginTop: e === `scene` ? n ? 6 : 10 : 4,
                                letterSpacing: e === `scene` ? 1.5 : 1,
                                textAlign: e === `scene` ? `center` : `left`,
                                fontFamily: `'Cinzel', serif`
                            },
                            children: d ? d.toLowerCase().includes(`dock`) ? `CAN'T DOCK` : `UNAVAILABLE` : f ? pt(c.risk) : `LOCKED · earn gold first`
                        })
                    ]
                }, l);
            })
        }), _ = p && m ? (0, P.jsxs)(i.button, {
            onClick: m,
            whileHover: {
                scale: 1.03
            },
            whileTap: {
                scale: .97
            },
            animate: {
                boxShadow: [
                    `0 0 0 0 rgba(80,180,220,0.0)`,
                    `0 0 18px 2px rgba(80,180,220,0.35)`,
                    `0 0 0 0 rgba(80,180,220,0.0)`
                ]
            },
            transition: {
                boxShadow: {
                    repeat: 1 / 0,
                    duration: 2.2
                }
            },
            style: {
                marginTop: 12,
                padding: e === `scene` ? `12px 22px` : `10px 18px`,
                borderRadius: 10,
                border: `1.5px solid rgba(100,190,230,0.65)`,
                background: `linear-gradient(135deg, rgba(20,50,70,0.95) 0%, rgba(30,80,110,0.75) 100%)`,
                color: `#a8e4ff`,
                cursor: `pointer`,
                fontSize: e === `scene` ? 17 : 15,
                fontFamily: `'Pirata One', cursive`,
                letterSpacing: .5,
                display: `inline-flex`,
                alignItems: `center`,
                gap: 10,
                textShadow: `0 1px 4px rgba(0,0,0,0.7)`
            },
            children: [
                (0, P.jsx)(`img`, {
                    src: bt.escape,
                    alt: ``,
                    style: {
                        width: 28,
                        height: 28,
                        objectFit: `contain`,
                        filter: `drop-shadow(0 0 6px rgba(100,200,240,0.7))`
                    }
                }),
                (0, P.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        flexDirection: `column`,
                        alignItems: `flex-start`,
                        lineHeight: 1.15
                    },
                    children: [
                        (0, P.jsx)(`span`, {
                            children: `Swift Sails — Escape`
                        }),
                        (0, P.jsx)(`span`, {
                            style: {
                                fontSize: 11,
                                color: `rgba(170,220,255,0.7)`,
                                fontFamily: `'Cinzel', serif`,
                                letterSpacing: 1.5
                            },
                            children: `1 USE LEFT · NO CONSEQUENCES`
                        })
                    ]
                })
            ]
        }) : null;
        return e === `scene` ? (0, P.jsxs)(i.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            transition: {
                duration: .2,
                ease: `easeOut`
            },
            style: {
                position: `fixed`,
                inset: 0,
                zIndex: 155,
                display: `flex`,
                flexDirection: `column`,
                alignItems: `center`,
                justifyContent: `flex-end`,
                padding: n ? `calc(12px + env(safe-area-inset-top)) 12px calc(20px + env(safe-area-inset-bottom))` : `24px`,
                paddingBottom: n ? void 0 : 64,
                overflowY: `auto`,
                pointerEvents: h ? `auto` : `none`
            },
            children: [
                E[t.cellType] && (0, P.jsx)(`div`, {
                    style: {
                        position: `absolute`,
                        inset: 0,
                        zIndex: 0,
                        backgroundImage: `url(${E[t.cellType]})`,
                        backgroundSize: `cover`,
                        backgroundPosition: `center`
                    }
                }),
                (0, P.jsx)(`div`, {
                    style: {
                        position: `absolute`,
                        inset: 0,
                        zIndex: 0,
                        background: `linear-gradient(to bottom, rgba(5,8,15,0.55) 0%, rgba(5,8,15,0.78) 60%, rgba(5,8,15,0.92) 100%)`
                    }
                }),
                (0, P.jsx)(`div`, {
                    style: {
                        position: `absolute`,
                        top: n ? `calc(10px + env(safe-area-inset-top))` : 18,
                        left: 0,
                        right: 0,
                        zIndex: 2,
                        display: `flex`,
                        justifyContent: `center`,
                        pointerEvents: `none`,
                        padding: `0 12px`
                    },
                    children: (0, P.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            gap: n ? 14 : 18,
                            alignItems: `center`,
                            padding: n ? `8px 16px` : `8px 20px`,
                            borderRadius: 999,
                            background: `rgba(4,8,14,0.82)`,
                            border: `1px solid rgba(255,255,255,0.16)`,
                            boxShadow: `0 6px 24px rgba(0,0,0,0.45)`,
                            fontFamily: `'Cinzel', serif`,
                            fontSize: n ? 14 : 15,
                            fontWeight: 700,
                            backdropFilter: `blur(8px)`
                        },
                        children: [
                            (0, P.jsxs)(`span`, {
                                style: {
                                    color: `#88eebb`
                                },
                                children: [
                                    a,
                                    (0, P.jsx)(`span`, {
                                        style: {
                                            color: `rgba(255,255,255,0.35)`,
                                            fontWeight: 500,
                                            fontSize: n ? 11 : 12
                                        },
                                        children: ` hp`
                                    })
                                ]
                            }),
                            (0, P.jsx)(`span`, {
                                style: {
                                    width: 1,
                                    height: 14,
                                    background: `rgba(255,255,255,0.18)`
                                }
                            }),
                            (0, P.jsxs)(`span`, {
                                style: {
                                    color: `#eedd44`
                                },
                                children: [
                                    r,
                                    (0, P.jsx)(`span`, {
                                        style: {
                                            color: `rgba(255,255,255,0.35)`,
                                            fontWeight: 500,
                                            fontSize: n ? 11 : 12
                                        },
                                        children: `g`
                                    })
                                ]
                            }),
                            c != null && (0, P.jsxs)(P.Fragment, {
                                children: [
                                    (0, P.jsx)(`span`, {
                                        style: {
                                            width: 1,
                                            height: 14,
                                            background: `rgba(255,255,255,0.18)`
                                        }
                                    }),
                                    (0, P.jsxs)(`span`, {
                                        style: {
                                            color: `#f0d878`
                                        },
                                        children: [
                                            c,
                                            (0, P.jsxs)(`span`, {
                                                style: {
                                                    color: `rgba(240,216,120,0.5)`,
                                                    fontWeight: 500,
                                                    fontSize: n ? 11 : 12
                                                },
                                                children: [
                                                    ` `,
                                                    l ?? `pts`
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                }),
                (0, P.jsxs)(`div`, {
                    style: {
                        position: `relative`,
                        zIndex: 1,
                        maxWidth: 700,
                        width: `100%`,
                        textAlign: `center`
                    },
                    children: [
                        d && f && (0, P.jsx)(`div`, {
                            style: {
                                display: `flex`,
                                justifyContent: `center`,
                                marginBottom: 12
                            },
                            children: (0, P.jsx)(w, {
                                tip: d,
                                isMobile: n,
                                onDismiss: f
                            })
                        }),
                        (0, P.jsx)(`div`, {
                            style: {
                                alignSelf: `flex-start`,
                                marginBottom: n ? 10 : 16,
                                paddingLeft: 8,
                                marginTop: n ? 52 : 8
                            },
                            children: (0, P.jsx)(`div`, {
                                style: {
                                    fontSize: n ? 26 : 42,
                                    fontWeight: 700,
                                    color: `#e8e0d0`,
                                    fontFamily: `'Pirata One', cursive`,
                                    letterSpacing: 3,
                                    textShadow: `0 2px 20px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.7)`,
                                    lineHeight: 1.1
                                },
                                children: he[t.cellType] ?? t.cellType
                            })
                        }),
                        g,
                        _ && (0, P.jsx)(`div`, {
                            style: {
                                marginTop: 4
                            },
                            children: _
                        })
                    ]
                })
            ]
        }, `event-scene`) : (0, P.jsx)(i.div, {
            initial: {
                y: 100,
                opacity: 0
            },
            animate: {
                y: 0,
                opacity: 1
            },
            exit: {
                y: 100,
                opacity: 0
            },
            style: {
                background: `rgba(5,10,18,0.97)`,
                borderTop: `1px solid rgba(255,255,255,0.1)`,
                padding: `16px 24px`,
                flexShrink: 0,
                pointerEvents: h ? `auto` : `none`
            },
            children: (0, P.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `flex-start`,
                    gap: 20,
                    maxWidth: 700,
                    margin: `0 auto`
                },
                children: [
                    (0, P.jsx)(`div`, {
                        style: {
                            flexShrink: 0
                        },
                        children: Et(u, 55)
                    }),
                    (0, P.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [
                            (0, P.jsx)(`div`, {
                                style: {
                                    fontSize: 21,
                                    fontWeight: 700,
                                    marginBottom: 4,
                                    color: `#e8e0d0`
                                },
                                children: t.cellType.charAt(0).toUpperCase() + t.cellType.slice(1).replace(`_`, ` `)
                            }),
                            d && f && (0, P.jsx)(w, {
                                tip: d,
                                isMobile: n,
                                onDismiss: f
                            }),
                            g,
                            _
                        ]
                    })
                ]
            })
        }, `event-compact`);
    }
    var Ot = {
        pirate: {
            accent: `#ee8844`,
            accentSoft: `rgba(238,136,68,0.75)`,
            glow: `rgba(200,40,40,0.32)`,
            border: `rgba(238,160,80,0.7)`,
            victoryBorder: `rgba(240,216,120,0.85)`,
            overlay: `linear-gradient(180deg, rgba(28,10,6,0.5) 0%, rgba(24,6,8,0.84) 45%, rgba(4,2,6,0.96) 100%)`,
            victoryOverlay: `linear-gradient(180deg, rgba(40,28,6,0.55) 0%, rgba(20,12,4,0.88) 50%, rgba(4,2,6,0.96) 100%)`,
            telegraph: `THEY WILL`
        },
        kraken: {
            accent: `#5ec4e8`,
            accentSoft: `rgba(94,196,232,0.75)`,
            glow: `rgba(20,80,140,0.45)`,
            border: `rgba(70,170,210,0.75)`,
            victoryBorder: `rgba(120,220,240,0.8)`,
            overlay: `linear-gradient(180deg, rgba(4,18,36,0.55) 0%, rgba(6,24,48,0.86) 45%, rgba(2,6,14,0.96) 100%)`,
            victoryOverlay: `linear-gradient(180deg, rgba(8,40,56,0.55) 0%, rgba(4,20,36,0.88) 50%, rgba(2,6,14,0.96) 100%)`,
            telegraph: `IT WILL`
        },
        ancient_kraken: {
            accent: `#c9a0ff`,
            accentSoft: `rgba(201,160,255,0.8)`,
            glow: `rgba(120,40,180,0.4)`,
            border: `rgba(180,120,255,0.75)`,
            victoryBorder: `rgba(240,216,120,0.9)`,
            overlay: `linear-gradient(180deg, rgba(24,8,40,0.55) 0%, rgba(18,6,32,0.86) 45%, rgba(6,2,12,0.97) 100%)`,
            victoryOverlay: `linear-gradient(180deg, rgba(48,28,8,0.55) 0%, rgba(28,12,32,0.88) 50%, rgba(6,2,12,0.97) 100%)`,
            telegraph: `THE ELDER WILL`
        },
        hunter: {
            accent: `#dd66ff`,
            accentSoft: `rgba(221,102,255,0.8)`,
            glow: `rgba(160,20,180,0.45)`,
            border: `rgba(200,80,255,0.75)`,
            victoryBorder: `rgba(240,160,255,0.85)`,
            overlay: `linear-gradient(180deg, rgba(32,4,40,0.55) 0%, rgba(24,4,28,0.86) 45%, rgba(6,2,10,0.97) 100%)`,
            victoryOverlay: `linear-gradient(180deg, rgba(40,12,40,0.55) 0%, rgba(20,6,24,0.88) 50%, rgba(6,2,10,0.97) 100%)`,
            telegraph: `IT WILL`
        }
    }, kt = {
        pirate: {
            volley: {
                title: `VOLLEY`,
                tip: `Cannons loaded — close in before they fire.`,
                best: `Board`,
                color: `#ff8866`,
                icon: `fight`
            },
            grapple: {
                title: `GRAPPLE`,
                tip: `Hooks coming — hit them from range.`,
                best: `Strike`,
                color: `#ee6688`,
                icon: `lurks`
            },
            plunder: {
                title: `PLUNDER`,
                tip: `They want your gold — fleeing costs more.`,
                best: `Fight`,
                color: `#eecc66`,
                icon: `take`
            }
        },
        kraken: {
            volley: {
                title: `SMASH`,
                tip: `Tentacles rise — cut in before the crush.`,
                best: `Lash`,
                color: `#88d8ff`,
                icon: `push`
            },
            grapple: {
                title: `DRAG`,
                tip: `It coils to pull you under — strike free.`,
                best: `Strike`,
                color: `#66aaff`,
                icon: `lurks`
            },
            plunder: {
                title: `FEED`,
                tip: `It smells gold — fleeing costs more hull.`,
                best: `Fight`,
                color: `#66e0cc`,
                icon: `take`
            }
        },
        ancient_kraken: {
            volley: {
                title: `JUDGMENT`,
                tip: `The deep winds up — lash before it lands.`,
                best: `Lash`,
                color: `#c9a0ff`,
                icon: `vortex`
            },
            grapple: {
                title: `ABYSS`,
                tip: `Elder grip forming — break it at range.`,
                best: `Strike`,
                color: `#ee88ff`,
                icon: `lurks`
            },
            plunder: {
                title: `TRIBUTE`,
                tip: `It demands gold — fleeing is expensive.`,
                best: `Fight`,
                color: `#f0d878`,
                icon: `tribute`
            }
        },
        hunter: {
            volley: {
                title: `SLAM`,
                tip: `It rears to crush the deck — rake in close.`,
                best: `Lash`,
                color: `#ff88cc`,
                icon: `push`
            },
            grapple: {
                title: `LATCH`,
                tip: `It lunges to latch — drive it off at range.`,
                best: `Strike`,
                color: `#dd66ff`,
                icon: `lurks`
            },
            plunder: {
                title: `SCENT`,
                tip: `It sniffs your gold — flee costs hull.`,
                best: `Fight`,
                color: `#eecc66`,
                icon: `take`
            }
        }
    }, L = {
        pirate: [
            {
                id: 0,
                label: `Strike`,
                tag: `SAFE HIT`,
                beats: `Beats Grapple`,
                weak: `Punished by Volley`,
                dmg: 2,
                risk: 1,
                color: `#ee8844`,
                icon: `fight`
            },
            {
                id: 1,
                label: `Board`,
                tag: `BIG HIT`,
                beats: `Beats Volley`,
                weak: `Punished by Grapple`,
                dmg: 3,
                risk: 3,
                color: `#ee4455`,
                icon: `lurks`
            },
            {
                id: 2,
                label: `Flee`,
                tag: `ESCAPE`,
                beats: `Leave the fight`,
                weak: `Costlier under Plunder`,
                dmg: 0,
                risk: 1,
                color: `#66aadd`,
                icon: `sail`
            }
        ],
        kraken: [
            {
                id: 0,
                label: `Strike`,
                tag: `SAFE HIT`,
                beats: `Beats Drag`,
                weak: `Punished by Smash`,
                dmg: 2,
                risk: 1,
                color: `#5ec4e8`,
                icon: `fight`
            },
            {
                id: 1,
                label: `Lash`,
                tag: `BIG HIT`,
                beats: `Beats Smash`,
                weak: `Punished by Drag`,
                dmg: 3,
                risk: 3,
                color: `#4488ee`,
                icon: `lurks`
            },
            {
                id: 2,
                label: `Flee`,
                tag: `ESCAPE`,
                beats: `Leave — costs hull`,
                weak: `Worse under Feed`,
                dmg: 0,
                risk: 2,
                color: `#66aadd`,
                icon: `sail`
            }
        ],
        ancient_kraken: [
            {
                id: 0,
                label: `Strike`,
                tag: `SAFE HIT`,
                beats: `Beats Abyss`,
                weak: `Punished by Judgment`,
                dmg: 2,
                risk: 1,
                color: `#c9a0ff`,
                icon: `fight`
            },
            {
                id: 1,
                label: `Lash`,
                tag: `BIG HIT`,
                beats: `Beats Judgment`,
                weak: `Punished by Abyss`,
                dmg: 3,
                risk: 3,
                color: `#ee88ff`,
                icon: `lurks`
            },
            {
                id: 2,
                label: `Flee`,
                tag: `ESCAPE`,
                beats: `Pay tribute & leave`,
                weak: `Worse under Tribute`,
                dmg: 0,
                risk: 1,
                color: `#66aadd`,
                icon: `sail`
            }
        ],
        hunter: [
            {
                id: 0,
                label: `Strike`,
                tag: `SAFE HIT`,
                beats: `Beats Latch`,
                weak: `Punished by Slam`,
                dmg: 2,
                risk: 1,
                color: `#dd66ff`,
                icon: `fight`
            },
            {
                id: 1,
                label: `Lash`,
                tag: `BIG HIT`,
                beats: `Beats Slam`,
                weak: `Punished by Latch`,
                dmg: 3,
                risk: 3,
                color: `#ee4488`,
                icon: `lurks`
            },
            {
                id: 2,
                label: `Flee`,
                tag: `ESCAPE`,
                beats: `Leave — costs hull`,
                weak: `Worse under Scent`,
                dmg: 0,
                risk: 2,
                color: `#66aadd`,
                icon: `sail`
            }
        ]
    }, At = {
        pirate: `BOARDING DUEL`,
        kraken: `KRAKEN DUEL`,
        ancient_kraken: `ANCIENT DUEL`,
        hunter: `HUNTER DUEL`
    }, jt = {
        pirate: `Pirates`,
        kraken: `Kraken`,
        ancient_kraken: `Ancient`,
        hunter: `Hunter`
    };
    function Mt({ label: e, filled: t, max: n = 3, color: r }) {
        return (0, P.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 4,
                marginTop: 5
            },
            children: [
                (0, P.jsx)(`span`, {
                    style: {
                        fontFamily: `'Cinzel', serif`,
                        fontSize: 9,
                        letterSpacing: 1.2,
                        color: `rgba(255,255,255,0.4)`,
                        width: 28,
                        flexShrink: 0
                    },
                    children: e
                }),
                Array.from({
                    length: n
                }, (e, n)=>(0, P.jsx)(`div`, {
                        style: {
                            width: 9,
                            height: 7,
                            borderRadius: 2,
                            background: n < t ? r : `rgba(255,255,255,0.1)`,
                            boxShadow: n < t ? `0 0 5px ${r}77` : `none`
                        }
                    }, n))
            ]
        });
    }
    function Nt({ power: e, accent: t }) {
        let n = Math.max(1, Math.min(5, e));
        return (0, P.jsx)(`div`, {
            style: {
                display: `inline-flex`,
                alignItems: `center`,
                gap: 3
            },
            title: `Threat ${e}`,
            children: Array.from({
                length: 5
            }, (e, r)=>(0, P.jsx)(`div`, {
                    style: {
                        width: 7,
                        height: 7,
                        borderRadius: `50%`,
                        background: r < n ? t : `rgba(255,255,255,0.12)`,
                        boxShadow: r < n ? `0 0 5px ${t}88` : `none`
                    }
                }, r))
        });
    }
    function Pt({ duel: e, ship: t, isMobile: r, log: a, notoriety: o = 0, onAction: s }) {
        let c = e.kind ?? `pirate`, l = Ot[c], u = e.enemyMaxHull > 0 ? Math.max(0, e.enemyHull / e.enemyMaxHull) : 0, d = t.maxHull > 0 ? Math.max(0, t.hull / t.maxHull) : 0, f = kt[c][e.intent], ee = L[c], p = E[c] ?? E.pirate, m = _e[c], h = e.phase === `choose`, g = e.phase === `player_result` || e.phase === `enemy_result` || e.phase === `victory` || e.phase === `fled`, _ = e.phase === `victory`, te = e.enemyPower >= 4, v = !!e.enraged, ne = u > 0 && u <= .25, re = d > 0 && d <= .3, ie = ge(c, e.intent, o, t.gold), ae = e.phase === `player_result` && e.lastCounter ? {
            x: [
                0,
                -3,
                3,
                -2,
                2,
                0
            ],
            y: [
                0,
                -2,
                1,
                0
            ]
        } : e.phase === `player_result` && e.lastPunished ? {
            x: [
                0,
                -8,
                8,
                -6,
                6,
                -3,
                3,
                0
            ]
        } : e.phase === `enemy_result` ? {
            x: [
                0,
                -6,
                6,
                -4,
                4,
                0
            ]
        } : {
            x: 0,
            y: 0
        }, y = (0, k.useRef)(s);
        y.current = s;
        let oe = (0, k.useRef)(null);
        (0, k.useEffect)(()=>{
            let e = (e)=>{
                if (e.metaKey || e.ctrlKey || e.altKey) return;
                let t = e.target?.tagName;
                t === `INPUT` || t === `TEXTAREA` || (h ? e.key === `1` ? (e.preventDefault(), y.current(0)) : e.key === `2` ? (e.preventDefault(), y.current(1)) : e.key === `3` && (e.preventDefault(), y.current(2)) : g && (e.key === ` ` || e.key === `Enter`) && (e.preventDefault(), y.current(3)));
            };
            return window.addEventListener(`keydown`, e), ()=>window.removeEventListener(`keydown`, e);
        }, [
            h,
            g
        ]), (0, k.useEffect)(()=>{
            let e = oe.current;
            e && (g || _ ? e.play().catch(()=>{}) : e.pause());
        }, [
            g,
            _,
            h,
            e.round,
            e.phase
        ]);
        let se = c === `pirate` ? `Loot claimed. The ${e.enemyName.toLowerCase()} scatter into the fog.` : c === `hunter` ? `${e.enemyName} is driven into the fog — for now.` : `${e.enemyName} sinks beneath the black water.`, b = _ ? l.victoryBorder : v ? `rgba(255,80,120,0.9)` : te ? `rgba(255,140,80,0.85)` : l.border, ce = _ ? `THE SEA YIELDS` : e.phase === `fled` ? `RETREAT` : e.phase === `player_result` ? `ROUND ${e.round} · STEP 1 OF 2` : e.phase === `enemy_result` ? `ROUND ${e.round} · STEP 2 OF 2` : `${At[c]} · ROUND ${e.round}`, x = e.phase === `player_result` && e.lastPlayerHit > 0 ? `YOU hit for −${e.lastPlayerHit}` : e.phase === `enemy_result` && e.lastEnemyHit > 0 ? `THEY hit for −${e.lastEnemyHit}` : e.phase === `enemy_result` && e.lastEnemyHit === 0 ? `THEY miss — no hull lost` : null;
        return (0, P.jsxs)(i.div, {
            initial: {
                opacity: 0,
                scale: .96
            },
            animate: {
                opacity: 1,
                scale: 1,
                ...ae
            },
            transition: {
                duration: e.phase === `player_result` || e.phase === `enemy_result` ? .45 : .25
            },
            style: {
                position: `relative`,
                width: `100%`,
                maxWidth: 560,
                margin: r ? `0 auto 8px` : `0 auto`,
                borderRadius: r ? 14 : 18,
                overflow: r ? `visible` : `hidden`,
                maxHeight: r ? `calc(100dvh - 20px - env(safe-area-inset-top) - env(safe-area-inset-bottom))` : void 0,
                border: `2px solid ${b}`,
                boxShadow: _ ? `0 16px 48px rgba(0,0,0,0.65), 0 0 70px ${l.glow}` : v ? `0 0 0 1px rgba(0,0,0,0.6), 0 16px 48px rgba(0,0,0,0.65), 0 0 70px rgba(255,40,80,0.45)` : `0 0 0 1px rgba(0,0,0,0.6), 0 16px 48px rgba(0,0,0,0.65), 0 0 60px ${te ? `rgba(255,120,40,0.4)` : l.glow}`,
                display: `flex`,
                flexDirection: `column`,
                background: `#08060a`
            },
            children: [
                (0, P.jsx)(`div`, {
                    "aria-hidden": !0,
                    style: {
                        position: `absolute`,
                        inset: 0,
                        borderRadius: `inherit`,
                        overflow: `hidden`,
                        backgroundImage: p ? `url(${p})` : void 0,
                        backgroundSize: `cover`,
                        backgroundPosition: `center`,
                        filter: _ ? `brightness(0.55) saturate(1.2)` : `brightness(0.42) saturate(1.2)`,
                        transform: c === `hunter` ? `scale(1.05)` : void 0
                    }
                }),
                m && !r && (0, P.jsx)(`video`, {
                    ref: oe,
                    "aria-hidden": !0,
                    src: m,
                    muted: !0,
                    loop: !0,
                    playsInline: !0,
                    preload: `auto`,
                    style: {
                        position: `absolute`,
                        inset: 0,
                        width: `100%`,
                        height: `100%`,
                        objectFit: `cover`,
                        borderRadius: `inherit`,
                        filter: _ ? `brightness(0.5) saturate(1.15)` : `brightness(0.4) saturate(1.2)`,
                        opacity: .95
                    }
                }, c),
                (0, P.jsx)(`div`, {
                    "aria-hidden": !0,
                    style: {
                        position: `absolute`,
                        inset: 0,
                        borderRadius: `inherit`,
                        background: _ ? l.victoryOverlay : l.overlay
                    }
                }),
                (0, P.jsx)(`div`, {
                    "aria-hidden": !0,
                    style: {
                        position: `absolute`,
                        inset: 0,
                        pointerEvents: `none`,
                        borderRadius: `inherit`,
                        background: `radial-gradient(ellipse at 50% 18%, ${l.accent}22 0%, transparent 55%)`
                    }
                }),
                (0, P.jsxs)(`div`, {
                    style: {
                        position: `relative`,
                        zIndex: 1,
                        padding: r ? `10px 10px 12px` : `18px 18px 20px`,
                        overflowY: r ? `auto` : void 0,
                        WebkitOverflowScrolling: r ? `touch` : void 0,
                        maxHeight: r ? `calc(100dvh - 20px - env(safe-area-inset-top) - env(safe-area-inset-bottom))` : void 0
                    },
                    children: [
                        (0, P.jsx)(`div`, {
                            style: {
                                fontFamily: `'Cinzel', serif`,
                                fontSize: 10,
                                letterSpacing: 2.5,
                                color: l.accentSoft,
                                textAlign: `center`,
                                marginBottom: 2
                            },
                            children: ce
                        }),
                        (0, P.jsx)(`div`, {
                            style: {
                                fontFamily: `'Pirata One', cursive`,
                                fontSize: r ? 24 : 30,
                                color: _ ? `#fff4c8` : `#fff0c8`,
                                textAlign: `center`,
                                letterSpacing: 1,
                                textShadow: _ ? `0 2px 22px rgba(240,200,80,0.65)` : `0 2px 18px ${l.glow}`,
                                lineHeight: 1.1
                            },
                            children: _ ? `VICTORY` : e.phase === `player_result` ? `YOUR ATTACK` : e.phase === `enemy_result` ? `THEIR ATTACK` : e.enemyName
                        }),
                        (h || e.phase === `player_result` || e.phase === `enemy_result`) && (0, P.jsx)(`div`, {
                            style: {
                                textAlign: `center`,
                                marginTop: r ? 4 : 6,
                                marginBottom: 2,
                                fontFamily: `'Cinzel', serif`,
                                fontSize: 10,
                                letterSpacing: 1.5,
                                color: l.accentSoft
                            },
                            children: h ? `YOUR MOVE` : e.phase === `player_result` ? `1/2 · YOUR HIT` : `2/2 · THEIR HIT`
                        }),
                        (0, P.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                justifyContent: `center`,
                                alignItems: `center`,
                                gap: 6,
                                flexWrap: `wrap`,
                                marginTop: 6,
                                marginBottom: 2
                            },
                            children: [
                                (0, P.jsxs)(`span`, {
                                    style: {
                                        display: `inline-flex`,
                                        alignItems: `center`,
                                        gap: 7,
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 9,
                                        letterSpacing: 1.5,
                                        padding: `4px 10px`,
                                        borderRadius: 999,
                                        border: `1px solid ${l.accent}66`,
                                        color: l.accent,
                                        background: `${l.accent}18`
                                    },
                                    children: [
                                        c === `ancient_kraken` ? `ANCIENT` : c.toUpperCase(),
                                        (0, P.jsx)(Nt, {
                                            power: e.enemyPower,
                                            accent: l.accent
                                        })
                                    ]
                                }),
                                v && (0, P.jsx)(`span`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 9,
                                        letterSpacing: 1.5,
                                        padding: `4px 10px`,
                                        borderRadius: 999,
                                        border: `1px solid rgba(255,80,120,0.85)`,
                                        color: `#ff6688`,
                                        background: `rgba(80,10,24,0.8)`
                                    },
                                    children: `ENRAGED`
                                }),
                                ne && !_ && (0, P.jsx)(`span`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 9,
                                        letterSpacing: 1.5,
                                        padding: `4px 10px`,
                                        borderRadius: 999,
                                        border: `1px solid rgba(240,216,120,0.7)`,
                                        color: `#f0d878`,
                                        background: `rgba(60,40,8,0.75)`
                                    },
                                    children: `FINISH IT`
                                }),
                                re && h && (0, P.jsx)(`span`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 9,
                                        letterSpacing: 1.5,
                                        padding: `4px 10px`,
                                        borderRadius: 999,
                                        border: `1px solid rgba(255,100,120,0.7)`,
                                        color: `#ff8899`,
                                        background: `rgba(50,10,16,0.75)`
                                    },
                                    children: `HULL LOW`
                                })
                            ]
                        }),
                        (0, P.jsx)(n, {
                            children: (x || e.phase === `player_result` && (e.lastCounter || e.lastPunished)) && (0, P.jsxs)(i.div, {
                                initial: {
                                    opacity: 0,
                                    scale: .85,
                                    y: 8
                                },
                                animate: {
                                    opacity: 1,
                                    scale: 1,
                                    y: 0
                                },
                                exit: {
                                    opacity: 0
                                },
                                transition: {
                                    type: `spring`,
                                    stiffness: 220,
                                    damping: 16
                                },
                                style: {
                                    textAlign: `center`,
                                    margin: `8px auto 2px`
                                },
                                children: [
                                    e.phase === `player_result` && (e.lastCounter || e.lastPunished) && (0, P.jsxs)(`div`, {
                                        style: {
                                            fontFamily: `'Pirata One', cursive`,
                                            fontSize: r ? 24 : 30,
                                            letterSpacing: 3,
                                            color: e.lastCounter ? `#88eebb` : `#ff6677`,
                                            textShadow: e.lastCounter ? `0 0 28px rgba(100,255,180,0.7)` : `0 0 28px rgba(255,60,80,0.75)`
                                        },
                                        children: [
                                            e.lastCounter ? `COUNTER!` : `PUNISHED!`,
                                            e.lastCrit ? ` CRIT!` : ``
                                        ]
                                    }),
                                    x && (0, P.jsx)(`div`, {
                                        style: {
                                            fontFamily: `'Pirata One', cursive`,
                                            fontSize: r ? 22 : 26,
                                            letterSpacing: 1,
                                            color: e.phase === `player_result` ? `#88eebb` : `#ff8899`,
                                            textShadow: `0 2px 12px rgba(0,0,0,0.85)`,
                                            marginTop: 2
                                        },
                                        children: x
                                    })
                                ]
                            }, `${e.phase}-${e.lastCounter}-${e.lastPunished}-${e.lastPlayerHit}-${e.lastEnemyHit}`)
                        }),
                        h && (0, P.jsxs)(i.div, {
                            initial: {
                                y: -6,
                                opacity: 0
                            },
                            animate: {
                                y: 0,
                                opacity: 1
                            },
                            style: {
                                margin: r ? `4px auto 6px` : `10px auto 12px`,
                                maxWidth: 440,
                                textAlign: `center`,
                                padding: r ? `10px 12px 8px` : `14px 16px 12px`,
                                borderRadius: r ? 12 : 14,
                                border: `1.5px solid ${v ? `#ff6688` : f.color}99`,
                                background: v ? `linear-gradient(135deg, rgba(180,20,60,0.4), rgba(0,0,0,0.6))` : `linear-gradient(135deg, ${f.color}28, rgba(0,0,0,0.6))`,
                                boxShadow: `0 0 28px ${v ? `rgba(255,60,100,0.35)` : f.color + `33`}`
                            },
                            children: [
                                T[f.icon] && (0, P.jsx)(`img`, {
                                    src: T[f.icon],
                                    alt: ``,
                                    style: {
                                        width: r ? 56 : 72,
                                        height: r ? 56 : 72,
                                        objectFit: `contain`,
                                        margin: `0 auto 6px`,
                                        display: `block`,
                                        filter: `drop-shadow(0 0 14px ${f.color}88)`
                                    }
                                }),
                                (0, P.jsx)(`div`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: r ? 10 : 11,
                                        fontWeight: 600,
                                        letterSpacing: 2.2,
                                        color: `rgba(255,255,255,0.45)`,
                                        marginBottom: 2
                                    },
                                    children: v ? `THE ELDER` : l.telegraph
                                }),
                                (0, P.jsx)(`div`, {
                                    style: {
                                        fontFamily: `'Pirata One', cursive`,
                                        fontSize: r ? 28 : 32,
                                        letterSpacing: 1,
                                        lineHeight: 1,
                                        color: v ? `#ff6688` : f.color,
                                        textShadow: `0 2px 16px ${f.color}66`
                                    },
                                    children: f.title
                                }),
                                f.best !== `Fight` && (0, P.jsxs)(`div`, {
                                    style: {
                                        display: `inline-block`,
                                        marginTop: r ? 8 : 10,
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 11,
                                        letterSpacing: 1.5,
                                        padding: `4px 12px`,
                                        borderRadius: 999,
                                        color: `#88eebb`,
                                        border: `1px solid rgba(136,238,187,0.55)`,
                                        background: `rgba(20,50,36,0.7)`
                                    },
                                    children: [
                                        `BEST → `,
                                        f.best
                                    ]
                                }),
                                f.best === `Fight` && (0, P.jsx)(`div`, {
                                    style: {
                                        display: `inline-block`,
                                        marginTop: r ? 8 : 10,
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 11,
                                        letterSpacing: 1.5,
                                        padding: `4px 12px`,
                                        borderRadius: 999,
                                        color: `#eecc88`,
                                        border: `1px solid rgba(238,204,136,0.45)`,
                                        background: `rgba(50,40,10,0.65)`
                                    },
                                    children: `FLEE COSTS MORE · PICK A HIT`
                                })
                            ]
                        }, `${e.intent}-${v}`),
                        _ && (0, P.jsxs)(i.div, {
                            initial: {
                                opacity: 0,
                                y: 12,
                                scale: .95
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                scale: 1
                            },
                            transition: {
                                delay: .15,
                                type: `spring`,
                                stiffness: 160
                            },
                            style: {
                                margin: `12px auto`,
                                maxWidth: 400,
                                textAlign: `center`,
                                padding: `14px 14px`,
                                borderRadius: 14,
                                border: `1px solid ${l.victoryBorder}`,
                                background: `linear-gradient(165deg, rgba(80,56,12,0.75), rgba(20,12,4,0.9))`
                            },
                            children: [
                                (0, P.jsxs)(`div`, {
                                    style: {
                                        fontFamily: `'Pirata One', cursive`,
                                        fontSize: 20,
                                        color: `#f0d878`
                                    },
                                    children: [
                                        e.enemyName,
                                        ` broken`
                                    ]
                                }),
                                (0, P.jsxs)(`div`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 12,
                                        letterSpacing: 1,
                                        color: `rgba(255,248,230,0.65)`,
                                        marginTop: 6
                                    },
                                    children: [
                                        `Final blow · `,
                                        e.lastPlayerHit,
                                        e.lastCrit ? ` · CRIT` : ``,
                                        e.lastCounter ? ` · COUNTER` : ``
                                    ]
                                }),
                                (0, P.jsxs)(`div`, {
                                    style: {
                                        display: `flex`,
                                        justifyContent: `center`,
                                        gap: 22,
                                        marginTop: 12,
                                        fontFamily: `'Pirata One', cursive`
                                    },
                                    children: [
                                        (0, P.jsxs)(`div`, {
                                            children: [
                                                (0, P.jsx)(`div`, {
                                                    style: {
                                                        fontSize: 11,
                                                        letterSpacing: 2,
                                                        color: `rgba(238,221,68,0.55)`,
                                                        fontFamily: `'Cinzel', serif`
                                                    },
                                                    children: `GOLD`
                                                }),
                                                (0, P.jsxs)(`div`, {
                                                    style: {
                                                        color: `#eedd44`,
                                                        fontSize: 26
                                                    },
                                                    children: [
                                                        `+`,
                                                        e.victoryGold
                                                    ]
                                                })
                                            ]
                                        }),
                                        (0, P.jsxs)(`div`, {
                                            children: [
                                                (0, P.jsx)(`div`, {
                                                    style: {
                                                        fontSize: 11,
                                                        letterSpacing: 2,
                                                        color: `rgba(136,238,187,0.55)`,
                                                        fontFamily: `'Cinzel', serif`
                                                    },
                                                    children: `SCORE`
                                                }),
                                                (0, P.jsxs)(`div`, {
                                                    style: {
                                                        color: `#88eebb`,
                                                        fontSize: 26
                                                    },
                                                    children: [
                                                        `+`,
                                                        e.victoryPts
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }),
                        e.phase !== `fled` && (0, P.jsxs)(`div`, {
                            style: {
                                display: `grid`,
                                gridTemplateColumns: `1fr auto 1fr`,
                                gap: r ? 8 : 12,
                                alignItems: `center`,
                                marginBottom: 8,
                                marginTop: h ? 0 : 6,
                                paddingTop: e.phase === `player_result` || e.phase === `enemy_result` ? 18 : 0,
                                overflow: `visible`
                            },
                            children: [
                                (0, P.jsx)(Ft, {
                                    side: `left`,
                                    name: `You`,
                                    hull: t.hull,
                                    max: t.maxHull,
                                    pct: d,
                                    color: `#88eebb`,
                                    float: e.phase === `enemy_result` ? e.lastEnemyHit : 0,
                                    floatBad: !0,
                                    pulse: e.phase === `enemy_result`,
                                    warn: re
                                }),
                                (0, P.jsx)(`div`, {
                                    style: {
                                        fontFamily: `'Pirata One', cursive`,
                                        fontSize: 20,
                                        color: _ ? `#f0d878` : l.accent,
                                        textShadow: `0 0 12px ${l.glow}`,
                                        lineHeight: 1
                                    },
                                    children: _ ? `☠` : `⚔`
                                }),
                                (0, P.jsx)(Ft, {
                                    side: `right`,
                                    name: jt[c],
                                    hull: e.enemyHull,
                                    max: e.enemyMaxHull,
                                    pct: u,
                                    color: l.accent,
                                    float: e.phase === `player_result` || _ ? e.lastPlayerHit : 0,
                                    floatBad: !1,
                                    pulse: e.phase === `player_result`,
                                    warn: ne && !_
                                })
                            ]
                        }),
                        h && (0, P.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                justifyContent: `center`,
                                alignItems: `center`,
                                gap: 5,
                                marginBottom: r ? 6 : 8,
                                flexWrap: `wrap`
                            },
                            children: [
                                [
                                    0,
                                    1,
                                    2
                                ].map((t)=>(0, P.jsx)(`div`, {
                                        style: {
                                            width: r ? 8 : 9,
                                            height: r ? 8 : 9,
                                            borderRadius: `50%`,
                                            background: t < e.momentum ? l.accent : `rgba(255,255,255,0.12)`,
                                            boxShadow: t < e.momentum ? `0 0 8px ${l.accent}` : `none`
                                        }
                                    }, t)),
                                (0, P.jsx)(`span`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: r ? 9 : 10,
                                        letterSpacing: 1.2,
                                        color: l.accentSoft
                                    },
                                    children: `MOMENTUM`
                                })
                            ]
                        }),
                        !h && (0, P.jsx)(n, {
                            mode: `wait`,
                            children: (0, P.jsx)(i.div, {
                                initial: {
                                    opacity: 0,
                                    y: 6
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: r ? 14 : 15,
                                    color: _ ? `#f0d878` : e.lastCounter && e.phase === `player_result` ? `#88eebb` : e.phase === `enemy_result` ? `#ff8899` : `rgba(255,248,230,0.88)`,
                                    textAlign: `center`,
                                    marginBottom: 12,
                                    minHeight: r ? 28 : 40,
                                    lineHeight: 1.4,
                                    textShadow: `0 1px 6px rgba(0,0,0,0.85)`,
                                    padding: `0 4px`
                                },
                                children: _ ? se : a
                            }, a + e.phase)
                        }),
                        h && (0, P.jsx)(`div`, {
                            style: {
                                display: `flex`,
                                flexDirection: r ? `column` : `row`,
                                gap: r ? 6 : 8,
                                justifyContent: `center`
                            },
                            children: ee.map((t)=>{
                                let n = t.id === 0 && e.intent === `grapple` || t.id === 1 && e.intent === `volley`, a = t.id === 0 && e.intent === `volley` || t.id === 1 && e.intent === `grapple`, o = t.id === 2 && e.intent === `plunder`, c = t.id === 2 ? o ? `⚠ ${t.weak}` : t.beats : n ? `▸ ${t.beats}` : a ? `▸ ${t.weak}` : t.beats;
                                return (0, P.jsxs)(i.button, {
                                    whileHover: {
                                        scale: 1.03,
                                        y: -2
                                    },
                                    whileTap: {
                                        scale: .97
                                    },
                                    onClick: ()=>s(t.id),
                                    "aria-label": `${t.label}. ${t.tag}. ${n ? t.beats : a ? t.weak : t.beats}`,
                                    style: {
                                        flex: 1,
                                        position: `relative`,
                                        minHeight: r ? 48 : void 0,
                                        padding: r ? `10px 12px` : `12px 11px`,
                                        borderRadius: r ? 12 : 14,
                                        border: n ? `2px solid ${t.color}` : a || o ? `1.5px solid rgba(255,100,100,0.55)` : `1.5px solid ${t.color}55`,
                                        background: n ? `linear-gradient(160deg, ${t.color}38, rgba(0,0,0,0.78))` : a || o ? `linear-gradient(160deg, rgba(60,10,10,0.78), rgba(0,0,0,0.82))` : `linear-gradient(160deg, rgba(0,0,0,0.78), ${t.color}14)`,
                                        cursor: `pointer`,
                                        textAlign: `left`,
                                        color: `#e8e0d0`,
                                        boxShadow: n ? `0 0 22px ${t.color}44` : `none`
                                    },
                                    children: [
                                        !r && (0, P.jsx)(`span`, {
                                            style: {
                                                position: `absolute`,
                                                top: 8,
                                                right: 8,
                                                width: 18,
                                                height: 18,
                                                borderRadius: 5,
                                                display: `flex`,
                                                alignItems: `center`,
                                                justifyContent: `center`,
                                                fontFamily: `'Cinzel', serif`,
                                                fontSize: 10,
                                                letterSpacing: 0,
                                                color: `rgba(255,255,255,0.45)`,
                                                border: `1px solid rgba(255,255,255,0.18)`,
                                                background: `rgba(0,0,0,0.35)`
                                            },
                                            children: t.id + 1
                                        }),
                                        (0, P.jsxs)(`div`, {
                                            style: {
                                                display: `flex`,
                                                alignItems: `center`,
                                                gap: r ? 10 : 8
                                            },
                                            children: [
                                                T[t.icon] && (0, P.jsx)(`img`, {
                                                    src: T[t.icon],
                                                    alt: ``,
                                                    style: {
                                                        width: r ? 28 : 36,
                                                        height: r ? 28 : 36,
                                                        objectFit: `contain`,
                                                        flexShrink: 0
                                                    }
                                                }),
                                                (0, P.jsxs)(`div`, {
                                                    style: {
                                                        minWidth: 0,
                                                        flex: 1
                                                    },
                                                    children: [
                                                        (0, P.jsxs)(`div`, {
                                                            style: {
                                                                display: `flex`,
                                                                alignItems: `baseline`,
                                                                gap: 8,
                                                                flexWrap: `wrap`
                                                            },
                                                            children: [
                                                                (0, P.jsx)(`span`, {
                                                                    style: {
                                                                        fontFamily: `'Pirata One', cursive`,
                                                                        fontSize: r ? 18 : 20,
                                                                        color: t.color,
                                                                        lineHeight: 1
                                                                    },
                                                                    children: t.label
                                                                }),
                                                                (0, P.jsx)(`span`, {
                                                                    style: {
                                                                        fontFamily: `'Cinzel', serif`,
                                                                        fontSize: 9,
                                                                        letterSpacing: 1.3,
                                                                        color: n ? `#88eebb` : a || o ? `#ff8899` : `rgba(255,255,255,0.4)`
                                                                    },
                                                                    children: t.tag
                                                                }),
                                                                r && t.id !== 2 && (0, P.jsxs)(`span`, {
                                                                    style: {
                                                                        fontFamily: `'Cinzel', serif`,
                                                                        fontSize: 9,
                                                                        letterSpacing: .8,
                                                                        color: `rgba(255,255,255,0.35)`,
                                                                        marginLeft: `auto`
                                                                    },
                                                                    children: [
                                                                        `DMG `,
                                                                        t.dmg,
                                                                        ` · RISK `,
                                                                        t.risk
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        (0, P.jsx)(`div`, {
                                                            style: {
                                                                fontFamily: `'Cinzel', serif`,
                                                                fontSize: 10,
                                                                letterSpacing: 1,
                                                                marginTop: r ? 2 : 4,
                                                                color: n ? `#88eebb` : a || o ? `#ff8899` : `rgba(255,255,255,0.45)`
                                                            },
                                                            children: t.id === 2 && r ? `${c} · ${ie}` : c
                                                        }),
                                                        t.id === 2 && !r && (0, P.jsxs)(`div`, {
                                                            style: {
                                                                fontFamily: `'Cinzel', serif`,
                                                                fontSize: 12,
                                                                letterSpacing: 1,
                                                                marginTop: 6,
                                                                color: `#88ccee`
                                                            },
                                                            children: [
                                                                `Cost · `,
                                                                ie
                                                            ]
                                                        }),
                                                        t.id !== 2 && !r && (0, P.jsxs)(`div`, {
                                                            style: {
                                                                display: `flex`,
                                                                flexDirection: `column`
                                                            },
                                                            children: [
                                                                (0, P.jsx)(Mt, {
                                                                    label: `DMG`,
                                                                    filled: t.dmg,
                                                                    color: t.color
                                                                }),
                                                                (0, P.jsx)(Mt, {
                                                                    label: `RISK`,
                                                                    filled: t.risk,
                                                                    color: t.risk >= 3 ? `#ff6677` : `#eecc88`
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }, t.id);
                            })
                        }),
                        g && (0, P.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                flexDirection: `column`,
                                alignItems: `center`,
                                gap: 8
                            },
                            children: [
                                (e.phase === `player_result` || e.phase === `enemy_result`) && (0, P.jsx)(`div`, {
                                    style: {
                                        fontFamily: `'IM Fell English', cursive`,
                                        fontSize: 13,
                                        color: `rgba(255,255,255,0.45)`,
                                        textAlign: `center`
                                    },
                                    children: e.phase === `player_result` ? `Your attack is done. Tap for their counter.` : `Their attack is done. Tap to choose your next move.`
                                }),
                                (0, P.jsx)(i.button, {
                                    whileHover: {
                                        scale: 1.04
                                    },
                                    whileTap: {
                                        scale: .97
                                    },
                                    onClick: ()=>s(3),
                                    style: {
                                        padding: r ? `13px 28px` : `15px 36px`,
                                        borderRadius: 12,
                                        border: _ ? `2px solid ${l.victoryBorder}` : `1.5px solid ${l.accent}66`,
                                        background: _ ? `linear-gradient(135deg, rgba(200,150,40,0.55), rgba(80,50,10,0.85))` : `linear-gradient(135deg, ${l.accent}33, rgba(0,0,0,0.6))`,
                                        color: _ ? `#fff4c8` : `#e8e0d0`,
                                        fontFamily: `'Pirata One', cursive`,
                                        fontSize: r ? 18 : 20,
                                        letterSpacing: 1.5,
                                        cursor: `pointer`,
                                        boxShadow: _ ? `0 0 28px rgba(240,200,80,0.35)` : `0 0 18px ${l.glow}`
                                    },
                                    children: _ ? `CLAIM THE SPOILS` : e.phase === `fled` ? `BACK TO THE SEA` : e.phase === `player_result` ? `NEXT — THEIR ATTACK` : e.phase === `enemy_result` ? `NEXT — YOUR MOVE` : `CONTINUE`
                                })
                            ]
                        })
                    ]
                })
            ]
        }, `duel-${c}-${e.round}-${e.phase}`);
    }
    function Ft({ side: e, name: t, hull: r, max: a, pct: o, color: s, float: c, floatBad: l, pulse: u, warn: d }) {
        let f = d && (l || e === `left`) ? `#ff8899` : s;
        return (0, P.jsxs)(i.div, {
            animate: u ? {
                x: [
                    0,
                    -4,
                    4,
                    -3,
                    3,
                    0
                ]
            } : {
                x: 0
            },
            transition: {
                duration: .45
            },
            style: {
                position: `relative`,
                textAlign: e === `left` ? `left` : `right`
            },
            children: [
                (0, P.jsx)(`div`, {
                    style: {
                        fontFamily: `'Cinzel', serif`,
                        fontSize: 10,
                        letterSpacing: 1.2,
                        color: `rgba(255,255,255,0.48)`,
                        marginBottom: 3
                    },
                    children: t
                }),
                (0, P.jsxs)(`div`, {
                    style: {
                        fontFamily: `'Pirata One', cursive`,
                        fontSize: 22,
                        color: f,
                        lineHeight: 1,
                        textShadow: `0 0 12px ${f}66`
                    },
                    children: [
                        r,
                        (0, P.jsxs)(`span`, {
                            style: {
                                fontSize: 13,
                                color: `rgba(255,255,255,0.38)`
                            },
                            children: [
                                `/`,
                                a
                            ]
                        })
                    ]
                }),
                (0, P.jsx)(`div`, {
                    style: {
                        marginTop: 5,
                        height: 9,
                        borderRadius: 4,
                        background: `rgba(0,0,0,0.5)`,
                        overflow: `hidden`,
                        border: d ? `1px solid rgba(255,120,140,0.45)` : `1px solid rgba(255,255,255,0.1)`
                    },
                    children: (0, P.jsx)(i.div, {
                        animate: {
                            width: `${Math.round(o * 100)}%`
                        },
                        transition: {
                            type: `spring`,
                            stiffness: 120,
                            damping: 18
                        },
                        style: {
                            height: `100%`,
                            background: f,
                            borderRadius: 4
                        }
                    })
                }),
                (0, P.jsx)(n, {
                    children: c > 0 && (0, P.jsxs)(i.div, {
                        initial: {
                            opacity: 0,
                            y: 8,
                            scale: .8
                        },
                        animate: {
                            opacity: 1,
                            y: -24,
                            scale: 1.25
                        },
                        exit: {
                            opacity: 0
                        },
                        transition: {
                            duration: .7
                        },
                        style: {
                            position: `absolute`,
                            top: 0,
                            left: e === `left` ? void 0 : 0,
                            right: e === `left` ? 0 : void 0,
                            fontFamily: `'Pirata One', cursive`,
                            fontSize: 28,
                            color: l ? `#ff6677` : `#88eebb`,
                            textShadow: `0 2px 10px rgba(0,0,0,0.95)`,
                            pointerEvents: `none`
                        },
                        children: [
                            `−`,
                            c
                        ]
                    }, `${t}-${c}-${r}`)
                })
            ]
        });
    }
    var It = `/assets/hull-CGmPGbU0.png`, Lt = `/assets/vision-3Q65Za4i.png`, Rt = `/assets/power-CBX9SU5d.png`;
    function zt({ open: e, isMobile: t, ship: r, portUpgrades: a, upgradeToken: o, maxedComponents: s, cart: c, setCart: l, onboard: u, onDismissOnboard: d, onUpgradeComponent: f, onReroll: ee, freeReroll: p, onRepair: m, onSetSail: h }) {
        return (0, P.jsx)(n, {
            children: e && (0, P.jsxs)(i.div, {
                initial: {
                    y: 100,
                    opacity: 0
                },
                animate: {
                    y: 0,
                    opacity: 1
                },
                exit: {
                    y: 100,
                    opacity: 0
                },
                style: {
                    background: `rgba(5,10,18,0.985)`,
                    borderTop: `1px solid rgba(68,204,136,0.2)`,
                    padding: t ? `12px 12px calc(12px + env(safe-area-inset-bottom))` : `16px 24px`,
                    flexShrink: 0,
                    position: `relative`,
                    zIndex: 5,
                    maxHeight: t ? `62vh` : void 0,
                    overflowY: t ? `auto` : void 0
                },
                children: [
                    (0, P.jsxs)(`div`, {
                        style: {
                            maxWidth: 700,
                            margin: `0 auto`
                        },
                        children: [
                            (0, P.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    gap: 8,
                                    marginBottom: 12
                                },
                                children: [
                                    (0, P.jsx)(`img`, {
                                        src: `/assets/anchor-Bx3zJViJ.png`,
                                        alt: ``,
                                        style: {
                                            width: 40,
                                            height: 40,
                                            objectFit: `contain`
                                        }
                                    }),
                                    (0, P.jsx)(`span`, {
                                        style: {
                                            fontSize: 26,
                                            fontWeight: 700,
                                            color: `#44cc88`,
                                            letterSpacing: 2,
                                            fontFamily: `'Pirata One', cursive`
                                        },
                                        children: `SAFE HARBOR`
                                    })
                                ]
                            }),
                            u && d && (0, P.jsx)(w, {
                                tip: u,
                                isMobile: t,
                                onDismiss: d
                            }),
                            (0, P.jsxs)(`div`, {
                                style: {
                                    marginBottom: 16
                                },
                                children: [
                                    (0, P.jsx)(`div`, {
                                        style: {
                                            fontSize: 14,
                                            letterSpacing: 3,
                                            color: `rgba(255,255,255,0.5)`,
                                            fontFamily: `'Cinzel', serif`,
                                            marginBottom: 10
                                        },
                                        children: `SHIP COMPONENTS`
                                    }),
                                    (0, P.jsx)(`div`, {
                                        style: {
                                            display: `grid`,
                                            gridTemplateColumns: t ? `1fr` : `repeat(3,1fr)`,
                                            gap: 8
                                        },
                                        children: [
                                            {
                                                key: `hull`,
                                                label: `HULL`,
                                                img: `/assets/hull-CGmPGbU0.png`,
                                                color: `#44cc88`,
                                                effects: [
                                                    `Hull 20`,
                                                    `Hull 28 · −2 storm damage`,
                                                    `Hull 38 · −3 storm & sea damage`
                                                ]
                                            },
                                            {
                                                key: `weapon`,
                                                label: `ARMEMENT`,
                                                img: `/assets/power-CBX9SU5d.png`,
                                                color: `#ee6644`,
                                                effects: [
                                                    `Power 2`,
                                                    `Power 5 · higher minimum hits`,
                                                    `Power 9 · −3 combat damage taken`
                                                ]
                                            },
                                            {
                                                key: `nav`,
                                                label: `NAVIGATION`,
                                                img: `/assets/vision-3Q65Za4i.png`,
                                                color: `#6aaccc`,
                                                effects: [
                                                    `Vision 1`,
                                                    `Vision 2 · stacks with Spyglass`,
                                                    `Vision 3 · danger detect`
                                                ]
                                            }
                                        ].map((e)=>{
                                            let t = r.levels[e.key], n = t === 0 ? 50 : 110, i = t < 2 && r.gold >= n && !(t === 1 && s >= 2), a = t >= 2, o = t === 0 ? `II` : `III`;
                                            return (0, P.jsxs)(`div`, {
                                                onClick: ()=>i && f(e.key),
                                                style: {
                                                    background: `${e.color}12`,
                                                    border: `1px solid ${e.color}${i ? `66` : `22`}`,
                                                    borderRadius: 10,
                                                    padding: `12px 10px`,
                                                    cursor: i ? `pointer` : `default`,
                                                    opacity: i || a ? 1 : .5,
                                                    transition: `all 0.2s`
                                                },
                                                children: [
                                                    (0, P.jsxs)(`div`, {
                                                        style: {
                                                            display: `flex`,
                                                            justifyContent: `space-between`,
                                                            alignItems: `center`,
                                                            marginBottom: 6
                                                        },
                                                        children: [
                                                            (0, P.jsxs)(`div`, {
                                                                style: {
                                                                    display: `flex`,
                                                                    alignItems: `center`,
                                                                    gap: 6,
                                                                    fontSize: 13,
                                                                    color: e.color,
                                                                    fontFamily: `'Pirata One', cursive`
                                                                },
                                                                children: [
                                                                    (0, P.jsx)(`img`, {
                                                                        src: e.img,
                                                                        alt: ``,
                                                                        style: {
                                                                            width: 22,
                                                                            height: 22,
                                                                            objectFit: `contain`
                                                                        }
                                                                    }),
                                                                    e.label
                                                                ]
                                                            }),
                                                            (0, P.jsx)(`div`, {
                                                                style: {
                                                                    display: `flex`,
                                                                    gap: 3
                                                                },
                                                                children: [
                                                                    0,
                                                                    1,
                                                                    2
                                                                ].map((n)=>(0, P.jsx)(`div`, {
                                                                        style: {
                                                                            width: 8,
                                                                            height: 8,
                                                                            borderRadius: `50%`,
                                                                            background: n <= t ? e.color : `rgba(255,255,255,0.1)`
                                                                        }
                                                                    }, n))
                                                            })
                                                        ]
                                                    }),
                                                    (0, P.jsx)(`div`, {
                                                        style: {
                                                            fontSize: 13,
                                                            color: `rgba(255,255,255,0.65)`,
                                                            fontFamily: `'IM Fell English', cursive`,
                                                            marginBottom: 6
                                                        },
                                                        children: e.effects[t]
                                                    }),
                                                    !a && (0, P.jsx)(`div`, {
                                                        style: {
                                                            fontSize: 12,
                                                            color: i ? `#eedd44` : `rgba(255,255,255,0.25)`,
                                                            fontFamily: `'Cinzel', serif`,
                                                            letterSpacing: .5
                                                        },
                                                        children: t === 1 && s >= 2 ? `Only 2 components can reach III` : `Upgrade to ${o} · ${n}g`
                                                    }),
                                                    a && (0, P.jsx)(`div`, {
                                                        style: {
                                                            fontSize: 12,
                                                            color: e.color,
                                                            fontFamily: `'Cinzel', serif`
                                                        },
                                                        children: `✓ MAX`
                                                    })
                                                ]
                                            }, e.key);
                                        })
                                    })
                                ]
                            }),
                            (0, P.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    justifyContent: `space-between`,
                                    alignItems: `center`,
                                    marginBottom: 8,
                                    gap: 8
                                },
                                children: [
                                    (0, P.jsx)(`div`, {
                                        style: {
                                            fontSize: 16,
                                            color: `rgba(255,255,255,0.6)`,
                                            fontFamily: `'Pirata One', cursive`
                                        },
                                        children: `Available upgrades`
                                    }),
                                    (0, P.jsx)(i.button, {
                                        whileHover: {
                                            scale: 1.05
                                        },
                                        onClick: ee,
                                        style: {
                                            padding: t ? `10px 14px` : `4px 12px`,
                                            minHeight: t ? 44 : void 0,
                                            borderRadius: 6,
                                            border: p ? `1px solid rgba(238,221,68,0.55)` : `1px solid rgba(255,200,50,0.3)`,
                                            background: p ? `rgba(238,221,68,0.14)` : `rgba(255,200,50,0.08)`,
                                            cursor: `pointer`,
                                            color: `#eedd44`,
                                            fontSize: 13,
                                            fontFamily: `'Pirata One', cursive`,
                                            flexShrink: 0
                                        },
                                        children: p ? `Free reroll` : `Reroll 20g`
                                    })
                                ]
                            }),
                            (0, P.jsx)(`div`, {
                                style: {
                                    display: `grid`,
                                    gridTemplateColumns: t ? `1fr` : `repeat(2, 1fr)`,
                                    gap: 10,
                                    marginBottom: 12
                                },
                                children: I.filter((e)=>a.includes(e.id) || r.upgrades.includes(e.id)).map((e)=>{
                                    let t = r.upgrades.includes(e.id), n = c.includes(e.id), i = o ? 0 : e.cost, a = r.upgrades.length + c.length >= 2, s = !t && !n && r.gold >= i && !a, u = Ct[e.build], d = t ? `OWNED` : n ? i === 0 ? `IN CART · FREE` : `IN CART · ${i}g` : i === 0 ? `FREE` : `${i}g`;
                                    return (0, P.jsxs)(`div`, {
                                        onClick: ()=>{
                                            n ? l((t)=>t.filter((t)=>t !== e.id)) : s && l((t)=>[
                                                    ...t,
                                                    e.id
                                                ]);
                                        },
                                        style: {
                                            padding: `14px 14px`,
                                            borderRadius: 10,
                                            border: `1px solid ${t ? u + `66` : n ? `#44cc8866` : s ? u + `33` : `rgba(255,255,255,0.05)`}`,
                                            background: t ? `${u}18` : n ? `rgba(68,204,136,0.15)` : s ? `rgba(255,255,255,0.04)` : `rgba(255,255,255,0.01)`,
                                            cursor: s || n ? `pointer` : `default`,
                                            opacity: t || s || n ? 1 : .35,
                                            display: `flex`,
                                            alignItems: `center`,
                                            gap: 12
                                        },
                                        children: [
                                            (0, P.jsx)(`img`, {
                                                src: bt[e.id],
                                                alt: ``,
                                                style: {
                                                    width: 44,
                                                    height: 44,
                                                    objectFit: `contain`,
                                                    flexShrink: 0
                                                }
                                            }),
                                            (0, P.jsxs)(`div`, {
                                                style: {
                                                    minWidth: 0,
                                                    flex: 1
                                                },
                                                children: [
                                                    (0, P.jsxs)(`div`, {
                                                        style: {
                                                            display: `flex`,
                                                            justifyContent: `space-between`,
                                                            alignItems: `baseline`,
                                                            gap: 8
                                                        },
                                                        children: [
                                                            (0, P.jsx)(`div`, {
                                                                style: {
                                                                    fontSize: 17,
                                                                    fontWeight: 700,
                                                                    color: t ? u : n ? `#44cc88` : `#e8e0d0`,
                                                                    fontFamily: `'Pirata One', cursive`
                                                                },
                                                                children: e.name
                                                            }),
                                                            (0, P.jsx)(`div`, {
                                                                style: {
                                                                    fontSize: 12,
                                                                    letterSpacing: .5,
                                                                    flexShrink: 0,
                                                                    color: t ? u : n ? `#44cc88` : `#eedd44`,
                                                                    fontFamily: `'Cinzel', serif`
                                                                },
                                                                children: d
                                                            })
                                                        ]
                                                    }),
                                                    (0, P.jsx)(`div`, {
                                                        style: {
                                                            marginTop: 3
                                                        },
                                                        children: (0, P.jsx)(Tt, {
                                                            pros: e.pros,
                                                            cons: e.cons,
                                                            fontSize: 12,
                                                            opacity: .5
                                                        })
                                                    })
                                                ]
                                            })
                                        ]
                                    }, e.id);
                                })
                            }),
                            r.upgrades.length + c.length >= 2 && (0, P.jsx)(`div`, {
                                style: {
                                    fontSize: 12,
                                    color: `rgba(238,102,85,0.8)`,
                                    fontFamily: `'Cinzel', serif`,
                                    letterSpacing: 1,
                                    textAlign: `center`,
                                    marginBottom: 8
                                },
                                children: `MAX 2 SPECIAL ABILITIES`
                            })
                        ]
                    }),
                    (()=>{
                        let e = r.upgrades.includes(`greed`), t = r.upgrades.includes(`rider`) && !e, n = [
                            {
                                label: `Rum Barrel`,
                                baseDesc: `+8 hull`,
                                cost: 25,
                                gain: 8,
                                code: 60,
                                heal: t ? 4 : 8
                            },
                            {
                                label: `Full Repair`,
                                baseDesc: `Restore all`,
                                cost: 55,
                                gain: r.maxHull,
                                code: 61,
                                heal: t ? Math.floor(r.maxHull / 2) : r.maxHull
                            }
                        ];
                        return (0, P.jsxs)(P.Fragment, {
                            children: [
                                e && (0, P.jsx)(`div`, {
                                    style: {
                                        marginBottom: 8,
                                        padding: `8px 12px`,
                                        borderRadius: 8,
                                        border: `1px solid rgba(180,160,80,0.4)`,
                                        background: `rgba(40,35,15,0.55)`,
                                        fontFamily: `'IM Fell English', cursive`,
                                        fontSize: 14,
                                        color: `rgba(220,200,140,0.85)`,
                                        textAlign: `center`
                                    },
                                    children: `Cursed Greed refuses the dry dock — repairs are sealed.`
                                }),
                                t && (0, P.jsx)(`div`, {
                                    style: {
                                        marginBottom: 8,
                                        padding: `6px 12px`,
                                        borderRadius: 8,
                                        border: `1px solid rgba(68,204,136,0.28)`,
                                        background: `rgba(20,40,30,0.45)`,
                                        fontFamily: `'IM Fell English', cursive`,
                                        fontSize: 13,
                                        color: `rgba(140,220,180,0.8)`,
                                        textAlign: `center`
                                    },
                                    children: `Storm Rider — port repairs heal only half.`
                                }),
                                (0, P.jsx)(`div`, {
                                    style: {
                                        display: `flex`,
                                        gap: 8,
                                        marginBottom: 16
                                    },
                                    children: n.map((n)=>{
                                        let a = r.gold >= n.cost && r.hull < r.maxHull && !e, o = e ? `Cursed Greed blocks repairs` : t ? `+${n.heal} hull (half)` : n.baseDesc;
                                        return (0, P.jsxs)(i.button, {
                                            whileTap: {
                                                scale: a ? .97 : 1
                                            },
                                            onClick: ()=>{
                                                a && m(n.gain, n.cost, n.code);
                                            },
                                            disabled: !a,
                                            title: e ? `Cursed Greed prevents repairs` : void 0,
                                            "aria-disabled": !a,
                                            style: {
                                                flex: 1,
                                                padding: `10px 8px`,
                                                borderRadius: 10,
                                                textAlign: `center`,
                                                border: `1px solid ${e ? `rgba(120,120,140,0.4)` : `rgba(68,204,136,0.3)`}`,
                                                background: e ? `linear-gradient(135deg, rgba(12,12,18,0.9) 0%, rgba(40,40,55,0.45) 100%)` : `rgba(68,204,136,0.08)`,
                                                cursor: a ? `pointer` : `not-allowed`,
                                                opacity: e ? .55 : a ? 1 : .4,
                                                filter: e ? `grayscale(0.85)` : void 0
                                            },
                                            children: [
                                                (0, P.jsx)(`div`, {
                                                    style: {
                                                        fontSize: 13,
                                                        color: e ? `rgba(160,160,180,0.75)` : `#44cc88`,
                                                        fontFamily: `'Pirata One', cursive`
                                                    },
                                                    children: n.label
                                                }),
                                                (0, P.jsx)(`div`, {
                                                    style: {
                                                        fontSize: 11,
                                                        color: e ? `rgba(180,170,200,0.65)` : `rgba(255,255,255,0.5)`
                                                    },
                                                    children: o
                                                }),
                                                (0, P.jsx)(`div`, {
                                                    style: {
                                                        fontSize: 12,
                                                        color: e ? `rgba(140,140,160,0.7)` : `#eedd44`,
                                                        marginTop: 4,
                                                        letterSpacing: +!!e
                                                    },
                                                    children: e ? `BLOCKED` : `◆ ${n.cost}g`
                                                })
                                            ]
                                        }, n.label);
                                    })
                                })
                            ]
                        });
                    })(),
                    (()=>{
                        let e = c.map((e)=>I.find((t)=>t.id === e)?.name).filter(Boolean), t = c.reduce((e, t)=>e + (I.find((e)=>e.id === t)?.cost ?? 0), 0), n = o ? 0 : t, a = Math.max(0, r.gold - n), s = c.length > 0;
                        return (0, P.jsxs)(P.Fragment, {
                            children: [
                                s && (0, P.jsxs)(`div`, {
                                    style: {
                                        marginBottom: 8,
                                        padding: `8px 12px`,
                                        borderRadius: 8,
                                        textAlign: `center`,
                                        border: `1px solid rgba(200,160,48,0.35)`,
                                        background: `rgba(40,30,8,0.55)`,
                                        fontFamily: `'IM Fell English', cursive`,
                                        fontSize: 14,
                                        color: `rgba(240,216,120,0.9)`
                                    },
                                    children: [
                                        `Buying `,
                                        e.join(` · `),
                                        o ? ` · FREE token` : ` (${n}g)`,
                                        ` · `,
                                        `gold after: `,
                                        a
                                    ]
                                }),
                                (0, P.jsxs)(i.button, {
                                    whileHover: {
                                        scale: 1.02
                                    },
                                    whileTap: {
                                        scale: .98
                                    },
                                    onClick: h,
                                    style: {
                                        width: `100%`,
                                        padding: `14px`,
                                        borderRadius: 12,
                                        border: s ? `2px solid rgba(200,160,48,0.75)` : `2px solid rgba(200,160,48,0.5)`,
                                        background: s ? `rgba(200,160,48,0.18)` : `rgba(200,160,48,0.1)`,
                                        color: `#c8a030`,
                                        fontSize: 18,
                                        fontFamily: `'Pirata One', cursive`,
                                        letterSpacing: 3,
                                        cursor: `pointer`,
                                        boxShadow: s ? `0 0 20px rgba(200,160,48,0.2)` : void 0
                                    },
                                    children: [
                                        (0, P.jsx)(S, {
                                            name: `anchor`,
                                            size: 22,
                                            style: {
                                                marginRight: 8
                                            }
                                        }),
                                        s ? o ? `SET SAIL · CLAIM FREE` : `SET SAIL · BUY (${n}g)` : `SET SAIL`
                                    ]
                                }),
                                s && (0, P.jsx)(`div`, {
                                    style: {
                                        marginTop: 6,
                                        textAlign: `center`,
                                        fontSize: 11,
                                        letterSpacing: 1,
                                        color: `rgba(255,255,255,0.35)`,
                                        fontFamily: `'Cinzel', serif`
                                    },
                                    children: `Purchases apply when you sail`
                                })
                            ]
                        });
                    })()
                ]
            })
        });
    }
    var R = `0x01396d5df31922799610a9710bc69c5cb59c3427b400403d43c198de5d0003e3`;
    new Ke({
        nodeUrl: O
    });
    async function Bt(e, t, n, r, i, a) {
        let o = new TextEncoder().encode(a.slice(0, 31)), s = `0x` + (Array.from(o).map((e)=>e.toString(16).padStart(2, `0`)).join(``) || `00`);
        return await e.execute([
            {
                contractAddress: R,
                entrypoint: `submit_score`,
                calldata: [
                    t.toString(),
                    n.toString(),
                    r.toString(),
                    i.toString(),
                    s,
                    `1`
                ]
            }
        ]);
    }
    function Vt({ payload: e, isMobile: t, onShare: n }) {
        return (0, P.jsxs)(i.div, {
            initial: {
                opacity: 0,
                y: 8
            },
            animate: {
                opacity: 1,
                y: 0
            },
            style: {
                width: `100%`,
                maxWidth: t ? `92vw` : 420,
                borderRadius: 16,
                border: `1px solid rgba(200,160,48,0.45)`,
                background: `linear-gradient(160deg, rgba(28,18,6,0.95), rgba(6,10,18,0.96))`,
                boxShadow: `0 0 28px rgba(200,160,48,0.12)`,
                overflow: `hidden`,
                marginBottom: 10
            },
            children: [
                (0, P.jsxs)(`div`, {
                    style: {
                        padding: t ? `14px 16px 10px` : `18px 20px 12px`,
                        backgroundImage: `linear-gradient(to bottom, rgba(6,10,18,0.35), rgba(6,10,18,0.92)), url(/scenes/storm.jpg)`,
                        backgroundSize: `cover`,
                        backgroundPosition: `center`
                    },
                    children: [
                        (0, P.jsx)(`div`, {
                            style: {
                                fontFamily: `'Cinzel', serif`,
                                fontSize: 11,
                                letterSpacing: 3,
                                color: `rgba(200,160,48,0.85)`
                            },
                            children: e.isDaily ? `DAILY CHALLENGE` : `VOYAGE LOG`
                        }),
                        (0, P.jsx)(`div`, {
                            style: {
                                fontFamily: `'Pirata One', cursive`,
                                fontSize: t ? 26 : 32,
                                color: `#e8d8a8`,
                                letterSpacing: 2,
                                marginTop: 4
                            },
                            children: e.runTitle
                        }),
                        (0, P.jsxs)(`div`, {
                            style: {
                                fontFamily: `'IM Fell English', cursive`,
                                fontSize: 14,
                                color: `rgba(255,255,255,0.6)`,
                                marginTop: 2
                            },
                            children: [
                                `Sunk by `,
                                e.deathName
                            ]
                        })
                    ]
                }),
                (0, P.jsx)(`div`, {
                    style: {
                        display: `grid`,
                        gridTemplateColumns: `repeat(3, 1fr)`,
                        gap: 8,
                        padding: `12px 16px`
                    },
                    children: [
                        {
                            label: `SCORE`,
                            val: e.score.toLocaleString(),
                            color: `#eedd44`
                        },
                        {
                            label: `TURNS`,
                            val: String(e.turn),
                            color: `rgba(255,255,255,0.75)`
                        },
                        {
                            label: `GOLD`,
                            val: String(e.gold),
                            color: `#eedd44`
                        }
                    ].map((e)=>(0, P.jsxs)(`div`, {
                            style: {
                                textAlign: `center`
                            },
                            children: [
                                (0, P.jsx)(`div`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 10,
                                        letterSpacing: 2,
                                        color: `rgba(255,255,255,0.35)`
                                    },
                                    children: e.label
                                }),
                                (0, P.jsx)(`div`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 20,
                                        fontWeight: 700,
                                        color: e.color
                                    },
                                    children: e.val
                                })
                            ]
                        }, e.label))
                }),
                (0, P.jsxs)(`div`, {
                    style: {
                        padding: `0 16px 14px`,
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 8,
                        alignItems: `center`
                    },
                    children: [
                        (0, P.jsxs)(`div`, {
                            style: {
                                fontFamily: `'Cinzel', serif`,
                                fontSize: 11,
                                letterSpacing: 1,
                                color: `rgba(255,255,255,0.3)`
                            },
                            children: [
                                e.isDaily ? `Blind map · revealed at 00:00 UTC` : `Seed ${e.seed}`,
                                ` · playcorsair.xyz`
                            ]
                        }),
                        (0, P.jsx)(i.button, {
                            whileHover: {
                                scale: 1.04
                            },
                            whileTap: {
                                scale: .97
                            },
                            onClick: n,
                            style: {
                                width: `100%`,
                                padding: `12px 18px`,
                                borderRadius: 10,
                                border: `1px solid rgba(255,255,255,0.28)`,
                                background: `rgba(0,0,0,0.45)`,
                                color: `#fff`,
                                cursor: `pointer`,
                                fontSize: 16,
                                letterSpacing: 1,
                                fontFamily: `'Pirata One', cursive`
                            },
                            children: `𝕏 SHARE THIS VOYAGE`
                        })
                    ]
                })
            ]
        });
    }
    async function Ht(e) {
        try {
            if (typeof navigator < `u` && navigator.share) {
                await navigator.share({
                    text: e
                });
                return;
            }
        } catch  {}
        window.open(`https://x.com/intent/post?text=${encodeURIComponent(e)}`, `_blank`);
    }
    function Ut({ status: e, onRetry: t }) {
        if (e.kind === `idle`) return null;
        if (e.kind === `local`) return (0, P.jsx)(z, {
            tone: `muted`,
            children: `Local voyage — not ranked. Connect + server seed to climb the board.`
        });
        if (e.kind === `sending`) return (0, P.jsx)(z, {
            tone: `info`,
            pulse: !0,
            children: (0, P.jsxs)(`span`, {
                style: {
                    display: `inline-flex`,
                    alignItems: `center`,
                    gap: 8
                },
                children: [
                    (0, P.jsx)(Wt, {}),
                    ` Logging the voyage to the harbor…`
                ]
            })
        });
        if (e.kind === `ok`) return e.daily ? (0, P.jsx)(z, {
            tone: `daily`,
            children: (0, P.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    alignItems: `center`,
                    gap: 4
                },
                children: [
                    (0, P.jsxs)(`div`, {
                        style: {
                            display: `inline-flex`,
                            alignItems: `center`,
                            gap: 8,
                            fontFamily: `'Pirata One', cursive`,
                            fontSize: 16,
                            letterSpacing: 2,
                            color: `#88ddff`
                        },
                        children: [
                            (0, P.jsx)(S, {
                                name: `sun`,
                                size: 18
                            }),
                            ` DAILY SCORE PUBLISHED`
                        ]
                    }),
                    (0, P.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `rgba(180,220,255,0.7)`,
                            fontFamily: `'Cinzel', serif`,
                            letterSpacing: 1
                        },
                        children: `You're on today's board`
                    })
                ]
            })
        }) : (0, P.jsx)(z, {
            tone: `ok`,
            children: (0, P.jsx)(`span`, {
                style: {
                    fontFamily: `'Pirata One', cursive`,
                    fontSize: 15,
                    letterSpacing: 2
                },
                children: `✓ SCORE SAVED — ON THE LEADERBOARD`
            })
        });
        if (e.kind === `queued`) return (0, P.jsx)(z, {
            tone: `warn`,
            children: (0, P.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    alignItems: `center`,
                    gap: 8
                },
                children: [
                    (0, P.jsx)(`div`, {
                        style: {
                            fontFamily: `'Pirata One', cursive`,
                            fontSize: 14,
                            letterSpacing: 1,
                            color: `#eec070`
                        },
                        children: `Harbor lag — voyage queued`
                    }),
                    (0, P.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `rgba(255,255,255,0.5)`,
                            fontFamily: `'IM Fell English', cursive`,
                            maxWidth: 320,
                            lineHeight: 1.35
                        },
                        children: e.step === `log` ? `Could not save the run log. Retry now, or it will send on your next visit.` : `Log saved, approval pending. Retry now, or it will finish on your next visit.`
                    }),
                    t && (0, P.jsx)(`button`, {
                        type: `button`,
                        onClick: t,
                        style: {
                            marginTop: 2,
                            padding: `8px 18px`,
                            borderRadius: 8,
                            border: `1px solid rgba(238,192,112,0.55)`,
                            background: `rgba(238,192,112,0.12)`,
                            color: `#eec070`,
                            cursor: `pointer`,
                            fontSize: 13,
                            letterSpacing: 2,
                            fontFamily: `'Pirata One', cursive`
                        },
                        children: `RETRY SUBMIT`
                    })
                ]
            })
        });
        let n = e.raison === `seed non verifiable` ? `Harbor seed missing — sail again for a fresh server seed, then retry.` : e.raison === `score non reproductible` ? `Replay did not match this voyage. Score not ranked.` : e.raison ?? `The harbor could not verify this voyage.`;
        return (0, P.jsx)(z, {
            tone: `bad`,
            children: (0, P.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    alignItems: `center`,
                    gap: 8
                },
                children: [
                    (0, P.jsx)(`div`, {
                        style: {
                            fontFamily: `'Pirata One', cursive`,
                            fontSize: 14,
                            letterSpacing: 1,
                            color: `#ee8899`
                        },
                        children: `Score not accepted`
                    }),
                    (0, P.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `rgba(255,255,255,0.5)`,
                            fontFamily: `'IM Fell English', cursive`,
                            maxWidth: 320,
                            lineHeight: 1.35
                        },
                        children: n
                    }),
                    t && (0, P.jsx)(`button`, {
                        type: `button`,
                        onClick: t,
                        style: {
                            marginTop: 2,
                            padding: `8px 18px`,
                            borderRadius: 8,
                            border: `1px solid rgba(238,136,153,0.45)`,
                            background: `rgba(238,100,120,0.1)`,
                            color: `#ee8899`,
                            cursor: `pointer`,
                            fontSize: 13,
                            letterSpacing: 2,
                            fontFamily: `'Pirata One', cursive`
                        },
                        children: `RETRY SUBMIT`
                    })
                ]
            })
        });
    }
    function z({ children: e, tone: t, pulse: n }) {
        let r = {
            muted: {
                border: `rgba(255,255,255,0.12)`,
                bg: `rgba(0,0,0,0.35)`
            },
            info: {
                border: `rgba(136,180,220,0.4)`,
                bg: `rgba(20,40,60,0.75)`
            },
            ok: {
                border: `rgba(68,204,136,0.5)`,
                bg: `rgba(10,40,25,0.8)`
            },
            daily: {
                border: `rgba(100,200,255,0.55)`,
                bg: `rgba(8,30,55,0.85)`
            },
            warn: {
                border: `rgba(238,192,112,0.45)`,
                bg: `rgba(40,30,10,0.8)`
            },
            bad: {
                border: `rgba(238,100,120,0.45)`,
                bg: `rgba(40,12,18,0.8)`
            }
        }[t];
        return (0, P.jsx)(i.div, {
            initial: {
                opacity: 0,
                y: 8
            },
            animate: {
                opacity: 1,
                y: 0
            },
            style: {
                width: `100%`,
                maxWidth: 380,
                padding: `12px 16px`,
                borderRadius: 12,
                border: `1px solid ${r.border}`,
                background: r.bg,
                textAlign: `center`,
                fontSize: 13,
                color: `rgba(255,255,255,0.7)`,
                fontFamily: `'Cinzel', serif`,
                letterSpacing: 1,
                boxShadow: n ? `0 0 20px rgba(100,160,220,0.15)` : void 0
            },
            children: e
        });
    }
    function Wt() {
        return (0, P.jsx)(i.span, {
            "aria-hidden": !0,
            animate: {
                rotate: 360
            },
            transition: {
                repeat: 1 / 0,
                duration: 1,
                ease: `linear`
            },
            style: {
                display: `inline-block`,
                width: 12,
                height: 12,
                borderRadius: `50%`,
                border: `2px solid rgba(136,180,220,0.25)`,
                borderTopColor: `#88b4dc`
            }
        });
    }
    function Gt({ open: e, state: t, isMobile: r, isDailyRun: a, personalBest: o, isNewRecord: s, newFeats: c, nearFeats: l, submitStatus: u, onRetrySubmit: d, nftMinted: f, walletAddress: ee, account: p, onChainDone: g, setOnChainDone: te, submitting: v, setSubmitting: ne, connecting: re, onConnect: ie, showGuestDailyCta: ae, onPlayDaily: y, rangMois: oe, harborDown: se, restarting: x, onRestart: le, onHome: ue, onWatchReplay: de }) {
        let [pe, me] = (0, k.useState)(!1), he = m(), ge = he <= 1, _e = !a && !_() && !!y && !!ee, C = ae || _e, w = Ye(t.log), ve = !h()?.dogBayClear, ye = {
            padding: r ? `16px 36px` : `18px 48px`,
            borderRadius: 14,
            border: C ? `2px solid rgba(136,221,255,0.85)` : `2px solid rgba(200,160,48,0.85)`,
            background: C ? `linear-gradient(135deg, rgba(30,90,120,0.85) 0%, rgba(20,50,70,0.9) 100%)` : `linear-gradient(135deg, rgba(120,90,20,0.75) 0%, rgba(60,45,10,0.9) 100%)`,
            color: C ? `#a8e8ff` : `#f0d878`,
            cursor: x && !C ? `wait` : `pointer`,
            fontSize: r ? 22 : 26,
            fontWeight: 700,
            letterSpacing: 3,
            fontFamily: `'Pirata One', cursive`,
            boxShadow: C ? `0 0 28px rgba(80,180,220,0.35)` : `0 0 28px rgba(200,160,48,0.35)`,
            opacity: x && !C ? .7 : 1,
            width: r ? `min(92vw, 360px)` : void 0,
            textAlign: `center`
        }, T = {
            padding: `10px 22px`,
            borderRadius: 10,
            border: `1px solid rgba(255,255,255,0.18)`,
            background: `rgba(0,0,0,0.35)`,
            color: `rgba(255,255,255,0.55)`,
            cursor: `pointer`,
            fontSize: 14,
            letterSpacing: 2,
            fontFamily: `'Pirata One', cursive`
        };
        return (0, P.jsx)(n, {
            children: e && (0, P.jsxs)(i.div, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                transition: {
                    duration: .8
                },
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 200,
                    display: `flex`,
                    flexDirection: `column`,
                    alignItems: `center`,
                    justifyContent: `flex-start`,
                    background: `radial-gradient(ellipse at center, #1a0505 0%, #050008 50%, #000000 100%)`,
                    overflow: `hidden`,
                    overflowY: `auto`,
                    padding: r ? `24px 12px calc(28px + env(safe-area-inset-bottom))` : `40px 24px 48px`
                },
                children: [
                    (0, P.jsx)(i.div, {
                        animate: {
                            opacity: [
                                .3,
                                .6,
                                .3
                            ]
                        },
                        transition: {
                            repeat: 1 / 0,
                            duration: 3
                        },
                        style: {
                            position: `absolute`,
                            inset: 0,
                            background: `radial-gradient(ellipse at center, transparent 30%, rgba(150,0,0,0.4) 100%)`,
                            pointerEvents: `none`
                        }
                    }),
                    (0, P.jsxs)(`div`, {
                        style: {
                            position: `relative`,
                            zIndex: 1,
                            width: `100%`,
                            maxWidth: 560,
                            display: `flex`,
                            flexDirection: `column`,
                            alignItems: `center`
                        },
                        children: [
                            (0, P.jsx)(i.div, {
                                initial: {
                                    scale: 0,
                                    rotate: -20
                                },
                                animate: {
                                    scale: 1,
                                    rotate: 0
                                },
                                transition: {
                                    type: `spring`,
                                    stiffness: 120,
                                    delay: .15
                                },
                                style: {
                                    marginBottom: 4,
                                    filter: `drop-shadow(0 0 30px rgba(220,30,30,0.8))`
                                },
                                children: (0, P.jsx)(S, {
                                    name: `skull`,
                                    size: r ? 72 : 100
                                })
                            }),
                            (0, P.jsx)(i.div, {
                                initial: {
                                    opacity: 0,
                                    y: 16
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: .35
                                },
                                style: {
                                    fontSize: r ? 36 : 56,
                                    fontWeight: 700,
                                    color: `#ee4444`,
                                    fontFamily: `'Pirata One', cursive`,
                                    letterSpacing: r ? 3 : 5,
                                    textShadow: `0 0 40px rgba(220,30,30,0.8)`,
                                    marginBottom: 2,
                                    lineHeight: 1.05
                                },
                                children: `SHIPWRECKED`
                            }),
                            (0, P.jsx)(i.div, {
                                initial: {
                                    opacity: 0
                                },
                                animate: {
                                    opacity: 1
                                },
                                transition: {
                                    delay: .45
                                },
                                style: {
                                    fontSize: r ? 14 : 18,
                                    color: `rgba(200,160,48,0.75)`,
                                    fontFamily: `'Cinzel', serif`,
                                    letterSpacing: 2,
                                    marginBottom: 10,
                                    textAlign: `center`
                                },
                                children: t.runTitle
                            }),
                            (0, P.jsxs)(i.div, {
                                initial: {
                                    opacity: 0
                                },
                                animate: {
                                    opacity: 1
                                },
                                transition: {
                                    delay: .55
                                },
                                style: {
                                    display: `flex`,
                                    flexDirection: `column`,
                                    gap: 3,
                                    alignItems: `center`,
                                    marginBottom: 14,
                                    padding: `8px 16px`,
                                    borderRadius: 10,
                                    background: `rgba(150,0,0,0.14)`,
                                    border: `1px solid rgba(220,60,60,0.28)`,
                                    maxWidth: `100%`
                                },
                                children: [
                                    (0, P.jsxs)(`div`, {
                                        style: {
                                            fontSize: r ? 12 : 14,
                                            color: `#ee6655`,
                                            fontFamily: `'Cinzel', serif`,
                                            letterSpacing: 2
                                        },
                                        children: [
                                            `Sunk by `,
                                            w.name
                                        ]
                                    }),
                                    (0, P.jsx)(`div`, {
                                        style: {
                                            fontSize: r ? 12 : 13,
                                            color: `rgba(255,255,255,0.5)`,
                                            fontFamily: `'IM Fell English', cursive`,
                                            textAlign: `center`,
                                            lineHeight: 1.35
                                        },
                                        children: w.tip
                                    })
                                ]
                            }),
                            ve && (0, P.jsx)(i.div, {
                                initial: {
                                    opacity: 0
                                },
                                animate: {
                                    opacity: 1
                                },
                                transition: {
                                    delay: .6
                                },
                                style: {
                                    fontSize: r ? 13 : 14,
                                    color: `rgba(200,160,48,0.85)`,
                                    fontFamily: `'IM Fell English', cursive`,
                                    textAlign: `center`,
                                    marginBottom: 12,
                                    maxWidth: 380,
                                    lineHeight: 1.4
                                },
                                children: `Dog Bay is still uncharted — open Adventure and take Calm Bay.`
                            }),
                            (0, P.jsxs)(i.div, {
                                initial: {
                                    opacity: 0,
                                    y: 8
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: .65
                                },
                                style: {
                                    textAlign: `center`,
                                    marginBottom: 6
                                },
                                children: [
                                    (0, P.jsx)(`div`, {
                                        style: {
                                            fontSize: 11,
                                            letterSpacing: 3,
                                            color: `rgba(255,255,255,0.35)`,
                                            fontFamily: `'Cinzel', serif`
                                        },
                                        children: `SCORE`
                                    }),
                                    (0, P.jsxs)(`div`, {
                                        style: {
                                            fontSize: r ? 40 : 52,
                                            color: `#eedd44`,
                                            fontFamily: `'Cinzel', serif`,
                                            fontWeight: 700,
                                            lineHeight: 1.05
                                        },
                                        children: [
                                            t.score.toLocaleString(),
                                            (0, P.jsx)(`span`, {
                                                style: {
                                                    fontSize: r ? 16 : 20,
                                                    color: `rgba(238,221,68,0.55)`,
                                                    marginLeft: 6
                                                },
                                                children: `pts`
                                            })
                                        ]
                                    }),
                                    s && (0, P.jsx)(`div`, {
                                        style: {
                                            fontSize: 12,
                                            color: `#44ffaa`,
                                            fontFamily: `'Cinzel', serif`,
                                            letterSpacing: 2,
                                            marginTop: 4
                                        },
                                        children: `NEW BEST`
                                    }),
                                    !s && o > t.score && (0, P.jsxs)(`div`, {
                                        style: {
                                            fontSize: 12,
                                            color: `rgba(255,255,255,0.4)`,
                                            fontFamily: `'IM Fell English', cursive`,
                                            marginTop: 4
                                        },
                                        children: [
                                            `Best `,
                                            o.toLocaleString(),
                                            ` · `,
                                            o - t.score,
                                            ` short`
                                        ]
                                    })
                                ]
                            }),
                            ge && (0, P.jsx)(i.div, {
                                initial: {
                                    opacity: 0
                                },
                                animate: {
                                    opacity: 1
                                },
                                transition: {
                                    delay: .7
                                },
                                style: {
                                    fontSize: 13,
                                    color: `rgba(255,255,255,0.5)`,
                                    fontFamily: `'IM Fell English', cursive`,
                                    textAlign: `center`,
                                    marginBottom: 10,
                                    maxWidth: 340
                                },
                                children: `Every captain sinks the first time. The next voyage is where legends start.`
                            }),
                            (0, P.jsxs)(i.div, {
                                initial: {
                                    opacity: 0,
                                    y: 12
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: .8
                                },
                                style: {
                                    display: `flex`,
                                    flexDirection: `column`,
                                    alignItems: `center`,
                                    gap: 10,
                                    marginTop: 8,
                                    marginBottom: 14,
                                    width: `100%`
                                },
                                children: [
                                    se && (0, P.jsx)(`div`, {
                                        style: {
                                            fontSize: 12,
                                            color: `rgba(238,100,100,0.85)`,
                                            fontFamily: `'Cinzel', serif`,
                                            letterSpacing: 1,
                                            textAlign: `center`
                                        },
                                        children: `Harbor unreachable — try again when you're online`
                                    }),
                                    C && y ? (0, P.jsx)(i.button, {
                                        whileHover: {
                                            scale: 1.03
                                        },
                                        whileTap: {
                                            scale: .97
                                        },
                                        onClick: y,
                                        style: ye,
                                        children: `PLAY DAILY · 1 TRY`
                                    }) : (0, P.jsx)(i.button, {
                                        whileHover: {
                                            scale: 1.03
                                        },
                                        whileTap: {
                                            scale: .97
                                        },
                                        onClick: le,
                                        disabled: x,
                                        style: ye,
                                        children: x ? `PREPARING…` : `SAIL AGAIN`
                                    }),
                                    (0, P.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            gap: 10,
                                            flexWrap: `wrap`,
                                            justifyContent: `center`,
                                            alignItems: `center`
                                        },
                                        children: [
                                            C && (0, P.jsx)(i.button, {
                                                whileHover: {
                                                    scale: 1.04
                                                },
                                                whileTap: {
                                                    scale: .97
                                                },
                                                onClick: le,
                                                disabled: x,
                                                style: T,
                                                children: x ? `…` : `Sail free run`
                                            }),
                                            !C && _e && y && (0, P.jsx)(i.button, {
                                                whileHover: {
                                                    scale: 1.04
                                                },
                                                whileTap: {
                                                    scale: .97
                                                },
                                                onClick: y,
                                                style: {
                                                    ...T,
                                                    borderColor: `rgba(136,221,255,0.4)`,
                                                    color: `#88ddff`
                                                },
                                                children: `Daily · 1 try`
                                            }),
                                            !ee && (0, P.jsx)(i.button, {
                                                whileHover: {
                                                    scale: 1.04
                                                },
                                                whileTap: {
                                                    scale: .97
                                                },
                                                onClick: ie,
                                                disabled: re,
                                                style: {
                                                    ...T,
                                                    borderColor: `rgba(200,160,48,0.4)`,
                                                    color: `#c8a030`
                                                },
                                                children: re ? `…` : `Connect wallet`
                                            }),
                                            de && (0, P.jsx)(i.button, {
                                                whileHover: {
                                                    scale: 1.04
                                                },
                                                whileTap: {
                                                    scale: .97
                                                },
                                                onClick: de,
                                                style: {
                                                    ...T,
                                                    borderColor: `rgba(136,221,255,0.35)`,
                                                    color: `#88ddff`
                                                },
                                                children: `Watch replay`
                                            }),
                                            (0, P.jsx)(i.button, {
                                                whileHover: {
                                                    scale: 1.04
                                                },
                                                whileTap: {
                                                    scale: .97
                                                },
                                                onClick: ue,
                                                style: {
                                                    ...T,
                                                    border: `none`,
                                                    color: `rgba(255,255,255,0.28)`
                                                },
                                                children: `← Menu`
                                            })
                                        ]
                                    })
                                ]
                            }),
                            (0, P.jsx)(Ut, {
                                status: u,
                                onRetry: d
                            }),
                            c.length > 0 && (0, P.jsx)(i.div, {
                                initial: {
                                    opacity: 0,
                                    scale: .95
                                },
                                animate: {
                                    opacity: 1,
                                    scale: 1
                                },
                                transition: {
                                    delay: 1
                                },
                                style: {
                                    display: `flex`,
                                    flexDirection: `column`,
                                    gap: 6,
                                    alignItems: `center`,
                                    marginTop: 12,
                                    marginBottom: 8,
                                    padding: `10px 18px`,
                                    borderRadius: 12,
                                    background: `rgba(200,160,48,0.12)`,
                                    border: `1px solid rgba(238,221,68,0.5)`,
                                    width: `100%`
                                },
                                children: c.map((e)=>(0, P.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            alignItems: `center`,
                                            gap: 10
                                        },
                                        children: [
                                            (0, P.jsx)(S, {
                                                name: e.icon,
                                                size: 22
                                            }),
                                            (0, P.jsxs)(`div`, {
                                                style: {
                                                    textAlign: `left`
                                                },
                                                children: [
                                                    (0, P.jsxs)(`div`, {
                                                        style: {
                                                            fontFamily: `'Pirata One', cursive`,
                                                            fontSize: 15,
                                                            color: `#eedd44`
                                                        },
                                                        children: [
                                                            `NEW FEAT: `,
                                                            e.name
                                                        ]
                                                    }),
                                                    (0, P.jsxs)(`div`, {
                                                        style: {
                                                            fontFamily: `'Cinzel', serif`,
                                                            fontSize: 10,
                                                            color: `rgba(238,221,68,0.7)`,
                                                            letterSpacing: 1
                                                        },
                                                        children: [
                                                            `TITLE: `,
                                                            e.title
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    }, e.id))
                            }),
                            f.length > 0 && (0, P.jsx)(i.div, {
                                initial: {
                                    opacity: 0,
                                    y: 6
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    gap: 12,
                                    width: `100%`,
                                    marginTop: 10,
                                    padding: `10px 14px`,
                                    borderRadius: 12,
                                    border: `1px solid rgba(200,160,48,0.45)`,
                                    background: `rgba(20,16,8,0.75)`
                                },
                                children: (()=>{
                                    let e = He(f[0]), t = e ? D[e.rarity] : `#eedd88`;
                                    return (0, P.jsxs)(P.Fragment, {
                                        children: [
                                            e && (0, P.jsx)(`img`, {
                                                src: We(e.image),
                                                alt: ``,
                                                style: {
                                                    width: 44,
                                                    height: 58,
                                                    objectFit: `cover`,
                                                    borderRadius: 6,
                                                    border: `1px solid ${t}`,
                                                    flexShrink: 0
                                                }
                                            }),
                                            (0, P.jsxs)(`div`, {
                                                style: {
                                                    flex: 1,
                                                    minWidth: 0,
                                                    textAlign: `left`
                                                },
                                                children: [
                                                    (0, P.jsx)(`div`, {
                                                        style: {
                                                            fontSize: 10,
                                                            letterSpacing: 2,
                                                            color: t,
                                                            fontFamily: `'Cinzel', serif`
                                                        },
                                                        children: `NFT CLAIMED · MINT PENDING`
                                                    }),
                                                    (0, P.jsx)(`div`, {
                                                        style: {
                                                            fontSize: 14,
                                                            color: `#f0e6c8`,
                                                            fontFamily: `'Pirata One', cursive`,
                                                            overflow: `hidden`,
                                                            textOverflow: `ellipsis`,
                                                            whiteSpace: `nowrap`
                                                        },
                                                        children: f.map(Ge).join(` · `)
                                                    })
                                                ]
                                            })
                                        ]
                                    });
                                })()
                            }),
                            (0, P.jsx)(`button`, {
                                type: `button`,
                                onClick: ()=>me((e)=>!e),
                                style: {
                                    marginTop: 18,
                                    padding: `8px 16px`,
                                    borderRadius: 8,
                                    border: `1px solid rgba(255,255,255,0.12)`,
                                    background: `transparent`,
                                    color: `rgba(255,255,255,0.4)`,
                                    fontSize: 12,
                                    letterSpacing: 2,
                                    fontFamily: `'Cinzel', serif`,
                                    cursor: `pointer`
                                },
                                children: pe ? `▲ HIDE DETAILS` : `▼ VOYAGE DETAILS`
                            }),
                            (0, P.jsx)(n, {
                                children: pe && (0, P.jsxs)(i.div, {
                                    initial: {
                                        opacity: 0,
                                        height: 0
                                    },
                                    animate: {
                                        opacity: 1,
                                        height: `auto`
                                    },
                                    exit: {
                                        opacity: 0,
                                        height: 0
                                    },
                                    style: {
                                        overflow: `hidden`,
                                        width: `100%`,
                                        marginTop: 12
                                    },
                                    children: [
                                        (0, P.jsxs)(`div`, {
                                            style: {
                                                fontSize: r ? 13 : 16,
                                                color: `rgba(255,255,255,0.35)`,
                                                fontFamily: `'IM Fell English', cursive`,
                                                marginBottom: 14,
                                                textAlign: `center`,
                                                fontStyle: `italic`
                                            },
                                            children: [
                                                `"`,
                                                t.log,
                                                `"`
                                            ]
                                        }),
                                        (0, P.jsx)(`div`, {
                                            style: {
                                                display: `flex`,
                                                gap: 16,
                                                marginBottom: 14,
                                                flexWrap: `wrap`,
                                                justifyContent: `center`
                                            },
                                            children: [
                                                {
                                                    label: `TURNS`,
                                                    val: t.turn,
                                                    color: `rgba(255,255,255,0.6)`
                                                },
                                                {
                                                    label: `GOLD`,
                                                    val: t.ship.gold,
                                                    color: `#eedd44`
                                                },
                                                {
                                                    label: `HULL`,
                                                    val: `${t.ship.hull}/${t.ship.maxHull}`,
                                                    color: t.ship.hull <= 5 ? `#ee4444` : `#44cc88`
                                                },
                                                {
                                                    label: `VOYAGES`,
                                                    val: he,
                                                    color: `#88ddff`
                                                }
                                            ].map((e)=>(0, P.jsxs)(`div`, {
                                                    style: {
                                                        textAlign: `center`
                                                    },
                                                    children: [
                                                        (0, P.jsx)(`div`, {
                                                            style: {
                                                                fontSize: 10,
                                                                color: `rgba(255,255,255,0.3)`,
                                                                letterSpacing: 2,
                                                                fontFamily: `'Cinzel', serif`
                                                            },
                                                            children: e.label
                                                        }),
                                                        (0, P.jsx)(`div`, {
                                                            style: {
                                                                fontSize: 18,
                                                                color: e.color,
                                                                fontFamily: `'Cinzel', serif`,
                                                                fontWeight: 700
                                                            },
                                                            children: e.val
                                                        })
                                                    ]
                                                }, e.label))
                                        }),
                                        t.scoreBreakdown && (0, P.jsxs)(`div`, {
                                            style: {
                                                marginBottom: 14,
                                                padding: `10px 16px`,
                                                borderRadius: 10,
                                                border: `1px solid rgba(255,255,255,0.08)`,
                                                background: `rgba(0,0,0,0.3)`
                                            },
                                            children: [
                                                (0, P.jsx)(`div`, {
                                                    style: {
                                                        fontSize: 10,
                                                        color: `rgba(255,255,255,0.3)`,
                                                        letterSpacing: 2,
                                                        fontFamily: `'Cinzel', serif`,
                                                        marginBottom: 6,
                                                        textAlign: `center`
                                                    },
                                                    children: `BREAKDOWN`
                                                }),
                                                [
                                                    {
                                                        label: `MOVEMENT`,
                                                        val: t.scoreBreakdown.movement,
                                                        color: `#6aaccc`
                                                    },
                                                    {
                                                        label: `COMBAT`,
                                                        val: t.scoreBreakdown.combat,
                                                        color: `#ee6644`
                                                    },
                                                    {
                                                        label: `TREASURE`,
                                                        val: t.scoreBreakdown.treasure,
                                                        color: `#eedd44`
                                                    },
                                                    {
                                                        label: `STREAKS`,
                                                        val: t.scoreBreakdown.streaks,
                                                        color: `#cc44ee`
                                                    },
                                                    {
                                                        label: `FEATS`,
                                                        val: t.scoreBreakdown.achievements,
                                                        color: `#44cc88`
                                                    },
                                                    ...t.scoreBreakdown.other > 0 ? [
                                                        {
                                                            label: `BONUS`,
                                                            val: t.scoreBreakdown.other,
                                                            color: `#aaaaff`
                                                        }
                                                    ] : []
                                                ].filter((e)=>e.val > 0).map((e)=>(0, P.jsxs)(`div`, {
                                                        style: {
                                                            display: `flex`,
                                                            justifyContent: `space-between`,
                                                            marginBottom: 2
                                                        },
                                                        children: [
                                                            (0, P.jsx)(`span`, {
                                                                style: {
                                                                    fontSize: 11,
                                                                    color: `rgba(255,255,255,0.4)`,
                                                                    fontFamily: `'Cinzel', serif`
                                                                },
                                                                children: e.label
                                                            }),
                                                            (0, P.jsx)(`span`, {
                                                                style: {
                                                                    fontSize: 12,
                                                                    color: e.color,
                                                                    fontFamily: `'Cinzel', serif`,
                                                                    fontWeight: 700
                                                                },
                                                                children: e.val.toLocaleString()
                                                            })
                                                        ]
                                                    }, e.label))
                                            ]
                                        }),
                                        l.length > 0 && (0, P.jsxs)(`div`, {
                                            style: {
                                                marginBottom: 14,
                                                padding: `12px 14px`,
                                                borderRadius: 10,
                                                border: `1px solid rgba(136,221,255,0.3)`,
                                                background: `rgba(10,24,40,0.65)`
                                            },
                                            children: [
                                                (0, P.jsx)(`div`, {
                                                    style: {
                                                        fontFamily: `'Cinzel', serif`,
                                                        fontSize: 10,
                                                        letterSpacing: 2,
                                                        color: `rgba(136,221,255,0.8)`,
                                                        marginBottom: 8,
                                                        textAlign: `center`
                                                    },
                                                    children: `STILL ON THE TIDE`
                                                }),
                                                l.map((e)=>(0, P.jsxs)(`div`, {
                                                        style: {
                                                            marginTop: 6
                                                        },
                                                        children: [
                                                            (0, P.jsxs)(`div`, {
                                                                style: {
                                                                    display: `flex`,
                                                                    justifyContent: `space-between`,
                                                                    marginBottom: 3
                                                                },
                                                                children: [
                                                                    (0, P.jsx)(`div`, {
                                                                        style: {
                                                                            fontFamily: `'Pirata One', cursive`,
                                                                            fontSize: 14,
                                                                            color: `#c8e8ff`
                                                                        },
                                                                        children: e.feat.name
                                                                    }),
                                                                    (0, P.jsxs)(`div`, {
                                                                        style: {
                                                                            fontFamily: `'Cinzel', serif`,
                                                                            fontSize: 10,
                                                                            color: `rgba(255,255,255,0.4)`
                                                                        },
                                                                        children: [
                                                                            Math.round(e.ratio * 100),
                                                                            `%`
                                                                        ]
                                                                    })
                                                                ]
                                                            }),
                                                            (0, P.jsx)(`div`, {
                                                                style: {
                                                                    height: 3,
                                                                    borderRadius: 2,
                                                                    background: `rgba(255,255,255,0.08)`,
                                                                    overflow: `hidden`,
                                                                    marginBottom: 3
                                                                },
                                                                children: (0, P.jsx)(`div`, {
                                                                    style: {
                                                                        height: `100%`,
                                                                        width: `${Math.round(e.ratio * 100)}%`,
                                                                        background: `linear-gradient(90deg,#2a6a8a,#88ddff)`
                                                                    }
                                                                })
                                                            }),
                                                            (0, P.jsx)(`div`, {
                                                                style: {
                                                                    fontFamily: `'IM Fell English', cursive`,
                                                                    fontSize: 12,
                                                                    color: `rgba(255,255,255,0.5)`
                                                                },
                                                                children: e.line
                                                            })
                                                        ]
                                                    }, e.feat.id))
                                            ]
                                        }),
                                        (0, P.jsx)(`div`, {
                                            style: {
                                                fontSize: 11,
                                                color: `rgba(255,255,255,0.25)`,
                                                fontFamily: `'Cinzel', serif`,
                                                letterSpacing: 1,
                                                marginBottom: 12,
                                                textAlign: `center`
                                            },
                                            children: a ? b() ? `Seed ${t.seed} · Daily ${ce()}` : `Blind daily — seed at 00:00 UTC` : `Seed ${t.seed}`
                                        }),
                                        p && !g && (0, P.jsxs)(`div`, {
                                            style: {
                                                display: `flex`,
                                                flexDirection: `column`,
                                                alignItems: `center`,
                                                gap: 6,
                                                marginBottom: 12
                                            },
                                            children: [
                                                (0, P.jsx)(i.button, {
                                                    whileHover: {
                                                        scale: 1.04
                                                    },
                                                    disabled: v,
                                                    onClick: async ()=>{
                                                        ne(!0);
                                                        try {
                                                            await Bt(p, t.score, t.seed, t.turn, t.currentZone ?? 1, t.runTitle);
                                                        } catch (e) {
                                                            console.warn(`On-chain submit failed:`, e);
                                                        }
                                                        te(!0), ne(!1);
                                                    },
                                                    style: {
                                                        padding: `10px 24px`,
                                                        borderRadius: 8,
                                                        border: `1px solid rgba(200,160,48,0.35)`,
                                                        background: `rgba(200,160,48,0.08)`,
                                                        color: `#c8a030`,
                                                        fontSize: 14,
                                                        letterSpacing: 2,
                                                        cursor: `pointer`,
                                                        fontFamily: `'Pirata One', cursive`
                                                    },
                                                    children: v ? `ENGRAVING...` : (0, P.jsxs)(P.Fragment, {
                                                        children: [
                                                            (0, P.jsx)(S, {
                                                                name: `anchor`,
                                                                size: 14,
                                                                style: {
                                                                    marginRight: 6
                                                                }
                                                            }),
                                                            `ENGRAVE ON STARKNET`
                                                        ]
                                                    })
                                                }),
                                                (0, P.jsx)(`div`, {
                                                    style: {
                                                        fontSize: 10,
                                                        color: `rgba(255,255,255,0.3)`,
                                                        letterSpacing: 1,
                                                        fontFamily: `'Cinzel', serif`
                                                    },
                                                    children: `OPTIONAL`
                                                })
                                            ]
                                        }),
                                        (()=>{
                                            let e = new Date().toLocaleDateString(`en-US`, {
                                                month: `short`,
                                                day: `numeric`
                                            }), n = {
                                                legendary: 3,
                                                rare: 2,
                                                common: 1
                                            }, i = (t.relics ?? []).map((e)=>fe(e)).filter((e)=>!!e).sort((e, t)=>(n[t.rarity] ?? 0) - (n[e.rarity] ?? 0))[0], o = i ? `\nFound the ${i.name} relic along the way.` : ``, s = oe ? `\n⚔️ #${oe.rank} in Starktember — ${oe.total.toLocaleString()} pts across the month.` : ``, c = a ? `☀️ Daily Challenge — ${e} — ${t.score} pts before the storm claimed me.\nSame sea for every captain today. Can you beat me?${s}${o}\n⚓ @PlayCorsair\nhttps://playcorsair.xyz/\n\n#Tideborn #Starknet` : `🏴\u200d☠️ ${t.runTitle} — ${t.score} pts before the storm claimed me.\n${t.turn} turns · ${t.ship.gold} gold · No mercy.${o}\nSame waters, seed ${t.seed}. Dare to sail further? ⚓ @PlayCorsair\nhttps://playcorsair.xyz/\n\n#Tideborn #Starknet`;
                                            return (0, P.jsx)(Vt, {
                                                isMobile: r,
                                                onShare: ()=>{
                                                    Ht(c);
                                                },
                                                payload: {
                                                    score: t.score,
                                                    turn: t.turn,
                                                    gold: t.ship.gold,
                                                    runTitle: t.runTitle,
                                                    seed: t.seed,
                                                    deathName: w.name,
                                                    isDaily: a,
                                                    text: c
                                                }
                                            });
                                        })()
                                    ]
                                })
                            })
                        ]
                    })
                ]
            })
        });
    }
    function Kt({ queue: e, isMobile: t, onDismiss: r }) {
        let a = e[0] ?? null;
        if ((0, k.useEffect)(()=>{
            a && N(`nft`);
        }, [
            a
        ]), !a) return null;
        let o = He(a), s = o?.name ?? Ge(a), c = o?.rarity ?? `Rare`, l = D[c], u = Ue(a), d = o ? We(o.image) : null, f = e.length - 1;
        return (0, P.jsx)(n, {
            children: (0, P.jsxs)(i.div, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                exit: {
                    opacity: 0
                },
                onClick: r,
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 220,
                    cursor: `pointer`,
                    display: `flex`,
                    flexDirection: `column`,
                    alignItems: `center`,
                    justifyContent: `center`,
                    padding: t ? `20px 16px calc(20px + env(safe-area-inset-bottom))` : 32,
                    background: `radial-gradient(ellipse at 50% 35%, rgba(40,28,8,0.94) 0%, rgba(4,6,12,0.98) 70%)`
                },
                children: [
                    (0, P.jsx)(`div`, {
                        "aria-hidden": !0,
                        style: {
                            position: `absolute`,
                            inset: 0,
                            pointerEvents: `none`,
                            opacity: .35,
                            background: `radial-gradient(circle at 50% 40%, ${l}22 0%, transparent 55%)`
                        }
                    }),
                    (0, P.jsx)(i.div, {
                        initial: {
                            opacity: 0,
                            y: -12
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            delay: .08
                        },
                        style: {
                            fontFamily: `'Cinzel', serif`,
                            fontSize: t ? 11 : 13,
                            letterSpacing: 6,
                            color: `rgba(255,255,255,0.5)`,
                            marginBottom: 10,
                            textAlign: `center`,
                            position: `relative`
                        },
                        children: `THE TIDE YIELDS A RELIC`
                    }),
                    (0, P.jsxs)(i.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        transition: {
                            delay: .15
                        },
                        style: {
                            fontFamily: `'Cinzel', serif`,
                            fontSize: 11,
                            letterSpacing: 3,
                            color: l,
                            marginBottom: 18,
                            position: `relative`
                        },
                        children: [
                            u.toUpperCase(),
                            ` · `,
                            c.toUpperCase(),
                            ` NFT`
                        ]
                    }),
                    (0, P.jsxs)(i.div, {
                        initial: {
                            scale: .6,
                            rotate: -8,
                            opacity: 0
                        },
                        animate: {
                            scale: 1,
                            rotate: 0,
                            opacity: 1
                        },
                        transition: {
                            type: `spring`,
                            stiffness: 120,
                            damping: 14,
                            delay: .2
                        },
                        style: {
                            position: `relative`,
                            marginBottom: 22,
                            width: t ? 180 : 230,
                            aspectRatio: `3 / 4`,
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `center`
                        },
                        onClick: (e)=>e.stopPropagation(),
                        children: [
                            (0, P.jsx)(i.div, {
                                "aria-hidden": !0,
                                animate: {
                                    opacity: [
                                        .55,
                                        .2,
                                        .55
                                    ]
                                },
                                transition: {
                                    repeat: 1 / 0,
                                    duration: 2.6,
                                    ease: `easeInOut`
                                },
                                style: {
                                    position: `absolute`,
                                    inset: t ? -16 : -22,
                                    borderRadius: 22,
                                    border: `2px solid ${l}`,
                                    boxShadow: `0 0 50px ${l}55`,
                                    pointerEvents: `none`
                                }
                            }),
                            (0, P.jsx)(`div`, {
                                style: {
                                    position: `relative`,
                                    zIndex: 1,
                                    width: `100%`,
                                    height: `100%`,
                                    borderRadius: 16,
                                    overflow: `hidden`,
                                    border: `2px solid ${l}`,
                                    boxShadow: `0 0 40px ${l}88, 0 16px 40px rgba(0,0,0,0.65)`,
                                    background: `rgba(0,0,0,0.5)`
                                },
                                children: d ? (0, P.jsx)(`img`, {
                                    src: d,
                                    alt: s,
                                    style: {
                                        width: `100%`,
                                        height: `100%`,
                                        objectFit: `cover`,
                                        display: `block`
                                    }
                                }) : (0, P.jsx)(`div`, {
                                    style: {
                                        width: `100%`,
                                        height: `100%`,
                                        display: `flex`,
                                        alignItems: `center`,
                                        justifyContent: `center`,
                                        fontFamily: `'Pirata One', cursive`,
                                        fontSize: 48,
                                        color: l
                                    },
                                    children: s.slice(0, 1)
                                })
                            })
                        ]
                    }),
                    (0, P.jsx)(i.div, {
                        initial: {
                            opacity: 0,
                            y: 10
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            delay: .45
                        },
                        style: {
                            fontFamily: `'Pirata One', cursive`,
                            fontSize: t ? 28 : 38,
                            color: `#f0e6c8`,
                            letterSpacing: 2,
                            textAlign: `center`,
                            maxWidth: 420,
                            padding: `0 12px`,
                            textShadow: `0 0 28px ${l}66`,
                            marginBottom: 10,
                            position: `relative`
                        },
                        children: s
                    }),
                    o?.condition && (0, P.jsx)(i.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        transition: {
                            delay: .55
                        },
                        style: {
                            fontFamily: `'IM Fell English', cursive`,
                            fontSize: t ? 14 : 16,
                            color: `rgba(255,255,255,0.65)`,
                            textAlign: `center`,
                            maxWidth: 380,
                            lineHeight: 1.45,
                            marginBottom: 18,
                            position: `relative`,
                            padding: `0 12px`
                        },
                        children: o.condition
                    }),
                    (0, P.jsx)(i.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        transition: {
                            delay: .65
                        },
                        style: {
                            fontFamily: `'Cinzel', serif`,
                            fontSize: 11,
                            letterSpacing: 1.5,
                            color: `rgba(200,180,120,0.7)`,
                            textAlign: `center`,
                            marginBottom: 8,
                            position: `relative`
                        },
                        onClick: (e)=>e.stopPropagation(),
                        children: `CLAIMED · MINT PENDING`
                    }),
                    (0, P.jsx)(i.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        transition: {
                            delay: .7
                        },
                        style: {
                            fontFamily: `'IM Fell English', cursive`,
                            fontSize: t ? 12 : 13,
                            color: `rgba(255,255,255,0.4)`,
                            textAlign: `center`,
                            maxWidth: 360,
                            marginBottom: 20,
                            position: `relative`,
                            lineHeight: 1.35,
                            padding: `0 12px`
                        },
                        children: `Reserved for your wallet. On-chain mint comes next — check Relics for PENDING → MINTED.`
                    }),
                    (0, P.jsxs)(i.div, {
                        initial: {
                            opacity: 0,
                            y: 8
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            delay: .75
                        },
                        style: {
                            display: `flex`,
                            flexDirection: `column`,
                            alignItems: `center`,
                            gap: 10,
                            position: `relative`
                        },
                        onClick: (e)=>e.stopPropagation(),
                        children: [
                            (0, P.jsx)(i.button, {
                                whileHover: {
                                    scale: 1.04
                                },
                                whileTap: {
                                    scale: .97
                                },
                                onClick: ()=>{
                                    let e = `🏴‍☠️ I earned "${s}" — a ${u} NFT in Corsair.\nNo mint button. No whitelist. Just sail, meet the condition, claim it before it's SOLD OUT.\nDare to find yours? ⚓ @PlayCorsair\nhttps://playcorsair.xyz/\n\n#Tideborn #Starknet`;
                                    window.open(`https://x.com/intent/post?text=${encodeURIComponent(e)}`, `_blank`);
                                },
                                style: {
                                    padding: `10px 22px`,
                                    borderRadius: 10,
                                    border: `1px solid rgba(255,255,255,0.35)`,
                                    background: `rgba(0,0,0,0.45)`,
                                    color: `#fff`,
                                    cursor: `pointer`,
                                    fontSize: 14,
                                    letterSpacing: 1,
                                    fontFamily: `'Pirata One', cursive`
                                },
                                children: `𝕏 Share your find`
                            }),
                            (0, P.jsx)(`button`, {
                                onClick: r,
                                style: {
                                    padding: `8px 18px`,
                                    borderRadius: 8,
                                    border: `none`,
                                    background: `transparent`,
                                    color: `rgba(255,255,255,0.45)`,
                                    cursor: `pointer`,
                                    fontSize: 12,
                                    letterSpacing: 3,
                                    fontFamily: `'Cinzel', serif`
                                },
                                children: f > 0 ? `CONTINUE · ${f} MORE` : `TAP TO CONTINUE`
                            })
                        ]
                    })
                ]
            }, a)
        });
    }
    function qt({ cinematic: e, isMobile: t, muted: r, zone: a, passThrough: o = !1, onClose: s, onDeathEnd: c }) {
        let l = !!(e && (_e[e] || E[e] || e === `death`)), u = !!(l && e && !t && _e[e]), d = e ? e === `death` ? we[a] ?? E.storm : E[e] ?? null : null, f = ()=>{
            e === `death` && c(), s();
        };
        return (0, P.jsx)(n, {
            children: l && e && (0, P.jsxs)(i.div, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                exit: {
                    opacity: 0
                },
                transition: {
                    duration: .2
                },
                onClick: o ? void 0 : f,
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 140,
                    cursor: o ? `default` : `pointer`,
                    background: `#05080f`,
                    pointerEvents: o ? `none` : `auto`
                },
                children: [
                    u ? (0, P.jsx)(i.video, {
                        src: _e[e],
                        autoPlay: !0,
                        muted: r,
                        playsInline: !0,
                        preload: `auto`,
                        disablePictureInPicture: !0,
                        onEnded: f,
                        initial: {
                            opacity: 0,
                            scale: 1.07
                        },
                        animate: {
                            opacity: 1,
                            scale: 1
                        },
                        transition: {
                            delay: .15,
                            duration: .45,
                            ease: `easeOut`
                        },
                        style: {
                            width: `100%`,
                            height: `100%`,
                            objectFit: `cover`
                        }
                    }, e) : d ? (0, P.jsx)(i.div, {
                        initial: {
                            opacity: 0,
                            scale: 1.08
                        },
                        animate: {
                            opacity: 1,
                            scale: 1
                        },
                        transition: {
                            duration: .5,
                            ease: `easeOut`
                        },
                        style: {
                            position: `absolute`,
                            inset: 0,
                            backgroundImage: `url(${d})`,
                            backgroundSize: `cover`,
                            backgroundPosition: `center`
                        }
                    }, `still-${e}`) : null,
                    (0, P.jsx)(`div`, {
                        style: {
                            position: `absolute`,
                            inset: 0,
                            pointerEvents: `none`,
                            background: e === `death` ? `linear-gradient(to bottom, rgba(40,5,5,0.35) 0%, rgba(5,8,15,0.55) 55%, rgba(5,8,15,0.88) 100%)` : `linear-gradient(to bottom, rgba(5,8,15,0.1) 0%, rgba(5,8,15,0.35) 70%, rgba(5,8,15,0.7) 100%)`
                        }
                    }),
                    (0, P.jsxs)(`div`, {
                        style: {
                            position: `absolute`,
                            bottom: t ? `calc(18% + env(safe-area-inset-bottom))` : `12%`,
                            left: 0,
                            right: 0,
                            textAlign: `center`,
                            pointerEvents: `none`,
                            padding: `0 16px`
                        },
                        children: [
                            (0, P.jsx)(`div`, {
                                style: {
                                    fontSize: t ? 28 : 40,
                                    color: e === `death` ? `#ee6666` : `#e8e0d0`,
                                    fontFamily: `'Pirata One', cursive`,
                                    letterSpacing: 3,
                                    textShadow: `0 2px 30px rgba(0,0,0,0.95)`
                                },
                                children: he[e] ?? ``
                            }),
                            (0, P.jsx)(`div`, {
                                style: {
                                    marginTop: 10,
                                    fontSize: t ? 12 : 13,
                                    color: `rgba(255,255,255,0.55)`,
                                    fontFamily: `'IM Fell English', cursive`,
                                    letterSpacing: 1
                                },
                                children: `tap to skip`
                            })
                        ]
                    })
                ]
            }, `cine-${e}`)
        });
    }
    function Jt({ open: e, isMobile: t, muted: r, onClose: a }) {
        return (0, P.jsx)(n, {
            children: e && (0, P.jsxs)(i.div, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                exit: {
                    opacity: 0
                },
                transition: {
                    duration: .3
                },
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 150,
                    pointerEvents: `none`
                },
                children: [
                    t ? (0, P.jsx)(i.div, {
                        initial: {
                            scale: 1.06,
                            opacity: .7
                        },
                        animate: {
                            scale: 1,
                            opacity: 1
                        },
                        transition: {
                            duration: .55
                        },
                        style: {
                            width: `100%`,
                            height: `100%`,
                            backgroundImage: `url(/icons/hunter.png)`,
                            backgroundSize: `cover`,
                            backgroundPosition: `center`,
                            filter: `saturate(1.1) brightness(0.75)`
                        }
                    }) : (0, P.jsx)(`video`, {
                        src: `/scenes/hunter.mp4`,
                        autoPlay: !0,
                        muted: r,
                        playsInline: !0,
                        preload: `auto`,
                        disablePictureInPicture: !0,
                        onEnded: a,
                        style: {
                            width: `100%`,
                            height: `100%`,
                            objectFit: `cover`
                        }
                    }),
                    (0, P.jsx)(`div`, {
                        style: {
                            position: `absolute`,
                            inset: 0,
                            background: t ? `radial-gradient(ellipse at center, rgba(80,0,100,0.35) 0%, rgba(0,0,0,0.65) 100%)` : `rgba(0,0,0,0.3)`
                        }
                    }),
                    (0, P.jsxs)(i.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            delay: .2
                        },
                        style: {
                            position: `absolute`,
                            bottom: t ? `calc(22% + env(safe-area-inset-bottom))` : `20%`,
                            left: 0,
                            right: 0,
                            textAlign: `center`,
                            padding: `0 16px`
                        },
                        children: [
                            (0, P.jsx)(`div`, {
                                style: {
                                    fontSize: t ? 26 : 32,
                                    color: `#cc44ee`,
                                    fontFamily: `'Pirata One', cursive`,
                                    letterSpacing: 3,
                                    textShadow: `0 0 30px rgba(150,0,150,0.9)`
                                },
                                children: `THE HUNTER STRIKES!`
                            }),
                            (0, P.jsx)(`div`, {
                                style: {
                                    fontSize: t ? 14 : 16,
                                    color: `rgba(255,255,255,0.7)`,
                                    fontFamily: `'IM Fell English', cursive`,
                                    marginTop: 6
                                },
                                children: `Tentacles rake the hull`
                            }),
                            (0, P.jsx)(`div`, {
                                style: {
                                    fontSize: 11,
                                    color: `rgba(255,255,255,0.35)`,
                                    fontFamily: `'Cinzel', serif`,
                                    letterSpacing: 2,
                                    marginTop: 14
                                },
                                children: `TAP TO SKIP`
                            })
                        ]
                    })
                ]
            })
        });
    }
    var Yt = `/assets/score-DnnSqbJU.png`, Xt = `/icons/gold.png`, Zt = (e, t = 14)=>(0, P.jsx)(S, {
            name: e === `frenzy` ? `lightning` : e === `stalking` ? `eye` : e === `searching` ? `mist` : `compass`,
            size: t,
            style: {
                marginRight: 5
            }
        });
    Qt = function({ walletAddress: e, account: t, username: r, onHome: m, onPlayDaily: h, dailySeed: b, isDaily: ge, seedToken: w, shipId: T, resumeState: He, resumeRunId: Ue, resumeActions: We, adventure: D }) {
        let { connect: Ge, connecting: Ke } = a(), O = !!D, [A, j] = (0, k.useState)(()=>He || (D ? ye(D.seed, T ?? `corsair`, {
                adventureBuff: D.buff,
                adventureDifficulty: D.mission.difficulty
            }) : w && !ge && b != null ? se(b, T ?? `default`, `pending`, []) : ye(b, T ?? `default`))), [M, Xe] = (0, k.useState)(!1), [Ze, Qe] = (0, k.useState)(!1), [et, tt] = (0, k.useState)(!1), [nt, rt] = (0, k.useState)(()=>!!D?.coach), ct = (0, k.useRef)(!1), lt = (0, k.useRef)(!1), ut = (0, k.useRef)(!e), [dt, ft] = (0, k.useState)(()=>!_()), [pt, mt] = (0, k.useState)(null), [ht, gt] = (0, k.useState)(null), [_t, vt] = (0, k.useState)(!1), [yt, F] = (0, k.useState)([]), [St, wt] = (0, k.useState)([]), [Et, Ot] = (0, k.useState)([]), kt = (0, k.useRef)(0), [L, At] = (0, k.useState)(null), jt = (0, k.useRef)((A.relics ?? []).length), [Mt, Nt] = (0, k.useState)(!1), [Ft, R] = (0, k.useState)({
            kind: `idle`
        }), [Bt, Vt] = (0, k.useState)(!1), Ht = (0, k.useRef)(!1), [Ut, z] = (0, k.useState)([]), [Wt, Qt] = (0, k.useState)([]), [B, $t] = (0, k.useState)(null), [en, tn] = (0, k.useState)(0), [nn, rn] = (0, k.useState)(()=>o()), [an, on] = (0, k.useState)(!1), [V, sn] = (0, k.useState)(()=>it()), [H, cn] = (0, k.useState)(()=>ot()), ln = (0, k.useRef)(H);
        ln.current = H;
        let [un, dn] = (0, k.useState)(!1), [U, fn] = (0, k.useState)(window.innerWidth < 768), W = (0, k.useRef)(ge === !0), G = W.current, pn = (0, k.useRef)(w), mn = (0, k.useRef)(!1), hn = (0, k.useRef)(!1), [gn, _n] = (0, k.useState)(!1), [vn, yn] = (0, k.useState)(!1), [bn, xn] = (0, k.useState)(()=>!!w && !He && !ge);
        (0, k.useEffect)(()=>{
            if (!w || He || ge || b == null) {
                xn(!1);
                return;
            }
            let e = !1;
            return (async ()=>{
                let t = await Fe(w, [], T ?? `default`);
                e || (t?.reveals?.length ? j(se(b, T ?? `default`, t.map_commitment, t.reveals)) : j(ye(b, T ?? `default`)), xn(!1));
            })(), ()=>{
                e = !0;
            };
        }, [
            w,
            He,
            ge,
            b,
            T
        ]), (0, k.useEffect)(()=>{
            if (O) {
                mt(null);
                return;
            }
            if (A.gameOver) {
                mt(null);
                return;
            }
            A.turn > 0 && qe(`sail`), mt(Je(A));
        }, [
            O,
            A.turn,
            A.event,
            A.showPort,
            A.hunter?.active,
            A.stormDistance,
            A.gameOver,
            A.pirateDuel?.phase
        ]);
        let Sn = ()=>{
            pt && (qe(pt.id), mt(null));
        }, Cn = ()=>{
            try {
                localStorage.setItem(ee, `1`);
            } catch  {}
            rt(!1);
        };
        (0, k.useEffect)(()=>{
            G && (re(), e && ce());
        }, []), (0, k.useEffect)(()=>{
            if (!e) {
                ft(!_());
                return;
            }
            Re(e, ce()).then((e)=>{
                if (e) {
                    ft(!1);
                    return;
                }
                _() && v(), ft(!0);
            });
        }, [
            e
        ]);
        let K = (0, k.useRef)(Ue ?? crypto.randomUUID()), q = (0, k.useRef)(We ? [
            ...We
        ] : []), wn = (e)=>{
            q.current.push(e);
        }, J = (0, k.useRef)([]);
        (0, k.useEffect)(()=>{
            let t = e;
            !t || A.gameOver || q.current.length !== 0 && c({
                run_id: K.current,
                wallet_address: t,
                seed: A.seed,
                ship_id: T ?? `default`,
                is_daily: W.current,
                seed_token: pn.current ?? null,
                actions: q.current,
                turn: A.turn,
                score: A.score,
                saved_at: Date.now()
            });
        }, [
            A
        ]), (0, k.useEffect)(()=>{
            let e = q.current.length - 1;
            e < 0 || (J.current[e * 3] = A.score, J.current[e * 3 + 1] = A.ship.hull, J.current[e * 3 + 2] = A.rngState ?? -1);
        }, [
            A
        ]);
        let Tn = (0, k.useRef)(0);
        (0, k.useEffect)(()=>{
            e && (Ue || Ne({
                run_id: K.current,
                wallet_address: e,
                username: r ?? null,
                seed: A.seed,
                is_daily: G,
                seed_token: w ?? null
            }));
        }, []), (0, k.useEffect)(()=>{
            !e || A.gameOver || A.turn - Tn.current < 3 || (Tn.current = A.turn, Ie(K.current, {
                score: A.score,
                turn: A.turn,
                zone: A.currentZone ?? 1,
                gold: A.ship.gold,
                hull: A.ship.hull
            }));
        }, [
            A.turn
        ]);
        let En = ()=>({
                run_id: K.current,
                wallet_address: e,
                seed: A.seed,
                ship_id: T ?? `default`,
                is_daily: W.current,
                actions: q.current,
                checks: q.current.flatMap((e, t)=>[
                        J.current[t * 3] ?? -1,
                        J.current[t * 3 + 1] ?? -1,
                        J.current[t * 3 + 2] ?? -1
                    ]),
                final_score: A.score,
                final_turn: A.turn
            }), Dn = async ()=>{
            if (!e) return;
            if (!W.current && !pn.current) {
                R({
                    kind: `local`
                });
                return;
            }
            let t = En();
            R({
                kind: `sending`
            });
            try {
                await Pe(t);
            } catch (e) {
                console.warn(`[runlog]`, e), f(`runlog`, t), R({
                    kind: `queued`,
                    step: `log`
                });
                return;
            }
            try {
                let t = await Be(K.current);
                if (t?.approved) {
                    if (Nt(!0), R({
                        kind: `ok`,
                        daily: W.current
                    }), W.current && re(), t.nft?.minted?.length) {
                        let e = t.nft.minted.map((e)=>typeof e == `string` ? e : e.nft).filter(Boolean);
                        z(e), Qt(e);
                    }
                } else console.warn(`[approve] refuse :`, t?.raison ?? t), R({
                    kind: `rejected`,
                    raison: t?.raison ?? void 0
                }), W.current && Re(e, ce()).then((e)=>{
                    e || v();
                });
            } catch (e) {
                console.warn(`[approve]`, e), f(`approve`, {
                    run_id: K.current
                }), R({
                    kind: `queued`,
                    step: `approve`
                });
            }
        };
        (0, k.useEffect)(()=>{
            !D || M || D.mission.check(A) && Xe(!0);
        }, [
            D,
            A,
            M
        ]), (0, k.useEffect)(()=>{
            if (!(!D || !A.gameOver || M || lt.current || et)) {
                if (D.mission.check(A)) {
                    Xe(!0);
                    return;
                }
                tt(!0);
            }
        }, [
            D,
            A.gameOver,
            M,
            A,
            et
        ]), (0, k.useEffect)(()=>{
            if (A.gameOver) {
                if (O) {
                    R({
                        kind: `idle`
                    });
                    return;
                }
                if (!e) {
                    R({
                        kind: `idle`
                    });
                    return;
                }
                if (!Ht.current) {
                    if (Ht.current = !0, Le(K.current, {
                        score: A.score,
                        turn: A.turn,
                        zone: A.currentZone ?? 1,
                        gold: A.ship.gold,
                        hull: A.ship.hull,
                        run_title: A.runTitle
                    }), !W.current && !pn.current) {
                        console.warn(`[approve] skip : seed local, run non soumise`), R({
                            kind: `local`
                        }), l();
                        return;
                    }
                    Dn(), l();
                }
            }
        }, [
            A.gameOver
        ]), (0, k.useEffect)(()=>{
            let e = (e)=>{
                let t = e.detail;
                !t?.run_id || t.run_id !== K.current || t.approved && (Nt(!0), R({
                    kind: `ok`,
                    daily: G
                }), G && re());
            };
            return window.addEventListener(`corsair-sync`, e), ()=>window.removeEventListener(`corsair-sync`, e);
        }, [
            G
        ]), (0, k.useEffect)(()=>{
            let e = ()=>fn(window.innerWidth < 768);
            return window.addEventListener(`resize`, e), ()=>window.removeEventListener(`resize`, e);
        }, []);
        let [Y, X] = (0, k.useState)(null), [On, kn] = (0, k.useState)(!1), An = (0, k.useRef)(null), jn = (0, k.useRef)(new Set), [Mn, Nn] = (0, k.useState)(null);
        (0, k.useEffect)(()=>{
            let t = new Date, n = t.getUTCFullYear() === 2026 && t.getUTCMonth() === 8;
            !A.gameOver || !G || !e || !n || Mt && ze().then((t)=>{
                let n = (e)=>e.toLowerCase().replace(/^0x0*/, ``), r = t.find((t)=>n(t.wallet_address) === n(e));
                r && Nn({
                    rank: r.rank,
                    total: r.total
                });
            }).catch(()=>{});
        }, [
            A.gameOver,
            Mt
        ]);
        let Pn = (0, k.useRef)({
            x: A.ship.x,
            y: A.ship.y
        }), [Fn, In] = (0, k.useState)({
            x: 0,
            y: 0,
            instant: !1
        }), [Ln, Rn] = (0, k.useState)({
            x: 0,
            y: 0
        });
        (0, k.useEffect)(()=>{
            let e = Pn.current, t = A.ship.x - e.x, n = A.ship.y - e.y;
            if (Pn.current = {
                x: A.ship.x,
                y: A.ship.y
            }, t === 0 && n === 0 || Math.abs(t) > 1 || Math.abs(n) > 1) return;
            let r = C(A.ship.vision, U), i = .8;
            In({
                x: t * r * i,
                y: n * r * i,
                instant: !0
            }), Rn({
                x: t,
                y: n
            });
            let a = setTimeout(()=>Rn({
                    x: 0,
                    y: 0
                }), 380), o = requestAnimationFrame(()=>In({
                    x: 0,
                    y: 0,
                    instant: !1
                }));
            return ()=>{
                cancelAnimationFrame(o), clearTimeout(a);
            };
        }, [
            A.ship.x,
            A.ship.y,
            U,
            A.ship.vision
        ]);
        let [zn, Z] = (0, k.useState)(!1), [Q, Bn] = (0, k.useState)(null), [Vn, Hn] = (0, k.useState)(null), [Un, Wn] = (0, k.useState)(0), Gn = ()=>{
            vt(!0), setTimeout(()=>vt(!1), 400);
        }, Kn = (e)=>{
            Hn(e), setTimeout(()=>Hn(null), 150);
        }, $ = A, qn = Math.min(100, (1 - $.stormDistance / 10) * 100), Jn = $.ship.hull <= 5 ? `#ee4444` : $.ship.hull <= 10 ? `#ee8844` : `#44cc88`, Yn = !$.escapeUsed && $.ship.upgrades.includes(`escape`) && $.event && $.event.choices[0].risk !== `safe`, Xn = D ? u(D.mission) : null, Zn = nt && D ? {
            id: `orders`,
            title: `ORDERS`,
            text: [
                `Sail Ahead, Port, or Starboard — this pin is the water.`,
                `The pin asks: ${D.mission.brief}`,
                `Claim charts the pin. Retreat leaves it uncharted.`
            ].join(`
`)
        } : null, Qn = et ? Ye($.log ?? ``) : null;
        (0, k.useEffect)(()=>{
            if (H || O || A.gameOver) return;
            let e = A.event?.cellType;
            e && (!_e[e] && !E[e] || jn.current.has(e) || X(e));
        }, [
            A.event?.cellType,
            A.gameOver,
            H,
            O
        ]);
        let $n = (0, k.useRef)(new Set);
        (0, k.useEffect)(()=>{
            if (!O || A.gameOver) return;
            let e = A.event?.cellType;
            if (e !== `pirate` && e !== `storm` || $n.current.has(e)) return;
            let t = {};
            try {
                let e = JSON.parse(localStorage.getItem(`corsair-adventure-stings`) || `{}`);
                e && typeof e == `object` && (t = e);
            } catch  {
                t = {};
            }
            if (t[e]) {
                $n.current.add(e);
                return;
            }
            $n.current.add(e), t[e] = !0;
            try {
                localStorage.setItem(d, JSON.stringify(t));
            } catch  {}
            N(e === `storm` ? `thunder` : `streak`);
        }, [
            O,
            A.gameOver,
            A.event?.cellType
        ]), (0, k.useEffect)(()=>{
            if (!Y || Y === `death`) return;
            let e = U ? 2200 : {
                ancient_kraken: 6500
            }[Y] ?? 5e3, t = setTimeout(()=>{
                jn.current.add(Y), X(null);
            }, e);
            return ()=>clearTimeout(t);
        }, [
            Y,
            U
        ]);
        let er = (0, k.useRef)(1);
        (0, k.useEffect)(()=>{
            let e = A.currentZone ?? 1;
            if (e > er.current) {
                let t = er.current, n = Se[e], r = Se[t]?.transitionText ?? [], i = r.length > 0 ? [
                    ...r,
                    ``,
                    `You have entered:`,
                    n.name.toUpperCase()
                ] : [
                    `You have entered:`,
                    n.name.toUpperCase()
                ];
                H || ($t({
                    lines: i,
                    zone: e
                }), tn(0)), er.current = e;
            }
        }, [
            A.currentZone,
            H
        ]), (0, k.useEffect)(()=>{
            if (!B) return;
            if (en >= B.lines.length) {
                setTimeout(()=>$t(null), 1e3);
                return;
            }
            let e = setTimeout(()=>tn((e)=>e + 1), 800);
            return ()=>clearTimeout(e);
        }, [
            B,
            en
        ]), (0, k.useEffect)(()=>{
            A.dangerStreak > kt.current && (kt.current = A.dangerStreak);
        }, [
            A.dangerStreak
        ]), (0, k.useEffect)(()=>{
            if (A.gameOver) {
                if (O) return;
                let e = Te(A);
                e.length > 0 && (wt(e), N(`streak`));
                let t = s({
                    score: A.score,
                    turn: A.turn,
                    zone: A.currentZone ?? 1,
                    gold: A.ship.gold,
                    hunterAttacksSurvived: A.hunterAttacksSurvived ?? 0,
                    peakStreak: kt.current,
                    hadStreak5: (A.exploits ?? []).includes(`streak5`)
                }), n = new Set(e.map((e)=>e.id));
                if (Ot(t.nearest.filter((e)=>!n.has(e.feat.id))), t.isNewRecord && (rn(t.pb), on(!0)), l(), ln.current) Z(!1), X(null), kn(!0);
                else if (U) Z(!1), X(`death`), An.current = setTimeout(()=>{
                    kn((e)=>e || !0), X(null);
                }, 2200);
                else {
                    let e = tr.current ? 8e3 : 0;
                    setTimeout(()=>{
                        Z(!1), X(`death`), An.current = setTimeout(()=>{
                            kn((e)=>e || !0), X(null);
                        }, 9e3);
                    }, e);
                }
            } else An.current &&= (clearTimeout(An.current), null), kn(!1), X(null), jn.current.clear(), kt.current = 0, Ot([]), on(!1);
        }, [
            A.gameOver,
            U
        ]);
        let tr = (0, k.useRef)(!1), nr = (0, k.useRef)(-99), rr = (0, k.useRef)(null);
        (0, k.useEffect)(()=>{
            H || A.log?.includes(`Tentacles rake the hull`) && (A.turn - nr.current < 3 || (nr.current = A.turn, rr.current && clearTimeout(rr.current), tr.current = !0, Z(!0), rr.current = setTimeout(()=>{
                tr.current = !1, Z(!1);
            }, U ? 2e3 : 7200)));
        }, [
            A.log,
            A.turn,
            U,
            H
        ]), (0, k.useEffect)(()=>{
            H && (Y && Y !== `death` && (jn.current.add(Y), X(null)), Y === `death` && (X(null), kn(!0)), $t(null), tr.current = !1, Z(!1));
        }, [
            H
        ]), (0, k.useEffect)(()=>{
            if (!zn) return;
            let e = ()=>{
                tr.current = !1, Z(!1);
            };
            return window.addEventListener(`mousedown`, e), window.addEventListener(`keydown`, e), window.addEventListener(`touchstart`, e), ()=>{
                window.removeEventListener(`mousedown`, e), window.removeEventListener(`keydown`, e), window.removeEventListener(`touchstart`, e);
            };
        }, [
            zn
        ]), (0, k.useEffect)(()=>{
            if (A.log?.includes(`⚡ Storm surge`) && Kn(`rgba(100,150,255,0.35)`), A.log?.includes(`Storm Rider surfs`) && Kn(`rgba(50,200,160,0.32)`), A.event?.cellType === `ancient_kraken` ? Kn(`rgba(200,160,48,0.4)`) : A.event?.cellType === `kraken` && Kn(`rgba(150,0,255,0.3)`), A.hunter?.active) {
                let e = me(A);
                Wn(e === `critical` ? .78 : e === `danger` ? .48 : e === `watch` ? .26 : .12);
            } else Wn(0);
        }, [
            A
        ]), (0, k.useEffect)(()=>{
            let e = (e)=>{
                if (A.gameOver || A.event || A.pirateDuel || A.showPort) return;
                let t = e.target;
                t && (t.tagName === `INPUT` || t.tagName === `TEXTAREA`) || ((e.key === `ArrowLeft` || e.code === `KeyA`) && ar(-1, 0), (e.key === `ArrowUp` || e.code === `KeyW`) && ar(0, -1), (e.key === `ArrowRight` || e.code === `KeyD`) && ar(1, 0));
            };
            return window.addEventListener(`keydown`, e), ()=>window.removeEventListener(`keydown`, e);
        }, [
            A.gameOver,
            A.event,
            A.pirateDuel,
            A.showPort,
            A.turn
        ]);
        let ir = async (e, t)=>{
            if (!A.fairFog || !pn.current) {
                wn(e), j(t);
                return;
            }
            if (!(hn.current || bn)) {
                hn.current = !0;
                try {
                    let n = [
                        ...q.current,
                        e
                    ], r = await Fe(pn.current, n, T ?? `default`);
                    if (!r) {
                        _n(!0);
                        return;
                    }
                    wn(e), j((e)=>{
                        let n = t({
                            ...e,
                            grid: g(e.grid, r.reveals)
                        });
                        return ae({
                            ...n,
                            grid: g(n.grid, r.reveals),
                            fairFog: e.fairFog
                        });
                    });
                } finally{
                    hn.current = !1;
                }
            }
        }, ar = (e, t)=>{
            M || Ze || ir(e === -1 ? 0 : e === 1 ? 2 : 1, (n)=>y(n, e, t));
        }, or = (e)=>{
            M || Ze || (Y && Y !== `death` && (jn.current.add(Y), X(null)), ir(10 + e, (t)=>{
                let n = Me(t, e);
                return n.ship.hull < t.ship.hull && Gn(), n;
            }));
        }, sr = (e)=>{
            M || Ze || mn.current || (mn.current = !0, window.setTimeout(()=>{
                mn.current = !1;
            }, 280), ir(80 + e, (t)=>{
                let n = te(t, e);
                return n.ship.hull < t.ship.hull && Gn(), n;
            }));
        }, cr = ()=>{
            Y && Y !== `death` && (jn.current.add(Y), X(null)), ir(20, (e)=>de(e));
        }, lr = (e)=>{
            ir(e === `hull` ? 30 : e === `weapon` ? 31 : 32, (t)=>ue(t, e));
        }, ur = async ()=>{
            if (e) {
                yn(!0), _n(!1);
                let t = await Ve(e);
                if (yn(!1), !t) {
                    _n(!0);
                    return;
                }
                W.current = !1, pn.current = t.seed_token, q.current = [], J.current = [], Tn.current = 0, K.current = crypto.randomUUID(), Ht.current = !1, Nt(!1), R({
                    kind: `idle`
                }), Vt(!1), z([]), Qt([]);
                let n = ye(t.seed, T ?? `default`);
                if (t.fair_fog) {
                    let e = await Fe(t.seed_token, [], T ?? `default`);
                    e?.reveals?.length && (n = se(t.seed, T ?? `default`, e.map_commitment || t.map_commitment || ``, e.reveals));
                }
                Ne({
                    run_id: K.current,
                    wallet_address: e,
                    username: r ?? null,
                    seed: n.seed,
                    is_daily: !1,
                    seed_token: t.seed_token
                }), j(n);
                return;
            }
            W.current = !1;
            let t = ye(void 0, T ?? `default`);
            q.current = [], J.current = [], Tn.current = 0, K.current = crypto.randomUUID(), Ht.current = !1, Nt(!1), R({
                kind: `idle`
            }), Vt(!1), z([]), Qt([]), j(t);
        }, dr = (0, k.useRef)(null);
        (0, k.useEffect)(()=>{
            let e = !1, t = ()=>{
                if (e) return;
                e = !0;
                let n = new Audio(`/sounds/ambient.mp3`);
                n.loop = !0, n.volume = .4, n.muted = it(), n.play().catch(()=>{}), dr.current = n, window.removeEventListener(`pointerdown`, t), window.removeEventListener(`keydown`, t);
            };
            return window.addEventListener(`pointerdown`, t, {
                once: !0
            }), window.addEventListener(`keydown`, t, {
                once: !0
            }), ()=>{
                window.removeEventListener(`pointerdown`, t), window.removeEventListener(`keydown`, t), dr.current && (dr.current.pause(), dr.current.currentTime = 0);
            };
        }, []), (0, k.useEffect)(()=>{
            dr.current && (dr.current.muted = V), $e(V), at(V);
        }, [
            V
        ]), (0, k.useEffect)(()=>{
            st(H);
        }, [
            H
        ]);
        let fr = ()=>sn((e)=>!e), pr = ()=>cn((e)=>!e), mr = (0, k.useRef)({
            gold: A.ship.gold,
            hull: A.ship.hull,
            zone: A.currentZone ?? 1,
            over: A.gameOver,
            mult: A.scoreMultiplier ?? 1,
            hmode: A.hunter?.mode ?? ``,
            storm: A.stormDistance
        });
        return (0, k.useEffect)(()=>{
            let e = mr.current, t = !!A.log?.includes(`Tentacles rake`);
            if (A.gameOver && !e.over) N(`death`);
            else if (!A.gameOver) {
                A.ship.gold > e.gold && N(`gold`), A.ship.gold < e.gold && A.showPort && N(`buy`), t ? N(`hunter_attack`) : A.ship.hull < e.hull && N(`damage`), (A.currentZone ?? 1) !== e.zone && N(`zone`), (A.scoreMultiplier ?? 1) > e.mult && N(`streak`);
                let n = A.hunter?.mode ?? ``;
                n !== e.hmode && (n === `stalking` || n === `frenzy`) && N(`hunter_near`), A.stormDistance < e.storm && A.stormDistance <= 4 && A.stormDistance > 0 && (N(`thunder`), Gn());
            }
            mr.current = {
                gold: A.ship.gold,
                hull: A.ship.hull,
                zone: A.currentZone ?? 1,
                over: A.gameOver,
                mult: A.scoreMultiplier ?? 1,
                hmode: A.hunter?.mode ?? ``,
                storm: A.stormDistance
            };
            let n = (A.relics ?? []).length;
            if (n > jt.current) {
                let e = (A.relics ?? [])[n - 1], t = fe(e);
                t && (At(t), N(`streak`));
            }
            jt.current = n;
        }, [
            A
        ]), (0, P.jsxs)(i.div, {
            animate: _t ? {
                x: [
                    0,
                    -8,
                    8,
                    -6,
                    6,
                    -3,
                    3,
                    0
                ]
            } : {
                x: 0
            },
            transition: {
                duration: .4
            },
            style: {
                height: `100dvh`,
                width: `100vw`,
                background: `#080f18`,
                boxShadow: $.stormDistance <= 2 ? `inset 0 0 80px rgba(220,30,30,0.6)` : $.stormDistance <= 4 ? `inset 0 0 50px rgba(220,100,30,0.3)` : `none`,
                color: `#e8e0d0`,
                fontFamily: `'Pirata One', cursive`,
                display: `flex`,
                flexDirection: `column`,
                overflow: `hidden`,
                position: `relative`
            },
            children: [
                (0, P.jsxs)(`div`, {
                    style: {
                        position: `absolute`,
                        inset: 0,
                        zIndex: 0,
                        pointerEvents: `none`,
                        overflow: `hidden`
                    },
                    children: [
                        (0, P.jsx)(i.div, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: .22
                            },
                            transition: {
                                duration: 1.6,
                                ease: `easeOut`
                            },
                            style: {
                                position: `absolute`,
                                inset: 0,
                                backgroundImage: `url(${we[$.currentZone ?? 1] ?? we[1]})`,
                                backgroundSize: `cover`,
                                backgroundPosition: `center`,
                                filter: `saturate(0.7) brightness(0.8)`
                            }
                        }, $.currentZone ?? 1),
                        (0, P.jsx)(`div`, {
                            style: {
                                position: `absolute`,
                                inset: 0,
                                background: `radial-gradient(ellipse at 50% 45%, rgba(8,15,24,0.35) 0%, rgba(8,15,24,0.82) 55%, rgba(8,15,24,0.97) 100%)`
                            }
                        }),
                        (0, P.jsx)(i.div, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            transition: {
                                duration: 1.2
                            },
                            style: {
                                position: `absolute`,
                                inset: 0,
                                background: ($.currentZone ?? 1) === 3 ? `radial-gradient(ellipse at 50% 42%, transparent 18%, rgba(50,8,70,0.35) 55%, rgba(0,0,0,0.72) 100%)` : ($.currentZone ?? 1) === 2 ? `radial-gradient(ellipse at 50% 42%, transparent 20%, rgba(55,25,95,0.32) 58%, rgba(4,6,18,0.7) 100%)` : `radial-gradient(ellipse at 50% 42%, transparent 22%, rgba(15,55,85,0.28) 60%, rgba(4,10,18,0.65) 100%)`
                            }
                        }, `vig-${$.currentZone ?? 1}`)
                    ]
                }),
                Vn && (0, P.jsx)(i.div, {
                    initial: {
                        opacity: 1
                    },
                    animate: {
                        opacity: 0
                    },
                    transition: {
                        duration: .15
                    },
                    style: {
                        position: `fixed`,
                        inset: 0,
                        background: Vn,
                        zIndex: 99,
                        pointerEvents: `none`
                    }
                }),
                Un > 0 && (0, P.jsx)(i.div, {
                    animate: {
                        opacity: [
                            Un,
                            Un * .6,
                            Un
                        ]
                    },
                    transition: {
                        repeat: 1 / 0,
                        duration: 1.5,
                        ease: `easeInOut`
                    },
                    style: {
                        position: `fixed`,
                        inset: 0,
                        background: `radial-gradient(ellipse at center, transparent 40%, rgba(80,0,80,0.8) 100%)`,
                        zIndex: 98,
                        pointerEvents: `none`
                    }
                }),
                $.ship.hull <= 5 && !$.gameOver && (0, P.jsx)(i.div, {
                    animate: {
                        opacity: [
                            .4,
                            0,
                            .4
                        ]
                    },
                    transition: {
                        repeat: 1 / 0,
                        duration: $.ship.hull <= 1 ? .4 : $.ship.hull <= 3 ? .6 : 1
                    },
                    style: {
                        position: `fixed`,
                        inset: 0,
                        background: `radial-gradient(ellipse at center, transparent 50%, rgba(220,30,30,0.5) 100%)`,
                        zIndex: 97,
                        pointerEvents: `none`
                    }
                }),
                (0, P.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `space-between`,
                        alignItems: `center`,
                        padding: U ? `calc(6px + env(safe-area-inset-top)) 8px 6px` : `8px 18px`,
                        background: `linear-gradient(180deg, rgba(6,12,20,0.78) 0%, rgba(6,12,20,0.42) 100%)`,
                        borderBottom: `1px solid rgba(255,255,255,0.05)`,
                        flexShrink: 0,
                        position: `relative`,
                        zIndex: 5,
                        backdropFilter: `blur(6px)`,
                        gap: U ? 6 : 12,
                        minWidth: 0
                    },
                    children: [
                        (0, P.jsxs)(`div`, {
                            style: {
                                fontWeight: 700,
                                color: `#c8a030`,
                                fontFamily: `'Pirata One', cursive`,
                                display: `flex`,
                                alignItems: `center`,
                                gap: U ? 4 : 8,
                                flexShrink: 0
                            },
                            children: [
                                (0, P.jsx)(`img`, {
                                    src: p,
                                    style: {
                                        width: U ? 22 : 36,
                                        height: U ? 22 : 36,
                                        objectFit: `contain`
                                    }
                                }),
                                !U && (0, P.jsx)(`span`, {
                                    style: {
                                        fontSize: 18,
                                        letterSpacing: 3
                                    },
                                    children: `CORSAIR`
                                }),
                                !U && (()=>{
                                    let e = Ae.find((e)=>e.id === ($.shipType ?? `default`)) ?? Ae[0], t = Se[$.currentZone ?? 1]?.name ?? `The Coasts`;
                                    return (0, P.jsxs)(`div`, {
                                        title: Xn ? `${Xn} · ${t}` : e.tagline,
                                        style: {
                                            marginLeft: 2,
                                            padding: `2px 8px 2px 2px`,
                                            borderRadius: 7,
                                            border: `1px solid rgba(200,160,48,0.28)`,
                                            background: `rgba(200,160,48,0.07)`,
                                            fontSize: 10,
                                            letterSpacing: 1,
                                            color: `#e8d8a8`,
                                            fontFamily: `'Cinzel', serif`,
                                            fontWeight: 600,
                                            maxWidth: Xn ? 280 : 200,
                                            overflow: `hidden`,
                                            display: `flex`,
                                            alignItems: `center`,
                                            gap: 6
                                        },
                                        children: [
                                            (0, P.jsx)(`img`, {
                                                src: je(e.id),
                                                alt: ``,
                                                style: {
                                                    width: 24,
                                                    height: 24,
                                                    borderRadius: 4,
                                                    objectFit: `cover`,
                                                    flexShrink: 0
                                                }
                                            }),
                                            (0, P.jsxs)(`span`, {
                                                style: {
                                                    display: `flex`,
                                                    flexDirection: `column`,
                                                    lineHeight: 1.15,
                                                    minWidth: 0
                                                },
                                                children: [
                                                    (0, P.jsx)(`span`, {
                                                        style: {
                                                            overflow: `hidden`,
                                                            textOverflow: `ellipsis`,
                                                            whiteSpace: `nowrap`
                                                        },
                                                        children: Xn ?? e.name
                                                    }),
                                                    (0, P.jsx)(`span`, {
                                                        style: {
                                                            fontSize: 9,
                                                            letterSpacing: 1.5,
                                                            color: `rgba(170,120,255,0.75)`,
                                                            fontWeight: 500
                                                        },
                                                        children: t.toUpperCase()
                                                    })
                                                ]
                                            })
                                        ]
                                    });
                                })()
                            ]
                        }),
                        (0, P.jsx)(`div`, {
                            style: {
                                display: `flex`,
                                gap: U ? 8 : 16,
                                alignItems: `flex-end`,
                                flex: 1,
                                minWidth: 0,
                                justifyContent: U ? `center` : `flex-end`
                            },
                            children: (U ? [
                                {
                                    icon: `hull`,
                                    label: `HULL`,
                                    val: `${$.ship.hull}/${$.ship.maxHull}`,
                                    color: Jn
                                },
                                {
                                    icon: `gold`,
                                    label: `GOLD`,
                                    val: $.ship.gold,
                                    color: `#eedd44`
                                }
                            ] : [
                                {
                                    icon: `hull`,
                                    label: `HULL`,
                                    val: `${$.ship.hull}/${$.ship.maxHull}`,
                                    color: Jn
                                },
                                {
                                    icon: `gold`,
                                    label: `GOLD`,
                                    val: $.ship.gold,
                                    color: `#eedd44`
                                },
                                {
                                    icon: `vision`,
                                    label: `VISION`,
                                    val: ($.visionBlind ?? 0) > 0 ? `${$.ship.vision}~` : $.ship.vision,
                                    color: ($.visionBlind ?? 0) > 0 ? `#88aacc` : `#6aaccc`
                                },
                                {
                                    icon: `power`,
                                    label: `POWER`,
                                    val: $.ship.power,
                                    color: `#ee8844`
                                },
                                {
                                    icon: `turn`,
                                    label: `TURN`,
                                    val: $.turn,
                                    color: `rgba(255,255,255,0.45)`
                                }
                            ]).map((e)=>(0, P.jsxs)(`div`, {
                                    style: {
                                        textAlign: `center`,
                                        flexShrink: 0
                                    },
                                    children: [
                                        (0, P.jsx)(`div`, {
                                            style: {
                                                fontSize: 9,
                                                color: `rgba(255,255,255,0.4)`,
                                                letterSpacing: 1.2,
                                                fontFamily: `'Cinzel', serif`
                                            },
                                            children: e.label
                                        }),
                                        (0, P.jsxs)(`div`, {
                                            style: {
                                                display: `flex`,
                                                alignItems: `center`,
                                                gap: 3,
                                                fontWeight: 700,
                                                color: e.color
                                            },
                                            children: [
                                                (0, P.jsx)(`img`, {
                                                    src: {
                                                        hull: `/assets/hull-CGmPGbU0.png`,
                                                        gold: Xt,
                                                        vision: `/assets/vision-3Q65Za4i.png`,
                                                        power: `/assets/power-CBX9SU5d.png`,
                                                        turn: `/assets/turn-Wvx6vBym.png`
                                                    }[e.icon] || `/assets/hull-CGmPGbU0.png`,
                                                    style: {
                                                        width: U ? 16 : 22,
                                                        height: U ? 16 : 22,
                                                        objectFit: `contain`,
                                                        opacity: .9
                                                    }
                                                }),
                                                (0, P.jsx)(`span`, {
                                                    style: {
                                                        fontSize: U ? 14 : 16,
                                                        fontFamily: `'Cinzel', serif`
                                                    },
                                                    children: e.val
                                                })
                                            ]
                                        })
                                    ]
                                }, e.label))
                        }),
                        (0, P.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: U ? 4 : 12,
                                flexShrink: 0
                            },
                            children: [
                                (0, P.jsxs)(`div`, {
                                    style: {
                                        fontSize: U ? 16 : 18,
                                        fontWeight: 700,
                                        color: `#eedd44`,
                                        display: `flex`,
                                        flexDirection: `column`,
                                        alignItems: `flex-end`,
                                        gap: 0,
                                        minWidth: U ? 56 : void 0,
                                        justifyContent: `flex-end`,
                                        lineHeight: 1.05
                                    },
                                    children: [
                                        O && (0, P.jsx)(`span`, {
                                            style: {
                                                fontSize: 8,
                                                letterSpacing: .8,
                                                color: `rgba(238,221,68,0.65)`,
                                                fontFamily: `'Cinzel', serif`,
                                                fontWeight: 600
                                            },
                                            children: `THIS SAIL`
                                        }),
                                        (0, P.jsxs)(`span`, {
                                            style: {
                                                display: `flex`,
                                                alignItems: `center`,
                                                gap: 3
                                            },
                                            children: [
                                                (0, P.jsx)(`img`, {
                                                    src: Yt,
                                                    style: {
                                                        width: U ? 20 : 28,
                                                        height: U ? 20 : 28,
                                                        objectFit: `contain`
                                                    }
                                                }),
                                                (0, P.jsx)(`span`, {
                                                    style: {
                                                        fontFamily: `'Cinzel', serif`,
                                                        letterSpacing: .5
                                                    },
                                                    children: $.score
                                                }),
                                                !U && !O && (0, P.jsx)(`span`, {
                                                    style: {
                                                        fontSize: 11,
                                                        color: `rgba(238,221,68,0.55)`,
                                                        fontWeight: 500
                                                    },
                                                    children: `pts`
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                (0, P.jsx)(`button`, {
                                    onClick: fr,
                                    "aria-label": V ? `Unmute sound` : `Mute sound`,
                                    title: V ? `Unmute sound` : `Mute sound`,
                                    style: {
                                        background: `transparent`,
                                        border: `1px solid rgba(255,255,255,0.12)`,
                                        color: `rgba(255,255,255,0.5)`,
                                        fontSize: U ? 8 : 10,
                                        letterSpacing: .5,
                                        cursor: `pointer`,
                                        fontFamily: `'Cinzel', serif`,
                                        borderRadius: 6,
                                        minWidth: U ? 36 : void 0,
                                        minHeight: U ? 36 : void 0,
                                        padding: U ? `0 4px` : `4px 8px`
                                    },
                                    children: V ? `MUTE` : U ? `SND` : `SOUND`
                                }),
                                (0, P.jsx)(`button`, {
                                    onClick: pr,
                                    "aria-label": H ? `Play cinematics` : `Skip cinematics`,
                                    title: H ? `Cinematics off — click to restore` : `Skip scene / portal / death videos`,
                                    style: {
                                        background: `transparent`,
                                        border: `1px solid rgba(255,255,255,0.12)`,
                                        color: H ? `#c8a030` : `rgba(255,255,255,0.5)`,
                                        fontSize: U ? 8 : 10,
                                        letterSpacing: .5,
                                        cursor: `pointer`,
                                        fontFamily: `'Cinzel', serif`,
                                        borderRadius: 6,
                                        minWidth: U ? 36 : void 0,
                                        minHeight: U ? 36 : void 0,
                                        padding: U ? `0 4px` : `4px 8px`
                                    },
                                    children: H ? `SKIP` : `CINE`
                                })
                            ]
                        })
                    ]
                }),
                U && ($.relics ?? []).length > 0 && (0, P.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 5,
                        justifyContent: `center`,
                        padding: `4px 8px`,
                        background: `rgba(5,10,18,0.6)`,
                        flexWrap: `wrap`
                    },
                    children: ($.relics ?? []).map((e)=>{
                        let t = fe(e);
                        return t ? (0, P.jsx)(`div`, {
                            title: `${t.name} — ${t.desc}`,
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                padding: `2px 5px`,
                                borderRadius: 6,
                                background: `rgba(200,160,48,0.14)`,
                                border: `1px solid rgba(200,160,48,0.35)`
                            },
                            children: (0, P.jsx)(`img`, {
                                src: ie(e),
                                alt: ``,
                                style: {
                                    width: 18,
                                    height: 18,
                                    borderRadius: 4,
                                    objectFit: `cover`
                                }
                            })
                        }, e) : null;
                    })
                }),
                U && $.hunter?.active && !$.pirateDuel && (()=>{
                    let e = pe($), t = me($), n = ve($);
                    return (0, P.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 2,
                            padding: `5px 10px 6px`,
                            background: t === `critical` ? `rgba(140,0,30,0.55)` : t === `danger` ? `rgba(120,0,40,0.45)` : `rgba(80,0,80,0.3)`,
                            borderBottom: `1px solid ${t === `critical` ? `rgba(255,80,100,0.55)` : `rgba(180,30,180,0.3)`}`
                        },
                        children: [
                            (0, P.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    gap: 8
                                },
                                children: [
                                    (0, P.jsx)(S, {
                                        name: `kraken`,
                                        size: 15,
                                        style: {
                                            marginRight: 2
                                        }
                                    }),
                                    (0, P.jsxs)(`div`, {
                                        style: {
                                            fontSize: 11,
                                            color: $.hunter.mode === `frenzy` ? `#ff6666` : $.hunter.mode === `stalking` ? `#dd88ff` : `rgba(255,255,255,0.55)`,
                                            fontFamily: `'Cinzel', serif`,
                                            letterSpacing: 1,
                                            minWidth: 70
                                        },
                                        children: [
                                            Zt($.hunter.mode),
                                            De($.hunter.mode)
                                        ]
                                    }),
                                    (0, P.jsx)(`div`, {
                                        style: {
                                            fontSize: 10,
                                            color: e <= 1 ? `#ff8899` : e <= 3 ? `#ffcc88` : `rgba(255,255,255,0.5)`,
                                            fontFamily: `'Cinzel', serif`,
                                            flex: 1
                                        },
                                        children: Ee(e)
                                    }),
                                    (0, P.jsxs)(`div`, {
                                        style: {
                                            fontSize: 10,
                                            color: `#ff8899`,
                                            fontFamily: `'Cinzel', serif`,
                                            letterSpacing: 1,
                                            whiteSpace: `nowrap`
                                        },
                                        children: [
                                            `~−`,
                                            n,
                                            ` hull`
                                        ]
                                    })
                                ]
                            }),
                            (0, P.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    gap: 8
                                },
                                children: [
                                    (0, P.jsx)(`div`, {
                                        style: {
                                            flex: 1,
                                            height: 3,
                                            background: `rgba(255,255,255,0.1)`,
                                            borderRadius: 2
                                        },
                                        children: (0, P.jsx)(`div`, {
                                            style: {
                                                height: 3,
                                                borderRadius: 2,
                                                width: `${$.hunter.awareness}%`,
                                                background: $.hunter.awareness >= ke.hunter.frenzyAwareness ? `#ee4444` : $.hunter.awareness >= ke.hunter.stalkingAwareness ? `#cc44ee` : `#7744aa`,
                                                transition: `width 0.5s`
                                            }
                                        })
                                    }),
                                    (0, P.jsxs)(`span`, {
                                        style: {
                                            fontSize: 9,
                                            color: `rgba(255,255,255,0.4)`,
                                            fontFamily: `'Cinzel', serif`,
                                            whiteSpace: `nowrap`
                                        },
                                        children: [
                                            `AWARENESS `,
                                            $.hunter.awareness,
                                            `%`
                                        ]
                                    })
                                ]
                            }),
                            (0, P.jsx)(`div`, {
                                style: {
                                    fontSize: 10,
                                    color: `rgba(255,255,255,0.4)`,
                                    fontFamily: `'IM Fell English', cursive`,
                                    lineHeight: 1.25
                                },
                                children: Ce($.hunter.mode)
                            })
                        ]
                    });
                })(),
                (0, P.jsxs)(`div`, {
                    style: {
                        flex: 1,
                        minHeight: 0,
                        display: `flex`,
                        overflow: `hidden`,
                        position: `relative`
                    },
                    children: [
                        (0, P.jsxs)(`div`, {
                            style: {
                                width: U ? 0 : 200,
                                padding: U ? 0 : `12px 10px`,
                                overflow: `hidden`,
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 8,
                                borderRight: U ? `none` : `1px solid rgba(255,255,255,0.04)`,
                                transition: `width 0.3s`,
                                background: U ? void 0 : `linear-gradient(90deg, rgba(4,10,16,0.55) 0%, rgba(4,10,16,0.15) 100%)`
                            },
                            children: [
                                (0, P.jsxs)(`div`, {
                                    style: {
                                        background: qn > 70 ? `rgba(180,30,30,0.18)` : `rgba(0,0,0,0.22)`,
                                        border: `1px solid ${qn > 70 ? `rgba(220,50,50,0.45)` : `rgba(255,255,255,0.06)`}`,
                                        borderRadius: 8,
                                        padding: `8px 9px`
                                    },
                                    children: [
                                        (0, P.jsxs)(`div`, {
                                            style: {
                                                fontSize: 10,
                                                color: qn > 70 ? `#ee4444` : `rgba(255,255,255,0.32)`,
                                                letterSpacing: 2,
                                                marginBottom: 4,
                                                display: `flex`,
                                                alignItems: `center`,
                                                gap: 5,
                                                fontFamily: `'Cinzel', serif`
                                            },
                                            children: [
                                                (0, P.jsx)(S, {
                                                    name: `storm`,
                                                    size: 13
                                                }),
                                                ` STORM`
                                            ]
                                        }),
                                        (0, P.jsxs)(`div`, {
                                            style: {
                                                display: `flex`,
                                                alignItems: `baseline`,
                                                gap: 6
                                            },
                                            children: [
                                                (0, P.jsx)(`div`, {
                                                    style: {
                                                        fontSize: 22,
                                                        fontWeight: 700,
                                                        color: qn > 70 ? `#ee4444` : `#ee8844`,
                                                        fontFamily: `'Cinzel', serif`,
                                                        lineHeight: 1
                                                    },
                                                    children: $.stormDistance
                                                }),
                                                (0, P.jsx)(`div`, {
                                                    style: {
                                                        fontSize: 11,
                                                        color: `rgba(255,255,255,0.45)`,
                                                        fontFamily: `'IM Fell English', cursive`
                                                    },
                                                    children: `turns left`
                                                })
                                            ]
                                        }),
                                        (0, P.jsx)(`div`, {
                                            style: {
                                                height: 3,
                                                background: `rgba(255,255,255,0.06)`,
                                                borderRadius: 2,
                                                marginTop: 6
                                            },
                                            children: (0, P.jsx)(i.div, {
                                                animate: {
                                                    width: `${qn}%`
                                                },
                                                transition: {
                                                    duration: .5
                                                },
                                                style: {
                                                    height: 3,
                                                    borderRadius: 2,
                                                    background: `linear-gradient(90deg,#2a5a2a,#ee4444)`
                                                }
                                            })
                                        })
                                    ]
                                }),
                                $.hunter?.active && (()=>{
                                    let e = pe($), t = me($), n = ve($), r = t === `critical` || t === `danger`;
                                    return (0, P.jsxs)(`div`, {
                                        style: {
                                            background: t === `critical` ? `rgba(180,20,40,0.28)` : r ? `rgba(180,30,60,0.18)` : `rgba(180,30,180,0.08)`,
                                            border: `1px solid ${$.hunter.mode === `frenzy` || t === `critical` ? `rgba(255,60,90,0.75)` : r ? `rgba(220,50,80,0.55)` : $.hunter.mode === `stalking` ? `rgba(220,50,220,0.5)` : `rgba(255,255,255,0.08)`}`,
                                            borderRadius: 8,
                                            padding: `8px 9px`
                                        },
                                        children: [
                                            (0, P.jsxs)(`div`, {
                                                style: {
                                                    fontSize: 10,
                                                    color: r ? `#ff8899` : `rgba(200,100,220,0.8)`,
                                                    letterSpacing: 2,
                                                    marginBottom: 4,
                                                    display: `flex`,
                                                    alignItems: `center`,
                                                    gap: 5,
                                                    fontFamily: `'Cinzel', serif`
                                                },
                                                children: [
                                                    (0, P.jsx)(S, {
                                                        name: `kraken`,
                                                        size: 13
                                                    }),
                                                    ` HUNTER`
                                                ]
                                            }),
                                            (0, P.jsxs)(`div`, {
                                                style: {
                                                    display: `inline-block`,
                                                    padding: `1px 7px`,
                                                    borderRadius: 5,
                                                    fontSize: 10,
                                                    letterSpacing: 1.5,
                                                    fontFamily: `'Cinzel', serif`,
                                                    marginBottom: 4,
                                                    background: $.hunter.mode === `frenzy` ? `rgba(220,30,30,0.3)` : $.hunter.mode === `stalking` ? `rgba(180,30,180,0.3)` : $.hunter.mode === `searching` ? `rgba(30,100,180,0.3)` : `rgba(255,255,255,0.06)`,
                                                    color: $.hunter.mode === `frenzy` ? `#ff6666` : $.hunter.mode === `stalking` ? `#dd88ff` : $.hunter.mode === `searching` ? `#66aaff` : `rgba(255,255,255,0.55)`,
                                                    border: `1px solid ${$.hunter.mode === `frenzy` ? `rgba(220,30,30,0.6)` : $.hunter.mode === `stalking` ? `rgba(180,30,180,0.5)` : `rgba(255,255,255,0.1)`}`
                                                },
                                                children: [
                                                    Zt($.hunter.mode, 12),
                                                    De($.hunter.mode)
                                                ]
                                            }),
                                            (0, P.jsxs)(`div`, {
                                                style: {
                                                    fontSize: 11,
                                                    fontWeight: 700,
                                                    color: e <= 1 ? `#ff5566` : e <= 3 ? `#eeaa66` : `rgba(255,255,255,0.55)`,
                                                    fontFamily: `'Cinzel', serif`,
                                                    letterSpacing: .5,
                                                    marginBottom: 2
                                                },
                                                children: [
                                                    Ee(e),
                                                    ` · ≈−`,
                                                    n,
                                                    ` hull`
                                                ]
                                            }),
                                            (0, P.jsx)(`div`, {
                                                style: {
                                                    fontSize: 10,
                                                    color: `rgba(255,255,255,0.4)`,
                                                    fontFamily: `'IM Fell English', cursive`,
                                                    marginBottom: 4,
                                                    lineHeight: 1.25
                                                },
                                                children: Ce($.hunter.mode)
                                            }),
                                            (0, P.jsxs)(`div`, {
                                                style: {
                                                    display: `flex`,
                                                    alignItems: `center`,
                                                    gap: 6,
                                                    marginTop: 2
                                                },
                                                children: [
                                                    (0, P.jsx)(`div`, {
                                                        style: {
                                                            flex: 1,
                                                            height: 3,
                                                            background: `rgba(255,255,255,0.06)`,
                                                            borderRadius: 2
                                                        },
                                                        children: (0, P.jsx)(i.div, {
                                                            animate: {
                                                                width: `${$.hunter.awareness}%`
                                                            },
                                                            transition: {
                                                                duration: .5
                                                            },
                                                            style: {
                                                                height: 3,
                                                                borderRadius: 2,
                                                                background: $.hunter.awareness >= ke.hunter.frenzyAwareness ? `#ee4444` : $.hunter.awareness >= ke.hunter.stalkingAwareness ? `#cc44ee` : `#7744aa`
                                                            }
                                                        })
                                                    }),
                                                    (0, P.jsxs)(`span`, {
                                                        style: {
                                                            fontSize: 9,
                                                            color: `rgba(255,255,255,0.38)`,
                                                            fontFamily: `'Cinzel', serif`,
                                                            whiteSpace: `nowrap`
                                                        },
                                                        children: [
                                                            $.hunter.awareness,
                                                            `%`
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    });
                                })(),
                                (0, P.jsx)(`div`, {
                                    style: {
                                        fontSize: 10,
                                        color: `rgba(255,255,255,0.35)`,
                                        letterSpacing: 2,
                                        marginTop: 4,
                                        fontFamily: `'Cinzel', serif`
                                    },
                                    children: `EQUIPPED`
                                }),
                                $.ship.upgrades.length === 0 ? (0, P.jsx)(`div`, {
                                    style: {
                                        fontSize: 12,
                                        color: `rgba(255,255,255,0.28)`,
                                        fontStyle: `italic`,
                                        fontFamily: `'IM Fell English', cursive`
                                    },
                                    children: `None yet`
                                }) : $.ship.upgrades.map((e)=>{
                                    let t = I.find((t)=>t.id === e), n = e === `escape` && !$.escapeUsed, r = e === `escape` && $.escapeUsed;
                                    return (0, P.jsxs)(`div`, {
                                        style: {
                                            fontSize: 12,
                                            color: r ? `rgba(255,255,255,0.28)` : Ct[t.build],
                                            display: `flex`,
                                            alignItems: `center`,
                                            gap: 5
                                        },
                                        children: [
                                            (0, P.jsx)(`img`, {
                                                src: bt[e],
                                                style: {
                                                    width: 16,
                                                    height: 16,
                                                    objectFit: `contain`,
                                                    opacity: r ? .4 : 1
                                                }
                                            }),
                                            (0, P.jsx)(`span`, {
                                                style: {
                                                    flex: 1,
                                                    minWidth: 0
                                                },
                                                children: t.name
                                            }),
                                            n && (0, P.jsx)(`span`, {
                                                style: {
                                                    fontSize: 9,
                                                    letterSpacing: 1,
                                                    color: `#66ccee`,
                                                    border: `1px solid rgba(100,190,220,0.45)`,
                                                    borderRadius: 4,
                                                    padding: `0 4px`,
                                                    fontFamily: `'Cinzel', serif`
                                                },
                                                children: `READY`
                                            }),
                                            r && (0, P.jsx)(`span`, {
                                                style: {
                                                    fontSize: 9,
                                                    letterSpacing: 1,
                                                    color: `rgba(255,255,255,0.28)`,
                                                    fontFamily: `'Cinzel', serif`
                                                },
                                                children: `USED`
                                            })
                                        ]
                                    }, e);
                                }),
                                $.upgradeToken && (0, P.jsxs)(`div`, {
                                    style: {
                                        fontSize: 11,
                                        color: `#eedd44`,
                                        marginTop: 2,
                                        display: `flex`,
                                        alignItems: `center`,
                                        gap: 5
                                    },
                                    children: [
                                        (0, P.jsx)(S, {
                                            name: `star`,
                                            size: 12
                                        }),
                                        ` Free upgrade at port`
                                    ]
                                }),
                                (0, P.jsxs)(`div`, {
                                    style: {
                                        marginTop: 6
                                    },
                                    children: [
                                        (0, P.jsx)(`div`, {
                                            style: {
                                                fontSize: 10,
                                                color: `rgba(255,255,255,0.28)`,
                                                letterSpacing: 2,
                                                fontFamily: `'Cinzel', serif`,
                                                marginBottom: 6
                                            },
                                            children: `SHIP`
                                        }),
                                        (0, P.jsx)(`div`, {
                                            style: {
                                                display: `flex`,
                                                flexDirection: `column`,
                                                gap: 6
                                            },
                                            children: [
                                                {
                                                    key: `hull`,
                                                    label: `Hull`,
                                                    img: It,
                                                    color: `#44cc88`,
                                                    sub: [
                                                        `Integrity`,
                                                        `Reinforced`,
                                                        `Ironclad`
                                                    ]
                                                },
                                                {
                                                    key: `weapon`,
                                                    label: `Weapon`,
                                                    img: Rt,
                                                    color: `#ee6644`,
                                                    sub: [
                                                        `Cannons`,
                                                        `Iron Guns`,
                                                        `Heavy Fire`
                                                    ]
                                                },
                                                {
                                                    key: `nav`,
                                                    label: `Nav`,
                                                    img: Lt,
                                                    color: `#6aaccc`,
                                                    sub: [
                                                        `Basic`,
                                                        `Chart`,
                                                        `Star Reader`
                                                    ]
                                                }
                                            ].map((e)=>{
                                                let t = $.ship.levels[e.key], n = t === 2, r = e.color, a = [
                                                    `I`,
                                                    `II`,
                                                    `III`
                                                ], o = e.key === `hull` ? `Hull ${$.ship.maxHull}` : e.key === `weapon` ? `Power ${$.ship.power}` : `Vision ${$.ship.vision}`;
                                                return (0, P.jsxs)(i.div, {
                                                    animate: n ? {
                                                        filter: [
                                                            `drop-shadow(0 0 3px ${r}00)`,
                                                            `drop-shadow(0 0 6px ${r}aa)`,
                                                            `drop-shadow(0 0 3px ${r}00)`
                                                        ]
                                                    } : {},
                                                    transition: {
                                                        repeat: 1 / 0,
                                                        duration: 2
                                                    },
                                                    style: {
                                                        background: `rgba(0,0,0,0.28)`,
                                                        border: `1px solid ${r}${n ? `55` : `18`}`,
                                                        borderRadius: 7,
                                                        padding: `6px 7px`
                                                    },
                                                    children: [
                                                        (0, P.jsxs)(`div`, {
                                                            style: {
                                                                display: `flex`,
                                                                alignItems: `center`,
                                                                gap: 6,
                                                                marginBottom: 4
                                                            },
                                                            children: [
                                                                (0, P.jsx)(`img`, {
                                                                    src: e.img,
                                                                    alt: ``,
                                                                    style: {
                                                                        width: 16,
                                                                        height: 16,
                                                                        objectFit: `contain`
                                                                    }
                                                                }),
                                                                (0, P.jsxs)(`div`, {
                                                                    style: {
                                                                        flex: 1,
                                                                        minWidth: 0
                                                                    },
                                                                    children: [
                                                                        (0, P.jsx)(`div`, {
                                                                            style: {
                                                                                fontSize: 12,
                                                                                color: r,
                                                                                fontFamily: `'Pirata One', cursive`,
                                                                                letterSpacing: .5
                                                                            },
                                                                            children: e.label
                                                                        }),
                                                                        (0, P.jsx)(`div`, {
                                                                            style: {
                                                                                fontSize: 10,
                                                                                color: `rgba(255,255,255,0.35)`,
                                                                                fontFamily: `'Cinzel', serif`
                                                                            },
                                                                            children: e.sub[t]
                                                                        })
                                                                    ]
                                                                }),
                                                                (0, P.jsxs)(`div`, {
                                                                    style: {
                                                                        fontSize: 11,
                                                                        color: r,
                                                                        fontFamily: `'Cinzel', serif`,
                                                                        fontWeight: 700,
                                                                        textAlign: `right`
                                                                    },
                                                                    children: [
                                                                        o,
                                                                        n ? ` ★` : ``
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        (0, P.jsx)(`div`, {
                                                            style: {
                                                                display: `flex`,
                                                                alignItems: `center`,
                                                                gap: 0
                                                            },
                                                            children: [
                                                                0,
                                                                1,
                                                                2
                                                            ].map((e, n)=>(0, P.jsxs)(`div`, {
                                                                    style: {
                                                                        display: `flex`,
                                                                        alignItems: `center`
                                                                    },
                                                                    children: [
                                                                        n > 0 && (0, P.jsx)(`div`, {
                                                                            style: {
                                                                                width: 6,
                                                                                height: 1,
                                                                                background: e <= t ? `${r}88` : `rgba(255,255,255,0.08)`
                                                                            }
                                                                        }),
                                                                        (0, P.jsx)(`div`, {
                                                                            style: {
                                                                                width: 18,
                                                                                height: 18,
                                                                                clipPath: `polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)`,
                                                                                background: e <= t ? `linear-gradient(135deg, ${r}dd, ${r}66)` : `rgba(255,255,255,0.05)`,
                                                                                display: `flex`,
                                                                                alignItems: `center`,
                                                                                justifyContent: `center`,
                                                                                boxShadow: e <= t ? `0 0 5px ${r}33` : `none`
                                                                            },
                                                                            children: (0, P.jsx)(`span`, {
                                                                                style: {
                                                                                    fontSize: 9,
                                                                                    color: e <= t ? `#000` : `rgba(255,255,255,0.2)`,
                                                                                    fontFamily: `'Cinzel', serif`,
                                                                                    fontWeight: 700
                                                                                },
                                                                                children: a[e]
                                                                            })
                                                                        })
                                                                    ]
                                                                }, e))
                                                        })
                                                    ]
                                                }, e.key);
                                            })
                                        })
                                    ]
                                })
                            ]
                        }),
                        (0, P.jsx)(xe, {
                            state: $,
                            isMobile: U,
                            slide: Fn,
                            lurch: Ln,
                            onboard: pt,
                            onDismissOnboard: Sn,
                            coach: Zn,
                            onDismissCoach: Cn,
                            placeLine: Xn,
                            scoreNote: O ? `THIS SAIL` : null,
                            onMove: ar
                        }),
                        (0, P.jsxs)(`div`, {
                            style: {
                                width: U ? 0 : 200,
                                minWidth: U ? 0 : 200,
                                padding: U ? 0 : `12px 10px`,
                                display: U ? `none` : `flex`,
                                flexDirection: `column`,
                                gap: 6,
                                borderLeft: `1px solid rgba(255,255,255,0.04)`,
                                pointerEvents: $.showPort ? `none` : `auto`,
                                opacity: $.showPort ? .35 : 1,
                                overflow: `hidden`,
                                background: `linear-gradient(270deg, rgba(4,10,16,0.55) 0%, rgba(4,10,16,0.15) 100%)`
                            },
                            children: [
                                (0, P.jsxs)(`div`, {
                                    style: {
                                        fontSize: 10,
                                        color: `rgba(255,255,255,0.4)`,
                                        letterSpacing: 2,
                                        fontFamily: `'Cinzel', serif`
                                    },
                                    children: [
                                        $.showPort ? `UPGRADES` : `EQUIPPED`,
                                        !$.showPort && (0, P.jsx)(`span`, {
                                            style: {
                                                color: `rgba(255,255,255,0.22)`,
                                                marginLeft: 6
                                            },
                                            children: `· buy at port`
                                        })
                                    ]
                                }),
                                (0, P.jsxs)(`div`, {
                                    style: {
                                        display: `flex`,
                                        flexDirection: `column`,
                                        gap: 4,
                                        overflowY: `auto`
                                    },
                                    children: [
                                        !$.showPort && $.ship.upgrades.length === 0 && (0, P.jsx)(`div`, {
                                            style: {
                                                fontSize: 12,
                                                color: `rgba(255,255,255,0.3)`,
                                                fontStyle: `italic`,
                                                fontFamily: `'IM Fell English', cursive`,
                                                padding: `4px 2px`
                                            },
                                            children: `None yet — dock to buy`
                                        }),
                                        I.filter((e)=>$.showPort || $.ship.upgrades.includes(e.id)).map((e)=>{
                                            let t = $.ship.upgrades.includes(e.id), n = yt.includes(e.id), r = $.upgradeToken && $.showPort, i = r ? 0 : e.cost, a = !t && !n && $.ship.gold >= i && $.showPort, o = Ct[e.build], s = t || $.showPort;
                                            return (0, P.jsxs)(`div`, {
                                                onClick: ()=>{
                                                    $.showPort && (n ? F((t)=>t.filter((t)=>t !== e.id)) : a && F((t)=>[
                                                            ...t,
                                                            e.id
                                                        ]));
                                                },
                                                title: s ? void 0 : [
                                                    ...e.pros,
                                                    ...e.cons
                                                ].join(` · `),
                                                style: {
                                                    background: t ? `${o}14` : `rgba(0,0,0,0.2)`,
                                                    border: `1px solid ${t ? o + `44` : a ? o + `22` : `rgba(255,255,255,0.04)`}`,
                                                    borderRadius: 6,
                                                    padding: s ? `5px 6px` : `4px 6px`,
                                                    cursor: a ? `pointer` : `default`,
                                                    opacity: t ? 1 : a ? .9 : .45,
                                                    transition: `all 0.15s`
                                                },
                                                children: [
                                                    (0, P.jsxs)(`div`, {
                                                        style: {
                                                            display: `flex`,
                                                            justifyContent: `space-between`,
                                                            alignItems: `center`,
                                                            gap: 4
                                                        },
                                                        children: [
                                                            (0, P.jsxs)(`span`, {
                                                                style: {
                                                                    fontSize: 12,
                                                                    fontWeight: 600,
                                                                    color: t ? o : `rgba(255,255,255,0.85)`,
                                                                    display: `flex`,
                                                                    alignItems: `center`,
                                                                    gap: 4,
                                                                    minWidth: 0
                                                                },
                                                                children: [
                                                                    (0, P.jsx)(`img`, {
                                                                        src: bt[e.id],
                                                                        style: {
                                                                            width: 18,
                                                                            height: 18,
                                                                            objectFit: `contain`,
                                                                            flexShrink: 0
                                                                        }
                                                                    }),
                                                                    (0, P.jsx)(`span`, {
                                                                        style: {
                                                                            overflow: `hidden`,
                                                                            textOverflow: `ellipsis`,
                                                                            whiteSpace: `nowrap`
                                                                        },
                                                                        children: e.name
                                                                    })
                                                                ]
                                                            }),
                                                            t ? (0, P.jsx)(`span`, {
                                                                style: {
                                                                    fontSize: 11,
                                                                    color: o
                                                                },
                                                                children: `✓`
                                                            }) : n ? (0, P.jsx)(`span`, {
                                                                style: {
                                                                    fontSize: 10,
                                                                    color: `#44cc88`
                                                                },
                                                                children: `✓`
                                                            }) : (0, P.jsx)(`span`, {
                                                                style: {
                                                                    fontSize: 11,
                                                                    color: `#eedd44`,
                                                                    flexShrink: 0
                                                                },
                                                                children: r && $.showPort ? `FREE` : e.cost + `g`
                                                            })
                                                        ]
                                                    }),
                                                    s && (0, P.jsx)(`div`, {
                                                        style: {
                                                            marginTop: 3
                                                        },
                                                        children: (0, P.jsx)(Tt, {
                                                            pros: e.pros,
                                                            cons: e.cons,
                                                            fontSize: 10,
                                                            opacity: .45
                                                        })
                                                    })
                                                ]
                                            }, e.id);
                                        })
                                    ]
                                })
                            ]
                        })
                    ]
                }),
                (0, P.jsx)(qt, {
                    cinematic: Y,
                    isMobile: U,
                    muted: V,
                    zone: $.currentZone ?? 1,
                    passThrough: !!$.event && !$.pirateDuel,
                    onDeathEnd: ()=>kn(!0),
                    onClose: ()=>{
                        Y && jn.current.add(Y), X(null);
                    }
                }),
                (0, P.jsx)(n, {
                    children: B && (0, P.jsxs)(i.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        exit: {
                            opacity: 0
                        },
                        transition: {
                            duration: .45
                        },
                        onClick: ()=>$t(null),
                        style: {
                            position: `fixed`,
                            inset: 0,
                            zIndex: 145,
                            cursor: `pointer`,
                            display: `flex`,
                            flexDirection: `column`,
                            alignItems: `center`,
                            justifyContent: `center`,
                            background: `radial-gradient(ellipse at center, rgba(8,6,20,0.75) 0%, rgba(2,3,8,0.96) 100%)`
                        },
                        children: [
                            we[B.zone] && (0, P.jsx)(`div`, {
                                style: {
                                    position: `absolute`,
                                    inset: 0,
                                    zIndex: 0,
                                    backgroundImage: `url(${we[B.zone]})`,
                                    backgroundSize: `cover`,
                                    backgroundPosition: `center`,
                                    opacity: .28,
                                    filter: `saturate(0.7) brightness(0.55)`
                                }
                            }),
                            (0, P.jsx)(`div`, {
                                style: {
                                    position: `absolute`,
                                    inset: 0,
                                    zIndex: 0,
                                    background: `radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.75) 100%)`
                                }
                            }),
                            (0, P.jsx)(i.div, {
                                initial: {
                                    scale: .8,
                                    opacity: 0
                                },
                                animate: {
                                    scale: 1,
                                    opacity: 1
                                },
                                transition: {
                                    type: `spring`,
                                    stiffness: 120,
                                    delay: .1
                                },
                                style: {
                                    position: `relative`,
                                    zIndex: 1,
                                    marginBottom: 28,
                                    filter: `drop-shadow(0 0 28px rgba(136,102,255,0.55))`
                                },
                                children: (0, P.jsx)(S, {
                                    name: `vortex`,
                                    size: U ? 72 : 96
                                })
                            }),
                            (0, P.jsx)(`div`, {
                                style: {
                                    position: `relative`,
                                    zIndex: 1,
                                    maxWidth: U ? `88vw` : 520,
                                    textAlign: `center`,
                                    padding: `0 16px`
                                },
                                children: B.lines.slice(0, en + 1).map((e, t)=>{
                                    let n = e === B.lines[B.lines.length - 1] && en >= B.lines.length - 1, r = e === `You have entered:`;
                                    return e ? (0, P.jsx)(i.div, {
                                        initial: {
                                            opacity: 0,
                                            y: 8
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        transition: {
                                            duration: .35
                                        },
                                        style: {
                                            fontFamily: n ? `'Pirata One', cursive` : `'IM Fell English', cursive`,
                                            fontSize: n ? U ? 28 : 40 : r ? 14 : U ? 17 : 20,
                                            letterSpacing: n || r ? 3 : .5,
                                            color: n ? `#c8a8ff` : r ? `rgba(200,180,255,0.55)` : `rgba(230,220,255,0.85)`,
                                            marginBottom: n ? 0 : 6,
                                            textShadow: n ? `0 0 24px rgba(136,102,255,0.45)` : `none`
                                        },
                                        children: e
                                    }, t) : (0, P.jsx)(`div`, {
                                        style: {
                                            height: 12
                                        }
                                    }, t);
                                })
                            }),
                            (0, P.jsx)(i.div, {
                                initial: {
                                    opacity: 0
                                },
                                animate: {
                                    opacity: 1
                                },
                                transition: {
                                    delay: 1.2
                                },
                                style: {
                                    position: `relative`,
                                    zIndex: 1,
                                    marginTop: 36,
                                    fontFamily: `'Cinzel', serif`,
                                    fontSize: 11,
                                    letterSpacing: 3,
                                    color: `rgba(255,255,255,0.35)`
                                },
                                children: `tap to continue`
                            })
                        ]
                    }, `portal-zone`)
                }),
                (0, P.jsx)(n, {
                    children: L && (()=>{
                        let e = L.rarity === `legendary` ? `#eedd44` : L.rarity === `rare` ? `#c88aff` : `#88ddbb`, t = L.rarity.toUpperCase();
                        return (0, P.jsxs)(i.div, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            exit: {
                                opacity: 0
                            },
                            onClick: ()=>At(null),
                            style: {
                                position: `fixed`,
                                inset: 0,
                                zIndex: 150,
                                cursor: `pointer`,
                                display: `flex`,
                                flexDirection: `column`,
                                alignItems: `center`,
                                justifyContent: `center`,
                                background: `radial-gradient(ellipse at center, rgba(20,15,5,0.92) 0%, rgba(3,5,10,0.97) 100%)`
                            },
                            children: [
                                (0, P.jsx)(i.div, {
                                    initial: {
                                        opacity: 0,
                                        y: -10
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    transition: {
                                        delay: .1
                                    },
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 13,
                                        letterSpacing: 6,
                                        color: `rgba(255,255,255,0.5)`,
                                        marginBottom: 24
                                    },
                                    children: `A RELIC SURFACES FROM THE DEEP`
                                }),
                                (0, P.jsxs)(i.div, {
                                    initial: {
                                        scale: 0,
                                        rotate: -30
                                    },
                                    animate: {
                                        scale: 1,
                                        rotate: 0
                                    },
                                    transition: {
                                        type: `spring`,
                                        stiffness: 130,
                                        damping: 12,
                                        delay: .2
                                    },
                                    style: {
                                        position: `relative`,
                                        marginBottom: 20,
                                        display: `flex`,
                                        alignItems: `center`,
                                        justifyContent: `center`
                                    },
                                    children: [
                                        (0, P.jsx)(i.div, {
                                            "aria-hidden": !0,
                                            animate: {
                                                scale: [
                                                    1,
                                                    1.18,
                                                    1
                                                ],
                                                opacity: [
                                                    .45,
                                                    .15,
                                                    .45
                                                ]
                                            },
                                            transition: {
                                                repeat: 1 / 0,
                                                duration: 2.4,
                                                ease: `easeInOut`
                                            },
                                            style: {
                                                position: `absolute`,
                                                width: U ? 168 : 220,
                                                height: U ? 168 : 220,
                                                borderRadius: `50%`,
                                                border: `2px solid ${e}`,
                                                boxShadow: `0 0 40px ${e}66, inset 0 0 30px ${e}22`
                                            }
                                        }),
                                        (0, P.jsx)(i.div, {
                                            "aria-hidden": !0,
                                            animate: {
                                                scale: [
                                                    1.05,
                                                    1.28,
                                                    1.05
                                                ],
                                                opacity: [
                                                    .25,
                                                    .08,
                                                    .25
                                                ]
                                            },
                                            transition: {
                                                repeat: 1 / 0,
                                                duration: 2.4,
                                                ease: `easeInOut`,
                                                delay: .3
                                            },
                                            style: {
                                                position: `absolute`,
                                                width: U ? 200 : 260,
                                                height: U ? 200 : 260,
                                                borderRadius: `50%`,
                                                border: `1px solid ${e}88`
                                            }
                                        }),
                                        (0, P.jsx)(`img`, {
                                            src: ie(L.id),
                                            alt: ``,
                                            style: {
                                                position: `relative`,
                                                zIndex: 1,
                                                width: U ? 120 : 160,
                                                height: U ? 120 : 160,
                                                borderRadius: 16,
                                                objectFit: `cover`,
                                                border: `2px solid ${e}`,
                                                boxShadow: `0 0 36px ${e}99, 0 8px 24px rgba(0,0,0,0.6)`
                                            }
                                        })
                                    ]
                                }),
                                (0, P.jsxs)(i.div, {
                                    initial: {
                                        opacity: 0
                                    },
                                    animate: {
                                        opacity: 1
                                    },
                                    transition: {
                                        delay: .5
                                    },
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 12,
                                        letterSpacing: 4,
                                        color: e,
                                        marginBottom: 8
                                    },
                                    children: [
                                        t,
                                        ` RELIC`
                                    ]
                                }),
                                (0, P.jsx)(i.div, {
                                    initial: {
                                        opacity: 0,
                                        y: 10
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    transition: {
                                        delay: .55
                                    },
                                    style: {
                                        fontFamily: `'Pirata One', cursive`,
                                        fontSize: U ? 30 : 40,
                                        color: e,
                                        letterSpacing: 2,
                                        textShadow: `0 0 30px ${e}66`,
                                        marginBottom: 14,
                                        textAlign: `center`,
                                        padding: `0 20px`
                                    },
                                    children: L.name
                                }),
                                (0, P.jsx)(i.div, {
                                    initial: {
                                        opacity: 0
                                    },
                                    animate: {
                                        opacity: 1
                                    },
                                    transition: {
                                        delay: .7
                                    },
                                    style: {
                                        fontFamily: `'IM Fell English', cursive`,
                                        fontSize: U ? 15 : 17,
                                        color: `rgba(255,255,255,0.75)`,
                                        maxWidth: 440,
                                        textAlign: `center`,
                                        lineHeight: 1.5,
                                        padding: `0 24px`,
                                        marginBottom: 32
                                    },
                                    children: L.desc
                                }),
                                (0, P.jsx)(i.div, {
                                    initial: {
                                        opacity: 0
                                    },
                                    animate: {
                                        opacity: 1
                                    },
                                    transition: {
                                        delay: 1
                                    },
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 12,
                                        letterSpacing: 3,
                                        color: `rgba(255,255,255,0.4)`
                                    },
                                    children: `tap to continue`
                                })
                            ]
                        });
                    })()
                }),
                (0, P.jsx)(n, {
                    children: $.pirateDuel && !Y && !$.gameOver && !$.showPort && (0, P.jsx)(i.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        exit: {
                            opacity: 0
                        },
                        style: {
                            position: `fixed`,
                            inset: 0,
                            zIndex: 110,
                            display: `flex`,
                            alignItems: U ? `flex-start` : `center`,
                            justifyContent: `center`,
                            padding: U ? `calc(10px + env(safe-area-inset-top)) 10px calc(12px + env(safe-area-inset-bottom))` : 20,
                            overflowY: `auto`,
                            WebkitOverflowScrolling: `touch`,
                            background: `rgba(4,2,6,0.78)`,
                            backdropFilter: `blur(3px)`,
                            pointerEvents: `auto`
                        },
                        children: (0, P.jsx)(Pt, {
                            duel: $.pirateDuel,
                            ship: $.ship,
                            isMobile: U,
                            log: $.log,
                            notoriety: $.notoriety ?? 0,
                            onAction: sr
                        })
                    }, `pirate-duel`)
                }),
                (0, P.jsx)(n, {
                    children: $.event && !$.pirateDuel && !$.gameOver && !$.showPort && he[$.event.cellType] && (0, P.jsx)(Dt, {
                        variant: `scene`,
                        event: $.event,
                        isMobile: U,
                        gold: $.ship.gold,
                        hull: $.ship.hull,
                        relics: $.relics,
                        upgrades: $.ship.upgrades,
                        score: $.score,
                        scoreNote: O ? `this sail` : void 0,
                        onboard: pt,
                        onDismissOnboard: Sn,
                        onChoose: or,
                        canEscape: !!Yn,
                        onSkip: cr,
                        interactive: !0
                    }, `event-scene`)
                }),
                (0, P.jsx)(n, {
                    children: $.event && !$.pirateDuel && !$.gameOver && !$.showPort && $.event.cellType && !E[$.event.cellType] && (0, P.jsx)(Dt, {
                        variant: `compact`,
                        event: $.event,
                        isMobile: U,
                        gold: $.ship.gold,
                        hull: $.ship.hull,
                        relics: $.relics,
                        upgrades: $.ship.upgrades,
                        cellIcon: be[$.event.cellType],
                        onboard: pt,
                        onDismissOnboard: Sn,
                        onChoose: or,
                        canEscape: !!Yn,
                        onSkip: cr,
                        interactive: !0
                    }, `event-compact`)
                }),
                (0, P.jsx)(zt, {
                    open: !!$.showPort && !$.gameOver,
                    isMobile: U,
                    ship: $.ship,
                    portUpgrades: $.portUpgrades,
                    upgradeToken: !!$.upgradeToken,
                    maxedComponents: $.maxedComponents,
                    cart: yt,
                    setCart: F,
                    onboard: pt,
                    onDismissOnboard: Sn,
                    onUpgradeComponent: lr,
                    onReroll: ()=>{
                        wn(40), j((e)=>le(e));
                    },
                    freeReroll: $.shipType === `merchant` && !!$.merchantFreeReroll,
                    onRepair: (e, t, n)=>{
                        wn(n), j((n)=>oe(n, e, t));
                    },
                    onSetSail: ()=>{
                        for (let e of yt)wn(50 + xt.indexOf(e));
                        wn(70), j((e)=>{
                            let t = e;
                            for (let e of yt)t = ne(t, e);
                            return x(t);
                        }), F([]);
                    }
                }),
                D && !M && !A.gameOver && (0, P.jsxs)(`div`, {
                    style: {
                        position: `fixed`,
                        top: U ? `calc(52px + env(safe-area-inset-top))` : 56,
                        left: `50%`,
                        transform: `translateX(-50%)`,
                        zIndex: 55,
                        maxWidth: `min(520px, 94vw)`,
                        width: `100%`,
                        padding: `10px 14px`,
                        borderRadius: 2,
                        border: `1px solid rgba(200,160,48,0.65)`,
                        background: `linear-gradient(180deg, rgba(18,16,12,0.94), rgba(8,14,22,0.92))`,
                        backdropFilter: `blur(8px)`,
                        boxShadow: `0 8px 28px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,230,170,0.06)`,
                        pointerEvents: `auto`
                    },
                    children: [
                        (0, P.jsxs)(`div`, {
                            style: {
                                fontFamily: `'Cinzel', serif`,
                                fontSize: 9,
                                letterSpacing: 2,
                                color: `rgba(200,160,48,0.85)`,
                                marginBottom: 4
                            },
                            children: [
                                `ADVENTURE · `,
                                D.mission.title.toUpperCase(),
                                ` · T`,
                                D.mission.difficulty.tier
                            ]
                        }),
                        (0, P.jsxs)(`div`, {
                            style: {
                                fontSize: 10,
                                letterSpacing: 1.2,
                                marginBottom: 4,
                                color: D.mission.difficulty.tier >= 12 ? `#88b8e0` : D.mission.difficulty.tier >= 7 ? `#ee8866` : D.mission.difficulty.tier >= 4 ? `#d4a84a` : `rgba(109,207,122,0.85)`
                            },
                            children: [
                                D.mission.difficulty.threatLabel.toUpperCase(),
                                D.mission.difficulty.tier >= 4 && (0, P.jsxs)(`span`, {
                                    style: {
                                        opacity: .75
                                    },
                                    children: [
                                        ` · ×`,
                                        D.mission.difficulty.enemyMult
                                    ]
                                })
                            ]
                        }),
                        !U && (0, P.jsx)(`div`, {
                            style: {
                                fontFamily: `'IM Fell English', cursive`,
                                fontSize: 14,
                                fontStyle: `italic`,
                                color: `rgba(255,255,255,0.75)`,
                                marginBottom: 4
                            },
                            children: D.mission.brief
                        }),
                        (0, P.jsx)(`div`, {
                            style: {
                                fontFamily: `'Pirata One', cursive`,
                                fontSize: 16,
                                color: `#eedd88`
                            },
                            children: D.mission.progressLabel(A)
                        }),
                        (0, P.jsx)(`button`, {
                            type: `button`,
                            onClick: ()=>{
                                lt.current || (lt.current = !0, D.onFail(A));
                            },
                            title: `Leave this sail. The pin stays uncharted.`,
                            style: {
                                marginTop: 8,
                                border: `1px solid rgba(238,160,120,0.55)`,
                                background: `rgba(40,18,12,0.55)`,
                                color: `#f0c8b0`,
                                fontFamily: `'Cinzel', serif`,
                                fontSize: 11,
                                letterSpacing: 1.4,
                                padding: `6px 12px`,
                                borderRadius: 2,
                                cursor: `pointer`
                            },
                            children: `RETREAT TO CHART`
                        }),
                        (0, P.jsx)(`div`, {
                            style: {
                                marginTop: 4,
                                fontFamily: `'Cinzel', serif`,
                                fontSize: 9,
                                letterSpacing: .6,
                                color: `rgba(255,255,255,0.4)`
                            },
                            children: `Pin stays uncharted · this sail is spent`
                        })
                    ]
                }),
                (0, P.jsx)(n, {
                    children: D && M && !Ze && (0, P.jsx)(i.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        exit: {
                            opacity: 0
                        },
                        style: {
                            position: `fixed`,
                            inset: 0,
                            zIndex: 200,
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `center`,
                            background: `radial-gradient(ellipse at center, rgba(20,40,30,0.92) 0%, rgba(3,6,10,0.97) 100%)`,
                            padding: 24
                        },
                        children: (0, P.jsxs)(`div`, {
                            style: {
                                textAlign: `center`,
                                maxWidth: 440,
                                width: `100%`,
                                padding: `28px 24px`,
                                borderRadius: 2,
                                border: `1px solid rgba(109,207,122,0.45)`,
                                background: `linear-gradient(165deg, #141a14 0%, #0c121a 55%, #080e14 100%)`,
                                boxShadow: `0 24px 80px rgba(0,0,0,0.65), inset 0 1px 0 rgba(180,230,190,0.08)`
                            },
                            children: [
                                (0, P.jsx)(`div`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 11,
                                        letterSpacing: 3,
                                        color: `rgba(109,207,122,0.9)`,
                                        marginBottom: 10
                                    },
                                    children: `OBJECTIVE COMPLETE`
                                }),
                                (0, P.jsx)(`div`, {
                                    style: {
                                        fontFamily: `'Pirata One', cursive`,
                                        fontSize: U ? 28 : 36,
                                        color: `#eedd88`,
                                        marginBottom: 12
                                    },
                                    children: D.mission.title
                                }),
                                (0, P.jsx)(`div`, {
                                    style: {
                                        fontFamily: `'IM Fell English', cursive`,
                                        fontSize: 16,
                                        fontStyle: `italic`,
                                        color: `rgba(255,255,255,0.65)`,
                                        marginBottom: 22
                                    },
                                    children: D.mission.progressLabel(A)
                                }),
                                (0, P.jsx)(`button`, {
                                    type: `button`,
                                    onClick: ()=>{
                                        ct.current || (ct.current = !0, Qe(!0), D.onClaim(A));
                                    },
                                    style: {
                                        padding: `14px 28px`,
                                        borderRadius: 2,
                                        cursor: `pointer`,
                                        border: `2px solid rgba(200,160,48,0.9)`,
                                        background: `linear-gradient(180deg, rgba(220,180,60,0.45), rgba(140,100,20,0.5))`,
                                        color: `#fff0c0`,
                                        fontFamily: `'Pirata One', cursive`,
                                        fontSize: 22,
                                        letterSpacing: 1.5,
                                        boxShadow: `0 0 28px rgba(200,160,48,0.3)`
                                    },
                                    children: `Claim →`
                                }),
                                (0, P.jsx)(`div`, {
                                    style: {
                                        marginTop: 12,
                                        fontSize: 11,
                                        letterSpacing: 1,
                                        color: `rgba(255,255,255,0.35)`,
                                        fontFamily: `'Cinzel', serif`
                                    },
                                    children: `The chart waits on your claim.`
                                })
                            ]
                        })
                    }, `adv-claim`)
                }),
                (0, P.jsx)(n, {
                    children: D && et && Qn && !M && !Ze && (0, P.jsx)(i.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        exit: {
                            opacity: 0
                        },
                        style: {
                            position: `fixed`,
                            inset: 0,
                            zIndex: 200,
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `center`,
                            background: `radial-gradient(ellipse at center, rgba(40,12,12,0.92) 0%, rgba(3,6,10,0.97) 100%)`,
                            padding: 24
                        },
                        children: (0, P.jsxs)(`div`, {
                            style: {
                                textAlign: `center`,
                                maxWidth: 440,
                                width: `100%`,
                                padding: `28px 24px`,
                                borderRadius: 2,
                                border: `1px solid rgba(220,80,60,0.45)`,
                                background: `linear-gradient(165deg, #1a1010 0%, #0c121a 55%, #080e14 100%)`,
                                boxShadow: `0 24px 80px rgba(0,0,0,0.65)`
                            },
                            children: [
                                (0, P.jsxs)(`div`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 11,
                                        letterSpacing: 3,
                                        color: `#ee6655`,
                                        marginBottom: 10
                                    },
                                    children: [
                                        `SUNK BY `,
                                        Qn.name.toUpperCase()
                                    ]
                                }),
                                (0, P.jsx)(`div`, {
                                    style: {
                                        fontFamily: `'Pirata One', cursive`,
                                        fontSize: U ? 28 : 34,
                                        color: `#f0d0c0`,
                                        marginBottom: 10
                                    },
                                    children: D.mission.title
                                }),
                                (0, P.jsx)(`div`, {
                                    style: {
                                        fontFamily: `'IM Fell English', cursive`,
                                        fontSize: 16,
                                        fontStyle: `italic`,
                                        color: `rgba(255,255,255,0.7)`,
                                        marginBottom: 8,
                                        lineHeight: 1.45
                                    },
                                    children: Qn.tip
                                }),
                                (0, P.jsxs)(`div`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 12,
                                        letterSpacing: 1,
                                        color: `rgba(255,255,255,0.4)`,
                                        marginBottom: 22
                                    },
                                    children: [
                                        `Turn `,
                                        A.turn,
                                        ` · pin stays uncharted`
                                    ]
                                }),
                                (0, P.jsx)(`button`, {
                                    type: `button`,
                                    onClick: ()=>{
                                        lt.current || (lt.current = !0, tt(!1), D.onFail(A));
                                    },
                                    style: {
                                        padding: `14px 28px`,
                                        borderRadius: 2,
                                        cursor: `pointer`,
                                        border: `2px solid rgba(200,160,48,0.9)`,
                                        background: `linear-gradient(180deg, rgba(220,180,60,0.45), rgba(140,100,20,0.5))`,
                                        color: `#fff0c0`,
                                        fontFamily: `'Pirata One', cursive`,
                                        fontSize: 22,
                                        letterSpacing: 1.5
                                    },
                                    children: `Return to chart`
                                })
                            ]
                        })
                    }, `adv-fail`)
                }),
                (0, P.jsx)(Gt, {
                    open: On && !O,
                    state: $,
                    isMobile: U,
                    isDailyRun: G,
                    personalBest: nn,
                    isNewRecord: an,
                    newFeats: St,
                    nearFeats: Et,
                    submitStatus: Ft,
                    onRetrySubmit: ()=>{
                        Dn();
                    },
                    nftMinted: Ut,
                    walletAddress: e,
                    account: t,
                    onChainDone: Bt,
                    setOnChainDone: Vt,
                    submitting: un,
                    setSubmitting: dn,
                    connecting: Ke,
                    onConnect: ()=>Ge(),
                    showGuestDailyCta: !!(e && ut.current && !G && dt && h),
                    onPlayDaily: h,
                    rangMois: Mn,
                    harborDown: gn,
                    restarting: vn,
                    onRestart: ur,
                    onHome: m,
                    onWatchReplay: q.current.length > 0 ? ()=>{
                        gt({
                            seed: $.seed,
                            shipId: T ?? `default`,
                            actions: [
                                ...q.current
                            ],
                            label: G ? `Daily Challenge` : $.runTitle || `Corsair`,
                            finalScore: $.score
                        });
                    } : void 0
                }),
                ht && (0, P.jsx)(Oe, {
                    payload: ht,
                    isMobile: U,
                    onClose: ()=>gt(null)
                }),
                Wt.length > 0 && (0, P.jsx)(Kt, {
                    queue: Wt,
                    isMobile: U,
                    onDismiss: ()=>Qt((e)=>e.slice(1))
                }),
                (0, P.jsx)(Jt, {
                    open: zn,
                    isMobile: U,
                    muted: V,
                    onClose: ()=>{
                        tr.current = !1, Z(!1);
                    }
                }),
                U && (0, P.jsxs)(P.Fragment, {
                    children: [
                        !$.event && !$.showPort && !$.gameOver && !$.pirateDuel && (0, P.jsxs)(`div`, {
                            style: {
                                position: `fixed`,
                                right: 8,
                                bottom: `calc(90px + env(safe-area-inset-bottom))`,
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 6,
                                zIndex: 30
                            },
                            children: [
                                (0, P.jsx)(i.button, {
                                    whileTap: {
                                        scale: .9
                                    },
                                    onClick: ()=>Bn(Q === `ship` ? null : `ship`),
                                    "aria-label": `Show ship status`,
                                    "aria-expanded": Q === `ship`,
                                    style: {
                                        width: 44,
                                        height: 44,
                                        borderRadius: 10,
                                        border: `1px solid ${Q === `ship` ? `#44cc88` : `rgba(255,255,255,0.2)`}`,
                                        background: Q === `ship` ? `rgba(68,204,136,0.2)` : `rgba(0,0,0,0.7)`,
                                        color: Q === `ship` ? `#44cc88` : `rgba(255,255,255,0.6)`,
                                        cursor: `pointer`,
                                        display: `flex`,
                                        alignItems: `center`,
                                        justifyContent: `center`
                                    },
                                    children: (0, P.jsx)(S, {
                                        name: `anchor`,
                                        size: 22
                                    })
                                }),
                                (0, P.jsx)(i.button, {
                                    whileTap: {
                                        scale: .9
                                    },
                                    onClick: ()=>Bn(Q === `upgrades` ? null : `upgrades`),
                                    "aria-label": `Show upgrades`,
                                    "aria-expanded": Q === `upgrades`,
                                    style: {
                                        width: 44,
                                        height: 44,
                                        borderRadius: 10,
                                        border: `1px solid ${Q === `upgrades` ? `#c8a030` : `rgba(255,255,255,0.2)`}`,
                                        background: Q === `upgrades` ? `rgba(200,160,48,0.2)` : `rgba(0,0,0,0.7)`,
                                        color: Q === `upgrades` ? `#c8a030` : `rgba(255,255,255,0.6)`,
                                        cursor: `pointer`,
                                        display: `flex`,
                                        alignItems: `center`,
                                        justifyContent: `center`
                                    },
                                    children: (0, P.jsx)(S, {
                                        name: `swords`,
                                        size: 22
                                    })
                                })
                            ]
                        }),
                        (0, P.jsx)(n, {
                            children: Q && (0, P.jsxs)(i.div, {
                                initial: {
                                    x: `100%`
                                },
                                animate: {
                                    x: 0
                                },
                                exit: {
                                    x: `100%`
                                },
                                transition: {
                                    type: `tween`,
                                    duration: .25
                                },
                                style: {
                                    position: `fixed`,
                                    right: 0,
                                    top: `calc(60px + env(safe-area-inset-top))`,
                                    bottom: `calc(70px + env(safe-area-inset-bottom))`,
                                    width: `75vw`,
                                    maxWidth: 280,
                                    background: `linear-gradient(135deg,#0a1422,#060e18)`,
                                    borderLeft: `1px solid rgba(255,255,255,0.1)`,
                                    zIndex: 25,
                                    overflowY: `auto`,
                                    padding: `12px 10px`
                                },
                                onClick: (e)=>e.stopPropagation(),
                                children: [
                                    Q === `ship` && (0, P.jsxs)(P.Fragment, {
                                        children: [
                                            (0, P.jsx)(`div`, {
                                                style: {
                                                    fontSize: 13,
                                                    color: `rgba(255,255,255,0.4)`,
                                                    letterSpacing: 2,
                                                    fontFamily: `'Cinzel', serif`,
                                                    marginBottom: 8
                                                },
                                                children: `SHIP`
                                            }),
                                            (0, P.jsxs)(`div`, {
                                                style: {
                                                    display: `flex`,
                                                    gap: 12,
                                                    marginBottom: 10,
                                                    fontFamily: `'Cinzel', serif`,
                                                    fontSize: 12
                                                },
                                                children: [
                                                    (0, P.jsxs)(`span`, {
                                                        style: {
                                                            color: `#eedd44`
                                                        },
                                                        children: [
                                                            `Score `,
                                                            $.score
                                                        ]
                                                    }),
                                                    (0, P.jsxs)(`span`, {
                                                        style: {
                                                            color: `rgba(255,255,255,0.45)`
                                                        },
                                                        children: [
                                                            `Turn `,
                                                            $.turn
                                                        ]
                                                    }),
                                                    (0, P.jsxs)(`span`, {
                                                        style: {
                                                            color: `#ee8844`
                                                        },
                                                        children: [
                                                            `Power `,
                                                            $.ship.power
                                                        ]
                                                    })
                                                ]
                                            }),
                                            (0, P.jsx)(`div`, {
                                                style: {
                                                    fontSize: 12,
                                                    color: `rgba(255,255,255,0.5)`,
                                                    marginBottom: 6
                                                },
                                                children: `EQUIPPED`
                                            }),
                                            $.ship.upgrades.length === 0 ? (0, P.jsx)(`div`, {
                                                style: {
                                                    fontSize: 13,
                                                    color: `rgba(255,255,255,0.3)`,
                                                    fontStyle: `italic`,
                                                    marginBottom: 8
                                                },
                                                children: `None yet`
                                            }) : $.ship.upgrades.map((e)=>{
                                                let t = I.find((t)=>t.id === e), n = e === `escape` && !$.escapeUsed, r = e === `escape` && $.escapeUsed;
                                                return (0, P.jsxs)(`div`, {
                                                    style: {
                                                        fontSize: 13,
                                                        color: r ? `rgba(255,255,255,0.3)` : `#c8a030`,
                                                        marginBottom: 4,
                                                        display: `flex`,
                                                        alignItems: `center`,
                                                        gap: 6
                                                    },
                                                    children: [
                                                        (0, P.jsx)(`img`, {
                                                            src: bt[e],
                                                            style: {
                                                                width: 18,
                                                                height: 18,
                                                                objectFit: `contain`,
                                                                opacity: r ? .45 : 1
                                                            }
                                                        }),
                                                        (0, P.jsx)(`span`, {
                                                            style: {
                                                                flex: 1
                                                            },
                                                            children: t.name
                                                        }),
                                                        n && (0, P.jsx)(`span`, {
                                                            style: {
                                                                fontSize: 9,
                                                                letterSpacing: 1,
                                                                color: `#66ccee`,
                                                                border: `1px solid rgba(100,190,220,0.45)`,
                                                                borderRadius: 4,
                                                                padding: `0 4px`,
                                                                fontFamily: `'Cinzel', serif`
                                                            },
                                                            children: `READY`
                                                        }),
                                                        r && (0, P.jsx)(`span`, {
                                                            style: {
                                                                fontSize: 9,
                                                                letterSpacing: 1,
                                                                color: `rgba(255,255,255,0.3)`,
                                                                fontFamily: `'Cinzel', serif`
                                                            },
                                                            children: `USED`
                                                        })
                                                    ]
                                                }, e);
                                            }),
                                            $.upgradeToken && (0, P.jsxs)(`div`, {
                                                style: {
                                                    fontSize: 12,
                                                    color: `#eedd44`,
                                                    marginBottom: 8,
                                                    display: `flex`,
                                                    alignItems: `center`,
                                                    gap: 5
                                                },
                                                children: [
                                                    (0, P.jsx)(S, {
                                                        name: `star`,
                                                        size: 12
                                                    }),
                                                    ` Free upgrade — claim it at a port`
                                                ]
                                            }),
                                            (0, P.jsx)(`div`, {
                                                style: {
                                                    fontSize: 12,
                                                    color: `rgba(255,255,255,0.5)`,
                                                    marginTop: 10,
                                                    marginBottom: 6
                                                },
                                                children: `COMPONENTS`
                                            }),
                                            [
                                                {
                                                    key: `hull`,
                                                    label: `Hull`,
                                                    img: `/assets/hull-CGmPGbU0.png`,
                                                    color: `#44cc88`
                                                },
                                                {
                                                    key: `weapon`,
                                                    label: `Weapon`,
                                                    img: `/assets/power-CBX9SU5d.png`,
                                                    color: `#ee6644`
                                                },
                                                {
                                                    key: `nav`,
                                                    label: `Nav`,
                                                    img: `/assets/vision-3Q65Za4i.png`,
                                                    color: `#6aaccc`
                                                }
                                            ].map((e)=>{
                                                let t = $.ship.levels[e.key], n = e.key === `hull` ? `Hull ${$.ship.maxHull}` : e.key === `weapon` ? `Power ${$.ship.power}` : `Vision ${$.ship.vision}`;
                                                return (0, P.jsxs)(`div`, {
                                                    style: {
                                                        display: `flex`,
                                                        alignItems: `center`,
                                                        gap: 8,
                                                        marginBottom: 6
                                                    },
                                                    children: [
                                                        (0, P.jsx)(`img`, {
                                                            src: e.img,
                                                            alt: ``,
                                                            style: {
                                                                width: 18,
                                                                height: 18,
                                                                objectFit: `contain`
                                                            }
                                                        }),
                                                        (0, P.jsx)(`span`, {
                                                            style: {
                                                                color: e.color,
                                                                fontSize: 13,
                                                                width: 54
                                                            },
                                                            children: e.label
                                                        }),
                                                        (0, P.jsx)(`div`, {
                                                            style: {
                                                                display: `flex`,
                                                                gap: 3
                                                            },
                                                            children: [
                                                                0,
                                                                1,
                                                                2
                                                            ].map((n)=>(0, P.jsx)(`div`, {
                                                                    style: {
                                                                        width: 14,
                                                                        height: 14,
                                                                        borderRadius: 3,
                                                                        background: n <= t ? e.color : `rgba(255,255,255,0.1)`,
                                                                        border: `1px solid ${n <= t ? e.color + `88` : `rgba(255,255,255,0.05)`}`
                                                                    }
                                                                }, n))
                                                        }),
                                                        (0, P.jsx)(`span`, {
                                                            style: {
                                                                color: e.color,
                                                                fontSize: 12
                                                            },
                                                            children: n
                                                        })
                                                    ]
                                                }, e.key);
                                            })
                                        ]
                                    }),
                                    Q === `upgrades` && (0, P.jsxs)(P.Fragment, {
                                        children: [
                                            (0, P.jsx)(`div`, {
                                                style: {
                                                    fontSize: 13,
                                                    color: `rgba(255,255,255,0.4)`,
                                                    letterSpacing: 2,
                                                    fontFamily: `'Cinzel', serif`,
                                                    marginBottom: 8
                                                },
                                                children: `UPGRADES`
                                            }),
                                            I.map((e)=>{
                                                let t = $.ship.upgrades.includes(e.id), n = Ct[e.build];
                                                return (0, P.jsxs)(`div`, {
                                                    style: {
                                                        marginBottom: 10,
                                                        opacity: t ? 1 : .6
                                                    },
                                                    children: [
                                                        (0, P.jsxs)(`div`, {
                                                            style: {
                                                                display: `flex`,
                                                                alignItems: `center`,
                                                                gap: 6,
                                                                marginBottom: 3
                                                            },
                                                            children: [
                                                                (0, P.jsx)(`img`, {
                                                                    src: bt[e.id],
                                                                    style: {
                                                                        width: 20,
                                                                        height: 20,
                                                                        objectFit: `contain`
                                                                    }
                                                                }),
                                                                (0, P.jsx)(`span`, {
                                                                    style: {
                                                                        fontSize: 13,
                                                                        color: t ? n : `rgba(255,255,255,0.7)`,
                                                                        fontFamily: `'Pirata One', cursive`
                                                                    },
                                                                    children: e.name
                                                                }),
                                                                t && (0, P.jsx)(`span`, {
                                                                    style: {
                                                                        fontSize: 10,
                                                                        color: `#44cc88`,
                                                                        marginLeft: `auto`
                                                                    },
                                                                    children: `✓`
                                                                })
                                                            ]
                                                        }),
                                                        (0, P.jsx)(`div`, {
                                                            style: {
                                                                lineHeight: 1.5
                                                            },
                                                            children: (0, P.jsx)(Tt, {
                                                                pros: e.pros,
                                                                cons: e.cons,
                                                                fontSize: 11,
                                                                opacity: .4
                                                            })
                                                        })
                                                    ]
                                                }, e.id);
                                            })
                                        ]
                                    })
                                ]
                            })
                        }),
                        Q && (0, P.jsx)(`div`, {
                            style: {
                                position: `fixed`,
                                inset: 0,
                                zIndex: 24
                            },
                            onClick: ()=>Bn(null)
                        })
                    ]
                })
            ]
        });
    };
});
export { Ye as n, Qt as t, __tla };
