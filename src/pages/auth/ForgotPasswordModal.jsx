import React, { useState } from 'react'
import { Modal } from '../../components/common/Modal'
import { Mail, CheckCircle2, ArrowRight, Lock, KeyRound, AlertCircle, Eye, EyeOff, Sparkles, ShieldCheck } from 'lucide-react'
import { mockUsers } from '../../data/mockUsers'

export function ForgotPasswordModal({
  isOpen,
  onClose,
  onNotify,
  users = mockUsers,
  onResetPasswordSuccess,
  onPrefillLoginEmail
}) {
  const [query, setQuery] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)
  const [updatedUserName, setUpdatedUserName] = useState('')

  const handleClose = () => {
    setQuery('')
    setNewPassword('')
    setConfirmPassword('')
    setError('')
    setShowPassword(false)
    setIsSuccess(false)
    setUpdatedUserName('')
    onClose()
  }

  // Langsung perbarui password tanpa verifikasi/cek email
  const handleDirectReset = (e) => {
    e.preventDefault()
    setError('')

    const clean = query.trim().toLowerCase()
    if (!clean) {
      setError('Mohon masukkan alamat email atau nomor pendaftaran akun Anda.')
      return
    }

    if (!newPassword || newPassword.length < 6) {
      setError('Kata sandi baru minimal 6 karakter.')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Konfirmasi kata sandi tidak cocok. Mohon ketik ulang kata sandi.')
      return
    }

    // Cari user yang cocok
    const matched = users.find((u) => {
      const uEmail = u.email ? u.email.toLowerCase() : ''
      const uAppId = u.applicantId ? u.applicantId.toLowerCase() : ''
      const uPhone = u.phone ? u.phone.toLowerCase() : ''
      const uId = u.id ? u.id.toLowerCase() : ''
      return uEmail === clean || uAppId === clean || uPhone === clean || uId === clean
    })

    if (!matched) {
      setError('Akun tidak ditemukan! Pastikan alamat email atau nomor pendaftaran yang Anda masukkan sudah terdaftar.')
      return
    }

    // Simpan kata sandi baru ke sistem
    if (onResetPasswordSuccess) {
      onResetPasswordSuccess(matched.email, newPassword)
    }

    setUpdatedUserName(matched.name || matched.email)
    setIsSuccess(true)

    if (onPrefillLoginEmail) {
      onPrefillLoginEmail(matched.email)
    }

    if (onNotify) {
      onNotify(`Kata sandi untuk ${matched.name || matched.email} berhasil diperbarui!`)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Ganti Kata Sandi Akun"
      subtitle="Atur ulang kata sandi langsung tanpa perlu verifikasi email"
      maxWidth="max-w-md"
    >
      {!isSuccess ? (
        <form onSubmit={handleDirectReset} className="space-y-4 py-2">
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/40 dark:text-rose-300">
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="rounded-2xl border border-brand-200 bg-brand-50/70 p-3 text-xs text-brand-900 dark:border-brand-900/50 dark:bg-brand-950/30 dark:text-brand-300">
            <div className="flex items-center gap-1.5 font-bold">
              <ShieldCheck size={14} className="text-brand-600 dark:text-brand-400" />
              <span>Pergantian Cepat &amp; Langsung</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              Cukup masukkan alamat email/nomor registrasi dan kata sandi baru Anda. Kata sandi akan langsung aktif tanpa perlu membuka atau menunggu kode dari email.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Alamat Email / Nomor Pendaftaran
            </label>
            <div className="relative">
              <Mail size={16} className="pointer-events-none absolute left-3.5 top-3.5 text-slate-400" />
              <input
                type="text"
                required
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="nama@email.com atau DH-2026-00128"
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Kata Sandi Baru (Minimal 6 Karakter)
            </label>
            <div className="relative">
              <Lock size={16} className="pointer-events-none absolute left-3.5 top-3.5 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Masukkan kata sandi baru"
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-10 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Ulangi Konfirmasi Kata Sandi Baru
            </label>
            <div className="relative">
              <KeyRound size={16} className="pointer-events-none absolute left-3.5 top-3.5 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ketik ulang kata sandi baru"
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="w-1/3 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex w-2/3 items-center justify-center gap-1.5 rounded-xl bg-brand-500 py-2.5 text-xs font-bold text-white shadow-md hover:bg-brand-600 active:scale-95"
            >
              <Sparkles size={14} /> Ganti Kata Sandi Sekarang
            </button>
          </div>
        </form>
      ) : (
        <div className="py-4 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
            <CheckCircle2 size={32} />
          </div>
          <h4 className="mt-4 text-base font-bold text-slate-800 dark:text-white">
            Kata Sandi Berhasil Diperbarui!
          </h4>
          <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
            Kata sandi baru untuk akun <b className="text-slate-800 dark:text-slate-200">{updatedUserName}</b> telah aktif di sistem. Silakan langsung masuk menggunakan kata sandi baru Anda.
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 py-2.5 text-xs font-bold text-white shadow-md hover:bg-brand-600 active:scale-95"
          >
            Masuk Sekarang <ArrowRight size={14} />
          </button>
        </div>
      )}
    </Modal>
  )
}
