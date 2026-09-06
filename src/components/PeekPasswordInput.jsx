import { forwardRef } from 'react'

// -webkit-text-security masks the input's visible characters via CSS while
// its literal `type` attribute stays "text" the whole time. This exists to
// work around an Android/Chrome quirk: Android's Smart Text Selection only
// offers Call/Message instead of Copy/Cut on a long-press selection once a
// field's *type* actually becomes "text" (which is exactly what "revealing"
// a password via the eye icon used to do) — if the visible password
// happened to look number-heavy, that's what triggered it. Keeping type
// fixed at "text" throughout means toggling visibility never changes it,
// so this quirk shouldn't be triggered by that anymore.
//
// Firefox doesn't implement -webkit-text-security at all, so blindly
// always using type="text" there would render the "masked" password in
// plain, unmasked text — a real security regression, not just a cosmetic
// one. CSS.supports() gates this: browsers without support fall back to
// the original, always-safe type={showPassword ? 'text' : 'password'}
// toggle, completely unaffected by this change.
//
// This is an experiment aimed at the reported Android bug, not a
// guaranteed fix — unverified on a real device. If it doesn't help, or
// causes other issues (e.g. with a password manager that specifically
// keys off the literal type="password" attribute rather than
// autocomplete), it's a one-line revert back to the plain toggle.
const supportsTextSecurity =
  typeof CSS !== 'undefined' && CSS.supports?.('-webkit-text-security', 'disc')

const PeekPasswordInput = forwardRef(({
  value,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  placeholder,
  style,
  autoComplete,
  showPassword,
}, ref) => {
  const type = supportsTextSecurity ? 'text' : (showPassword ? 'text' : 'password')

  return (
    <input
      ref={ref}
      type={type}
      value={value}
      onChange={onChange}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      autoComplete={autoComplete || 'off'}
      placeholder={placeholder}
      style={
        supportsTextSecurity
          ? { ...style, WebkitTextSecurity: showPassword ? 'none' : 'disc' }
          : style
      }
    />
  )
})

PeekPasswordInput.displayName = 'PeekPasswordInput'
export default PeekPasswordInput