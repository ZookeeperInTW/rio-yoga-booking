// app.jsx — orchestrator: design canvas with Linen direction, light/dark tweak

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "dark": false
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const dark = !!t.dark;
  const mobileWrap = (children) => <IOSDevice dark={dark}>{children}</IOSDevice>;
  const desktopWrap = (children) => (
    <ChromeWindow width={1320} height={820} url="admin.rioyoga.co"
      tabs={[{ title: 'RIO Admin' }]} activeIndex={0}>{children}</ChromeWindow>
  );

  return (
    <>
      <DesignCanvas>
        <DCPostIt>
          <b>RIO Yoga — Booking System</b><br />
          Direction: <b>Linen</b><br />
          Instrument Serif + Geist,<br />
          clay accent on warm cream.<br /><br />
          Full member + admin flows.<br />
          Toggle <b>Tweaks</b> for light / dark.
        </DCPostIt>

        {/* ─── LINEN · MEMBER ───────────────────────────────────── */}
        <DCSection id="linen-member" title="Member — iPhone" subtitle="Editorial serif · clay + cream">
          <DCArtboard id="linen-login" label="01 · Login" width={402} height={874}>
            {mobileWrap(<LinenLogin dark={dark} />)}
          </DCArtboard>
          <DCArtboard id="linen-svc" label="02 · Wizard · Service" width={402} height={874}>
            {mobileWrap(<LinenBookService dark={dark} />)}
          </DCArtboard>
          <DCArtboard id="linen-loc" label="03 · Wizard · Location" width={402} height={874}>
            {mobileWrap(<LinenBookLocation dark={dark} />)}
          </DCArtboard>
          <DCArtboard id="linen-teach" label="04 · Wizard · Teacher" width={402} height={874}>
            {mobileWrap(<LinenBookTeacher dark={dark} />)}
          </DCArtboard>
          <DCArtboard id="linen-time" label="05 · Wizard · Time" width={402} height={874}>
            {mobileWrap(<LinenBookTime dark={dark} />)}
          </DCArtboard>
          <DCArtboard id="linen-confirm" label="06 · Confirmation" width={402} height={874}>
            {mobileWrap(<LinenConfirm dark={dark} />)}
          </DCArtboard>
          <DCArtboard id="linen-dash" label="07 · Dashboard" width={402} height={874}>
            {mobileWrap(<LinenDashboard dark={dark} />)}
          </DCArtboard>
        </DCSection>

        {/* ─── LINEN · ADMIN ────────────────────────────────────── */}
        <DCSection id="linen-admin" title="Admin — Desktop" subtitle="1320 × 820 · web">
          <DCArtboard id="linen-cal" label="01 · Master Calendar" width={1320} height={820}>
            {desktopWrap(<LinenAdmin dark={dark} />)}
          </DCArtboard>
          <DCArtboard id="linen-tea" label="02 · Teachers & Availability" width={1320} height={820}>
            {desktopWrap(<LinenAdminTeachers dark={dark} />)}
          </DCArtboard>
          <DCArtboard id="linen-br" label="03 · Branches & Studios" width={1320} height={820}>
            {desktopWrap(<LinenAdminBranches dark={dark} />)}
          </DCArtboard>
          <DCArtboard id="linen-mb" label="04 · Manual Booking" width={1320} height={820}>
            {desktopWrap(<LinenAdminManualBooking dark={dark} />)}
          </DCArtboard>
        </DCSection>

      </DesignCanvas>

      <TweaksPanel>
        <TweakSection label="Theme" />
        <TweakToggle label="Dark mode" value={dark}
          onChange={(v) => setTweak('dark', v)} />
        <div style={{ fontSize: 11, color: 'rgba(41,38,27,0.55)', lineHeight: 1.5, padding: '4px 2px 0' }}>
          Flips light/dark across all screens.
        </div>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
