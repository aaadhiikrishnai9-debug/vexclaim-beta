import React, { useState } from 'react';
import { ShieldCheck, Lock, Mail, User, Award, Building, Loader2, Sparkles } from 'lucide-react';
import { SurveyorProfile } from '../../types';
import {
  auth,
  googleProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from '../../firebase/firebase';
import { ensureUserAndOrganization } from '../../firebase/claimsService';
import { useLanguage } from '../../i18n/LanguageContext';

interface AuthModalProps {
  onLogin: (surveyor: SurveyorProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onLogin }) => {
  const { t, language, isRTL } = useLanguage();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [firmName, setFirmName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      // Automatically creates or loads Firestore Organization and User Profile
      const profile = await ensureUserAndOrganization(user);
      onLogin(profile);
    } catch (err: any) {
      console.error('Google Sign-In failed:', err);
      if (err.code === 'auth/popup-closed-by-user') {
        setErrorMsg(language === 'ar' ? 'تم إغلاق نافذة تسجيل الدخول قبل الاكتمال.' : 'Sign-in popup was closed before completing.');
      } else {
        setErrorMsg(err.message || (language === 'ar' ? 'فشل تسجيل الدخول عبر Google. يُرجى المحاولة مرة أخرى.' : 'Google Sign-In failed. Please try again.'));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg(language === 'ar' ? 'يُرجى إدخال البريد الإلكتروني وكلمة المرور' : 'Please provide both email and password');
      return;
    }
    setIsLoading(true);
    setErrorMsg(null);

    try {
      let firebaseUser;
      if (isSignUp) {
        // Create user in Firebase Auth
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        firebaseUser = userCredential.user;

        if (name) {
          try {
            await updateProfile(firebaseUser, { displayName: name });
          } catch {
            // non-critical
          }
        }
      } else {
        // Sign in user with Firebase Auth
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        firebaseUser = userCredential.user;
      }

      // Automatically create or fetch Firestore Organization & User Profile
      const profile = await ensureUserAndOrganization(firebaseUser, {
        name: name || undefined,
        licenseNumber: licenseNumber || undefined,
        firmName: firmName || undefined,
      });

      onLogin(profile);
    } catch (err: any) {
      console.error('Authentication error:', err);
      let message = err.message || (language === 'ar' ? 'فشل التحقق من البيانات. يُرجى التحقق من صحة بيانات الدخول.' : 'Authentication failed. Please check your credentials.');
      if (err.code === 'auth/email-already-in-use') {
        message = language === 'ar' ? 'هذا البريد الإلكتروني مسجل بالفعل. يُرجى تسجيل الدخول بدلاً من ذلك.' : 'This email address is already registered. Please sign in instead.';
      } else if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        message = language === 'ar' ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة.' : 'Invalid email address or password. Please verify your credentials.';
      } else if (err.code === 'auth/weak-password') {
        message = language === 'ar' ? 'كلمة المرور ضعيفة. يُرجى استخدام ٦ خانات على الأقل.' : 'Password is too weak. Please use at least 6 characters.';
      } else if (err.code === 'auth/invalid-email') {
        message = language === 'ar' ? 'يُرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.';
      }
      setErrorMsg(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-fade-in">
        {/* Top Dark Header */}
        <div className="bg-slate-900 text-white p-6 border-b border-slate-800 text-center relative">
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white mx-auto shadow-md shadow-blue-600/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-extrabold tracking-tight mt-3 text-white">VEXCLAIM</h2>
          <p className="text-xs font-semibold text-blue-400 mt-0.5">
            {language === 'ar' ? 'الذكاء الهندسي لكل تقدير خسارة' : 'Intelligence for Every Assessment'}
          </p>
          <p className="text-[11px] text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
            {language === 'ar'
              ? 'مساحة العمل السحابية المتقدمة لخبراء معاينة وتسوية أضرار المركبات في دولة الإمارات والخليج.'
              : 'AI-powered loss assessment workspace built for survey & loss assessment firms and independent surveyors.'}
          </p>
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-800/80 text-[10px] text-emerald-400 font-medium mt-3">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{t.auth.gccAssessorNotice}</span>
          </div>
        </div>

        {/* Google Sign-In with Firebase Auth */}
        <div className="p-6 pb-4 bg-slate-50/80 border-b border-slate-200">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className="w-full flex items-center justify-center space-x-3 rtl:space-x-reverse bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-semibold py-2.5 px-4 rounded-xl shadow-xs transition duration-150 cursor-pointer disabled:opacity-60 text-xs"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
            )}
            <span>{t.auth.googleSignIn}</span>
          </button>
        </div>

        {errorMsg && (
          <div className="mx-6 mt-4 p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs">
            {errorMsg}
          </div>
        )}

        {/* Custom Auth Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="text-center font-bold text-slate-700 text-xs uppercase tracking-wider">
            {isSignUp ? t.auth.signUpTab : t.auth.signInTab}
          </div>

          {isSignUp && (
            <>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">{t.auth.fullNameLabel}</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={language === 'ar' ? 'مثال: م. طارق المنصوري' : 'e.g. John Doe'}
                    className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">{t.auth.licenseLabel}</label>
                <div className="relative">
                  <Award className="w-4 h-4 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={licenseNumber}
                    onChange={(e) => setLicenseNumber(e.target.value)}
                    placeholder="e.g. SV-10492-UAE"
                    className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 font-mono font-bold bg-slate-50 border border-slate-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">{t.auth.firmNameLabel}</label>
                <div className="relative">
                  <Building className="w-4 h-4 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={firmName}
                    onChange={(e) => setFirmName(e.target.value)}
                    placeholder={language === 'ar' ? 'مثال: شركة الخليج لتقدير خسائر التأمين ذ.م.م' : 'e.g. Apex Loss Assessment Services LLC'}
                    className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="font-semibold text-slate-700 block mb-1">{t.auth.emailLabel}</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="surveyor@firm.com"
                className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                dir="ltr"
                required
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">{t.auth.passwordLabel}</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                dir="ltr"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-xs shadow-sm transition cursor-pointer disabled:opacity-60 flex items-center justify-center space-x-2 rtl:space-x-reverse"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{isSignUp ? t.auth.submitSignUp : t.auth.submitSignIn}</span>
          </button>

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setErrorMsg(null);
              }}
              className="text-xs text-blue-600 hover:underline font-medium cursor-pointer"
            >
              {isSignUp ? (
                <>
                  <span>{t.auth.switchPromptToSignIn} </span>
                  <span className="font-bold underline">{t.auth.switchLinkToSignIn}</span>
                </>
              ) : (
                <>
                  <span>{t.auth.switchPromptToSignUp} </span>
                  <span className="font-bold underline">{t.auth.switchLinkToSignUp}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
