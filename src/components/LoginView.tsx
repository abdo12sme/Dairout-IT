import React, { useState } from 'react';
import { ShieldCheck, Building2, LogIn, UserCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { APP_BRAND_NAME, DEFAULT_SITES, SITE_TYPE_LABELS } from '../types';

export function LoginView() {
  const {
    firebaseUser,
    needsOnboarding,
    userProfile,
    loginWithGoogle,
    logout,
    completeOnboarding,
    sites,
    connectionOk,
  } = useAuth();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [displayName, setDisplayName] = useState(firebaseUser?.displayName || '');
  const [assignedSite, setAssignedSite] = useState('abu_karim');
  const [department, setDepartment] = useState('');
  const [phone, setPhone] = useState('');

  const handleLogin = async () => {
    setBusy(true);
    setError('');
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تسجيل الدخول عبر حساب Google');
    } finally {
      setBusy(false);
    }
  };

  const handleOnboardingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setError('يرجى إدخال الاسم الكامل.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await completeOnboarding({ displayName, assignedSite, department, phone });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر حفظ بيانات الحساب');
    } finally {
      setBusy(false);
    }
  };

  const availableSites = sites.length > 0 ? sites : DEFAULT_SITES;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 sm:p-6" dir="rtl">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        {/* Right side: Institutional Identity */}
        <div className="lg:col-span-6 bg-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2.5 text-teal-400">
              <ShieldCheck className="w-7 h-7" />
              <span className="text-sm font-semibold tracking-wide">الإدارة الصحية بديروط · منظومة متكاملة</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-white">
                {APP_BRAND_NAME}
                <span className="block text-teal-400 text-base sm:text-lg font-semibold mt-1.5">
                  منظومة إدارة تكنولوجيا المعلومات والتيار الخفيف للمنشآت الصحية
                </span>
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                منظومة مركزية تكاملية لإدارة الأصول والأعطال والشبكات وأنظمة التيار الخفيف وربط الوحدات والمراكز بمركز معلومات الإدارة الصحية بديروط.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-3">
              <p className="text-xs font-semibold text-slate-400">الوحدات والمراكز الصحية المرتبطة بالمنظومة</p>
              <div className="space-y-2.5 max-h-44 overflow-y-auto pl-1">
                {availableSites
                  .filter((s) => ('isActive' in s ? s.isActive : true))
                  .map((s) => (
                    <div key={s.id} className="flex items-center gap-3 text-sm text-slate-200">
                      <Building2 className="w-4 h-4 text-teal-400 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <span className="block truncate">{s.nameAr}</span>
                        {'siteType' in s && s.siteType && (
                          <span className="block text-[11px] text-slate-400">
                            {SITE_TYPE_LABELS[s.siteType]}
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono text-slate-400 shrink-0">{s.siteCode}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-800 text-xs text-slate-400">
            هيكل صلاحيات متدرج: مدير النظام · مركز معلومات الإدارة · مسؤولو الوحدات
          </div>
        </div>

        {/* Left side: Auth / Onboarding / Disabled Notice */}
        <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
          {!connectionOk && (
            <div className="mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs">
              تعذر التحقق من اتصال قاعدة البيانات حالياً. يرجى التأكد من اتصال الإنترنت.
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
              {error}
            </div>
          )}

          {!firebaseUser ? (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900">تسجيل الدخول إلى المنظومة</h2>
                <p className="text-sm text-slate-500 mt-1">
                  استخدم حساب Google المعتمد للدخول وفق صلاحياتك المسجلة.
                </p>
              </div>

              <button
                type="button"
                onClick={handleLogin}
                disabled={busy}
                className="w-full flex items-center justify-center gap-3 px-5 py-3 bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white font-semibold text-sm rounded-xl transition-colors"
              >
                <LogIn className="w-5 h-5" />
                <span>{busy ? 'جارٍ تسجيل الدخول...' : 'تسجيل الدخول بحساب Google'}</span>
              </button>

              <div className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
                يتم تسجيل جميع العمليات داخل سجل التدقيق (Audit Log) لضمان سلامة التوثيق الفني والإداري.
              </div>
            </div>
          ) : needsOnboarding ? (
            <form onSubmit={handleOnboardingSubmit} className="space-y-4">
              <div className="flex items-center gap-2 text-teal-700">
                <UserCheck className="w-5 h-5" />
                <h2 className="text-lg font-bold text-slate-900">استكمال بيانات الموظف</h2>
              </div>
              <p className="text-xs text-slate-500">
                يرجى تحديد اسمك والموقع الصحي التابع له. سيتم تسجيل حسابك بصلاحية مستخدم عادي لحين اعتماد الصلاحيات الإدارية أو الفنية من مدير النظام.
              </p>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">الاسم الكامل *</label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  placeholder="مثال: د. أحمد محمود"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">الموقع التابع له *</label>
                <select
                  value={assignedSite}
                  onChange={(e) => setAssignedSite(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 bg-white"
                >
                  {availableSites
                    .filter((s) => ('isActive' in s ? s.isActive : true))
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.nameAr}
                      </option>
                    ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">القسم / العيادة</label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    placeholder="مثال: الاستقبال / الصيدلية"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">رقم الهاتف</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 font-mono"
                    placeholder="01xxxxxxxxx"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={logout}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  تسجيل الخروج
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  {busy ? 'جارٍ الحفظ...' : 'حفظ والدخول للنظام'}
                </button>
              </div>
            </form>
          ) : userProfile && !userProfile.isActive ? (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-red-700">الحساب موقوف حالياً</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                تم إيقاف صلاحية الدخول لهذا الحساب من قبل مدير النظام. يرجى التواصل مع الإدارة المركزية لتفعيل الحساب.
              </p>
              <button
                type="button"
                onClick={logout}
                className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg"
              >
                تسجيل الخروج
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
