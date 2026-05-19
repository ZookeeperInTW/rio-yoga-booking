// linen-extra.jsx — Linen direction additional screens

// ─── Mobile: Login ────────────────────────────────────────────
function LinenLogin({ dark = false }) {
  const t = linenTheme(dark);
  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: t.sans, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 60 }} />
      {/* logo */}
      <div style={{ padding: '32px 26px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: t.accent }} />
        <div style={{ fontFamily: t.serif, fontSize: 26, letterSpacing: -0.4 }}>RIO Yoga</div>
      </div>

      {/* hero */}
      <div style={{ padding: '64px 26px 32px', flex: 1 }}>
        <div style={{ fontFamily: t.serif, fontSize: 42, lineHeight: 1.0, letterSpacing: -0.8 }}>
          Welcome
          <br />
          <span style={{ fontStyle: 'italic', color: t.accent }}>back.</span>
        </div>
        <div style={{ color: t.dim, fontSize: 13, marginTop: 14, lineHeight: 1.5 }}>
          Sign in to book your next session, manage your package, or check your schedule.
        </div>

        {/* phone field */}
        <div style={{ marginTop: 36 }}>
          <div style={{ fontSize: 11, color: t.dim, textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 8 }}>Phone number</div>
          <div style={{
            display: 'flex', alignItems: 'center', borderBottom: `1px solid ${t.fg}`,
            padding: '4px 0', gap: 10,
          }}>
            <div style={{ fontFamily: t.serif, fontSize: 20 }}>+66</div>
            <div style={{ width: 1, height: 18, background: t.line }} />
            <div style={{ fontFamily: t.serif, fontSize: 20, color: t.dim }}>81 234 5678</div>
          </div>
        </div>
        <div style={{ marginTop: 28 }}>
          <div style={{ fontSize: 11, color: t.dim, textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 8 }}>Password</div>
          <div style={{ borderBottom: `1px solid ${t.line}`, padding: '6px 0', fontFamily: t.serif, fontSize: 20, color: t.dim, letterSpacing: 4 }}>••••••••</div>
        </div>

        <div style={{ marginTop: 28, padding: '16px 22px', borderRadius: 14, background: t.fg, color: t.bg, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: t.serif, fontSize: 17 }}>Continue</span>
          <Icon name="arrow" size={20} color={t.bg} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '28px 0 18px' }}>
          <div style={{ flex: 1, height: 1, background: t.line }} />
          <div style={{ fontSize: 11, color: t.dim, letterSpacing: 0.5, textTransform: 'uppercase' }}>or</div>
          <div style={{ flex: 1, height: 1, background: t.line }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { l: 'Continue with LINE', c: '#06C755' },
            { l: 'Continue with Google', c: t.fg },
          ].map((b) => (
            <div key={b.l} style={{
              padding: '14px 18px', borderRadius: 14, border: `1px solid ${t.line}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 14,
            }}>
              <div style={{ width: 18, height: 18, borderRadius: 4, background: b.c }} />{b.l}
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 26px 44px', textAlign: 'center', fontSize: 13, color: t.dim }}>
        New here? <span style={{ color: t.accent, fontFamily: t.serif, fontStyle: 'italic', fontSize: 15 }}>Create account →</span>
      </div>
    </div>
  );
}

// ─── Mobile: Wizard Step 1 — Service ──────────────────────────
function LinenBookService({ dark = false }) {
  const t = linenTheme(dark);
  const [sel, setSel] = React.useState('private');
  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: t.sans, minHeight: '100%', paddingBottom: 130 }}>
      <div style={{ height: 60 }} />
      <LinenStepHeader t={t} step={1} title="What kind of session?" />

      <div style={{ padding: '20px 22px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {RIO.services.map(s => {
          const isSel = sel === s.id;
          return (
            <div key={s.id} onClick={() => setSel(s.id)} style={{
              padding: 18, borderRadius: 18,
              background: isSel ? t.fg : t.surface,
              color: isSel ? t.bg : t.fg,
              border: isSel ? 'none' : `1px solid ${t.line}`,
              display: 'flex', gap: 14, alignItems: 'center', cursor: 'pointer',
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 14,
                background: isSel ? 'rgba(255,255,255,0.12)' : t.accentSoft,
                color: isSel ? '#fff' : t.accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name={s.id === 'massage' ? 'massage' : 'yoga'} size={26} color="currentColor" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: t.serif, fontSize: 21, letterSpacing: -0.3 }}>{s.name}</div>
                <div style={{ fontSize: 12, opacity: 0.7, marginTop: 3 }}>{s.dur} min · {s.desc}</div>
              </div>
              <div style={{
                width: 24, height: 24, borderRadius: '50%',
                border: `1.5px solid ${isSel ? '#fff' : t.line}`,
                background: isSel ? t.accent : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {isSel && <Icon name="check" size={14} color="#fff" />}
              </div>
            </div>
          );
        })}
      </div>

      <LinenStepCTA t={t} label="Continue · Location" />
    </div>
  );
}

// ─── Mobile: Wizard Step 2 — Location ─────────────────────────
function LinenBookLocation({ dark = false }) {
  const t = linenTheme(dark);
  const [mode, setMode] = React.useState('branch');
  const [branch, setBranch] = React.useState('sukhumvit');
  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: t.sans, minHeight: '100%', paddingBottom: 130 }}>
      <div style={{ height: 60 }} />
      <LinenStepHeader t={t} step={2} title="Where will it be?" />

      {/* tabs */}
      <div style={{ padding: '18px 22px 0' }}>
        <div style={{ display: 'flex', background: t.surface2, borderRadius: 12, padding: 4 }}>
          {[{ id: 'branch', l: 'At a branch' }, { id: 'home', l: 'In-home' }].map(o => (
            <div key={o.id} onClick={() => setMode(o.id)} style={{
              flex: 1, padding: '10px 0', textAlign: 'center', borderRadius: 9,
              background: mode === o.id ? t.bg : 'transparent',
              color: mode === o.id ? t.fg : t.dim,
              fontFamily: t.serif, fontSize: 15,
              boxShadow: mode === o.id ? `0 1px 2px rgba(0,0,0,0.06)` : 'none',
            }}>{o.l}</div>
          ))}
        </div>
      </div>

      {mode === 'branch' ? (
        <div style={{ padding: '20px 22px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {RIO.branches.map(b => {
            const isSel = branch === b.id;
            return (
              <div key={b.id} onClick={() => setBranch(b.id)} style={{
                borderRadius: 16, overflow: 'hidden', cursor: 'pointer',
                border: isSel ? `1.5px solid ${t.accent}` : `1px solid ${t.line}`,
                background: t.surface,
              }}>
                <StripePlaceholder label="MAP THUMBNAIL" color={t.dim} bg={t.surface} radius={0} style={{ height: 80 }} />
                <div style={{ padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontFamily: t.serif, fontSize: 19 }}>{b.name}</div>
                    <div style={{ fontSize: 12, color: t.dim, marginTop: 2 }}>{b.addr}</div>
                  </div>
                  {isSel && <Icon name="check" size={22} color={t.accent} />}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ padding: '20px 22px 0' }}>
          <div style={{ padding: 18, borderRadius: 16, background: t.surface, border: `1px solid ${t.line}` }}>
            <div style={{ fontFamily: t.serif, fontSize: 17 }}>Service address</div>
            <div style={{ fontSize: 12, color: t.dim, marginTop: 4 }}>We&rsquo;ll add a 30-minute travel buffer before and after your session.</div>
            <div style={{ marginTop: 14, padding: '12px 14px', borderRadius: 12, background: t.bg, border: `1px solid ${t.line}` }}>
              <div style={{ fontSize: 10, color: t.dim, letterSpacing: 0.4, textTransform: 'uppercase' }}>Street address</div>
              <div style={{ fontFamily: t.serif, fontSize: 18, marginTop: 4 }}>114/2 Soi Sukhumvit 31</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }}>
              <div style={{ padding: '12px 14px', borderRadius: 12, background: t.bg, border: `1px solid ${t.line}` }}>
                <div style={{ fontSize: 10, color: t.dim, letterSpacing: 0.4, textTransform: 'uppercase' }}>Floor / unit</div>
                <div style={{ fontFamily: t.serif, fontSize: 16, marginTop: 4 }}>12A</div>
              </div>
              <div style={{ padding: '12px 14px', borderRadius: 12, background: t.bg, border: `1px solid ${t.line}` }}>
                <div style={{ fontSize: 10, color: t.dim, letterSpacing: 0.4, textTransform: 'uppercase' }}>Postcode</div>
                <div style={{ fontFamily: t.serif, fontSize: 16, marginTop: 4 }}>10110</div>
              </div>
            </div>
            <div style={{ marginTop: 12, padding: '12px 14px', borderRadius: 12, background: t.bg, border: `1px solid ${t.line}` }}>
              <div style={{ fontSize: 10, color: t.dim, letterSpacing: 0.4, textTransform: 'uppercase' }}>Notes for the teacher</div>
              <div style={{ fontSize: 13, marginTop: 4, color: t.dim, fontStyle: 'italic' }}>Building has a service elevator on the back…</div>
            </div>
          </div>
        </div>
      )}

      <LinenStepCTA t={t} label="Continue · Teacher" />
    </div>
  );
}

// ─── Mobile: Wizard Step 3 — Teacher ──────────────────────────
function LinenBookTeacher({ dark = false }) {
  const t = linenTheme(dark);
  const [sel, setSel] = React.useState('t1');
  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: t.sans, minHeight: '100%', paddingBottom: 130 }}>
      <div style={{ height: 60 }} />
      <LinenStepHeader t={t} step={3} title="Choose a teacher" />

      <div style={{ padding: '18px 22px 0' }}>
        <div onClick={() => setSel('any')} style={{
          padding: 16, borderRadius: 16,
          background: sel === 'any' ? t.fg : t.accentSoft,
          color: sel === 'any' ? t.bg : t.accentInk,
          display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer',
        }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: sel === 'any' ? 'rgba(255,255,255,0.18)' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="sparkle" size={22} color={sel === 'any' ? '#fff' : t.accent} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: t.serif, fontSize: 18 }}>Any available teacher</div>
            <div style={{ fontSize: 12, opacity: 0.75, marginTop: 2 }}>We&rsquo;ll match you with the best fit</div>
          </div>
        </div>
      </div>

      <div style={{ padding: '22px 22px 0', fontSize: 11, color: t.dim, letterSpacing: 0.4, textTransform: 'uppercase' }}>
        Or pick someone you love
      </div>
      <div style={{ padding: '10px 22px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {RIO.teachers.slice(0, 4).map(tea => {
          const isSel = sel === tea.id;
          return (
            <div key={tea.id} onClick={() => setSel(tea.id)} style={{
              padding: 14, borderRadius: 16,
              background: t.surface,
              border: isSel ? `1.5px solid ${t.accent}` : `1px solid ${t.line}`,
              display: 'flex', gap: 14, alignItems: 'center', cursor: 'pointer',
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%', background: t.surface2,
                fontFamily: t.serif, fontSize: 19, fontStyle: 'italic', color: t.accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{tea.name[0]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: t.serif, fontSize: 17 }}>{tea.name}</div>
                <div style={{ fontSize: 11, color: t.dim, marginTop: 3 }}>
                  {tea.spec.join(' · ')} · {tea.yrs} yrs
                </div>
              </div>
              {isSel && <Icon name="check" size={20} color={t.accent} />}
            </div>
          );
        })}
      </div>

      <LinenStepCTA t={t} label="Continue · Time" />
    </div>
  );
}

// ─── Mobile: Confirmation ─────────────────────────────────────
function LinenConfirm({ dark = false }) {
  const t = linenTheme(dark);
  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: t.sans, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 60 }} />
      <div style={{ padding: '14px 22px', display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ fontSize: 13, color: t.dim }}>Done</div>
      </div>

      <div style={{ flex: 1, padding: '30px 26px', display: 'flex', flexDirection: 'column' }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%', background: t.accentSoft,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="check" size={42} color={t.accent} /></div>

        <div style={{ fontFamily: t.serif, fontSize: 42, lineHeight: 1.0, letterSpacing: -0.8, marginTop: 26 }}>
          You&rsquo;re
          <br />
          <span style={{ fontStyle: 'italic', color: t.accent }}>booked.</span>
        </div>
        <div style={{ color: t.dim, fontSize: 13, marginTop: 12, lineHeight: 1.5 }}>
          We&rsquo;ve sent a confirmation by SMS and email. Cancel up to 24h before for a full credit refund.
        </div>

        <div style={{ marginTop: 32, padding: 20, borderRadius: 18, background: t.surface, border: `1px solid ${t.line}` }}>
          <div style={{ fontSize: 11, color: t.accent, letterSpacing: 0.5, textTransform: 'uppercase' }}>Private Pilates</div>
          <div style={{ fontFamily: t.serif, fontSize: 28, marginTop: 4, letterSpacing: -0.4 }}>Mon · May 26</div>
          <div style={{ fontFamily: t.serif, fontSize: 22, color: t.dim }}>10:00 · 60 min</div>

          <div style={{ height: 1, background: t.line, margin: '18px 0' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
            <Row t={t} label="Teacher" value="Mai L." />
            <Row t={t} label="Location" value="Sukhumvit · Studio 2" />
            <Row t={t} label="Booking ID" value="RIO-0826-Y2A" mono />
          </div>
        </div>

        <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div style={{ padding: '14px 0', borderRadius: 14, background: t.surface, border: `1px solid ${t.line}`, textAlign: 'center', fontSize: 13 }}>Add to calendar</div>
          <div style={{ padding: '14px 0', borderRadius: 14, background: t.surface, border: `1px solid ${t.line}`, textAlign: 'center', fontSize: 13 }}>Share</div>
        </div>

        <div style={{ flex: 1 }} />
        <div style={{ padding: '16px 22px', borderRadius: 14, background: t.fg, color: t.bg, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 42 }}>
          <span style={{ fontFamily: t.serif, fontSize: 17 }}>Back to home</span>
          <Icon name="arrow" size={20} color={t.bg} />
        </div>
      </div>
    </div>
  );
}

function Row({ t, label, value, mono }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span style={{ color: t.dim }}>{label}</span>
      <span style={{ fontFamily: mono ? 'JetBrains Mono, monospace' : 'inherit' }}>{value}</span>
    </div>
  );
}

function LinenStepHeader({ t, step, title }) {
  return (
    <>
      <div style={{ padding: '14px 22px 4px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 38, height: 38, borderRadius: '50%', border: `1px solid ${t.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="back" size={18} color={t.fg} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: t.dim, letterSpacing: 0.4, textTransform: 'uppercase' }}>Step {step} of 4</div>
          <div style={{ fontFamily: t.serif, fontSize: 22, marginTop: 1, letterSpacing: -0.3 }}>{title}</div>
        </div>
      </div>
      <div style={{ padding: '14px 22px 0', display: 'flex', gap: 6 }}>
        {[1,2,3,4].map(i => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 999, background: i <= step ? t.accent : t.surface2 }} />
        ))}
      </div>
    </>
  );
}

function LinenStepCTA({ t, label }) {
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px 22px 38px',
      background: `linear-gradient(to top, ${t.bg} 50%, ${t.bg}00)`,
    }}>
      <div style={{
        padding: '18px 22px', borderRadius: 16, background: t.fg, color: t.bg,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontFamily: t.serif, fontSize: 17 }}>{label}</span>
        <Icon name="arrow" size={22} color={t.bg} />
      </div>
    </div>
  );
}

// ─── Desktop: Teacher Availability Editor ─────────────────────
function LinenAdminTeachers({ dark = false }) {
  const t = linenTheme(dark);
  const [sel, setSel] = React.useState('t1');
  return (
    <div style={{ display: 'flex', background: t.bg, color: t.fg, fontFamily: t.sans, height: '100%' }}>
      <LinenAdminSidebar t={t} active="Teachers" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ padding: '18px 28px', borderBottom: `1px solid ${t.line}`, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: t.serif, fontSize: 26, letterSpacing: -0.4 }}>Teachers</div>
            <div style={{ fontSize: 12, color: t.dim, marginTop: 2 }}>10 teachers · 3 specialties</div>
          </div>
          <div style={{
            padding: '8px 14px', borderRadius: 8, background: t.accent, color: '#fff',
            fontSize: 13, display: 'flex', alignItems: 'center', gap: 6,
          }}><Icon name="plus" size={14} color="#fff" />Add teacher</div>
        </div>

        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          {/* teacher list */}
          <div style={{ width: 280, borderRight: `1px solid ${t.line}`, overflowY: 'auto' }}>
            {[...RIO.teachers, { id: 't6', name: 'Sira W.', spec: ['Group Pilates'], yrs: 2 }, { id: 't7', name: 'Eve M.', spec: ['Private Pilates'], yrs: 7 }].map(tea => (
              <div key={tea.id} onClick={() => setSel(tea.id)} style={{
                padding: '14px 20px', display: 'flex', gap: 12, alignItems: 'center', cursor: 'pointer',
                background: sel === tea.id ? t.surface : 'transparent',
                borderLeft: `3px solid ${sel === tea.id ? t.accent : 'transparent'}`,
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: '50%', background: t.surface2,
                  fontFamily: t.serif, fontSize: 16, fontStyle: 'italic', color: t.accent,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{tea.name[0]}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: t.serif, fontSize: 16 }}>{tea.name}</div>
                  <div style={{ fontSize: 11, color: t.dim, marginTop: 1 }}>{tea.spec.join(' · ')}</div>
                </div>
              </div>
            ))}
          </div>

          {/* detail: availability calendar */}
          <div style={{ flex: 1, padding: 24, overflow: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 64, height: 64, borderRadius: '50%', background: t.accentSoft,
                fontFamily: t.serif, fontSize: 28, fontStyle: 'italic', color: t.accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>M</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: t.serif, fontSize: 28, letterSpacing: -0.4 }}>Mai L.</div>
                <div style={{ fontSize: 12, color: t.dim, marginTop: 2 }}>Private Pilates · 8 years · joined Mar 2023</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <div style={{ padding: '8px 14px', borderRadius: 8, border: `1px solid ${t.line}`, fontSize: 12 }}>Edit profile</div>
                <div style={{ padding: '8px 14px', borderRadius: 8, background: t.surface, border: `1px solid ${t.line}`, fontSize: 12 }}>Send message</div>
              </div>
            </div>

            <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              {[
                { l: 'Sessions this month', v: '47' },
                { l: 'Hours scheduled', v: '38.5' },
                { l: 'Avg rating', v: '4.92' },
              ].map(s => (
                <div key={s.l} style={{ padding: 16, borderRadius: 14, background: t.surface, border: `1px solid ${t.line}` }}>
                  <div style={{ fontSize: 11, color: t.dim, textTransform: 'uppercase', letterSpacing: 0.4 }}>{s.l}</div>
                  <div style={{ fontFamily: t.serif, fontSize: 32, marginTop: 4 }}>{s.v}</div>
                </div>
              ))}
            </div>

            {/* weekly availability */}
            <div style={{ marginTop: 28, padding: 22, borderRadius: 16, background: t.surface, border: `1px solid ${t.line}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div>
                  <div style={{ fontFamily: t.serif, fontSize: 20 }}>Weekly availability</div>
                  <div style={{ fontSize: 12, color: t.dim, marginTop: 2 }}>Default pattern · effective from May 1, 2026</div>
                </div>
                <div style={{ fontSize: 12, color: t.accent }}>+ Add exception</div>
              </div>
              <AvailabilityGrid t={t} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AvailabilityGrid({ t }) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = ['07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'];
  const blocks = [
    [0, 2, 10], [1, 2, 10], [2, 2, 10], [3, 9, 13], [4, 9, 13], [5, 2, 6],
  ];
  return (
    <div style={{ marginTop: 18 }}>
      <div style={{ display: 'flex', gap: 0, marginBottom: 6, paddingLeft: 56 }}>
        {hours.map(h => (
          <div key={h} style={{ flex: 1, fontSize: 10, color: t.dim, fontFamily: 'JetBrains Mono, monospace' }}>{h}</div>
        ))}
      </div>
      {days.map((d, di) => (
        <div key={d} style={{ display: 'flex', alignItems: 'center', height: 32, marginBottom: 4 }}>
          <div style={{ width: 56, fontSize: 14, color: t.dim, fontFamily: t.serif }}>{d}</div>
          <div style={{ flex: 1, position: 'relative', height: 28, background: t.surface2, borderRadius: 8 }}>
            {blocks.filter(b => b[0] === di).map((b, i) => (
              <div key={i} style={{
                position: 'absolute', top: 2, bottom: 2,
                left: `${(b[1] / hours.length) * 100}%`,
                width: `${((b[2] - b[1]) / hours.length) * 100}%`,
                background: t.accentSoft, borderLeft: `3px solid ${t.accent}`,
                borderRadius: 6, display: 'flex', alignItems: 'center', padding: '0 8px',
                fontSize: 11, color: t.accentInk,
              }}>{hours[b[1]]}:00 – {hours[b[2]]}:00</div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function LinenAdminSidebar({ t, active }) {
  return (
    <div style={{ width: 200, borderRight: `1px solid ${t.line}`, padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 8px 18px' }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: t.accent }} />
        <div style={{ fontFamily: t.serif, fontSize: 20, letterSpacing: -0.3 }}>RIO</div>
        <div style={{ fontSize: 10, color: t.dim, marginLeft: 'auto', letterSpacing: 0.5 }}>ADMIN</div>
      </div>
      {[
        { n: 'Calendar', i: 'calendar' },
        { n: 'Bookings', i: 'book' },
        { n: 'Teachers', i: 'user2' },
        { n: 'Branches', i: 'home2' },
        { n: 'Members', i: 'user' },
        { n: 'Reports', i: 'grid' },
        { n: 'Settings', i: 'settings' },
      ].map(it => {
        const a = it.n === active;
        return (
          <div key={it.n} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '9px 10px', borderRadius: 8,
            background: a ? t.surface2 : 'transparent',
            color: a ? t.fg : t.dim, fontSize: 13,
          }}>
            <Icon name={it.i} size={16} color={a ? t.accent : t.dim} />{it.n}
          </div>
        );
      })}
    </div>
  );
}

// ─── Desktop: Branch & Studio Setup ───────────────────────────
function LinenAdminBranches({ dark = false }) {
  const t = linenTheme(dark);
  const [sel, setSel] = React.useState('sukhumvit');
  return (
    <div style={{ display: 'flex', background: t.bg, color: t.fg, fontFamily: t.sans, height: '100%' }}>
      <LinenAdminSidebar t={t} active="Branches" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ padding: '18px 28px', borderBottom: `1px solid ${t.line}`, display: 'flex', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: t.serif, fontSize: 26, letterSpacing: -0.4 }}>Branches & Studios</div>
            <div style={{ fontSize: 12, color: t.dim, marginTop: 2 }}>3 branches · 9 studios</div>
          </div>
          <div style={{
            padding: '8px 14px', borderRadius: 8, background: t.accent, color: '#fff',
            fontSize: 13, display: 'flex', alignItems: 'center', gap: 6,
          }}><Icon name="plus" size={14} color="#fff" />Add branch</div>
        </div>

        {/* branch tabs */}
        <div style={{ padding: '20px 28px 0', display: 'flex', gap: 14 }}>
          {RIO.branches.map(b => {
            const a = sel === b.id;
            return (
              <div key={b.id} onClick={() => setSel(b.id)} style={{
                flex: 1, padding: 20, borderRadius: 14, cursor: 'pointer',
                background: a ? t.fg : t.surface,
                color: a ? t.bg : t.fg,
                border: a ? 'none' : `1px solid ${t.line}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 10, background: a ? 'rgba(255,255,255,0.12)' : t.accentSoft, color: a ? '#fff' : t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name="home2" size={16} color="currentColor" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: t.serif, fontSize: 18 }}>{b.name}</div>
                    <div style={{ fontSize: 11, opacity: 0.7, marginTop: 1 }}>3 studios · 6 teachers</div>
                  </div>
                </div>
                <div style={{ fontSize: 12, opacity: 0.75, marginTop: 12 }}>{b.addr}</div>
              </div>
            );
          })}
        </div>

        {/* studios */}
        <div style={{ padding: '28px 28px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div style={{ fontFamily: t.serif, fontSize: 20 }}>Studios at Sukhumvit</div>
          <div style={{ fontSize: 12, color: t.accent }}>+ Add studio</div>
        </div>

        <div style={{ padding: '14px 28px 28px', flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { name: 'Studio 1', kind: 'Group · Reformer', cap: 6, hours: '07:00 – 21:00', allow: ['Group Pilates'] },
            { name: 'Studio 2', kind: 'Private · Reformer', cap: 1, hours: '07:00 – 21:00', allow: ['Private Pilates'] },
            { name: 'Studio 3', kind: 'Massage Room', cap: 1, hours: '09:00 – 20:00', allow: ['Sports Massage'] },
          ].map((s, i) => (
            <div key={i} style={{
              padding: 18, borderRadius: 14, background: t.surface, border: `1px solid ${t.line}`,
              display: 'flex', alignItems: 'center', gap: 18,
            }}>
              <div style={{ width: 56, height: 56, borderRadius: 12, background: t.surface2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={s.kind.includes('Massage') ? 'massage' : 'yoga'} size={24} color={t.fg} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <div style={{ fontFamily: t.serif, fontSize: 20 }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: t.dim }}>{s.kind}</div>
                </div>
                <div style={{ display: 'flex', gap: 14, fontSize: 12, color: t.dim, marginTop: 4 }}>
                  <span><b style={{ color: t.fg, fontWeight: 500 }}>{s.cap}</b> capacity</span>
                  <span>Hours · <b style={{ color: t.fg, fontWeight: 500 }}>{s.hours}</b></span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {s.allow.map(a => (
                  <div key={a} style={{ padding: '4px 10px', borderRadius: 999, background: t.accentSoft, color: t.accentInk, fontSize: 11 }}>{a}</div>
                ))}
              </div>
              <Icon name="settings" size={18} color={t.dim} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Desktop: Manual Booking Dialog (over calendar) ───────────
function LinenAdminManualBooking({ dark = false }) {
  const t = linenTheme(dark);
  return (
    <div style={{ position: 'relative', background: t.bg, color: t.fg, fontFamily: t.sans, height: '100%' }}>
      {/* fake calendar bg */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.35, pointerEvents: 'none' }}>
        <LinenAdmin dark={dark} />
      </div>
      {/* scrim */}
      <div style={{ position: 'absolute', inset: 0, background: dark ? 'rgba(0,0,0,0.5)' : 'rgba(20,15,10,0.35)' }} />

      {/* dialog */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: 560, background: t.bg, color: t.fg, borderRadius: 20,
        boxShadow: '0 30px 80px rgba(0,0,0,0.3)', overflow: 'hidden',
      }}>
        <div style={{ padding: '22px 26px 16px', borderBottom: `1px solid ${t.line}` }}>
          <div style={{ fontSize: 11, color: t.dim, letterSpacing: 0.5, textTransform: 'uppercase' }}>New booking</div>
          <div style={{ fontFamily: t.serif, fontSize: 26, marginTop: 4, letterSpacing: -0.4 }}>Walk-in for Monday · 14:00</div>
        </div>

        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <FormField t={t} label="Member">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: t.accentSoft, fontFamily: t.serif, fontStyle: 'italic', color: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>R</div>
              <div style={{ fontFamily: t.serif, fontSize: 17 }}>R. Sutton</div>
              <div style={{ fontSize: 11, color: t.dim, marginLeft: 'auto' }}>+66 89 555 1342 · 6 classes left</div>
            </div>
          </FormField>
          <FormField t={t} label="Service">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ fontFamily: t.serif, fontSize: 17 }}>Private Pilates</div>
              <div style={{ fontSize: 11, color: t.dim }}>60 min · ฿1,200</div>
              <Icon name="chevd" size={14} color={t.dim} />
            </div>
          </FormField>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <FormField t={t} label="Studio">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ fontFamily: t.serif, fontSize: 17 }}>Studio 2</div>
                <Icon name="chevd" size={14} color={t.dim} />
              </div>
            </FormField>
            <FormField t={t} label="Teacher">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ fontFamily: t.serif, fontSize: 17 }}>Mai L.</div>
                <Icon name="chevd" size={14} color={t.dim} />
              </div>
            </FormField>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <FormField t={t} label="Date">
              <div style={{ fontFamily: t.serif, fontSize: 17 }}>Mon · May 26</div>
            </FormField>
            <FormField t={t} label="Time">
              <div style={{ fontFamily: t.serif, fontSize: 17 }}>14:00 – 15:00</div>
            </FormField>
          </div>

          {/* conflict check banner */}
          <div style={{
            padding: '10px 14px', borderRadius: 10, background: t.okSoft, color: '#3D5A30',
            fontSize: 12, display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <Icon name="check" size={16} color="#3D5A30" />
            <span><b>No conflicts</b> · Teacher, studio and member are all free.</span>
          </div>

          <FormField t={t} label="Internal note (optional)">
            <div style={{ fontSize: 13, color: t.dim, fontStyle: 'italic' }}>Phone-in by member · paid with class package</div>
          </FormField>
        </div>

        <div style={{ padding: '16px 24px', background: t.surface, borderTop: `1px solid ${t.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 12, color: t.dim }}>Will deduct 1 class from package</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ padding: '10px 18px', borderRadius: 8, border: `1px solid ${t.line}`, fontSize: 13 }}>Cancel</div>
            <div style={{ padding: '10px 22px', borderRadius: 8, background: t.fg, color: t.bg, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Icon name="check" size={14} color={t.bg} />Create booking
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormField({ t, label, children }) {
  return (
    <div style={{ padding: '12px 14px', background: t.surface, border: `1px solid ${t.line}`, borderRadius: 10 }}>
      <div style={{ fontSize: 10, color: t.dim, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 6 }}>{label}</div>
      {children}
    </div>
  );
}

Object.assign(window, {
  LinenLogin, LinenBookService, LinenBookLocation, LinenBookTeacher, LinenConfirm,
  LinenAdminTeachers, LinenAdminBranches, LinenAdminManualBooking,
});
