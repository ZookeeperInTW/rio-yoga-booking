// linen.jsx — Direction A: warm cream + clay, Instrument Serif editorial

const LINEN_LIGHT = {
  bg: '#F4EFE6', surface: '#FFFFFF', surface2: '#EAE3D5',
  fg: '#2A2620', dim: '#857B6B', line: '#D8CFBF',
  accent: '#C26A4A', accentSoft: '#F2DFD5', accentInk: '#7A3A24',
  ok: '#5C7A4A', okSoft: '#E1ECD7',
  serif: 'Instrument Serif, Georgia, serif',
  sans: 'Geist, ui-sans-serif, sans-serif',
};
const LINEN_DARK = {
  bg: '#1A1814', surface: '#231F19', surface2: '#2C2820',
  fg: '#F4EFE6', dim: '#9A8E78', line: '#3A3528',
  accent: '#E08962', accentSoft: '#3A2A22', accentInk: '#F0C2A8',
  ok: '#9CBA88', okSoft: '#2A3220',
  serif: 'Instrument Serif, Georgia, serif',
  sans: 'Geist, ui-sans-serif, sans-serif',
};
const linenTheme = (dark) => dark ? LINEN_DARK : LINEN_LIGHT;

// ─── Mobile: Member Dashboard ─────────────────────────────────
function LinenDashboard({ dark = false }) {
  const t = linenTheme(dark);
  const u = RIO.member;
  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: t.sans, minHeight: '100%', paddingBottom: 110 }}>
      <div style={{ height: 60 }} />

      {/* top bar */}
      <div style={{ padding: '12px 22px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: '50%',
            background: t.accentSoft, color: t.accentInk,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: t.serif, fontSize: 22, fontStyle: 'italic',
          }}>{u.initial}</div>
          <div>
            <div style={{ fontSize: 11, color: t.dim, letterSpacing: 0.4, textTransform: 'uppercase' }}>Good morning</div>
            <div style={{ fontFamily: t.serif, fontSize: 19, marginTop: 1 }}>{u.name.split(' ')[0]}</div>
          </div>
        </div>
        <div style={{
          width: 38, height: 38, borderRadius: '50%', border: `1px solid ${t.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="bell" size={17} color={t.fg} /></div>
      </div>

      {/* hero */}
      <div style={{ padding: '18px 22px 24px' }}>
        <div style={{ fontFamily: t.serif, fontSize: 38, lineHeight: 1.05, letterSpacing: -0.5 }}>
          Three sessions
          <br />
          <span style={{ fontStyle: 'italic', color: t.accent }}>this week.</span>
        </div>
        <div style={{ color: t.dim, fontSize: 13, marginTop: 8, lineHeight: 1.4 }}>
          Your next class is Wednesday at 9:00 with Mai L.
        </div>
      </div>

      {/* package card */}
      <div style={{ margin: '0 22px', padding: 18, borderRadius: 18, background: t.surface, border: `1px solid ${t.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 11, color: t.dim, letterSpacing: 0.4, textTransform: 'uppercase' }}>10-class package</div>
            <div style={{ fontFamily: t.serif, fontSize: 32, marginTop: 4 }}>
              {u.pkgRemaining}<span style={{ color: t.dim, fontSize: 18 }}> /{u.pkgTotal}</span>
            </div>
          </div>
          <div style={{ fontSize: 11, color: t.dim, textAlign: 'right' }}>expires<br /><span style={{ color: t.fg, fontFamily: t.serif, fontSize: 14 }}>Aug 12</span></div>
        </div>
        <div style={{ height: 6, background: t.surface2, borderRadius: 999, marginTop: 12, overflow: 'hidden' }}>
          <div style={{ width: `${(u.pkgRemaining / u.pkgTotal) * 100}%`, height: '100%', background: t.accent }} />
        </div>
      </div>

      {/* upcoming */}
      <div style={{ padding: '28px 22px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontFamily: t.serif, fontSize: 22 }}>Upcoming</div>
        <div style={{ fontSize: 12, color: t.accent }}>View all →</div>
      </div>

      <div style={{ padding: '6px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {u.upcoming.map((b, i) => (
          <div key={i} style={{
            background: t.surface, border: `1px solid ${t.line}`, borderRadius: 18,
            padding: 16, display: 'flex', gap: 14, alignItems: 'stretch',
          }}>
            <div style={{
              width: 64, borderRadius: 12, background: t.surface2,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              padding: '10px 0',
            }}>
              <div style={{ fontSize: 10, color: t.dim, textTransform: 'uppercase', letterSpacing: 0.5 }}>{b.date.split(',')[0]}</div>
              <div style={{ fontFamily: t.serif, fontSize: 26, lineHeight: 1, marginTop: 2 }}>{b.date.split(' ')[2]}</div>
              <div style={{ fontSize: 10, color: t.dim, marginTop: 2 }}>{b.date.split(' ')[1]}</div>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontSize: 11, color: t.accent, letterSpacing: 0.4, textTransform: 'uppercase' }}>{b.service}</div>
              <div style={{ fontFamily: t.serif, fontSize: 19, marginTop: 2 }}>{b.time} · {b.dur}</div>
              <div style={{ fontSize: 12, color: t.dim, marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Icon name="pin" size={12} color={t.dim} />{b.branch}{b.room !== '—' && ` · ${b.room}`} · {b.teacher}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* tab bar */}
      <LinenTabBar t={t} active="home" />
    </div>
  );
}

function LinenTabBar({ t, active }) {
  const items = [
    { id: 'home', name: 'Home', icon: 'home' },
    { id: 'book', name: 'Book', icon: 'plus' },
    { id: 'cal', name: 'Schedule', icon: 'calendar' },
    { id: 'me', name: 'Profile', icon: 'user' },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, paddingBottom: 38, paddingTop: 12,
      background: `linear-gradient(to top, ${t.bg} 60%, ${t.bg}00)`,
      display: 'flex', justifyContent: 'space-around',
    }}>
      {items.map(it => {
        const isBook = it.id === 'book';
        const isActive = it.id === active;
        if (isBook) return (
          <div key={it.id} style={{
            width: 56, height: 56, borderRadius: '50%', background: t.accent, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(194,106,74,0.35)', marginTop: -16,
          }}><Icon name="plus" size={22} color="#fff" /></div>
        );
        return (
          <div key={it.id} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            color: isActive ? t.fg : t.dim,
          }}>
            <Icon name={it.icon} size={20} color={isActive ? t.fg : t.dim} />
            <span style={{ fontSize: 10, letterSpacing: 0.4, textTransform: 'uppercase' }}>{it.name}</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Mobile: Booking Wizard Step 4 (Time) ─────────────────────
function LinenBookTime({ dark = false }) {
  const t = linenTheme(dark);
  const [sel, setSel] = React.useState('10:00');
  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: t.sans, minHeight: '100%', paddingBottom: 110 }}>
      <div style={{ height: 60 }} />

      {/* header */}
      <div style={{ padding: '14px 22px 4px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 38, height: 38, borderRadius: '50%', border: `1px solid ${t.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="back" size={18} color={t.fg} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: t.dim, letterSpacing: 0.4, textTransform: 'uppercase' }}>Step 4 of 4</div>
          <div style={{ fontFamily: t.serif, fontSize: 17, marginTop: 1 }}>Choose a time</div>
        </div>
      </div>

      {/* step indicator */}
      <div style={{ padding: '12px 22px 0', display: 'flex', gap: 6 }}>
        {[1,2,3,4].map(i => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 999, background: i <= 4 ? t.accent : t.surface2 }} />
        ))}
      </div>

      {/* selection summary */}
      <div style={{ margin: '20px 22px', padding: 14, borderRadius: 14, border: `1px solid ${t.line}`, background: t.surface }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: t.serif, fontSize: 19 }}>Private Pilates</div>
            <div style={{ fontSize: 12, color: t.dim, marginTop: 2 }}>Sukhumvit · Mai L. · 60 min</div>
          </div>
          <div style={{ fontSize: 12, color: t.accent, fontWeight: 500 }}>Edit</div>
        </div>
      </div>

      {/* week strip */}
      <div style={{ padding: '4px 22px 0' }}>
        <div style={{ fontFamily: t.serif, fontSize: 17, marginBottom: 12 }}>May 2026</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {WEEK_STRIP.map((d, i) => (
            <div key={i} style={{
              flex: 1, paddingBottom: 12, paddingTop: 10,
              borderRadius: 14,
              background: d.sel ? t.fg : 'transparent',
              color: d.sel ? t.bg : t.fg,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              border: d.sel ? 'none' : `1px solid ${t.line}`,
            }}>
              <div style={{ fontSize: 10, opacity: 0.7, letterSpacing: 0.4, textTransform: 'uppercase' }}>{d.dow}</div>
              <div style={{ fontFamily: t.serif, fontSize: 22, lineHeight: 1 }}>{d.d}</div>
              <div style={{ fontSize: 9, opacity: 0.6 }}>{d.avail} slots</div>
            </div>
          ))}
        </div>
      </div>

      {/* slot grid */}
      <div style={{ padding: '24px 22px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
          <div style={{ fontFamily: t.serif, fontSize: 17 }}>Monday · May 26</div>
          <div style={{ fontSize: 11, color: t.dim }}>All times shown in ICT</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {RIO_SLOTS.map((s) => {
            const isSel = s.t === sel;
            return (
              <div key={s.t} onClick={() => s.avail && setSel(s.t)} style={{
                padding: '14px 0', borderRadius: 12, textAlign: 'center',
                background: isSel ? t.accent : t.surface,
                color: isSel ? '#fff' : (s.avail ? t.fg : t.dim),
                border: isSel ? 'none' : `1px solid ${t.line}`,
                fontFamily: t.serif, fontSize: 18, position: 'relative',
                textDecoration: s.avail ? 'none' : 'line-through',
                opacity: s.avail ? 1 : 0.4,
                cursor: s.avail ? 'pointer' : 'not-allowed',
              }}>{s.t}</div>
            );
          })}
        </div>
      </div>

      {/* cta */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px 22px 38px',
        background: `linear-gradient(to top, ${t.bg} 50%, ${t.bg}00)`,
      }}>
        <div style={{
          padding: '18px 22px', borderRadius: 16, background: t.fg, color: t.bg,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <div style={{ fontSize: 11, opacity: 0.6, letterSpacing: 0.4, textTransform: 'uppercase' }}>Confirm</div>
            <div style={{ fontFamily: t.serif, fontSize: 19, marginTop: 1 }}>Mon · {sel}</div>
          </div>
          <Icon name="arrow" size={22} color={t.bg} />
        </div>
      </div>
    </div>
  );
}

// ─── Desktop: Admin Master Calendar ───────────────────────────
function LinenAdmin({ dark = false }) {
  const t = linenTheme(dark);
  return (
    <div style={{ display: 'flex', background: t.bg, color: t.fg, fontFamily: t.sans, height: '100%' }}>
      {/* sidebar */}
      <div style={{ width: 200, borderRight: `1px solid ${t.line}`, padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 8px 18px' }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: t.accent }} />
          <div style={{ fontFamily: t.serif, fontSize: 20, letterSpacing: -0.3 }}>RIO</div>
          <div style={{ fontSize: 10, color: t.dim, marginLeft: 'auto', letterSpacing: 0.5 }}>ADMIN</div>
        </div>
        {[
          { n: 'Calendar', i: 'calendar', a: true },
          { n: 'Bookings', i: 'book' },
          { n: 'Teachers', i: 'user2' },
          { n: 'Branches', i: 'home2' },
          { n: 'Members', i: 'user' },
          { n: 'Reports', i: 'grid' },
          { n: 'Settings', i: 'settings' },
        ].map(it => (
          <div key={it.n} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '9px 10px', borderRadius: 8,
            background: it.a ? t.surface2 : 'transparent',
            color: it.a ? t.fg : t.dim, fontSize: 13,
          }}>
            <Icon name={it.i} size={16} color={it.a ? t.accent : t.dim} />{it.n}
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ padding: 10, borderRadius: 10, background: t.surface2, fontSize: 12 }}>
          <div style={{ fontFamily: t.serif, fontSize: 14 }}>Owner</div>
          <div style={{ color: t.dim, marginTop: 2 }}>Anya R.</div>
        </div>
      </div>

      {/* main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* topbar */}
        <div style={{
          padding: '18px 28px', borderBottom: `1px solid ${t.line}`,
          display: 'flex', alignItems: 'center', gap: 16,
        }}>
          <div>
            <div style={{ fontFamily: t.serif, fontSize: 26, letterSpacing: -0.4 }}>Master Calendar</div>
            <div style={{ fontSize: 12, color: t.dim, marginTop: 2 }}>Monday, 26 May 2026 — Day view</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 24, padding: '6px 10px', border: `1px solid ${t.line}`, borderRadius: 999 }}>
            <Icon name="back" size={14} color={t.dim} />
            <span style={{ fontSize: 12 }}>Today</span>
            <Icon name="chev" size={14} color={t.dim} />
          </div>
          <div style={{ display: 'flex', border: `1px solid ${t.line}`, borderRadius: 8, overflow: 'hidden', fontSize: 12 }}>
            {['Day', 'Week', 'Month'].map((v, i) => (
              <div key={v} style={{ padding: '6px 14px', background: i === 0 ? t.fg : 'transparent', color: i === 0 ? t.bg : t.dim }}>{v}</div>
            ))}
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
            <FilterPill t={t} label="All branches" value="Sukhumvit" />
            <FilterPill t={t} label="All teachers" value="Any teacher" />
            <div style={{
              padding: '8px 14px', borderRadius: 8, background: t.accent, color: '#fff',
              fontSize: 13, display: 'flex', alignItems: 'center', gap: 6,
            }}><Icon name="plus" size={14} color="#fff" />New booking</div>
          </div>
        </div>

        {/* grid */}
        <div style={{ flex: 1, padding: 28, minHeight: 0, overflow: 'hidden' }}>
          <AdminGrid t={t} />
        </div>
      </div>
    </div>
  );
}

function FilterPill({ t, label, value }) {
  return (
    <div style={{
      padding: '8px 12px', border: `1px solid ${t.line}`, borderRadius: 8,
      display: 'flex', alignItems: 'center', gap: 8, fontSize: 12,
    }}>
      <span style={{ color: t.dim }}>{label}:</span>
      <span style={{ fontWeight: 500 }}>{value}</span>
      <Icon name="chevd" size={12} color={t.dim} />
    </div>
  );
}

function AdminGrid({ t }) {
  const cellH = 50;
  const colorFor = (kind) => {
    if (kind === 'private') return { bg: t.accentSoft, ink: t.accentInk, bar: t.accent };
    if (kind === 'group')   return { bg: t.okSoft, ink: '#3D5A30', bar: t.ok };
    if (kind === 'massage') return { bg: '#E4DDEE', ink: '#3F2E5C', bar: '#7C5FBA' };
    if (kind === 'hold')    return { bg: t.surface2, ink: t.dim, bar: t.line };
    return { bg: t.surface, ink: t.fg, bar: t.line };
  };
  return (
    <div style={{
      border: `1px solid ${t.line}`, borderRadius: 14, background: t.surface,
      height: '100%', display: 'grid', gridTemplateColumns: '64px 1fr 1fr 1fr', overflow: 'hidden',
    }}>
      {/* header row */}
      <div style={{ borderBottom: `1px solid ${t.line}` }} />
      {ADMIN_COLS.map((c, i) => (
        <div key={i} style={{
          borderBottom: `1px solid ${t.line}`, borderLeft: `1px solid ${t.line}`,
          padding: '14px 16px',
        }}>
          <div style={{ fontFamily: t.serif, fontSize: 17 }}>{c.studio}</div>
          <div style={{ fontSize: 11, color: t.dim, marginTop: 2, textTransform: 'uppercase', letterSpacing: 0.5 }}>{c.subtitle}</div>
        </div>
      ))}

      {/* time rows */}
      {ADMIN_TIMES.map((time, rowIdx) => (
        <React.Fragment key={time}>
          <div style={{
            borderTop: rowIdx === 0 ? 'none' : `1px solid ${t.line}`,
            padding: '4px 10px', display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end',
            fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: t.dim,
          }}>{time}</div>
          {ADMIN_COLS.map((_, colIdx) => {
            const booking = ADMIN_BOOKINGS.find(b => b.col === colIdx && b.startIdx === rowIdx);
            return (
              <div key={colIdx} style={{
                borderTop: rowIdx === 0 ? 'none' : `1px solid ${t.line}`,
                borderLeft: `1px solid ${t.line}`,
                height: cellH, padding: 4, position: 'relative',
              }}>
                {booking && (() => {
                  const c = colorFor(booking.kind);
                  return (
                    <div style={{
                      position: 'absolute', top: 4, left: 4, right: 4,
                      height: cellH * booking.span - 8, background: c.bg, color: c.ink,
                      borderRadius: 8, borderLeft: `3px solid ${c.bar}`,
                      padding: '6px 8px', fontSize: 11, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                    }}>
                      <div>
                        <div style={{ fontWeight: 500 }}>{booking.client}</div>
                        <div style={{ opacity: 0.7, marginTop: 1 }}>{booking.label}</div>
                      </div>
                      <div style={{ opacity: 0.6, fontSize: 10 }}>{booking.teacher}</div>
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
}

Object.assign(window, { LinenDashboard, LinenBookTime, LinenAdmin, linenTheme });
